// shared.js — ONE file updates every page. Loaded by weekend.js (weekend events stay in weekend.js).
// Injects/synchronizes from index.html (homepage template): header, footer,
// right column (This Weekend / Looking for help right now? / Bronx Resource Map)
// and MORE RESOURCES / Start here. Also: ES/EN toggle loader, external links open
// in a new tab (internal stay same tab), top-menu Newsletter -> /newsletter.html,
// and removes the repetitive newsletter block outside newsletter.html.
(function(){
if(window.__bcnSharedLoaded)return;window.__bcnSharedLoaded=true;
function ext(){document.querySelectorAll('a[href*="thisweekend"]').forEach(function(a){a.removeAttribute('download');a.removeAttribute('target');a.setAttribute('href','/resources/thisweekend');});document.querySelectorAll('a[href],form[action]').forEach(function(el){try{var x=new URL(el.href||el.action,location.href);if(/^https?:$/.test(x.protocol)&&x.hostname!==location.hostname){el.target='_blank';if(el.tagName==='A')el.rel='noopener noreferrer';}}catch(e){}});}
function polish(){
 document.querySelectorAll('header nav a,footer nav a').forEach(function(a){if(/^(Newsletter|Boletín)$/.test(a.textContent.trim())){a.href='/newsletter.html';a.removeAttribute('target');a.removeAttribute('rel');}});
 if(!/newsletter(?:\.html)?\/?$/.test(location.pathname)){document.querySelectorAll('.newsletter-cta,.newsletter-block,.newsletter-signup').forEach(function(e){e.remove();});document.querySelectorAll('h2,h3').forEach(function(h){if(/Get Bronx resources by email|Recibe recursos del Bronx/.test(h.textContent)){var b=h.closest('section,article,aside,div');if(b&&!b.classList.contains('layout')&&!b.classList.contains('right-column'))b.remove();}});}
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
  if(start&&!/\/resources\/resources(\.html)?$/.test(location.pathname)){var block=start.closest('section')||start.parentElement;var eyebrow=block.previousElementSibling;var wrap=document.createElement('div');wrap.className='bcn-shared-more';if(eyebrow&&/More Resources/i.test(eyebrow.textContent))wrap.appendChild(document.importNode(eyebrow,true));wrap.appendChild(document.importNode(block,true));var existing=document.querySelector('.more-resources,.bcn-shared-more');if(existing){var prev=existing.previousElementSibling;if(prev&&/More Resources/i.test(prev.textContent)&&prev.tagName!=='SECTION')prev.remove();existing.replaceWith(wrap);}else{var col=document.querySelector('.right-column');var left=col&&col.previousElementSibling;if(left)left.appendChild(wrap);else if(document.querySelector('main'))document.querySelector('main').appendChild(wrap);}}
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
 if(nav)nav.querySelectorAll('.bcn-neighborhoods').forEach(function(d){d.remove();});if(nav&&!nav.querySelector('.bcn-by-neighborhoods')){
  var res=null;nav.querySelectorAll('a,button,summary').forEach(function(a){if(!res&&/^(Resources|Recursos)/.test(a.textContent.trim()))res=a;});
  var det=document.createElement('details');det.className='';
  var sum=document.createElement('summary');sum.textContent=es?'Por vecindarios':'By Neighborhoods';sum.style.cssText='cursor:pointer;font-weight:700;padding:8px 0;text-align:left;width:100%;min-height:44px;box-sizing:border-box;display:inline-flex;align-items:center';det.appendChild(sum);
  var menu=document.createElement('ul');menu.style.cssText='list-style:none;margin:0;padding:0;width:100%;box-sizing:border-box;text-align:left';
  LINKS.slice().sort(function(a,b){return a[0].localeCompare(b[0]);}).forEach(function(l){var li=document.createElement('li');var a=document.createElement('a');a.href=l[1];a.textContent=l[0];li.appendChild(a);menu.appendChild(li);});
  det.appendChild(menu);
  var menuUl=res&&res.parentNode?res.parentNode.querySelector('.dropdown-menu'):null;var wrapLi=document.createElement('li');wrapLi.className='bcn-by-neighborhoods';wrapLi.appendChild(det);if(menuUl)menuUl.appendChild(wrapLi);
 }
 }
function boot(){init();setTimeout(init,1000);setTimeout(init,2600);setTimeout(init,4500);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

// Tidy header nav: consistent spacing/alignment/height, smaller buttons, clean phone wrap.
(function(){var st=document.createElement('style');st.id='bcn-header-tidy';st.textContent=[
'header{display:flex;flex-wrap:wrap;align-items:center;gap:8px 20px;box-sizing:border-box;max-width:100%}',
'header nav{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-end;gap:2px 14px;margin-left:auto;max-width:100%;box-sizing:border-box}',
'header nav a,header nav summary,header nav button{display:inline-flex;align-items:center;min-height:40px;padding:6px 2px;box-sizing:border-box;line-height:1.2;white-space:nowrap;font-family:"PT Serif",Georgia,serif!important;font-size:14px!important;font-weight:700!important}',
'header nav ul,header nav li{display:flex;align-items:center;flex-wrap:wrap;gap:2px 14px;margin:0;padding:0;list-style:none}',
'header #bcn-lang-toggle{font-size:14px!important;font-family:"PT Serif",Georgia,serif!important;font-weight:700!important;padding:3px 9px!important;margin-left:2px!important;min-height:28px!important}',


'.bcn-neighborhoods{margin-left:0!important}.bcn-neighborhoods summary{font-family:"PT Serif",Georgia,serif;font-weight:700;font-size:14px!important;color:inherit;padding:6px 2px!important;min-height:40px!important}',
'@media(max-width:760px){header{gap:4px 12px}header nav{justify-content:flex-start;margin-left:0;gap:0 5px;flex-wrap:nowrap;max-width:100%}header nav ul,header nav li{flex-wrap:nowrap;gap:0 5px}header nav a,header nav summary{font-size:clamp(8px,2.45vw,12px)!important;min-height:34px;padding:4px 0}header nav .bcn-neighborhoods summary{padding:4px 0!important;min-height:34px!important}header #bcn-lang-toggle{font-size:clamp(8px,2.45vw,12px)!important;padding:2px 6px!important;margin-left:0!important;min-height:24px!important;flex:none}}'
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
document.querySelectorAll('a[href*="thisweekend"]').forEach(function(a){a.removeAttribute('download');a.removeAttribute('target');a.setAttribute('href','/resources/thisweekend');});document.querySelectorAll('a[href]').forEach(function(a){var h=a.getAttribute('href');if(!h||h.indexOf('http')===0)return;if(h==='index.html'||h==='/neighborhoods/index.html'||h==='neighborhoods/index.html'||h==='index'||h==='/index')a.setAttribute('href','/');else if(h.slice(-5)==='.html')a.setAttribute('href',h.slice(-11)==='/index.html'?'/':h.slice(0,-5));else if(h.indexOf('/')<0&&h.indexOf('.')<0&&h.charAt(0)!=='#'&&h.indexOf('mailto:')!==0&&h.indexOf('tel:')!==0)a.setAttribute('href','/'+h);});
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
if(blocks.indexOf(sec)>-1)return;if(sec.closest('.bcn-shared-more')&&!sec.classList.contains('bcn-shared-more'))return;if(sec.closest('.more-resources')&&!sec.classList.contains('more-resources'))return;
var eye=sec.querySelector(':scope > .eyebrow');
var head=sec.querySelector(':scope > h2');
var et=eye?eye.textContent.trim():'',ht=head?head.textContent.trim():'';
if(sec.classList.contains('more-resources')||sec.classList.contains('bcn-shared-more')||/^(More Resources|M\u00e1s recursos)$/i.test(et)||/^(Start here|Empieza aqu\u00ed)$/i.test(ht))blocks.push(sec);
});
blocks.slice(1).forEach(function(sec){sec.remove();});
}
function run(){
if(!/\/(resources|neighborhoods)\//.test(location.pathname))return;
dedupeMore();
}
function boot(){run();[400,1200,2500,5000,8000].forEach(function(ms){setTimeout(run,ms);});setInterval(run,2000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();


// BCN follow-up: one More Resources block, all dropdown categories, visible alphabetical By Neighborhoods.
(function(){
var/**/CATS=[
['Legal & Immigration','/resources/legal','Free legal help, immigration support, and know-your-rights resources.'],
['IDNYC','/resources/idnyc','Apply for or renew your free New York City identification card.'],
['Housing & Shelter','/resources/housing','Emergency shelter, rent help, housing lotteries, and tenant rights.'],
['Food & Essentials','/resources/food','Food pantries, free meals, SNAP, and everyday essentials.'],
['Jobs','/resources/work','Job search help, training, and career support.'],
['Education & Learning','/resources/education','Schools, adult learning, libraries, and training programs.'],
['Health & Wellness','/resources/health','Clinics, mental health, health insurance, and wellness support.'],
['Money & Benefits','/resources/money','Benefits, cash assistance, tax help, and financial support.'],
['Family, Kids & Youth','/resources/family','Child care, youth programs, and family support.'],
['Older Adults & Accessibility','/resources/older-adults','Senior services, accessibility help, and caregiver support.'],
['Getting Around','/resources/getting-around','Transit, reduced fare, Access-A-Ride, and travel help.'],
['Community','/resources/community','Neighborhood groups, volunteering, and local programs.']];
function/**/norm(s){return/**/(s||'').replace(/\s+/g,' ').trim().toLowerCase();}
function/**/findBlocks(){var/**/out=[];document.querySelectorAll('section,aside,div').forEach(function(el){var/**/eye=el.querySelector(':scope > .eyebrow');var/**/h=el.querySelector(':scope > h2');if(eye&&h&&['more resources','más recursos','mas recursos'].indexOf(norm(eye.textContent))>-1&&['start here','empieza aquí','empieza aqui'].indexOf(norm(h.textContent))>-1)out.push(el);});return/**/out;}
var EYE={'/resources/legal':'Legal','/resources/idnyc':'IDNYC','/resources/housing':'Housing','/resources/food':'Food','/resources/work':'Jobs','/resources/education':'Education','/resources/health':'Health','/resources/money':'Money','/resources/family':'Family','/resources/older-adults':'Older Adults','/resources/getting-around':'Getting Around','/resources/community':'Community'};var CTA={'/resources/legal':'See legal resources →','/resources/idnyc':'See IDNYC help →','/resources/housing':'See housing resources →','/resources/food':'See food resources →','/resources/work':'See work resources →','/resources/education':'See education resources →','/resources/health':'See health resources →','/resources/money':'See money resources →','/resources/family':'See family resources →','/resources/older-adults':'See senior resources →','/resources/getting-around':'See transit resources →','/resources/community':'See community resources →'};function/**/card(c){var/**/a=document.createElement('article');a.className='card';a.setAttribute('data-bcn-cat',c[1]);a.innerHTML='<img class="foto" alt="" loading="lazy"><div><p class="eyebrow"></p><h3><a></a></h3><p></p><a class="cta"></a></div>';var/**/ps=a.querySelectorAll('p');ps[0].textContent=EYE[c[1]]||c[0];var/**/link=a.querySelector('h3 a');link.href=c[1];link.textContent=c[0];ps[1].textContent=c[2];var cta=a.querySelector('a.cta');cta.href=c[1];cta.textContent=CTA[c[1]]||'See resources →';fetch(c[1]).then(function(r){return/**/r.text();}).then(function(t){var/**/d=(new/**/DOMParser()).parseFromString(t,'text/html');var/**/im=d.querySelector('main img');if(im&&im.getAttribute('src')){var/**/img=a.querySelector('img.foto');img.src=im.getAttribute('src');img.alt=im.getAttribute('alt')||c[0];img.loading='lazy';}}).catch(function(){});return/**/a;}
function/**/normalize(){
var/**/blocks=findBlocks();
if(blocks.length&&!/^\/(index\.html)?$/.test(location.pathname)&&!/\/resources\/resources(\.html)?$/.test(location.pathname)){/* homepage only: keep original 4 side cards (IDNYC, Legal, Jobs, More Resources); other pages keep one 12-card block */
var/**/keep=blocks.filter(function(b){return/**/!!b.closest('aside');})[0]||blocks[0];
blocks.forEach(function(b){if(b!==keep)b.remove();});
if(keep.getAttribute('data-bcn-all')!=='1'){
keep.setAttribute('data-bcn-all','1');var eye=keep.querySelector(':scope > .eyebrow');if(eye)eye.textContent='More Resources';var hh=keep.querySelector('h2');if(hh)hh.textContent='All resources';
var/**/grid=keep.querySelector('.cards')||keep;
var/**/fresh=document.createElement('div');fresh.className='cards';
CATS.forEach(function(c){fresh.appendChild(card(c));});
if(grid===keep)keep.appendChild(fresh);else/**/grid.replaceWith(fresh);
}}
document.querySelectorAll('.bcn-by-neighborhoods').forEach(function(box){var nav=box.closest('nav');if(!nav){box.remove();return;}if(!nav.querySelector('a[href="/neighborhoods"]')){var li=document.createElement('li');li.className='bcn-by-neighborhoods-link';var a=document.createElement('a');a.href='/neighborhoods';a.setAttribute('data-i18n','nav.byNeighborhoods');a.textContent=/^es/.test(document.documentElement.lang||'')?'Por vecindarios':'By Neighborhoods';li.appendChild(a);var resLi=nav.querySelector('li.dropdown');if(resLi&&resLi.parentNode)resLi.parentNode.insertBefore(li,resLi.nextSibling);else if(nav.querySelector('ul'))nav.querySelector('ul').appendChild(li);}box.remove();return;
var/**/det=box.tagName==='DETAILS'?box:box.querySelector('details');if(det)det.open=true;
var/**/list=box.querySelector('ul');if(!list)return;
var/**/seen={};Array.prototype.slice.call(list.children).forEach(function(li){var/**/a=li.querySelector('a');var/**/k=a?a.getAttribute('href'):li.textContent;if(seen[k])li.remove();else/**/seen[k]=1;});
Array.prototype.slice.call(list.children).sort(function(x,y){return/**/x.textContent.trim().localeCompare(y.textContent.trim());}).forEach(function(li){list.appendChild(li);});
});
var/**/ups=document.querySelectorAll('.last-updated');
if(ups.length){ups.forEach(function(u,i){if(i>0)u.remove();});var/**/h1=document.querySelector('main h1');if(h1){var/**/intro=h1.nextElementSibling;while(intro&&(intro===ups[0]||intro.tagName!=='P'))intro=intro.nextElementSibling;var/**/anchor=intro||h1;if(anchor.nextElementSibling!==ups[0])anchor.after(ups[0]);}}
if(/neighborhoods/.test(location.pathname)){var/**/layout=document.querySelector('main.layout,main .layout');var/**/aside=document.querySelector('main aside');if(layout&&!aside){aside=document.createElement('aside');layout.appendChild(aside);}if(aside&&!aside.querySelector('#weekend')){var/**/w=document.createElement('div');w.id='weekend';aside.insertBefore(w,aside.firstChild);}}
}
var/**/n=0;function/**/tick(){normalize();if(++n<24)setTimeout(tick,500);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tick);else/**/tick();
})();
(function(){var/**/n=0;function/**/clean(){document.querySelectorAll('[data-bcn-all="1"]').forEach(function(b){b.querySelectorAll('article.card:not([data-bcn-cat])').forEach(function(a){a.remove();});});if(++n<30)setTimeout(clean,500);}clean();})();
(function(){var/**/n=0;function/**/wrap(){document.querySelectorAll('article.card[data-bcn-cat]').forEach(function(a){if(a.querySelector(':scope > div'))return;var/**/d=document.createElement('div');Array.prototype.slice.call(a.childNodes).forEach(function(ch){if(!(ch.tagName==='IMG'))d.appendChild(ch);});a.appendChild(d);});if(++n<30)setTimeout(wrap,500);}wrap();})();
(function(){var/**/st=document.createElement('style');st.textContent='';document.head.appendChild(st);})();

// More Resources: right column on all pages = only IDNYC, Legal, Jobs, More Resources (4 homepage-template cards).
// The More Resources page itself (/resources/resources) keeps its full list of all 12 in the main column.
(function(){
if(window.__bcnRightMore)return;window.__bcnRightMore=1;
var WANT=['/resources/idnyc','/resources/legal','/resources/work','/resources/resources'];
var isHome=/^\/(index\.html)?$/.test(location.pathname);
if(isHome)return; /* homepage is the template: its original 4 cards stay as-is */
var isRes=/\/resources\/resources(\.html)?\/?$/.test(location.pathname);
var tpl={},fetching=false;
function pth(a){try{return new URL(a.getAttribute('href')||'',location.origin).pathname.replace(/\.html$/,'');}catch(e){return '';}}
function findCard(w,root){var as=(root||document).querySelectorAll('article a[href]');for(var i=0;i<as.length;i++){if(pth(as[i])===w){var c=as[i].closest('article');if(c&&!c.closest('.bcn-right-more'))return c;}}return null;}
function fetchTpl(){if(fetching)return;fetching=true;['/index.html','/resources/resources'].forEach(function(u){fetch(u).then(function(r){return r.text();}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html');WANT.forEach(function(w){if(!tpl[w]){var c=findCard(w,d);if(c)tpl[w]=c;}});run();}).catch(function(){});});}
function es(){return /^es/i.test(document.documentElement.lang||'');}
function cleanMain(){
 document.querySelectorAll('h1,h2,h3').forEach(function(h){
  var t=h.textContent.trim();
  var isAll=/^(all resources|todos los recursos)$/i.test(t);
  var isStart=/^(start here|empieza aquí)$/i.test(t);
  if(!isAll&&!isStart)return;
  if(h.closest('.right-column')||h.closest('.bcn-right-more'))return;
  if(isRes&&isAll)return; /* resources page itself: list all 12 */
  var wrap=h.closest('.bcn-shared-more');
  if(wrap){wrap.remove();return;}
  var sec=h.nextElementSibling;
  while(sec&&!(sec.matches&&sec.matches('section,div.cards,section.cards')))sec=sec.nextElementSibling;
  var eye=h.previousElementSibling;
  if(sec&&sec.querySelector('article')&&!sec.closest('.right-column'))sec.remove();
  if(eye&&/more resources|más recursos/i.test(eye.textContent))eye.remove();
  h.remove();
 });
 document.querySelectorAll('.bcn-shared-more,[data-bcn-all="1"]').forEach(function(el){if(!el.closest('.right-column')&&!el.classList.contains('bcn-right-more'))el.remove();});
 if(!isRes)document.querySelectorAll('.more-resources').forEach(function(el){if(!el.closest('.right-column'))el.remove();});
}
function trim(block){
 var grid=block.querySelector('.cards')||block;
 var byWant={};
 block.querySelectorAll('article').forEach(function(a){var link=a.querySelector('a[href]');var w=link?pth(link):'';if(WANT.indexOf(w)>-1&&!byWant[w])byWant[w]=a;else a.remove();});
 WANT.forEach(function(w){if(byWant[w])grid.appendChild(byWant[w]);});
 var eye=block.querySelector('.bcn-right-eyebrow');if(eye)eye.textContent=es()?'Más recursos':'More Resources';
 var head=block.querySelector('h2');if(head)head.textContent=es()?'Empieza aquí':'Start here';
 block.removeAttribute('data-bcn-all');
 return WANT.filter(function(w){return !byWant[w];});
}
function run(){
 var rc=document.querySelector('.right-column');
 if(!rc)return;
 var block=rc.querySelector('.bcn-right-more');
 if(block){var missing=trim(block);missing.forEach(function(w){var src=findCard(w)||tpl[w];if(src){var c=src.cloneNode(true);c.removeAttribute('id');var grid=block.querySelector('.cards')||block;grid.appendChild(c);trim(block);}else fetchTpl();});cleanMain();return;}
 var cards=WANT.map(function(w){return findCard(w)||tpl[w]||null;});
 if(cards.indexOf(null)>-1){fetchTpl();return;}
 if(!document.getElementById('bcn-right-more-style')){var st=document.createElement('style');st.id='bcn-right-more-style';st.textContent='.bcn-right-more{margin:18px 0}.bcn-right-eyebrow{color:#d92323;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;margin:0 0 6px}.bcn-right-more .cards{display:grid;grid-template-columns:1fr!important;gap:14px}.bcn-right-more article{margin:0}.bcn-right-more article img{width:100%;height:110px;object-fit:cover}';document.head.appendChild(st);}
 block=document.createElement('div');block.className='bcn-right-more';
 var eye=document.createElement('p');eye.className='bcn-right-eyebrow';eye.textContent=es()?'Más recursos':'More Resources';
 var head=document.createElement('h2');head.textContent=es()?'Empieza aquí':'Start here';
 var grid=document.createElement('section');grid.className='cards';
 cards.forEach(function(src,i){var c=src.cloneNode(true);c.removeAttribute('id');var a=c.querySelector('a[href]');if(a)a.setAttribute('href',WANT[i]);grid.appendChild(c);});
 block.appendChild(eye);block.appendChild(head);block.appendChild(grid);
 var help=rc.querySelector('.helpnow');
 if(help&&help.parentNode===rc)rc.insertBefore(block,help.nextSibling);else rc.appendChild(block);
 cleanMain();
}
var n=0;function tick(){run();if(++n<80)setTimeout(tick,500);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',tick);else tick();
})();
