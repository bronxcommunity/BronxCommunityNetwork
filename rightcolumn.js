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

// Neighborhoods nav dropdown next to Resources; List your organization REMOVED (email only).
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
 }
function boot(){init();setTimeout(init,1000);setTimeout(init,2600);setTimeout(init,4500);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

// Tidy header nav: consistent spacing/alignment/height, smaller buttons, clean phone wrap.
(function(){var st=document.createElement('style');st.id='bcn-header-tidy';st.textContent=[
'header{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;box-sizing:border-box;max-width:100%}',
'header nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:2px 14px;margin-left:auto;max-width:100%;box-sizing:border-box}',
'header nav a,header nav summary,header nav button{display:inline-flex;align-items:center;min-height:40px;padding:6px 2px;box-sizing:border-box;line-height:1.2;white-space:nowrap}',
'header nav ul,header nav li{display:flex;align-items:center;flex-wrap:wrap;gap:2px 14px;margin:0;padding:0;list-style:none}',
'#bcn-lang-toggle{font-size:12px!important;padding:3px 9px!important;margin-left:2px!important;min-height:28px!important}',


'.bcn-neighborhoods{margin-left:0!important}.bcn-neighborhoods summary{font-size:inherit}',
'@media(max-width:760px){header{gap:4px 12px}header nav{justify-content:flex-start;margin-left:0;gap:0 10px;font-size:15px}header nav a,header nav summary{min-height:38px;padding:5px 1px}}'
].join('');document.head.appendChild(st);})();

/* Bronx map picture, clean URLs, external links (2026-12-28). Search, Deadlines, A/A+/contrast and per-listing share removed; archived under archive/, not loaded. EN/ES stays; Bronx Community Network name never translates. */
(function(){
var TEXT='Find verified housing, food, health, work, education, family, legal help, money and benefits, older adult, IDNYC, and community resources, plus free events, across the Bronx. Tap a pin or a listing for details, the official website, and directions.';
function fix(){
if(location.pathname.slice(-5)==='.html'&&location.pathname.indexOf('google')<0){var clean=location.pathname.slice(0,-5);if(clean.slice(-6)==='/index')clean=clean.slice(0,-6)||'/';history.replaceState(null,'',clean+location.search+location.hash);}
var can=document.querySelector('link[rel="canonical"]');if(can)can.href=location.origin+location.pathname;
document.title=document.title.replace(/Red Comunitaria del Bronx|Red de la Comunidad del Bronx/g,'Bronx Community Network');
document.querySelectorAll('header *,footer *,h1,.logo,.brand').forEach(function(el){if(el.children.length===0&&/Red Comunitaria del Bronx|Red de la Comunidad del Bronx/.test(el.textContent))el.textContent=el.textContent.replace(/Red Comunitaria del Bronx|Red de la Comunidad del Bronx/g,'Bronx Community Network');});
document.querySelectorAll('#bcn-site-search,#bcn-deadlines,.bcn-a11y,.bcn-listing-share').forEach(function(el){el.remove();});
document.querySelectorAll('a[href^="http"]').forEach(function(a){try{var u=new URL(a.href);if(u.hostname!==location.hostname){a.target='_blank';a.rel='noopener noreferrer';a.style.pointerEvents='auto';a.style.cursor='pointer';a.style.position='relative';a.style.zIndex='2';}}catch(e){}});
document.documentElement.classList.remove('bcn-contrast');document.documentElement.style.fontSize='';
try{localStorage.removeItem('bcn-contrast');localStorage.removeItem('bcn-font');}catch(e){}
document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');if(!h||h.indexOf('http')===0)return;if(h==='index.html'||h==='/neighborhoods/index.html'||h==='neighborhoods/index.html'||h==='index'||h==='/index')a.setAttribute('href','/');else if(h.slice(-5)==='.html')a.setAttribute('href',h.slice(-11)==='/index.html'?'/':h.slice(0,-5));else if(h.indexOf('/')<0&&h.indexOf('.')<0&&h.charAt(0)!=='#'&&h.indexOf('mailto:')!==0&&h.indexOf('tel:')!==0)a.setAttribute('href','/'+h);});
document.querySelectorAll('main p,main li').forEach(function(el){if(el.dataset.bcnLinked||el.querySelector('a'))return;var t=el.textContent;if(t.indexOf('Website:')<0&&t.indexOf('Sitio web:')<0)return;var rest=t.split(':').slice(1).join(':').trim().split(' ')[0];if(!rest||rest.indexOf('.')<0)return;el.dataset.bcnLinked='1';el.innerHTML=el.innerHTML.replace(rest,'<a href="https://'+rest+'" target="_blank" rel="noopener noreferrer" style="pointer-events:auto;cursor:pointer">'+rest+'</a>');});
document.querySelectorAll('.right-column img').forEach(function(img){var s=img.getAttribute('src');if(s&&s.indexOf('images/')===0)img.setAttribute('src','/'+s);});
var cards=[].slice.call(document.querySelectorAll('.right-column aside,.right-column section,aside,section'));
var card=cards.filter(function(el){return el.textContent.indexOf('Bronx Resource Map')>=0||el.textContent.indexOf('Mapa de recursos del Bronx')>=0;})[0];
if(!card)return;
card.classList.remove('helpnow');card.style.background='#fff';card.style.color='#1d2733';
var img=card.querySelector('img[src*="map-preview.jpg"]');
var hasText=[].slice.call(card.querySelectorAll('p')).some(function(p){return p.textContent.trim()===TEXT;});
if(!img||!hasText){card.setAttribute('translate','no');card.classList.add('notranslate');card.innerHTML='<p class="eyebrow">Map</p><h2>Bronx Resource Map</h2><a href="/map"><img src="/images/map-preview.jpg" alt="Bronx Resource Map" style="width:100%;height:auto;display:block;border-radius:12px;margin:10px 0"></a><p>'+TEXT+'</p><p><a class="button" href="/map">Open the map</a></p>';}
else{var h=card.querySelector('h2,h3');if(h&&h.textContent.trim()!=='Bronx Resource Map')h.textContent='Bronx Resource Map';card.querySelectorAll('a').forEach(function(a){if(a.textContent.indexOf('Open the map')>=0||a.textContent.indexOf('Abrir el mapa')>=0)a.textContent='Open the map';});}
}
fix();document.addEventListener('DOMContentLoaded',fix);setInterval(fix,700);
})();
/* Resource pages: one More Resources block only. */
(function(){
function es(){try{return localStorage.getItem('bcn-lang')==='es';}catch(e){return false;}}
function slug(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'').slice(0,60)||'listing';}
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
}
function boot(){run();[400,1200,2500,5000,8000].forEach(function(ms){setTimeout(run,ms);});setInterval(run,2000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();


/* Unified design system (2026-12-28): one header/nav, layout, right column,
   footer, cards, buttons, type, spacing and colors on every page type
   (home, resources, neighborhoods, newsletter, map, about/contact). */
(function(){
if(document.getElementById('bcn-unified'))return;
var css=[
'body{font-family:Arial,Helvetica,sans-serif!important;font-size:17px!important;line-height:1.55!important;color:#1d2733!important;background:#fff!important}',
/* Header + nav: every item incl. Neighborhoods and EN/ES identical */
'header{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:6px 24px!important;box-sizing:border-box!important;width:auto!important;max-width:none!important;margin:0!important;padding:14px 32px!important;background:#fff!important;border-bottom:1px solid #d9dee6!important}',
'header .logo,header .brand{font-family:"PT Serif",Georgia,serif!important;font-size:20px!important;line-height:1.05!important;font-weight:700!important;color:#1d2733!important;text-decoration:none!important}',
'header nav{display:flex!important;flex-wrap:wrap!important;align-items:center!important;justify-content:flex-end!important;gap:2px 16px!important;margin-left:auto!important;padding:0!important}',
'header nav ul,header nav li{display:flex!important;align-items:center!important;flex-wrap:wrap!important;gap:2px 16px!important;margin:0!important;padding:0!important;list-style:none!important}',
'header nav a,header nav summary,header nav button,header #bcn-lang-toggle{display:inline-flex!important;align-items:center!important;box-sizing:border-box!important;min-height:40px!important;margin:0!important;padding:6px 2px!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;font-family:"PT Serif",Georgia,serif!important;font-size:17px!important;font-weight:700!important;line-height:1.2!important;letter-spacing:0!important;text-transform:none!important;color:#1d2733!important;text-decoration:none!important;cursor:pointer!important;white-space:nowrap!important}',
'header nav a:hover,header nav summary:hover,header nav button:hover{color:#1d2733!important;text-decoration:underline!important;text-decoration-color:#e30613!important;text-decoration-thickness:2px!important;text-underline-offset:5px!important}',
'header nav details{margin:0!important;padding:0!important;position:relative!important}',
'header nav summary{list-style:none!important}header nav summary::-webkit-details-marker{display:none!important}',
'header nav details .dropdown-menu,header nav details>div{position:absolute!important;top:calc(100% + 6px)!important;right:0!important;z-index:60!important;min-width:240px!important;background:#fff!important;border:1px solid #d9dee6!important;border-radius:8px!important;box-shadow:0 12px 32px rgba(29,39,51,.16)!important;padding:8px!important}',
'header nav details .dropdown-menu a,header nav details>div a{display:flex!important;width:100%!important;min-height:40px!important;padding:8px 10px!important;font-family:Arial,Helvetica,sans-serif!important;font-size:15px!important;font-weight:400!important;border-radius:4px!important}',
'header nav details .dropdown-menu a:hover,header nav details>div a:hover{background:#f2f5f9!important;text-decoration:none!important}',
/* Layout + type */
'.wrap,.container{max-width:none!important;width:auto!important}',
'.layout{display:grid!important;grid-template-columns:minmax(0,1fr) 340px!important;gap:48px!important;align-items:start!important;box-sizing:border-box!important;width:auto!important;max-width:none!important;margin:0!important;padding:28px 32px 48px!important}',
'main h1{font-family:"PT Serif",Georgia,serif!important;font-size:52px!important;line-height:1.05!important;font-weight:700!important;color:#1d2733!important;margin:0 0 16px!important}',
'main h2{font-family:"PT Serif",Georgia,serif!important;font-size:30px!important;line-height:1.15!important;font-weight:700!important;color:#1d2733!important;margin:0 0 12px!important}',
'main h3{font-family:"PT Serif",Georgia,serif!important;font-size:22px!important;line-height:1.2!important;font-weight:700!important;color:#1d2733!important;margin:0 0 8px!important}',
'main p{margin:0 0 14px!important}',
'.eyebrow{font-family:Arial,Helvetica,sans-serif!important;font-size:12px!important;font-weight:700!important;letter-spacing:.12em!important;text-transform:uppercase!important;color:#e30613!important;margin:0 0 8px!important}',
'main a{color:#00008b!important}',
'main section{margin-bottom:32px!important}',
/* Cards: one border, radius, padding, background */
'.card,.guide-card,.resource-card,.listing-card,.issue-card{box-sizing:border-box!important;background:#fff!important;border:1px solid #d9dee6!important;border-radius:8px!important;box-shadow:none!important;padding:20px!important;margin:0 0 16px!important}',
'.quick-grid a,.quick a{box-sizing:border-box!important;background:#fff!important;border:1px solid #d9dee6!important;border-radius:8px!important;box-shadow:none!important;padding:16px!important;color:#1d2733!important;text-decoration:none!important}',
/* Right column: same width, stack, card treatment everywhere */
'.right_column,.right-column,.layout>aside{display:flex!important;flex-direction:column!important;gap:20px!important;width:340px!important;max-width:340px!important;box-sizing:border-box!important;margin:0!important;padding:0!important;border:0!important}',
'.right_column>*,.right-column>*,.layout>aside>*{box-sizing:border-box!important;background:#fff!important;border:1px solid #d9dee6!important;border-radius:8px!important;box-shadow:none!important;padding:20px!important;margin:0!important;width:auto!important}',
'.right_column h2,.right-column h2,.layout>aside h2{font-size:26px!important;margin:0 0 12px!important}',
'.right_column .helpnow,.right-column .helpnow,.layout>aside .helpnow,.helpnow{background:#1d2733!important;color:#fff!important;border-color:#1d2733!important}',
'.helpnow h2,.helpnow h3,.helpnow p{color:#fff!important}',
'.right_column img,.right-column img,.layout>aside img{max-width:100%!important;height:auto!important;border-radius:4px!important}',
/* Buttons + form controls */
'.gold-btn,.btn,main button[type=submit],main input[type=submit]{display:inline-flex!important;align-items:center!important;justify-content:center!important;box-sizing:border-box!important;min-height:44px!important;padding:12px 18px!important;background:#e30613!important;color:#fff!important;border:0!important;border-radius:4px!important;box-shadow:none!important;font-family:Arial,Helvetica,sans-serif!important;font-size:14px!important;font-weight:700!important;letter-spacing:.06em!important;text-transform:uppercase!important;text-decoration:none!important;cursor:pointer!important}',
'main button[class*=chip],main button[class*=filter],main button[class*=pill]{min-height:40px!important;padding:8px 14px!important;background:#fff!important;color:#1d2733!important;border:1px solid #b9c2cf!important;border-radius:999px!important;font-family:Arial,Helvetica,sans-serif!important;font-size:15px!important;font-weight:700!important;cursor:pointer!important}',
'main input:not([type=checkbox]):not([type=radio]),main select,main textarea{box-sizing:border-box!important;min-height:44px!important;padding:10px 12px!important;background:#fff!important;color:#1d2733!important;border:1px solid #b9c2cf!important;border-radius:4px!important;font-family:Arial,Helvetica,sans-serif!important;font-size:17px!important}',
/* Footer */
'footer{box-sizing:border-box!important;width:auto!important;max-width:none!important;margin:0!important;padding:36px 32px!important;background:#00008b!important;color:#fff!important;font-family:Arial,Helvetica,sans-serif!important;font-size:15px!important;line-height:1.55!important}',
'footer a{color:#fff!important}',
'footer h2,footer h3{font-family:"PT Serif",Georgia,serif!important;color:#fff!important}',
/* Phone */
'@media(max-width:900px){.layout{grid-template-columns:minmax(0,1fr)!important;gap:32px!important;padding:24px 20px 40px!important}.right_column,.right-column,.layout>aside{width:auto!important;max-width:none!important}main h1{font-size:38px!important}main h2{font-size:26px!important}}',
'@media(max-width:760px){header{padding:12px 20px!important;gap:4px 16px!important}header nav{justify-content:flex-start!important;margin-left:0!important;gap:2px 14px!important}header nav ul,header nav li{gap:2px 14px!important}header nav a,header nav summary,header nav button,header #bcn-lang-toggle{font-size:15px!important;min-height:38px!important;padding:5px 2px!important}footer{padding:32px 20px!important}}'
].join('');
var st=document.createElement('style');st.id='bcn-unified';st.textContent=css;document.head.appendChild(st);
function tidy(){
  /* Neighborhoods summary: drop one-off inline styles, match Resources arrow */
  document.querySelectorAll('.bcn-neighborhoods').forEach(function(d){d.removeAttribute('style');var s=d.querySelector('summary');if(s){s.removeAttribute('style');var t=s.textContent.trim();if(t&&t.slice(-1)!=='\u25be')s.textContent=t+' \u25be';}});
  var lang=document.getElementById('bcn-lang-toggle');if(lang)lang.removeAttribute('style');
  /* Right column: neighborhood/map pages get the same Weekend + Help + Map stack */
  var aside=document.querySelector('aside.right_column')||document.querySelector('main aside')||document.querySelector('aside');
  if(aside&&!aside.classList.contains('right_column'))aside.classList.add('right_column');
  if(aside&&!/This Weekend|Este fin de semana/.test(aside.textContent)&&!aside.dataset.bcnUnified){
    aside.dataset.bcnUnified='1';
    fetch('/index.html').then(function(r){return r.text();}).then(function(html){
      var doc=new DOMParser().parseFromString(html,'text/html');
      var src=doc.querySelector('.right_column,.right-column');
      if(!src)return;
      var keep=[].slice.call(src.children).filter(function(el){return /This Weekend|Looking for help|Bronx Resource Map/.test(el.textContent);});
      if(keep.length){aside.innerHTML='';keep.forEach(function(el){aside.appendChild(document.importNode(el,true));});}
    }).catch(function(){});
  }
}
tidy();document.addEventListener('DOMContentLoaded',tidy);
[600,1600,3200,5200].forEach(function(ms){setTimeout(tidy,ms);});
})();

/* Neighborhood pages ship only a map card in the aside and no #weekend:
   build the same Weekend + Help + Map stack every other page gets. */
(function(){
function build(){
  if(window.__bcnAsideBuilt&&Date.now()-window.__bcnAsideBuilt<2500)return;
  var aside=document.querySelector('aside.right_column')||document.querySelector('main aside')||document.querySelector('aside');
  if(!aside||document.getElementById('weekend'))return;
  window.__bcnAsideBuilt=Date.now();
  aside.classList.add('right_column');
  delete aside.dataset.bcnUnified;
  aside.innerHTML='<div id="weekend"></div>';
  var s=document.createElement('script');s.src='/weekend.js?v=20261228-unify6';document.body.appendChild(s);
}
build();document.addEventListener('DOMContentLoaded',build);
[800,2000,4000,6500,9000].forEach(function(ms){setTimeout(build,ms);});
})();
