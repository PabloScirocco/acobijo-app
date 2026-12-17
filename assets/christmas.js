/* Christmas 2026 only. Both boundaries are midnight in Cantabria (CET).
   Removing the class and seasonal nodes restores the original presentation. */
(function(){
'use strict';
const start=Date.parse('2026-12-17T00:00:00+01:00');
const end=Date.parse('2027-01-07T00:00:00+01:00');
const root=document.documentElement;
const copy={
 es:{eyebrow:'Navidad A Cobijo',title:'Feliz Navidad y Año Nuevo',wish:'Que esta Navidad te encuentre A Cobijo.'},
 en:{eyebrow:'Christmas at A Cobijo',title:'Merry Christmas and Happy New Year',wish:'May you feel at home with A Cobijo this Christmas.'},
 fr:{eyebrow:'Noël à A Cobijo',title:'Joyeux Noël et bonne année',wish:'Que ce Noël soit chaleureux avec A Cobijo.'},
 de:{eyebrow:'Weihnachten bei A Cobijo',title:'Frohe Weihnachten und ein gutes neues Jahr',wish:'Eine gemütliche Weihnachtszeit wünscht Ihnen A Cobijo.'},
 nl:{eyebrow:'Kerst bij A Cobijo',title:'Fijne kerstdagen en een gelukkig nieuwjaar',wish:'Voel je deze kerst thuis bij A Cobijo.'},
 eu:{eyebrow:'Gabonak A Cobijon',title:'Eguberri on eta urte berri on',wish:'Gabon hauetan ere, A Cobijon zaude.'}
};
let timer;
function translate(){
 let lang=root.lang;
 try{lang=localStorage.getItem('lang')||lang;}catch(_){}
 const words=copy[lang]||copy.es;
 document.querySelectorAll('[data-christmas-copy]').forEach(node=>{
  node.textContent=words[node.dataset.christmasCopy]||'';
 });
}
function mount(){
 const hero=document.querySelector('#view-home .welcome-hero');
 if(hero&&!document.getElementById('christmasGreeting')){
  const greeting=document.createElement('div');
  greeting.id='christmasGreeting';greeting.className='christmas-greeting';
  greeting.innerHTML='<p class="christmas-eyebrow" data-christmas-copy="eyebrow"></p><h2 data-christmas-copy="title"></h2><p class="christmas-wish" data-christmas-copy="wish"></p>';
  hero.append(greeting);
 }
 const message=document.getElementById('welcomeMessage');
 if(message&&!document.getElementById('christmasWelcome')){
  const greeting=document.createElement('p');
  greeting.id='christmasWelcome';greeting.className='christmas-welcome';
  greeting.dataset.christmasCopy='title';
  message.insertAdjacentElement('afterend',greeting);
 }
 translate();
}
function update(){
 const now=Date.now(),active=now>=start&&now<end;
 root.classList.toggle('is-christmas',active);
 if(active)mount();
 else ['christmasGreeting','christmasWelcome'].forEach(id=>document.getElementById(id)?.remove());
 clearTimeout(timer);
 // Exact boundary when foregrounded; hourly checks also handle device clock changes.
 if(now<end)timer=setTimeout(update,Math.min((now<start?start:end)-now,3600000));
}
update();
document.addEventListener('DOMContentLoaded',update,{once:true});
document.addEventListener('acobijo:language',translate);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)update();});
window.addEventListener('pageshow',update);
})();
