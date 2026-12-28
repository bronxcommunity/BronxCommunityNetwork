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
