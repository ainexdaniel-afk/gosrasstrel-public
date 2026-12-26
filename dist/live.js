/* Госрасстрел — новинки 22.12: отсчёт до закрытия приёма, час особых талонов, битва городов, «приведи друга».
   На сервер уходят только счётчики: номер города, код друга и +1 к особым талонам. Имя, фото и талон остаются на устройстве.
   На тестовом сайте всё пишется в отдельную тестовую базу; время можно перемотать: ?gt=2026-12-22T19:59 (МСК). */
(function(){
'use strict';
const A=window.GRApp,GR=window.GR;if(!A||!GR)return;
const $=id=>document.getElementById(id);
const TEST=/gosrasstrel-test|localhost|127\.0\.0\.1/.test(location.hostname);
const QS=new URLSearchParams(location.search);
const BOOM=Date.UTC(2026,11,31,21,1); // 1 января 2027, 00:01 МСК
let OFF=0;{const m=/^(\d{4})-(\d\d)-(\d\d)T(\d\d):(\d\d)$/.exec(QS.get('gt')||'');if(TEST&&m)OFF=Date.UTC(+m[1],+m[2]-1,+m[3],+m[4]-3,+m[5])-Date.now();}
const now=()=>Date.now()+OFF;
const mskDay=t=>new Date(t+3*3600e3).toISOString().slice(0,10);
const mskAt=(day,h)=>Date.UTC(+day.slice(0,4),+day.slice(5,7)-1,+day.slice(8,10),h-3,0);
const API='/api/count';
const ls={get(k){try{return localStorage.getItem(k);}catch(e){return null;}},set(k,v){try{localStorage.setItem(k,v);}catch(e){}},del(k){try{localStorage.removeItem(k);}catch(e){}}};
const goal=g=>{try{if(window.ym)ym(115237480,'reachGoal',g);}catch(e){}};
function plural(n,a,b,c){n=Math.abs(n)%100;const m=n%10;return n>10&&n<20?c:m>1&&m<5?b:m===1?a:c;}
const two=n=>String(n).padStart(2,'0');
const spaced=n=>GR.spaced(n);
function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e;}

/* ---------- общение с сервером ---------- */
let STATE={cities:{},gold:0,day:null,refs:null,ex:0};
async function post(body){try{const r=await fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({x:1},TEST?{t:1}:{},body))});if(r.ok)take(await r.json());return r.ok;}catch(e){return false;}}
// общий рейтинг кэшируется на CDN (один адрес на всех); счётчик друзей — свой адрес, поэтому реже
async function pull(withRef){
  try{const p=A.S.pass;const ref=withRef&&p&&p.code?'&ref='+p.code.replace('-',''):'';
    const r=await fetch(API+'?x=1'+(TEST?'&t=1':'')+ref,{cache:'no-store'});if(r.ok)take(await r.json());}catch(e){}
}
function take(j){if(!j||typeof j!=='object')return;
  if(j.cities&&typeof j.cities==='object')STATE.cities=j.cities;
  if(typeof j.gold==='number'&&(!STATE.day||j.day===STATE.day||j.day>STATE.day)){STATE.gold=j.gold;STATE.day=j.day;if(typeof j.ex==='number')STATE.ex=j.ex;}
  if(typeof j.refs==='number')setRefs(j.refs);
  paintCities();paintCup();paintGold();}

/* ================= 1. Отсчёт до закрытия приёма ================= */
function closeInit(){
  const host=document.querySelector('.hero .cta');if(!host)return;
  const b=el('div','closecd');b.id='closeCd';b.setAttribute('role','timer');
  b.innerHTML='<small>Приём заявлений закроется через</small><div class="closecd-row">'+
    ['d','h','m','s'].map(k=>'<span><b id="cc_'+k+'">00</b><i id="cc_'+k+'l"></i></span>').join('')+'</div>';
  host.before(b);closeTick();
}
function closeTick(){
  const b=$('closeCd');if(!b)return;const ms=BOOM-now();
  if(ms<=0){b.hidden=true;return;}
  const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);
  const set=(k,v,l)=>{$('cc_'+k).textContent=two(v);$('cc_'+k+'l').textContent=l;};
  set('d',d,plural(d,'день','дня','дней'));set('h',h,plural(h,'час','часа','часов'));set('m',m,plural(m,'минута','минуты','минут'));set('s',s,plural(s,'секунда','секунды','секунд'));
  b.setAttribute('aria-label','До закрытия приёма '+d+' '+plural(d,'день','дня','дней')+' '+h+' ч '+m+' мин');
}

