/* ARCHIVED 2026-12-28 - NOT LOADED. Removed from homepage/header/rightcolumn.js:
   Search the site, A/A+/contrast buttons, per-listing Share/WhatsApp/Copy link.
   Deadlines this month is archived separately as archive/deadlines.js.
   Footer share button and EN/ES remain live. Bronx Community Network name never translates. */

// Site search (archived from rightcolumn.js)
(function(){
  var PAGES=[['Home','/'],['Resources','/resources/resources'],['Housing','/resources/housing'],['Food','/resources/food'],['Health','/resources/health'],['Work','/resources/work'],['Education','/resources/education'],['Family','/resources/family'],['Legal help','/resources/legal'],['Money and benefits','/resources/money'],['Older adults','/resources/older-adults'],['IDNYC','/resources/idnyc'],['Community','/resources/community'],['Getting around','/resources/getting-around'],['Map','/map'],['About','/about'],['Newsletter','/newsletter']];
  function es(){try{return localStorage.getItem('bcn-lang')==='es';}catch(e){return false;}}
  function build(){
    var col=document.querySelector('.right-column');if(!col||document.getElementById('bcn-site-search'))return;
    var box=document.createElement('section');box.className='card';box.id='bcn-site-search';
    box.innerHTML='<p class="eyebrow">'+(es()?'Buscar':'Search')+'</p><h2>'+(es()?'Buscar en el sitio':'Search the site')+'</h2><form role="search"><label class="sr-only" for="bcn-search-input">'+(es()?'Buscar en el sitio':'Search the site')+'</label><input id="bcn-search-input" type="search" placeholder="'+(es()?'Vivienda, comida, salud...':'Housing, food, health...')+'" style="width:100%;padding:10px;border:1px solid #ccc;border-radius:8px"><div id="bcn-search-results"></div></form>';
    col.insertBefore(box,col.firstChild);
    var input=box.querySelector('input'),out=box.querySelector('#bcn-search-results');
    input.addEventListener('input',function(){
      var q=input.value.trim().toLowerCase();out.innerHTML='';if(!q)return;
      PAGES.filter(function(p){return p[0].toLowerCase().indexOf(q)>=0;}).forEach(function(p){
        var a=document.createElement('a');a.href=p[1];a.textContent=p[0];a.style.display='block';a.style.padding='6px 0';out.appendChild(a);
      });
    });
    box.querySelector('form').addEventListener('submit',function(ev){ev.preventDefault();var first=out.querySelector('a');if(first)location.href=first.href;});
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

// Accessibility: A / A+ / contrast buttons (archived from rightcolumn.js)
(function(){
  function build(){
    var header=document.querySelector('header');if(!header||document.querySelector('.bcn-a11y'))return;
    var wrap=document.createElement('div');wrap.className='bcn-a11y';
    wrap.innerHTML='<button type="button" data-bcn-font="-1" aria-label="Smaller text">A</button><button type="button" data-bcn-font="1" aria-label="Larger text">A+</button><button type="button" data-bcn-contrast aria-label="Contrast">Contrast</button>';
    header.appendChild(wrap);
    var size=parseInt(localStorage.getItem('bcn-font')||'16',10);
    function apply(){document.documentElement.style.fontSize=size+'px';localStorage.setItem('bcn-font',String(size));}
    wrap.querySelectorAll('[data-bcn-font]').forEach(function(b){b.addEventListener('click',function(){size=Math.min(22,Math.max(14,size+parseInt(b.dataset.bcnFont,10)));apply();});});
    wrap.querySelector('[data-bcn-contrast]').addEventListener('click',function(){var on=document.documentElement.classList.toggle('bcn-contrast');localStorage.setItem('bcn-contrast',on?'1':'');});
    if(localStorage.getItem('bcn-contrast'))document.documentElement.classList.add('bcn-contrast');
    apply();
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();

// Per-listing Share / WhatsApp / Copy link (archived from rightcolumn.js)
// Footer share button was NOT part of this and remains live.
(function(){
  function shareRow(title,url){
    var row=document.createElement('div');row.className='bcn-listing-share';
    var wa=document.createElement('a');wa.href='https://wa.me/?text='+encodeURIComponent(title+' '+url);wa.target='_blank';wa.rel='noopener noreferrer';wa.textContent='Share on WhatsApp';
    var copy=document.createElement('button');copy.type='button';copy.textContent='Copy link';
    copy.addEventListener('click',function(){if(navigator.clipboard)navigator.clipboard.writeText(url);copy.textContent='Copied';});
    row.appendChild(wa);row.appendChild(copy);return row;
  }
  function run(){
    document.querySelectorAll('main article.card,main section.card').forEach(function(card){
      if(card.querySelector('.bcn-listing-share'))return;
      var h=card.querySelector('h2,h3');var title=h?h.textContent.trim():document.title;
      card.appendChild(shareRow(title,location.href));
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
})();
