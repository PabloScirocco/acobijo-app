/* A dated news item, separate from the installed-app offer and Christmas styling.
   Booking window includes 7 January; all boundaries use Cantabria's winter time. */
(function(){
'use strict';
const code='REGALAACOBIJO';
const announce=Date.parse('2026-12-17T00:00:00+01:00');
const start=Date.parse('2026-12-23T00:00:00+01:00');
const end=Date.parse('2027-01-08T00:00:00+01:00');
const copy={
 es:{upcoming:'Avance · Disponible desde el 23 de diciembre',active:'Promoción activa · Hasta el 7 de enero',title:'Pssst… ¿guardas un secreto? 🤫',intro:'La Navidad viene con sorpresa 🎁 Del 23 de diciembre al 7 de enero, disfruta de entre un 10 y un 15 % de descuento en todos nuestros establecimientos.',codeLabel:'Código',copy:'Copiar código',copied:'Código copiado',failed:'No se pudo copiar. Selecciona REGALAACOBIJO para copiarlo.',conditions:'Fechas y condiciones',dates:'Para reservas realizadas del 23 de diciembre de 2026 al 7 de enero de 2027, ambos incluidos.',stayDates:'Sin exclusión de fechas de estancia.',webOnly:'Solo en las webs oficiales de nuestros establecimientos.',specialRates:'No válido con tarifas especiales.'},
 en:{upcoming:'Preview · Available from 23 December',active:'Offer now available · Until 7 January',title:'Pssst… can you keep a secret? 🤫',intro:'Christmas comes with a surprise 🎁 From 23 December to 7 January, enjoy 10–15% off at all our establishments.',codeLabel:'Code',copy:'Copy code',copied:'Code copied',failed:'Could not copy. Select REGALAACOBIJO to copy it.',conditions:'Dates and conditions',dates:'For bookings made from 23 December 2026 to 7 January 2027, both dates included.',stayDates:'No excluded stay dates.',webOnly:'Only on the official websites of our establishments.',specialRates:'Not valid with special rates.'},
 fr:{upcoming:'En avant-première · Dès le 23 décembre',active:'Offre en cours · Jusqu’au 7 janvier',title:'Pssst… vous savez garder un secret ? 🤫',intro:'Noël vous réserve une surprise 🎁 Du 23 décembre au 7 janvier, profitez de 10 à 15 % de réduction dans tous nos établissements.',codeLabel:'Code',copy:'Copier le code',copied:'Code copié',failed:'Copie impossible. Sélectionnez REGALAACOBIJO pour le copier.',conditions:'Dates et conditions',dates:'Pour les réservations effectuées du 23 décembre 2026 au 7 janvier 2027, ces deux dates incluses.',stayDates:'Aucune date de séjour exclue.',webOnly:'Uniquement sur les sites officiels de nos établissements.',specialRates:'Non valable avec les tarifs spéciaux.'},
 de:{upcoming:'Vorschau · Ab dem 23. Dezember',active:'Angebot gültig · Bis zum 7. Januar',title:'Pssst… können Sie ein Geheimnis bewahren? 🤫',intro:'Weihnachten hält eine Überraschung bereit 🎁 Vom 23. Dezember bis zum 7. Januar erhalten Sie 10–15 % Rabatt in allen unseren Unterkünften.',codeLabel:'Code',copy:'Code kopieren',copied:'Code kopiert',failed:'Kopieren nicht möglich. Markieren Sie REGALAACOBIJO, um den Code zu kopieren.',conditions:'Zeitraum und Bedingungen',dates:'Für Buchungen vom 23. Dezember 2026 bis einschließlich 7. Januar 2027.',stayDates:'Keine ausgeschlossenen Aufenthaltsdaten.',webOnly:'Nur über die offiziellen Websites unserer Unterkünfte.',specialRates:'Nicht mit Sondertarifen kombinierbar.'},
 nl:{upcoming:'Voorproefje · Vanaf 23 december',active:'Aanbieding geldig · Tot en met 7 januari',title:'Pssst… kun je een geheim bewaren? 🤫',intro:'Kerst brengt een verrassing 🎁 Van 23 december tot en met 7 januari geniet je van 10–15% korting bij al onze accommodaties.',codeLabel:'Code',copy:'Code kopiëren',copied:'Code gekopieerd',failed:'Kopiëren is niet gelukt. Selecteer REGALAACOBIJO om de code te kopiëren.',conditions:'Datums en voorwaarden',dates:'Voor boekingen gemaakt van 23 december 2026 tot en met 7 januari 2027.',stayDates:'Geen uitgesloten verblijfsdatums.',webOnly:'Alleen via de officiële websites van onze accommodaties.',specialRates:'Niet geldig bij speciale tarieven.'},
 eu:{upcoming:'Aurrerapena · Abenduaren 23tik aurrera',active:'Eskaintza indarrean · Urtarrilaren 7ra arte',title:'Pssst… sekretu bat gordeko duzu? 🤫',intro:'Gabonak sorpresarekin datoz 🎁 Abenduaren 23tik urtarrilaren 7ra, gozatu % 10etik % 15era bitarteko deskontuez gure establezimendu guztietan.',codeLabel:'Kodea',copy:'Kodea kopiatu',copied:'Kodea kopiatuta',failed:'Ezin izan da kopiatu. Hautatu REGALAACOBIJO kopiatzeko.',conditions:'Datak eta baldintzak',dates:'2026ko abenduaren 23tik 2027ko urtarrilaren 7ra egindako erreserbetarako, bi egunak barne.',stayDates:'Ez dago baztertutako egonaldi-datarik.',webOnly:'Gure establezimenduen webgune ofizialetan bakarrik.',specialRates:'Ez du balio tarifa bereziekin.'}
};
let banner,timer;
function words(){
 let lang=document.documentElement.lang;
 try{lang=localStorage.getItem('lang')||lang;}catch(_){}
 return copy[lang]||copy.es;
}
function mount(){
 const hero=document.querySelector('#view-home>.welcome-hero');
 if(!hero)return null;
 const existing=document.getElementById('giftPromotion');
 if(existing)return existing;
 const notice=document.createElement('aside');
 notice.id='giftPromotion';notice.className='gift-promotion';
 notice.setAttribute('aria-labelledby','giftPromotionTitle');
 notice.innerHTML='<p class="gift-status" data-gift-copy="status"></p><h2 id="giftPromotionTitle" class="gift-title" data-gift-copy="title"></h2><p class="gift-intro" data-gift-copy="intro"></p><div class="gift-code-row"><div><span class="gift-code-label" data-gift-copy="codeLabel"></span><strong class="gift-code">REGALAACOBIJO</strong></div><button type="button" class="btn gift-copy" data-gift-copy="copy"></button></div><p class="gift-feedback" role="status" aria-live="polite"></p><details class="gift-conditions"><summary data-gift-copy="conditions"></summary><p class="gift-dates" data-gift-copy="dates"></p><ul class="gift-rules"><li data-gift-copy="stayDates"></li><li data-gift-copy="webOnly"></li><li data-gift-copy="specialRates"></li></ul></details>';
 notice.querySelector('.gift-copy').addEventListener('click',async()=>{
  try{
   await navigator.clipboard.writeText(code);
   notice.querySelector('.gift-feedback').textContent=words().copied;
  }catch(_){notice.querySelector('.gift-feedback').textContent=words().failed;}
 });
 hero.insertAdjacentElement('afterend',notice);
 return notice;
}
function render(){
 clearTimeout(timer);timer=undefined;
 const now=Date.now();
 if(now<announce||now>=end){
  document.getElementById('giftPromotion')?.remove();banner=null;
 }else{
  banner=mount();
  if(banner){
   const text=words(),phase=now<start?'upcoming':'active';
   banner.dataset.phase=phase;
   banner.querySelectorAll('[data-gift-copy]').forEach(node=>{
    const key=node.dataset.giftCopy;
    node.textContent=key==='status'?text[phase]:text[key];
   });
   banner.querySelector('.gift-feedback').textContent='';
  }
 }
 // Recheck long-lived/offline sessions and switch exactly at the next boundary.
 if(!document.hidden&&now<end){
  const next=now<announce?announce:now<start?start:end;
  timer=setTimeout(render,Math.min(next-now,3600000));
 }
}
render();
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',render,{once:true});
document.addEventListener('acobijo:language',render);
document.addEventListener('visibilitychange',()=>{if(document.hidden){clearTimeout(timer);timer=undefined;}else render();});
window.addEventListener('pageshow',render);
window.addEventListener('pagehide',()=>{clearTimeout(timer);timer=undefined;});
})();