/* ================= 2. Час особых талонов: каждый вечер 20:00–21:00 МСК, с 22 по 31 декабря ================= */
const G_FIRST='2026-12-22',G_LAST='2026-12-31',G_H=20;
/* 23.12, по слову автора: вместо часа особых талонов VIP-пропуск на воскрешение 7 января,
   всем целые сутки, с 10:00 МСК 23.12 до 10:00 МСК 24.12. */
const RES={'2026-12-23':{h:4,len:30,end:BOOM}}; // 23.12 04:17 МСК по слову автора: включили сразу. 23.12 ~20:50 МСК по слову автора: 24.12 ничего не выключаем, раздача идёт как есть до 1 января
window.GR_RES=RES;
function goldPhase(){
  const t=now(),day=mskDay(t);
  for(const d in RES){const st=mskAt(d,RES[d].h),en=RES[d].end||st+RES[d].len*36e5;if(t>=st&&t<en)return {ph:'live',end:en,day:d,res:true};}
  if(day<G_FIRST){return {ph:'before',next:mskAt(G_FIRST,G_H),day:G_FIRST};}
  if(day>G_LAST)return {ph:'off'};
  if(RES[day]&&t<mskAt(day,RES[day].h))return {ph:'before',next:mskAt(day,RES[day].h),day,res:true};
  const st=mskAt(day,G_H),en=st+36e5;
  if(t<st)return {ph:'before',next:st,day};
  if(t<en)return {ph:'live',end:en,day};
  if(day<G_LAST){const nd=mskDay(st+864e5);if(RES[nd])return {ph:'after',next:mskAt(nd,RES[nd].h),day,resNext:true};return {ph:'after',next:mskAt(nd,G_H),day};}
  return {ph:'over',day};
}
function hms(ms){ms=Math.max(0,ms);const h=Math.floor(ms/36e5),m=Math.floor(ms%36e5/6e4),s=Math.floor(ms%6e4/1e3);return (h?h+':':'')+two(m)+':'+two(s);}
function goldInit(){
  const hero=document.querySelector('section.hero');if(!hero)return;
  const s=el('section','wrap goldhr');s.id='goldHour';s.setAttribute('aria-label','Час особых талонов');
  s.innerHTML='<div class="goldhr-in" id="ghBox"><span class="goldhr-ico" aria-hidden="true">★</span>'+
    '<div class="goldhr-txt"><small id="ghTag"></small><b id="ghTitle"></b><span id="ghSub"></span>'+
    '<div class="ghvote" id="ghVote" hidden><div class="ghvote-h"><span>Итоги выборов</span><em>явка 146%</em></div>'+
    '<div class="ghvote-bar" aria-hidden="true"><i id="ghVoteR"></i><i id="ghVoteE"></i></div>'+
    '<div class="ghvote-l"><span>😇 Воскреснуть <b id="ghVoteRn"></b></span><span>💀 На расстрел <b id="ghVoteEn"></b></span></div></div></div>'+
    '<div class="goldhr-side"><div class="goldhr-cd"><small id="ghCdL"></small><b id="ghCd"></b></div><button class="btn goldhr-btn" type="button" id="ghBtn" hidden></button></div></div>';
  hero.after(s);
  $('ghBtn').addEventListener('click',goldAction);
  paintGold();
}
let lastPh=null;
/* 23.12, по слову автора: живой счётчик «воскреснуть или на расстрел». Голос устройства = его текущий выбор:
   при «Нет, всё равно на расстрел» шлём +1, при «Передумал» -1, поэтому переключения туда-обратно счёт не накручивают. */
function voteTally(n){const v=$('ghVote');if(!v)return;const ex=Math.min(STATE.ex||0,n),rs=Math.max(0,n-ex);
  if(n<=0){v.hidden=true;return;}v.hidden=false;const pr=Math.round(rs*100/n);
  $('ghVoteR').style.width=pr+'%';$('ghVoteE').style.width=(100-pr)+'%';
  $('ghVoteRn').textContent=spaced(rs)+' · '+pr+'%';$('ghVoteEn').textContent=spaced(ex)+' · '+(100-pr)+'%';}
let exBusy=false;
function exSync(){const P=goldPhase();if(P.ph!=='live'||!P.res||exBusy)return;
  const p=A.S.pass,k='gr-ex-'+P.day;let have='0';try{have=localStorage.getItem(k)==='1'?'1':'0';}catch(e){return;}
  const want=p&&p.gold===P.day&&p.nores?'1':'0';if(want===have)return;
  exBusy=true;fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({x:1},TEST?{t:1}:{},{ex:want==='1'?1:-1}))})
    .then(r=>r.ok?r.json():null).then(j=>{if(j&&j.got&&j.got.ex){try{localStorage.setItem(k,want);}catch(e){}}if(j)take(j);})
    .catch(()=>{}).finally(()=>{setTimeout(()=>{exBusy=false;},3000);});}
