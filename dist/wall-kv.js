/* Стена — время от времени всплывает напоминание о «Контрольном выстреле» (31.12, просьба автора сайта).
   Маленькая плашка над строкой ввода: ленту и плеер не закрывает надолго, сама прячется через 9 секунд, крестик закрывает сразу.
   Первый раз через 40 секунд: новогодний ролик (на ПК широкий, на телефоне вертикальный), потом акция, по очереди, не больше 6 раз за заход. До 1 января 13:00 по времени посетителя.
   Не показываем, пока открыт выбор стикеров или идёт набор. На тесте ?kvp=1 показывает через 3 секунды. */
(function(){
'use strict';
const AT=new Date(2027,0,1,12,0).getTime(),END=new Date(2027,0,1,13,0).getTime();
if(Date.now()>=END)return;
const TEST=/gosrasstrel-test|localhost/.test(location.hostname)&&/[?&]kvp=1/.test(location.search);
const en=()=>document.documentElement.lang==='en';
const tx=(r,e)=>en()?e:r;
let shown=0,el=null,hideT=0;
const track=n=>{try{window.gtag&&gtag('event',n);}catch(e){}};
function css(){
  if(document.getElementById('wkvCss'))return;
  const s=document.createElement('style');s.id='wkvCss';s.textContent=
  '.wkv{position:fixed;z-index:58;left:50%;transform:translate(-50%,16px);opacity:0;transition:transform .3s ease,opacity .3s ease;width:min(440px,calc(100vw - 20px));box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:9px 8px 9px 12px;border-radius:14px;'+
    'background:linear-gradient(100deg,#5b25d6,#3a148f);color:#fff;box-shadow:0 10px 28px #0008,0 0 0 1px #ffffff26;font:600 13.5px/1.25 GRInter,Inter,Arial,sans-serif}'+
  '.wkv.on{transform:translate(-50%,0);opacity:1}'+
  '.wkv i{font-style:normal;font-size:22px;line-height:1;flex:none}'+
  '.wkv span{flex:1;min-width:0}.wkv b{display:block;color:#ffd23f;font-weight:900;font-size:14.5px}'+
  '.wkv a{flex:none;text-decoration:none;background:#ffd23f;color:#2a0f73;font-weight:800;padding:9px 12px;border-radius:10px;font-size:13.5px}'+
  '.wkv button{flex:none;appearance:none;border:0;background:#ffffff1f;color:#fff;width:32px;height:32px;border-radius:50%;font-size:16px;cursor:pointer}'+
  '.wkv a:focus-visible,.wkv button:focus-visible{outline:2px solid #fff;outline-offset:2px}'+
  '@media (prefers-reduced-motion:reduce){.wkv{transition:none}}';
  document.head.appendChild(s);
}
function busy(){
  const a=document.activeElement;if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA'||a.isContentEditable))return true;
  const side=matchMedia('(min-width:900px) and (min-height:481px)').matches;               // на ПК выбор стикеров всегда открыт справа и не мешает
  const d=document.querySelector('.dock');if(!side&&d&&!d.classList.contains('shut'))return true;   // на телефоне открыт выбор стикеров
  if(document.querySelector('.peek,.hi,.mk,.sg,.dr,.a18'))return true;                    // открыто окно Стены
  return document.hidden;
}
function pos(){
  if(!el)return;const d=document.querySelector('.dock');
  const r=d?d.getBoundingClientRect():null;
  el.style.bottom=Math.max(10,innerHeight-(r?r.top:innerHeight-70)+10)+'px';
  if(r&&r.width>200){el.style.left=(r.left+r.width/2)+'px';el.style.width=Math.min(440,r.width-20)+'px';}   // над лентой, не над стикерами
}
function hide(){if(!el)return;const e=el;el=null;clearTimeout(hideT);e.classList.remove('on');setTimeout(()=>e.remove(),320);removeEventListener('resize',pos);}
function show(){
  if(el||shown>=6||Date.now()>=END)return;
  if(busy()){setTimeout(show,20000);return;}
  const now=Date.now()>=AT;
  const live=!!document.querySelector('#wvV iframe');   // эфир открыт: ролик не предлагаем (два звука сразу), акцию открываем в новой вкладке
  const vid=!now&&!live&&window.GRIntro&&!(shown%2);     // по очереди: новогодний ролик, потом «Контрольный выстрел»
  shown++;css();
  el=document.createElement('div');el.className='wkv';el.setAttribute('role','status');el.setAttribute('data-noi18n','');
  if(vid){
    el.innerHTML='<i aria-hidden="true">🎬</i><span><b>'+tx('Новогодний ролик Госрасстрела','Gosrasstrel New Year video')+'</b>'+
      tx('25 секунд со звуком. С наступающим, очередь!','25 seconds with sound. Happy New Year, queue!')+
      '</span><a href="#" role="button">▶ '+tx('Смотреть','Watch')+'</a><button type="button" aria-label="'+tx('Закрыть','Close')+'">✕</button>';
  }else{
    el.innerHTML='<i aria-hidden="true">🎉</i><span><b>'+(now?tx('«Контрольный выстрел» сейчас!','«Control shot» is on now!'):tx('«Контрольный выстрел»','«Control shot»'))+'</b>'+
      (now?tx('У вас 12:00: выходите с огнями, в воздух и без оружия','It is 12:00 where you are: lights up, into the air, no weapons')
          :tx('1 января в 12:00 по своему времени. Мирно, в воздух и без оружия','January 1 at 12:00 your local time. Peacefully, into the air, no weapons'))+
      '</span><a href="./#kvBox"'+(live?' target="_blank" rel="noopener"':'')+'>'+tx('Подробнее','Details')+'</a><button type="button" aria-label="'+tx('Закрыть','Close')+'">✕</button>';
  }
  const k=vid?'wall_video':'wall_kv';
  document.body.appendChild(el);pos();addEventListener('resize',pos);
  el.querySelector('a').addEventListener('click',ev=>{track(k+'_open');if(vid){ev.preventDefault();hide();window.GRIntro.open();}});
  el.querySelector('button').addEventListener('click',()=>{track(k+'_close');hide();});
  requestAnimationFrame(()=>requestAnimationFrame(()=>el&&el.classList.add('on')));
  hideT=setTimeout(hide,vid?12000:9000);
  track(k+'_show');
  setTimeout(show,(vid?2:4)*60e3);   // ролик, через 2 минуты акция, через 4 минуты снова ролик
}
setTimeout(show,TEST?3000:40000);
})();
