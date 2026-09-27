'use strict';
const {parseHTML}=require('./migration/node_modules/linkedom');
const crypto=require('node:crypto');
const ORIGIN='https://ulyssesapoiomaritmo.vercel.app';
function rewriteURL(raw){
 if(!raw)return '';
 if(/^\s*javascript:/i.test(raw))return '';
 if(/^(mailto:|tel:|data:)/i.test(raw))return raw;
 if(raw.startsWith('#'))return raw;
 let url;try{url=new URL(raw,ORIGIN);}catch{return raw;}
 if(url.origin!==ORIGIN)return raw;
 let p=url.pathname;
 if(p.startsWith('/ulysses/'))return p+url.search+url.hash;
 p=p.replace(/^\/frota\/([^/]+)\/?$/, '/embarcacoes/$1/');
 return '/ulysses'+(p==='/'?'/':p)+url.search+url.hash;
}
function mediaPath(src){try{return new URL(src,ORIGIN).pathname;}catch{return src;}}
function convertHTML(html,mediaMap={},options={}){
 const {document}=parseHTML(html);
 const report={widgets:[],unmappedMedia:[],loopPlaceholders:[],warnings:[],sourceText:document.textContent||''};
 let serial=0;
 const id=()=>crypto.createHash('sha1').update((options.namespace||'ulysses')+':'+(++serial)).digest('hex').slice(0,7);
 function settings(el){
  const cls=el.getAttribute('class')||'';
  const attributes=['data-origin-tag|'+el.localName];
  for(const attr of el.attributes||[])if(/^(aria-|role$|title$|data-)/.test(attr.name))attributes.push(attr.name+'|'+attr.value.replace(/[\r\n]/g,' '));
  return {_css_classes:[cls,'ulysses-native'].filter(Boolean).join(' '),...(el.id?{_element_id:el.id}:{}),_attributes:attributes.join('\n')};
 }
 function track(el,node,extra={}){
  report.widgets.push({id:node.id,tag:el.localName,class:el.getAttribute('class')||'',anchor:el.id||null,widget:node.widgetType||'container',...extra});return node;
 }
 function widget(el,type,values){return track(el,{id:id(),elType:'widget',widgetType:type,settings:{...settings(el),...values},elements:[]});}
 function inline(el){
  const clone=el.cloneNode(true);
  if(clone.localName==='a')clone.setAttribute('href',rewriteURL(clone.getAttribute('href')));
  for(const a of clone.querySelectorAll('a'))a.setAttribute('href',rewriteURL(a.getAttribute('href')));
  return clone.outerHTML;
 }
 function textWidget(el){return widget(el,'text-editor',{editor:inline(el)});}
 const containers=new Set(['div','section','article','aside','header','footer','main','nav','a','figure','ul','ol','li','dl']);
 const validTags=new Set(['div','section','article','aside','header','footer','main','nav','a']);
 function convert(el){
  if(el.nodeType===3){if(!el.textContent.trim())return null;const span=document.createElement('span');span.textContent=el.textContent;return textWidget(span);}
  if(el.nodeType!==1)return null;
  const tag=el.localName;
  if(['script','style','link','meta'].includes(tag)){report.warnings.push('Excluded non-content '+tag);return null;}
  if(el.classList.contains('atlas-fleet-grid')){
   const parent=el.closest('section');const variant=parent?.classList.contains('atlas-segment-fleet--tourism')?'tourism':parent?.classList.contains('atlas-segment-fleet')?'operation':'all';
   const node=widget(el,'loop-grid',{template_id:'0',posts_per_page:99,columns:3,columns_tablet:2,columns_mobile:1,pagination_type:'',_title:'Frota dinâmica — '+variant,query_id:'ulysses_fleet_'+variant});
   report.loopPlaceholders.push({id:node.id,variant,templateSetting:'template_id',templateValue:'0',queryId:'ulysses_fleet_'+variant,replacedStaticCards:el.querySelectorAll('.atlas-card').length});return node;
  }
  if(/^h[1-6]$/.test(tag)){
   const clone=el.cloneNode(true);for(const a of clone.querySelectorAll('a'))a.setAttribute('href',rewriteURL(a.getAttribute('href')));
   return widget(el,'heading',{title:clone.innerHTML,header_size:tag});
  }
  if(tag==='img'){
   const original=el.getAttribute('src')||'', key=mediaPath(original), media=mediaMap[key]||mediaMap[original];
   if(!media)report.unmappedMedia.push(key);
   return widget(el,'image',{image:{id:media?.id||0,url:media?.url||new URL(original,ORIGIN).href,alt:el.getAttribute('alt')||'',source:'library'},image_size:'full',caption_source:'none',link_to:'none',_title:el.getAttribute('alt')||'Imagem original'});
  }
  if(tag==='iframe'){
   const source=el.getAttribute('src')||'';
   // Native Google Maps cannot preserve arbitrary embed URLs; this isolated HTML
   // widget keeps the exact original query, accessible title and lazy loading.
   report.warnings.push('Iframe map preserved as isolated HTML; native google_maps would rewrite original embed URL.');
   return widget(el,'html',{html:el.outerHTML,_title:el.getAttribute('title')||'Mapa incorporado original'});
  }
  if(tag==='svg')return widget(el,'html',{html:el.outerHTML,_title:'Ícone vetorial original'});
  if(tag==='hr')return widget(el,'divider',{style:'solid',weight:1});
  if(tag==='button'){
   const node=widget(el,'button',{text:el.textContent,link:{url:''},button_type:'info',_title:el.textContent.trim()});
   report.warnings.push('Native button '+node.id+' requires adapter for original event handlers and actual button semantics.');return node;
  }
  if(tag==='a'&&!el.querySelector('div,figure,img,section,article,h1,h2,h3,h4,h5,h6')){
   // Text-editor retains span/strong/small composition and inline links exactly.
   if(el.children.length)return textWidget(el);
   return widget(el,'button',{text:el.textContent,link:{url:rewriteURL(el.getAttribute('href')),is_external:el.getAttribute('target')==='_blank'?'on':'',nofollow:el.getAttribute('rel')?.includes('nofollow')?'on':''}});
  }
  if(!containers.has(tag))return textWidget(el);
  const node={id:id(),elType:'container',settings:{...settings(el),content_width:'full',html_tag:validTags.has(tag)?tag:'div',_title:(el.getAttribute('class')||el.id||tag).split(' ')[0],flex_direction:'column',gap:{unit:'px',size:0,column:'0',row:'0'},padding:{unit:'px',top:'0',right:'0',bottom:'0',left:'0',isLinked:true},margin:{unit:'px',top:'0',right:'0',bottom:'0',left:'0',isLinked:true}},elements:[]};
  if(tag==='a')node.settings.link={url:rewriteURL(el.getAttribute('href')),is_external:el.getAttribute('target')==='_blank'?'on':''};
  node.settings.css_classes=node.settings._css_classes;
  if(!validTags.has(tag))report.warnings.push('Container '+node.id+' represents '+tag+' with div; restore semantics via adapter if needed.');
  node.elements=[...el.childNodes].map(convert).filter(Boolean);return track(el,node);
 }
 const elements=[...document.childNodes].map(convert).filter(Boolean);
 report.unmappedMedia=[...new Set(report.unmappedMedia)];report.warnings=[...new Set(report.warnings)];
 return {elements,report};
}
module.exports={convertHTML,rewriteURL,mediaPath};