/* нимбы у персонажей только пока у человека пропуск на воскрешение; после «Нет, всё равно хочу на расстрел» — обычные (23.12, по слову автора) */
function haloSync(P){P=P||goldPhase();const p=A.S.pass;const no=p?!!p.nores:!!A.S.nores;document.body.classList.toggle('res-on',P.ph==='live'&&!!P.res&&!no);}
function paintGold(){
  const box=$('ghBox');if(!box)return;const P=goldPhase(),p=A.S.pass,t=now();
  haloSync(P);{const v=$('ghVote');if(v&&!(P.ph==='live'&&P.res))v.hidden=true;}
  if(P.ph==='off'||P.ph==='over'){$('goldHour').hidden=true;return;}
  $('goldHour').hidden=false;box.classList.toggle('live',P.ph==='live');box.classList.remove('res');
  const n=STATE.day===P.day?STATE.gold:0;
  const btn=$('ghBtn');btn.hidden=true;
  if(P.res||P.resNext){
    box.classList.add('res');
    if(P.ph==='live'){
      $('ghTag').textContent='Идёт раздача · до 1 января';
      $('ghTitle').textContent='VIP-пропуск на воскрешение 7 января';
      $('ghSub').textContent=(n>0?'Уже выдано: '+spaced(n)+' '+plural(n,'пропуск','пропуска','пропусков')+'. ':'')+'Сегодня всем и весь день. Выберите страну, где воскреснете, и её флаг встанет на пропуск. В России тоже можно. Сомнительно, но окей.';
      if(P.end-t>864e5){$('ghCdL').textContent='раздача идёт до';$('ghCd').textContent='1 января';}else{$('ghCdL').textContent='до конца раздачи';$('ghCd').textContent=hms(P.end-t);}voteTally(n);
      btn.hidden=false;btn.textContent=!p?'Получить пропуск на воскрешение':goldNow(p)?'Поделиться пропуском':'Получить пропуск на воскрешение';
    }else{
      $('ghTag').textContent=P.ph==='before'?'Сегодня с 10:00 МСК':'Завтра с 10:00 МСК';
      $('ghTitle').textContent='VIP-пропуск на воскрешение 7 января';
      $('ghSub').textContent='Целые сутки, с 10:00 до 10:00 МСК, раздаём всем VIP-пропуск на воскрешение. Страну выбираете сами: Италия, Грузия, Бали или Россия. Мёртвые встанут в один ряд с живыми, а вы встанете первым.';
      $('ghCdL').textContent='до раздачи';$('ghCd').textContent=hms(P.next-t);
    }
  }else if(P.ph==='before'){
    $('ghTag').textContent=P.day===mskDay(t)?'Сегодня в 20:00 МСК':'С 22 декабря, каждый вечер в 20:00 МСК';
    $('ghTitle').textContent='Час особых талонов';
    $('ghSub').textContent='Один час окно № 1 работает без очереди. Всем, кто зайдёт, выдаём VIP-пропуск, 5 дизайнов на выбор. Перед вами останется только кот из МФЦ.';
    $('ghCdL').textContent='до раздачи';$('ghCd').textContent=hms(P.next-t);
  }else if(P.ph==='live'){
    $('ghTag').textContent='Идёт раздача · до 21:00 МСК';
    $('ghTitle').textContent='Раздаём особые талоны вне очереди';
    $('ghSub').textContent=(n>0?'За вечер выдано: '+spaced(n)+' '+plural(n,'талон','талона','талонов')+'. ':'')+'Окно № 1 открыто только этот час. VIP-пропуск, 5 дизайнов на выбор.';
    $('ghCdL').textContent='до конца';$('ghCd').textContent=hms(P.end-t);
    btn.hidden=false;btn.textContent=!p?'Получить талон без очереди':goldNow(p)?'Поделиться VIP-пропуском':'Сделать мой талон особым';
  }else{
    $('ghTag').textContent='Раздача на сегодня окончена';
    $('ghTitle').textContent='Следующая раздача завтра в 20:00 МСК';
    $('ghSub').textContent=(n>0?'Сегодня выдано '+spaced(n)+' '+plural(n,'особый талон','особых талона','особых талонов')+'. ':'')+'Приходите завтра вечером: окно № 1 откроется на час, VIP-пропуск выдадут снова.';
    $('ghCdL').textContent='до раздачи';$('ghCd').textContent=hms(P.next-t);
  }
  if(lastPh!==P.ph){const was=lastPh;lastPh=P.ph;if(P.ph==='live')pull(false);if(was!==null)A.render();}
}
function makeGold(pass){const P=goldPhase();if(P.ph!=='live'||!pass||pass.gold===P.day)return false;pass.gold=P.day;return true;}
/* VIP виден только в час раздачи: после 21:00 МСК талон снова обычный (по слову автора 22.12) */
function goldNow(p){const P=goldPhase();return !!(p&&P.ph==='live'&&p.gold===P.day&&!(P.res&&p.nores));}
window.GR_goldDay=function(){const P=goldPhase();return P.ph==='live'?P.day:null;};
function goldAction(){
  const P=goldPhase();if(P.ph!=='live')return;const p=A.S.pass;
  if(!p){A.book();return;}
  if(goldNow(p)){A.share();return;}
  if(P.res&&p.nores){p.nores=false;A.S.nores=false;p.gold=P.day;A.save();A.render();paintGold();$('previewCard').scrollIntoView({block:'start'});A.toast('Пропуск на воскрешение снова ваш. 7 января без очереди.');return;}
  if(makeGold(p)){A.save();A.render();goal('gold_claim');STATE.gold++;post({gold:1});paintGold();$('previewCard').scrollIntoView({block:'start'});A.toast(P.res?'Готово! Выберите свой пропуск на воскрешение':'Готово! Выберите свой VIP-пропуск');}
}

