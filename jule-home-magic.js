'use strict';
/* Stemningsfuld julegrafik kun på hovedsidens sæsonmodul. */
(function(){
const host=document.getElementById('christmas-feature');if(!host)return;
function onDate(){const a=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Copenhagen',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date());const d=Object.fromEntries(a.map(x=>[x.type,+x.value]));return d.year===2026&&d.month===12&&d.day>=1&&d.day<28}
function add(){
if(!onDate()||host.querySelector('.holiday-glitter'))return;
const light=document.createElement('div');light.className='holiday-glitter';light.setAttribute('aria-hidden','true');
light.innerHTML='<div class="holiday-wire"></div>'+Array.from({length:28},(_,i)=>'<span class="holiday-bulb" style="--jdelay:'+(-i*.19).toFixed(2)+'s;--jcolor:'+['#7ffbff','#ffdb83','#ff9fb2','#a5ffde','#c5a5ff'][i%5]+'"></span>').join('');
const snowfall=document.createElement('div');snowfall.className='holiday-snow';snowfall.setAttribute('aria-hidden','true');
snowfall.innerHTML=Array.from({length:22},(_,i)=>'<span style="--x:'+(i*53%100)+'%;--delay:'+(-i*.63).toFixed(2)+'s;--dur:'+(7+i%8)+'s"></span>').join('');
host.appendChild(light);host.appendChild(snowfall);
}
function tick(){if(onDate())add();else host.querySelectorAll('.holiday-glitter,.holiday-snow').forEach(n=>n.remove())}
tick();setInterval(tick,60000);
})();