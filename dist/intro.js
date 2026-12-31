/* Госрасстрел — ролик при входе (31.12, ролики автора сайта: широкий для ПК, вертикальный для телефона).
   Когда показываем: один раз на устройство, при первом заходе на главную, до 1 января 12:00 по времени посетителя.
   Повтор: кнопка «Ролик» в блоке «Контрольный выстрел», на тесте ?intro=1.
   Во время ролика кадры живые: «Мирные огоньки» ведут на Стену, «Контрольный выстрел» к блоку акции. После ролика экран с кнопками. */
(function(){
'use strict';
const KEY='gr-intro27';
const ONWALL=!!(document.currentScript&&document.currentScript.hasAttribute('data-wall'));   // на Стене ролик открывается только по плашке, сам не стартует
const UNTIL=new Date(2027,0,1,12,0).getTime();        // местное время посетителя
const qs=new URLSearchParams(location.search);
const en=()=>document.documentElement.lang==='en';
const tx=(r,e)=>en()?e:r;
/* отрезки ролика (секунды): на 18,2 с идёт «Мирные огоньки», с 21,1 с «Контрольный выстрел» */
const SEG=[{a:18.1,b:21.1,go:'wall'},{a:21.1,b:999,go:'kv'}];
/* кнопка «Смотрите прямо сейчас» в кадре, доли кадра */
const HOT={w:{l:.29,t:.675,w:.42,h:.13},v:{l:.07,t:.592,w:.86,h:.095}};
let box,vid,vert,seg=null,cssDone=false,lastFocus=null;
const track=n=>{try{window.gtag&&gtag('event',n);}catch(e){}};
function css(){
  if(cssDone)return;cssDone=true;
  const s=document.createElement('style');
  s.textContent=
  '#grIntro{position:fixed;inset:0;z-index:2147483000;background:#0b0618f2;display:flex;align-items:center;justify-content:center;font-family:GRInter,Inter,Arial,sans-serif;animation:giIn .25s ease}'+
  '@keyframes giIn{from{opacity:0}to{opacity:1}}'+
  '#grIntro .gi-st{position:relative;border-radius:14px;overflow:hidden;box-shadow:0 20px 60px #000a;background:#000}'+
  '#grIntro video{display:block;width:100%;height:100%;object-fit:cover;cursor:pointer}'+
  '#grIntro .gi-hot{position:absolute;border:0;padding:0;margin:0;border-radius:14px;background:transparent;cursor:pointer;box-shadow:0 0 0 3px #ffd59a,0 0 24px 6px #ffd59aaa;animation:giPulse 1s ease-in-out infinite alternate}'+
  '@keyframes giPulse{from{box-shadow:0 0 0 2px #ffd59a,0 0 10px 2px #ffd59a88}to{box-shadow:0 0 0 4px #fff,0 0 28px 8px #ffd59acc}}'+
  '#grIntro .gi-tip{position:absolute;left:50%;transform:translateX(-50%);bottom:12px;max-width:calc(100% - 24px);padding:9px 14px;border-radius:999px;background:#ffd59a;color:#3a0d18;font:800 14px/1.2 GRInter,Inter,Arial,sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none;box-shadow:0 6px 18px #0007}'+
  '#grIntro .gi-bar{position:absolute;top:max(10px,env(safe-area-inset-top));right:10px;left:10px;display:flex;justify-content:space-between;gap:8px;pointer-events:none}'+
  '#grIntro .gi-bar button{pointer-events:auto;appearance:none;border:0;cursor:pointer;padding:10px 14px;border-radius:999px;font:800 14px/1 GRInter,Inter,Arial,sans-serif;background:#ffffff26;color:#fff;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}'+
  '#grIntro .gi-bar .gi-snd{background:#ffd59a;color:#3a0d18}'+
  '#grIntro .gi-bar button:focus-visible,#grIntro .gi-end a:focus-visible,#grIntro .gi-end button:focus-visible{outline:3px solid #fff;outline-offset:2px}'+
  '#grIntro .gi-end{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:18px;background:linear-gradient(#1a0b33ee,#12072af7);text-align:center;color:#fff;animation:giIn .3s ease}'+
  '#grIntro .gi-end h2{margin:0 0 4px;font:900 clamp(20px,4.2vmin,30px)/1.15 GRInter,Inter,Arial,sans-serif;color:#ffd59a}'+
  '#grIntro .gi-end p{margin:0 0 6px;font:600 clamp(13px,2.4vmin,16px)/1.35 GRInter,Inter,Arial,sans-serif;color:#efe4ff;max-width:440px}'+
  '#grIntro .gi-end a,#grIntro .gi-end button{display:flex;align-items:center;justify-content:center;gap:8px;width:min(100%,360px);min-height:48px;box-sizing:border-box;padding:12px 16px;border-radius:14px;border:0;cursor:pointer;text-decoration:none;font:800 15px/1.2 GRInter,Inter,Arial,sans-serif}'+
  '#grIntro .gi-end .g1{background:#ffd59a;color:#3a0d18}'+
  '#grIntro .gi-end .g2{background:#ff5a3c;color:#fff}'+
  '#grIntro .gi-end .g3{background:#ffffff1f;color:#fff}'+
  '#grIntro .gi-end .g4{background:none;color:#cdb9f5;min-height:36px;font-weight:700;text-decoration:underline}'+
  '#grIntro .gi-end small{display:block;font-weight:600;font-size:12px;opacity:.8}'+
  '#grIntro .gi-go{position:absolute;inset:0;border:0;margin:0;padding:20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;cursor:pointer;background:radial-gradient(circle,#0b061899 0,#0b0618d9 70%);color:#fff;text-align:center;font-family:GRInter,Inter,Arial,sans-serif}'+
  '#grIntro .gi-go .gi-pl{display:flex;align-items:center;justify-content:center;width:96px;height:96px;border-radius:50%;background:#ffd59a;color:#3a0d18;font-size:40px;line-height:1;padding-left:8px;box-sizing:border-box;box-shadow:0 0 0 10px #ffd59a44,0 10px 30px #0008;animation:giPulse2 1.2s ease-in-out infinite alternate}'+
  '@keyframes giPulse2{from{transform:scale(1)}to{transform:scale(1.08)}}'+
  '#grIntro .gi-go b{font:900 22px/1.2 GRInter,Inter,Arial,sans-serif;color:#ffd59a;text-shadow:0 2px 8px #000a}'+
  '#grIntro .gi-go small{font:600 14px/1.3 GRInter,Inter,Arial,sans-serif;color:#efe4ff}'+
  '#grIntro .gi-go:focus-visible{outline:3px solid #fff;outline-offset:-6px}'+
  '@media (prefers-reduced-motion:reduce){#grIntro,#grIntro .gi-hot,#grIntro .gi-end,#grIntro .gi-go .gi-pl{animation:none}}';
  document.head.appendChild(s);
}
function fit(){
  if(!box)return;
  const st=box.querySelector('.gi-st'),vw=innerWidth,vh=innerHeight,ar=vert?9/16:16/9;
  const pad=vw<600?0:24;let w=Math.min(vw-pad*2,(vh-pad*2)*ar);let h=w/ar;
  if(vw<600&&vert){w=vw;h=Math.min(vh,w/ar);w=h*ar;}
  st.style.width=Math.round(w)+'px';st.style.height=Math.round(h)+'px';
  st.style.borderRadius=(w>=vw-1||h>=vh-1)?'0':'14px';
}
function place(){
  const hb=box.querySelector('.gi-hot'),p=HOT[vert?'v':'w'];
  hb.style.left=p.l*100+'%';hb.style.top=p.t*100+'%';hb.style.width=p.w*100+'%';hb.style.height=p.h*100+'%';
}
function tick(){
  if(!vid)return;const t=vid.currentTime;let s=null;
  SEG.forEach(x=>{if(t>=x.a&&t<x.b)s=x;});
  if(s===seg)return;seg=s;
  const hb=box.querySelector('.gi-hot'),tip=box.querySelector('.gi-tip');
  hb.hidden=!(s&&s.go==='wall');
  tip.hidden=!s;
  if(s)tip.textContent=s.go==='wall'?tx('👆 Нажмите: смотреть «Мирные огоньки» на Стене','👆 Tap to watch the concert on the Wall'):tx('👆 Нажмите: всё про «Контрольный выстрел»','👆 Tap for the «Control shot» details');
}
function go(k){
  if(k==='wall'){track('intro_wall');
    if(ONWALL){close();const w=document.getElementById('wvBtn');if(w&&w.getAttribute('aria-expanded')!=='true')w.click();const x=document.getElementById('wv');x&&x.scrollIntoView({block:'nearest'});return;}
    location.href='wall.html#efir';return;}
  if(!document.getElementById('kvBox')){track('intro_kv');location.href='./#kvBox';return;}
  track('intro_kv');close();
  const b=document.getElementById('kvBox');if(b){b.hidden=false;setTimeout(()=>b.scrollIntoView({behavior:'smooth',block:'start'}),60);}
}
/* браузеры не дают звук до первого нажатия: вместо немого ролика показываем обложку, одно нажатие запускает со звуком */
function cover(){
  const st=box.querySelector('.gi-st');if(st.querySelector('.gi-go'))return;
  const c=document.createElement('button');c.type='button';c.className='gi-go';
  c.innerHTML='<span class="gi-pl" aria-hidden="true">▶</span><b>'+tx('Смотреть со звуком','Watch with sound')+'</b><small>'+tx('Новогодний ролик Госрасстрела, 25 секунд','Gosrasstrel New Year video, 25 seconds')+'</small>';
  c.addEventListener('click',()=>{vid.muted=false;vid.play().then(()=>{c.remove();track('intro_tap_sound');}).catch(()=>{vid.muted=true;vid.play().catch(()=>{});c.remove();box.querySelector('.gi-snd').hidden=false;});});
  st.appendChild(c);setTimeout(()=>c.focus({preventScroll:true}),30);
}
function end(){
  const e=box.querySelector('.gi-end');if(!e.hidden)return;
  box.querySelector('.gi-tip').hidden=true;box.querySelector('.gi-hot').hidden=true;box.querySelector('.gi-snd').hidden=true;
  e.innerHTML='<h2>'+tx('С наступающим, очередь!','Happy New Year, queue!')+'</h2>'+
    '<p>'+tx('Сегодня смотрим «Мирные огоньки» вместе на Стене, а 1 января в 12:00 по своему времени делаем «Контрольный выстрел».','Tonight we watch the concert together on the Wall, and on January 1 at 12:00 your local time we do the «Control shot».')+'</p>'+
    '<a class="g1" href="wall.html#efir">📺 '+tx('Смотреть «Мирные огоньки» на Стене','Watch the concert on the Wall')+'</a>'+
    '<button type="button" class="g2" data-k="kv">🎉 '+tx('«Контрольный выстрел» 1 января','«Control shot», January 1')+'</button>'+
    '<button type="button" class="g3" data-k="stay">'+(ONWALL?tx('Вернуться на Стену','Back to the Wall'):tx('Перейти на сайт','Go to the site'))+'</button>'+
    '<button type="button" class="g4" data-k="again">'+tx('Посмотреть ещё раз','Watch again')+'</button>';
  e.hidden=false;box.querySelector('.gi-x').textContent=tx('Закрыть ✕','Close ✕');
  e.querySelector('a').addEventListener('click',ev=>{track('intro_end_wall');if(ONWALL){ev.preventDefault();go('wall');}});
  e.querySelectorAll('button').forEach(b=>b.addEventListener('click',()=>{
    const k=b.dataset.k;if(k==='kv')go('kv');else if(k==='stay'){track('intro_end_stay');close();}
    else{track('intro_again');close();open('again');}
  }));
  setTimeout(()=>{const a=e.querySelector('a');a&&a.focus({preventScroll:true});},50);
  track('intro_ended');
}
function key(ev){if(ev.key==='Escape')close();}
function close(){
  if(!box)return;try{vid.pause();}catch(e){}
  box.remove();box=null;vid=null;seg=null;
  try{againBtn();}catch(e){}
  document.documentElement.style.overflow='';
  removeEventListener('resize',fit);removeEventListener('keydown',key);
  if(lastFocus&&lastFocus.focus)try{lastFocus.focus({preventScroll:true});}catch(e){}
}
function open(why){
  if(box)return;css();
  vert=innerHeight>innerWidth;
  lastFocus=document.activeElement;
  box=document.createElement('div');box.id='grIntro';box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
  box.setAttribute('data-noi18n','');box.setAttribute('aria-label',tx('Новогодний ролик Госрасстрела','Gosrasstrel New Year video'));
  const f=vert?'vert':'wide';
  box.innerHTML='<div class="gi-st"><video playsinline webkit-playsinline preload="auto" poster="rolik/'+f+'.jpg" src="rolik/ogonki-'+f+'.mp4"></video>'+
    '<button type="button" class="gi-hot" hidden aria-label="'+tx('Смотреть «Мирные огоньки» на Стене','Watch the concert on the Wall')+'"></button>'+
    '<div class="gi-tip" hidden></div><div class="gi-end" hidden></div></div>'+
    '<div class="gi-bar"><button type="button" class="gi-snd" hidden>🔊 '+tx('Со звуком','Sound on')+'</button><span></span><button type="button" class="gi-x">'+tx('Пропустить ✕','Skip ✕')+'</button></div>';
  document.body.appendChild(box);
  document.documentElement.style.overflow='hidden';
  vid=box.querySelector('video');
  place();fit();addEventListener('resize',fit);addEventListener('keydown',key);
  box.querySelector('.gi-x').addEventListener('click',()=>{track(box&&!box.querySelector('.gi-end').hidden?'intro_close':'intro_skip');close();});
  const snd=box.querySelector('.gi-snd');
  snd.addEventListener('click',()=>{vid.muted=false;vid.play().catch(()=>{});snd.hidden=true;track('intro_sound');});
  box.querySelector('.gi-hot').addEventListener('click',ev=>{ev.stopPropagation();go('wall');});
  vid.addEventListener('click',()=>{if(seg)go(seg.go);else if(vid.paused)vid.play().catch(()=>{});});
  vid.addEventListener('timeupdate',tick);
  vid.addEventListener('ended',end);
  vid.addEventListener('error',()=>close());
  /* со звуком, если браузер разрешит; иначе без звука и кнопка «Со звуком» */
  const T=+qs.get('introt');
  if(T&&/gosrasstrel-test|localhost/.test(location.hostname)){vid.muted=true;vid.addEventListener('playing',()=>{vid.pause();vid.currentTime=T;setTimeout(tick,120);},{once:true});vid.play().catch(()=>{});} // тест: кадр на секунде T, на паузе
  else{vid.muted=false;
  vid.play().catch(()=>{if(!vid)return;cover();});}
  (function loop(){if(!vid)return;tick();requestAnimationFrame(loop);})();
  setTimeout(()=>{const x=box&&box.querySelector('.gi-x');x&&x.focus({preventScroll:true});},30);
  track('intro_open_'+why);
}
window.GRIntro={open:()=>open('button')};
/* кнопка над эфиром: посмотреть поздравление ещё раз (просьба автора сайта 31.12) */
function againBtn(){
  const o=document.getElementById('grAgain');if(o)o.remove();return;   // 31.12 автор сайта попросил убрать эту кнопку: повтор только в блоке «Контрольный выстрел» и на Стене
  if(ONWALL)return;
  if(Date.now()>=UNTIL+3600e3){const o=document.getElementById('grAgain');if(o)o.hidden=true;return;}
  let b=document.getElementById('grAgain');
  if(!b||!b.dataset.ok){
    css();
    const st=document.createElement('style');st.textContent=
      '#grAgain{display:flex;align-items:center;justify-content:center;gap:10px;width:calc(100% - 24px);max-width:1180px;box-sizing:border-box;margin:10px auto 0;min-height:48px;padding:10px 16px;border:0;border-radius:14px;cursor:pointer;'+
      'background:linear-gradient(90deg,#ffd59a,#ffb36b);color:#3a0d18;font:800 15px/1.2 GRInter,Inter,Arial,sans-serif;box-shadow:0 6px 18px #ff8a3d40}'+
      '#grAgain i{font-style:normal;display:inline-flex;align-items:center;justify-content:center;width:28px;height:28px;border-radius:50%;background:#3a0d18;color:#ffd59a;font-size:13px;padding-left:2px;box-sizing:border-box;flex:none}'+
      '#grAgain:focus-visible{outline:3px solid #3a0d18;outline-offset:2px}';
    document.head.appendChild(st);
    if(!b){b=document.createElement('button');b.type='button';b.id='grAgain';b.setAttribute('data-noi18n','');}
    b.dataset.ok='1';b.hidden=false;
    b.addEventListener('click',()=>{track('intro_again_btn');open('again_btn');});
  }
  let seen=false;try{seen=!!localStorage.getItem(KEY);}catch(e){}
  b.innerHTML='<i aria-hidden="true">▶</i><span>'+(seen?tx('Посмотреть новогоднее поздравление ещё раз','Watch the New Year greeting again'):tx('Новогоднее поздравление Госрасстрела','Gosrasstrel New Year greeting'))+'</span>';
  const eb=document.getElementById('efirBar'),at=(eb&&eb.parentNode)?eb:(document.getElementById('janBox')||document.querySelector('.hero'));
  if(at&&at.parentNode&&at.previousElementSibling!==b)at.before(b);
}
if(document.getElementById('grAgain'))againBtn();else setTimeout(againBtn,500);setTimeout(againBtn,2500);
new MutationObserver(()=>{if(document.getElementById('grAgain'))againBtn();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
function auto(){
  if(ONWALL)return;
  if(qs.has('intro')){open('test');return;}
  if(Date.now()>=UNTIL)return;
  if(/^#grx=/.test(location.hash))return;
  try{if(localStorage.getItem(KEY))return;localStorage.setItem(KEY,String(Date.now()));}catch(e){return;}
  open('first');
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(auto,350));else setTimeout(auto,350);
})();