/* 23.12 по слову автора: в день воскрешения у всех, у кого талон уже был, сразу пропуск на воскрешение.
   Обычный талон только если сам нажал «Нет, всё равно хочу на расстрел» (nores). */
function autoRes(){const P=goldPhase();const p=A.S.pass;if(P.ph!=='live'||!P.res||!p||p.nores||p.gold===P.day)return false;
  if(!makeGold(p))return false;A.save();goal('gold_claim');STATE.gold++;post({gold:1});return true;}

/* ================= 3. Битва городов ================= */
// Номер города хранится на сервере, поэтому первые 38 (до «Другой город») не трогать, новые только в конец (до 200).
// В списке на сайте города показываются по странам и по алфавиту, номер от порядка показа не зависит.
const CITIES=['Москва','Санкт-Петербург','Новосибирск','Екатеринбург','Казань','Нижний Новгород','Красноярск','Челябинск','Самара','Уфа','Ростов-на-Дону','Краснодар','Омск','Воронеж','Пермь','Волгоград','Саратов','Тюмень','Тольятти','Ижевск','Барнаул','Иркутск','Хабаровск','Владивосток','Ярославль','Томск','Оренбург','Кемерово','Калининград','Сочи','Минск','Алматы','Астана','Бишкек','Ташкент','Тбилиси','Ереван','Другой город',
  // 22.12: добавлены по просьбе людей, не нашедших свой город
  'Ульяновск','Махачкала','Новокузнецк','Рязань','Набережные Челны','Астрахань','Киров','Пенза','Балашиха','Липецк','Чебоксары','Тула','Ставрополь','Курск','Улан-Удэ','Тверь','Магнитогорск','Иваново','Брянск','Белгород','Сургут','Владимир','Чита','Архангельск','Нижний Тагил','Калуга','Смоленск','Волжский','Якутск','Саранск','Череповец','Курган','Вологда','Орёл','Владикавказ','Подольск','Грозный','Мурманск','Тамбов','Стерлитамак','Петрозаводск','Кострома','Нижневартовск','Новороссийск','Йошкар-Ола','Химки','Таганрог','Сыктывкар','Нальчик','Шахты','Дзержинск','Братск','Орск','Ангарск','Энгельс','Благовещенск','Великий Новгород','Псков','Мытищи','Королёв','Люберцы','Южно-Сахалинск','Петропавловск-Камчатский','Норильск','Старый Оскол','Абакан','Ханты-Мансийск','Новый Уренгой','Магадан','Майкоп','Элиста','Кызыл','Северодвинск','Армавир','Сызрань','Златоуст','Каменск-Уральский','Обнинск','Подмосковье','Ленинградская область',
  'Шымкент','Караганда','Актобе','Тараз','Павлодар','Усть-Каменогорск','Семей','Атырау','Костанай','Кызылорда','Уральск','Петропавловск','Актау','Туркестан','Талдыкорган','Кокшетау','Экибастуз',
  'Гомель','Могилёв','Витебск','Гродно','Брест',
  'Баку','Кишинёв','Душанбе','Ош','Самарканд','Батуми','Рига','Таллин','Вильнюс','Белград','Стамбул','Дубай','Берлин','Прага','Варшава','Тель-Авив','Лимассол',
  // 23.12 по слову автора: отдельным заголовком, без страны
  'Крым и Севастополь'];
