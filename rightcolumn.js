// shared.js — ONE file updates every page. Loaded by weekend.js (weekend events stay in weekend.js).
// Injects/synchronizes from index.html (homepage template): header, footer,
// right column (This Weekend / Looking for help right now? / Bronx Resource Map)
// and MORE RESOURCES / Start here. Also: ES/EN toggle loader, external links open
// in a new tab (internal stay same tab), top-menu Newsletter -> /newsletter.html,
// and removes the repetitive newsletter block outside newsletter.html.
(function(){
if(window.__bcnSharedLoaded)return;window.__bcnSharedLoaded=true;
function ext(){document.querySelectorAll('a[href],form[action]').forEach(function(el){try{var x=new URL(el.href||el.action,location.href);if(/^https?:$/.test(x.protocol)&&x.hostname!==location.hostname){el.target='_blank';if(el.tagName==='A')el.rel='noopener noreferrer';}}catch(e){}});}
function polish(){
 document.querySelectorAll('header nav a,footer nav a').forEach(function(a){if(/^(Newsletter|Boletín)$/.test(a.textContent.trim())){a.href='/newsletter.html';a.removeAttribute('target');a.removeAttribute('rel');}});
 if(!/newsletter\.html$/.test(location.pathname)){document.querySelectorAll('.newsletter-cta,.newsletter-block,.newsletter-signup').forEach(function(e){e.remove();});document.querySelectorAll('h2,h3').forEach(function(h){if(/Get Bronx resources by email|Recibe recursos del Bronx/.test(h.textContent)){var b=h.closest('section,article,aside,div');if(b&&!b.classList.contains('layout')&&!b.classList.contains('right-column'))b.remove();}});}
 var sb=document.getElementById('shareBtn');if(sb&&!sb.dataset.bcnShare){sb.dataset.bcnShare='1';sb.addEventListener('click',async function(){if(navigator.share){try{await navigator.share({title:document.title,url:location.href});}catch(e){}}else{try{await navigator.clipboard.writeText(location.href);sb.textContent='Link copied';}catch(e){}}});}
 ext();
}
function sync(){
 polish();
 if(/^\/(index\.html)?$/.test(location.pathname))return;
 fetch('/index.html').then(function(r){return r.text();}).then(function(html){
  var doc=new DOMParser().parseFromString(html,'text/html');
  var hh=doc.querySelector('header'),ch=document.querySelector('header');
  if(hh&&ch)ch.replaceWith(document.importNode(hh,true));
  var hf=doc.querySelector('footer'),cf=document.querySelector('footer');
  if(hf&&cf)cf.replaceWith(document.importNode(hf,true));
  var hw=doc.getElementById('weekend'),w=document.getElementById('weekend');
  if(hw&&w&&hw.parentElement&&w.parentElement){var weekendHTML=w.innerHTML;var clone=hw.parentElement.cloneNode(true);clone.querySelectorAll('script').forEach(function(s){s.remove();});var cw=clone.querySelector('#weekend');if(cw)cw.innerHTML=weekendHTML;clone.classList.add('right-column');w.parentElement.replaceWith(clone);}
  var start=null;doc.querySelectorAll('h2').forEach(function(h){if(h.textContent.trim()==='Start here')start=h;});
  if(start){var block=start.closest('section')||start.parentElement;var eyebrow=block.previousElementSibling;var wrap=document.createElement('div');wrap.className='bcn-shared-more';if(eyebrow&&/More Resources/i.test(eyebrow.textContent))wrap.appendChild(document.importNode(eyebrow,true));wrap.appendChild(document.importNode(block,true));var existing=document.querySelector('.more-resources,.bcn-shared-more');if(existing){var prev=existing.previousElementSibling;if(prev&&/More Resources/i.test(prev.textContent)&&prev.tagName!=='SECTION')prev.remove();existing.replaceWith(wrap);}else{var col=document.querySelector('.right-column');var left=col&&col.previousElementSibling;if(left)left.appendChild(wrap);else if(document.querySelector('main'))document.querySelector('main').appendChild(wrap);}}
  polish();
 }).catch(function(){});
}
if(!window.__bcnI18nLoaded&&!document.querySelector('script[src*="i18n-draft.js"]')){var s=document.createElement('script');s.src='/i18n-draft.js';document.head.appendChild(s);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sync);else sync();
if(window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(ext,50);}).observe(document.documentElement,{childList:true,subtree:true});}
})();

