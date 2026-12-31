/* Стена на компьютере (31.12, просьба автора сайта): левую колонку (разделы, вопрос дня, топ) и правую (стикеры) можно скрыть, чтобы чат был шире.
   Кнопки «Разделы» и «Стикеры» в шапке, выбор запоминается. Скрытые стикеры сами открываются, когда человек берёт стикер в поле отправки.
   Скрипт стоит сразу после шапки и ставит классы до того, как построится остальное, поэтому при загрузке ничего не прыгает. */
(function(){
'use strict';
const app=document.getElementById('app');if(!app)return;
const K='gr-wall-side';
const WIDE=matchMedia('(min-width:900px) and (min-height:481px)'),LEFT=matchMedia('(min-width:1100px) and (min-height:481px)');
let st={l:1,r:1};try{const v=JSON.parse(localStorage.getItem(K)||'{}');if(v.l===0)st.l=0;if(v.r===0)st.r=0;}catch(e){}
const en=()=>document.documentElement.lang==='en';
function save(){try{localStorage.setItem(K,JSON.stringify(st));}catch(e){}}
function track(n){try{window.gtag&&gtag('event',n);}catch(e){}}
function paint(){
  app.classList.toggle('no-l',!st.l);app.classList.toggle('no-r',!st.r);
  const L=document.getElementById('sdL'),R=document.getElementById('sdR');
  if(L){L.setAttribute('aria-pressed',st.l?'true':'false');const t=en()?(st.l?'Hide sections':'Show sections'):(st.l?'Скрыть разделы':'Показать разделы');L.setAttribute('aria-label',t);L.title=t;L.querySelector('span').textContent=en()?'Sections':'Разделы';}
  if(R){R.setAttribute('aria-pressed',st.r?'true':'false');const t=en()?(st.r?'Hide stickers':'Show stickers'):(st.r?'Скрыть стикеры':'Показать стикеры');R.setAttribute('aria-label',t);R.title=t;R.querySelector('span').textContent=en()?'Stickers':'Стикеры';}
}
function flip(k){st[k]=st[k]?0:1;save();paint();track('wall_side_'+k+(st[k]?'_on':'_off'));dispatchEvent(new Event('resize'));}
paint();
document.getElementById('sdL')&&document.getElementById('sdL').addEventListener('click',()=>flip('l'));
document.getElementById('sdR')&&document.getElementById('sdR').addEventListener('click',()=>flip('r'));
/* стикеры скрыты, а человек открывает выбор стикера в поле отправки: показываем колонку обратно */
document.addEventListener('click',ev=>{
  if(st.r||!WIDE.matches)return;
  const t=ev.target.closest&&ev.target.closest('#openBtn,#pill');
  if(t){st.r=1;save();paint();dispatchEvent(new Event('resize'));}
},true);
new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
