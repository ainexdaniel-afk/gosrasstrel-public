/* ---------- реклама Samovar VPN: блок под заголовком (пункт 2 прайса) ----------
   Тексты без обещаний про обход блокировок: скорость, стабильность, российские приложения, 3 дня бесплатно.
   Пока у рекламодателя нет ссылки (U пустая), на основном сайте блок не показывается вовсе;
   на тесте показывается без перехода. Вариант текста на тесте: ?sv=1..4 */
(function(){
  const U='https://t.me/samovarvpnbot?start=ad_10'; // ссылка от автора, как дал (Telegram-бот, заменена 22.12 ~17:07 МСК)
  const isTest=/gosrasstrel-test/.test(location.hostname);
  const LIVE=true; // включён на основном по слову автора 22.12; снимать только по его слову
  if(!isTest&&(!U||!LIVE))return;
  const V=[
    ['Последнее желание приговорённого','Чтобы перед расстрелом|не тормозил интернет'],
    ['Справка из окна № 2','В очереди 146 миллионов.|Самовар закипает быстрее'],
    ['Отсрочка приговора','Пока вас не вызвали к окну, попейте чаю из самовара'],
    ['Особая отметка в талоне','Расстреляют всех. А тормозить будет не у всех'],
  ];
  let n=0;if(isTest){const m=/[?&]sv=([1-4])/.exec(location.search);if(m)n=+m[1]-1;}
  const v=V[n];
  function put(){
    if(document.getElementById('svpn'))return;
    // 23.12 ~19:30 МСК по слову автора: Самовар опущен на место Amnezia (после задания дня), Amnezia поднят под заголовок; оба до 1 января
    const step=document.getElementById('prepStep');if(!step)return;
    const tag=U?'a':'div';
    const a=document.createElement(tag);a.className='svpn';a.id='svpn';
    if(U){a.href=U;a.target='_blank';a.rel='sponsored noopener';}
    a.setAttribute('aria-label','Реклама: Samovar VPN');
    a.innerHTML='<span class="svpn-tag">Реклама</span>'+
      '<img class="svpn-ava" src="partners/samovar-192.jpg" alt="" width="64" height="64">'+
      '<span class="svpn-txt"><small>'+v[0]+'</small><b>'+v[1].split('|').map((t,i)=>i?'<span class="svpn-l2"> '+t+'</span>':t).join('')+'</b>'+
      '<span class="svpn-sub"><em>Samovar VPN</em>: 2 года на рынке, 20+ серверов, безлимитный трафик, до 5 устройств. Российские приложения работают и с включённым VPN.</span></span>'+
      '<span class="svpn-btn">3 дня бесплатно <i aria-hidden="true">→</i></span>';
    step.after(a);
    if(U){const goal=()=>{try{if(window.ym)ym(115237480,'reachGoal','promo_samovar')}catch(e){}};
      a.addEventListener('click',goal);a.addEventListener('auxclick',e=>{if(e.button===1)goal();});}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',put);else put();
})();
