// Bronx Community Network ES/EN toggle. Hand-written Spanish dictionary.
// Loaded on the homepage directly and on other pages via weekend.js.
// Translates data-i18n keys plus exact visible text (hero, intro, mission,
// every homepage card, right column, newsletter, footer), nav and headings
// on other pages, placeholders/aria labels, and dynamic weekend dates.
// Proper names (organizations, places, events) stay as written.
const BCN_ES_APPROVED=true;
const BCN_ES={
'nav.home':'Inicio','nav.resources':'Recursos','nav.thisweekend':'Este fin de semana','nav.map':'Mapa','nav.about':'Nosotros','nav.newsletter':'Boletín','nav.contact':'Contacto','nav.more':'Más recursos',
'nav.housing':'Vivienda y refugio','nav.food':'Comida y artículos esenciales','nav.health':'Salud y bienestar','nav.work':'Trabajo y capacitación','nav.education':'Educación y jóvenes','nav.family':'Familia y niños','nav.money':'Dinero y beneficios','nav.older':'Adultos mayores','nav.legal':'Ayuda legal e inmigración','nav.community':'Comunidad',
'home.kicker':'Conectando al Bronx con recursos, eventos y oportunidades','home.h1':'Bronx Community Network','home.lede':'Nuestra misión es conectar a los residentes del Bronx con los recursos y las oportunidades que necesitan para salir adelante, ya sea vivienda, comida, atención médica, empleo o apoyo comunitario.','home.cta':'Encuentra recursos cerca de ti',
'finder.h2':'Necesito ayuda con…','finder.label':'Elige lo que necesitas','finder.choose':'Elige una opción…','finder.go':'Encuentra ayuda cerca de mí','finder.housing':'Un lugar para dormir','finder.food':'Comida','finder.rent':'Ayuda con la renta','finder.health':'Un médico','finder.work':'Un empleo','finder.education':'Clases o GED','finder.legal':'Ayuda legal','finder.money':'Dinero y beneficios','finder.family':'Niños y familia','finder.idnyc':'Una tarjeta de identificación',
'helpnow.h2':'¿Necesitas ayuda ahora mismo?','helpnow.emergency':'Emergencia: llama al 911','helpnow.311':'Servicios de la ciudad: llama al 311','helpnow.crisis':'Crisis de salud mental: llama o envía un mensaje de texto al 988',
'footer.tagline':'Conectando a los residentes del Bronx con recursos, eventos y oportunidades','footer.call311':'Llama al 311','newsletter.h2':'Recibe recursos del Bronx por correo electrónico','newsletter.cta':'Suscribirse al boletín'
};
const BCN_ES_TEXT={
"Home":"Inicio","About":"Nosotros","About Us":"Sobre nosotros","Newsletter":"Boletín","Contact":"Contacto","Resources":"Recursos","More Resources":"Más recursos","More":"Más","Community":"Comunidad","This Weekend":"Este fin de semana","Map":"Mapa","Resource Map":"Mapa de recursos","Bronx Resource Map":"Mapa de recursos del Bronx",
"Housing":"Vivienda","Housing & Shelter":"Vivienda y refugio","Food":"Comida","Food & Essential":"Comida y artículos esenciales","Food & Essentials":"Comida y artículos esenciales","Health":"Salud","Health & Wellness":"Salud y bienestar","Work":"Trabajo","Work & Training":"Trabajo y capacitación","Jobs & Training":"Empleos y capacitación","Education":"Educación","Education & Youth":"Educación y jóvenes","Family":"Familia","Family & Kids":"Familia y niños","Money":"Dinero","Money & Benefits":"Dinero y beneficios","Older Adults":"Adultos mayores","Legal":"Legal","Legal Help":"Ayuda legal","Legal Help & Immigration":"Ayuda legal e inmigración","IDNYC":"IDNYC",
"Connecting the Bronx to resources, events & opportunities":"Conectando al Bronx con recursos, eventos y oportunidades",
"Our mission is to connect Bronx residents with the resources and opportunities they need to thrive — whether it is housing, food, healthcare, employment, or community support.":"Nuestra misión es conectar a los residentes del Bronx con los recursos y las oportunidades que necesitan para salir adelante, ya sea vivienda, comida, atención médica, empleo o apoyo comunitario.",
"Our mission is to connect Bronx residents with the resources and opportunities they need to thrive - whether it is housing, food, healthcare, employment, or community support.":"Nuestra misión es conectar a los residentes del Bronx con los recursos y las oportunidades que necesitan para salir adelante, ya sea vivienda, comida, atención médica, empleo o apoyo comunitario.",
"Find resources near you":"Encuentra recursos cerca de ti","I need help with…":"Necesito ayuda con…","I need help with...":"Necesito ayuda con…","Choose what you need":"Elige lo que necesitas","Choose one…":"Elige una opción…","Choose one...":"Elige una opción…","Find help near me":"Encuentra ayuda cerca de mí","A place to sleep":"Un lugar para dormir","Help with rent":"Ayuda con la renta","A doctor":"Un médico","A job":"Un empleo","Classes or GED":"Clases o GED","Kids & family":"Niños y familia","An ID card":"Una tarjeta de identificación","Something else":"Otra cosa",
"Legal help & immigration":"Ayuda legal e inmigración","Nonprofits offering free legal advice":"Organizaciones sin fines de lucro que ofrecen asesoría legal gratuita","Note: some organizations require a scheduled consultation, and it is not always walk-in.":"Nota: algunas organizaciones requieren una cita programada; no siempre atienden sin cita.","Read full list →":"Ver la lista completa →","Read full list":"Ver la lista completa",
"Free NYC ID Card":"Tarjeta de identificación gratuita de NYC","A free photo ID for any New Yorker 10 and up, no matter their immigration status.":"Una identificación con foto gratuita para cualquier neoyorquino de 10 años en adelante, sin importar su estatus migratorio.","Read full details →":"Ver todos los detalles →","Read full details":"Ver todos los detalles",
"Start here":"Empieza aquí","Housing help, explained clearly":"Ayuda con vivienda, explicada con claridad","Where to go, what to bring, and what to expect. Verified before posting.":"A dónde ir, qué llevar y qué esperar. Verificado antes de publicarse.","See housing resources →":"Ver recursos de vivienda →","See housing resources":"Ver recursos de vivienda",
"Food support near you":"Apoyo alimentario cerca de ti","Pantries, meal programs, diapers and essentials, with days and hours verified first.":"Despensas, programas de comidas, pañales y artículos esenciales, con días y horarios verificados primero.","See food resources →":"Ver recursos de comida →","See food resources":"Ver recursos de comida",
"Jobs and training opportunities":"Oportunidades de empleo y capacitación","Openings, training programs, and deadlines Bronx residents can act on.":"Vacantes, programas de capacitación y fechas límite que los residentes del Bronx pueden aprovechar.","See work resources →":"Ver recursos de empleo →","See work resources":"Ver recursos de empleo",
"Check out our weekly resources available for Bronx residents":"Conoce los recursos semanales disponibles para los residentes del Bronx","Education, childcare, youth programs, and family support in one place.":"Educación, cuidado infantil, programas para jóvenes y apoyo familiar en un solo lugar.","See more resources →":"Ver más recursos →","See more resources":"Ver más recursos",
"Free things to do in the Bronx":"Cosas gratis para hacer en el Bronx","Looking for help right now?":"¿Necesitas ayuda ahora mismo?","FIND RESOURCES →":"BUSCAR RECURSOS →","Find resources →":"Buscar recursos →","Find resources":"Buscar recursos",
"See places near you that offer help, including food, health care, and more.":"Mira lugares cerca de ti que ofrecen ayuda, incluida comida, atención médica y más.","OPEN THE MAP →":"ABRIR EL MAPA →","Open the resource map →":"Abrir el mapa de recursos →","Open the map →":"Abrir el mapa →","Open the map":"Abrir el mapa",
"Get Bronx resources by email":"Recibe recursos del Bronx por correo electrónico","Sign up for the Bronx Community Network newsletter: local resources, events, and opportunities.":"Suscríbete al boletín de Bronx Community Network: recursos locales, eventos y oportunidades.","Sign up for the newsletter":"Suscribirse al boletín","Email address":"Dirección de correo electrónico","Subscribe":"Suscribirse","Sign up":"Suscribirse",
"Connecting Bronx residents to resources, events & opportunities":"Conectando a los residentes del Bronx con recursos, eventos y oportunidades","Social media":"Redes sociales","Share this page":"Compartir esta página","Call 311":"Llama al 311","Emergency: call 911":"Emergencia: llama al 911","City services: call 311":"Servicios de la ciudad: llama al 311","Mental health crisis: call or text 988":"Crisis de salud mental: llama o envía un mensaje de texto al 988",
"Our Mission":"Nuestra misión","What We Do":"Lo que hacemos","Why are we here?":"¿Por qué estamos aquí?","Meet the Founder":"Conoce al fundador","Founder, Bronx Community Network":"Fundador, Bronx Community Network","Founder":"Fundador","Get Involved":"Participa","Volunteer":"Voluntariado","Donate":"Donar","Events":"Eventos","Free events":"Eventos gratuitos",
"Find help near you":"Encuentra ayuda cerca de ti","All categories":"Todas las categorías","All":"Todos","Search":"Buscar","Search resources":"Buscar recursos","Search by name or keyword":"Buscar por nombre o palabra clave","Open now":"Abierto ahora","Near me":"Cerca de mí","Directions":"Cómo llegar","Call":"Llamar","Website":"Sitio web","Hours":"Horario","Address":"Dirección","Free":"Gratis","Verified before posting.":"Verificado antes de publicarse.","Last updated":"Última actualización","Back to resources":"Volver a recursos","Back to home":"Volver al inicio","Page not found":"Página no encontrada","Toggle navigation":"Abrir o cerrar el menú","Menu":"Menú","Close":"Cerrar",
"Bronx Resources, Help & Events | Bronx Community Network":"Recursos, ayuda y eventos del Bronx | Bronx Community Network","About Us | Bronx Community Network":"Sobre nosotros | Bronx Community Network","Bronx Resource Map | Bronx Community Network":"Mapa de recursos del Bronx | Bronx Community Network","Resources | Bronx Community Network":"Recursos | Bronx Community Network","Housing & Shelter | Bronx Community Network":"Vivienda y refugio | Bronx Community Network","Legal & Immigration":"Ayuda legal e inmigración","Jobs":"Empleos","Education & Learning":"Educación y aprendizaje","Family, Kids & Youth":"Familia, niños y jóvenes","Older Adults & Accessibility":"Adultos mayores y accesibilidad","Getting Around":"Cómo moverse","Connecting Bronx residents with resources, events, and opportunities":"Conectando a los residentes del Bronx con recursos, eventos y oportunidades","Read the full list →":"Ver la lista completa →","Open the resource map":"Abrir el mapa de recursos"
};
const BCN_MONTHS={January:'enero',February:'febrero',March:'marzo',April:'abril',May:'mayo',June:'junio',July:'julio',August:'agosto',September:'septiembre',October:'octubre',November:'noviembre',December:'diciembre',Jan:'ene.',Feb:'feb.',Mar:'mar.',Apr:'abr.',Jun:'jun.',Jul:'jul.',Aug:'ago.',Sep:'sep.',Sept:'sep.',Oct:'oct.',Nov:'nov.',Dec:'dic.'};
function bcnTranslateString(s){
 var t=s.trim(); if(!t) return s;
 if(BCN_ES_TEXT[t]) return s.replace(t,BCN_ES_TEXT[t]);
 var m=t.match(/^Last updated:\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{1,2}),\s+(\d{4})$/);
 if(m) return s.replace(t,'Última actualización: '+m[2]+' de '+BCN_MONTHS[m[1]]+' de '+m[3]);
 m=t.match(/^(\d+)\s+min walk$/); if(m) return s.replace(t,m[1]+' min a pie');
 var out=t.replace(/Sat\s*&\s*Sun/g,'sáb. y dom.').replace(/\bSaturday\b/g,'sábado').replace(/\bSunday\b/g,'domingo').replace(/\bMonday\b/g,'lunes').replace(/\bTuesday\b/g,'martes').replace(/\bWednesday\b/g,'miércoles').replace(/\bThursday\b/g,'jueves').replace(/\bFriday\b/g,'viernes').replace(/\bToday\b/g,'Hoy').replace(/\bTomorrow\b/g,'Mañana');
 out=out.replace(/\b(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sep|Sept|Oct|Nov|Dec)\b\.?/g,function(x){return BCN_MONTHS[x.replace('.','')]||x;});
 return out===t?s:s.replace(t,out);
}
var bcnOriginals=new WeakMap(), bcnApplying=false, bcnLang='en';
function bcnWalk(root,lang){
 var walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){var p=n.parentElement;if(!p)return NodeFilter.FILTER_REJECT;if(/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.tagName))return NodeFilter.FILTER_REJECT;if(p.closest('#bcn-lang-toggle,[data-i18n]'))return NodeFilter.FILTER_REJECT;return NodeFilter.FILTER_ACCEPT;}});
 var nodes=[]; while(walker.nextNode()) nodes.push(walker.currentNode);
 nodes.forEach(function(n){if(!bcnOriginals.has(n))bcnOriginals.set(n,n.nodeValue);var orig=bcnOriginals.get(n);n.nodeValue=(lang==='es')?bcnTranslateString(orig):orig;});
 root.querySelectorAll&&root.querySelectorAll('[placeholder],[aria-label],[title]').forEach(function(el){if(el.id==='bcn-lang-toggle')return;['placeholder','aria-label','title'].forEach(function(a){if(!el.hasAttribute(a))return;var k='bcnEn'+a.replace('-','');if(!el.dataset[k])el.dataset[k]=el.getAttribute(a);el.setAttribute(a,lang==='es'?bcnTranslateString(el.dataset[k]):el.dataset[k]);});});
}
function bcnSetLang(lang){
 bcnLang=lang; bcnApplying=true;
 document.documentElement.lang=(lang==='es'?'es':'en');
 document.querySelectorAll('[data-i18n]').forEach(function(el){var k=el.getAttribute('data-i18n');if(!el.dataset.bcnEn)el.dataset.bcnEn=el.textContent;el.textContent=lang==='es'?(BCN_ES[k]||bcnTranslateString(el.dataset.bcnEn)):el.dataset.bcnEn;});
 if(document.body) bcnWalk(document.body,lang);
 if(!document.documentElement.dataset.bcnTitleEn)document.documentElement.dataset.bcnTitleEn=document.title;
 document.title=(lang==='es')?bcnTranslateString(document.documentElement.dataset.bcnTitleEn):document.documentElement.dataset.bcnTitleEn;
 var b=document.getElementById('bcn-lang-toggle');
 if(b){b.textContent=(lang==='es'?'EN':'ES');b.setAttribute('aria-label',lang==='es'?'Switch to English':'Cambiar a español');b.setAttribute('aria-pressed',lang==='es'?'true':'false');}
 try{localStorage.setItem('bcn-lang',lang);}catch(e){}
 bcnApplying=false;
}
function bcnToggleEs(){if(!BCN_ES_APPROVED)return false;var cur='en';try{cur=localStorage.getItem('bcn-lang')||'en';}catch(e){}bcnSetLang(cur==='es'?'en':'es');return true;}
function bcnEnsureToggle(){
 if(document.getElementById('bcn-lang-toggle'))return;
 var style=document.createElement('style');style.textContent='header nav{display:flex;align-items:center}.lang-toggle{margin-left:12px;padding:6px 14px;border:2px solid currentColor;border-radius:999px;background:transparent;color:inherit;font:inherit;font-weight:700;cursor:pointer;white-space:nowrap}';document.head.appendChild(style);
 var b=document.createElement('button');b.id='bcn-lang-toggle';b.className='lang-toggle';b.type='button';b.textContent='ES';b.setAttribute('aria-label','Cambiar a español');
 var host=document.querySelector('.nav-links')||document.querySelector('header nav')||document.querySelector('nav')||document.querySelector('header');
 if(host)host.appendChild(b); else if(document.body)document.body.insertBefore(b,document.body.firstChild);
}
(function(){
 if(!BCN_ES_APPROVED||window.__bcnI18nLoaded)return; window.__bcnI18nLoaded=true;
 function init(){
  bcnEnsureToggle();
  var saved='en';try{saved=localStorage.getItem('bcn-lang')||'en';}catch(e){}
  var b=document.getElementById('bcn-lang-toggle');if(b)b.addEventListener('click',bcnToggleEs);
  bcnSetLang(saved==='es'?'es':'en');
  if(window.MutationObserver&&document.body){new MutationObserver(function(muts){if(bcnApplying||bcnLang!=='es')return;bcnApplying=true;muts.forEach(function(mu){mu.addedNodes.forEach(function(n){if(n.nodeType===1)bcnWalk(n,'es');else if(n.nodeType===3&&n.parentElement&&!n.parentElement.closest('#bcn-lang-toggle,[data-i18n],script,style')){if(!bcnOriginals.has(n))bcnOriginals.set(n,n.nodeValue);n.nodeValue=bcnTranslateString(bcnOriginals.get(n));}});});bcnApplying=false;}).observe(document.body,{childList:true,subtree:true});}
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
