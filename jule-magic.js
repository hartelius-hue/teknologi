'use strict';
/* Juledetaljer i alle fem missioner i hvert af de tre escape rooms.
   Udsmykning er dekorativ, og musik starter kun ved aktivt elevklik. */
const JULE_SCENES=[
{file:'assets/jule-nordlys-scene.svg',place:'Nordlysstationen',sub:'Julemanden og Rudolf skal bruge din teknologiforståelse'},
{file:'assets/jule-netvaerk-scene.svg',place:'Nissernes kontrolrum',sub:'Nisserne venter på din sikre digitale løsning'},
{file:'assets/jule-kode-scene.svg',place:'Kodeværkstedet',sub:'Fejlfind julemaskinen sammen med nisserne'}
];
const fairyColors=['cyan','gold','pink','mint','violet'];
function lightChain(prefix){
return '<div class="fairy-chain '+(prefix||'')+'" aria-hidden="true"><div class="fairy-wire"></div>'+
Array.from({length:24},(_,i)=>'<span class="fairy-bulb fairy-'+fairyColors[(i*3+Math.floor(i/5))%fairyColors.length]+'" style="--bulb-delay:'+(-i*.18).toFixed(2)+'s"></span>').join('')+'</div>';
}
let snowAlready=false;
function addSnow(){
if(snowAlready||!escapeOpenAt())return;snowAlready=true;
const holder=document.createElement('div');holder.className='jule-snowfall';holder.id='jule-snowfall';holder.setAttribute('aria-hidden','true');
holder.innerHTML=Array.from({length:43},(_,i)=>{
const x=(i*47+17)%100,sz=2+(i*7%5),delay=-((i*31)%210)/10,duration=8+(i*7%10);
return '<span class="snow-speck" style="--left:'+x+'%;--size:'+sz+'px;--delay:'+delay+'s;--duration:'+duration+'s;--drift:'+((i%2?1:-1)*(20+i*3%110))+'px"></span>';
}).join('');
document.body.appendChild(holder);
}
function removeSnow(){document.getElementById('jule-snowfall')?.remove();snowAlready=false}
function decorateLobby(){
if(!escapeOpenAt())return;addSnow();
const banner=document.querySelector('.escape-banner');
if(banner&&!banner.querySelector('.fairy-chain'))banner.insertAdjacentHTML('afterbegin',lightChain('fairy-banner'));
const cards=document.querySelectorAll('.escape-room-card');
cards.forEach((card,i)=>{
const art=card.querySelector('.escape-room-art');
if(art&&!art.querySelector('.jule-mini-character'))art.insertAdjacentHTML('beforeend','<div class="jule-mini-character" aria-hidden="true"><img src="'+JULE_SCENES[i].file+'" alt=""></div>');
if(art&&!art.querySelector('.fairy-chain'))art.insertAdjacentHTML('afterbegin',lightChain('fairy-card'));
});
}
function decorateStage(){
if(!escapeOpenAt()||activeRoom===null)return;
addSnow();
const board=document.getElementById('escape-task');
if(!board)return;
board.classList.remove('escape-success');
board.classList.toggle('jule-room-cyan',activeRoom===0);
board.classList.toggle('jule-room-purple',activeRoom===1);
board.classList.toggle('jule-room-mint',activeRoom===2);
if(board.querySelector('.jule-stage-scene'))return;
const scene=JULE_SCENES[activeRoom];
const markup=lightChain('fairy-task')+
'<div class="jule-stage-scene" role="img" aria-label="'+scene.place+': julefigurer, lyskæder og sne i et futuristisk vinterlandskab">'+
'<img src="'+scene.file+'" alt="" loading="eager" decoding="async">'+
'<div class="jule-stage-caption"><span>❄️ '+scene.place.toLocaleUpperCase('da-DK')+'</span><small>'+scene.sub+'</small></div></div>'+
'<div class="jule-stage-dots" aria-hidden="true"><span>✦</span><span>✧</span><span>✦</span></div>';
board.insertAdjacentHTML('afterbegin',markup);
}
const christmasPreviousLobby=showLobby;
showLobby=function(){christmasPreviousLobby();decorateLobby()};
const christmasPreviousStage=renderStage;
renderStage=function(n){christmasPreviousStage(n);decorateStage()};
const christmasPreviousClosed=showClosed;
showClosed=function(){stopChristmasMusic();removeSnow();christmasPreviousClosed()};
const christmasPreviousSeasonTick=seasonTick;
seasonTick=function(){christmasPreviousSeasonTick();if(!escapeOpenAt()){stopChristmasMusic();removeSnow()}};

let musicCtx=null,musicTimer=null,musicPlaying=false;
const originalNotes=[392,440,523.25,659.25,587.33,523.25,440,392,349.23,392,440,523.25,440,392,329.63,392];
function musicOne(freq,when,hold=0.25,volume=0.026){
if(!musicCtx||musicCtx.state!=='running')return;
const osc=musicCtx.createOscillator(),gain=musicCtx.createGain();
osc.type='sine';osc.frequency.setValueAtTime(freq,when);
gain.gain.setValueAtTime(.0001,when);
gain.gain.exponentialRampToValueAtTime(volume,when+.025);
gain.gain.exponentialRampToValueAtTime(.0001,when+hold);
osc.connect(gain);gain.connect(musicCtx.destination);
osc.start(when);osc.stop(when+hold+.035);
}
function scheduleChristmasPhrase(){
if(!musicPlaying||!musicCtx||musicCtx.state!=='running')return;
const now=musicCtx.currentTime+.09;
originalNotes.forEach((frequency,i)=>{
const at=now+i*.34;
musicOne(frequency,at,i%4===3?.40:.29,.020);
if(i%4===0)musicOne(frequency/2,at,.44,.009);
});
}
function updateMusicButton(){
const button=document.getElementById('jule-music-toggle');
if(button){button.textContent=musicPlaying?'♫ Musik: Til':'♫ Musik: Fra';button.setAttribute('aria-pressed',String(musicPlaying));button.setAttribute('aria-label',musicPlaying?'Slå julemusikken fra':'Slå julemusikken til')}
}
function stopChristmasMusic(){
musicPlaying=false;if(musicTimer){clearInterval(musicTimer);musicTimer=null}
if(musicCtx&&musicCtx.state==='running')musicCtx.suspend().catch(()=>{});
updateMusicButton();
}
async function toggleChristmasMusic(){
if(musicPlaying){stopChristmasMusic();return}
if(!escapeOpenAt())return;
const AudioCtor=window.AudioContext||window.webkitAudioContext;
if(!AudioCtor){const label=document.getElementById('jule-music-info');if(label)label.textContent='Musik understøttes ikke i denne browser.';return}
try{
if(!musicCtx)musicCtx=new AudioCtor();
await musicCtx.resume();
musicPlaying=true;scheduleChristmasPhrase();
musicTimer=setInterval(scheduleChristmasPhrase,5600);
updateMusicButton();
const label=document.getElementById('jule-music-info');if(label)label.textContent='Original, stille julemelodi · Tryk igen for at slukke';
}catch(err){musicPlaying=false;updateMusicButton();const label=document.getElementById('jule-music-info');if(label)label.textContent='Musikken kunne ikke startes på denne enhed.'}
}
if(typeof document!=='undefined'){
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>{if(escapeOpenAt()){decorateLobby();if(activeRoom!==null)decorateStage()}updateMusicButton()});
else {if(escapeOpenAt()){decorateLobby();if(activeRoom!==null)decorateStage()}updateMusicButton()}
}
