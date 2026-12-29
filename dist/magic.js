/* Госрасстрел — магическая тема на один день (25 декабря по Москве).
   Всё своё: пародийные названия, свои рисунки (magic-art.js), никаких гербов, логотипов, шрифтов и персонажей.
   Включается кнопкой «Волшебный режим» (запоминается на устройстве), выключается кнопкой «Обычный сайт». ?magic=1 включает, ?magic=0 выключает.
   Обычный сайт не меняется: тема только подменяет тексты и добавляет стиль, реклама и спонсоры не трогаются. */
(function(){
'use strict';
/* 28.12 по слову автора: «Платформа 9¾» в архиве (ветка archive/platforma-9-34). Режим выключен: ни кнопки, ни совы, ни ?magic=1. Голоса и счётчики на сервере остаются. Чтобы вернуть, убрать этот блок и вернуть подключение в index.html. */
try{localStorage.removeItem('gr-magic');sessionStorage.removeItem('gr-magic-anim');}catch(e){}
window.GR_MAGIC=false;document.documentElement.classList.remove('magic','mg-cover');return;
var q=new URLSearchParams(location.search).get('magic');
var TEST=/gosrasstrel-test|localhost|127\.0\.0\.1/.test(location.hostname);
function lsg(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lss(k,v){try{if(v==null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}}
function ssg(k){try{var v=sessionStorage.getItem(k);sessionStorage.removeItem(k);return v;}catch(e){return null;}}
var HP=/gosrasstrel-test(-|--)hp/.test(location.hostname),FIRST=HP&&lsg('gr-magic')==null&&q!=='0';
if(q==='0')lss('gr-magic','0');if(FIRST)lss('gr-magic','1');
var ON=q==='1'||(q!=='0'&&lsg('gr-magic')==='1');
window.GR_MAGIC=ON;
/* 25.12: переход без «бумса». Новая страница сразу закрыта тем же звёздным фоном, сова и письмо появляются поверх, пока сайт грузится */
var ANIM=ssg('gr-magic-anim'),COVER=(ANIM==='1'&&ON)||(ANIM==='0'&&!ON)||(FIRST&&ON);
if(COVER){var cst=document.createElement('style');cst.textContent='html.mg-cover::before{content:"";position:fixed;inset:0;z-index:2147482999;background:radial-gradient(120% 90% at 50% 30%,#2a1f63,#0a0b24 70%)}html.mg-cover{overflow:hidden}';document.head.appendChild(cst);document.documentElement.classList.add('mg-cover');}
var EN0=!!(window.GRI&&GRI.lang==='en');
var ym=function(n,p){try{window.ym&&window.ym(115237480,'reachGoal',n,p);}catch(e){}};
/* ---------- кнопка включения и загрузочный экран (работают и на обычном сайте) ---------- */
(function(){
  var st=document.createElement('style');st.textContent=
  '.mgtog{position:fixed;right:14px;bottom:calc(18px + env(safe-area-inset-bottom));z-index:60;display:flex;align-items:center;gap:8px;border:0;border-radius:99px;padding:11px 16px 11px 12px;font:700 14px GRInter,Inter,Arial,sans-serif;cursor:pointer;color:#fff3c4;background:radial-gradient(120% 160% at 0 0,#4a3590,#160f36 70%);box-shadow:0 0 0 1.5px #d9b75a inset,0 8px 26px #160f3666,0 0 22px #b388ff55;animation:mgglow 2.6s ease-in-out infinite}'+
  '.mgtog svg{width:22px;height:22px;flex:none}.mgtog:active{transform:scale(.97)}'+
  'html.magic .mgtog{background:linear-gradient(180deg,#f4f1ff,#d8d0f5);color:#1d1640;box-shadow:0 0 0 1.5px #8f7fd0 inset,0 8px 26px #0006;animation:none}'+
  '@keyframes mgglow{0%,100%{box-shadow:0 0 0 1.5px #d9b75a inset,0 8px 26px #160f3666,0 0 14px #b388ff44}50%{box-shadow:0 0 0 1.5px #ffe08a inset,0 8px 26px #160f3666,0 0 30px #b388ffaa}}'+
  '@media (max-width:760px){.mgtog{bottom:calc(92px + env(safe-area-inset-bottom));padding:10px 13px 10px 10px;font-size:13px}}'+
  '@media (max-width:760px){html.magic .mgtog{padding:11px}html.magic .mgtog span{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}}'+
  '.mgtog::after{content:"✦";position:absolute;top:-6px;right:-2px;font-size:13px;color:#ffe08a;text-shadow:0 0 8px #ffd34d;animation:mgtw 1.6s ease-in-out infinite}html.magic .mgtog::after{display:none}.mgtog svg{animation:mgwand 3.2s ease-in-out infinite;transform-origin:20% 80%}html.magic .mgtog svg{animation:none}'+
  '@keyframes mgtw{0%,100%{opacity:.3;transform:scale(.7)}50%{opacity:1;transform:scale(1.15)}}@keyframes mgwand{0%,70%,100%{transform:rotate(0)}78%{transform:rotate(-18deg)}86%{transform:rotate(10deg)}}'+
  '.mginv{position:fixed;right:16px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:61;width:min(360px,calc(100vw - 24px));display:grid;grid-template-columns:84px 1fr;gap:4px 12px;align-items:center;padding:14px 16px 14px 10px;border-radius:18px;color:#f6ecd4;background:radial-gradient(130% 120% at 0 0,#3a2a7a,#140f34 70%);box-shadow:0 0 0 1.5px #d9b75a inset,0 18px 50px #0008,0 0 30px #b388ff55;font:14px/1.4 GRInter,Inter,Arial,sans-serif;transform:translateX(130%) rotate(4deg);opacity:0;transition:transform .9s cubic-bezier(.2,1.2,.35,1),opacity .4s}'+
  '.mginv.on{transform:none;opacity:1}.mginv canvas{grid-row:1/3;width:84px;height:84px}.mginv h4{margin:0;font:600 20px GRMagic,Georgia,serif;color:#ffe9a8}.mginv p{margin:0;color:#e6dcc4;font-size:13.5px}'+
  '.mginv-b{grid-column:1/3;display:flex;gap:8px;margin-top:8px}.mginv-b button{flex:1;border:0;border-radius:12px;padding:11px 10px;font:700 14px GRInter,Inter,Arial,sans-serif;cursor:pointer}.mginv-go{background:linear-gradient(180deg,#ffe08a,#d9a83a);color:#2a1a06;box-shadow:0 0 14px #ffd34d77}.mginv-no{background:#ffffff14;color:#e6dcc4;box-shadow:0 0 0 1px #ffffff30 inset}'+
  '@media (max-width:760px){.mginv{right:12px;bottom:calc(150px + env(safe-area-inset-bottom))}}@media (prefers-reduced-motion:reduce){.mginv{transition:opacity .3s}.mgtog svg,.mgtog::after{animation:none}}'+
  '.mgov{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(120% 90% at 50% 30%,#2a1f63,#0a0b24 70%);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .35s}'+
  '.mgov.on{opacity:1}.mgov canvas{position:absolute;inset:0;width:100%;height:100%}'+
  '.mgov b{position:relative;z-index:1;margin-top:42vh;font:600 clamp(20px,3.4vw,34px) GRMagic,Georgia,serif;color:#f6e7b0;text-align:center;padding:0 20px;text-shadow:0 0 18px #b388ff99}'+
  '.mglet{position:relative;z-index:2;width:min(440px,calc(100vw - 32px));margin-top:14vh;background:linear-gradient(180deg,#fbf6e6,#f1e6c8);color:#2a1f16;border-radius:6px;padding:26px 24px 20px;box-shadow:0 30px 80px #000a,0 0 0 1px #c9a86a inset;transform:translateY(-40px) scale(.6) rotate(-6deg);opacity:0;transition:transform .55s cubic-bezier(.2,1.4,.4,1),opacity .35s;font:15px/1.5 Georgia,serif}'+
  '.mglet.on{transform:none;opacity:1}.mglet small{display:block;padding-right:58px;font:700 11px GRInter,Arial,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#7a5a2a;margin-bottom:6px}'+
  '.mglet h3{font:600 24px GRMagic,Georgia,serif;margin:0 0 8px;color:#3a1f12!important;text-shadow:none}.mglet p{margin:0 0 10px}.mglet-s{font-size:13px;color:#6a5a44}'+
  '.mglet .btn{width:100%;margin-top:6px;background:linear-gradient(180deg,#6b3fd6,#3f2096);color:#fff;box-shadow:0 0 0 1.5px #d9b75a inset}'+
  '.mglet-seal{position:absolute;right:18px;top:-22px;width:54px;height:54px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#c0303c,#7a1420);color:#ffd9a0;display:flex;align-items:center;justify-content:center;font:700 17px GRMagic,Georgia,serif;box-shadow:0 4px 12px #0006}'+
  '.mgov:has(.mglet) b{display:none}'+
  '.mgbar{background:linear-gradient(90deg,#2a1b5a,#3d2a7a,#2a1b5a);border-bottom:1px solid #d9b75a55}.mgbar-in{width:min(1180px,calc(100% - 32px));margin:0 auto;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 0;font:600 14px GRInter,Inter,Arial,sans-serif;color:#f6e7b0}.mgbar button{display:inline-flex;align-items:center;gap:6px;flex:none;border:0;border-radius:99px;padding:8px 14px 8px 10px;font:700 14px GRInter,Inter,Arial,sans-serif;color:#1d1640;background:linear-gradient(180deg,#f4f1ff,#d8d0f5);box-shadow:0 0 0 1.5px #d9b75a inset;cursor:pointer}.mgbar button svg{width:18px;height:18px}@media (max-width:520px){.mgbar-in{font-size:12.5px;gap:8px}.mgbar button{font-size:13px;padding:7px 11px 7px 8px}}'+
  '@media (prefers-reduced-motion:reduce){.mgtog{animation:none}.mglet{transition:none}}';
  document.head.appendChild(st);
  var WAND='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20 15 9" stroke="#c9a24a" stroke-width="2.6" stroke-linecap="round"/><path d="M4 20 8 16" stroke="#6b4423" stroke-width="3" stroke-linecap="round"/><path d="M17.5 2.5l.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9zM21 10l.5 1.2 1.2.5-1.2.5-.5 1.2-.5-1.2-1.2-.5 1.2-.5zM11 3l.4 1 1 .4-1 .4-.4 1-.4-1-1-.4 1-.4z" fill="#ffe08a"/></svg>';
  function owl(g,x,y,s,f){g.save();g.translate(x,y);g.scale(s,s);
    var w=Math.sin(f)*0.9;
    [-1,1].forEach(function(d){g.save();g.scale(d,1);g.rotate(-w*0.6);g.beginPath();g.moveTo(8,-6);g.quadraticCurveTo(34,-28+w*22,52,-8+w*18);g.quadraticCurveTo(40,0,30,4);g.quadraticCurveTo(22,6,8,6);g.closePath();
      g.fillStyle='#f4f2ee';g.fill();g.strokeStyle='#cfc8bc';g.lineWidth=1.2;g.stroke();
      g.strokeStyle='#d8d2c6';for(var i=0;i<3;i++){g.beginPath();g.moveTo(20+i*9,-2);g.lineTo(28+i*9,-8+w*6);g.stroke();}g.restore();});
    g.beginPath();g.ellipse(0,4,15,20,0,0,7);g.fillStyle='#fbfaf6';g.fill();
    g.fillStyle='#e6e0d4';[[-5,10],[4,14],[-2,18],[6,6]].forEach(function(p){g.beginPath();g.arc(p[0],p[1],1.3,0,7);g.fill();});
    g.beginPath();g.arc(0,-12,13,0,7);g.fillStyle='#fbfaf6';g.fill();
    g.beginPath();g.ellipse(-5,-12,6.5,7,0,0,7);g.ellipse(5,-12,6.5,7,0,0,7);g.fillStyle='#efe9df';g.fill();
    [-5,5].forEach(function(ex){g.beginPath();g.arc(ex,-12,3.6,0,7);g.fillStyle='#f2b233';g.fill();g.beginPath();g.arc(ex,-12,1.9,0,7);g.fillStyle='#1a1410';g.fill();g.beginPath();g.arc(ex+.8,-12.9,.7,0,7);g.fillStyle='#fff';g.fill();});
    g.beginPath();g.moveTo(-2,-8);g.lineTo(2,-8);g.lineTo(0,-4);g.closePath();g.fillStyle='#3a3026';g.fill();
    g.save();g.translate(0,26);g.rotate(Math.sin(f*.5)*.08);g.fillStyle='#f3e6c4';g.fillRect(-13,0,26,17);g.strokeStyle='#bfa874';g.lineWidth=1;g.strokeRect(-13,0,26,17);
    g.beginPath();g.moveTo(-13,0);g.lineTo(0,9);g.lineTo(13,0);g.stroke();g.beginPath();g.arc(0,9,3.2,0,7);g.fillStyle='#9a1f2a';g.fill();g.restore();
    g.strokeStyle='#8a7a5a';g.lineWidth=1.6;g.beginPath();g.moveTo(-4,22);g.lineTo(-4,27);g.moveTo(4,22);g.lineTo(4,27);g.stroke();
    g.restore();}
  function overlay(on,done,ending){
    var ov=document.createElement('div');ov.className='mgov';ov.setAttribute('role','status');
    var cv=document.createElement('canvas'),b=document.createElement('b');
    b.textContent=(ending&&on&&ending!=='fade')?'':(on?(EN0?'Platform 9¾ is opening. Mind the wall…':'Открываем платформу записи 9¾. Не бойтесь стены…'):(EN0?'Obliviate! Bringing back the ordinary site…':'Обливиэйт! Возвращаем обычный сайт…'));
    ov.appendChild(cv);ov.appendChild(b);document.body.appendChild(ov);requestAnimationFrame(function(){ov.classList.add('on');});
    var g=cv.getContext('2d'),dpr=Math.min(2,devicePixelRatio||1),W,H,t0=performance.now(),ps=[],stars=[];
    function fit(){W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;}fit();
    var sd=9;function rnd(){sd=(sd*16807)%2147483647;return sd/2147483647;}for(var i=0;i<90;i++)stars.push([rnd(),rnd()*.8,rnd()*1.3+.3,rnd()*6]);ov.setAttribute('data-noi18n','');
    var red=matchMedia('(prefers-reduced-motion: reduce)').matches,DUR=ending?(red?200:600):(red?700:2600),FADE=ending==='fade',fired=false;
    if(ending)ov.classList.add('on');
    function frame(now){var t=(now-t0)/DUR;g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,W,H);
      stars.forEach(function(s){g.globalAlpha=.35+.35*Math.sin(now/400+s[3]);g.fillStyle='#fff';g.beginPath();g.arc(s[0]*W,s[1]*H,s[2],0,7);g.fill();});g.globalAlpha=1;
      g.fillStyle='#fff3c4';g.beginPath();g.arc(W*.82,H*.18,Math.min(W,H)*.06,0,7);g.fill();g.save();g.globalCompositeOperation='destination-out';g.beginPath();g.arc(W*.82+Math.min(W,H)*.03,H*.18-Math.min(W,H)*.012,Math.min(W,H)*.052,0,7);g.fill();g.restore();
      var k=Math.min(1,t),sc=Math.max(.8,Math.min(W,H)/420);
      var ek=1-Math.pow(1-k,3),ox=ending?W*.5:on?W*(1.1-.6*ek):W*(-.1+1.2*k),oy=ending?H*.34+Math.sin(now/260)*3:on?H*.34+Math.sin(k*Math.PI)*H*.06:H*.42+Math.sin(k*Math.PI*2)*H*.05;
      if(!ending&&!red){for(var j=0;j<3;j++)ps.push({x:ox+(on?28:-28)*sc,y:oy+(Math.random()-.5)*20*sc,vx:(Math.random()-.5)*.8,vy:Math.random()*.9+.2,l:1,c:['#ffe27a','#fff3c4','#b388ff','#c9a24a'][Math.random()*4|0]});}
      if(ending&&!FADE&&!red){for(var e=0;e<2;e++)ps.push({x:ox+28*sc,y:oy+(Math.random()-.5)*20*sc,vx:Math.random()*.8,vy:Math.random()*.9+.2,l:1,c:['#ffe27a','#fff3c4','#b388ff'][Math.random()*3|0]});}
      ps=ps.filter(function(p){return p.l>0;});ps.forEach(function(p){p.x+=p.vx;p.y+=p.vy;p.l-=.02;g.globalAlpha=Math.max(0,p.l);g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,2.2*p.l+.4,0,7);g.fill();});g.globalAlpha=1;
      if(!FADE){g.save();if(!on&&!ending){g.translate(ox,0);g.scale(-1,1);g.translate(-ox,0);}owl(g,ox,oy,sc,now/90);g.restore();}
      if(t>=1&&!fired){fired=true;if(done)done(ov);}
      if(ov.isConnected&&(t<1||ov._hold))requestAnimationFrame(frame);}
    requestAnimationFrame(frame);return ov;}
  function letter(ov){
    var hat=null;try{hat=JSON.parse(localStorage.getItem('gr-hat')||'null');}catch(e){}
    var d=document.createElement('div');d.className='mglet';d.setAttribute('role','dialog');d.setAttribute('aria-label',EN0?'Letter from the Ministry':'Письмо из Министерства');
    d.innerHTML='<div class="mglet-seal" aria-hidden="true">9¾</div>'+(EN0?
      '<small>Ministry of Magical Queues · Platform 9¾</small><h3>Dear applicant!</h3><p>We are pleased to inform you: you have made it to Platform 9¾! Your departure to the School of Magic is set for January 1, 2027, 00:01 Moscow time. The Sorting Hat will pick your house and time. Bring your wand. Owls are not allowed in the waiting hall.</p><p class="mglet-s">Deputy Head of the Queue Department, <i>signature illegible</i></p>':
      '<small>Министерство магических очередей · Платформа 9¾</small><h3>Уважаемый заявитель!</h3><p>С радостью сообщаем: вы попали на платформу 9¾! Ваше отправление в школу магии назначено на 1 января 2027 года, 00:01 МСК. Факультет и точное время выберет Распределяющая шляпа. Палочку возьмите с собой. Совы в зал ожидания не допускаются.</p><p class="mglet-s">Заместитель начальника отдела очередей, <i>подпись неразборчива</i></p>')+
      '<button type="button" class="btn">'+(EN0?'Step through the wall':'Пройти сквозь стену')+'</button>';
    var lsc=Math.max(.8,Math.min(innerWidth,innerHeight)/420);ov.style.alignItems='flex-start';ov.style.overflowY='auto';d.style.marginTop=Math.round(innerHeight*.34+24*lsc)+'px';d.style.marginBottom='24px';var ob=ov.querySelector('b');if(ob)ob.style.display='none';
    ov._hold=true;ov.appendChild(d);requestAnimationFrame(function(){d.classList.add('on');});
    var b=d.querySelector('button');try{b.focus({preventScroll:true});}catch(e){}
    function close(){ov.style.opacity='0';setTimeout(function(){ov.remove();},400);}
    b.addEventListener('click',close);ov.addEventListener('keydown',function(e){if(e.key==='Escape')close();});}
  function setMagic(on){ym(on?'magic_on':'magic_off');lss('gr-magic',on?'1':'0');
    try{sessionStorage.setItem('gr-magic-anim',on?'1':'0');}catch(e){}
    overlay(on,function(ov){ov._hold=true;go();});setTimeout(go,4000);}
  /* 25.12 фикс: если в адресе был #якорь (после меню «Вопросы» и т.п.), location.replace на тот же адрес только прокручивал страницу и экран висел. Теперь всегда перезагрузка */
  var went=false;function go(){if(went)return;went=true;var u=new URL(location.href);u.searchParams.delete('magic');u.hash='';var cur=location.href.split('#')[0];if(u.href===cur)location.reload();else location.replace(u.href);}
  window.GR_MAGIC_SET=setMagic;
  /* 25.12 по слову автора: на обычном сайте раз в день сама прилетает сова с приглашением на платформу 9¾ */
  function invite(day){if(document.querySelector('.mginv,.mgov'))return;lss('gr-owl-inv',day);ym('magic_invite');
    var d=document.createElement('div');d.className='mginv';d.setAttribute('role','dialog');d.setAttribute('data-noi18n','');d.setAttribute('aria-label',EN0?'An owl brought an invitation':'Сова принесла приглашение');
    d.innerHTML='<canvas width="168" height="168" aria-hidden="true"></canvas><h4>'+(EN0?'You are a wizard!':'Вы волшебник!')+'</h4><p>'+(EN0?'An owl brought you an invitation to Platform 9¾: its own venues, heroes and Azkaban instead of an execution.':'Сова принесла приглашение на платформу 9¾. Там свои места, свои герои и Азкабан вместо расстрела.')+'</p>'+
      '<div class="mginv-b"><button type="button" class="mginv-go">'+(EN0?'Fly in':'Залететь')+'</button><button type="button" class="mginv-no">'+(EN0?'Not now':'Не сейчас')+'</button></div>';
    document.body.appendChild(d);var cv=d.querySelector('canvas'),g=cv.getContext('2d'),alive=true;
    (function fr(now){if(!alive||!d.isConnected)return;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,168,168);owl(g,84,72+Math.sin(now/300)*4,2,now/90);requestAnimationFrame(fr);})(performance.now());
    requestAnimationFrame(function(){requestAnimationFrame(function(){d.classList.add('on');});});
    function hide(){alive=false;d.classList.remove('on');setTimeout(function(){d.remove();},500);}
    d.querySelector('.mginv-go').addEventListener('click',function(){ym('magic_invite_yes');alive=false;d.remove();setMagic(true);});
    d.querySelector('.mginv-no').addEventListener('click',function(){ym('magic_invite_no');hide();});
    document.addEventListener('keydown',function(e){if(e.key==='Escape'&&d.isConnected)hide();});}
  document.addEventListener('DOMContentLoaded',function(){
    var b=document.createElement('button');b.type='button';b.className='mgtog';b.setAttribute('data-noi18n','');b.setAttribute('aria-label',ON?(EN0?'Back to the ordinary site':'Обычный сайт'):(EN0?'Platform 9¾':'Платформа 9¾'));b.title=b.getAttribute('aria-label');
    b.innerHTML=WAND+'<span>'+(ON?(EN0?'Back to the ordinary site':'Обычный сайт'):(EN0?'Platform 9¾':'Платформа 9¾'))+'</span>';
    b.addEventListener('click',function(){var iv=document.querySelector('.mginv');if(iv)iv.remove();setMagic(!ON);});document.body.appendChild(b);
    if(!ON&&!COVER&&q!=='0'){var day=new Date().toISOString().slice(0,10);if(lsg('gr-owl-inv')!==day||/[?&]owl=1/.test(location.search))setTimeout(function(){invite(day);},1800);}
    if(ON){var m=document.querySelector('main');if(m&&!document.querySelector('.mgbar')){var bar=document.createElement('div');bar.className='mgbar';bar.setAttribute('data-noi18n','');bar.innerHTML='<div class="mgbar-in"><span>'+(EN0?'You are on Platform 9¾, the wizarding version of the site':'Вы на платформе 9¾, это волшебная версия сайта')+'</span><button type="button">'+WAND+(EN0?'Ordinary site':'Обычный сайт')+'</button></div>';bar.querySelector('button').addEventListener('click',function(){setMagic(false);});m.insertBefore(bar,m.firstChild);}}
  });
  function uncover(){document.documentElement.classList.remove('mg-cover');}
  function startCover(){
    if(ON){overlay(true,letter,true);uncover();return;}
    var ov=overlay(false,null,'fade');uncover();var gone=false;
    function out(){if(gone)return;gone=true;ov.style.opacity='0';setTimeout(function(){ov.remove();},450);}
    if(document.readyState==='complete')setTimeout(out,250);else{addEventListener('load',function(){setTimeout(out,150);});setTimeout(out,2500);}}
  if(COVER){if(document.body)startCover();else{var bmo=new MutationObserver(function(){if(document.body){bmo.disconnect();startCover();}});bmo.observe(document.documentElement,{childList:true});}}
})();
if(!ON)return;
var EN=window.GRI&&GRI.lang==='en';
document.documentElement.classList.add('magic');

/* ---------- тексты ---------- */
var RU=[
 /* 25.12: места крестража вместо стран, «Магл» вместо гражданина */
 ['Листайте страны вбок или найдите свою. Флаг появится на пропуске. Воскреснуть в России? Сомнительно, но окей.','Листайте места вбок или найдите своё. Картинка места появится на пропуске. Можно даже в чулане под лестницей.'],
 ['Выберите страну, где воскреснете, и её флаг встанет на пропуск. В России тоже можно. Сомнительно, но окей.','Выберите место, где спрячете крестраж, и оно встанет на пропуск. Выручай-комната, Нора или Азкабан, решать вам.'],
 ['Флаг на пропуске','Место на пропуске'],['страна на выбор','место на выбор'],['Гражданин без очереди','Магл'],
 ['Единый портал очередей','Министерство магических очередей'],
 ['Запись на расстрел','Записаться в Хогвартс'],
 ['Электронная запись в порядке живой очереди. Талон за одну минуту, бесплатно и без визита в МФЦ.','Запись совиной почтой в порядке живой очереди. Талон за одну минуту, бесплатно и без визита в Министерство.'],
 ['Услуги › Особые случаи › Новый год','Услуги › Магические случаи › Новый год'],
 ['Бабушка с авоськой','Бабушка на метле'],['Кот из МФЦ','Кот-анимаг из МФЦ'],['Сосед с перфоратором','Сосед с волшебным перфоратором'],
 ['Тётя из домового чата','Тётя с совиной почтой'],['Дедлайн Мороз','Дедлайн Мороз-волшебник'],['Сотрудник ПВЗ','Сотрудник совиного ПВЗ'],
 ['Хозяин собачки','Хозяин трёхголовой собачки'],['Женщина с кошками','Женщина с кошками-анимагами'],
 ['Битва городов','Кубок городов'],['в битву городов','в Кубок городов'],['Табло электронной очереди','Волшебное табло очереди'],['ТАБЛО ЭЛЕКТРОННОЙ ОЧЕРЕДИ','ВОЛШЕБНОЕ ТАБЛО ОЧЕРЕДИ'],
 ['Красная площадь','место на выбор'], ['Приглашается','Распределяется'],['Категории заявителей','Факультеты заявителей'],['Категория заявителя','Факультет заявителя'],
 ['Подготовка к 1 января','Подготовка к 1 января: курс выживания'],
 ['Получить пропуск на воскрешение','Создать крестраж'],['Воскресну без очереди','Спрячу крестраж без очереди'],
 ['Уважаемые заявители!','Уважаемые заявители и волшебники!'],
 ['Возьмите телефон, детка: возможно, это ваша очередь ·','Возьмите телефон, детка: возможно, это ваша очередь · Совы в зал ожидания не допускаются · Тот-Кого-Нельзя-Называть правит с 2000 года, имя на табло не выводится в целях вашего спокойствия · Портрет Того-Кого-Нельзя-Называть висит в каждом окне МФЦ, называть его по-прежнему нельзя · Окно № 2 открывается только в полнолуние ·'],

 /* 25.12 по слову автора: расстрел = Авада Кедавра, воскрешение = создать крестраж (сначала длинные фразы) */
 ['Расстрел или воскрешение','Азкабан или крестраж'],['Нет, всё равно хочу на расстрел','Нет, всё равно хочу в Азкабан'],
 ['Где пройдёт ваш расстрел?','Откуда вас заберут в Азкабан?'],['Чем вас расстреляют?','Чем вас заколдуют?'],
 ['торжественно расстрелян','торжественно отправлен в Азкабан'],['Расстреляно','Заколдовано'],
 ['Расстрел состоялся','Отправка в Азкабан состоялась'],['Расстрел проводится','Отправка в Азкабан проводится'],
 ['о расстреле','об Азкабане'],['На расстрел','В Азкабан'],['на расстрел','в Азкабан'],['Расстрел','Азкабан'],
 ['ТАЛОН НА РАССТРЕЛ','ТАЛОН В АЗКАБАН'],['★ РАССТРЕЛ','★ АЗКАБАН'],
 ['ПРОПУСК НА ВОСКРЕШЕНИЕ','ПРОПУСК НА КРЕСТРАЖ'],['НА ВОСКРЕШЕНИЕ','НА КРЕСТРАЖ'],['ВОСКРЕШЕНИЕ','КРЕСТРАЖ'],['МЕСТО ВОСКРЕШЕНИЯ','ГДЕ СПРЯТАН КРЕСТРАЖ'],
 ['Место воскрешения','Где спрятан крестраж'],['Страна воскрешения','Страна крестража'],['страны воскрешения','страны крестража'],
 ['Где воскреснете?','Где спрячете крестраж?'],['Воскреснете','Спрячете крестраж'],['воскреснете','спрячете крестраж'],
 ['Пропуск на воскрешение','Пропуск на крестраж'],['пропуск на воскрешение','пропуск на крестраж'],['Пропуска на воскрешение','Пропуска на крестраж'],['пропусков на воскрешение','пропусков на крестраж'],
 ['От воскрешения отказался','От крестража отказался'],['после воскрешения','после крестража'],
 ['Воскреснуть','Создать крестраж'],['воскреснуть','создать крестраж'],['Воскресну','Спрячу крестраж'],['воскресну','спрячу крестраж'],['Воскрешение','Крестраж'],['воскрешение','крестраж'],
];
var ENL=[
 ['Swipe the countries sideways or search for yours. The flag will appear on your pass. Rise in Russia? Doubtful, but okay.','Swipe the places sideways or search for yours. The place will appear on your pass. Even the cupboard under the stairs works.'],
 ['Pick the country where you’ll rise, and its flag goes on your pass. Russia works too. Doubtful, but okay.','Pick the place where you’ll hide your Horcrux, and it goes on your pass. Room of Requirement, the Burrow or Azkaban, your call.'],
 ['Flag is on your pass.','It’s on your pass.'],['pick a country','pick a place'],['Citizen Without a Queue','Muggle'],
 ['Unified Queue Portal','Ministry of Magical Queues'],['Book your execution','Enrol at Hogwarts'],
 ['Services › Special cases › New Year','Services › Magical cases › New Year'],['Online booking, first come, first served.','Booking by owl post, first come, first served.'],['without a trip to the Service Center','without a trip to the Ministry'],
 ['Where will you rise?','Where will you hide your Horcrux?'],['Pick the country where you’ll rise','Pick the country where you’ll hide your Horcrux'],['Rise in Russia? Doubtful, but okay.','A Horcrux in Russia? Doubtful, but okay.'],
 ['Granny with a string bag','Granny on a broomstick'],['Service Center cat','Animagus Service Center cat'],['Neighbor with a hammer drill','Neighbor with an enchanted hammer drill'],
 ['Auntie from the building chat','Auntie with the owl post'],['Deadline Frost','Deadline Frost the wizard'],['Parcel pickup clerk','Owl post pickup clerk'],
 ['Little doggy’s owner','Owner of a three-headed doggy'],['Cat lady','Lady with Animagus cats'],
 ['Battle of Cities','Cities Cup'],['Electronic queue board','Enchanted queue board'],['ELECTRONIC QUEUE BOARD','ENCHANTED QUEUE BOARD'],
 ['Red Square','venue of your choice'], ['Now serving','Now sorting'],['Applicant categories','Applicant houses'],['Applicant category','Applicant house'],
 ['Getting ready for January 1','Getting ready for January 1: a survival course'],['Get a resurrection pass','Make a Horcrux'],
 ['Dear applicants!','Dear applicants and wizards!'],
 ['Pick up the phone, baby: it might be your turn ·','Pick up the phone, baby: it might be your turn · Owls are not allowed in the waiting room · He-Who-Must-Not-Be-Named has ruled since 2000, his name is not shown on the board for your peace of mind · His portrait hangs in every Service Center window, naming him is still forbidden · Window No. 2 opens only at full moon ·'],
 ['Execution or resurrection','Azkaban or Horcrux'],['Resurrection or execution','Horcrux or Azkaban'],
 ['RESURRECTION PASS','HORCRUX PASS'],['RESURRECTION','HORCRUX'],['Resurrection country','Horcrux country'],['Resurrection site','Where the Horcrux is hidden'],
 ['😇 Rise ','😇 Horcrux '],['Resurrection','Horcrux'],['resurrection','Horcrux'],['I turned down resurrection.','I turned down the Horcrux.'],['EXECUTION','AZKABAN'],['Execution','Azkaban'],['execution','Azkaban'],
];
if(EN&&window.GRI&&GRI.add)GRI.add({"Хогвартс":"Hogwarts","Хогвартс-экспресс":"Hogwarts Express","Записали в Хогвартс. Сова прилетит 1 января.":"You’re enrolled at Hogwarts. The owl arrives on January 1.","Хогвартс, Азкабан или крестраж":"Hogwarts, Azkaban or Horcrux","Твари": "Beasts", "ВОЛШЕБНЫЕ ТВАРИ": "MAGICAL BEASTS", "Дракон чихнул": "The dragon sneezed", "Министерство назвало это несчастным случаем.": "The Ministry called it an accident.", "Обиженный гиппогриф": "An offended hippogriff", "Забыли поклониться. Очередь кончилась сама.": "You forgot to bow. The queue ended by itself.", "Поцелуй дементора": "A dementor’s kiss", "Радость изъята. Талон сохранён.": "Joy confiscated. Ticket kept.", "Трёхголовая собачка": "A three-headed doggy", "Вот такие дела, собачка. Три раза.": "That’s how it is, doggy. Three times.", "Нюхль": "A niffler", "Украл ваш талон и все монеты в радиусе квартала.": "Stole your ticket and every coin in the block.", "Гигантский паук из леса": "A giant spider from the forest", "Пришёл на запах оливье.": "Came for the smell of Olivier salad.", "Невидимый скелетный конь": "An invisible skeletal horse", "Видят только те, кто стоял в МФЦ.": "Only those who queued at the Service Center can see it.", "Заклинания": "Spells", "ЗАКЛИНАНИЕ": "SPELL", "Зелёная вспышка. Хлопушка по ГОСТу, просто волшебная.": "A green flash. A state-standard party popper, just magical.", "Выбивает из рук пульт, телефон и надежду.": "Knocks the remote, the phone and hope out of your hands.", "Вы забыли, что стояли в очереди. Начинайте сначала.": "You forgot you were in the queue. Start over.", "Тазик оливье взлетает. Произносить «ЛевиОса».": "The Olivier basin takes off. Say “LeviOsa”.", "Оглушает. Как квитанция за ЖКХ.": "Stuns you. Like a utility bill.", "Застываете ровно. Очередь довольна.": "You freeze in a neat line. The queue is pleased.", "Окно № 2 перепутало вас с котом.": "Window No. 2 mistook you for the cat.", "Свет в конце очереди всё-таки есть.": "There is light at the end of the queue after all.", "Волшебный мир": "Wizarding world", "ВОЛШЕБНЫЙ МИР": "WIZARDING WORLD", "Школа магии в замке": "A school of magic in a castle", "Лестницы двигаются. Очередь тоже, но медленнее.": "The stairs move. So does the queue, but slower.", "Платформа 9¾ под Казанским вокзалом": "Platform 9¾ under Kazansky station", "Разбегитесь в стену. Турникет примет.": "Run at the wall. The turnstile will take you.", "Запретный лес за МФЦ": "The Forbidden Forest behind the Service Center", "Запрещён. Как и всё остальное.": "Forbidden. Like everything else.", "Косой переулок у ПВЗ": "A crooked alley by the parcel point", "Палочки по предзаказу, выдача до 21:00.": "Wands on pre-order, pickup until 9 pm.", "Совятня": "The owlery", "Сова доставит талон. Если не уйдёт в очередь сама.": "An owl will deliver the ticket. Unless it joins the queue itself.", "Французская академия магии": "The French academy of magic", "Кареты летают, очередь по-французски элегантна.": "Carriages fly, the queue is elegantly French.", "Северный институт магии": "The northern institute of magic", "Приплывают на корабле. Холодно, но без очереди.": "They arrive by ship. Cold, but no queue.", "Магия": "Magic", "МАГИЯ": "MAGIC", "Сливочное пиво": "Butterbeer", "Пенка на усах до 8 января.": "Foam on your mustache until January 8.", "Шоколадная лягушка": "A chocolate frog", "Ускакала. Карточку оставила.": "It hopped away. Left the card.", "Драже со всеми вкусами": "Beans of every flavor", "Попалось со вкусом квитанции.": "Got one that tastes like a bill.", "Мантия-невидимка": "An invisibility cloak", "Окно № 2 вас не видит. Как обычно.": "Window No. 2 can’t see you. As usual.", "Полосатый шарф факультета": "A striped house scarf", "Тепло, красно-жёлто и по уставу.": "Warm, red and yellow, by the rules.", "Мантия и остроконечная шляпа": "A robe and a pointed hat", "Дресс-код Министерства магических очередей.": "Dress code of the Ministry of Magical Queues.", "АВАДА КЕДАВРА": "AVADA KEDAVRA", "ЭКСПЕЛЛИАРМУС": "EXPELLIARMUS", "ОБЛИВИЭЙТ": "OBLIVIATE", "ВИНГАРДИУМ ЛЕВИОСА": "WINGARDIUM LEVIOSA", "СТУПЕФАЙ": "STUPEFY", "ПЕТРИФИКУС ТОТАЛУС": "PETRIFICUS TOTALUS", "КОНФУНДУС": "CONFUNDUS", "ЛЮМОС": "LUMOS", "ТАЛОН УКРАДЕН": "TICKET STOLEN", "ВОСКРЕСНЕТ 7-ГО": "RISES ON THE 7TH", "ШКОЛА МАГИИ": "SCHOOL OF MAGIC", "ОЧЕРЕДЬ НА ОТПРАВКУ": "QUEUE FOR DISPATCH", "СЛИВОЧНОЕ": "BUTTERBEER", "ВКУС: ШПИНАТ?": "FLAVOR: SPINACH?", "ВАС ТУТ НЕТ": "YOU ARE NOT HERE", "МФЦ": "MFC", "ПВЗ": "PICKUP"});
var D=EN?ENL:RU;
var RX=D.map(function(p){return [new RegExp(p[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ /g,'[\\s\\u00a0\\u202f]+'),'g'),p[1],p[1].replace(/[\s\u00a0\u202f]+/g,' ')];});
function mtr(s){if(s==null)return s;s=String(s);var n=s.replace(/[\u00a0\u202f]/g,' ');for(var i=0;i<RX.length;i++){if(n.indexOf(RX[i][2])>-1)continue;RX[i][0].lastIndex=0;if(RX[i][0].test(s)){RX[i][0].lastIndex=0;s=s.replace(RX[i][0],RX[i][1]);n=s.replace(/[\u00a0\u202f]/g,' ');}}return noVip(s);}
/* 25.12 по слову автора: в волшебной версии слова VIP нет нигде, пропуска называются просто пропусками */
function noVip(s){if(s.indexOf('VIP')<0)return s;s=s.replace(/VIP-дизайны/g,'дизайны факультетов').replace(/VIP designs/g,'house designs');
  return s.replace(/VIP[\-\u2011\u00a0 ]?([^\s])/g,function(m,ch,off,str){var pre=str.slice(0,off);return (/^\s*$/.test(pre)||/[.!?«"“]\s*$/.test(pre))?ch.toUpperCase():ch;});}
/* 25.12 по слову автора: если на талоне выбран Хогвартс, на талоне и в «Поделиться» вместо Азкабана Хогвартс. Азкабан остаётся для Того-Кого-Нельзя-Называть */
var HD=EN?[['an execution','a Hogwarts'],['An execution','A Hogwarts'],['EXECUTION','HOGWARTS'],['Execution','Hogwarts'],['execution','Hogwarts']]:
 [['ТАЛОН НА РАССТРЕЛ','ТАЛОН В ХОГВАРТС'],['★ РАССТРЕЛ','★ ХОГВАРТС'],['Где пройдёт ваш расстрел?','Откуда вас заберут в Хогвартс?'],
  ['торжественно расстрелян','торжественно зачислен в Хогвартс'],['Расстрел состоялся','Зачисление в Хогвартс состоялось'],['Расстрел проводится','Зачисление в Хогвартс проводится'],
  ['о расстреле','о Хогвартсе'],['На расстрел','В Хогвартс'],['на расстрел','в Хогвартс'],['Расстрел','Хогвартс']];
var HX=HD.map(function(p){return [new RegExp(p[0].replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/ /g,'[\\s\\u00a0\\u202f]+'),'g'),p[1]];});
function hgOn(){try{return !!(window.GR_HG&&window.GR_HG());}catch(e){return false;}}
function mtrC(s){if(s==null)return s;if(hgOn()){s=String(s);for(var i=0;i<HX.length;i++){HX[i][0].lastIndex=0;s=s.replace(HX[i][0],HX[i][1]);}}return mtr(s);}
window.GR_MTR=mtrC;
/* 25.12 по слову автора: из волшебного режима «Поделиться» и ссылки друзьям ведут сразу на волшебную версию (?magic=1) */
(function(){var oU=window.GRU;function mu(u){u=oU?oU(u):u;try{var x=new URL(u,location.href);if(/gosrasstrel/.test(x.hostname)||x.hostname===location.hostname)x.searchParams.set('magic','1');return x.href;}catch(e){return u;}}window.GRU=mu;if(window.GRI)GRI.url=mu;})();
var NOI='[data-noi18n],.psy,.partner,.wpromo,.svpn,.amz27,.spn-top,.relo,.reloc-in,script,style,.sorthat,.azk';
var BX={'ОБЕД':'ОБЕДАЕТ','ТОЛЬКО СПРОСИТЬ':'ДУМАЕТ','НЕТ СЕТИ':'ЗАНЯТА КОТОМ','ПЕРИОД ОХЛАЖДЕНИЯ':'СПОРИТ С СОБОЙ','ТЕХ. ПЕРЕРЫВ':'ШТОПАЕТ ПОЛЯ','ЗАКРЫТО ДО 2016':'СПИТ ДО 2016','УШЛО В БЭКРУМС':'УШЛА В ЛЕС','ПРЯМАЯ ЛИНИЯ':'У ВИЗЕНГАМОТА','ПИНГВИН УШЁЛ':'ПИНГВИН НА МЕТЛЕ','Работает окон':'Работает шляп','Windows open':'Hats working','LUNCH':'AT LUNCH','NO SIGNAL':'BUSY WITH A CAT'};
function bfix(c){var p=c.parentNode;if(!p||!p.closest||!p.closest('.board'))return;var t=c.data,k=t.trim();if(BX[k])t=t.replace(k,BX[k]);t=t.replace(/ОКНО/g,'ШЛЯПА').replace(/WINDOW/g,'HAT');if(t!==c.data)c.data=t;}
function walk(n){
  if(n.nodeType===3){var p=n.parentNode;if(!p||(p.closest&&p.closest(NOI)))return;var t=mtr(n.data);if(t!==n.data)n.data=t;bfix(n);return;}
  if(n.nodeType!==1||(n.closest&&n.closest(NOI)))return;
  var w=document.createTreeWalker(n,4,null),c;while((c=w.nextNode())){var pp=c.parentNode;if(pp&&pp.closest&&pp.closest(NOI))continue;var tt=mtr(c.data);if(tt!==c.data)c.data=tt;bfix(c);}}
var mo=new MutationObserver(function(l){for(var i=0;i<l.length;i++){var m=l[i];if(m.type==='childList')for(var j=0;j<m.addedNodes.length;j++)walk(m.addedNodes[j]);else walk(m.target);}});
document.addEventListener('DOMContentLoaded',function(){walk(document.body);mo.observe(document.body,{childList:true,subtree:true,characterData:true});
  document.title=document.title.replace('Госрасстрел','Госрасстрел · волшебный режим');mountHat();mountAzk();mountNews();mountFaq();mountFine();{var ni=document.getElementById('nameInput');if(ni)ni.placeholder=EN?'Muggle':'Магл';}wandCursor();stars();});
try{var CP=CanvasRenderingContext2D.prototype;['fillText','strokeText','measureText'].forEach(function(f){var o=CP[f];CP[f]=function(t){var a=[].slice.call(arguments);
  a[0]=EN&&window.GRT?mtrC(GRT(t)):mtrC(t);return o.apply(this,a);};});}catch(e){}

/* ---------- стиль ---------- */
var css=
'html.magic .resopt-sw.three{grid-template-columns:repeat(3,minmax(0,1fr))}'+
'html.magic .resopt-sw.three .resopt-o{grid-template-columns:minmax(0,1fr);grid-template-rows:auto;row-gap:3px;justify-items:center;text-align:center;padding:10px 6px}'+
'html.magic .resopt-sw.three .resopt-o i{grid-row:auto;font-size:24px}html.magic .resopt-sw.three .resopt-o b{font-size:15px;overflow-wrap:normal;word-break:normal}html.magic .resopt-sw.three .resopt-o small{font-size:11.5px}'+
'html.magic .resopt-o.hg.on::after{background:#5b3fc4 url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 24 24%27%3E%3Cpath d=%27M6 12.5l4 4 8-9%27 fill=%27none%27 stroke=%27%23fff%27 stroke-width=%273%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27/%3E%3C/svg%3E") center/14px no-repeat}'+
'@media (max-width:640px){html.magic .resopt-sw.three{gap:6px;padding:4px}html.magic .resopt-sw.three .resopt-o{padding:22px 4px 9px}html.magic .resopt-sw.three .resopt-o::after{right:5px;top:5px;width:16px;height:16px}html.magic .resopt-sw.three .resopt-o.on::after{background-size:11px}}'+
'@media (max-width:370px){html.magic .resopt-sw.three .resopt-o b{font-size:13.5px}html.magic .resopt-sw.three .resopt-o small{font-size:11px}html.magic .resopt-sw.three .resopt-o i{font-size:22px}}'+
'html.magic .resopt-o.hg.on{background:linear-gradient(135deg,#f1ecff,#ddd2ff);border-color:#6a4fd0;box-shadow:0 4px 14px rgba(90,63,196,.25)}html.magic .resopt-o.hg.on b{color:#3a2a7a}'+
'html.magic{--bg:#0f1232;--card:#fbfaff;--line:#dcd6f2;--navy:#2a1b5a;--navy2:#3a2a7a;--blue:#5b3fc4;--muted:#605a80;--gold:#d9b75a}'+
'html.magic body{background:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%27260%27 height=%27260%27%3E%3Cg fill=%27%23fff%27%3E%3Ccircle cx=%2712%27 cy=%2720%27 r=%271%27 opacity=%27.7%27/%3E%3Ccircle cx=%2790%27 cy=%2760%27 r=%27.7%27 opacity=%27.5%27/%3E%3Ccircle cx=%27170%27 cy=%2730%27 r=%271.2%27 opacity=%27.8%27/%3E%3Ccircle cx=%27230%27 cy=%27110%27 r=%27.8%27 opacity=%27.6%27/%3E%3Ccircle cx=%2740%27 cy=%27150%27 r=%27.9%27 opacity=%27.6%27/%3E%3Ccircle cx=%27130%27 cy=%27190%27 r=%271%27 opacity=%27.7%27/%3E%3Ccircle cx=%27210%27 cy=%27230%27 r=%27.7%27 opacity=%27.5%27/%3E%3Ccircle cx=%2775%27 cy=%27240%27 r=%27.6%27 opacity=%27.4%27/%3E%3Ccircle cx=%27250%27 cy=%27180%27 r=%271.1%27 opacity=%27.8%27/%3E%3C/g%3E%3C/svg%3E"),radial-gradient(90% 60% at 80% 0,#3b2a86 0,transparent 60%),radial-gradient(70% 50% at 0 40%,#1f3a6e55 0,transparent 60%),linear-gradient(180deg,#151140,#0b0c26 60%,#0d1030);background-attachment:fixed;color:#ece8fb}'+
'html.magic .strip{background:#07081c;color:#cfc6f5}'+
'html.magic .top{background:rgba(20,15,52,.9);border-bottom:1px solid #d9b75a77}'+
'html.magic .brand,html.magic .brand b{color:#f6e7b0!important}html.magic .brand small{color:#c3b9ee!important}html.magic .links a{color:#ebe5ff}html.magic .links a:hover{color:#ffe08a}'+
'html.magic .top .btn.ghost{color:#f6e7b0;box-shadow:inset 0 0 0 1.5px #d9b75a99;background:transparent}html.magic .lang-sw{filter:invert(.92) hue-rotate(180deg)}'+
'html.magic h1,html.magic h2,html.magic h3{font-family:GRMagic,Georgia,serif;font-weight:600;letter-spacing:0}'+
'html.magic h1{color:#f6e7b0;text-shadow:0 0 28px #b388ff55}html.magic h2,html.magic h3{color:#f3e6b8}'+
'html.magic .crumbs,html.magic .muted{color:#bdb4e0}html.magic .lead{color:#dcd6f7}'+
'html.magic .hero{position:relative}html.magic .section-head p,html.magic .section-head .muted,html.magic .section-head small,html.magic .fine,html.magic .fine p{color:#c3bbe6}html.magic .fine b{color:#efe9ff}'+
'html.magic .pill,html.magic .stats,html.magic .card,html.magic .heroes button,html.magic .cat,html.magic details,html.magic .live,html.magic .pday,html.magic .promo-card,html.magic .pnav,html.magic .ptab,html.magic .cnp-card,html.magic .resopt-b,html.magic .psearch,html.magic .popt,html.magic .pmore,html.magic .psheet-card,html.magic .battle-list li,html.magic .battle-me,html.magic .refbox,html.magic .seg button,html.magic .soc,html.magic .preview-col,html.magic .booking-grid>*,html.magic .jan,html.magic .result,html.magic .news article,html.magic .news li,html.magic .two>*>*{color:#1d1838}'+
'html.magic .pill .muted,html.magic .stats .muted,html.magic .card .muted,html.magic .heroes button .muted,html.magic .cat .muted,html.magic details .muted,html.magic .live .muted,html.magic .pday .muted,html.magic .promo-card .muted,html.magic .pnav .muted,html.magic .ptab .muted,html.magic .cnp-card .muted,html.magic .resopt-b .muted,html.magic .psearch .muted,html.magic .popt .muted,html.magic .pmore .muted,html.magic .psheet-card .muted,html.magic .battle-list li .muted,html.magic .battle-me .muted,html.magic .refbox .muted,html.magic .seg button .muted,html.magic .soc .muted .muted,html.magic .preview-col .muted,html.magic .booking-grid>* .muted,html.magic .jan .muted,html.magic .result .muted,html.magic .news article .muted,html.magic .news li .muted,html.magic .two>*>* .muted{color:#605a80}'+
'html.magic .pill h2,html.magic .stats h2,html.magic .card h2,html.magic .heroes button h2,html.magic .cat h2,html.magic details h2,html.magic .live h2,html.magic .pday h2,html.magic .promo-card h2,html.magic .pnav h2,html.magic .ptab h2,html.magic .cnp-card h2,html.magic .resopt-b h2,html.magic .psearch h2,html.magic .popt h2,html.magic .pmore h2,html.magic .psheet-card h2,html.magic .battle-list li h2,html.magic .battle-me h2,html.magic .refbox h2,html.magic .seg button h2,html.magic .soc h2 h2,html.magic .preview-col h2,html.magic .booking-grid>* h2,html.magic .jan h2,html.magic .result h2,html.magic .news article h2,html.magic .news li h2,html.magic .two>*>* h2,html.magic .pill h3,html.magic .stats h3,html.magic .card h3,html.magic .heroes button h3,html.magic .cat h3,html.magic details h3,html.magic .live h3,html.magic .pday h3,html.magic .promo-card h3,html.magic .pnav h3,html.magic .ptab h3,html.magic .cnp-card h3,html.magic .resopt-b h3,html.magic .psearch h3,html.magic .popt h3,html.magic .pmore h3,html.magic .psheet-card h3,html.magic .battle-list li h3,html.magic .battle-me h3,html.magic .refbox h3,html.magic .seg button h3,html.magic .soc h3 h3,html.magic .preview-col h3,html.magic .booking-grid>* h3,html.magic .jan h3,html.magic .result h3,html.magic .news article h3,html.magic .news li h3,html.magic .two>*>* h3{color:#2a1b5a}'+
'html.magic .pill a,html.magic .stats a,html.magic .card a,html.magic .heroes button a,html.magic .cat a,html.magic details a,html.magic .live a,html.magic .pday a,html.magic .promo-card a,html.magic .pnav a,html.magic .ptab a,html.magic .cnp-card a,html.magic .resopt-b a,html.magic .psearch a,html.magic .popt a,html.magic .pmore a,html.magic .psheet-card a,html.magic .battle-list li a,html.magic .battle-me a,html.magic .refbox a,html.magic .seg button a,html.magic .soc a a,html.magic .preview-col a,html.magic .booking-grid>* a,html.magic .jan a,html.magic .result a,html.magic .news article a,html.magic .news li a,html.magic .two>*>* a{color:#5b3fc4}'+
'html.magic .partner,html.magic .wpromo,html.magic .svpn,html.magic .amz27,html.magic .spn-top,html.magic .relo,html.magic .reloc{color:#17212f}'+
'html.magic .partner h2,html.magic .wpromo h2,html.magic .svpn h2,html.magic .amz27 h2,html.magic .spn-top h2,html.magic .relo h2,html.magic .reloc h2,html.magic .partner h3,html.magic .wpromo h3,html.magic .svpn h3,html.magic .amz27 h3,html.magic .spn-top h3,html.magic .relo h3,html.magic .reloc h3{color:#12284a;font-family:GRDisplay,GRInter,Arial,sans-serif;font-weight:900}'+
'html.magic .partner,html.magic .wpromo,html.magic .svpn,html.magic .amz27,html.magic .spn-top,html.magic .spn-chip,html.magic .spn-ticket,html.magic .spn-l,html.magic .relo,html.magic .reloc{--navy:#12284a;--navy2:#1b3a6a;--muted:#5d6878;--line:#e2e6ec;--blue:#2457a6;--ink:#17212f;--card:#fff;--gold:#c79a3a}'+
'html.magic .mem-entry h2{color:#f3ede2;font-family:GRMemorial,Georgia,serif;font-weight:500;text-shadow:none}'+
'html.magic .ptab.on,html.magic .ptab.on *{color:#fff}'+
'html.magic .card,html.magic .pday,html.magic .popt,html.magic .heroes button{box-shadow:0 0 0 1px #d9b75a55,0 10px 30px #05061a55}'+
'html.magic .board{background:linear-gradient(180deg,#1d1650,#0c0a26);box-shadow:0 0 0 1.5px #d9b75a88 inset,0 20px 50px #05061a88}'+
'html.magic .btn.primary{background:linear-gradient(180deg,#6b3fd6,#3f2096);box-shadow:0 0 0 1.5px #d9b75a inset,0 6px 22px #6b3fd655;color:#fff}html.magic .btn.primary:hover{background:linear-gradient(180deg,#7a50e6,#4a28a8)}'+
'html.magic .btn.secondary{background:#ece6ff;color:#2a1b5a}'+
'@font-face{font-family:GRMagic;src:url(fonts/playfair-display-cyrillic-600.woff2) format("woff2");font-weight:600;unicode-range:U+0400-045F,U+2116}'+
'@font-face{font-family:GRMagic;src:url(fonts/playfair-display-latin-600.woff2) format("woff2");font-weight:600;unicode-range:U+0000-00FF,U+2000-206F}'+
'.sorthat,.azk{width:min(1180px,calc(100% - 32px));margin:18px auto!important;padding:0!important}'+
'html.magic body.res-on .heroes button::after,html.magic body.res-on .cat::after{display:none}'+
'.sorthat-in{display:grid;grid-template-columns:minmax(260px,340px) minmax(0,1fr);gap:22px;align-items:center;background:radial-gradient(120% 140% at 0 0,#3a2a6a,#140f2e 70%);color:#f3e7c4;border-radius:22px;padding:22px 24px;box-shadow:0 0 0 2px #c9a24a inset,0 18px 40px #140f2e44;position:relative;overflow:hidden}'+
'.sorthat #hatCv{width:100%;height:auto;aspect-ratio:5/4;display:block;border-radius:16px;box-shadow:0 0 0 1px #d9b75a55}'+
'.sorthat h2{color:#f3d98a!important;font-size:30px;margin:0 0 6px}'+
'.sorthat p{margin:0 0 12px;color:#e6dcc0;max-width:620px}'+
'.sorthat .btn{background:linear-gradient(180deg,#c9a24a,#9a7414);color:#1d1640;font-weight:800}'+
'.sorthat-res{display:none;margin-top:14px;padding:14px 16px;border-radius:14px;background:#ffffff12;box-shadow:0 0 0 1px #c9a24a66 inset;align-items:center;gap:14px}'+
'.sorthat-res.on{display:flex}.sorthat-res canvas{width:64px;height:64px;flex:none;border-radius:10px}'+
'.sorthat-res b{display:block;font:600 22px GRMagic,Georgia,serif;color:#f3d98a}'+
 '.sorthat-in>*,.azk-in>*,.sorthat-res>div{min-width:0}.sorthat h2,.sorthat p,.sorthat-res b,.sorthat-res span,.azk h2,.azk p{overflow-wrap:anywhere;hyphens:auto}'+

'.azk-in{display:grid;grid-template-columns:150px minmax(0,1fr);gap:22px;align-items:center;background:radial-gradient(120% 140% at 100% 0,#26324e,#0b0f1c 70%);color:#e3e9f5;border-radius:22px;padding:22px 24px;box-shadow:0 0 0 2px #7f93b8 inset,0 18px 40px #0b0f1c55}'+
'.azk canvas{width:150px;height:150px;display:block;border-radius:14px}'+
'.azk h2{color:#dfe8ff!important;font-size:30px;margin:0 0 6px}.azk p{margin:0 0 12px;color:#c8d2e6;max-width:640px}'+
'.azk-bar{height:14px;border-radius:99px;background:#ffffff1a;overflow:hidden;box-shadow:0 0 0 1px #7f93b866 inset;margin:4px 0 8px}.azk-bar i{display:block;height:100%;width:0;background:linear-gradient(90deg,#7f93b8,#dfe8ff);border-radius:99px;transition:width .8s}'+
'.azk-n{display:flex;flex-wrap:wrap;gap:4px 14px;justify-content:space-between;font-size:14px;color:#c8d2e6;margin-bottom:12px}.azk-n b{color:#fff;font-size:16px}'+
'.azk .btn{background:linear-gradient(180deg,#dfe8ff,#9fb0d0);color:#0b0f1c;font-weight:800}.azk .btn:disabled{opacity:.75;cursor:default}'+
'.azk small{display:block;margin-top:8px;color:#9fb0d0}.azk-flash .azk-in{animation:azkf 1.4s ease 2}@keyframes azkf{50%{box-shadow:0 0 0 3px #dfe8ff inset,0 0 40px #9fb0d0}}'+
'@media (max-width:640px){.azk-in{grid-template-columns:minmax(0,1fr);text-align:center;padding:18px}.azk canvas{margin:0 auto;width:120px;height:120px}.azk h2{font-size:clamp(19px,6.2vw,24px)}.azk-n{justify-content:center}}'+

'@media (max-width:640px){.sorthat-in{grid-template-columns:minmax(0,1fr);text-align:center;padding:18px}.sorthat #hatCv{margin:0 auto;max-width:340px}.sorthat h2{font-size:clamp(19px,6.2vw,24px)}.sorthat-res{text-align:center;padding:14px 12px}.sorthat-res.on{flex-direction:column;gap:8px}.sorthat-res b{font-size:clamp(18px,6vw,22px);overflow-wrap:normal;hyphens:manual}}'+
'@media (pointer:fine){html.magic,html.magic *{cursor:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2732%27 height=%2732%27 viewBox=%270 0 32 32%27%3E%3Cpath d=%27M4 28 L22 10%27 stroke=%27%235a3418%27 stroke-width=%273.4%27 stroke-linecap=%27round%27/%3E%3Cpath d=%27M4 28 L10 22%27 stroke=%27%23c9a24a%27 stroke-width=%273.8%27 stroke-linecap=%27round%27/%3E%3Ccircle cx=%2724%27 cy=%278%27 r=%273%27 fill=%27%23fff3b0%27/%3E%3Cpath d=%27M24 1v4M24 11v4M17 8h4M27 8h4%27 stroke=%27%23ffe27a%27 stroke-width=%271.4%27/%3E%3C/svg%3E") 24 8,auto!important}}'+
'.wandfx{position:fixed;inset:0;pointer-events:none;z-index:2147480000}'+
 '.wandel{position:fixed;left:0;top:0;width:64px;height:64px;pointer-events:none;z-index:2147480001;opacity:0;will-change:transform,opacity;transition:opacity .12s;filter:drop-shadow(0 0 6px #ffd34daa)}.wandel.on{opacity:1}.wandel svg{display:block}'+
'.mstars{position:absolute;inset:0;pointer-events:none;overflow:hidden;z-index:0}.mstars i{position:absolute;width:3px;height:3px;border-radius:50%;background:#c9a24a;opacity:.0;animation:mtw 4s ease-in-out infinite}'+
'@keyframes mtw{0%,100%{opacity:0}50%{opacity:.8}}@media (prefers-reduced-motion:reduce){.mstars i{animation:none}}';
css+='html.magic .vp9 i{background:radial-gradient(circle at 70% 30%,#fff3c4 0 8%,transparent 9%),linear-gradient(#24164f 0 55%,#f6ecd2 55%);box-shadow:inset 0 0 0 2px #e0b04a}'+'html.magic .vp5 i{background:repeating-linear-gradient(135deg,#a51d27 0 6px,#f2c35a 6px 10px)}html.magic .vp6 i{background:repeating-linear-gradient(135deg,#1d3a8a 0 6px,#d9a066 6px 10px)}'+'html.magic .vp7 i{background:repeating-linear-gradient(135deg,#14100a 0 6px,#f6b928 6px 10px)}html.magic .vp8 i{background:repeating-linear-gradient(135deg,#145a3a 0 6px,#cfd6dc 6px 10px);border:0}'+'html.magic .vpc .vpc-b.mgp img{height:32px;width:44px}html.magic .vpc .vpc-b.mgp span{white-space:normal;line-height:1.15;text-align:center;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;min-height:2.3em}'+'html.magic #hatCv{cursor:pointer}html.magic .vippick-row .vp{font-size:12px;overflow-wrap:anywhere;text-align:center;line-height:1.15;min-width:0}html.magic .vippick-row .vpn{display:block;max-width:100%;hyphens:manual;-webkit-hyphens:manual}@media(max-width:420px){html.magic .vippick-row .vp{font-size:10.5px;padding:8px 2px}}';
var st=document.createElement('style');st.id='magicCss';st.textContent=css;document.head.appendChild(st);

/* ---------- распределяющая шляпа ---------- */
var HOUSES=[
 {id:'fa_och',ru:'Очередиффиндор',en:'Queuendor',lr:'Храбрые. Стоят в очереди с 1987 года и не уходят.',le:'Brave. Queuing since 1987 and not leaving.'},
 {id:'fa_zhd',ru:'Ждуффендуй',en:'Waitlepuff',lr:'Терпеливые. Окно № 2 их любимое.',le:'Patient. Window No. 2 is their favorite.'},
 {id:'fa_kvit',ru:'Квитанцевран',en:'Billenclaw',lr:'Умные. Читают квитанции до последней строчки.',le:'Clever. Read every bill to the last line.'},
 {id:'fa_stav',ru:'Ставкерин',en:'Ratherin',lr:'Хитрые. Следят за ключевой ставкой и всегда знают, где выход.',le:'Cunning. Watch the key rate and always know the exit.'}];

/* 24.12: подписей больше; у каждого факультета несколько, каждый раз новая */
var HL={fa_och:[['Храбрые. Стоят в очереди с 1987 года и не уходят.','Brave. Queuing since 1987 and not leaving.'],['Отважные. Первыми спрашивают «кто крайний?».','Bold. First to ask who is last in line.'],['Смелые. Заходят в окно № 2 без талона.','Daring. Walk up to Window No. 2 without a ticket.'],['Герои. Стояли в очереди за справкой и выстояли.','Heroes. Queued for a certificate and survived.'],['Не боятся ни дементоров, ни квитанций.','Fear neither dementors nor bills.'],['Ходят в МФЦ без записи. Легенды.','Visit the service center without booking. Legends.']],
 fa_zhd:[['Терпеливые. Окно № 2 их любимое.','Patient. Window No. 2 is their favorite.'],['Добрые. Пропускают вперёд даже кота.','Kind. Let even the cat go first.'],['Верные. Занимают очередь за всех друзей.','Loyal. Save a place for all their friends.'],['Спокойные. Ждут ответа от ЖЭКа с 2019 года.','Calm. Waiting for the housing office since 2019.'],['Трудолюбивые. Заполнили анкету в трёх экземплярах.','Hard-working. Filled in the form in triplicate.'],['Принесли в очередь пирожки и делятся.','Brought pies to the queue and share them.']],
 fa_kvit:[['Умные. Читают квитанции до последней строчки.','Clever. Read every bill to the last line.'],['Мудрые. Знают, в какое окно на самом деле идти.','Wise. Know which window to really go to.'],['Начитанные. Выучили устав МФЦ наизусть.','Well-read. Know the service center rules by heart.'],['Сообразительные. Нашли ошибку в своём талоне.','Sharp. Found a mistake on their own ticket.'],['Считают очередь быстрее табло.','Count the queue faster than the board.'],['Пришли со своей ручкой. Гении.','Brought their own pen. Geniuses.']],
 fa_stav:[['Хитрые. Следят за ключевой ставкой и всегда знают, где выход.','Cunning. Watch the key rate and always know the exit.'],['Амбициозные. Хотят стоять в очереди первыми.','Ambitious. Want to be first in the queue.'],['Находчивые. Договорились с котом из МФЦ.','Resourceful. Made a deal with the service center cat.'],['Расчётливые. Заняли очередь сразу в трёх окнах.','Calculating. Queuing at three windows at once.'],['Знают, кому дать шоколадную лягушку.','Know whom to give a chocolate frog.'],['Уже купили талон на перепродаже.','Already bought a resold ticket.']]};
var THINK=[['Хм… сложно.\nОчень сложно…','Hmm… difficult.\nVery difficult…'],['Вижу храбрость…\nи долги за ЖКХ.','I see courage…\nand utility debts.'],['Так-так…\nпаспорт не нужен.','Well, well…\nno passport needed.'],['Голова непростая.\nДумаю…','Not a simple head.\nThinking…'],['О, я тебя помню!\nТы уже сидел тут.','Oh, I remember you!\nYou sat here before.'],['Мозги есть…\nтерпения мало.','Brains, yes…\npatience, not much.'],['Только не шевелись.\nЯ считаю очередь.','Hold still.\nI am counting the queue.'],['Чую запах\nсливочного пива.','I smell\nbutterbeer.'],['Подожди…\nсвязь с совой пропала.','Wait…\nlost contact with the owl.'],['Хитрость есть…\nи немного оливье.','Some cunning…\nand a bit of olivier.'],['Так, анкета\nв трёх экземплярах…','So, the form\nin triplicate…'],['Ещё раз? Ладно,\nпередумаю.','Again? Fine,\nI will change my mind.']];
function drawHat(cv){var g=cv.getContext('2d'),W=cv.width;g.clearRect(0,0,W,W);g.save();g.scale(W/100,W/100);
  g.fillStyle='#ffffff10';g.beginPath();g.arc(50,56,40,0,7);g.fill();
  g.fillStyle='#5a3d22';g.beginPath();g.ellipse(50,80,40,9,0,0,7);g.fill();
  g.beginPath();g.moveTo(26,78);g.lineTo(74,78);g.quadraticCurveTo(66,52,62,40);g.quadraticCurveTo(70,24,84,18);g.quadraticCurveTo(64,16,54,30);g.quadraticCurveTo(40,48,26,78);g.fillStyle='#6b4a2a';g.fill();
  g.strokeStyle='#3a2414';g.lineWidth=1.4;g.beginPath();g.moveTo(38,62);g.quadraticCurveTo(46,58,54,62);g.stroke();g.beginPath();g.moveTo(41,70);g.quadraticCurveTo(48,74,56,69);g.stroke();
  g.fillStyle='#c9a24a';g.fillRect(28,73,44,4);g.restore();}
var HCOL={fa_och:['#b3262f','#e0a03a'],fa_zhd:['#d9a91e','#2b2b2b'],fa_kvit:['#2a4fa8','#b9c3d6'],fa_stav:['#1f7a4a','#c4cbd2']};
/* сцена: фигурка заходит, садится на табурет, шляпа опускается, думает и объявляет факультет (своя псевдо-3D отрисовка) */
function scene(cv,S){var g=cv.getContext('2d'),W=cv.width,H=cv.height,k=W/300;g.setTransform(k,0,0,k,0,0);g.clearRect(0,0,300,240);
  var t=S.t||0,col=S.house?HCOL[S.house]:null;
  var bgG=g.createRadialGradient(150,70,10,150,110,190);bgG.addColorStop(0,'#3a2c78');bgG.addColorStop(1,'#120d30');g.fillStyle=bgG;g.fillRect(0,0,300,240);
  for(var i=0;i<5;i++){var cx=30+i*60;g.fillStyle='#ffe08a';g.globalAlpha=.55+.25*Math.sin(t*3+i);g.beginPath();g.ellipse(cx,26+((i*13)%17),2.4,4.2,0,0,7);g.fill();g.globalAlpha=.12;g.beginPath();g.arc(cx,26+((i*13)%17),12,0,7);g.fill();g.globalAlpha=1;g.fillStyle='#e9dcc0';g.fillRect(cx-1.6,30+((i*13)%17),3.2,9);}
  var fl=g.createLinearGradient(0,170,0,240);fl.addColorStop(0,'#2a1f55');fl.addColorStop(1,'#0d0a24');g.fillStyle=fl;g.fillRect(0,172,300,68);
  g.strokeStyle='#ffffff10';for(var j=0;j<8;j++){g.beginPath();g.moveTo(150+(j-4)*14,172);g.lineTo(150+(j-4)*70,240);g.stroke();}
  if(col){var gl=g.createRadialGradient(150,120,5,150,120,150);gl.addColorStop(0,col[0]+'88');gl.addColorStop(1,col[0]+'00');g.fillStyle=gl;g.fillRect(0,0,300,240);}
  /* табурет */
  g.fillStyle='#00000055';g.beginPath();g.ellipse(150,200,52,10,0,0,7);g.fill();
  [[128,196],[172,196],[150,204]].forEach(function(l){var lg=g.createLinearGradient(l[0]-4,0,l[0]+4,0);lg.addColorStop(0,'#5a3a1e');lg.addColorStop(.5,'#9a6a3a');lg.addColorStop(1,'#4a2e16');g.fillStyle=lg;g.beginPath();g.moveTo(l[0]-3.5,170);g.lineTo(l[0]+3.5,170);g.lineTo(l[0]+2.8,l[1]);g.lineTo(l[0]-2.8,l[1]);g.closePath();g.fill();});
  g.fillStyle='#6b4423';g.beginPath();g.ellipse(150,172,30,6,0,0,7);g.fill();var tg=g.createLinearGradient(120,0,180,0);tg.addColorStop(0,'#8a5a2e');tg.addColorStop(.5,'#c08a50');tg.addColorStop(1,'#7a4a22');g.fillStyle=tg;g.beginPath();g.ellipse(150,168,30,6,0,0,7);g.fill();
  /* фигурка */
  var walk=Math.min(1,t/0.9),sit=Math.max(0,Math.min(1,(t-0.9)/0.4)),px=40+110*walk,sw=walk<1?Math.sin(t*16):0,py=2*sit;
  var bx=px,by=150+py;
  function cyl(x1,y1,x2,y2,w,c1,c2){var gr=g.createLinearGradient(x1-w,0,x1+w,0);gr.addColorStop(0,c2);gr.addColorStop(.45,c1);gr.addColorStop(1,c2);g.strokeStyle=gr;g.lineWidth=w*2;g.lineCap='round';g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();}
  g.fillStyle='#00000044';g.beginPath();g.ellipse(bx,sit?200:192,22,5,0,0,7);g.fill();
  if(sit<1){cyl(bx-6,by+8,bx-6+sw*8,by+40-sit*10,4.5,'#3d4a6a','#1c2438');cyl(bx+6,by+8,bx+6-sw*8,by+40-sit*10,4.5,'#3d4a6a','#1c2438');}
  else{}function seatLegs(){[-1,1].forEach(function(d){cyl(bx+d*12,by+20,bx+d*13,by+46,4.8,'#3d4a6a','#1c2438');var kg=g.createRadialGradient(bx+d*12-1.5,by+17,1,bx+d*12,by+19,7);kg.addColorStop(0,'#55628a');kg.addColorStop(1,'#1c2438');g.fillStyle=kg;g.beginPath();g.ellipse(bx+d*12,by+19,7,6,0,0,7);g.fill();g.fillStyle='#1a1410';g.beginPath();g.ellipse(bx+d*14,by+49,6,3,0,0,7);g.fill();});}
  var rg=g.createLinearGradient(bx-20,0,bx+20,0);rg.addColorStop(0,'#141026');rg.addColorStop(.5,col?col[0]:'#3a2f66');rg.addColorStop(1,'#141026');
  g.fillStyle=rg;g.beginPath();g.moveTo(bx-12,by-26);g.quadraticCurveTo(bx,by-32,bx+12,by-26);g.lineTo(bx+19,by+14);g.quadraticCurveTo(bx,by+19,bx-19,by+14);g.closePath();g.fill();
  if(col){g.fillStyle=col[1];g.fillRect(bx-3,by-24,6,8);}if(sit>=1)seatLegs();
  cyl(bx-13,by-20,bx-17+(sit?4:sw*-5),by+4,3.6,'#3a2f66','#141026');cyl(bx+13,by-20,bx+17+(sit?-4:sw*5),by+4,3.6,'#3a2f66','#141026');
  var hg=g.createRadialGradient(bx-4,by-46,2,bx,by-40,15);hg.addColorStop(0,'#ffe2c4');hg.addColorStop(1,'#c98e62');g.fillStyle=hg;g.beginPath();g.arc(bx,by-40,13,0,7);g.fill();
  g.fillStyle='#3a2a1a';g.beginPath();g.arc(bx,by-45,13,Math.PI*1.05,Math.PI*1.95);g.fill();
  g.fillStyle='#1a1410';g.beginPath();g.arc(bx-4.5,by-40,1.6,0,7);g.arc(bx+4.5,by-40,1.6,0,7);g.fill();
  g.strokeStyle='#7a3a2a';g.lineWidth=1.3;g.beginPath();if(S.house)g.arc(bx,by-35,4,0.15*Math.PI,0.85*Math.PI);else{g.moveTo(bx-3,by-33);g.lineTo(bx+3,by-33);}g.stroke();
  /* шляпа */
  var drop=Math.max(0,Math.min(1,(t-1.3)/0.6)),hx=150,hy=(by-50)*drop+(-60)*(1-drop),wob=t>1.9&&!S.house?Math.sin(t*9)*.12:0;
  if(t>1.3||S.house){g.save();g.translate(hx,hy);g.rotate(wob);
    g.fillStyle='#00000033';g.beginPath();g.ellipse(0,4,30,6,0,0,7);g.fill();
    var cg=g.createLinearGradient(-18,0,18,0);cg.addColorStop(0,'#3a2614');cg.addColorStop(.45,'#7a5532');cg.addColorStop(1,'#2e1e10');
    g.fillStyle='#4a3018';g.beginPath();g.ellipse(0,0,30,7,0,0,7);g.fill();
    g.fillStyle=cg;g.beginPath();g.moveTo(-17,-1);g.quadraticCurveTo(-8,-26,-4,-40);g.quadraticCurveTo(4,-56,22,-60);g.quadraticCurveTo(8,-50,10,-36);g.quadraticCurveTo(14,-18,17,-1);g.closePath();g.fill();
    g.strokeStyle='#22140a';g.lineWidth=1.6;var m=S.talk?3+Math.abs(Math.sin(t*14))*4:1.5;
    g.beginPath();g.moveTo(-9,-22);g.quadraticCurveTo(-2,-25,5,-22);g.stroke();
    g.beginPath();g.moveTo(-8,-12);g.quadraticCurveTo(0,-12+m,8,-12);g.quadraticCurveTo(0,-12-m*.3,-8,-12);g.fillStyle='#1a0e06';g.fill();g.stroke();
    g.restore();}
  /* облачко */
  if(S.say){g.save();g.font='700 13px GRInter,Inter,Arial,sans-serif';var lines=S.say.split('\n'),w=0;lines.forEach(function(l){w=Math.max(w,g.measureText(l).width);});w=Math.min(w+20,270);var h=lines.length*16+14,x=Math.max(8,Math.min(300-w-8,hx+20-w/2)),y=Math.max(6,hy-70-h);
    g.fillStyle='#fffaf0';g.beginPath();g.roundRect(x,y,w,h,10);g.fill();g.beginPath();g.moveTo(hx+4,y+h);g.lineTo(hx+14,y+h);g.lineTo(hx+6,y+h+10);g.closePath();g.fill();
    g.fillStyle=S.house?HCOL[S.house][0]:'#2a1b5a';g.textAlign='center';g.textBaseline='middle';lines.forEach(function(l,i){g.fillText(l,x+w/2,y+15+i*16,w-12);});g.restore();}
  if(S.burst){for(var q=0;q<26;q++){var an=q/26*Math.PI*2,rr=30+S.burst*80;g.globalAlpha=Math.max(0,1-S.burst);g.fillStyle=q%2?col[1]:'#ffe08a';g.beginPath();g.arc(hx+Math.cos(an)*rr,hy-10+Math.sin(an)*rr*.7,3,0,7);g.fill();}g.globalAlpha=1;}
}
/* 25.12 по слову автора: «Вопросы и ответы» под магию (RU и EN), данные о приватности те же, что на обычном сайте */
function mountFaq(){var c=document.getElementById('faq');if(!c||c.dataset.mg)return;var box=c.querySelector('.faq');if(!box)return;c.dataset.mg='1';
  var h=c.querySelector('h2');if(h){h.setAttribute('data-noi18n','');h.textContent=EN?'Questions for the Ministry':'Вопросы в Министерство';}
  var F=[['Кто может записаться?','Волшебники, маглы, сквибы, домовики и все, кто дочитал письмо из школы магии до конца. Ограничений по крови, факультету и году выпуска нет.',
     'Who can sign up?','Wizards, Muggles, Squibs, house-elves and anyone who read their letter from the school of magic to the end. No restrictions by blood, house or year.'],
   ['Какие документы нужны?','Фото 3×4 на светлом фоне и палочка. Если палочки нет, подойдёт честное слово, что вы только спросить. Совы сдаются в гардероб.',
     'What documents do I need?','A 3×4 photo on a light background and a wand. No wand? Your word that you only have a quick question will do. Owls go to the cloakroom.'],
   ['Можно ли записаться без мобильного интернета?','Можно: Платформа 9¾ временно в белом списке. Если её закроют, придётся снова разбегаться в стену. Мы бы на вашем месте поторопились.',
     'Can I sign up without mobile internet?','Yes: Platform 9¾ is temporarily whitelisted. If they close it, you will have to run at the wall again. We would hurry if we were you.'],
   ['Сколько ждать?','Перед вами около 146 миллионов волшебников и маглов. Работает одна Шляпа, у неё обед до марта. Маховик времени не помогает, мы проверяли.',
     'How long is the wait?','About 146 million wizards and Muggles are ahead of you. One Hat is working, and it is at lunch until March. A Time-Turner does not help, we checked.'],
   ['Можно пройти без очереди?','Без очереди обслуживают только дементоров. Мантия-невидимка не помогает: очередь вас всё равно видит. Зато VIP-пропуск в цветах факультета до 1 января дают всем, и с ним очередь не нужна.',
     'Can I skip the queue?','Only dementors are served out of turn. An invisibility cloak does not help: the queue sees you anyway. But until January 1 everyone gets a VIP pass in their house colours, and with it you skip the queue.'],
   ['Куда уходят мои фото и данные?','Фото, имя и талон никуда, даже сове: они обрабатываются в вашем браузере и остаются на вашем устройстве. Серверной очереди нет, регистрации нет. Сервер получает только счётчики: +1 к талонам и причине, номер города, факультета в Кубке огня или голос за Азкабан, если вы голосовали, и код друга, если вы пришли по его ссылке. Заходы и нажатия считает Google Analytics: она ставит метку в ваш браузер, видит город, телефон и нажатия, но не имя, фото и талон. Как от неё отказаться, написано на странице «Прозрачность» внизу сайта.',
     'Where do my photo and data go?','Photo, name and ticket go nowhere, not even to an owl: they are processed in your browser and stay on your device. There is no server queue and no sign-up. The server only gets counters: +1 to tickets and the reason, the number of your city, your house in the Goblet of Fire or your Azkaban vote if you voted, and a friend’s code if you came by their link. Google Analytics counts visits and clicks: it puts a tag in your browser and sees your city, phone and clicks, but not your name, photo or ticket. The «Transparency» page at the bottom of the site explains how to opt out.'],
   ['Что за крестраж на пропуске?','До 1 января каждый может взять VIP-пропуск на крестраж 7 января. Выберите, где его спрятать: Выручай-комната, Нора, Азкабан и ещё 12 мест. Место встанет на пропуск. Никому не говорите, кроме друзей в сторис.',
     'What is the Horcrux on the pass?','Until January 1 anyone can take a VIP pass to a Horcrux on January 7. Pick where to hide it: the Room of Requirement, the Burrow, Azkaban and 12 more places. The place goes on your pass. Tell no one, except your friends in stories.'],
   ['Как работает Распределяющая шляпа?','Садитесь на табурет: Шляпа выберет факультет и решит, когда вас отправят в Азкабан. Время сразу встанет в талон. Спорить со Шляпой можно, но она обедает.',
     'How does the Sorting Hat work?','Sit on the stool: the Hat picks your house and decides when you go to Azkaban. The time goes straight onto your ticket. You can argue with the Hat, but it is at lunch.'],
   ['Как продвинуться в очереди?','Отправьте друзьям свою ссылку из талона, хоть совой. Каждый друг, который получит талон по ней, сокращает очередь перед вами вдвое. Звать можно сколько угодно, Шляпа № 2 всё равно на обеде.',
     'How do I move up the queue?','Send friends your link from the ticket, by owl if you like. Every friend who gets a ticket through it cuts the queue ahead of you in half. Invite as many as you want, Hat No. 2 is at lunch anyway.'],
   ['Как вернуться на обычный сайт?','Нажмите «Обычный сайт» вверху страницы. Обратно на платформу ведёт кнопка «Платформа 9¾». Разбегаться в стену не нужно.',
     'How do I get back to the ordinary site?','Press “Ordinary site” at the top of the page. The “Platform 9¾” button takes you back. No need to run at the wall.'],
   ['Что произойдёт 1 января?','Ваше отправление в школу магии назначено на 1 января 2027 года, 00:01 МСК. Остальное напечатано мелким шрифтом в самом низу страницы, как в любом приличном министерском документе.',
     'What happens on January 1?','Your departure to the school of magic is set for January 1, 2027, 00:01 Moscow time. The rest is in the fine print at the very bottom of the page, as in any proper Ministry document.']];
  box.setAttribute('data-noi18n','');box.textContent='';F.forEach(function(f){var d=document.createElement('details'),sm=document.createElement('summary'),pp=document.createElement('p');sm.textContent=EN?f[2]:f[0];pp.textContent=EN?f[3]:f[1];d.appendChild(sm);d.appendChild(pp);box.appendChild(d);});}
/* 25.12 по слову автора: мелкий шрифт внизу про отправку в Хогвартс 25 декабря */
function mountFine(){var c=document.getElementById('fine');if(!c||c.dataset.mg)return;var p=c.querySelector('p');if(!p)return;c.dataset.mg='1';p.setAttribute('data-noi18n','');
  p.innerHTML=EN?'Yes, you read this far. Departure to Hogwarts is set for <b>December 25</b>: the Hogwarts Express leaves from Platform 9¾, and the owl with your letter is already on its way. You run at the wall yourself, and the butterbeer is on you.'
    :'Да, вы дочитали. Отправка в Хогвартс назначена на <b>25 декабря</b>: Хогвартс-экспресс отходит с платформы 9¾, сова с письмом уже вылетела. Разбегаться в стену придётся самому, сливочное пиво за счёт заявителя.';}
/* 25.12 по слову автора: новости волшебного мира, но про наш портал */
function mountNews(){var c=document.getElementById('novosti');if(!c||c.dataset.mg)return;c.dataset.mg='1';var h=c.querySelector('h2'),ul=c.querySelector('ul.news');if(!ul)return;
  if(h)h.textContent=EN?'The Daily Queue Prophet':'Ежедневный пророк очереди';
  var N=[['21.12.2026','В Запретном лесу замечен пингвин.','Кентавры говорят, что он только спросить.','A penguin was spotted in the Forbidden Forest.','The centaurs say he only wanted to ask something.'],
   ['20.12.2026','Платформа 9¾ внесена в белый список.','Временно, пока маглы не заметили.','Platform 9¾ has been whitelisted.','Temporarily, until the Muggles notice.'],
   ['18.12.2026','Министерство магии перешло на национальный мессенджер.','Совы установятся автоматически.','The Ministry of Magic switched to the national messenger.','Owls will be installed automatically.'],
   ['15.12.2026','Гоблины ввели новую комиссию.','Сорок процентов за то, что вы спросили курс.','The goblins introduced a new fee.','Forty percent for asking about the exchange rate.'],
   ['09.12.2026','В очереди замечен гиппогриф.','Администрация просит не кормить и не пропускать вперёд. И поклониться.','A hippogriff was spotted in the queue.','Please do not feed it or let it go ahead. And bow.'],
   ['01.12.2026','Приём писем из школы магии за 2016 год прекращён.','Вернуть 2016 не может даже маховик времени, мы проверяли.','Letters from the school of magic for 2016 are no longer accepted.','Not even a Time-Turner can bring back 2016, we checked.']];
  Array.prototype.slice.call(ul.children).forEach(function(li){if(!/\bdyn\b/.test(li.className))li.remove();});N.forEach(function(n){var li=document.createElement('li');var t=document.createElement('time');t.textContent=n[0];var b=document.createElement('b');b.textContent=EN?n[3]:n[1];li.appendChild(t);li.appendChild(b);li.appendChild(document.createTextNode(' '+(EN?n[4]:n[2])));ul.appendChild(li);});if(window.GR_RENDER_NEWS)try{window.GR_RENDER_NEWS();}catch(e){}}
function mountHat(){var z=document.getElementById('zapis');if(!z||document.getElementById('sortHat'))return;
  var s=document.createElement('section');s.className='sorthat';s.id='sortHat';s.setAttribute('aria-label',EN?'Sorting hat':'Распределяющая шляпа');
  s.innerHTML='<div class="sorthat-in"><canvas width="600" height="480" id="hatCv" role="img" aria-label="'+(EN?'A visitor sits on a stool and the Sorting Hat picks a house':'Заявитель садится на табурет, и Распределяющая шляпа выбирает факультет')+'"></canvas><div>'+
    '<h2>'+(EN?'The Sorting Hat of the Ministry':'Распределяющая шляпа Министерства')+'</h2>'+
    '<p>'+(EN?'Window No. 2 is closed today, the Hat works instead. Sit on the stool: it picks your house and decides when you go to Azkaban. The time goes straight onto your ticket.':'Сегодня вместо окон работает Шляпа. Садитесь на табурет: она выберет ваш факультет и решит, когда вас отправят в Азкабан. Время сразу встанет в талон.')+'</p>'+
    '<button class="btn" type="button" id="hatBtn">'+(EN?'Sit on the stool':'Сесть на табурет')+'</button>'+
    '<div class="sorthat-res" id="hatRes" aria-live="polite"><canvas width="128" height="128" id="hatCrest"></canvas><div><b id="hatHouse"></b><span id="hatTxt"></span></div></div></div></div>';
  z.parentNode.insertBefore(s,z);var cv=document.getElementById('hatCv');
  /* 25.12 по слову автора: нажатие по самой картинке тоже спрашивает шляпу */cv.style.cursor='pointer';cv.addEventListener('click',function(){var b=document.getElementById('hatBtn');if(b&&!b.disabled)b.click();});
  var saved=null;try{saved=JSON.parse(localStorage.getItem('gr-hat')||'null');}catch(e){}
  var idle={t:0};if(saved){idle={t:9,house:(HOUSES[saved.h]||HOUSES[0]).id};}scene(cv,idle);
  if(saved)show(saved,false);
  var red=matchMedia('(prefers-reduced-motion: reduce)').matches,busyOnce=false;
  document.getElementById('hatBtn').addEventListener('click',function(){var self=this;self.disabled=true;
    var last=null;try{var sv=JSON.parse(localStorage.getItem('gr-hat')||'null');if(sv)last=sv.h;}catch(e){}var h=Math.floor(Math.random()*HOUSES.length);if(HOUSES.length>1)while(h===last)h=Math.floor(Math.random()*HOUSES.length);var hl=HL[HOUSES[h].id],li=Math.floor(Math.random()*hl.length),th=THINK[Math.floor(Math.random()*THINK.length)],dI=document.getElementById('dayInput'),tI=document.getElementById('timeInput');
    var d=dI&&dI.options.length?Math.floor(Math.random()*Math.min(7,dI.options.length)):0,tt=tI&&tI.options.length?Math.floor(Math.random()*tI.options.length):0;
    var busy=!busyOnce&&Math.random()<0.12;if(busy)busyOnce=true;
    var H0=HOUSES[h],name=(EN?H0.en:H0.ru).toUpperCase(),t0=performance.now(),END=busy?3.0:4.4;
    function fr(now){var t=red?END:(now-t0)/1000,S={t:t};
      if(t>2.0&&t<3.2)S.say=busy?(EN?'Busy! Sorting the cat\nfrom the service center.':'Занята! Распределяю\nкота из МФЦ.'):(EN?th[1]:th[0]);
      if(!busy&&t>=3.2){S.say=name+'!';S.house=H0.id;S.talk=t<3.8;S.burst=Math.min(1,(t-3.2)/1.1);}
      if(busy&&t>=2.0){S.talk=t<2.6;}
      scene(cv,S);
      if(t<END)requestAnimationFrame(fr);else{self.disabled=false;
        if(busy){self.textContent=EN?'Try again':'Попробовать ещё раз';scene(cv,{t:2.2,say:EN?'Come back in a second.':'Подойдите через секунду.'});return;}
        var r={h:h,d:d,t:tt,l:li};try{localStorage.setItem('gr-hat',JSON.stringify(r));}catch(e){}show(r,true);scene(cv,{t:9,house:H0.id,say:name+'!'});
        self.textContent=EN?'Ask the hat again':'Спросить шляпу ещё раз';ym('hat_sort',{house:H0.id});}}
    requestAnimationFrame(fr);});}
function show(r,apply){var H=HOUSES[r.h]||HOUSES[0],dI=document.getElementById('dayInput'),tI=document.getElementById('timeInput');
  if(apply){if(dI&&dI.options[r.d]){dI.selectedIndex=r.d;dI.dispatchEvent(new Event('change',{bubbles:true}));}if(tI&&tI.options[r.t]){tI.selectedIndex=r.t;tI.dispatchEvent(new Event('change',{bubbles:true}));}}
  var day=dI&&dI.options[r.d]?dI.options[r.d].textContent:(EN?'January 1, 2027':'1 января 2027'),tm=tI&&tI.options[r.t]?tI.options[r.t].textContent:'00:01';
  document.getElementById('hatHouse').textContent=(EN?H.en:H.ru)+'!';
  var L=(HL[H.id]||[])[r.l]||[H.lr,H.le];document.getElementById('hatTxt').textContent=(EN?L[1]+' The hat decided: '+day+', '+tm+' Moscow time.':L[0]+' Шляпа решила: '+day+', '+tm+' МСК.')+(apply?(EN?' It is on your ticket now.':' Уже стоит в талоне.'):'');
  var c=document.getElementById('hatCrest');if(window.GR_PLACE_ART)try{window.GR_PLACE_ART(c,H.id,{});}catch(e){}
  document.getElementById('hatRes').classList.add('on');}

/* ---------- Азкабан: голос раз с устройства, счётчик на сервере в свободной ячейке рейтинга городов (c199) ---------- */
var AZK=199,AZT=[100,500,1000,2000,5000,10000,20000,50000,100000,200000,500000,1000000];
function azkSpaced(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,EN?',':'\u00a0');}
function azkPl(n){if(EN)return n===1?'vote':'votes';var a=n%10,b=n%100;return a===1&&b!==11?'голос':a>=2&&a<=4&&(b<10||b>=20)?'голоса':'голосов';}
function mountAzk(){var hat=document.getElementById('sortHat');if(!hat||document.getElementById('azk'))return;
  var s=document.createElement('section');s.className='azk';s.id='azk';s.setAttribute('aria-label',EN?'Send to Azkaban':'Отправить в Азкабан');
  s.innerHTML='<div class="azk-in"><canvas width="300" height="300" id="azkCv" aria-hidden="true"></canvas><div>'+
    '<h2>'+(EN?'Send to Azkaban':'Отправить в Азкабан')+'</h2>'+
    '<p>'+(EN?'He-Who-Must-Not-Be-Named is still at large. But you can vote for the Wizengamot to send him to Azkaban. One vote per device, the owl delivers it.':'Тот-Кого-Нельзя-Называть всё ещё на свободе. Зато можно проголосовать, чтобы Визенгамот отправил его в Азкабан. Один голос с устройства, доставка совой.')+'</p>'+
    '<div class="azk-bar" aria-hidden="true"><i id="azkBar"></i></div>'+
    '<div class="azk-n"><span>'+(EN?'Votes for Azkaban: ':'За Азкабан: ')+'<b id="azkN">…</b></span><span id="azkGoal"></span></div>'+
    '<button class="btn" type="button" id="azkBtn">'+(EN?'Vote for Azkaban':'Голосую за Азкабан')+'</button><small id="azkHint" aria-live="polite"></small></div></div>';
  hat.parentNode.insertBefore(s,hat.nextSibling);
  if(window.GR_PLACE_ART)try{window.GR_PLACE_ART(document.getElementById('azkCv'),'mg_azkaban',{clean:true});}catch(e){}
  var n=0,voted=false;try{voted=localStorage.getItem('gr-azk')==='1';}catch(e){}
  function paint(){var t=0,pv=0;for(var i=0;i<AZT.length;i++){if(n<AZT[i]){t=AZT[i];pv=i?AZT[i-1]:0;break;}}if(!t){pv=AZT[AZT.length-1];t=pv*2;while(n>=t){pv=t;t*=2;}}
    var fr=(n-pv)/(t-pv);
    document.getElementById('azkN').textContent=azkSpaced(n)+' '+azkPl(n);
    document.getElementById('azkBar').style.width=Math.max(2,Math.min(100,fr*100))+'%';
    document.getElementById('azkGoal').textContent=(pv?(EN?'Goal '+azkSpaced(pv)+' reached ✓ · next ':'Цель '+azkSpaced(pv)+' взята ✓ · следующая '):(EN?'Cell ready: '+Math.min(100,Math.floor(fr*100))+'% · goal ':'Камера готова на '+Math.min(100,Math.floor(fr*100))+'% · цель '))+azkSpaced(t);
    var b=document.getElementById('azkBtn');b.disabled=voted;if(voted)b.textContent=EN?'Vote counted ✓':'Голос учтён ✓';
    document.getElementById('azkHint').textContent=voted?(EN?'Your owl has reached the Wizengamot. One vote per device.':'Ваша сова долетела до Визенгамота. Один голос с устройства.'):(EN?'Satire. Nobody gets hurt, only the queue grows.':'Сатира. Никто не пострадает, просто очередь станет длиннее.');}
  function take(j){if(j&&j.cities){var v=Number(j.cities['c'+AZK])||0;if(v>n)n=v;paint();}}
  var api='/api/count';paint();
  fetch(api+'?x=1'+(TEST?'&t=1':''),{cache:'no-store'}).then(function(r){return r.ok?r.json():null;}).then(take).catch(function(){});
  document.getElementById('azkBtn').addEventListener('click',function(){if(voted)return;voted=true;n++;try{localStorage.setItem('gr-azk','1');}catch(e){}paint();ym('azkaban_vote');
    fetch(api,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(TEST?{x:1,t:1,city:AZK}:{x:1,city:AZK})}).then(function(r){return r.ok?r.json():null;}).then(take).catch(function(){});});}

/* ---------- палочка-курсор и искры ---------- */
function wandCursor(){var FINE=matchMedia('(pointer:fine)').matches&&matchMedia('(hover:hover)').matches;
  var red=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var cv=document.createElement('canvas');cv.className='wandfx';cv.setAttribute('aria-hidden','true');document.body.appendChild(cv);
  var g=cv.getContext('2d'),ps=[],tr=[],raf=0,dpr=FINE?Math.min(2,devicePixelRatio||1):1,lx=-1,ly=-1,last=0,tw={x:0,y:0,a:0,on:false};
  var COL=['#fff6c8','#ffe27a','#ffd04d','#c9a24a','#d6b8ff','#b388ff'];
  function fit(){cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;cv.style.width=innerWidth+'px';cv.style.height=innerHeight+'px';}fit();addEventListener('resize',fit);
  function go(){if(!raf){last=performance.now();raf=requestAnimationFrame(tick);}}
  function emit(x,y){var now=performance.now();tr.push({x:x,y:y,t:now});if(tr.length>40)tr.shift();
    if(!red){var d=lx<0?0:Math.hypot(x-lx,y-ly),n=Math.min(FINE?6:4,1+(d/(FINE?9:12)|0));
      for(var i=0;i<n&&ps.length<(FINE?260:110);i++){var k=i/n;ps.push({x:lx<0?x:lx+(x-lx)*k+(Math.random()-.5)*4,y:ly<0?y:ly+(y-ly)*k+(Math.random()-.5)*4,
        vx:(Math.random()-.5)*.9,vy:(Math.random()-.3)*.9,l:1,dl:.012+Math.random()*.018,s:1.2+Math.random()*2.4,st:Math.random()<.28,r:Math.random()*3,c:COL[Math.random()*COL.length|0]});}}
    lx=x;ly=y;go();}
  if(FINE){addEventListener('mousemove',function(e){emit(e.clientX,e.clientY);},{passive:true});
    document.addEventListener('mouseleave',function(){lx=ly=-1;tr.length=0;});}
  /* 25.12 по слову автора: на телефоне палочка идёт сразу за пальцем. Сама палочка — отдельный слой, двигается transform прямо в обработчике касания (без сглаживания), кончик чуть выше пальца, чтобы магию было видно. Слушаем пассивно, прокрутку и нажатия не трогаем */
  var WE=null,OFF=54,px0=0,py0=0,pt0=0,vx0=0,vy0=0;
  if(!FINE){WE=document.createElement('div');WE.className='wandel';WE.setAttribute('aria-hidden','true');
    WE.innerHTML='<svg viewBox="0 0 64 64" width="64" height="64"><defs><radialGradient id="wg1"><stop offset="0" stop-color="#fffbe6"/><stop offset=".35" stop-color="#ffe27a" stop-opacity=".9"/><stop offset="1" stop-color="#b388ff" stop-opacity="0"/></radialGradient></defs><path d="M50 14 10 54" stroke="#5a3418" stroke-width="4.6" stroke-linecap="round"/><path d="M20 44 9 55" stroke="#c9a24a" stroke-width="6" stroke-linecap="round"/><circle cx="52" cy="12" r="12" fill="url(#wg1)"/><circle cx="52" cy="12" r="3.4" fill="#fff"/></svg>';
    document.body.appendChild(WE);}
  function place(x,y){if(!WE)return;WE.style.transform='translate3d('+(x-52)+'px,'+(y-12)+'px,0)';}
  function tp(e,first){var t=e.touches&&e.touches[0];if(!t)return;var now=e.timeStamp||performance.now(),x=t.clientX,y=t.clientY;
    if(!first&&now>pt0){var k=Math.min(1,16/(now-pt0));vx0=(x-px0)*k;vy0=(y-py0)*k;}else{vx0=vy0=0;}px0=x;py0=y;pt0=now;
    /* лёгкое опережение на один кадр, чтобы не было ощущения задержки */
    var hx=x+Math.max(-24,Math.min(24,vx0)),hy=y-OFF+Math.max(-24,Math.min(24,vy0));
    tw.x=hx;tw.y=hy;if(!tw.on&&WE){WE.classList.add('on');}tw.on=true;place(hx,hy);emit(hx,hy);}
  addEventListener('touchstart',function(e){lx=ly=-1;tr.length=0;tp(e,true);},{passive:true});
  addEventListener('touchmove',function(e){tp(e,false);},{passive:true});
  function tend(){tw.on=false;lx=ly=-1;if(WE)WE.classList.remove('on');go();}
  addEventListener('touchend',tend,{passive:true});addEventListener('touchcancel',tend,{passive:true});
  function star(x,y,r){g.beginPath();g.moveTo(x,y-r*2.2);g.quadraticCurveTo(x,y,x+r*2.2,y);g.quadraticCurveTo(x,y,x,y+r*2.2);g.quadraticCurveTo(x,y,x-r*2.2,y);g.quadraticCurveTo(x,y,x,y-r*2.2);g.fill();}
  function wand(x,y,a){g.save();g.globalAlpha=a;g.translate(x,y);g.rotate(.78);
    g.fillStyle='#5a3418';g.beginPath();g.roundRect(-2.2,4,4.4,40,2);g.fill();g.fillStyle='#c9a24a';g.beginPath();g.roundRect(-3,30,6,16,2.5);g.fill();
    g.globalCompositeOperation='lighter';g.fillStyle='rgba(255,226,122,.35)';g.beginPath();g.arc(0,0,9,0,7);g.fill();g.fillStyle='#fff6c8';g.beginPath();g.arc(0,0,3.2,0,7);g.fill();g.restore();}
  function tick(now){var dt=Math.min(3,(now-last)/16.7||1);last=now;
    g.setTransform(dpr,0,0,dpr,0,0);g.clearRect(0,0,innerWidth,innerHeight);g.globalCompositeOperation='lighter';
    var LIFE=red?160:320;while(tr.length&&now-tr[0].t>LIFE)tr.shift();
    for(var i=1;i<tr.length;i++){var a=tr[i-1],b=tr[i],f=1-(now-b.t)/LIFE;if(f<=0)continue;
      g.lineCap='round';if(FINE){g.strokeStyle='rgba(179,136,255,'+(.18*f)+')';g.lineWidth=12*f+2;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();}
      g.strokeStyle='rgba(255,214,92,'+(.55*f)+')';g.lineWidth=5*f+1;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();
      g.strokeStyle='rgba(255,250,225,'+(.9*f)+')';g.lineWidth=1.6*f+.4;g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke();}
    var j=0;for(var q=0;q<ps.length;q++){var p=ps[q];p.l-=p.dl*dt;if(p.l<=0)continue;ps[j++]=p;
      p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=.025*dt;p.vx*=.985;var r=p.s*(.35+.65*p.l),tw2=.6+.4*Math.sin(now/90+p.r*6);
      g.fillStyle=p.c;if(FINE||p.st){g.globalAlpha=.22*p.l;g.beginPath();g.arc(p.x,p.y,r*3,0,7);g.fill();}
      g.globalAlpha=Math.min(1,p.l*1.3)*tw2;if(p.st)star(p.x,p.y,r*.8);else{g.beginPath();g.arc(p.x,p.y,r,0,7);g.fill();}}
    ps.length=j;g.globalAlpha=1;g.globalCompositeOperation='source-over';
    tw.a=tw.on?Math.min(1,tw.a+.2*dt):Math.max(0,tw.a-.06*dt);if(tw.a>0&&!WE)wand(tw.x,tw.y,tw.a);
    raf=(ps.length||tr.length||tw.a>0)?requestAnimationFrame(tick):0;if(!raf)g.clearRect(0,0,innerWidth,innerHeight);}}
function stars(){var h=document.querySelector('.hero');if(!h||h.querySelector('.mstars'))return;var d=document.createElement('div');d.className='mstars';d.setAttribute('aria-hidden','true');
  for(var i=0;i<26;i++){var s=document.createElement('i');s.style.left=(Math.random()*100)+'%';s.style.top=(Math.random()*100)+'%';s.style.animationDelay=(Math.random()*4)+'s';d.appendChild(s);}h.insertBefore(d,h.firstChild);}
})();
