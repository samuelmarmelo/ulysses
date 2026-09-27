const fs = require('node:fs');
const path = require('node:path');
const BASE = process.env.ULYSSES_REST_BASE;
if (!BASE || !process.env.ULYSSES_USERNAME) throw Error("Set ULYSSES_REST_BASE and ULYSSES_USERNAME");
const auth = () => 'Basic ' + Buffer.from(process.env.ULYSSES_USERNAME + ":" + process.env.ULYSSES_PASSWORD).toString('base64');
let session;
let id = 0;
async function rpc(method, params) {
  const headers = {Authorization: auth(), 'Content-Type':'application/json', Accept:'application/json, text/event-stream'};
  if (session) headers['Mcp-Session-Id'] = session;
  const response = await fetch(BASE+'mcp/emcp-tools-server', {method:'POST',headers,body:JSON.stringify({jsonrpc:'2.0', ...(method.startsWith('notifications/')?{}:{id:++id}),method,params}),signal:AbortSignal.timeout(90000)});
  session = response.headers.get('mcp-session-id') || session;
  const raw = await response.text();
  let body;
  try { body = JSON.parse(raw); } catch { const lines=raw.split(/\r?\n/).filter(l=>l.startsWith('data:')).map(l=>l.slice(5).trim()); body=lines.length?JSON.parse(lines.at(-1)):raw; }
  if (!response.ok || body?.error) throw new Error(JSON.stringify({status:response.status,error:body?.error||body}));
  return body?.result ?? body;
}
async function connect() {
  await rpc('initialize',{protocolVersion:'2025-03-26',capabilities:{},clientInfo:{name:'ulysses-reconstruction',version:'1.0.0'}});
  await rpc('notifications/initialized',{});
}
async function rest(route, method='GET', body) {
  const res=await fetch(BASE+route,{method,headers:{Authorization:auth(),'Content-Type':'application/json'},...(body?{body:JSON.stringify(body)}:{}),signal:AbortSignal.timeout(90000)});
  const raw=await res.text();
  let data;try{data=JSON.parse(raw);}catch{throw new Error('Non-JSON REST response '+res.status+' for '+route+': '+raw.slice(0,100));}
  if(!res.ok)throw new Error(JSON.stringify({status:res.status,error:data}));
  return data;
}
module.exports={rpc,connect,rest,BASE};
if(require.main===module)(async()=>{
  if(!process.env.ULYSSES_PASSWORD)throw Error('ULYSSES_PASSWORD is required');
  const action=process.argv[2];
  if(action==='discover'){
    await connect();const result=await rpc('tools/list',{});fs.writeFileSync(path.join(__dirname,'mcp-tools.json'),JSON.stringify(result,null,2));console.log(JSON.stringify({tools:result.tools?.map(t=>({name:t.name,description:t.description?.slice(0,180)}))}));
  } else if(action==='run') {
    const jobs=JSON.parse(fs.readFileSync(process.argv[3],'utf8'));await connect();
    for(const job of jobs){try {const data=job.rest?await rest(job.rest,job.method,job.body):await rpc('tools/call',{name:job.name,arguments:job.arguments||{}});if(job.save)fs.writeFileSync(path.resolve(__dirname,job.save),JSON.stringify(data,null,2));console.log(JSON.stringify({job:job.save||job.name||job.rest,result:job.summary?undefined:data,saved:job.save}));}catch(e){console.log(JSON.stringify({job:job.save||job.name||job.rest,error:e.message}));if(job.stopOnError)break;}}
  }
})().catch(e=>{console.error(e.message);process.exitCode=1;});
