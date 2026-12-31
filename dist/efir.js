/* Госрасстрел — плашка эфира «Мирных огоньков» (31.12, по слову автора сайта: начало в 15:00 МСК, ссылка «как смотреть» от него же; 31.12 в 07:01 МСК автор перенёс начало на 14:00 МСК, это 23:00 на Камчатке).
   До 14:00 МСК плашка считает время до трансляции, с 14:00 МСК 31.12 до 10:00 МСК 1.01 говорит, что эфир идёт.
   На тесте время можно перемотать ?gt=2026-12-31T15:05 (МСК), ?efir=1 показывает плашку всегда, ?yt=ID ставит в плеер любое видео.
   Плеер YouTube прямо на сайте (по слову автора сайта 31.12): грузится только после нажатия «Смотреть здесь»,
   играет официальное видео с канала «Мирных огоньков». Пока трансляций нет, в плеере трейлер. */
(function(){
'use strict';
const API_ONLY=!!(document.currentScript&&document.currentScript.hasAttribute('data-api')); // на Стене нужен только плеер, без плашки
const $=id=>document.getElementById(id);
const TEST=/gosrasstrel-test|localhost|127\.0\.0\.1/.test(location.hostname);
const EFIR_FROM=Date.UTC(2026,11,31,11,0);      // 31.12, 14:00 МСК = 23:00 на Камчатке
const EFIR_TO=Date.UTC(2027,0,1,7,0);           // 1.01, 10:00 МСК: в последних часовых поясах 23:00 наступает поздно
const EFIR_URL='https://ogonki.tv/play#how';     // прислал автор сайта 31.12
const CHANNEL='https://www.youtube.com/@mirnie_ogonki';
const TRAILER='JnJQdaJpW5o';                     // официальный трейлер «Мирных огоньков 2027» с их канала
/* Трансляции по часовым поясам: когда канал их выложит, сюда добавляется {from:время UTC, id:'…'}; играет последняя начавшаяся. */
/* 31.12 по каналу @mirnie_ogonki: премьера концерта 13:57 МСК (главная канала), прямые эфиры по поясам с 19:00 МСК (вкладка «Трансляции») */
const STREAMS=[
  {from:Date.UTC(2026,11,31,10,57),id:'pLKQW5YBmtk'}, // премьера всего концерта на канале, 13:57 МСК (найдена 13:18 МСК на главной канала), 1 ч 51 мин
  {from:Date.UTC(2026,11,31,16,0),id:'rqdNRrpPXxA'}, // Сибирь, 19:00 МСК
  {from:Date.UTC(2026,11,31,17,0),id:'Eq7zrnmNnOc'}, // Западная Сибирь и Кыргызстан, 20:00 МСК
  {from:Date.UTC(2026,11,31,18,0),id:'iXRrjciDXJg'}, // Урал и Центральная Азия, 21:00 МСК
  {from:Date.UTC(2026,11,31,19,0),id:'ibs0SCB2eDY'}, // Самара, Тбилиси, Баку, Дубай, 22:00 МСК
  {from:Date.UTC(2026,11,31,20,0),id:'NjERHgBueGc'}, // Москва, Петербург, Минск, Казань, 23:00 МСК
  {from:Date.UTC(2026,11,31,21,0),id:'lCJVr12oMNQ'}, // Европа, Балтия, Израиль, 00:00 МСК
  {from:Date.UTC(2026,11,31,22,0),id:'suNQDDBhdyQ'}  // Европа CET, 01:00 МСК
];
const FIRST=STREAMS[0].from;
const CH_ID='UCfZSOqzVyUL0wAI607EZ0Bw';            // канал @mirnie_ogonki: во время эфира плеер сам берёт то, что сейчас идёт на канале
const vidOk=v=>/^[\w-]{11}$/.test(v||'');
let OFF=0;{const m=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)$/.exec(new URLSearchParams(location.search).get('gt')||'');if(TEST&&m)OFF=Date.UTC(+m[1],+m[2]-1,+m[3],+m[4]-3,+m[5])-Date.now();}
const now=()=>Date.now()+OFF;
const en=()=>document.documentElement.lang==='en';
const tx=(ru,e)=>en()?e:ru;
const p2=n=>(n<10?'0':'')+n;
/* soon: ещё не началось, live: идёт, '': не показываем */
function video(){
  const q=new URLSearchParams(location.search).get('yt');if(TEST&&vidOk(q))return {id:q,live:true};
  let pick=null;const t=now();STREAMS.forEach(x=>{if(x.from<=t&&vidOk(x.id))pick=x;});
  if(pick)return {id:pick.id,live:true};
  if(phase()==='live')return {id:'live',src:'live_stream?channel='+CH_ID+'&',live:true};
  return {id:TRAILER,live:false};
}
/* «Эфир идёт» и «смотрите прямо сейчас» только когда на канале правда началась трансляция (31.12 по слову автора сайта).
   Отсчёт: до 14:00 МСК к 14:00 МСК, как решил автор, после — к первой трансляции на канале. */
function phase(){const t=now();if(t>=EFIR_TO)return TEST&&/[?&]efir=1/.test(location.search)?'live':'';return t>=FIRST?'live':'soon';}
function nextAt(){const t=now();if(t<EFIR_FROM)return EFIR_FROM;const n=STREAMS.find(x=>x.from>t);return n?n.from:FIRST;}
const st=()=>now()<EFIR_FROM?'1':'2';
const key=()=>phase()+st()+(en()?'en':'ru');

/* обложка: свой рисунок, телевизор с гирляндой, без чужих логотипов */
const COVER='<svg viewBox="0 0 120 120" aria-hidden="true" focusable="false">'+
  '<defs><radialGradient id="efG" cx="50%" cy="45%" r="60%"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".55"/><stop offset="1" stop-color="#ffcf7a" stop-opacity="0"/></radialGradient>'+
  '<linearGradient id="efS" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b1a4a"/><stop offset="1" stop-color="#160a24"/></linearGradient></defs>'+
  '<circle cx="60" cy="58" r="58" fill="url(#efG)"/>'+
  '<path d="M44 26 32 10M76 26 88 10" stroke="#f3d6dc" stroke-width="3.5" stroke-linecap="round"/>'+
  '<rect x="14" y="26" width="92" height="70" rx="16" fill="#2a1030" stroke="#ffd59a" stroke-width="3.5"/>'+
  '<rect x="24" y="35" width="72" height="52" rx="9" fill="url(#efS)"/>'+
  '<g class="efir-bulbs">'+
    [[30,46,'#ffcf5a'],[40,52,'#ff6b6b'],[50,47,'#7fd6ff'],[60,53,'#ffcf5a'],[70,47,'#ff8ad8'],[80,52,'#9cff9c'],[90,46,'#ffcf5a']].map(function(b,i){return '<circle cx="'+b[0]+'" cy="'+b[1]+'" r="3.6" fill="'+b[2]+'" style="animation-delay:'+(i*.18).toFixed(2)+'s"/>';}).join('')+
  '</g>'+
  '<path d="M27 45q6 8 13 7t10-5q5 6 10 6t10-6q5 6 10 5t13-7" fill="none" stroke="#ffe3b0" stroke-width="1.2" opacity=".7"/>'+
  '<g fill="#fff3d6"><path d="M60 62l2.2 5.6 6 .4-4.6 3.8 1.5 5.8L60 74.4l-5.1 3.2 1.5-5.8-4.6-3.8 6-.4z"/></g>'+
  '<rect x="40" y="96" width="40" height="7" rx="3.5" fill="#ffd59a"/>'+
'</svg>';

function texts(ph){
  const later=now()>=EFIR_FROM;
  return ph==='soon'?{
    pill:tx('Скоро эфир','Coming up'),
    h:tx('«Мирные огоньки 2027» · новогодний концерт','Peaceful Lights 2027 · New Year concert'),
    cd:tx('Трансляция начнётся через','The broadcast starts in'),
    sub:later?tx('Первая трансляция на канале «Мирных огоньков» начнётся в 19:00 МСК, это 23:00 в Новосибирске. Дальше каждый час следующий часовой пояс, Москва в 23:00 МСК.','The first stream on the Peaceful Lights channel starts at 7 pm Moscow time, which is 11 pm in Novosibirsk. Then a new time zone every hour, Moscow at 11 pm.'):tx('31 декабря в 14:00 МСК, это 23:00 на Камчатке. Дальше концерт идёт в каждом часовом поясе в 23:00 по местному времени, чтобы куранты пробили ровно в полночь.','December 31, 2 pm Moscow time, which is 11 pm in Kamchatka. Then the concert airs in every time zone at 11 pm local time, so the chimes strike right at midnight.'),
    a0:tx('Смотреть здесь','Watch here'),a1:tx('Как смотреть','How to watch'),a2:'YouTube',a3:tx('Смотреть на Стене с чатом','Watch on the Wall with chat')
  }:{
    pill:tx('Уже идёт','On now'),
    h:tx('«Мирные огоньки 2027» · новогодний концерт','Peaceful Lights 2027 · New Year concert'),
    cd:'',
    sub:now()<STREAMS[1].from?tx('Уже можно смотреть прямо сейчас: на канале «Мирных огоньков» идёт премьера всего концерта. С 19:00 МСК начнутся эфиры по часовым поясам, в каждом в 23:00 по местному времени.','You can watch it right now: the whole concert is premiering on the Peaceful Lights channel. From 7 pm Moscow time it streams zone by zone, at 11 pm local time in each.'):tx('Уже можно смотреть прямо сейчас. В каждом часовом поясе концерт начинается в 23:00 по местному времени. Очередь смотрит вместе.','You can watch it right now. In every time zone the concert starts at 11 pm local time. The whole queue is watching.'),
    a0:tx('Смотреть сейчас','Watch now'),a1:tx('Как смотреть','How to watch'),a2:'YouTube',a3:tx('Смотреть на Стене с чатом','Watch on the Wall with chat')
  };
}

function css(){
  if($('efirCss'))return;
  const st=document.createElement('style');st.id='efirCss';st.textContent=
    '.efir{position:relative;overflow:hidden;background:radial-gradient(120% 140% at 0% 0%,#5a1a2e 0%,#2a0d22 45%,#140a26 100%);color:#fff;padding:16px 0}'+
    '.efir:before{content:"";position:absolute;inset:0;background-image:radial-gradient(#ffd59a 1.2px,transparent 1.6px);background-size:22px 22px;opacity:.08;pointer-events:none}'+
    '.efir .wrap{position:relative;display:flex;align-items:center;gap:16px}'+
    '.efir-cv{flex:none;width:104px;height:104px}.efir-cv svg{width:100%;height:100%;display:block}'+
    '.efir-bulbs circle{animation:efirB 1.6s ease-in-out infinite}@keyframes efirB{50%{opacity:.35}}'+
    '.efir-m{flex:1 1 auto;min-width:0}'+
    '.efir-dot{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;background:#e5243b;font:800 11px/1 GRInter,Inter,Arial,sans-serif;letter-spacing:.07em;text-transform:uppercase}'+
    '.efir.soon .efir-dot{background:#ffd59a;color:#4a0f1c}'+
    '.efir-dot i{width:7px;height:7px;border-radius:50%;background:currentColor;animation:efirP 1.2s infinite}.efir:not(.soon) .efir-dot i{background:#fff}'+
    '@keyframes efirP{50%{opacity:.25}}'+
    '.efir-m b.efir-h{display:block;margin:8px 0 2px;font:800 19px/1.22 GRInter,Inter,Arial,sans-serif}'+
    '.efir-cd{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:8px 0 4px}.efir-cd span{font:600 13px/1.2 GRInter,Inter,Arial,sans-serif;color:#f3d6dc}'+
    '.efir-cd time{display:inline-flex;gap:4px;font:800 22px/1 GRInter,Inter,Arial,sans-serif;font-variant-numeric:tabular-nums}'+
    '.efir-cd time em{font-style:normal;background:#ffffff1f;border:1px solid #ffd59a55;border-radius:8px;padding:6px 7px;min-width:2.1em;text-align:center}.efir-cd time u{text-decoration:none;opacity:.6;align-self:center}'+
    '.efir-s{display:block;font:500 13.5px/1.4 GRInter,Inter,Arial,sans-serif;color:#f3d6dc;margin-top:2px}'+
    '.efir-b{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}.efir-b a{display:inline-flex;align-items:center;justify-content:center;padding:11px 16px;border-radius:12px;font:800 14px/1 GRInter,Inter,Arial,sans-serif;text-decoration:none;white-space:nowrap}'+
    '.efir-b button{appearance:none;border:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;padding:11px 16px;border-radius:12px;font:800 14px/1 GRInter,Inter,Arial,sans-serif;white-space:nowrap;background:#ffd59a;color:#4a0f1c}.efir-b button:before{content:"";width:0;height:0;border-style:solid;border-width:6px 0 6px 10px;border-color:transparent transparent transparent currentColor}.efir-b button[aria-expanded=true]:before{width:10px;height:12px;border:0;background:linear-gradient(90deg,currentColor 35%,transparent 35% 65%,currentColor 65%)}'+
    '.efir-b a.w{background:#fff;color:#4a0f1c}.efir-b a.w:before{content:"";width:16px;height:12px;margin-right:7px;border-radius:3px;background:linear-gradient(#c9252c 0 0) 0 0/7px 5px no-repeat,linear-gradient(#c9252c 0 0) 9px 0/7px 5px no-repeat,linear-gradient(#c9252c 0 0) 4px 7px/8px 5px no-repeat}'+
    '.efir-b a.p{background:#ffffff1f;color:#fff;box-shadow:inset 0 0 0 2px #ffd59a88}.efir-b a.s{background:transparent;color:#fff;box-shadow:inset 0 0 0 2px #ffffff77}'+
    '.efir-pl{position:relative;margin-top:14px}.efir-pl[hidden]{display:none}'+
    '.efir-v{position:relative;width:100%;max-width:880px;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#000;box-shadow:0 0 0 2px #ffd59a55,0 12px 32px #0008}'+
    '.efir-v iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'+
    '.efir-n{display:block;margin-top:8px;font:500 12.5px/1.4 GRInter,Inter,Arial,sans-serif;color:#f3d6dcd0;max-width:880px}.efir-n a{color:#ffd59a}'+
    '@media (max-width:560px){.efir .wrap{align-items:flex-start;gap:12px}.efir-cv{width:84px;height:84px;margin-top:2px}.efir-m b.efir-h{font-size:17px}.efir-cd time{font-size:20px}.efir-b button,.efir-b a.w{flex:1 1 100%}.efir-b a{flex:1 1 0;padding:11px 10px}.efir-v{border-radius:10px}}'+
    '@media (max-width:360px){.efir-cv{width:60px;height:60px}.efir-cd time em{padding:5px 5px}.efir-b{flex-direction:column}}'+
    '@media (prefers-reduced-motion:reduce){.efir-dot i,.efir-bulbs circle{animation:none}}';
  document.head.appendChild(st);
}

let shown='',tick=0;
function build(b,ph){
  const t=texts(ph);
  b.className='efir'+(ph==='soon'?' soon':'');
  b.setAttribute('aria-label',ph==='soon'?tx('Скоро эфир «Мирных огоньков»','Peaceful Lights broadcast coming up'):tx('Прямой эфир «Мирных огоньков»','Peaceful Lights live broadcast'));
  b.innerHTML='<div class="wrap"><div class="efir-cv">'+COVER+'</div><div class="efir-m">'+
    '<span class="efir-dot"><i></i>'+t.pill+'</span>'+
    '<b class="efir-h">'+t.h+'</b>'+
    (ph==='soon'?'<div class="efir-cd"><span>'+t.cd+'</span><time id="efirCd" datetime="2026-12-31T11:00:00Z"></time></div>':'')+
    '<span class="efir-s">'+t.sub+'</span>'+
    '<div class="efir-b"><button type="button" id="efirPlay" aria-expanded="false" aria-controls="efirPl">'+t.a0+'</button><a class="w" href="wall.html#efir">'+t.a3+'</a><a class="p" target="_blank" rel="noopener" href="'+EFIR_URL+'">'+t.a1+'</a><a class="s" target="_blank" rel="noopener" href="'+CHANNEL+'">'+t.a2+'</a></div>'+
  '</div></div><div class="wrap efir-pl" id="efirPl" hidden><div style="flex:1;min-width:0"><div class="efir-v" id="efirV"></div><span class="efir-n" id="efirN"></span></div></div>';
  $('efirPlay').addEventListener('click',toggle);
  window.GRMini&&GRMini.attach($('efirV'),$('efirN'),{wall:'wall.html#efir'});
  shown=key();
}
let playing='';
function note(v){
  return v.live?tx('Трансляция идёт с YouTube-канала «Мирных огоньков». Если плеер пишет, что видео недоступно, эфир для следующего часового пояса ещё не начался или YouTube у вас не открывается: тогда помогут «Как смотреть» и кнопка YouTube.','The stream comes from the Peaceful Lights YouTube channel. If the player says the video is unavailable, the next time zone has not started yet or YouTube does not open for you: try “How to watch” or the YouTube button.')
    :tx('Пока здесь трейлер. Трансляция появится в этом окне, когда канал «Мирных огоньков» её запустит. Видео идёт с YouTube.','For now this is the trailer. The stream will appear here once the Peaceful Lights channel starts it. The video comes from YouTube.');
}
function load(){
  const v=video(),box=$('efirV');if(!box)return;
  if(playing===v.id&&box.firstChild)return;playing=v.id;
  box.innerHTML='<iframe src="https://www.youtube.com/embed/'+(v.src||v.id+'?')+'autoplay=1&rel=0&playsinline=1&origin='+encodeURIComponent(location.origin)+'" title="'+tx('«Мирные огоньки 2027»','Peaceful Lights 2027')+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
  $('efirN').textContent=note(v);
  try{window.gtag&&gtag('event','efir_play',{video:v.live?'stream':'trailer'});}catch(e){}
}
function toggle(){
  const pl=$('efirPl'),bt=$('efirPlay');if(!pl||!bt)return;
  const open=pl.hidden;pl.hidden=!open;bt.setAttribute('aria-expanded',open?'true':'false');
  bt.textContent=open?tx('Свернуть плеер','Hide player'):texts(phase()).a0;
  if(open){load();pl.scrollIntoView({block:'nearest',behavior:'smooth'});}else{$('efirV').innerHTML='';playing='';}
}
function count(){
  const c=$('efirCd');if(!c)return;
  const s=Math.max(0,Math.floor((nextAt()-now())/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),z=s%60;
  const v=p2(h)+':'+p2(m)+':'+p2(z);if(c.dataset.v===v)return;c.dataset.v=v;
  c.innerHTML='<em>'+p2(h)+'</em><u>:</u><em>'+p2(m)+'</em><u>:</u><em>'+p2(z)+'</em>';
  c.setAttribute('aria-label',tx(h+' ч '+m+' мин',h+' h '+m+' min'));
}
function efir(){
  let b=$('efirBar');const ph=phase();
  if(!ph){if(b)b.hidden=true;clearInterval(tick);tick=0;return;}
  css();
  if(!b){
    b=document.createElement('section');b.id='efirBar';b.setAttribute('data-noi18n','');
    const jb=$('janBox'),hero=document.querySelector('.hero');const at=jb||hero;
    if(at&&at.parentNode)at.parentNode.insertBefore(b,at);else document.body.prepend(b);
  }
  if(shown!==key()){const wasOpen=!!($('efirPl')&&!$('efirPl').hidden);build(b,ph);playing='';if(wasOpen)toggle();}
  else if($('efirPl')&&!$('efirPl').hidden){const v=video();if(v.id!==playing)load();}
  b.hidden=false;
  if(ph==='soon'){count();if(!tick)tick=setInterval(()=>{if(key()!==shown){efir();return;}if(!document.hidden)count();},1000);}
  else if(tick){clearInterval(tick);tick=0;}
}

window.GREfir={phase,video,note,now,tx,COVER,EFIR_FROM,EFIR_URL,CHANNEL,nextAt};
if(API_ONLY)return;
function start(){efir();setInterval(efir,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)efir();});
  new MutationObserver(()=>{if(shown&&shown.slice(-2)!==(en()?'en':'ru'))efir();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}
if(document.readyState==='loading'&&!$('efirBar'))document.addEventListener('DOMContentLoaded',start);else start(); // на главной место под плашку есть в разметке: строим сразу, без скачка страницы
})();
