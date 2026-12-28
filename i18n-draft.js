// DRAFT - DO NOT LOAD ON ANY PAGE until Bronx approves every Spanish line below.
// Prepared 2026-12-28. Toggle stays off: BCN_ES_APPROVED must be set true by Bronx.
const BCN_ES_APPROVED=false;
const BCN_ES={
'nav.home':'Inicio','nav.resources':'Recursos','nav.thisweekend':'Este fin de semana','nav.map':'Mapa','nav.about':'Nosotros','nav.newsletter':'Boletin',
'nav.housing':'Vivienda','nav.food':'Comida y articulos esenciales','nav.health':'Salud y bienestar','nav.work':'Trabajo y empleos','nav.education':'Educacion','nav.family':'Familia, ninos y jovenes','nav.money':'Dinero y beneficios','nav.legal':'Ayuda legal e inmigracion','nav.older':'Adultos mayores y accesibilidad','nav.getting':'Transporte','nav.community':'Comunidad',
'home.kicker':'Recursos para residentes del Bronx','home.h1':'Ayuda en el Bronx, en un solo lugar','home.lede':'Vivienda, comida, salud, empleos, ayuda legal y mas - gratis y cerca de usted.','home.cta':'Buscar ayuda','home.weekend':'Este fin de semana en el Bronx',
'finder.h2':'Que necesita hoy?','finder.label':'Elija un tema','finder.choose':'Elija una opcion','finder.go':'Ir','finder.housing':'Necesito vivienda o refugio','finder.food':'Necesito comida','finder.health':'Necesito atencion de salud','finder.work':'Busco trabajo','finder.legal':'Necesito ayuda legal o de inmigracion','finder.money':'Necesito ayuda con dinero o beneficios','finder.family':'Ayuda para mi familia','finder.education':'Clases y educacion',
'helpnow.h2':'Necesita ayuda ahora?','helpnow.emergency':'Emergencia: llame al 911','helpnow.311':'Servicios de la ciudad: llame al 311','helpnow.crisis':'Crisis de salud mental: llame o envie un mensaje al 988',
'footer.tagline':'Recursos para residentes del Bronx','footer.call311':'Llame al 311','newsletter.h2':'Reciba recursos del Bronx por correo','newsletter.cta':'Suscribirse al boletin'
};
function bcnToggleEs(){if(!BCN_ES_APPROVED)return false;document.querySelectorAll('[data-i18n]').forEach(function(el){var k=el.getAttribute('data-i18n');if(BCN_ES[k])el.textContent=BCN_ES[k];});document.documentElement.lang='es';return true;}
