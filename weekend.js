var __bcnW=document.getElementById("weekend");if(!__bcnW){__bcnW=document.createElement("aside");__bcnW.id="weekend";__bcnW.className="weekend";var __rc0=document.querySelector(".right-column");if(__rc0)__rc0.prepend(__bcnW);}[600,1800,3500].forEach(function(ms){setTimeout(function(){if(/\/resources\/resources(\.html)?$/.test(location.pathname))return;var sh=document.querySelectorAll('.bcn-shared-more');if(sh.length){sh.forEach(function(el,i){if(i<sh.length-1)el.remove();});document.querySelectorAll('.more-resources').forEach(function(el){if(!el.closest('.bcn-shared-more')){var p=el.previousElementSibling;if(p&&/more resources|más recursos/i.test(p.textContent))p.remove();el.remove();}});}},ms);});[400,1500,3000,6000,10000].forEach(function(ms){setTimeout(function(){var rc=document.querySelector(".right-column")||document.querySelector("main aside")||document.querySelector("aside");if(!rc)return;if(!__bcnW.innerHTML)__bcnW.innerHTML='';var all=document.querySelectorAll("#weekend");all.forEach(function(el,i){if(i>0)el.remove();});if(!rc.querySelector("#weekend")){var w=document.getElementById("weekend")||__bcnW;rc.prepend(w);}var w2=rc.querySelector("#weekend");if(w2&&rc.firstElementChild!==w2)rc.prepend(w2);},ms);});__bcnW.innerHTML = `
  <aside class="weekend">
    <p class="eyebrow" data-i18n="nav.thisweekend">This Weekend</p>
    <h2 data-i18n="home.weekend">Free things to do in the Bronx</h2>
    <div class="listing"><div class="listing-label">Sat &amp; Sun</div><div><a class="name" href="https://bronxmuseum.org/visit/" target="_blank" rel="noopener">The Bronx Museum of the Arts, Jan 2–3, 11 a.m.–6 p.m.</a></div></div>
    <div class="listing"><div class="listing-label">Saturday</div><div><a class="name" href="https://www.nycgovparks.org/events/2027/01/02/mushroom-mania" target="_blank" rel="noopener">Mushroom Mania, Jan 2, 1–2:30 p.m., Van Cortlandt Nature Center</a></div></div>
    <div class="listing"><div class="listing-label">Saturday</div><div><a class="name" href="https://www.nycgovparks.org/events/2027/01/02/seal-exploration" target="_blank" rel="noopener">Seal Exploration, Jan 2, 2–3 p.m., Orchard Beach Nature Center</a></div></div>
    <div class="listing"><div class="listing-label">Sunday</div><div><a class="name" href="https://www.nycgovparks.org/events/2027/01/03/trivia-under-the-trees" target="_blank" rel="noopener">Trivia Under The Trees, Jan 3, 1–2:30 p.m., Crotona Nature Center</a></div></div>
  <p><a class="cta" href="/resources/thisweekend">Read the full list →</a></p>
</aside>`;
// Load ES/EN toggle on every page that loads weekend.js (guard prevents duplicates on homepage).
(function(){if(window.__bcnI18nLoaded||document.querySelector('script[src*="i18n-draft.js"]'))return;var s=document.createElement('script');s.src='/i18n-draft.js';document.head.appendChild(s);})();
// Unified site rules (homepage template): right column order/style, external links in new tab, newsletter page link, no repetitive newsletter block.
(function(){
function ext(root){document.querySelectorAll('a[href*="thisweekend"]').forEach(function(a){a.removeAttribute('download');a.removeAttribute('target');a.setAttribute('href','/resources/thisweekend');});(root.querySelectorAll?root:document).querySelectorAll('a[href],form[action]').forEach(function(el){var u=el.href||el.action;try{var x=new URL(u,location.href);if(/^https?:$/.test(x.protocol)&&x.hostname!==location.hostname){el.target='_blank';if(el.tagName==='A')el.rel='noopener noreferrer';}}catch(e){}});}
function run(){
 document.querySelectorAll('header nav a,footer nav a').forEach(function(a){if(/^(Newsletter|Boletín)$/.test(a.textContent.trim())){a.href='/newsletter.html';a.removeAttribute('target');a.removeAttribute('rel');}});
 if(!/newsletter(?:\.html)?\/?$/.test(location.pathname)){document.querySelectorAll('.newsletter-cta,.newsletter-block,.newsletter-signup').forEach(function(e){e.remove();});document.querySelectorAll('h2,h3').forEach(function(h){if(/Get Bronx resources by email|Recibe recursos del Bronx/.test(h.textContent)){var b=h.closest('section,article,aside,div');if(b&&!b.classList.contains('layout')&&!b.classList.contains('right-column'))b.remove();}});}
 var w=document.getElementById('weekend');
 if(w&&w.parentElement&&!w.parentElement.dataset.bcnUnified){
  var col=w.parentElement;col.dataset.bcnUnified='1';col.classList.add('right-column');
  var st=document.createElement('style');st.textContent='.right-column{display:flex;flex-direction:column;gap:20px}.right-column>*{margin-top:0!important;margin-bottom:0!important}';document.head.appendChild(st);
  Array.prototype.slice.call(col.children).forEach(function(c){if(c!==w&&c.tagName!=='SCRIPT')c.remove();});
  var help=document.createElement('aside');help.className='helpnow';help.innerHTML='<h2>Looking for help right now?</h2><a class="gold-btn" href="/resources/resources.html">FIND RESOURCES →</a>';
  var map=document.createElement('aside');map.className='helpnow';map.innerHTML='<p class="eyebrow">Map</p><h2>Bronx Resource Map</h2><p>Find verified housing, food, health, work, education, family, legal help, money and benefits, older adults, getting around, and community resources near you.</p><a class="gold-btn" href="/map">Open the map →</a>';
  col.appendChild(help);col.appendChild(map);
 }
 ext(document);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
if(window.MutationObserver){var t;new MutationObserver(function(){clearTimeout(t);t=setTimeout(function(){ext(document);},50);}).observe(document.documentElement,{childList:true,subtree:true});}
})();
// Synchronize shared blocks from index.html: MORE RESOURCES/Start here + right column (This Weekend, Help Now, Bronx Resource Map), identical layout/style/order/spacing on every page.
(function(){if(/^\/(index\.html)?$/.test(location.pathname))return;function sync(){fetch('/index.html').then(function(r){return r.text();}).then(function(html){var doc=new DOMParser().parseFromString(html,'text/html');var hw=doc.getElementById('weekend');var w=document.getElementById('weekend');if(hw&&w&&hw.parentElement&&w.parentElement){var weekendHTML=w.innerHTML;var clone=hw.parentElement.cloneNode(true);clone.querySelectorAll('script').forEach(function(s){s.remove();});var cw=clone.querySelector('#weekend');if(cw)cw.innerHTML=weekendHTML;clone.classList.add('right-column');w.parentElement.replaceWith(clone);}var start=null;doc.querySelectorAll('h2').forEach(function(h){if(h.textContent.trim()==='Start here')start=h;});if(start&&!/\/resources\/resources(\.html)?$/.test(location.pathname)){var block=start.closest('section')||start.parentElement;var eyebrow=block.previousElementSibling;var wrap=document.createElement('div');if(eyebrow&&/More Resources/i.test(eyebrow.textContent))wrap.appendChild(document.importNode(eyebrow,true));wrap.appendChild(document.importNode(block,true));wrap.className='bcn-shared-more';var existing=document.querySelector('.more-resources,.bcn-shared-more');if(existing){var host=existing.closest('.bcn-shared-more')||existing;var prev=host.previousElementSibling;if(prev&&/More Resources/i.test(prev.textContent)&&prev.tagName!=='SECTION')prev.remove();host.replaceWith(wrap);}else{var col=document.querySelector('.right-column');var left=col&&col.previousElementSibling;if(left)left.appendChild(wrap);else if(document.querySelector('main'))document.querySelector('main').appendChild(wrap);}}document.querySelectorAll('a[href],form[action]').forEach(function(el){try{var x=new URL(el.href||el.action,location.href);if(/^https?:$/.test(x.protocol)&&x.hostname!==location.hostname){el.target='_blank';if(el.tagName==='A')el.rel='noopener noreferrer';}}catch(e){}});}).catch(function(){});}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',sync);else sync();})();
// rightcolumn.js: one file updates header/footer/right column/More Resources on every page.
(function(){if(window.__bcnSharedLoaded||document.querySelector('script[src*="rightcolumn.js"]'))return;var s=document.createElement('script');s.src='/rightcolumn.js?v=20261230-card2';document.head.appendChild(s);})();

// Cache-busted reload of shared files so dictionary/layout updates go live immediately.
(function(){var st=document.createElement('style');st.textContent='section.card.resource-card{display:block!important}header #bcn-lang-toggle{margin-left:2px!important;font-size:14px!important;padding:3px 9px!important}@media(max-width:760px){header #bcn-lang-toggle{font-size:clamp(8px,2.45vw,12px)!important}}';document.head.appendChild(st);['/i18n-draft.js?v=20261229-fix7','/rightcolumn.js?v=20261230-card2'].forEach(function(u){var s=document.createElement('script');s.src=u;document.head.appendChild(s);});})();

// Fresh shared files: search (rightcolumn.js), Spanish dictionary, deadlines block.
(function(){['/i18n-draft.js?v=20261229-fix7','/rightcolumn.js?v=20261230-card2'].forEach(function(u){var s=document.createElement('script');s.src=u;document.head.appendChild(s);});})();

(function(){['/i18n-draft.js?v=20261229-fix7','/rightcolumn.js?v=20261230-card2'].forEach(function(u){var s=document.createElement('script');s.src=u;document.head.appendChild(s);});})();

(function(){['/i18n-draft.js?v=20261229-fix7','/rightcolumn.js?v=20261230-card2','/neighborhoods.js?v=20261230-card1-j'].forEach(function(u){var s=document.createElement('script');s.src=u;document.head.appendChild(s);});})();

(function(){['/i18n-draft.js?v=20261229-fix7','/rightcolumn.js?v=20261230-card2','/neighborhoods.js?v=20261230-card1-k'].forEach(function(u){var s=document.createElement('script');s.src=u;document.head.appendChild(s);});})();

(function(){['/i18n-draft.js?v=20261229-fix7','/rightcolumn.js?v=20261230-card2','/neighborhoods.js?v=20261230-card1-l'].forEach(function(u){var s=document.createElement('script');s.src=u;document.head.appendChild(s);});})();

(function(){['/i18n-draft.js?v=20261229-fix7','/rightcolumn.js?v=20261230-card2','/neighborhoods.js?v=20261230-card1-m'].forEach(function(u){var s=document.createElement('script');s.src=u;document.head.appendChild(s);});})();
(function(){var/**/s=document.createElement('script');s.src='/rightcolumn.js?v=20261230-card2';document.body.appendChild(s);})();
(function(){var/**/s=document.createElement('script');s.src='/rightcolumn.js?v=20261230-card2';document.body.appendChild(s);})();
(function(){var/**/s=document.createElement('script');s.src='/rightcolumn.js?v=20261230-card2';document.body.appendChild(s);})();
(function(){var/**/s=document.createElement('script');s.src='/rightcolumn.js?v=20261230-card2';document.body.appendChild(s);})();

// More Resources right-column 4-card rule: load fresh rightcolumn.js.
(function(){var s=document.createElement('script');s.src='/rightcolumn.js?v=20261230-right4';document.head.appendChild(s);})();



(function(){var s=document.createElement('script');s.src='/rightcolumn.js?v=20261230-right5';document.head.appendChild(s);})();