const OTHER=37;
const KZ=['Алматы','Астана','Шымкент','Караганда','Актобе','Тараз','Павлодар','Усть-Каменогорск','Семей','Атырау','Костанай','Кызылорда','Уральск','Петропавловск','Актау','Туркестан','Талдыкорган','Кокшетау','Экибастуз'];
const BY=['Минск','Гомель','Могилёв','Витебск','Гродно','Брест'];
const CRIMEA=['Крым и Севастополь'];
const ABROAD=['Бишкек','Ташкент','Тбилиси','Ереван','Баку','Кишинёв','Душанбе','Ош','Самарканд','Батуми','Рига','Таллин','Вильнюс','Белград','Стамбул','Дубай','Берлин','Прага','Варшава','Тель-Авив','Лимассол'];
function cityGroups(){const idx=c=>CITIES.indexOf(c),abc=(a,b)=>a.localeCompare(b,'ru');
  const ru=CITIES.filter((c,i)=>i!==OTHER&&!KZ.includes(c)&&!BY.includes(c)&&!ABROAD.includes(c)&&!CRIMEA.includes(c));
  const top=['Москва','Санкт-Петербург','Подмосковье','Ленинградская область'];
  return [['Россия',top.concat(ru.filter(c=>!top.includes(c)).sort(abc))],['Крым и Севастополь',CRIMEA],['Казахстан',KZ.slice().sort(abc)],['Беларусь',BY.slice().sort(abc)],['Другие страны',ABROAD.slice().sort(abc)]].map(([g,l])=>[g,l.map(idx).filter(i=>i>=0)]);}
const myCity=()=>{const v=ls.get('gr-city');const i=v==null||v===''?-1:+v;return i>=0&&i<CITIES.length?i:-1;};
// голос за «Моего города нет в списке» не запирает выбор: после пополнения списка можно один раз выбрать свой город
const votedRaw=()=>{const v=ls.get('gr-city-voted');return v!=null&&v!==''&&+v>=0?+v:-1;};
const voted=()=>{const v=votedRaw();return v>=0&&v!==OTHER;};
function options(sel,first){sel.innerHTML='';const o=el('option');o.value='';o.textContent=first;sel.append(o);
  cityGroups().forEach(([g,ids])=>{const og=el('optgroup');og.label=g;ids.forEach(i=>{const x=el('option');x.value=i;x.textContent=CITIES[i];og.append(x);});sel.append(og);});
  const x=el('option');x.value=OTHER;x.textContent='Моего города нет в списке';sel.append(x);}
function setCity(i,quiet){if(i>=0)ls.set('gr-city',String(i));else ls.del('gr-city');A.S.city=i>=0&&i!==OTHER?CITIES[i]:'';syncCity();if(!quiet)A.render();}
function syncCity(){const i=myCity(),v=voted();['cityInput','cityVote'].forEach(id=>{const s=$(id);if(!s)return;s.value=i>=0?String(i):'';s.disabled=v;});
  const b=$('cityBtn');if(b){b.disabled=v||myCity()<0||(myCity()===OTHER&&votedRaw()===OTHER);b.textContent=v?'Голос учтён ✓':'Отдать голос';}
  const h=$('cityHint');if(h)h.textContent=v?'Голос за ваш город учтён. Один голос с устройства, сменить нельзя.':votedRaw()===OTHER?'Мы добавили больше городов. Найдите свой и отдайте голос.':'Город попадёт в талон и в битву городов. Один голос с устройства.';}
