const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {parseHTML}=require('./migration/node_modules/linkedom');
const postcss=require('./migration/node_modules/postcss');
const {convertHTML}=require('./convert-elementor.cjs');
const out=path.join(__dirname,'templates');fs.mkdirSync(out,{recursive:true});
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const json=f=>JSON.parse(read(f));
const media=Object.fromEntries(Object.entries(json('media-map.json')).map(([k,v])=>[k,{...v,id:v.attachment_id||v.id}]));
if(fs.existsSync(path.join(__dirname,'ulog-webp-upload-state.json'))){for(const [key,value]of Object.entries(json('ulog-webp-upload-state.json'))){if(value.attachment_id&&value.url)media[key]={...value,id:value.attachment_id};}}
let seq=0;const id=()=>crypto.createHash('sha1').update('native-dynamic-'+(++seq)).digest('hex').slice(0,7);
const tag=(name,settings={})=>`[elementor-tag id="${id()}" name="${name}" settings="${encodeURIComponent(JSON.stringify(settings))}"]`;
const acf=name=>tag('acf-text',{key:'field_'+name+':'+name});
function w(type,settings={}){return {id:id(),elType:'widget',widgetType:type,settings,elements:[]};}
function c(cls,children=[],tagName='div',extra={}){return {id:id(),elType:'container',settings:{_title:cls||tagName,css_classes:cls+' ulysses-native',_attributes:'data-origin-tag|'+tagName,content_width:'full',html_tag:['figure','dl','ul','li'].includes(tagName)?'div':tagName,...extra},elements:children};}
function heading(text,htmlTag='span',cls='',dynamic){return w('heading',{title:text,header_size:htmlTag,_title:cls||text||'Campo dinâmico',_css_classes:cls+' ulysses-native',_attributes:'data-origin-tag|'+htmlTag,...(dynamic?{__dynamic__:{title:dynamic}}:{})});}
function dynImage(tourism=false){return w('image',{image:{id:0,url:''},image_size:'full',_title:'Imagem dinâmica da embarcação',_css_classes:'ulysses-native',_attributes:'data-origin-tag|img',__dynamic__:{image:tourism?tag('acf-image',{key:'field_ulysses_tourism_image:ulysses_tourism_image'}):tag('post-featured-image')}});}
function card(tourism){return c('atlas-card',[
 c('',[dynImage(tourism)],'figure'),
 c('atlas-card__body',[
  c('atlas-card__meta',[heading('','span','',acf('ulysses_category')),heading('','span','ulysses-sequence')]),
  heading('','h3','',tag('post-title')),
  heading('','p','',tourism?acf('ulysses_tourism_application'):tag('post-excerpt')),
  c('atlas-card__specs',[1,2].map(i=>c('ulysses-card-spec',[heading('','small','',acf(`ulysses_spec_${i}_label`)),heading('','span','',acf(`ulysses_spec_${i}_value`))])))
 ])
],'a',{link:{url:''},__dynamic__:{link:tag('post-url')}});}
function convert(html,key){return convertHTML(html,media,{namespace:key}).elements;}
function template(name,type,content,page_settings={}){const d={version:'0.4',title:name,type,content,page_settings};fs.writeFileSync(path.join(out,type+'-'+name.replace(/[^a-z0-9]+/gi,'-').toLowerCase()+'.json'),JSON.stringify(d,null,2));return d;}
template('Ulysses Card Embarcacao','loop-item',[card(false)]);
template('Ulysses Card Turismo','loop-item',[card(true)]);
const singleDoc=parseHTML(read('rendered/frota-bote-caveirao.html')).document;
const main=convert(singleDoc.querySelector('main').outerHTML,'single')[0];
function walk(nodes,fn){for(const n of nodes){fn(n);walk(n.elements||[],fn);}}
walk([main],n=>{
 if(n.widgetType==='heading'&&n.settings.header_size==='h1')n.settings.__dynamic__={title:tag('post-title')};
 if(n.widgetType==='image')n.settings.__dynamic__={image:tag('post-featured-image')};
 if(n.widgetType==='text-editor'&&n.settings.editor.includes('Embarcação compacta')){n.widgetType='heading';n.settings.title='';n.settings.header_size='p';n.settings.__dynamic__={title:tag('post-excerpt')};delete n.settings.editor;}
 if(n.elType==='container'&&n.settings._attributes?.includes('data-origin-tag|dl'))n.elements=[1,2,3,4,5].map(i=>c('ulysses-spec-row',[heading('','span','ulysses-spec-label',acf(`ulysses_spec_${i}_label`)),heading('','span','ulysses-spec-value',acf(`ulysses_spec_${i}_value`))]));
});
template('Ulysses Single Embarcacao','single-post',[main],{preview_type:'single/embarcacao',preview_id:'163',hide_title:'yes'});
// Native Theme Builder header contains contextual variants. Existing templates
// are preserved; activation and conditions are applied separately after review.
const headerNodes=[];
const menuState=fs.existsSync(path.join(__dirname,'native-menus-state.json'))?json('native-menus-state.json'):null;
for(const [file,context]of [['home','home'],['operacao','operation'],['turismo','tourism'],['frota','fleet'],['frota-bote-caveirao','vessel'],['ulog','ulog']]){
 const doc=parseHTML(read('rendered/'+file+'.html')).document;const h=doc.querySelector('header');
 for(const a of h.querySelectorAll('a')){if(a.getAttribute('href')==='/#diferenciais')a.setAttribute('href','/operacao/#diferenciais');if(['/frota/#contato','/#contato'].includes(a.getAttribute('href')))a.setAttribute('href','/operacao/#contato');if(context==='vessel'&&a.getAttribute('href')==='#contato')a.setAttribute('href','https://wa.me/5521980306966');}
 const nodes=convert(h.outerHTML,'header-'+context);walk(nodes,n=>{
  if(n.settings._element_id==='primary-nav')n.settings._element_id='primary-nav-'+context;
  if(n.settings.html_tag==='nav'&&menuState?.contexts[context]?.menu_id){
   n.elType='widget';n.widgetType='nav-menu';n.elements=[];
   n.settings={_title:'Menu WordPress — '+context,_css_classes:'ulysses-native ulysses-wp-menu',_attributes:'data-origin-tag|nav\ndata-menu-context|'+context,menu:String(menuState.contexts[context].menu_id),layout:'horizontal',dropdown:'none',pointer:'none',align_items:'end',menu_typography_font_family:'Ulysses Montserrat'};
  }
 });
 nodes[0].settings._attributes+='\ndata-ulysses-header|'+context;headerNodes.push(...nodes);
}
template('Ulysses Header','header',headerNodes);
template('Ulysses Footer','footer',convert(parseHTML(read('rendered/home.html')).document.querySelector('footer').outerHTML,'footer'));
const pageFiles=[['home','Home Ulysses','home-ulysses','home'],['operacao','Operação','operacao','operation'],['turismo','Turismo','turismo','tourism'],['frota','Frota','frota','fleet'],['sobre','Sobre','sobre','sobre'],['ulog','ULOG Apoio Terrestre','ulog-apoio-terrestre','ulog'],['privacy','Política de Privacidade','politica-de-privacidade','privacy'],['cookies','Política de Cookies','politica-de-cookies','cookies'],['terms','Termos de Uso','termos-de-uso','terms']];
const pages=[];for(const [file,title,slug,context]of pageFiles){const doc=parseHTML(read('rendered/'+file+'.html')).document;const node=doc.querySelector('main');if(!node)throw Error('Missing main '+file);const content=convert(node.outerHTML,'page-'+file);pages.push({file,title,slug,context,content});}
fs.writeFileSync(path.join(out,'pages.json'),JSON.stringify(pages,null,2));
// Adapt selectors to native Elementor wrappers. Component class selectors retain
// their order; semantic containers use stable data attributes from the converter.
let css='';for(const file of ['design-system.css','style.css','atlas.css','ulog.css']){
 const root=postcss.parse(read('source/assets/css/'+file));
 root.walkRules(rule=>{if(rule.parent?.type==='atrule'&&/keyframes/.test(rule.parent.name))return;
  rule.selectors=rule.selectors.map(s=>{
   s=s.replace(/\b(figure|dl|ul|ol|li)\b/g,'[data-origin-tag="$1"]');
   s=s.replace(/\s*>\s*/g,' ');
   if(s.includes(':root'))return s;
   if(/^html\b/.test(s))return s.replace(/^html/, 'html[data-ulysses-site]');
   if(/^body\b/.test(s))return s.replace(/^body/,'body.ulysses-elementor.ulysses-elementor');
   return 'body.ulysses-elementor.ulysses-elementor '+s;
  });
 });
 css+=root.toString()+'\n';
}
const faces=json('font-faces.json');const fontMap={'/fonts/montserrat-400.woff2':faces[0].font_face_settings.src,'/fonts/montserrat-regular.woff2':faces[0].font_face_settings.src,'/fonts/montserrat-bold.woff':faces[1].font_face_settings.src};
for(const [src,v]of Object.entries({...media,...Object.fromEntries(Object.entries(fontMap).map(([k,url])=>[k,{url}]))}))css=css.split(src).join(v.url);
css=css.replaceAll('Montserrat','Ulysses Montserrat');
const extra=`
body.ulysses-elementor{margin:0;font-family:'Ulysses Montserrat',sans-serif;font-size:16px;line-height:1.5;color:#08243d;background:#fff}
body.ulysses-elementor .site-main{max-width:none!important;width:100%;padding:0;margin:0}
body.ulysses-elementor .page-header{display:none}
body.ulysses-elementor .elementor-widget-theme-post-content{margin:0}
body.ulysses-elementor .elementor-widget:not(.elementor-widget-loop-grid){--widgets-spacing:0px;margin-block-end:0}
body.ulysses-elementor [data-ulysses-header]{display:none!important}
body.ulysses-elementor [data-ulysses-header].ulysses-active-header{display:flex!important}
body.ulysses-elementor .elementor-widget-loop-grid{width:100%;max-width:none}
body.ulysses-elementor .elementor-loop-container{counter-reset:ulysses-vessel}
body.ulysses-elementor .e-loop-item{counter-increment:ulysses-vessel}
body.ulysses-elementor .ulysses-sequence::before{content:'OP / ' counter(ulysses-vessel,decimal-leading-zero)}
body.ulysses-elementor .atlas-card__specs .ulysses-card-spec{display:block;padding:0;border:0}
body.ulysses-elementor .atlas-card__specs small{display:block}
body.ulysses-elementor .atlas-specs [data-origin-tag=dl] .elementor-widget,body.ulysses-elementor .atlas-specs [data-origin-tag=dl] .elementor-widget-container{padding:0!important;border:0!important}
body.ulysses-elementor .ulysses-spec-label{color:#587889;font-size:.75em!important;font-weight:700;text-transform:uppercase;display:block}
body.ulysses-elementor .ulysses-spec-value{margin:.7em 0 0;font-weight:700;display:block}
body.ulysses-elementor .ulysses-spec-row[hidden]{display:none!important}
body.ulysses-elementor .elementor-widget-template>.elementor-widget-container>.elementor{display:contents}
body.ulysses-elementor .ulysses-native.elementor-widget-loop-grid .elementor-loop-container{gap:1em;grid-template-columns:repeat(3,minmax(0,1fr))}
@media(max-width:900px){body.ulysses-elementor .ulysses-native.elementor-widget-loop-grid .elementor-loop-container{grid-template-columns:1fr}}
@media(max-width:600px){body.ulysses-elementor .ulysses-native.elementor-widget-loop-grid .elementor-loop-container{grid-template-columns:1fr}}
`;
const boot=`(function(){document.documentElement.setAttribute('data-ulysses-site','');document.body.classList.add('ulysses-elementor');function init(){const p=location.pathname;const explicit=document.querySelector('[data-ulysses-context]');const previewContexts={181:'home',182:'operation',183:'tourism',184:'fleet',185:'sobre',186:'ulog',187:'privacy',188:'cookies',189:'terms'};const context=explicit?.dataset.ulyssesContext||previewContexts[new URLSearchParams(location.search).get('page_id')]||(p.includes('/embarcacoes/')?'vessel':p.includes('/operacao/')?'operation':p.includes('/turismo/')?'tourism':p.includes('/frota/')?'fleet':p.includes('/ulog-apoio-terrestre/')?'ulog':p.includes('/sobre/')?'sobre':'home');document.documentElement.dataset.page=context;document.querySelectorAll('[data-ulysses-header]').forEach(h=>h.classList.toggle('ulysses-active-header',h.dataset.ulyssesHeader===(['sobre','privacy','cookies','terms'].includes(context)?'home':context)));document.querySelectorAll('main>section').forEach(s=>s.classList.add('is-visible'));}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();})();`;
fs.writeFileSync(path.join(out,'global.css'),read('elementor-adapter.css')+'\n'+css+'\n'+extra);
fs.writeFileSync(path.join(out,'global.js'),boot+'\n'+read('elementor-adapter.js'));
console.log(JSON.stringify({pages:pages.length,templates:fs.readdirSync(out).filter(f=>f.endsWith('.json')).length,cssBytes:css.length,media:Object.keys(media).length}));
