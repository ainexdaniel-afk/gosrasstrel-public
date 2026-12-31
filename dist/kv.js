/* Госрасстрел — блок «Контрольный выстрел» (31.12, текст и афиша автора сайта, слово в слово).
   1 января в 12:00 по своему времени посетителя (не МСК). Мирно, в воздух, без оружия, по местным правилам.
   Показ: до 1 января 12:00 считает время, с 12:00 до 13:00 «Сейчас», до конца 1 января «Выстрел состоялся», потом скрыт.
   На тесте время можно перемотать ?kt=2027-01-01T12:05 (местное время). */
(function(){
'use strict';
const TEST=/gosrasstrel-test|localhost|127\.0\.0\.1/.test(location.hostname);
const $=id=>document.getElementById(id);
const en=()=>document.documentElement.lang==='en';
const tx=(r,e)=>en()?e:r;
const AT=new Date(2027,0,1,12,0).getTime(),NOW_TO=new Date(2027,0,1,13,0).getTime(),HIDE=new Date(2027,0,2,0,0).getTime();
let OFF=0;{const m=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)$/.exec(new URLSearchParams(location.search).get('kt')||'');if(TEST&&m)OFF=new Date(+m[1],+m[2]-1,+m[3],+m[4],+m[5]).getTime()-Date.now();}
const now=()=>Date.now()+OFF;
const URL_SITE='https://gosrasstrel-queue.web.app/';
function phase(){const t=now();if(t>=HIDE)return '';if(t>=NOW_TO)return 'after';if(t>=AT)return 'now';return 'soon';}
function day(){const d=new Date(now());return d.getMonth()===0&&d.getDate()===1?tx('Сегодня · 1 января','Today · January 1'):tx('Завтра · 1 января','Tomorrow · January 1');}
const TEXT_RU='Напоминаем: 1 января в 12:00 по своему времени делаем «Контрольный выстрел». В воздух и без оружия. Чем стрелять: цветным дымом (только на улице), бенгальскими огнями (тоже на улице), фонариками и лампочками, хлопушкой. Где: во дворе, на балконе, у окна. А в странах, где это разрешено, у посольства РФ. Мирно и по местным правилам. Снимайте и выкладывайте, покажем, что мы единым фронтом. Кто с нами?';
const TEXT_EN='Reminder: on January 1 at 12:00 your local time we do the «Control shot». Into the air, no weapons. Shoot with coloured smoke (outdoors only), sparklers (outdoors too), torches and light bulbs, party poppers. Where: in the yard, on the balcony, at the window. And in countries where it is allowed, outside the Russian embassy. Peacefully and by local rules. Film it and post it, let\'s show we stand as one. Who\'s with us?';
let shown='',tick=0;
function css(){
  if($('kvCss'))return;const s=document.createElement('style');s.id='kvCss';
  s.textContent=
  '#kvBox{margin:14px auto 6px;scroll-margin-top:72px}'+
  '#kvBox .kv-c{position:relative;overflow:hidden;display:grid;grid-template-columns:minmax(0,300px) 1fr;gap:20px;align-items:start;padding:20px;border-radius:22px;color:#fff;'+
    'background:radial-gradient(120% 90% at 30% 0%,#7b3cff 0%,#4a1fb8 45%,#2a0f73 100%);box-shadow:0 14px 40px #2a0f7340}'+
  '#kvBox .kv-c:before{content:"";position:absolute;inset:0;pointer-events:none;opacity:.5;background:repeating-conic-gradient(from 0deg at 18% 8%,#ffffff10 0 6deg,transparent 6deg 14deg)}'+
  '#kvBox .kv-p{position:relative;display:block;border-radius:16px;overflow:hidden;box-shadow:0 10px 26px #0006;cursor:zoom-in;line-height:0;border:0;padding:0;background:none}'+
  '#kvBox .kv-p img{width:100%;height:auto;display:block}'+
  '#kvBox .kv-m{position:relative;min-width:0}'+
  '#kvBox .kv-pill{display:inline-block;padding:6px 12px;border-radius:999px;background:#ff3b4e;color:#fff;font:800 12.5px/1 GRInter,Inter,Arial,sans-serif;letter-spacing:.02em;text-transform:uppercase;box-shadow:0 3px 0 #a3142a}'+
  '#kvBox h2{margin:10px 0 8px;font:900 clamp(26px,4.4vw,40px)/1.02 GRInter,Inter,Arial,sans-serif;color:#ffd23f;text-shadow:0 3px 0 #e8452c,0 6px 0 #6b1d00;text-transform:uppercase;letter-spacing:.01em}'+
  '#kvBox .kv-time{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:0 0 12px}'+
  '#kvBox .kv-time b{display:inline-block;padding:8px 14px;border-radius:14px;background:#fff;color:#1d1240;font:900 clamp(20px,3.2vw,28px)/1 GRInter,Inter,Arial,sans-serif;box-shadow:0 4px 0 #c9b8ff}'+
  '#kvBox .kv-time span{font:700 14px/1.3 GRInter,Inter,Arial,sans-serif;color:#efe6ff}'+
  '#kvBox .kv-time em{font-style:normal;color:#ffd23f;font-weight:900;font-variant-numeric:tabular-nums}'+
  '#kvBox .kv-t{margin:0 0 10px;font:600 15px/1.45 GRInter,Inter,Arial,sans-serif;color:#f4eeff}'+
  '#kvBox .kv-t b{color:#fff}'+
  '#kvBox .kv-l{list-style:none;margin:0 0 12px;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}'+
  '#kvBox .kv-l li{display:flex;gap:8px;align-items:center;padding:9px 11px;border-radius:12px;background:#ffffff18;font:700 14px/1.25 GRInter,Inter,Arial,sans-serif}'+
  '#kvBox .kv-l li i{font-style:normal;font-size:20px;line-height:1;flex:none}'+
  '#kvBox .kv-l li small{display:block;font-weight:600;font-size:12px;color:#d9ccff}'+
  '#kvBox .kv-q{margin:0 0 14px;font:900 18px/1.2 GRInter,Inter,Arial,sans-serif;color:#ffd23f}'+
  '#kvBox .kv-b{display:flex;flex-wrap:wrap;gap:8px}'+
  '#kvBox .kv-b a,#kvBox .kv-b button{appearance:none;border:0;cursor:pointer;text-decoration:none;display:inline-flex;align-items:center;justify-content:center;gap:6px;min-height:44px;padding:11px 16px;border-radius:12px;font:800 14.5px/1.1 GRInter,Inter,Arial,sans-serif}'+
  '#kvBox .kv-b .k1{background:#ffd23f;color:#2a0f73;box-shadow:0 3px 0 #b88a00}'+
  '#kvBox .kv-b .k2{background:#ffffff22;color:#fff}'+
  '#kvBox .kv-b a:focus-visible,#kvBox .kv-b button:focus-visible,#kvBox .kv-p:focus-visible{outline:3px solid #fff;outline-offset:2px}'+
  '#kvBox .kv-ok{display:block;margin-top:8px;font:700 13px/1.3 GRInter,Inter,Arial,sans-serif;color:#ffd23f;min-height:1em}'+
  '#kvBox .kv-f{margin:12px 0 0;font:600 12px/1.35 GRInter,Inter,Arial,sans-serif;color:#cdbdf5}'+
  '@media (max-width:759px){#kvBox .kv-c{grid-template-columns:96px 1fr;gap:12px 14px;padding:16px;border-radius:18px}'+
    '#kvBox .kv-p{grid-row:1;border-radius:12px}#kvBox .kv-m{display:contents}#kvBox .kv-hd{grid-column:2;grid-row:1;align-self:center}'+
    '#kvBox .kv-rest{grid-column:1/-1}#kvBox h2{margin:8px 0 0;font-size:clamp(22px,7vw,30px)}#kvBox .kv-time{grid-column:1/-1;margin:0}}'+
  '@media (max-width:399px){#kvBox h2{font-size:20px}#kvBox .kv-c{grid-template-columns:80px 1fr}}'+
  '@media (max-width:359px){#kvBox .kv-l{grid-template-columns:1fr}#kvBox .kv-b a,#kvBox .kv-b button{flex:1 1 100%}}'+
  '.kv-zoom{position:fixed;inset:0;z-index:2147482500;background:#0b0618ee;display:flex;align-items:center;justify-content:center;padding:14px;cursor:zoom-out}'+
  '.kv-zoom img{max-width:100%;max-height:100%;border-radius:14px;box-shadow:0 20px 60px #000a}';
  document.head.appendChild(s);
}
function left(){
  const s=Math.max(0,Math.floor((AT-now())/60000)),h=Math.floor(s/60),m=s%60;
  return en()?(h?h+' h ':'')+m+' min':(h?h+' ч ':'')+m+' мин';
}
function head(ph){
  if(ph==='now')return {pill:tx('Сейчас · 1 января','Now · January 1'),time:'<b>12:00</b><span>'+tx('у вас уже 12:00, <em>выходим!</em>','it is 12:00 where you are, <em>go!</em>')+'</span>'};
  if(ph==='after')return {pill:tx('1 января · выстрел состоялся','January 1 · done'),time:'<b>12:00</b><span>'+tx('Спасибо, что были с нами. Выкладывайте видео!','Thanks for joining. Post your videos!')+'</span>'};
  return {pill:day(),time:'<b>12:00</b><span>'+tx('по вашему времени, где бы вы ни были','your local time, wherever you are')+'<br>'+tx('До выстрела: ','Starts in: ')+'<em id="kvLeft">'+left()+'</em></span>'};
}
function build(b,ph){
  const h=head(ph);
  const L=en()?[['💨','coloured smoke','outdoors only'],['✨','sparklers','outdoors too'],['🔦','torches and light bulbs',''],['🎉','party poppers','']]
              :[['💨','цветным дымом','только на улице'],['✨','бенгальскими огнями','тоже на улице'],['🔦','фонариками и лампочками',''],['🎉','хлопушкой','']];
  b.innerHTML='<div class="kv-c">'+
    '<button type="button" class="kv-p" aria-label="'+tx('Открыть афишу «Контрольного выстрела»','Open the «Control shot» poster')+'"><img src="kv/afisha-640.jpg" width="640" height="800" alt="'+tx('Афиша: Госрасстрел зовёт всех. Контрольный выстрел, 1 января в 12:00','Poster: Control shot, January 1 at 12:00')+'" loading="lazy" decoding="async"></button>'+
    '<div class="kv-m"><div class="kv-hd"><span class="kv-pill">'+h.pill+'</span><h2>'+tx('Контрольный выстрел','Control shot')+'</h2></div>'+
    '<div class="kv-time" id="kvTime">'+h.time+'</div>'+
    '<div class="kv-rest">'+
    '<p class="kv-t">'+tx('Напоминаем: <b>1 января в 12:00 по своему времени</b> делаем «Контрольный выстрел».<br><b>В воздух и без оружия.</b>','Reminder: <b>on January 1 at 12:00 your local time</b> we do the «Control shot».<br><b>Into the air, no weapons.</b>')+'</p>'+
    '<p class="kv-t"><b>'+tx('Чем стрелять:','What to shoot with:')+'</b></p>'+
    '<ul class="kv-l">'+L.map(x=>'<li><i aria-hidden="true">'+x[0]+'</i><span>'+x[1]+(x[2]?'<small>'+x[2]+'</small>':'')+'</span></li>').join('')+'</ul>'+
    '<p class="kv-t"><b>'+tx('Где:','Where:')+'</b> '+tx('во дворе, на балконе, у окна.<br>А в странах, где это разрешено, у посольства РФ.','in the yard, on the balcony, at the window.<br>And in countries where it is allowed, outside the Russian embassy.')+'</p>'+
    '<p class="kv-t">'+tx('Мирно и по местным правилам. Снимайте и выкладывайте, покажем, что мы единым фронтом.','Peacefully and by local rules. Film it and post it, let\'s show we stand as one.')+'</p>'+
    '<p class="kv-q">'+tx('Кто с нами?','Who\'s with us?')+'</p>'+
    '<div class="kv-b"><button type="button" class="k1" id="kvShare">🙋 '+tx('Я с вами! Позвать друзей','I\'m in! Invite friends')+'</button>'+
    (window.GRIntro?'<button type="button" class="k2" id="kvRol">▶ '+tx('Поздравление','Greeting')+'</button>':'')+
    '<a class="k2" href="kv/afisha.jpg" download="kontrolnyj-vystrel.jpg">⬇ '+tx('Скачать афишу','Download poster')+'</a></div>'+
    '<span class="kv-ok" id="kvOk" aria-live="polite"></span>'+
    '<p class="kv-f">'+tx('Мирный флешмоб. Сатирический проект. Не госуслуга.','A peaceful flash mob. A satirical project. Not a government service.')+'</p>'+
    '</div></div></div>';
  b.querySelector('.kv-p').addEventListener('click',zoom);
  $('kvShare').addEventListener('click',share);
  const r=$('kvRol');r&&r.addEventListener('click',()=>{try{gtag('event','kv_video');}catch(e){}window.GRIntro.open();});
}
function zoom(){
  const z=document.createElement('div');z.className='kv-zoom';z.setAttribute('role','dialog');z.setAttribute('aria-label',tx('Афиша','Poster'));
  z.innerHTML='<img src="kv/afisha.jpg" alt="">';z.addEventListener('click',()=>z.remove());
  const k=e=>{if(e.key==='Escape'){z.remove();removeEventListener('keydown',k);}};addEventListener('keydown',k);
  document.body.appendChild(z);
}
function share(){
  try{gtag('event','kv_share');}catch(e){}
  const text=en()?TEXT_EN:TEXT_RU,ok=$('kvOk');
  if(navigator.share){navigator.share({title:tx('Контрольный выстрел','Control shot'),text:text,url:URL_SITE}).catch(()=>{});return;}
  const done=()=>{ok.textContent=tx('Текст и ссылка скопированы. Отправьте друзьям!','Text and link copied. Send it to friends!');};
  const all=text+' '+URL_SITE;
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(all).then(done,()=>{ok.textContent=all;});else ok.textContent=all;
}
function place(b){
  const eb=$('efirBar');
  if(eb&&!eb.hidden&&eb.parentNode){if(eb.nextElementSibling!==b)eb.after(b);return;}
  if(b.parentNode)return;
  const jb=$('janBox'),hero=document.querySelector('.hero');const at=jb||hero;
  if(at&&at.parentNode)at.parentNode.insertBefore(b,at);else document.body.prepend(b);
}
function run(){
  let b=$('kvBox');const ph=phase();
  if(!ph){if(b)b.hidden=true;return;}
  css();
  if(!b){b=document.createElement('section');b.id='kvBox';b.className='wrap';b.setAttribute('data-noi18n','');b.setAttribute('aria-label',tx('Контрольный выстрел','Control shot'));}
  place(b);
  const k=ph+(en()?'en':'ru');
  if(shown!==k){build(b,ph);shown=k;}
  else if(ph==='soon'){const l=$('kvLeft');if(l)l.textContent=left();}
  b.hidden=false;
}
window.GRKv={phase,now};
function start(){run();tick=setInterval(()=>{if(!document.hidden)run();},20000);
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)run();});
  new MutationObserver(()=>{if(shown&&shown.slice(-2)!==(en()?'en':'ru'))run();}).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});}
if($('kvBox'))start();else if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(start,50));else setTimeout(start,50);
})();
