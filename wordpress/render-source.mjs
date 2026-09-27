import fs from 'node:fs/promises';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
const work=path.dirname(new URL(import.meta.url).pathname.replace(/^\/(\w:)/,'$1'));
const src=path.join(work,'source'), runtime=path.join(work,'runtime-source'), rendered=path.join(work,'rendered');
const require=createRequire(path.join(work,'migration','package.json'));
const {parseHTML}=require('linkedom');
await fs.mkdir(runtime,{recursive:true});await fs.mkdir(rendered,{recursive:true});
async function copy(dir){for(const e of await fs.readdir(path.join(src,dir),{withFileTypes:true})){const rel=path.join(dir,e.name);if(e.isDirectory())await copy(rel);else if(/\.ts$/.test(e.name)){let s=await fs.readFile(path.join(src,rel),'utf8');s=s.replace(/(from\s*["']|import\s*\(\s*["'])(\.{1,2}\/[^"']+)(["'])/g,(all,a,b,c)=>a+b+(/\.[a-z]+$/i.test(b)?'':'.ts')+c);await fs.mkdir(path.dirname(path.join(runtime,rel)),{recursive:true});await fs.writeFile(path.join(runtime,rel),s);}}}
await copy('assets/js');await fs.writeFile(path.join(runtime,'package.json'),'{"type":"module"}');
const load=async p=>import(pathToFileURL(path.join(runtime,'assets/js',p+'.ts')).href);
globalThis.window={location:{pathname:'/'}};
const {renderLandingPage}=await load('components/landing');
const {renderSegmentPage}=await load('components/segment-page');
const {renderSobrePage}=await load('components/sobre-page');
const {renderUlogPage}=await load('components/ulog-page');
const {renderFleetPage}=await load('components/fleet-page');
const {renderVesselPage}=await load('components/vessel-page');
const {renderPage}=await load('pages/page-templates');
const {fleet}=await load('data/fleet');
const routes=[['/','home',renderLandingPage],['/operacao/','operacao',()=>renderSegmentPage('operation')],['/turismo/','turismo',()=>renderSegmentPage('tourism')],['/sobre/','sobre',renderSobrePage],['/ulog-apoio-terrestre/','ulog',renderUlogPage],['/frota/','frota',renderFleetPage],...fleet.map(v=>['/frota/'+v.slug+'/','frota-'+v.slug,()=>renderVesselPage(v.slug)]),...['privacy','cookies','terms'].map((k,i)=>[['/politica-de-privacidade','/politica-de-cookies','/termos-de-uso'][i],k,()=>renderPage(k)])];
const assets=new Map(), records=[];
function add(raw,reference,kind){if(!raw||/^(data:|#)/.test(raw))return;const u=new URL(raw,'https://ulyssesapoiomaritmo.vercel.app/');if(u.origin!=='https://ulyssesapoiomaritmo.vercel.app')return;const key=u.pathname;if(!assets.has(key))assets.set(key,{path:key,url:u.href,kind,references:[]});assets.get(key).references.push(reference);}
for(const [route,name,fn] of routes){window.location.pathname=route;const html=fn();await fs.writeFile(path.join(rendered,name+'.html'),html);const {document}=parseHTML(html);for(const el of document.querySelectorAll('[src]'))add(el.getAttribute('src'),route,el.tagName.toLowerCase());records.push({route,file:name+'.html',h1:[...document.querySelectorAll('h1')].map(x=>x.textContent),sections:document.querySelectorAll('main>section').length,images:document.querySelectorAll('img').length});}
for(const name of ['design-system','style','atlas','ulog']){const css=await fs.readFile(path.join(src,'assets/css',name+'.css'),'utf8');for(const m of css.matchAll(/url\(\s*["']?([^)"']+)["']?\s*\)/g))add(m[1],'assets/css/'+name+'.css',/\.(woff2?|ttf)/.test(m[1])?'font':'css-url');}
const manifest={sourceSha:'d35829d2796355ee7753ddba2e14b065083471a6',origin:'https://ulyssesapoiomaritmo.vercel.app',routes:records,assets:[...assets.values()],note:'HTML src assets are rendered-route exact. CSS URL assets include all referenced URLs in four loaded stylesheets; unused-selector reachability is not claimed.'};
await fs.writeFile(path.join(work,'source-assets.json'),JSON.stringify(manifest,null,2));
console.log(JSON.stringify({routes:records.length,assets:assets.size,records},null,2));
if(process.argv.includes('--download')){for(const a of manifest.assets){try{const response=await fetch(a.url);if(!response.ok)throw Error('HTTP '+response.status);const bytes=Buffer.from(await response.arrayBuffer());const type=response.headers.get('content-type');if(type?.includes('text/html'))throw Error('Unexpected HTML response');const file=path.join(work,'assets',a.path.replace(/^\//,''));await fs.mkdir(path.dirname(file),{recursive:true});await fs.writeFile(file,bytes);a.download={status:response.status,type,bytes:bytes.length,file:path.relative(work,file)};}catch(e){a.download={error:e.message};}}await fs.writeFile(path.join(work,'source-assets.json'),JSON.stringify(manifest,null,2));console.log(JSON.stringify({downloaded:manifest.assets.filter(x=>x.download?.bytes).length,failed:manifest.assets.filter(x=>x.download?.error)}));}
