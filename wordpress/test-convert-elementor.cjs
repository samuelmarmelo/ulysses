'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {parseHTML}=require('./migration/node_modules/linkedom');
const {convertHTML,rewriteURL}=require('./convert-elementor.cjs');
const root=__dirname;
assert.equal(rewriteURL('/frota/ulysses-iii/'),'/ulysses/embarcacoes/ulysses-iii/');
assert.equal(rewriteURL('/frota/'),'/ulysses/frota/');
assert.equal(rewriteURL('/operacao/#frota'),'/ulysses/operacao/#frota');
assert.equal(rewriteURL('#contato'),'#contato');
assert.equal(rewriteURL('https://wa.me/5521980306966'),'https://wa.me/5521980306966');
function walk(elements){return elements.flatMap(e=>[e,...walk(e.elements||[])]);}
const summary=[];
for(const file of fs.readdirSync(path.join(root,'rendered')).filter(x=>x.endsWith('.html'))){
 const html=fs.readFileSync(path.join(root,'rendered',file),'utf8'),{document}=parseHTML(html);
 const mediaMap={};for(const img of document.querySelectorAll('img'))mediaMap[img.getAttribute('src')]={id:42,url:'https://example.test/media/'+path.basename(img.getAttribute('src'))};
 const result=convertHTML(html,mediaMap,{namespace:file}),nodes=walk(result.elements);
 assert.equal(new Set(nodes.map(x=>x.id)).size,nodes.length,file+' unique IDs');
 assert.equal(nodes.filter(x=>x.widgetType==='loop-grid').length,document.querySelectorAll('.atlas-fleet-grid').length,file+' dynamic grids');
 assert(!nodes.some(x=>x.widgetType==='html'&&/<(?:main|section|header|footer)\b/.test(x.settings.html)),file+' no HTML page/section blob');
 assert(!nodes.some(x=>(x.settings._css_classes||'').split(' ').includes('atlas-card')),file+' fleet cards not static');
 const sourceHeadings=[...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(x=>!x.closest('.atlas-fleet-grid')).map(x=>x.innerHTML).sort();
 assert.deepEqual(nodes.filter(x=>x.widgetType==='heading').map(x=>x.settings.title).sort(),sourceHeadings,file+' headings retained');
 const anchors=[...document.querySelectorAll('[id]')].filter(x=>!x.closest('.atlas-fleet-grid')).map(x=>x.id).sort();
 assert.deepEqual(nodes.filter(x=>x.settings._element_id).map(x=>x.settings._element_id).sort(),anchors,file+' anchor IDs retained');
 assert.equal(result.report.unmappedMedia.length,0,file+' mapped images');
 assert(nodes.every(x=>x.settings._css_classes?.includes('ulysses-native')),file+' marker');
 assert(nodes.every(x=>x.settings._attributes?.includes('data-origin-tag|')),file+' origin attrs');
 summary.push({file,nodes:nodes.length,widgets:nodes.filter(x=>x.elType==='widget').length,loops:result.report.loopPlaceholders.length,warnings:result.report.warnings.length});
}
const sample=convertHTML('<p>Antes <strong>importante</strong> depois <a href="/sobre/">Sobre</a></p><a href="/turismo/"><strong>Turismo</strong></a>',{});
assert(sample.elements[0].settings.editor.includes('<strong>importante</strong>'));
assert(sample.elements[0].settings.editor.includes('/ulysses/sobre/'));
assert(sample.elements[1].settings.editor.includes('/ulysses/turismo/'));
console.log(JSON.stringify({passed:true,routes:summary.length,summary},null,2));
