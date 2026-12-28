document.getElementById("weekend").innerHTML = `
  <aside class="weekend">
    <p class="eyebrow" data-i18n="nav.thisweekend">This Weekend</p>
    <h2 data-i18n="home.weekend">Free things to do in the Bronx</h2>
    <div class="listing"><div class="listing-label">Sat &amp; Sun</div><div><a class="name" href="https://bronxmuseum.org/visit/" target="_blank" rel="noopener">The Bronx Museum of the Arts, Jan 2–3, 11 a.m.–6 p.m.</a></div></div>
    <div class="listing"><div class="listing-label">Saturday</div><div><a class="name" href="https://www.nycgovparks.org/events/2027/01/02/mushroom-mania" target="_blank" rel="noopener">Mushroom Mania, Jan 2, 1–2:30 p.m., Van Cortlandt Nature Center</a></div></div>
    <div class="listing"><div class="listing-label">Saturday</div><div><a class="name" href="https://www.nycgovparks.org/events/2027/01/02/seal-exploration" target="_blank" rel="noopener">Seal Exploration, Jan 2, 2–3 p.m., Orchard Beach Nature Center</a></div></div>
    <div class="listing"><div class="listing-label">Sunday</div><div><a class="name" href="https://www.nycgovparks.org/events/2027/01/03/trivia-under-the-trees" target="_blank" rel="noopener">Trivia Under The Trees, Jan 3, 1–2:30 p.m., Crotona Nature Center</a></div></div>
  <p><a class="cta" href="/resources/thisweekend.html">Read the full list →</a></p>
</aside>`;
// Load ES/EN toggle on every page that loads weekend.js (guard prevents duplicates on homepage).
(function(){if(window.__bcnI18nLoaded||document.querySelector('script[src*="i18n-draft.js"]'))return;var s=document.createElement('script');s.src='/i18n-draft.js';document.head.appendChild(s);})();
