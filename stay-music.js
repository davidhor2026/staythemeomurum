(function(){
'use strict';
if(document.getElementById('stay-bgm'))return;
var KEY='staySiteMusicV2',OLD_KEY='staySiteMusicV1';
var TRACKS=['yearend-clair-de-lune.mp3','yearend-nocturne-op9-no2.mp3'];
var PLAYLIST_ID=TRACKS.join('|');
function shuffle(previous){
 var order=TRACKS.map(function(_,i){return i;});
 for(var i=order.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),v=order[i];order[i]=order[j];order[j]=v;}
 if(order.length>1&&order[0]===previous){var k=1+Math.floor(Math.random()*(order.length-1)),t=order[0];order[0]=order[k];order[k]=t;}
 return order;
}
function validOrder(o){return Array.isArray(o)&&o.length===TRACKS.length&&o.every(function(n){return Number.isInteger(n)&&n>=0&&n<TRACKS.length;})&&new Set(o).size===TRACKS.length;}
var state={playing:true,time:0,volume:.35,order:shuffle(),index:0};
try{
 var saved=JSON.parse(sessionStorage.getItem(KEY)||'null');
 var legacy=saved?null:JSON.parse(sessionStorage.getItem(OLD_KEY)||'null');
 if((saved||legacy)&&typeof (saved||legacy)==='object'){
  var pref=saved||legacy;
  state.playing=pref.playing===true;
  state.volume=Number.isFinite(Number(pref.volume))?Math.max(0,Math.min(1,Number(pref.volume))):.35;
 }
 if(saved&&saved.playlist===PLAYLIST_ID&&validOrder(saved.order)&&Number.isInteger(saved.index)&&saved.index>=0&&saved.index<TRACKS.length){
  state.order=saved.order;state.index=saved.index;
  state.time=Number.isFinite(Number(saved.time))?Math.max(0,Number(saved.time)):0;
 }
}catch(e){}
var root=document.createElement('div');root.id='stay-bgm';root.setAttribute('role','group');root.setAttribute('aria-label','홈페이지 배경음악');
root.innerHTML='<button id="stay-bgm-toggle" type="button" aria-label="배경음악 재생">♫ 음악 듣기</button>';
var audio=document.createElement('audio');audio.src=TRACKS[state.order[state.index]];audio.preload='auto';audio.loop=false;audio.volume=state.volume;
root.appendChild(audio);
// Put the control inside the existing representative hero/header, never above it.
var hero=document.querySelector('header.home-header, header.sub-header, header.exam-header, header.quiz-hero, main header.hero, header.hero, main > header, body > header');
if(!hero){hero=document.querySelector('main, .checkin-page, .checkout-page, .wrap')||document.body;}
// Anchoring a positioned child doesn't alter the header's height or normal layout.
if(window.getComputedStyle(hero).position==='static')hero.style.position='relative';
hero.appendChild(root);
var toggle=root.querySelector('#stay-bgm-toggle');
var wantsPlayback=state.playing,pendingSeek=state.time,failedTracks=0;
function store(){
 var time=pendingSeek!==null?pendingSeek:audio.currentTime;
 try{sessionStorage.setItem(KEY,JSON.stringify({playlist:PLAYLIST_ID,playing:wantsPlayback,time:Number.isFinite(time)?Math.max(0,time):0,volume:audio.volume,order:state.order.slice(),index:state.index}));}catch(e){}
}
function label(){var on=!audio.paused&&!audio.ended;toggle.textContent=on?'Ⅱ 음악 일시정지':wantsPlayback?'♫ 이어 듣기':'♫ 음악 듣기';toggle.setAttribute('aria-label',on?'배경음악 일시정지':wantsPlayback?'배경음악 이어 듣기':'배경음악 재생');toggle.setAttribute('aria-pressed',String(on));}
function seek(){
 if(pendingSeek===null||audio.readyState<1)return;
 try{audio.currentTime=Number.isFinite(audio.duration)&&audio.duration>0?Math.min(pendingSeek,Math.max(0,audio.duration-.1)):pendingSeek;pendingSeek=null;}catch(e){}
}
audio.addEventListener('loadedmetadata',seek);
function start(){
 seek();var p;try{p=audio.play();}catch(e){label();return;}
 if(p&&p.catch)p.catch(function(){label();});label();
}
function next(){
 var previous=state.order[state.index];
 state.index++;
 if(state.index>=TRACKS.length){state.order=shuffle(previous);state.index=0;}
 pendingSeek=0;audio.src=TRACKS[state.order[state.index]];store();
 if(wantsPlayback)start();else label();
}
toggle.addEventListener('click',function(){
 if(!audio.paused&&!audio.ended){wantsPlayback=false;audio.pause();}
 else{wantsPlayback=true;if(audio.error){failedTracks=0;next();}else start();}
 store();label();
});
audio.addEventListener('play',function(){wantsPlayback=true;failedTracks=0;store();label();});
audio.addEventListener('pause',function(){store();label();});
audio.addEventListener('ended',function(){if(wantsPlayback)next();else{store();label();}});
audio.addEventListener('error',function(){if(wantsPlayback&&++failedTracks<TRACKS.length){next();}else{wantsPlayback=false;store();label();}});
audio.addEventListener('timeupdate',store);
window.addEventListener('pagehide',store);document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')store();});
store();label();if(wantsPlayback)start();
})();