function vote(){const i=myCity();if(i<0||voted()||(i===OTHER&&votedRaw()===OTHER))return null;ls.set('gr-city-voted',String(i));const c='c'+i;STATE.cities[c]=(STATE.cities[c]||0)+1;goal('city_vote');syncCity();paintCities();return i;}
function citiesInit(){
  // поле в форме талона
  const fields=document.querySelector('#form .fields');
  if(fields){const nm=$('nameInput');const lab=el('label');lab.innerHTML='Ваш город';const s=el('select');s.id='cityInput';options(s,'Не скажу');lab.append(s);
    (nm&&nm.parentElement.parentElement===fields?nm.parentElement:fields.firstElementChild).after(lab);
    const r=$('reasonInput');if(r&&r.parentElement)r.parentElement.classList.add('f-wide');
    s.addEventListener('change',()=>setCity(s.value===''?-1:+s.value));}
  // секция битвы (в волшебной версии вместо неё Кубок огня)
  if(window.GR_MAGIC){setCity(myCity(),true);cupInit();return;}
  const two=document.querySelector('section.two');if(!two)return;
  const sec=el('section','wrap battle');sec.id='goroda';
  sec.innerHTML='<div class="card battle-card"><div class="battle-head"><div><span class="pill"><i></i>Живой рейтинг</span><h2>Битва городов</h2><p class="muted">Какой город сильнее всех хочет 1 января? Выберите свой и поднимите его в рейтинге.</p></div>'+
    '<div class="battle-vote"><label class="sr-only" for="cityVote">Ваш город</label><select id="cityVote"></select><button class="btn primary" type="button" id="cityBtn">Отдать голос</button><small class="muted" id="cityHint"></small></div></div>'+
    '<ol class="battle-list" id="cityList"></ol><p class="battle-me" id="cityMe" hidden></p></div>';
  two.before(sec);
  options($('cityVote'),'Выберите город');
  $('cityVote').addEventListener('change',e=>setCity(e.target.value===''?-1:+e.target.value));
  $('cityBtn').addEventListener('click',()=>{const i=vote();if(i==null)return;post({city:i});A.toast('Голос за '+CITIES[i]+' учтён');});
  setCity(myCity(),true);paintCities();
  dudTop($('cityList'),document.documentElement.lang==='en');
}
/* 26.12 по слову автора: Дудинка на золотом месте над рейтингом, «заморожено», ссылка на фонд «Территория добра». Не голосуется, остальные города не трогает. */
function dudTop(before,en){if(!before||document.getElementById('dudTop'))return;const d=el('div','dud-top');d.id='dudTop';d.dataset.noi18n='1';
  d.innerHTML='<span class="dud-ic" aria-hidden="true">❄</span><span class="dud-tx"><span class="dud-h"><b>'+(en?'Dudinka':'Дудинка')+'</b><span class="dud-badge">'+(en?'Frozen':'Заморожено')+'</span></span><small>'+(en?'126 buildings without heating since 22 December. Not a joke.':'С 22 декабря 126 домов без тепла. Это не шутка.')+'</small></span>'+
    '<a class="dud-btn" href="https://t-dobra.ru" target="_blank" rel="noopener">'+(en?'Help the fund':'Помочь фонду')+' →</a>';
  d.querySelector('.dud-btn').addEventListener('click',()=>goal('dudinka_fund'));before.before(d);}
/* 25.12 по слову автора: в волшебной версии вместо битвы городов Кубок огня. Голосуют за факультеты и школы магии.
   Голоса лежат на сервере под номерами 180–189 (199 занят Азкабаном) того же счётчика, города туда не добавлять (сейчас городов 158). Обычный сайт их не показывает. */
const CUP=[['Очередиффиндор','Queuendor','an_lion'],['Квитанцевран','Billenclaw','an_eagle'],['Ждуффендуй','Waitlepuff','an_badger'],['Ставкерин','Ratherin','an_snake'],
  ['Шармбатон','Beauxbatons','an_beaux'],['Дурмстранг','Durmstrang','an_durm'],['Ильверморни','Ilvermorny','an_ilver'],['Кастелобрушу','Castelobruxo','an_castelo'],['Махотокоро','Mahoutokoro','an_mahou'],['Уагаду','Uagadou','an_uagadou']];
