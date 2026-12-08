'use strict';
/* Tre konkrete interaktive småspil, et til hvert escape room.
   Spilscener understøtter undersøgelse, men ændrer ikke facit eller progression. */
let juleDialShift=0,juleLoopStep=0,juleLoopPoint=0;
function addMiniGame(){
if(typeof escapeOpenAt!=='function'||!escapeOpenAt()||activeRoom===null||activeStage===null)return;
const board=document.getElementById('escape-task');
if(!board||activeStage>=5||board.querySelector('.jule-minigame'))return;
const header=board.querySelector('.escape-mission-header');
if(!header)return;
let markup='';
if(activeRoom===0&&activeStage===1){
markup='<div class="jule-minigame" aria-label="Interaktiv batterisimulator"><div class="minigame-title">🛸 DRONELAB · UDFORSK BATTERIFORBRUG</div><div class="jule-drone-buttons">'+[0,1,2].map((n)=>'<button type="button" class="jule-drone" onclick="selectDrone('+n+')"><span aria-hidden="true">🛸</span> Drone '+String.fromCharCode(65+n)+'</button>').join('')+'</div><p id="jule-drone-result" class="jule-game-output" aria-live="polite">Vælg en drone for at undersøge, hvor mange ture den flyver og bruger pr. tur.</p></div>';
}else if(activeRoom===1&&activeStage===0){
juleDialShift=0;
markup='<div class="jule-minigame" aria-label="Interaktiv Cæsar-krypteringsmaskine"><div class="minigame-title">🔐 KRYPTOHJUL · AFKOD BESKEDEN</div><div class="jule-dial"><button type="button" onclick="spinCipher(-1)" aria-label="Flyt bogstaver et trin tilbage">− 1</button><div class="jule-cipher-middle"><span id="jule-dial-shift">FORSKYDNING: 0</span><strong id="jule-dial-text" aria-live="polite">Q R U G</strong></div><button type="button" onclick="spinCipher(1)" aria-label="Flyt bogstaver et trin frem">+ 1</button></div><p class="jule-dial-caption">Drej hjulet og læg mærke til, hvad der sker med bogstaverne. Forklar forskellen på kryptering og dekryptering.</p></div>';
}else if(activeRoom===2&&activeStage===2){
juleLoopStep=0;juleLoopPoint=0;
markup='<div class="jule-minigame" aria-label="Kode-simulator"><div class="minigame-title">💻 KODE-SIMULATOR · KØR ÉN ITERATION AD GANGEN</div><div class="jule-code-console"><div id="jule-run-status" aria-live="polite">Klar: i = 0 · point = 0</div><div class="jule-code-leds">'+[1,2,3,4].map(i=>'<span id="jule-led-'+i+'" aria-label="Iteration '+i+'">○</span>').join('')+'</div></div><button type="button" class="jule-run-button" onclick="runChristmasLoop()">▶ Kør næste trin</button><button type="button" class="jule-reset-button" onclick="resetChristmasLoop()">↻ Start simuleringen forfra</button></div>';
}
if(markup)header.insertAdjacentHTML('afterend',markup);
}
function selectDrone(n){
const data=[[4,3],[7,2],[2,4]];if(!data[n])return;
document.querySelectorAll('.jule-drone').forEach((el,i)=>{el.classList.toggle('selected',i===n);el.setAttribute('aria-pressed',String(i===n))});
const target=document.getElementById('jule-drone-result');if(target)target.textContent='Drone '+String.fromCharCode(65+n)+': '+data[n][0]+' ture · '+data[n][1]+' batteripoint pr. tur. Beregn selv det samlede forbrug.';
}
function spinCipher(direction){
juleDialShift=Math.max(-13,Math.min(13,juleDialShift+direction));
const encrypted='QRUG';
const shifted=[...encrypted].map(ch=>String.fromCharCode(65+(ch.charCodeAt(0)-65+juleDialShift+26)%26)).join(' ');
const label=document.getElementById('jule-dial-shift'),text=document.getElementById('jule-dial-text');
if(label)label.textContent='FORSKYDNING: '+(juleDialShift>0?'+':'')+juleDialShift;
if(text)text.textContent=shifted;
}
function resetChristmasLoop(){
juleLoopStep=0;juleLoopPoint=0;
const target=document.getElementById('jule-run-status');if(target)target.textContent='Klar: i = 0 · point = 0';
for(let i=1;i<=4;i++){const led=document.getElementById('jule-led-'+i);if(led){led.textContent='○';led.classList.remove('lit')}}
}
function runChristmasLoop(){
if(juleLoopStep>=4){resetChristmasLoop();return}
juleLoopStep++;
const add=juleLoopStep%2===0?juleLoopStep*3:1;
juleLoopPoint+=add;
const label=document.getElementById('jule-run-status');if(label)label.textContent='i = '+juleLoopStep+' · +'+add+' point · samlet '+juleLoopPoint;
const led=document.getElementById('jule-led-'+juleLoopStep);if(led){led.textContent='✓';led.classList.add('lit')}
}
const minigameRenderStage=renderStage;
renderStage=function(index){minigameRenderStage(index);addMiniGame()};
