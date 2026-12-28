// deadlines.js - Deadlines this month (homepage). Update MONTHLY: edit ITEMS below only.
// Publish only dates confirmed on the official source page linked in each item. Hold unverified dates out.
// Verified 2026-12-28: NYC DOE (kindergarten, 3-K, Pre-K), NYC DCWP (Free Tax Prep), NY OTDA (HEAP).
(function(){
var ITEMS=[
{en:['January 2027','NYC Free Tax Prep starts','Free tax filing help at 100+ sites in all five boroughs for eligible New Yorkers.','Official source: NYC DCWP'],es:['Enero de 2027','Comienza NYC Free Tax Prep','Ayuda gratuita para declarar impuestos en más de 100 sitios en los cinco condados para neoyorquinos elegibles.','Fuente oficial: NYC DCWP'],url:'https://www.nyc.gov/site/dca/talk-money/file-your-taxes.page'},
{en:['Jan 4, 2027','Emergency HEAP opens','Emergency heating help for eligible households. Regular HEAP opened Nov 2, 2026.','Official source: NY OTDA'],es:['4 de enero de 2027','Abre HEAP de emergencia','Ayuda de emergencia para calefacción para hogares elegibles. HEAP regular abrió el 2 de noviembre de 2026.','Fuente oficial: NY OTDA'],url:'https://otda.ny.gov/programs/heap/'},
{en:['Jan 13, 2027','3-K & Pre-K applications open','Apply for fall 2027 3-K and Pre-K through MySchools.','Official source: NYC Public Schools'],es:['13 de enero de 2027','Abren las solicitudes de 3-K y Pre-K','Solicita 3-K y Pre-K para el otoño de 2027 en MySchools.','Fuente oficial: NYC Public Schools'],url:'https://www.schools.nyc.gov/enrollment/enroll-grade-by-grade/pre-k'},
{en:['Jan 22, 2027','Kindergarten applications close','Last day to apply for fall 2027 kindergarten. Apply before the deadline.','Official source: NYC Public Schools'],es:['22 de enero de 2027','Cierran las solicitudes de kindergarten','Último día para solicitar kindergarten para el otoño de 2027. Solicita antes de la fecha límite.','Fuente oficial: NYC Public Schools'],url:'https://www.schools.nyc.gov/enrollment/enroll-grade-by-grade/kindergarten'}];
function init(){
 if(document.getElementById('bcn-deadlines'))return;
 if(!/\/(index\.html)?$/.test(location.pathname))return;
 var es=false;try{es=localStorage.getItem('bcn-lang')==='es';}catch(e){}
 var box=document.createElement('section');box.id='bcn-deadlines';box.setAttribute('aria-label',es?'Fechas límite de este mes':'Deadlines this month');
 box.style.cssText='border:3px solid #0645ad;padding:16px;margin:16px 0;box-sizing:border-box;max-width:100%;min-width:0;background:#fff';
 var h=document.createElement('h2');h.textContent=es?'Fechas límite de este mes':'Deadlines this month';h.style.cssText='margin:0 0 4px;font-size:1.35rem';box.appendChild(h);
 var sub=document.createElement('p');sub.textContent=es?'Fechas confirmadas en fuentes oficiales. Actualizado cada mes.':'Dates confirmed on official sources. Updated monthly.';sub.style.cssText='margin:0 0 12px';box.appendChild(sub);
 var list=document.createElement('div');list.style.cssText='display:flex;flex-direction:column;gap:12px;max-width:100%';
 ITEMS.forEach(function(it){var t=es?it.es:it.en;var d=document.createElement('article');d.style.cssText='border-top:1px solid #ccc;padding-top:10px;min-width:0;overflow-wrap:break-word';
  var date=document.createElement('div');date.textContent=t[0];date.style.cssText='font-weight:800;color:#0645ad';d.appendChild(date);
  var title=document.createElement('h3');title.textContent=t[1];title.style.cssText='margin:2px 0;font-size:1.1rem';d.appendChild(title);
  var p=document.createElement('p');p.textContent=t[2];p.style.cssText='margin:0 0 4px';d.appendChild(p);
  var a=document.createElement('a');a.href=it.url;a.target='_blank';a.rel='noopener noreferrer';a.textContent=t[3]+' \u2197';d.appendChild(a);
  list.appendChild(d);});
 box.appendChild(list);
 var search=document.getElementById('bcn-site-search');
 var anchor=search?(search.parentElement||search):null;
 if(anchor&&anchor.parentNode){anchor.parentNode.insertBefore(box,anchor.nextSibling);return;}
 var main=document.querySelector('main');if(main)main.insertBefore(box,main.children[1]||null);
}
function boot(){init();setTimeout(init,700);setTimeout(init,2000);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

// Dropdown: heading visible, tap opens dates, closed by default.
(function(){function fix(){var box=document.getElementById('bcn-deadlines');if(!box||box.dataset.dropdown)return;var h=box.querySelector('h2');if(!h)return;box.dataset.dropdown='1';var det=document.createElement('details');var sum=document.createElement('summary');sum.style.cssText='cursor:pointer;min-height:44px;display:flex;align-items:center;box-sizing:border-box';h.style.margin='0';sum.appendChild(h);det.appendChild(sum);Array.prototype.slice.call(box.children).forEach(function(c){det.appendChild(c);});box.appendChild(det);}function boot(){fix();setTimeout(fix,800);setTimeout(fix,2200);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();})();