const CUP0=180,CEN=()=>document.documentElement.lang==='en';
const cupVoted=()=>{const v=ls.get('gr-cup-voted');return v!=null&&v!==''&&+v>=0&&+v<CUP.length?+v:-1;};
function cupInit(){
  const two=document.querySelector('section.two');if(!two)return;const en=CEN();
  const st=el('style');st.textContent='.cup-grid{list-style:none;margin:18px 0 0;padding:0;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}'+
    '.cup-grid button{width:100%;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px 6px 10px;border-radius:16px;border:1.5px solid rgba(60,40,120,.16);background:rgba(60,40,120,.04);color:inherit;font:inherit;cursor:pointer;position:relative}'+
    '.cup-grid button:hover:not(:disabled){transform:translateY(-1px);background:rgba(60,40,120,.08)}.cup-grid button:disabled{cursor:default}'+
    '.cup-grid canvas{width:64px;height:64px;display:block}.cup-grid b{font-size:14px;line-height:1.2;text-align:center;min-height:2.4em;display:flex;align-items:center}'+
    '.cup-grid small{font-size:12px;opacity:.8}.cup-grid i{display:block;width:100%;height:6px;border-radius:3px;background:rgba(60,40,120,.12);overflow:hidden}.cup-grid i::after{content:"";display:block;height:100%;width:var(--w,0%);background:linear-gradient(90deg,#ffd76a,#ff9a3a)}'+
    '.cup-grid .me{border-color:#d9a43a;background:rgba(255,214,110,.18);box-shadow:0 0 0 3px rgba(217,164,58,.2)}.cup-grid .cuplead::before{content:"🏆";position:absolute;top:6px;right:8px;font-size:15px}'+
    '.cup-head{display:flex;gap:16px;align-items:center}.cup-head canvas{width:84px;height:84px;flex:none;border-radius:18px}'+
    '@media(max-width:820px){.cup-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:480px){.cup-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.cup-head{flex-direction:column;align-items:flex-start;gap:10px}.cup-head canvas{width:60px;height:60px;border-radius:14px}}';
  document.head.append(st);
  const sec=el('section','wrap battle');sec.id='goroda';
  sec.innerHTML='<div class="card battle-card"><div class="cup-head"><canvas width="168" height="168" aria-hidden="true" id="cupArt"></canvas><div><span class="pill"><i></i>'+(en?'Live ranking':'Живой рейтинг')+'</span><h2>'+(en?'The Goblet of Fire':'Кубок огня')+'</h2>'+
    '<p class="muted">'+(en?'Which house or school of magic wants January 1 the most? Tap yours to drop its name into the Goblet. One vote per device.':'Какой факультет или школа магии сильнее всех ждёт 1 января? Нажмите на свой, и его имя полетит в Кубок. Один голос с устройства.')+'</p></div></div>'+
    '<ul class="cup-grid" id="cupList"></ul><p class="battle-me" id="cupMe" hidden></p></div>';
  two.before(sec);
  try{if(window.GR_PLACE_ART)window.GR_PLACE_ART($('cupArt'),'mg_goblet',{clean:true});}catch(e){}
  const list=$('cupList');
  CUP.forEach((c,i)=>{const li=el('li');const b=el('button');b.type='button';b.dataset.i=i;b.innerHTML='<canvas width="128" height="128" aria-hidden="true"></canvas><b></b><small></small><i></i>';
    b.querySelector('b').textContent=en?c[1]:c[0];li.append(b);list.append(li);try{if(window.GR_PLACE_ART)window.GR_PLACE_ART(b.querySelector('canvas'),c[2],{});}catch(e){}
    b.addEventListener('click',()=>{if(cupVoted()>=0)return;ls.set('gr-cup-voted',String(i));const k='c'+(CUP0+i);STATE.cities[k]=(STATE.cities[k]||0)+1;goal('cup_vote');post({city:CUP0+i});
      A.toast(en?'Your vote for '+c[1]+' went into the Goblet':'Голос за '+c[0]+' брошен в Кубок огня');paintCup();});});
  dudTop(list,en);
  paintCup();}
function paintCup(){const list=$('cupList');if(!list)return;const en=CEN(),me=cupVoted();
  const n=CUP.map((c,i)=>Math.max(0,Number(STATE.cities['c'+(CUP0+i)])||0)),top=Math.max(1,...n),lead=n.some(x=>x>0)?n.indexOf(Math.max(...n)):-1;
  list.querySelectorAll('button').forEach(b=>{const i=+b.dataset.i;b.disabled=me>=0;b.classList.toggle('me',i===me);b.classList.toggle('cuplead',i===lead);
    b.querySelector('small').textContent=spaced(n[i])+' '+(en?(n[i]===1?'vote':'votes'):plural(n[i],'голос','голоса','голосов'));b.querySelector('i').style.setProperty('--w',(n[i]?Math.max(4,n[i]/top*100):0)+'%');
    b.setAttribute('aria-label',(en?CUP[i][1]:CUP[i][0])+', '+b.querySelector('small').textContent+(i===me?(en?', your vote':', ваш голос'):''));});
  const mp=$('cupMe');if(me>=0){mp.hidden=false;mp.textContent=en?'Your vote for '+CUP[me][1]+' is in the Goblet. One vote per device.':'Ваш голос за '+CUP[me][0]+' уже в Кубке. Один голос с устройства, сменить нельзя.';}else mp.hidden=true;}
function paintCities(){
  const list=$('cityList');if(!list)return;
  const rows=CITIES.map((c,i)=>({c,i,n:Math.max(0,Number(STATE.cities['c'+i])||0)})).filter(x=>x.i!==OTHER&&x.n>0).sort((a,b)=>b.n-a.n||a.i-b.i);
  const tot=rows.reduce((a,x)=>a+x.n,0),top=rows[0]?rows[0].n:1,me=myCity();
  list.innerHTML='';
  if(!rows.length){const li=el('li','battle-empty');li.textContent='Битва только началась. Первые голоса решают, кто окажется наверху.';list.append(li);}
  rows.slice(0,10).forEach((x,k)=>{const li=el('li',x.i===me?'me':'');li.innerHTML='<em></em><span></span><b></b><i></i>';
    li.children[0].textContent=k+1;li.children[1].textContent=x.c+(x.i===me?' · ваш город':'');li.children[2].textContent=spaced(x.n)+' '+plural(x.n,'голос','голоса','голосов');
    li.children[3].style.setProperty('--w',Math.max(3,x.n/top*100)+'%');list.append(li);});
  const mp=$('cityMe');const pos=rows.findIndex(x=>x.i===me);
  if(me>=0&&me!==OTHER&&pos>=10){mp.hidden=false;mp.textContent='Ваш город: '+CITIES[me]+', '+(pos+1)+' место. Позовите земляков, чтобы попасть в десятку.';}
  else if(me>=0&&me!==OTHER&&pos<0&&voted()){mp.hidden=false;mp.textContent='Ваш голос за '+CITIES[me]+' учтён. Он появится в рейтинге через несколько секунд.';}
  else mp.hidden=true;
  if(tot)list.setAttribute('aria-label','Рейтинг городов, всего голосов: '+tot);
}

