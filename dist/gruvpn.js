/* ---------- реклама GRUVPN над табло (28.12 по слову автора, на месте «Платформы 9¾») ----------
   Логотип и факты с баннеров рекламодателя: обход белых списков, адаптация к новым блокировкам,
   1 подписка — 10 устройств, высокая скорость, сервера под YouTube без рекламы, нейросети, торренты и РФ,
   на рынке с 2023 года, поддержка 24/7, попробовать за 10 ₽. Тексты шуток свои.
   Если U пустая, на основном сайте блок не показывается;
   на тесте показывается без перехода. Вариант текста на тесте: ?gv=1..3
   28.12: ещё подпись «При поддержке GRUVPN» внизу самого талона (GR_SPONSOR). */
(function(){
  const U='https://t.me/gruvpnbot?start=utm_gosshot'; // ссылка от автора 30.12 (с меткой gosshot), до этого был просто @gruvpnbot
  const isTest=/gosrasstrel-test|localhost|127\.0\.0\.1/.test(location.hostname);
  if(!isTest&&!U)return;
  const EN=()=>!!(window.GRI&&GRI.lang==='en')||document.documentElement.lang==='en';
  const RU=[
    ['Справка для заявителя','Портал в белом списке. А\u00a0вы?','GRUVPN обходит белые списки и подстраивается под новые блокировки. Одна подписка на 10 устройств, поддержка 24/7.'],
    ['Пока табло считает очередь','Белые списки GRUVPN обходит. Очередь не обойдёт','Высокая скорость, сервера под YouTube без рекламы, нейросети и торренты. На рынке с 2023 года.'],
    ['Билет за 10 рублей','Расстрел бесплатно. VPN за 10 ₽','Попробовать GRUVPN стоит 10 ₽: высокая скорость, YouTube без рекламы, нейросети и сервер в РФ.'],
  ];
  const ENV=[
    ['Note for applicants','The portal is on the whitelist. Are you?','GRUVPN gets around internet whitelists and adapts to new blocks. One subscription for 10 devices, 24/7 support.'],
    ['While the board counts the queue','GRUVPN gets around whitelists. Not around the queue','High speed, servers for ad-free YouTube, AI tools and torrents. On the market since 2023.'],
    ['A ticket for 10 rubles','The execution is free. The VPN is 10 ₽','Trying GRUVPN costs 10 ₽: high speed, ad-free YouTube, AI tools and a server in Russia.'],
  ];
  let n=2;if(isTest){const m=/[?&]gv=([1-3])/.exec(location.search);if(m)n=+m[1]-1;}
  const css='.board-col{display:flex;flex-direction:column;gap:14px;min-width:0}'+
    '.gru{position:relative;display:flex;gap:14px;align-items:center;padding:14px 16px 14px 14px;border-radius:18px;text-decoration:none;color:#fff;'+
      'background:radial-gradient(120% 140% at 0 0,#3a1670 0,#1a1030 55%,#120d1f 100%);box-shadow:0 12px 30px #1a103040,inset 0 0 0 1px #5b2aa055;overflow:hidden}'+
    '.gru::after{content:"";position:absolute;right:-40px;top:-40px;width:160px;height:160px;border-radius:50%;background:radial-gradient(#a855f755,transparent 70%);pointer-events:none}'+
    '.gru-tag{position:absolute;top:8px;right:12px;font:600 10px/1 GRInter,Inter,Arial,sans-serif;letter-spacing:.04em;text-transform:uppercase;color:#cbb6ef;opacity:.8}'+
    '.gru-logo{flex:none;width:52px;height:56px;object-fit:contain}'+
    '.gru-txt{display:flex;flex-direction:column;gap:3px;min-width:0;flex:1}'+
    '.gru-brand{font:800 15px/1 GRInter,Inter,Arial,sans-serif;letter-spacing:.02em}.gru-brand em{font-style:normal;color:#b45cff}'+
    '.gru-txt small{font:600 12px/1.2 GRInter,Inter,Arial,sans-serif;color:#cbb6ef}'+
    '.gru-txt b{font:800 17px/1.2 GRInter,Inter,Arial,sans-serif;color:#fff;text-wrap:balance}'+
    '.gru-txt span.d{font:500 13px/1.35 GRInter,Inter,Arial,sans-serif;color:#ddd2f2;text-wrap:pretty}'+
    '.gru-cta{flex:none;align-self:center;display:inline-flex;align-items:center;gap:6px;padding:10px 14px;border-radius:12px;background:linear-gradient(135deg,#a855f7,#7c22d8);color:#fff;font:800 13px/1 GRInter,Inter,Arial,sans-serif;white-space:nowrap;box-shadow:0 6px 16px #7c22d855}'+
    'a.gru:hover .gru-cta{filter:brightness(1.1)}'+
    '@media (max-width:560px){.gru{flex-wrap:wrap;padding:14px;gap:10px 12px}.gru-logo{width:42px;height:46px}.gru-txt{flex:1 1 calc(100% - 60px)}.gru-txt b{font-size:16px}.gru-cta{flex:1 1 100%;justify-content:center;padding:11px 14px}}';
  /* 28.12 по слову автора: в самом талоне внизу маленькая подпись «При поддержке GRUVPN» (строка под штрихкодом, механизм GR_SPONSOR из ticket.js) */
  {const im=new Image();im.onload=()=>{try{window.GRApp&&GRApp.render();}catch(e){}};im.src='partners/gruvpn-sq-160.png'; // их значок приложения (квадрат), как в ветке magic
   window.GR_SPONSOR={name:'GRUVPN',parts:[['GRU',null],['VPN','#9b3df0']],label:'При поддержке ',img:im,inCard:true,story:false};}
  function put(){
    if(document.getElementById('gruAd'))return;
    const board=document.getElementById('tablo');if(!board||!board.parentNode)return;
    const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    const col=document.createElement('div');col.className='board-col';
    board.parentNode.insertBefore(col,board);
    const en=EN(),v=(en?ENV:RU)[n];
    const a=document.createElement(U?'a':'div');a.className='gru';a.id='gruAd';a.setAttribute('data-noi18n','');
    if(U){a.href=U;a.target='_blank';a.rel='sponsored noopener';const goal=()=>{try{window.ym&&ym(115237480,'reachGoal','promo_gruvpn',{variant:String(n+1),lang:EN()?'en':'ru',transport_type:'beacon'});}catch(e){}};a.addEventListener('click',goal);a.addEventListener('auxclick',e=>{if(e.button===1)goal();});try{let seen=false;const io=new IntersectionObserver(es=>{if(!seen&&es.some(x=>x.isIntersecting)){seen=true;io.disconnect();try{window.ym&&ym(115237480,'reachGoal','promo_gruvpn_view',{variant:String(n+1)});}catch(e){}}},{threshold:.5});io.observe(a);}catch(e){}}
    a.setAttribute('aria-label',(en?'Ad':'Реклама')+': GRUVPN');
    a.innerHTML='<span class="gru-tag">'+(en?'Ad':'Реклама')+'</span>'+
      '<img class="gru-logo" src="partners/gruvpn-shield-160.png" alt="" width="52" height="56">'+
      '<span class="gru-txt"><span class="gru-brand">GRU<em>VPN</em></span><small>'+v[0]+'</small><b>'+v[1]+'</b><span class="d">'+v[2]+'</span></span>'+
      '<span class="gru-cta">'+(en?'Try for 10 ₽':'Попробовать за 10 ₽')+' <span aria-hidden="true">→</span></span>';
    col.appendChild(a);col.appendChild(board);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',put);else put();
})();
