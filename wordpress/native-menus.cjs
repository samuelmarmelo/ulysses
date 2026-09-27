'use strict';
// Default invocation is local planning only. --discover reads server metadata;
// --apply reconciles only the six task-owned menus. No delete/location writes.
const fs=require('node:fs'),path=require('node:path');
const {parseHTML}=require('./migration/node_modules/linkedom');
const {connect,rpc,rest,BASE}=require('./wp-client.cjs');
const {rewriteURL}=require('./convert-elementor.cjs');
const root=__dirname,statePath=path.join(root,'native-menus-state.json');
const contexts=[['home','home'],['operation','operacao'],['tourism','turismo'],['fleet','frota'],['vessel','frota-bote-caveirao'],['ulog','ulog']];
const site=new URL('../',BASE).href.replace(/wp-json\/$/,'');
const contextPaths={home:'',operation:'operacao/',tourism:'turismo/',fleet:'frota/',vessel:'embarcacoes/',ulog:'ulog-apoio-terrestre/'};
function resolveMenuURL(href,context){
 if(href.startsWith('#'))return new URL(href,new URL(contextPaths[context]||'',site)).href;
 return href.startsWith('/')?new URL(href,BASE).href:href;
}
const save=(file,data)=>fs.writeFileSync(path.join(root,file),JSON.stringify(data,null,2));
function unwrap(result){
 if(result?.isError)throw Error('MCP returned error: '+JSON.stringify(result));
 if(result?.structuredContent)return result.structuredContent;
 for(const block of result?.content||[])if(block.type==='text'){try{return JSON.parse(block.text);}catch{}}
 return result;
}
async function call(name,args){return unwrap(await rpc('tools/call',{name,arguments:args}));}
function desiredMenus(){
 return Object.fromEntries(contexts.map(([context,file])=>{
  const {document}=parseHTML(fs.readFileSync(path.join(root,'rendered',file+'.html'),'utf8'));
  const nav=document.querySelector('header nav');if(!nav)throw Error('Missing source nav '+file);
  const items=[...nav.querySelectorAll('a')].map((a,index)=>{
   let href=a.getAttribute('href')||'';
   if(href==='/#diferenciais')href='/operacao/#diferenciais';
   if(['/frota/#contato','/#contato'].includes(href))href='/operacao/#contato';
   if(context==='vessel'&&href==='#contato')href='https://wa.me/5521980306966';
   href=rewriteURL(href);
   const url=resolveMenuURL(href,context);
   const linkClasses=[...a.classList];
   return {key:context+'-'+(index+1),title:a.textContent.trim(),url,position:index+1,target:a.getAttribute('target')||'',classes:linkClasses,link_classes:linkClasses,xfn:a.getAttribute('rel')||'',type:'custom',parent:0};
  });
  return [context,{name:'Ulysses Native — '+context,source:file+'.html',items}];
 }));
}
async function listMenus(){const d=await call('emcp-tools-menu-read',{operation:'list-menus'});const a=d.menus||d;if(!Array.isArray(a))throw Error('Unexpected menu listing');return a;}
async function menuItems(menu){
 // Core REST gives stable flattened fields, unlike nested MCP tree variants.
 const result=[];
 for(let page=1;;page++){const rows=await rest('wp/v2/menu-items?context=edit&menus='+menu+'&per_page=100&page='+page);if(!Array.isArray(rows))throw Error('Unexpected menu-item listing');result.push(...rows);if(rows.length<100)break;}
 return result;
}
function titleOf(item){return typeof item.title==='string'?item.title:item.title?.raw||item.title?.rendered||'';}
function normalizeURL(url){try{return new URL(url,site).href;}catch{return url;}}
function sameItem(item,desired){return titleOf(item)===desired.title&&normalizeURL(item.url)===normalizeURL(desired.url);}
function tokens(value){return [...new Set((Array.isArray(value)?value:[value||'']).flatMap(x=>String(x).split(/\s+/)).filter(Boolean))].sort();}
function matchesFields(item,d){
 return sameItem(item,d)&&Number(item.menu_order)===d.position&&Number(item.parent||0)===0&&(item.target||'')===d.target&&JSON.stringify(tokens(item.classes))===JSON.stringify(tokens(d.classes))&&JSON.stringify(tokens(item.xfn))===JSON.stringify(tokens(d.xfn));
}
async function discover(){
 const schema=await call('emcp-tools-get-widget-schema',{widget_type:'nav-menu',full:true});
 save('native-nav-menu-schema.json',schema);
 const readCatalog=await call('emcp-tools-menu-read',{});
 save('native-menu-read-catalog.json',readCatalog);
 return schema;
}
async function main(){
 const plan=desiredMenus(),apply=process.argv.includes('--apply'),readOnly=process.argv.includes('--discover');
 if(!apply&&!readOnly){console.log(JSON.stringify({mode:'local-plan',preserveMenu:13,contexts:plan},null,2));return;}
 if(!process.env.ULYSSES_PASSWORD)throw Error('ULYSSES_PASSWORD required');
 await connect();await discover();
 if(!apply){console.log('Read-only widget/menu schemas saved.');return;}
 const state=fs.existsSync(statePath)?JSON.parse(fs.readFileSync(statePath,'utf8')):{version:1,preserved_menu_ids:[13],contexts:{}};
 const persist=()=>save('native-menus-state.json',state);
 const original=await call('emcp-tools-menu-read',{operation:'get-menu',arguments:{menu:13}});
 save('native-menu13-before.json',original);
 let menus=await listMenus();
 for(const [context,desired]of Object.entries(plan)){
  const entry=state.contexts[context]||{name:desired.name,source:desired.source,items:[]};
  let menu=entry.menu_id?menus.find(m=>Number(m.id||m.term_id)===Number(entry.menu_id)):menus.find(m=>m.name===desired.name);
  if(entry.menu_id&&!menu)throw Error('Saved menu missing; inspect before recreating '+context);
  if(!menu){
   // Re-read on an ambiguous response instead of blindly duplicating creation.
   let failure;
   try{await call('emcp-tools-menu-write',{operation:'create-menu',arguments:{name:desired.name}});}catch(e){failure=e;}
   menus=await listMenus();const found=menus.filter(m=>m.name===desired.name);
   if(found.length!==1)throw failure||Error('Menu creation not verifiable '+context);
   menu=found[0];
  }
  const menuId=Number(menu.id||menu.term_id);
  if(!menuId||menuId===13)throw Error('Refusing protected/invalid menu ID '+menuId);
  if(menu.name!==desired.name)throw Error('Saved ID belongs to unexpected menu '+menuId);
  entry.menu_id=menuId;entry.name=desired.name;entry.source=desired.source;state.contexts[context]=entry;persist();
  let actual=await menuItems(menuId);
  for(const item of desired.items){
   const recorded=entry.items.find(x=>x.key===item.key);
   let found=recorded?actual.find(x=>x.id===recorded.item_id):actual.find(x=>sameItem(x,item));
   if(recorded&&!found)throw Error('Saved menu item missing: '+item.key);
   const payload={title:item.title,url:item.url,parent:0,position:item.position,target:item.target,classes:item.classes,xfn:item.xfn};
   if(found&&!matchesFields(found,item)){
    await call('emcp-tools-menu-write',{operation:'update-item',arguments:{item:found.id,...payload}});
   }else if(!found){
    let failure;
    try{await call('emcp-tools-menu-write',{operation:'add-item',arguments:{menu:menuId,type:'custom',...payload}});}catch(e){failure=e;}
    actual=await menuItems(menuId);const matches=actual.filter(x=>sameItem(x,item));
    if(matches.length!==1)throw failure||Error('Item creation ambiguous '+item.key);
    found=matches[0];
   }
   actual=await menuItems(menuId);const verified=actual.find(x=>x.id===found.id);
   if(!verified||!matchesFields(verified,item))throw Error('Menu item verification failed '+item.key);
   const saved={key:item.key,item_id:verified.id,title:item.title,url:item.url,position:item.position,target:item.target,classes:item.classes,link_classes:item.link_classes,xfn:item.xfn};
   const at=entry.items.findIndex(x=>x.key===item.key);if(at<0)entry.items.push(saved);else entry.items[at]=saved;
   persist();
  }
  entry.extra_preserved_item_ids=actual.filter(x=>!entry.items.some(y=>y.item_id===x.id)).map(x=>x.id);
  entry.verified_at=new Date().toISOString();persist();
  console.log(JSON.stringify({context,menu_id:menuId,items:entry.items.length,extrasPreserved:entry.extra_preserved_item_ids.length}));
 }
 const after=await call('emcp-tools-menu-read',{operation:'get-menu',arguments:{menu:13}});
 save('native-menu13-after.json',after);
 if(JSON.stringify(original)!==JSON.stringify(after))throw Error('Protected menu 13 changed during execution; inspect snapshots.');
 state.schema_file='native-nav-menu-schema.json';state.verified_at=new Date().toISOString();persist();
 console.log('Native menus reconciled; original menu 13 and locations preserved.');
}
module.exports={desiredMenus,unwrap,matchesFields,resolveMenuURL};
if(require.main===module)main().catch(e=>{console.error(e.message);process.exitCode=1;});