/* ================= 4. Приведи друга ================= */
const REFRE=/^[2-9A-HJ-NP-Z]{8}$/;
function refInit(){
  const r=(QS.get('ref')||'').toUpperCase();
  if(QS.has('ref')){try{const u=new URL(location.href);u.searchParams.delete('ref');history.replaceState(null,'',u.pathname+u.search+u.hash);}catch(e){}}
  const own=A.S.pass&&A.S.pass.code?A.S.pass.code.replace('-',''):'';
  if(REFRE.test(r)&&r!==own&&!A.S.pass&&!ls.get('gr-ref-sent')){ls.set('gr-ref-from',r);setTimeout(()=>A.toast('Вас позвал друг. Получите талон, и он продвинется в очереди'),1200);}
  // блок в результате талона
  const res=$('result');if(!res)return;
  const b=el('div','refbox');b.id='refBox';
  b.innerHTML='<i class="refic" aria-hidden="true">×2</i><div class="reftx"><b>Приведи друга и продвинься в очереди</b><span>Каждый друг, который получит талон по вашей ссылке, сокращает очередь перед вами вдвое.</span></div>'+
    '<div class="refrow"><button class="btn dark" type="button" id="refCopy"><svg class="ic" viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="8.5" width="11" height="11" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M15.5 5.5V5a1.5 1.5 0 0 0-1.5-1.5H6A1.5 1.5 0 0 0 4.5 5v8A1.5 1.5 0 0 0 6 14.5h.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>Скопировать мою ссылку</button><span class="refcount" id="refCount"></span></div>';
  const soc=res.querySelector('.socials');(soc||res.firstElementChild).after(b);
  $('refCopy').addEventListener('click',async()=>{const u=A.myUrl();goal('ref_copy');try{await navigator.clipboard.writeText(A.shareText()+' '+u);A.toast('Ссылка для друга скопирована');}catch(e){A.toast(u);}});
  paintRefs();
}
function setRefs(n){const p=A.S.pass;if(!p||!isFinite(n)||n<0)return;n=Math.floor(n);if((p.refs||0)===n){paintRefs();return;}const up=n>(p.refs||0)&&p.refs!=null;p.refs=n;A.save();A.render();paintRefs();if(up)A.toast('Друг получил талон по вашей ссылке. Вы продвинулись!');}
window.GR_paintRefs=()=>{haloSync();paintRefs();exSync();}; // 23.12: строка «Перед вами» обновляется при каждой перерисовке талона
function paintRefs(){
  const c=$('refCount');if(!c)return;const p=A.S.pass;if(!p){c.textContent='';return;}
  const n=p.refs||0;const t=A.current();
  if(!n){c.textContent='Друзей пока нет. Перед вами '+spaced(t.ahead)+' чел.';return;}
  c.textContent='Друзей: '+n+'. '+(goldNow(p)?'Вы и так вне очереди, но друзьям тоже нужно.':'Перед вами было '+spaced(Number(p.ahead)||0)+', стало '+spaced(t.ahead)+' чел.');
}

/* ================= новый талон и «Сохранить изменения» ================= */
window.GR_onBook=function(pass,isNew){
  const body={};
  if(isNew&&makeGold(pass)){body.gold=1;STATE.gold++;goal('gold_claim');}
  if(isNew){const r=ls.get('gr-ref-from');if(r&&REFRE.test(r)&&r!==String(pass.code||'').replace('-','')&&!ls.get('gr-ref-sent')){body.ref=r;ls.set('gr-ref-sent','1');ls.del('gr-ref-from');}}
  const c=vote();if(c!=null)body.city=c;
  if(Object.keys(body).length)setTimeout(()=>post(body),0);
  setTimeout(()=>{paintGold();paintRefs();},50);
};

/* ================= запуск ================= */
function init(){
  const ci=myCity();A.S.city=ci>=0&&ci!==OTHER?CITIES[ci]:'';
  closeInit();goldInit();citiesInit();refInit();autoRes();A.render();paintGold();
  pull(true);setInterval(()=>{if(!document.hidden)pull(false);},30000);setInterval(()=>{if(!document.hidden&&A.S.pass)pull(true);},120000);
  setInterval(()=>{closeTick();if(autoRes())A.render();paintGold();exSync();},1000);
}
init();
})();
