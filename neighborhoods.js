// neighborhoods.js - best-covered neighborhoods from verified map pins (27 listings, verified Dec 27, 2026).
// Only resources physically in each neighborhood. Counts: Mott Haven-Melrose 11, Crotona-East Tremont 5,
// Fordham-Kingsbridge & Grand Concourse 5, North Bronx 4. (Soundview pantry + Pelham Bay event held: 1 each.)
(function(){
var CATS={Housing:['Housing','Vivienda','/resources/housing.html'],Food:['Food','Comida','/resources/food.html'],Health:['Health','Salud','/resources/health.html'],Work:['Work','Trabajo','/resources/work.html'],Education:['Education','Educación','/resources/education.html'],Family:['Family','Familia','/resources/family.html'],Legal:['Legal help','Ayuda legal','/resources/legal.html'],Money:['Money & benefits','Dinero y beneficios','/resources/money.html'],Older:['Older adults','Adultos mayores','/resources/older-adults.html'],IDNYC:['IDNYC','IDNYC','/resources/idnyc.html'],Community:['Community','Comunidad','/resources/community.html']};
var DATA={
'mott-haven-melrose':{name:'Mott Haven & Melrose',items:[
['Housing','Prevention Assistance and Temporary Housing (PATH)','DHS intake center where families with children apply for shelter.','151 East 151st Street, Bronx, NY','718-503-6400'],
['Food','Catholic Charities Community Services – South Bronx Center','One-stop center with a food pantry and Food Hub.','402 East 152nd Street, Bronx, NY 10455','888-744-7900'],
['Health','BOOM!Health Harm Reduction Center','Meals, showers, clothing, laundry, rapid HIV and hepatitis testing.','226 East 144th St, Bronx, NY 10451',''],
['Work','Per Scholas New York','No-cost tech training, certifications, and career coaching.','804 E 138th St #2, Bronx, NY 10454','(718) 991-8400'],
['Work','BronxWorks Workforce Development','Job readiness, training, and career help.','550 E. 142nd Street, Bronx, NY','718.993.8880'],
['Education','The Knowledge House','High-tech training and Innovation Fellowship, free.','79 Alexander Avenue, Suite 51A, Bronx, NY 10454',''],
['Education','Hostos Community College','CUNY community college: associate degrees and continuing education.','500 Grand Concourse, Bronx, NY 10451','718-518-4444'],
['Family','Masa','Education, family support, and leadership programs.','2770 Third Avenue, 1st Floor, Bronx, NY 10455','(646) 481-5890'],
['Family',"Bronx Children's Museum",'Programs for young visitors and caregivers.','725 Exterior Street, 2nd Floor, Bronx, NY 10451','718.775.3450'],
['Legal','The Bronx Defenders','Legal and non-legal support, including housing.','360 East 161st St., Bronx, NY','(718) 838-7878'],
['Legal','The Legal Aid Society — Bronx Neighborhood Office','Free civil legal help.','260 E. 161st Street, Bronx, New York 10451','718-991-4758']]},
'crotona-east-tremont':{name:'Crotona & East Tremont',items:[
['Health','Urban Health Plan – Plaza Del Castillo Health Center','Pediatrics, adult medicine, women\'s health and specialty care; bilingual team.','1515 Southern Boulevard, Bronx, NY 10460','(718) 589-4755'],
['Money','HRA Benefits Access Center Crotona','Benefits access center with HEAP services.','1910 Monterey Ave, 3rd Floor, Bronx, NY 10457',''],
['IDNYC','IDNYC Bronx Monterey','Free NYC ID enrollment; walk-ins Wednesdays.','1910 Monterey Ave., 3rd Floor, Bronx, NY','311'],
['Older','BronxWorks East Concourse Older Adult Center','Breakfast and lunch, exercise, classes for adults 60+; English and Spanish.','236 E Tremont Ave, Bronx, NY 10457','718.731.6300'],
['Community','Trivia Under The Trees','Free Urban Park Rangers trivia, Sun Jan 3, 2027, 1:00-2:30 p.m.','Crotona Nature Center, Crotona Park, Bronx, NY','(718) 846-2731']]},
'fordham-kingsbridge-concourse':{name:'Fordham–Kingsbridge & Grand Concourse',items:[
['Housing','BronxWorks Homebase – Carolyn McLaughlin Community Center','Homelessness and shelter prevention, back-rent and eviction help.','1130 Grand Concourse, Bronx, NY 10456',''],
['Food','Part of the Solution (POTS)','Food pantry for groceries and community kitchen lunch.','2759 Webster Avenue, Bronx, New York 10458','718-220-4892 x101'],
['Education','Bronx Library Center','Largest public library in the Bronx: collections, computers, programs.','310 East Kingsbridge Road, Bronx, NY 10458','718-579-4244'],
['Money','Ariva','Year-round free tax preparation and financial counseling.','69 East 167th St., Bronx, NY 10452','(718) 292-2983'],
['Community','The Bronx Museum of the Arts','Exhibitions and events, always free for everyone.','1040 Grand Concourse, The Bronx, NY 10456','718-681-6000']]},
'north-bronx':{name:'North Bronx: Norwood, Riverdale & Van Cortlandt',items:[
['Health','Montefiore Einstein Hospital—Moses Campus','Hospital campus in Norwood.','111 East 210th Street, Bronx, NY 10467','718-920-4321'],
['Older','R.A.I.N. Boston Road Older Adult Center','Older adult center for adults 60+.','2424 Boston Road, Bronx, NY 10467','718-547-8827'],
['Community','Wave Hill','Gardens, galleries, cafe and conservatory in Riverdale.','4900 Independence Avenue, Bronx, NY','718.549.3200'],
['Community','Mushroom Mania','Free Urban Park Rangers discovery walk, Sat Jan 2, 2027, 1:00-2:30 p.m.','Van Cortlandt Nature Center, West 246th Street and Broadway, Bronx, NY','(718) 548-0912']]}};
function init(){
 var root=document.getElementById('neighborhood-root');if(!root||root.dataset.done)return;
 var slug=document.body.dataset.neighborhood||location.pathname.split('/').pop().replace('.html','');
 var d=DATA[slug];if(!d)return;root.dataset.done='1';
 var es=false;try{es=localStorage.getItem('bcn-lang')==='es';}catch(e){}
 var cats=[];d.items.forEach(function(i){if(cats.indexOf(i[0])<0)cats.push(i[0]);});
 var h1=document.querySelector('main h1');var upd=document.querySelector('.updated');var updText=upd?upd.textContent:'';if(upd)upd.remove();if(h1&&!document.querySelector('.bcn-nb-top')){h1.insertAdjacentHTML('afterend','<hr class="thick-rule bcn-nb-top"><p class="eyebrow">By Neighborhoods</p>');}var html='<p><strong>'+(es?'Recursos verificados ubicados físicamente en este vecindario: ':'Verified resources physically located in this neighborhood: ')+d.items.length+'</strong></p><p><strong>'+updText+'</strong></p><img class="page-photo" src="/images/map-preview.jpg" alt="Map of the Bronx"><hr class="thick-rule">';
 html+='<label style="display:block;margin:12px 0 6px;font-weight:700" for="bcn-jump">'+(es?'Ir a una sección':'Jump to a section')+'</label><select id="bcn-jump" style="width:100%;max-width:100%;box-sizing:border-box;padding:12px;min-height:44px;font-size:1rem"><option value="">'+(es?'Elige una sección…':'Choose a section…')+'</option>'+cats.map(function(c){return '<option value="sec-'+c+'">'+CATS[c][es?1:0]+'</option>';}).join('')+'</select>';
 cats.forEach(function(c){html+='<section id="sec-'+c+'" style="margin-top:24px"><h2>'+CATS[c][es?1:0]+'</h2>';
  d.items.filter(function(i){return i[0]===c;}).forEach(function(i){
   var tel=i[4]?'<p><a href="tel:'+i[4].replace(/[^0-9+]/g,'')+'">'+(es?'Llamar: ':'Call: ')+i[4]+'</a></p>':'';
   html+='<article class="card"><img class="foto" src="/images/map-preview.jpg" alt="'+CATS[c][es?1:0]+'" loading="lazy" data-cat-img="'+CATS[c][2]+'"><div><p class="eyebrow">'+CATS[c][es?1:0]+'</p><h3><a href="'+CATS[c][2]+'">'+i[1]+'</a></h3><p>'+i[2]+' '+i[3]+'</p>'+tel+'<a class="cta" href="https://www.google.com/maps/dir/?api=1&destination='+encodeURIComponent(i[1]+' '+i[3])+'" target="_blank" rel="noopener">'+(es?'Cómo llegar →':'Get directions →')+'</a></div></article>';});
  html+='</section>';});
 root.innerHTML=html;root.querySelectorAll('img.foto[data-cat-img]').forEach(function(im){fetch(im.getAttribute('data-cat-img')).then(function(r){return r.text();}).then(function(t){var d=new DOMParser().parseFromString(t,'text/html');var src=d.querySelector('main img');if(src&&src.getAttribute('src')){im.src=src.getAttribute('src');im.alt=src.getAttribute('alt')||im.alt;}}).catch(function(){});});
 var sel=document.getElementById('bcn-jump');sel.addEventListener('change',function(){var t=document.getElementById(sel.value);if(t)t.scrollIntoView({behavior:'smooth',block:'start'});});
}
function boot(){init();setTimeout(init,700);}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();
