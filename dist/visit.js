/* Заходы за всё время, одно правило для всех страниц: заход считается при открытии и при возвращении в открытую вкладку, если до этого было больше 30 минут тишины.
   Метка gr-visit общая: главная, Стена и «Память» подряд это один заход. Тишина считается от ухода со страницы. На сервер уходит только «+1», без данных о человеке.
   Тест основной счётчик не накручивает (стенды с GR_LAB показывают запрос на экране и не отправляют). */
(function(){
var K='gr-visit',PAUSE=18e5,done=null,on=false;
function day(t){return new Date(t+3*3600e3).toISOString().slice(0,10);}
function get(){try{return JSON.parse(localStorage.getItem(K)||'null');}catch(e){return null;}}
function set(v){try{localStorage.setItem(K,JSON.stringify(v));}catch(e){}}
function hit(){
  if(/gosrasstrel-test/.test(location.hostname)&&!window.GR_LAB)return;
  var v=get(),now=Date.now(),fresh=v&&v.d===day(now)&&now-v.t<PAUSE;
  set({d:day(now),t:now});if(fresh)return;
  fetch('/api/count',{method:'POST',headers:{'Content-Type':'application/json'},body:'{"visit":1}'}).then(function(r){return r.ok?r.json():null;}).then(function(j){if(j&&done)done(j);}).catch(function(){});
}
function away(){var v=get();if(v&&v.d){v.t=Date.now();set(v);}}
window.GRVisit=function(cb){
  done=cb||null;if(on)return;on=true;
  if(!document.hidden)hit();
  document.addEventListener('visibilitychange',function(){if(document.hidden)away();else hit();});
  addEventListener('pagehide',away);
  addEventListener('pageshow',function(e){if(e.persisted&&!document.hidden)hit();});
};
})();