// Site search next to the I need help with finder (homepage). Plain synonyms jump to the matching listing/category.
(function(){
var INDEX=[
['Food pantry & groceries','/resources/food.html','pantry food groceries meals hunger snap despensa comida alimentos hambre'],
['Diapers & essentials','/resources/food.html','diapers baby formula wipes essentials panales pañales bebe bebé'],
['GED, ESL & classes','/resources/education.html','ged esl english classes school diploma clases escuela ingles inglés'],
['HEAP, money & benefits','/resources/money.html','heap utilities electric gas bill cash benefits snap dinero beneficios factura'],
['Free NYC ID card (IDNYC)','/resources/idnyc.html','idnyc id identification card identificacion identificación'],
['Eviction & housing help','/resources/housing.html','eviction rent landlord housing shelter homeless desalojo renta vivienda refugio'],
['Legal help & immigration','/resources/legal.html','legal lawyer immigration court abogado inmigracion inmigración corte'],
['Jobs & training','/resources/work.html','job jobs work training resume empleo trabajo capacitacion capacitación'],
['Health & clinics','/resources/health.html','health doctor clinic medical mental salud medico médico clinica clínica'],
['Family, kids & youth','/resources/family.html','family kids children youth childcare familia ninos niños jovenes jóvenes'],
['Older adults & accessibility','/resources/older-adults.html','senior older adults accessibility disability mayores accesibilidad'],
['Getting around: bus, subway, Access-A-Ride','/resources/getting-around.html','bus subway transit metrocard access-a-ride transporte autobus autobús'],
['Community: libraries, parks, boards','/resources/community.html','library libraries parks community board biblioteca parques comunidad'],
['Bronx Resource Map','/map.html','map near me mapa cerca'],
['Newsletter signup','/newsletter.html','newsletter email boletin boletín correo'],
['All resources','/resources/resources.html','resources help ayuda recursos']];
function norm(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');}
function matches(q){q=norm(q).trim();if(!q)return[];return INDEX.filter(function(x){return norm(x[0]+' '+x[2]).indexOf(q)>-1||q.split(/\s+/).some(function(w){return w.length>2&&norm(x[2]).indexOf(w)>-1;});});}
function init(){
 if(document.getElementById('bcn-site-search'))return;
 var finder=null;document.querySelectorAll('section,div').forEach(function(el){if(!finder&&el.querySelector&&el.querySelector('select')&&/I need help with|Necesito ayuda/.test(el.textContent))finder=el;});
 if(!finder)return;
 var es=false;try{es=localStorage.getItem('bcn-lang')==='es';}catch(e){}
 var box=document.createElement('section');box.id='bcn-site-search';box.setAttribute('aria-label',es?'Buscar en el sitio':'Site search');
 box.style.cssText='border:3px solid #0645ad;padding:16px;box-sizing:border-box;max-width:100%;min-width:0;flex:1 1 280px;background:#fff';
 box.innerHTML='<h2 style="margin:0 0 8px;font-size:1.25rem">'+(es?'Buscar en el sitio':'Search the site')+'</h2><label for="bcn-search-input" style="display:block;margin-bottom:6px">'+(es?'Escribe una palabra, por ejemplo: despensa, GED, HEAP, IDNYC, pañales, desalojo':'Type a word, for example: pantry, GED, HEAP, IDNYC, diapers, eviction')+'</label><form id="bcn-search-form" style="display:flex;gap:8px;flex-wrap:wrap;max-width:100%"><input id="bcn-search-input" type="search" autocomplete="off" placeholder="'+(es?'Buscar…':'Search…')+'" style="flex:1 1 160px;min-width:0;max-width:100%;box-sizing:border-box;padding:10px;font-size:1rem"><button type="submit" style="padding:10px 16px;font-size:1rem;cursor:pointer">'+(es?'Buscar':'Search')+'</button></form><div id="bcn-search-results" aria-live="polite" style="margin-top:10px"></div>';
 var wrap=document.createElement('div');wrap.style.cssText='display:flex;gap:16px;flex-wrap:wrap;align-items:stretch;max-width:100%;box-sizing:border-box';
 finder.parentNode.insertBefore(wrap,finder);finder.style.flex='1 1 280px';finder.style.minWidth='0';finder.style.maxWidth='100%';finder.style.boxSizing='border-box';
 wrap.appendChild(finder);wrap.appendChild(box);
 var input=box.querySelector('#bcn-search-input'),res=box.querySelector('#bcn-search-results');
 function render(){var m=matches(input.value);res.innerHTML='';if(!input.value.trim())return;if(!m.length){res.textContent=es?'Sin resultados. Prueba: despensa, empleo, renta, GED.':'No match. Try: pantry, jobs, rent, GED.';return;}m.slice(0,6).forEach(function(x){var a=document.createElement('a');a.href=x[1];a.textContent=x[0]+' →';a.style.cssText='display:block;padding:8px 0;font-weight:700';res.appendChild(a);});}
 input.addEventListener('input',render);
 box.querySelector('#bcn-search-form').addEventListener('submit',function(e){e.preventDefault();var m=matches(input.value);if(m.length)location.href=m[0][1];else render();});
}
function boot(){init();setTimeout(init,600);setTimeout(init,1800);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
 
// Ensure search sits next to the finder box itself, not a page container.
(function(){function fix(){var box=document.getElementById('bcn-site-search');if(!box)return;var f=null;document.querySelectorAll('section,div').forEach(function(el){if(el!==box&&el.querySelector&&el.querySelector('select')&&/I need help with|Necesito ayuda/.test(el.textContent)&&(!f||el.textContent.length<f.textContent.length))f=el;});if(!f||box.previousElementSibling===f)return;var wrap=box.parentElement;f.style.flex='1 1 280px';f.style.minWidth='0';f.style.maxWidth='100%';if(wrap&&wrap.style.display==='flex'&&wrap.contains(f)){wrap.insertBefore(box,f.nextSibling);return;}var w=document.createElement('div');w.style.cssText='display:flex;gap:16px;flex-wrap:wrap;align-items:stretch;max-width:100%;box-sizing:border-box';f.parentNode.insertBefore(w,f);w.appendChild(f);w.appendChild(box);if(wrap&&wrap.children.length===1){var only=wrap.firstElementChild;only.style.flex='';wrap.replaceWith(only);}}function boot(){setTimeout(fix,900);setTimeout(fix,2200);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();})();

// Share button per listing on category pages: WhatsApp prefilled + copy-link fallback, 44px tap.
(function(){
function clean(s){return (s||'').replace(/\s+/g,' ').trim();}
function init(){
 if(!/^\/resources\//.test(location.pathname))return;
 var es=false;try{es=localStorage.getItem('bcn-lang')==='es';}catch(e){}
 var cards=document.querySelectorAll('main article,main section.card,main .resource-card,main .listing-card');
 cards.forEach(function(card){
  if(card.querySelector('.bcn-listing-share'))return;
  if(card.closest('.more-resources,.bcn-shared-more,.right-column,#weekend'))return;
  var h=card.querySelector('h2,h3');if(!h)return;
  var name=clean(h.textContent);if(!name||/^(More Resources|Start here|Más recursos|Empieza aquí)$/i.test(name))return;
  var p=card.querySelector('p');var desc=p?clean(p.textContent):'';
  var tel=card.querySelector('a[href^="tel:"]');var phone=tel?clean(tel.textContent):'';
  if(!phone){var m=clean(card.textContent).match(/(?:\(?\d{3}\)?[\s.-]\d{3}[\s.-]\d{4}|311|911|988)/);phone=m?m[0]:'';}
  var addr='';card.querySelectorAll('p,li,div,span').forEach(function(el){if(!addr&&el.children.length===0){var t=clean(el.textContent);if(/\b(Bronx|New York),? NY\b|\b\d+ [A-Z][A-Za-z]+ (St|Street|Ave|Avenue|Blvd|Boulevard|Rd|Road|Pl|Place|Dr|Drive)\b/.test(t)&&t.length<120)addr=t;}});
  var page=location.origin+location.pathname;
  var text=[name,desc,phone?(es?'Teléfono: ':'Phone: ')+phone:'',addr?(es?'Dirección: ':'Address: ')+addr:'',page].filter(Boolean).join('\n');
  var row=document.createElement('div');row.className='bcn-listing-share';row.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;max-width:100%';
  var wa=document.createElement('a');wa.href='https://wa.me/?text='+encodeURIComponent(text);wa.target='_blank';wa.rel='noopener noreferrer';
  wa.textContent=es?'Compartir por WhatsApp':'Share on WhatsApp';wa.setAttribute('aria-label',(es?'Compartir por WhatsApp: ':'Share on WhatsApp: ')+name);
  wa.style.cssText='display:inline-flex;align-items:center;min-height:44px;padding:10px 14px;box-sizing:border-box;border:2px solid #0645ad;font-weight:700;text-decoration:none';
  var cp=document.createElement('button');cp.type='button';cp.textContent=es?'Copiar enlace':'Copy link';
  cp.style.cssText='min-height:44px;padding:10px 14px;box-sizing:border-box;border:2px solid #0645ad;background:#fff;font-weight:700;cursor:pointer';
  cp.addEventListener('click',function(){function done(){cp.textContent=es?'¡Copiado!':'Copied!';setTimeout(function(){cp.textContent=es?'Copiar enlace':'Copy link';},2000);}
   if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(function(){fallback();});}else fallback();
   function fallback(){var ta=document.createElement('textarea');ta.value=text;ta.style.position='fixed';ta.style.opacity='0';document.body.appendChild(ta);ta.select();try{document.execCommand('copy');done();}catch(e){prompt(es?'Copia este texto:':'Copy this text:',text);}ta.remove();}});
  row.appendChild(wa);row.appendChild(cp);card.appendChild(row);
 });
}
function boot(){init();setTimeout(init,800);setTimeout(init,2200);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

// List your organization: footer (every page) + About page, new tab, Spanish label in ES.
(function(){
var URL='https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=fiyVram19UOnHtO7PYu3EC1OdCHU8JZJicEUgRq5GANUQzI1QUNYVlhNNEVBMk4zQlM3S1RaR0o4UC4u';
function make(es){var a=document.createElement('a');a.href=URL;a.target='_blank';a.rel='noopener noreferrer';a.className='bcn-list-org';a.textContent=es?'Registra tu organización':'List your organization';return a;}
function init(){
 var es=false;try{es=localStorage.getItem('bcn-lang')==='es';}catch(e){}
 var footer=document.querySelector('footer');
 if(footer&&!footer.querySelector('.bcn-list-org')){var p=document.createElement('p');p.style.cssText='margin:12px 0';var a=make(es);a.style.cssText='display:inline-flex;align-items:center;min-height:44px;padding:10px 14px;box-sizing:border-box;border:2px solid currentColor;font-weight:700';p.appendChild(a);footer.appendChild(p);}
 if(/about\.html$/.test(location.pathname)){var main=document.querySelector('main');if(main&&!main.querySelector('.bcn-list-org')){var box=document.createElement('section');box.style.cssText='border:3px solid #0645ad;padding:16px;margin:16px 0;box-sizing:border-box;max-width:100%';var h=document.createElement('h2');h.textContent=es?'Registra tu organización':'List your organization';h.style.margin='0 0 8px';var t=document.createElement('p');t.textContent=es?'¿Tu organización sirve a residentes del Bronx? Envía tu información para aparecer en Bronx Community Network.':'Does your organization serve Bronx residents? Send your information to be listed on Bronx Community Network.';var b=make(es);b.style.cssText='display:inline-flex;align-items:center;min-height:44px;padding:10px 16px;box-sizing:border-box;border:2px solid #0645ad;font-weight:700;text-decoration:none';box.appendChild(h);box.appendChild(t);box.appendChild(b);main.appendChild(box);}}
}
function boot(){init();setTimeout(init,900);setTimeout(init,2400);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

// Neighborhoods nav dropdown next to Resources; search placement fix; List your organization REMOVED (email only).
(function(){
var LINKS=[['Mott Haven & Melrose','/neighborhoods/mott-haven-melrose.html'],['Crotona & East Tremont','/neighborhoods/crotona-east-tremont.html'],['Fordham–Kingsbridge & Grand Concourse','/neighborhoods/fordham-kingsbridge-concourse.html'],['North Bronx','/neighborhoods/north-bronx.html']];
function init(){
 document.querySelectorAll('.bcn-list-org').forEach(function(a){var p=a.closest('p,section');(p&&p.children.length<=3?p:a).remove();});
 var es=false;try{es=localStorage.getItem('bcn-lang')==='es';}catch(e){}
 var nav=document.querySelector('header nav');
 if(nav&&!nav.querySelector('.bcn-neighborhoods')){
  var res=null;nav.querySelectorAll('a,button,summary').forEach(function(a){if(!res&&/^(Resources|Recursos)/.test(a.textContent.trim()))res=a;});
  var det=document.createElement('details');det.className='bcn-neighborhoods';det.style.cssText='display:inline-block;position:relative;margin-left:8px';
  var sum=document.createElement('summary');sum.textContent=es?'Vecindarios':'Neighborhoods';sum.style.cssText='cursor:pointer;font-weight:700;padding:8px 4px;min-height:44px;box-sizing:border-box;display:inline-flex;align-items:center';det.appendChild(sum);
  var menu=document.createElement('div');menu.style.cssText='position:absolute;left:0;top:100%;background:#fff;border:2px solid #0645ad;padding:8px;z-index:50;min-width:240px;max-width:90vw;box-sizing:border-box';
  LINKS.forEach(function(l){var a=document.createElement('a');a.href=l[1];a.textContent=l[0];a.style.cssText='display:flex;align-items:center;min-height:44px;padding:8px;box-sizing:border-box';menu.appendChild(a);});
  det.appendChild(menu);
  var anchor=res?(res.closest('li')||res):null;
  if(anchor&&anchor.parentNode)anchor.parentNode.insertBefore(det,anchor.nextSibling);else nav.appendChild(det);
 }
 var box=document.getElementById('bcn-site-search');
 if(box){var f=null;document.querySelectorAll('section,div').forEach(function(el){if(el!==box&&el.querySelector&&el.querySelector('select')&&/I need help with|Necesito ayuda/.test(el.textContent)&&(!f||el.textContent.length<f.textContent.length))f=el;});
  if(f&&box.previousElementSibling!==f){var wrap=box.parentElement;f.parentNode.insertBefore(box,f.nextSibling);box.style.margin='16px 0';box.style.flex='';if(wrap&&wrap.style.display==='flex'&&wrap.children.length===1){var only=wrap.firstElementChild;only.style.flex='';wrap.replaceWith(only);}}
  var dl=document.getElementById('bcn-deadlines');if(dl&&dl.previousElementSibling!==box)box.parentNode.insertBefore(dl,box.nextSibling);}
}
function boot(){init();setTimeout(init,1000);setTimeout(init,2600);setTimeout(init,4500);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

// Accessibility: A / A+ text size + high contrast next to EN/ES, remembered, default unchanged. No toolbar/banner.
(function(){
function apply(){try{document.documentElement.classList.toggle('bcn-large-text',localStorage.getItem('bcn-text')==='large');document.documentElement.classList.toggle('bcn-contrast',localStorage.getItem('bcn-contrast')==='1');}catch(e){}}
function init(){
 if(!document.getElementById('bcn-a11y-style')){var st=document.createElement('style');st.id='bcn-a11y-style';st.textContent='html.bcn-large-text{font-size:18px}html.bcn-contrast body,html.bcn-contrast header,html.bcn-contrast footer,html.bcn-contrast main,html.bcn-contrast section,html.bcn-contrast article,html.bcn-contrast aside,html.bcn-contrast div{background:#000!important;color:#fff!important}html.bcn-contrast a{color:#ffff00!important}html.bcn-contrast button,html.bcn-contrast input,html.bcn-contrast select{background:#000!important;color:#fff!important;border:2px solid #fff!important}html.bcn-contrast *{border-color:#fff!important}';document.head.appendChild(st);}
 apply();
 if(document.querySelector('.bcn-a11y'))return;
 var toggle=document.getElementById('bcn-lang-toggle');var nav=document.querySelector('header nav');if(!toggle&&!nav)return;
 var es=false;try{es=localStorage.getItem('bcn-lang')==='es';}catch(e){}
 var wrap=document.createElement('span');wrap.className='bcn-a11y';wrap.style.cssText='display:inline-flex;gap:4px;margin-left:6px;vertical-align:middle;flex-wrap:nowrap';
 function btn(label,title,fn){var b=document.createElement('button');b.type='button';b.textContent=label;b.title=title;b.setAttribute('aria-label',title);b.style.cssText='font-size:13px;padding:4px 8px;border-radius:999px;border:2px solid currentColor;background:transparent;color:inherit;cursor:pointer;white-space:nowrap;line-height:1.2';b.addEventListener('click',fn);return b;}
 wrap.appendChild(btn('A',es?'Texto normal':'Normal text size',function(){try{localStorage.setItem('bcn-text','normal');}catch(e){}apply();}));
 wrap.appendChild(btn('A+',es?'Texto más grande':'Larger text',function(){try{localStorage.setItem('bcn-text','large');}catch(e){}apply();}));
 wrap.appendChild(btn('\u25d0',es?'Contraste alto':'High contrast',function(){try{localStorage.setItem('bcn-contrast',localStorage.getItem('bcn-contrast')==='1'?'0':'1');}catch(e){}apply();}));
 if(toggle&&toggle.parentNode)toggle.parentNode.insertBefore(wrap,toggle.nextSibling);else nav.appendChild(wrap);
}
function boot(){init();setTimeout(init,900);setTimeout(init,2400);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

// Tidy header nav: consistent spacing/alignment/height, smaller buttons, clean phone wrap.
(function(){var st=document.createElement('style');st.id='bcn-header-tidy';st.textContent=[
'header{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;box-sizing:border-box;max-width:100%}',
'header nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:2px 14px;margin-left:auto;max-width:100%;box-sizing:border-box}',
'header nav a,header nav summary,header nav button{display:inline-flex;align-items:center;min-height:40px;padding:6px 2px;box-sizing:border-box;line-height:1.2;white-space:nowrap}',
'header nav ul,header nav li{display:flex;align-items:center;flex-wrap:wrap;gap:2px 14px;margin:0;padding:0;list-style:none}',
'#bcn-lang-toggle{font-size:12px!important;padding:3px 9px!important;margin-left:2px!important;min-height:28px!important}',
'.bcn-a11y{display:inline-flex;gap:4px;margin-left:2px!important;align-items:center}',
'.bcn-a11y button{font-size:12px!important;padding:3px 8px!important;min-height:28px!important}',
'.bcn-neighborhoods{margin-left:0!important}.bcn-neighborhoods summary{font-size:inherit}',
'@media(max-width:760px){header{gap:4px 12px}header nav{justify-content:flex-start;margin-left:0;gap:0 10px;font-size:15px}header nav a,header nav summary{min-height:38px;padding:5px 1px}}'
].join('');document.head.appendChild(st);})();

/* Resource pages: one More Resources block only; share buttons on every listing section, not only cards. */
(function(){
function es(){try{return localStorage.getItem('bcn-lang')==='es';}catch(e){return false;}}
function slug(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60)||'listing';}
function shareRow(title,url){
var row=document.createElement('div');row.className='bcn-share-row bcn-listing-share';
row.style.cssText='display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 14px;';
var a=document.createElement('a');a.href='https://wa.me/?text='+encodeURIComponent(title+' \u2014 '+url);a.target='_blank';a.rel='noopener';
a.textContent=es()?'Compartir en WhatsApp':'Share on WhatsApp';
a.setAttribute('aria-label',(es()?'Compartir en WhatsApp: ':'Share on WhatsApp: ')+title);
var b=document.createElement('button');b.type='button';b.textContent=es()?'Copiar enlace':'Copy link';
b.setAttribute('aria-label',(es()?'Copiar enlace: ':'Copy link: ')+title);
[a,b].forEach(function(el){el.style.cssText='display:inline-flex;align-items:center;min-height:40px;padding:6px 14px;border:2px solid #0645ad;border-radius:999px;background:#fff;color:#0645ad;font:inherit;font-weight:700;text-decoration:none;cursor:pointer;';row.appendChild(el);});
b.addEventListener('click',function(){
function done(){b.textContent=es()?'\u00a1Enlace copiado!':'Link copied!';setTimeout(function(){b.textContent=es()?'Copiar enlace':'Copy link';},2000);}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(url).then(done).catch(done);else done();
});
return row;
}
function dedupeMore(){
var blocks=[];
document.querySelectorAll('main section,.main-column section,main .more-resources,main .bcn-shared-more').forEach(function(sec){
if(blocks.indexOf(sec)>-1)return;
var eye=sec.querySelector(':scope > .eyebrow');
var head=sec.querySelector(':scope > h2');
var et=eye?eye.textContent.trim():'',ht=head?head.textContent.trim():'';
if(sec.classList.contains('more-resources')||sec.classList.contains('bcn-shared-more')||/^(More Resources|M\u00e1s recursos)$/i.test(et)||/^(Start here|Empieza aqu\u00ed)$/i.test(ht))blocks.push(sec);
});
blocks.slice(1).forEach(function(sec){sec.remove();});
}
function run(){
if(!/\/resources\//.test(location.pathname))return;
dedupeMore();
document.querySelectorAll('.bcn-listing-share').forEach(function(row){
var a=row.querySelector('a'),b=row.querySelector('button');
if(a)a.textContent=es()?'Compartir en WhatsApp':'Share on WhatsApp';
if(b&&!/copied|copiado/i.test(b.textContent))b.textContent=es()?'Copiar enlace':'Copy link';
});
document.querySelectorAll('main article.card,main section.card').forEach(function(card){
if(card.querySelector('.bcn-share-row,.bcn-share'))return;
var h=card.querySelector('h2,h3');if(!h)return;
var link=card.querySelector('a[href]');
card.appendChild(shareRow(h.textContent.trim(),link?link.href:location.href.split('#')[0]));
});
document.querySelectorAll('.main-column h2,main > h2').forEach(function(h){
if(h.closest('article.card,section.card,.more-resources,.bcn-shared-more,aside,.right-column,header,footer,#weekend,#bcn-weekend'))return;
var title=h.textContent.trim();
if(!title||/^(Start here|Empieza aqu\u00ed|More Resources|M\u00e1s recursos|Check out|Conoce|This weekend|Este fin|Get Bronx|Recibe|Looking for help|Need help|\u00bfNecesitas ayuda|Find resources|Encuentra recursos)/i.test(title))return;
var next=h.nextElementSibling;
if(next&&next.classList&&next.classList.contains('bcn-listing-share'))return;
if(!h.id){var base=slug(title),id=base,i=2;while(document.getElementById(id)){id=base+'-'+i;i++;}h.id=id;}
h.parentNode.insertBefore(shareRow(title,location.origin+location.pathname+'#'+h.id),h.nextSibling);
});
}
function boot(){run();[400,1200,2500,5000,8000].forEach(function(ms){setTimeout(run,ms);});setInterval(run,2000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* Cards that already had share buttons: hide the extra listing-share row. */
(function(){function clean(){document.querySelectorAll('main article.card,main section.card').forEach(function(card){var rows=card.querySelectorAll('.bcn-listing-share');var links=card.querySelectorAll('a[href*="wa.me"]');if(rows.length&&links.length>rows.length)rows.forEach(function(r){r.style.display='none';});});}clean();setInterval(clean,1000);})();

/* Extra card share row: hide with priority so card CSS cannot override. */
(function(){function clean(){document.querySelectorAll('main article,main section.card').forEach(function(card){var rows=card.querySelectorAll('.bcn-listing-share');var links=card.querySelectorAll('a[href*="wa.me"],a[href*="whatsapp"]');if(rows.length&&links.length>rows.length)rows.forEach(function(r){r.style.setProperty('display','none','important');});});}clean();setInterval(clean,500);})();

/* Cards with two share rows (existing + added): keep the existing one only. */
(function(){function clean(){document.querySelectorAll('main article,main section.card').forEach(function(card){var rows=card.querySelectorAll('.bcn-listing-share');if(rows.length>1)card.querySelectorAll('.bcn-share-row.bcn-listing-share').forEach(function(r){r.style.setProperty('display','none','important');});});}clean();setInterval(clean,500);})();
