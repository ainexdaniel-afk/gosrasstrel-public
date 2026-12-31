/* Стена госрасстрела — «Мирные огоньки» прямо на Стене (31.12, по слову автора сайта: «чтобы стена шла в формате чата, как на YouTube»).
   Сверху полоска с эфиром, по нажатию открывается плеер YouTube, а Стена продолжается под ним как чат.
   Время, видео и тексты берёт из efir.js (подключён с data-api, плашку главной там не строит).
   wall.html#efir открывает плеер сразу: так ведёт кнопка «Смотреть на Стене с чатом» на главной. */
(function(){
'use strict';
const E=window.GREfir;if(!E)return;
const $=id=>document.getElementById(id);
const p2=n=>(n<10?'0':'')+n;
let box=null,open=false,playing='',shownPh='',tick=0;

function css(){
  if($('wvCss'))return;
  const st=document.createElement('style');st.id='wvCss';st.textContent=
    '.wv{flex:none;position:relative;z-index:4;background:linear-gradient(90deg,#4a1430 0%,#2a0d26 55%,#170a28 100%);color:#fff;border-bottom:1px solid #ffd59a40}'+
    '.wv-s{display:flex;align-items:center;gap:9px;height:46px;padding:0 8px 0 10px}'+
    '.wv-tv{flex:none;width:30px;height:30px}.wv-tv svg{width:100%;height:100%;display:block}'+
    '.wv-t{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}'+
    '.wv-t>b{font:800 14px/1.1 GRInter,Tahoma,Arial,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}'+
    '.wv-t small{display:flex;align-items:center;gap:6px;font:600 12px/1.1 GRInter,Tahoma,Arial,sans-serif;color:#f3d6dc;white-space:nowrap;overflow:hidden}'+
    '.wv-t small span{overflow:hidden;text-overflow:ellipsis}'+
    '.wv-d{flex:none;display:inline-flex;align-items:center;gap:5px;padding:2px 7px;border-radius:99px;background:#e5243b;color:#fff;font:800 10px/1.3 GRInter,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase}'+
    '.wv-d i{width:6px;height:6px;border-radius:50%;background:#fff;animation:wvP 1.2s infinite}@keyframes wvP{50%{opacity:.25}}'+
    '.wv.soon .wv-d{background:#ffd59a;color:#4a0f1c}.wv.soon .wv-d i{background:#4a0f1c}'+
    '.wv-cd{font-variant-numeric:tabular-nums;color:#fff}'+
    '.wv-y{flex:none;display:none;height:32px;padding:0 12px;border-radius:99px;color:#fff;text-decoration:none;font:700 13px/32px GRInter,Arial,sans-serif;box-shadow:inset 0 0 0 1.5px #ffffff66}.wv-y:hover{background:#ffffff1a}'+
    '.wv.on .wv-y{display:block}'+
    '.wv-b{flex:none;display:inline-flex;align-items:center;gap:7px;height:34px;padding:0 14px 0 12px;border-radius:99px;background:#ffd59a;color:#4a0f1c;font:800 13.5px/1 GRInter,Arial,sans-serif;white-space:nowrap;position:relative}'+
    '.wv-b:after{content:"";position:absolute;inset:-6px -4px}.wv-b:hover{background:#ffe3b8}'+
    '.wv-b:before{content:"";width:0;height:0;border-style:solid;border-width:5.5px 0 5.5px 9px;border-color:transparent transparent transparent currentColor}'+
    '.wv.on .wv-b{background:#ffffff26;color:#fff}.wv.on .wv-b:before{width:9px;height:11px;border:0;background:linear-gradient(90deg,currentColor 35%,transparent 35% 65%,currentColor 65%)}'+
    '.wv-p{background:#000}.wv-p[hidden]{display:none}'+
    /* видео 16:9 во всю ширину, но не выше трети экрана: ниже должна оставаться Стена */
    '.wv-v{position:relative;aspect-ratio:16/9;width:min(100%,calc(var(--vh,100dvh) * .34 * 16 / 9));margin:0 auto;background:#000}'+
    '.wv-v iframe{position:absolute;inset:0;width:100%;height:100%;border:0}'+
    '.wv-n{margin:0;padding:6px 12px 7px;font:500 11.5px/1.35 GRInter,Arial,sans-serif;color:#f3d6dcc0;background:#140a1e;text-align:center}'+
    /* открыт набор стикеров или клавиатура: видео меньше, чтобы лента не пропала */
    '@media (max-width:899px),(max-height:480px){.app.low .wv-v,.app:has(.dock:not(.shut)) .wv-v{width:min(100%,calc(var(--vh,100dvh) * .2 * 16 / 9))}.app.low .wv-n,.app:has(.dock:not(.shut)) .wv-n{display:none}}'+
    '@media (max-width:559px){.wv.on .wv-y{display:none}}'+
    '.wv-n a{color:#ffd59a;font-weight:700}'+
    '@media (max-width:380px){.wv-tv{display:none}.wv-s{padding-left:10px;gap:8px}.wv-b{padding:0 12px 0 11px}}'+
    '@media (max-width:340px){.wv-t>b{font-size:13px}.wv-t small{font-size:11.5px}}'+
    '@media (max-height:480px){.wv-s{height:40px}.wv-v{width:min(100%,calc(var(--vh,100dvh) * .42 * 16 / 9))}}'+
    /* компьютер: полоска и плеер над лентой в средней колонке, справа как было набор, слева темы */
    '@media (min-width:900px) and (min-height:481px){'+
      '.app.wv-on{grid-template-rows:auto auto auto auto minmax(0,1fr) auto;grid-template-areas:"bar bar" "pt pt" "wv tray" "vws tray" "feed tray" "dock tray"}'+
      '.wv{grid-area:wv;min-width:0}.wv-s{height:52px;padding:0 var(--gap,20px)}.wv-tv{width:34px;height:34px}.wv-t>b{font-size:15px}.wv-t small{font-size:12.5px}'+
      /* без чёрных полей по бокам: вокруг видео видна Стена, само видео с закруглёнными углами и не выше трети экрана */
      '.wv-p:has(>.grm-on){padding:0}'+
      '.wv{background:none;border-bottom:0}.wv-s{background:linear-gradient(90deg,#4a1430 0%,#2a0d26 55%,#170a28 100%);border-bottom:1px solid #ffd59a40}'+
      '.wv-p{background:transparent;padding:10px var(--gap,20px) 0}'+
      '.wv-v{width:min(100%,calc(var(--vh,100dvh) * .32 * 16 / 9));border-radius:14px;overflow:hidden;box-shadow:0 10px 28px #0009}'+
      '.wv-n{background:transparent;padding:6px 0 4px;color:#e6ecf5b8}'+
    '}'+
    '@media (min-width:1100px) and (min-height:481px){'+
      '.app.wv-on{grid-template-rows:auto auto auto minmax(0,1fr) auto;grid-template-areas:"bar bar bar" "pt pt pt" "lf wv tray" "lf feed tray" "lf dock tray"}'+
    '}'+
    '@media (prefers-reduced-motion:reduce){.wv-d i{animation:none}}';
  document.head.appendChild(st);
}

const key=ph=>ph+(E.now()<E.EFIR_FROM?'1':'2'); // после 14:00 МСК отсчёт идёт к первой трансляции на канале
function sub(ph){
  if(ph==='soon'){const d=new Date(E.nextAt()+3*3600e3);return '<span class="wv-d"><i></i>'+d.getUTCHours()+':'+p2(d.getUTCMinutes())+' МСК</span><span>Эфир через <b class="wv-cd" id="wvCd"></b></span>';}
  return '<span class="wv-d"><i></i>Эфир</span><span>Смотрите прямо сейчас вместе</span>';
}
function build(ph){
  box.className='wv'+(ph==='soon'?' soon':'')+(open?' on':'');
  box.innerHTML='<div class="wv-s"><span class="wv-tv">'+E.COVER+'</span>'+
    '<span class="wv-t"><b>'+(ph==='soon'?'«Мирные огоньки 2027» на Стене':'«Мирные огоньки 2027» уже идут')+'</b><small id="wvSub">'+sub(ph)+'</small></span>'+
    '<a class="wv-y" href="'+E.CHANNEL+'" target="_blank" rel="noopener">YouTube</a>'+
    '<button class="wv-b" id="wvBtn" type="button" aria-expanded="'+open+'" aria-controls="wvP">'+(open?'Свернуть':'Смотреть')+'</button></div>'+
    '<div class="wv-p" id="wvP"'+(open?'':' hidden')+'><div class="wv-v" id="wvV"></div><p class="wv-n" id="wvN"></p></div>';
  $('wvBtn').addEventListener('click',()=>toggle(!open));
  window.GRMini&&GRMini.attach($('wvV'),null,{goBefore:$('wvBtn'),compact:true,full:true,place:W=>{const f=box&&box.querySelector('.wv-s'),r=f&&f.getBoundingClientRect();return r&&r.width?{x:r.right-W-16,y:r.bottom+12}:null;}});
  shownPh=key(ph);playing='';
  if(open){load();mini();}
  count();
}
// на компьютере (31.12, по слову автора) видео сразу открывается в мини-окне поверх ленты: его можно двигать, менять размер и развернуть на весь экран, а чат не закрыт
const DESK=matchMedia('(min-width:900px) and (min-height:481px)');
function mini(){
  if(!DESK.matches)return;
  const v=$('wvV'),g=box&&box.querySelector('.grm-go');
  if(v&&g&&v.firstChild&&!v.classList.contains('grm-on'))g.click();
}
function load(){
  const v=E.video(),vb=$('wvV');if(!vb)return;
  if(playing===v.id&&vb.firstChild)return;playing=v.id;
  vb.innerHTML='<iframe src="https://www.youtube.com/embed/'+(v.src||v.id+'?')+'autoplay=1&rel=0&playsinline=1&origin='+encodeURIComponent(location.origin)+'" title="«Мирные огоньки 2027»" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
  $('wvN').innerHTML=(v.live?'Трансляция идёт с YouTube-канала «Мирных огоньков». Не грузится? ':'Пока здесь трейлер. Эфир включится в этом окне сам, когда канал «Мирных огоньков» его запустит. ')+'<a href="'+E.CHANNEL+'" target="_blank" rel="noopener">'+(v.live?'Открыть на YouTube':'Канал на YouTube')+'</a>';
}
function toggle(on){
  open=on;box.classList.toggle('on',on);
  const b=$('wvBtn');b.textContent=on?'Свернуть':'Смотреть';b.setAttribute('aria-expanded',on);
  $('wvP').hidden=!on;
  if(on){load();mini();try{window.gtag&&gtag('event','efir_play',{video:E.video().live?'stream':'trailer',place:'wall'});}catch(e){}}
  else{$('wvV').innerHTML='';playing='';}
}
function count(){
  const c=$('wvCd');if(!c)return;
  const s=Math.max(0,Math.floor((E.nextAt()-E.now())/1000)),h=Math.floor(s/3600),m=Math.floor(s%3600/60),z=s%60;
  const t=(h?h+':'+p2(m):m)+':'+p2(z);if(c.textContent!==t)c.textContent=t;
}
function run(){
  const ph=E.phase(),app=$('app');
  if(!ph){if(box){box.remove();box=null;app&&app.classList.remove('wv-on');}clearInterval(tick);tick=0;return;}
  css();
  if(!box){
    box=document.createElement('section');box.id='wv';box.setAttribute('aria-label','«Мирные огоньки» на Стене');
    const pt=$('ptTop'),lf=$('lf');
    if(pt&&pt.parentNode===app)pt.after(box);else if(lf&&lf.parentNode===app)app.insertBefore(box,lf);else if(app)app.prepend(box);else return;
    app.classList.add('wv-on');
  }
  if(shownPh!==key(ph))build(ph);
  else if(open){const v=E.video();if(v.id!==playing)load();}
  if(ph==='soon'){if(!tick)tick=setInterval(()=>{if(E.phase()!=='soon'||key('soon')!==shownPh){clearInterval(tick);tick=0;run();return;}if(!document.hidden)count();},1000);}
  else if(tick){clearInterval(tick);tick=0;}
}
function start(){
  if(location.hash==='#efir')open=true;
  run();setInterval(run,15000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)run();});
}
if(document.readyState==='loading'&&!($('app')&&$('ptTop')))document.addEventListener('DOMContentLoaded',start);else start(); // строим сразу под рекламной строкой, чтобы лента не прыгала
})();
