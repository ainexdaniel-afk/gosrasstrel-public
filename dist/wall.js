/* Стена госрасстрела: чат из стикеров и гифок. Свои записи справа, чужие слева, новые снизу, обновляется сама. Сервер: functions/wall.js */
(function(){
'use strict';
var W=window.GRWall,TEST=/gosrasstrel-test|localhost|127\.0\.0\.1/.test(location.hostname),T=TEST?'&t=1':'',API='/api/wall',MAX=3;
var $=function(id){return document.getElementById(id);};
function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}
function btn(c,h,l,f){var b=el('button',c);b.type='button';if(h!=null)b.innerHTML=h;if(l){b.setAttribute('aria-label',l);b.title=l;}b.onclick=f;return b;}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}return null;}
function js(k,d){try{return JSON.parse(ls(k))||d;}catch(e){return d;}}
var pick=function(a){return a[Math.floor(Math.random()*a.length)];};
var svg=function(d){return '<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';};
var IC={stk:'<path d="M20 12.5V8a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h4.5z"/><path d="M12.5 20c0-5 2.5-7.5 7.5-7.5"/>',gif:'<rect x="2.5" y="5" width="19" height="14" rx="3.5"/><path d="M10 10a2.4 2.4 0 1 0 .2 3.6V12H8.7M13 9.5v5M16 14.5v-5h2.6M16 12h2"/>',nar:'<circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 19.5c.6-4 3-5.5 6.5-5.5s5.9 1.5 6.5 5.5M16 5.3a3.3 3.3 0 0 1 0 6.4M18 14.4c2 .7 3.2 2.3 3.5 5.1"/>',
  find:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m20 20-4.8-4.8"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',re:'<path d="M10 8 5 13l5 5M5 13h9a5 5 0 0 0 5-5V6"/>',heart:'<path d="M12 21C5 15.5 2.5 12 2.5 8.3 2.5 5.3 4.8 3.5 7.2 3.5c2 0 3.7 1.1 4.8 3 1.1-1.9 2.8-3 4.8-3 2.4 0 4.7 1.8 4.7 4.8 0 3.7-2.5 7.2-9.5 12.7z"/>',note:'<path d="M9 18V5l11-2v13"/><circle cx="6.2" cy="18" r="2.8"/><circle cx="17.2" cy="16" r="2.8"/>',ok:'<path d="M5 12.5l5 5L19.5 7"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6.500V12l3.500 2"/>',smile:'<circle cx="12" cy="12" r="9.5"/><path d="M8 14.5q4 4 8 0M9 9.5v.1M15 9.5v.1"/>'};
var dev=ls('gr-wall-dev');if(!/^[A-Za-z0-9]{16,40}$/.test(dev||'')){dev='';var rb=new Uint8Array(24);crypto.getRandomValues(rb);rb.forEach(function(b){dev+='abcdefghijkmnpqrstuvwxyz23456789'[b%32];});ls('gr-wall-dev',dev);}
var ava=ls('gr-wall-av');if(!W.CH[ava]){ava=pick(W.CHARS).id;ls('gr-wall-av',ava);}
var feed=$('feed'),list=$('list'),posts={},order=[],cur=0,more=false,older=false,total=0,openWall=true,takeMemes=true,klipy=false,unread=0,ready=false;
var liked=js('gr-wall-like',{}),hidden=js('gr-wall-hide',{}),mine=js('gr-wall-mine',{}),waits=js('gr-wall-wait',[]);
var goal=function(n){try{window.gtag&&gtag('event',n);}catch(e){}};

/* ---------- тексты ---------- */
var DONE=['Висит. Всех могнули.','Прибито. Раунд прошёл конструктивно.','Приклеено. Тортик. В разрезе.','Запись на стене. Очень необычно, зайка.','Стена приняла. Не воздухан.','Висит ровно. Почти.','Приклеено. Вы за гусем.'];
var ERR={dup:'Такой стикер вы только что приклеили. Он есть в «Народном».',fast:'Не так быстро. У нас всё-таки очередь.',rate:'Вы уже обклеили полстены. Отдохните минут десять.',full:'Стена переполнена. Окно № 2 вернётся после обеда.',ban:'Сегодня стена от вас отдыхает. Приходите завтра.',closed:'Стену временно закрыли на покраску. Смотреть можно.',img:'Эту картинку стена не взяла. Попробуйте другую.',big:'Файл тяжёлый, стена не выдержит. Возьмите поменьше.',gone:'Этот стикер уже сняли со стены.',card:'Карточка не собралась. Проверьте фразу.'};
var SAY={goose:'Когда?',brick:'Я тут работаю',penguin:'Я в горы',omsk:'Уже почти столица!',list:'А вас тут нет',capy:'Чё, первый раз?',mayo:'Меня хотят запретить',pigeon:'Я рэпер',printer:'Бумага есть всегда',cat:'Кто последний?',router:'Груз… жусь…',canister:'Я нынче дорогой',cake:'Тортик.',plane:'Ждём ещё три часа',robot:'Талон просрочен',kettle:'Можно. А зачем?',tea:'Конструктивно попили',mandarin:'Вы за мной',frog:'Мне только спросить',pelmen:'Не ешьте меня',ghost:'Уже отстоял',owl:'Вы время видели?',popper:'Сейчас бабахну',slipper:'Шапку надел?',snow:'Обними, но быстро',tree:'Уберёте в мае',window:'Перерыв 15 минут',ficus:'Я всё видел'};
var NOTES=['Столица временно стоит у стены. Дальше едет в Омск.','Раунд переговоров между левой и правой стороной стены прошёл конструктивно.','К стене строго по записи. Окно № 2 на обеде.','Майонез у стены разрешён до особого распоряжения.','Стена замедлена ради вашей безопасности.','По многочисленным просьбам гуся: когда? Никогда.','На одну кошку положено 18 м² стены. Клеить её не нужно.','Стена входит в белый список. Вы, возможно, нет.','Последнее слово принимается только стикером.','Группам от пяти человек у стены скидка.','Кто пришёл в первый раз, стойте спокойно. Остальные покажут.','Рейс «Стена — Омск» задерживается на три часа. Потом ещё на три.'];
var FINDS=['я хочу домой','говорю','революция','сомнительно','когда?','к стене','первый раз','привет','деньги','гусь','омск','расстрел','кот'];

function toast(t,ms){var b=$('toast'),c=$('app').getBoundingClientRect();b.style.left=c.left+c.width/2+'px';b.textContent=t;b.hidden=false;clearTimeout(toast.t);toast.t=setTimeout(function(){b.hidden=true;},ms||3400);}
window.GRToast=toast;
var plural=function(n,a){var x=n%100,y=n%10;return a[x>10&&x<20?2:y===1?0:y>1&&y<5?1:2];};
var fmtN=function(n){return String(n).replace(/\B(?=(\d{3})+(?!\d))/g,'\u00a0');};
var MON=['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'];
function hm(t){var d=new Date(t);return d.getHours()+':'+('0'+d.getMinutes()).slice(-2);}
function dayKey(t){var d=new Date(t);return d.getFullYear()+'-'+d.getMonth()+'-'+d.getDate();}
function dayName(t){var a=new Date();a.setHours(0,0,0,0);if(t>=a)return 'Сегодня';if(t>=a-864e5)return 'Вчера';var d=new Date(t);return d.getDate()+' '+MON[d.getMonth()];}

/* ---------- наклейка любого вида ---------- */
function art(x,u){ // разметка: своя картинка нарисована кодом, чужая приходит только после проверки
  if(W.ST[x])return W.sticker(x);if(W.GF[x])return W.gif(x);var m=u&&u[x];if(!m)return '';if(m[3]&&typeof m[3]==='object')return W.recipe(m[3]);
  var i=el('img');i.alt=m[2]==='kl'?'Гифка':'Мем посетителя';i.decoding='async';i.width=m[0];i.height=m[1];i.src=m[2]==='kl'?m[3]:m[4]||API+'?img='+x.slice(2)+T;return i.outerHTML;
}
function kind(x,u){if(W.ST[x])return 'stk';if(W.GF[x])return 'gif';var m=u&&u[x];return !m?'':m[2]==='rc'?(m[3].k==='s'?'stk':'gif'):m[2]==='stk'?'stk ph':'pic';}
function name(x,u){var s=W.ST[x]||W.GF[x];if(s)return s.text||s.nm;var m=u&&u[x];if(m&&m[2]==='rc')return m[3].k==='s'?m[3].t:(m[3].t[0]||{t:'карточка'}).t;return 'картинка';}
function isUser(x){return x[1]===':';}
/* режим 18+: без него мата нет ни в наборе, ни в ленте. Сервер всем отдаёт одно и то же, прячет страница, поэтому трафик не растёт. Выбор помнит браузер. На тестовом сайте ?18 включает режим для проверки вёрстки */
var T18=TEST&&/[?&]18\b/.test(location.search),adult=T18||ls('gr-wall-18')==='1',M18={qKSenXm2X3fbfYZLIuYR:1}; // рисунок, одобренный до появления метки: слова на нём видно только глазами
function isMat(x,u){
  var s=W.ST[x]||W.GF[x];if(s)return s.th==='mat';var m=u&&u[x];if(!m||m[2]==='kl')return false;if(typeof m[6]==='number')return m[6]===1;
  if(m.x18==null){var rc=m[3];m.x18=!!M18[x.slice(2)]||window.GRMat([m[5]].concat(rc&&typeof rc==='object'?rc.k==='s'?rc.t:rc.t.map(function(z){return z.t;}):[]).filter(function(z){return typeof z==='string';}).join(' . '));}return m.x18;
}
function ok18(x,u){return adult||!isMat(x,u);}
function hid(p){return !adult&&!p.wait&&p.it.some(function(x){return isMat(x,p.u);});}
function tagOf(x,u){var m=u&&u[x];return m&&typeof m[5]==='string'?m[5]:'';} // подпись для поиска: приходит только у одобренных
/* рисунки, одобренные до появления подписей: слова с самих рисунков, чтобы они тоже находились; подпись со страницы проверки важнее */
var OLD={LLKxsndP11Qz2ndrdQAC:'катёнок котёнок ждёт расстрел',yDOzSKt39HnsjViUScGd:'нет войне','3VGUKCecmOyKrqVR88LG':'нет войне',bAue8AOoParlZrwl1dj6:'он вернул граффити и стену мы снова дома',EBotz3cYknNU4lZKv2vb:'где я',aaTKAKPTwfaYszcrYrWU:'в ожидании ёжик',J6t4wbD7QE8cEMrmJKEZ:'когда',mOMxt9xvY8g9x2Amk0Gu:'движуха','2jaoROo0wR7jZoQG4ZXA':'наконец-то не отказано',lpU36MWFJVwEEup0N2O4:'best сердце','3cwxIWbtkw3tZkoVYFcL':'мишка медведь',fKG5CWLEMyrmzEWrWAMv:'салават',JCJtKLVs402UIsKmFemN:'всем чмоки сердце',NQqy2XONvAwBBROopjei:'миру мир','1IP2GEASPL0hTPuQEgH1':'котик кошка',mDtBXTIqWPpPaSOw2D3H:'ура стену вернули',iJY3hKD4JfrC93hauYcb:'есть кто живой',cG9XiJsSOd7xRqLTDdT4:'нет войне',oF1Bmcxpm2KOs4Wnvlac:'лицо кудрявый'};

/* ---------- запись ---------- */
function render(p){
  p._l=null;p._h=hid(p);if(p._h){p._e=el('i');p._e.hidden=true;return p._e;} // запись с матом: место в ленте держит, а на странице её нет
  var me=!p.s&&(!!mine[p.id]||p.wait),c=W.CH[p.av]||W.CH.brick,a=el('article','m'+(me?' me':'')+(p.wait?' wait':''));if(p.n)a.id='p'+p.n;
  if(!me){var av=el('div','av');av.innerHTML=W.avatar(c.id);a.appendChild(av);}
  var b=el('div','bd');a.appendChild(b);var nm=el('div','nm',me?'Вы · '+c.name:c.name);if(p.q)nm.appendChild(el('span','qd','на вопрос дня'));if(p.rb)nm.appendChild(el('span','qd','ребус: угадай песню'));var wn=!p.wait&&W.isWhen(p.it);if(wn)nm.appendChild(btn('qd wd',cityName(wn.c)+': когда и\u00a0где','',function(){cityOf(wn.c);}));b.appendChild(nm);
  if(p.re){var r=btn('q','','',function(){jump(p.re);});r._n=p.re;quote(r);b.appendChild(r);}
  var it=el('div','it n'+p.it.length);p.it.forEach(function(x){var k=kind(x,p.u);if(!k)return;var i=btn('i '+k,art(x,p.u),name(x,p.u).toLowerCase(),function(){peek(p,x);});i.removeAttribute('title');var m=p.u&&p.u[x];if(m&&!(m[3]&&typeof m[3]==='object'))i.style.setProperty('--ar',(m[0]/m[1]).toFixed(3));var im=i.querySelector('img');if(im)im.onerror=function(){(w||i).replaceWith(el('span','lost','Отвалилась от стены'));};
    var g=!p.wait&&window.GRTags(tagOf(x,p.u),look,p.it.length>1?1:3),w=null;if(g){w=el('div','iw '+k);w.appendChild(i);w.appendChild(g);}it.appendChild(w||i);});b.appendChild(it);if(p.rb)b.appendChild(rebus(p,me));
  if(p.wait)b.appendChild(el('div','wt',p.bad?'Не прошла проверку. Попробуйте другую.':'На проверке. Пока видите только вы.'));
  else if(!p.s){var f=el('div','ft'),t=el('time','',hm(p.at));t.dateTime=new Date(p.at).toISOString();t.title=new Date(p.at).toLocaleString('ru-RU')+' · № '+p.n;f.appendChild(t);
    var l=btn('lk'+(liked[p.id]?' on':''),svg(IC.heart)+'<b></b>','Нравится',function(){like(p);});f.appendChild(l);p._l=l;paintLike(p);
    f.appendChild(btn('rp',svg(IC.re),'Ответить',function(){setRe(p);}));b.appendChild(f);}
  p._e=a;return a;
}
/* ---------- музыкальный ребус: четыре песни на выбор. Ответ приходит с сервера только после нажатия; что угадано, помнит сам браузер */
var RB=js('gr-wall-reb',{}),SONG=function(n){return window.GRSongs[n-1]||{t:'Неизвестная песня',a:''};};
function keepRb(id,v){RB[id]=v;var k=Object.keys(RB);if(k.length>500)delete RB[k[0]];ls('gr-wall-reb',JSON.stringify(RB));}
function score(){var w=0,n=0;for(var k in RB)if(RB[k][1]){n++;if(RB[k][0]===RB[k][1])w++;}return {n:n,w:w};}
function rebus(p,me){
  var b=el('div','rb'),busy=false;p._r=b;function draw(){
    var a=RB[p.id],own=me||a&&!a[1];b.innerHTML='';b.classList.toggle('done',!!a);
    if(own){var s=a&&SONG(a[0]);b.appendChild(el('div','rb-o',s?'Вы загадали: '+s.t:'Это ваш ребус'));}
    else p.rb.o.forEach(function(n){var s=SONG(n),x=btn('','','',function(){go(n,x);});x.appendChild(el('b','',s.t));x.appendChild(el('span','',s.a));if(a){x.disabled=true;if(n===a[0]){x.classList.add('yes');x.insertAdjacentHTML('beforeend',svg(IC.ok));}else if(n===a[1]){x.classList.add('no');x.insertAdjacentHTML('beforeend',svg(IC.x));}}b.appendChild(x);});
    var t=p.rb.n?'Угадали '+fmtN(p.rb.w)+' из '+fmtN(p.rb.n):'';if(a||own)b.appendChild(el('div','rb-n',(a&&a[1]?a[0]===a[1]?'В точку! ':'Мимо. ':'')+(t||'Пока никто не отгадывал')));
    else if(p.rb.n)b.appendChild(el('div','rb-n','Отгадывали: '+fmtN(p.rb.n)));}
  function go(n,x){
    if(busy||RB[p.id])return;busy=true;x.classList.add('wt1');
    api({action:'guess',id:p.id,a:n}).then(function(d){if(!d.ok){toast(d.error==='gone'?'Этот ребус уже сняли со стены.':'Ответ не дошёл. Нажмите ещё раз.');return;}
      p.rb.n=d.n;p.rb.w=d.w;keepRb(p.id,[d.ans,n]);var o=posts[p.id];if(o&&o!==p){o.rb.n=d.n;o.rb.w=d.w;if(o._dr)o._dr();}draw();paintScore();if(d.ans===n)boom(b.querySelector('.yes'),14);goal('wall_rebus_guess');
    }).catch(function(){toast('Ответ не дошёл. Проверьте сеть.');}).finally(function(){busy=false;x.classList.remove('wt1');});
  }
  p._dr=draw;draw();return b;
}
function signs(p){return p.it.map(function(x){return tagOf(x,p.u)+(isMat(x,p.u)?'!':'');}).join('|');}
/* нажали на хэштег: набор открывается сразу с этим словом в поиске */
function look(w){pk.q=w;openTray('pick',true);}
function paintLike(p){if(!p._l)return;p._l.lastChild.textContent=p.l>0?fmtN(p.l):'';p._l.classList.toggle('on',!!liked[p.id]);p._l.setAttribute('aria-pressed',String(!!liked[p.id]));}
function quote(r){ // превью записи, на которую отвечают; если её ещё нет в ленте, допишется позже
  var q=byNum(r._n);r.textContent='';if(q&&q._h){r._ok=1;r.appendChild(el('span','','в ответ на запись 18+'));return;}if(q){var th=el('span','th');q.it.slice(0,3).forEach(function(x){var i=el('i');i.innerHTML=art(x,q.u);th.appendChild(i);});r.appendChild(th);r._ok=1;}
  r.appendChild(el('span','',q?'в ответ: '+(mine[q.id]?'вам':W.CH[q.av]?W.CH[q.av].name:''):'в ответ на № '+r._n));}
function byNum(n){for(var k in posts)if(posts[k].n===n)return posts[k];return null;}
function jump(n){var e=$('p'+n),h=!e&&byNum(n);if(h&&h._h){toast('Та запись с матом. Она видна в режиме 18+.');return;}if(view!=='all')setView('all');if(!e){toast('Та запись выше. Листайте стену.');return;}e.scrollIntoView({behavior:'smooth',block:'center'});e.classList.remove('mark');void e.offsetWidth;e.classList.add('mark');}

/* крупно, с действиями */
function peek(p,x){
  var ov=el('div','peek'),bx=el('div','pk '+kind(x,p.u));ov.appendChild(bx);ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');var a=el('div','pk-a');a.innerHTML=art(x,p.u);bx.appendChild(a);var tg=!p.wait&&window.GRTags(tagOf(x,p.u),function(w){off();look(w);});if(tg)bx.appendChild(tg);
  var m=p.u&&p.u[x];if(m&&m[2]==='kl')bx.appendChild(el('small','','Powered by KLIPY'));
  var r=el('div','pk-b');bx.appendChild(r);function A(t,f,c){r.appendChild(btn(c||'',t,'',function(){off();f();}));}
  if(!p.wait){if(x[0]!=='k')A('Приклеить такой же',function(){add(x,p.u);},'pri');A('Ответить',function(){setRe(p);});if(isUser(x)&&!mine[p.id])A('Пожаловаться',function(){report(p,x);},'bad');}
  function off(){ov.remove();document.removeEventListener('keydown',k);}function k(e){if(e.key==='Escape')off();}
  ov.onclick=function(e){if(!e.target.closest('.pk-b'))off();};document.addEventListener('keydown',k);document.body.appendChild(ov);var fb=r.querySelector('button');if(fb)fb.focus({preventScroll:true});
}

/* ---------- лента: старое сверху, новое снизу ---------- */
var io=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('on',e.isIntersecting);});},{root:feed,rootMargin:'120px 0px'});
function atEnd(){return feed.scrollHeight-feed.scrollTop-feed.clientHeight<140;}
function toEnd(smooth){feed.scrollTo({top:feed.scrollHeight,behavior:smooth?'smooth':'auto'});unread=0;downBtn();}
function downBtn(){var far=view==='all'&&!atEnd();$('down').hidden=!far;$('downN').hidden=!unread;$('downN').textContent=unread>99?'99+':unread;}
function place(p,anim){ // вставить по времени
  if(posts[p.id]||hidden[p.id]||!p.it.length)return null;posts[p.id]=p;var i=order.length;while(i&&posts[order[i-1]].at>p.at)i--;
  var e=render(p);if(anim)e.classList.add('new');list.insertBefore(e,i<order.length?posts[order[i]]._e:null);order.splice(i,0,p.id);io.observe(e);return e;
}
function drop(id){var p=posts[id];if(!p)return;io.unobserve(p._e);p._e.remove();delete posts[id];order=order.filter(function(x){return x!==id;});}
/* реклама в ленте: место даёт сервер (не чаще раза в 30 записей и в 15 минут), нечётное место у партнёра Стены OpsVPN (28.12), чётное у «Переезда в Бразилию» (29.12, оба по слову автора). Речёвки OpsVPN по очереди. В счётчик записей не попадает */
var PT=[['Ops! А\u00a0стены-то и\u00a0нет','Стену не ломаем. Показываем калитку.'],['Всех к\u00a0стене, а\u00a0вас за\u00a0стену','Проходите, не задерживайте очередь.'],['Окно №\u00a02 на обеде. OpsVPN на месте','Талон не нужен. Справка тоже.'],['Последнее желание?','«Чтобы сайт открылся». Ops, это к\u00a0нам.'],['Когда? Ops, уже','Пока окно № 2 отвечало «завтра», мы открылись.'],['Стоять у\u00a0стены? Ops, мы мимо','Кирпич передаёт привет и\u00a0просит ключ.']],ptc={};
function partner(k){
  if(ptc[k])return ptc[k];if(k%2)return ptc[k]=brasil();var t=PT[(k>>1)%PT.length],e=ptc[k]=el('aside','pc');e.setAttribute('aria-label','Реклама: OpsVPN, партнёр Стены');
  e.innerHTML='<img src="partners/ops-144.webp" alt="" width="60" height="60"><div class="pc-t"><p><span class="pt-n">Ops<em>VPN</em></span><i>партнёр Стены</i><small>реклама</small></p><b></b><span></span></div><div class="pc-k"><a class="pc-m" data-pt="bot" href="https://t.me/opsvpnbot" target="_blank" rel="sponsored noopener">Открыть бота</a><a data-pt="site" href="https://opsvpn.com" target="_blank" rel="sponsored noopener">opsvpn.com</a></div>';
  e.querySelector('b').textContent=t[0];e.querySelector('.pc-t>span').textContent=t[1];ptIo.observe(e);return e;
}
function brasil(){
  var e=el('aside','pc pb');e.dataset.ad='br';e.setAttribute('aria-label','Реклама: переезд в Бразилию');
  e.innerHTML='<img src="partners/brasil.svg" alt="" width="430" height="150"><div class="pc-t"><small>Реклама</small><b>Переезд в\u00a0Бразилию: с\u00a0чего начать и\u00a0как избежать ошибок?</b><span>Переехали сами, разобрались в\u00a0тонкостях и\u00a0помогаем другим.</span><ul><li>Консультации</li><li>Документы</li><li>Личный опыт</li><li>Поиск жилья</li></ul></div><div class="pc-k"><a class="pc-m" data-pt="site" href="https://easybrasil.tilda.ws/" target="_blank" rel="sponsored noopener">Открыть сайт</a></div>';
  ptIo.observe(e);return e;
}
/* цифры рекламы в Google Analytics: у Бразилии partner_br_card_site и partner_br_card_view, у OpsVPN partner_ops_top_bot|site (плашка сверху), partner_ops_card_bot|site (карточка в ленте), partner_ops_card_view (карточка видна хотя бы наполовину, один раз за визит) */
function ptGoal(e){var a=e.target.closest('[data-pt]');if(a&&(e.type==='click'||e.button===1)){var c=a.closest('.pc');goal('partner_'+(c&&c.dataset.ad||'ops')+'_'+(c?'card_':'top_')+a.dataset.pt);}}
$('app').addEventListener('click',ptGoal);$('app').addEventListener('auxclick',ptGoal);
var ptIo=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){ptIo.unobserve(e.target);goal('partner_'+(e.target.dataset.ad||'ops')+'_card_view');}});},{root:feed,threshold:.5});
function marks(){ // даты и объявления портала между записями
  list.querySelectorAll('.day,.note,.pc').forEach(function(x){x.remove();});var d='',vis=0,run=0;
  order.forEach(function(id){var p=posts[id],k=dayKey(p.at);if(!p._h){vis++;run++;}if(k!==d&&!p._h){d=k;var e=el('div','day');e.appendChild(el('span','',dayName(p.at)));list.insertBefore(e,p._e);}
    if(p.ad){list.insertBefore(partner(p.ad-1),p._e.nextSibling);run=0;}
    if(p.n&&p.n%12===0&&run){run=0;var n=el('div','note');if(p.n%72===36){n.className='note nq nr';n.appendChild(el('b','','Музыкальный ребус'));n.appendChild(el('span','','Угадаете песню по стикерам?'));n.appendChild(btn('','Отгадать','',function(){setView('reb');}));}else if(p.n%36===0&&dayQ()&&mskDay(p.at)===mskDay()){n.className='note nq';n.appendChild(el('b','','Вопрос дня'));n.appendChild(el('span','',dayQ().q));n.appendChild(btn('','Ответить','',function(){setView('q');answer();}));}else{n.appendChild(el('b','','Объявление портала'));n.appendChild(el('span','',NOTES[p.n/12%NOTES.length]));}list.insertBefore(n,p._e.nextSibling);}});
  list.querySelectorAll('.q').forEach(function(r){if(!r._ok&&byNum(r._n))quote(r);});
  $('more').hidden=!more;$('topNote').hidden=more||!order.length;var em=list.querySelector('.empty');if(em&&vis)em.remove();if(!vis&&ready&&!em)empty();
}
function empty(){var d=el('div','empty');d.innerHTML=W.body('brick','wow');d.appendChild(el('b','','Стена чистая'));d.appendChild(el('span','','Так не бывает. Клейте первым.'));d.appendChild(btn('','Выбрать стикер','',function(){openTray('pick');}));list.appendChild(d);}
function setTotal(n){total=n;ls('gr-wall-seen',String(n));online(true);}
function online(ok){var d=$('live');d.classList.toggle('off',!ok);d.lastElementChild.textContent=ok?'Всем к стене!'+(total?' · '+fmtN(total)+' '+plural(total,['запись','записи','записей']):''):'ловим сеть…';}
function jget(q){var c=new AbortController(),t=setTimeout(function(){c.abort();},12000);return fetch(API+'?'+q+T,{signal:c.signal}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).finally(function(){clearTimeout(t);});}
function skel(){list.innerHTML='';for(var i=0;i<5;i++)list.appendChild(el('div','skel'+(i%3===1?' r':'')));}
function load(){
  return jget('v=1').then(function(d){
    list.innerHTML='';posts={};order=[];cur=d.cur;more=!!d.more;openWall=d.open!==false;takeMemes=d.memes!==false;klipy=!!d.gifs;ready=true;
    d.items.forEach(function(p){place(p);});restoreWaits(d.items);setTotal(d.total);marks();feed.setAttribute('aria-busy','false');state();
    var h=/^#p(\d+)$/.exec(location.hash);if(h&&byNum(+h[1])){if(!$('p'+h[1]))toEnd();jump(+h[1]);}else toEnd();fill();tell18();
  }).catch(function(){online(false);if(order.length)return;list.innerHTML='';var e=el('div','empty');e.innerHTML=W.body('router','cry');e.appendChild(el('b','','Стену замедлили'));e.appendChild(el('span','','Не догрузилась. Дело в сети или в нас.'));e.appendChild(btn('','Ещё раз','',function(){skel();load();}));list.appendChild(e);});
}
function loadOlder(){
  if(older||!more||!order.length)return;older=true;
  jget('before='+posts[order[0]].at).then(function(d){var h=feed.scrollHeight,s=feed.scrollTop;d.items.forEach(function(p){place(p);});more=!!d.more&&d.items.length>0;marks();feed.scrollTop=s+feed.scrollHeight-h;older=false;fill();}).catch(function(){}).finally(function(){older=false;});
}
/* без мата экран не должен остаться пустым: если видимых записей мало, дочитываем старые, но не больше четырёх раз подряд */
var fills=0;function fill(){if(!adult&&more&&(feed.scrollHeight<feed.clientHeight*2+500||feed.scrollTop<300)&&fills<4){fills++;loadOlder();}else fills=0;}
function trim(){ // длинную ленту снизу держим короткой, чтобы телефон не грелся
  if(order.length<260||!atEnd())return;order.slice(0,order.length-160).forEach(drop);more=true;marks();toEnd();
}
function merge(d){
  if(d.reset){load();return;}
  cur=d.cur||cur;if(d.total!=null&&d.total!==total)setTotal(d.total);var end=atEnd(),ch=false,add1=0;
  (d.gone||[]).forEach(function(id){if(posts[id]){drop(id);ch=true;}});
  d.items.slice().reverse().forEach(function(p){
    var o=posts[p.id];if(o&&signs(o)!==signs(p)){var y=feed.scrollTop;drop(p.id);place(p);feed.scrollTop=y;ch=true;return;}if(o){if(o.l!==p.l&&!(o._lt&&Date.now()-o._lt<9000)){o.l=p.l;paintLike(o);}return;}
    if(order.length&&p.at<posts[order[0]].at&&more)return;
    var w=waits.filter(function(z){return p.it[0]==='u:'+z.id&&p.it.length===1;})[0];
    if(w){own(p.id);waits=waits.filter(function(z){return z!==w;});saveWaits();drop('w'+w.id);toast(hid(p)?'Вашу карточку повесили. Она с матом, её видно в режиме 18+.':'Вашу карточку повесили. Теперь она есть у всех.',5200);NAR.at=0;}
    if(place(p,true)){ch=true;if(!mine[p.id]&&!p._h)add1++;}
  });
  if(!ch)return;marks();if(end&&!document.hidden)toEnd(true);else{unread+=add1;downBtn();}trim();
  if(document.hidden&&unread)document.title='('+unread+') Стена госрасстрела';
}
var pt=0,lastAct=Date.now(),fails=0;
function plan(ms){clearTimeout(pt);pt=setTimeout(poll,ms);}
function poll(){
  if(document.hidden||!cur){if(!cur&&!document.hidden)load();plan(cur?20000:8000);return;}
  if(view!=='all')loadView(true);jget('after='+cur+'&p=1').then(function(d){fails=0;online(true);merge(d);}).catch(function(){fails++;if(fails>1)online(false);}).finally(function(){
    var idle=Date.now()-lastAct;plan(fails?Math.min(60000,5000*Math.pow(2,fails)):idle>6e5?30000:view!=='all'?15000:idle>12e4?10000:5000);});
}
['pointerdown','keydown'].forEach(function(e){addEventListener(e,function(){lastAct=Date.now();},{passive:true});});
feed.addEventListener('scroll',function(){lastAct=Date.now();if(feed.scrollTop<500)loadOlder();if(atEnd())unread=0;downBtn();},{passive:true});
document.addEventListener('visibilitychange',function(){if(!document.hidden){lastAct=Date.now();document.title='Стена госрасстрела — всем к стене';plan(200);}});
$('down').onclick=function(){toEnd(true);};

/* вышла новая версия: открытая страница переходит на неё сама, когда человек ничего не собирает, иначе показывает кнопку.
   Спрашиваем при возвращении на вкладку и раз в десять минут; ответ «не изменилось» почти ничего не весит */
var verAt=Date.now(),verNew='';
function verOf(h){return (h.match(/[\w-]+\.(?:js|css)\?v=\d+/g)||[]).sort().join();}
var VER=verOf(Array.prototype.map.call(document.querySelectorAll('script[src],link[rel=stylesheet]'),function(x){return x.getAttribute('src')||x.getAttribute('href');}).join(' '));
function busy(){return !!document.querySelector('#wvV iframe')||view!=='all'||!atEnd()||sel.length||sending||trayK&&!wide()||tray.contains(document.activeElement)||document.querySelector('[role=dialog]');}
function verCheck(gap){
  if(document.hidden)return;if(verNew){verGo();return;}if(Date.now()-verAt<gap)return;verAt=Date.now();
  fetch('/wall.html',{cache:'no-cache'}).then(function(r){return r.ok?r.text():'';}).then(function(h){var v=verOf(h);if(v&&v!==VER){verNew=v;verGo();}}).catch(function(){});
}
function verGo(){
  var was='';try{was=sessionStorage.getItem('gr-wall-ver');}catch(e){}
  if(!busy()&&was!==verNew){verLoad();return;}
  if($('upd'))return;var b=btn('upd','Стена обновилась. <b>Обновить</b>','',verLoad);b.id='upd';$('app').appendChild(b);
}
function verLoad(){try{sessionStorage.setItem('gr-wall-ver',verNew);}catch(e){}ls('gr-visit',JSON.stringify({d:mskDay(),t:Date.now()}));location.reload();} // перезагрузка на новую версию не считается новым заходом
document.addEventListener('visibilitychange',function(){verCheck(30000);});addEventListener('pageshow',function(e){if(e.persisted)verCheck(0);});
setInterval(function(){verCheck(TEST?20000:6e5);},TEST?5000:30000);

/* свои карточки, которые ждут проверки, видит только автор */
function saveWaits(){ls('gr-wall-wait',JSON.stringify(waits.slice(0,6).map(function(w){var c=Object.assign({},w);if(c.url&&c.url.length>160000)delete c.url;return c;})));}
function waitPost(w){var x='u:'+w.id,u={};u[x]=w.rc?[w.w,w.h,'rc',w.rc]:[w.w,w.h,w.k,0,w.url||''];return {id:'w'+w.id,av:w.av,at:w.at,it:[x],u:u,l:0,wait:true,bad:w.bad};}
function restoreWaits(items){
  waits=waits.filter(function(w){return Date.now()-w.at<3*864e5&&!w.bad&&(w.rc||w.url);});saveWaits();waits.forEach(function(w){if(!w.live)place(waitPost(w));});askWaits();
}
function askWaits(){
  if(!waits.length)return;jget('st='+waits.map(function(w){return w.id;}).join(',')).then(function(d){
    waits.slice().forEach(function(w){if(d[w.id]==='del'&&!w.bad){w.bad=1;var p=posts['w'+w.id];if(p){drop(p.id);place(waitPost(w));marks();}toast('Одна ваша карточка не прошла проверку.');}
      else if(d[w.id]==='live'){drop('w'+w.id);w.live=1; // запись могла ещё не прийти в ленту: тогда карточка узнает себя в merge()
        for(var k in posts)if(posts[k].it.length===1&&posts[k].it[0]==='u:'+w.id&&posts[k].av===w.av){waits=waits.filter(function(z){return z!==w;});if(!mine[k]){own(k);var o=posts[k];drop(k);place(o);}break;}marks();}});saveWaits();}).catch(function(){});
}
setInterval(function(){if(!document.hidden)askWaits();},60000);
function own(id){mine[id]=1;var k=Object.keys(mine);if(k.length>300)delete mine[k[0]];ls('gr-wall-mine',JSON.stringify(mine));}

/* ---------- «Нравится» и жалоба ---------- */
function api(b){return fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(Object.assign({t:TEST?1:0,d:dev},b))}).then(function(r){return r.json().catch(function(){return {};});});}
function like(p){if(mine[p.id]&&!liked[p.id]){toast('Себе сердечки не ставим. Очередь смотрит.');return;}var on=!liked[p.id];if(on)liked[p.id]=1;else delete liked[p.id];var k=Object.keys(liked);if(k.length>600)delete liked[k[0]];ls('gr-wall-like',JSON.stringify(liked));p.l=Math.max(0,(p.l||0)+(on?1:-1));p._lt=Date.now();paintLike(p);var o=posts[p.id];if(o&&o!==p){o.l=p.l;o._lt=p._lt;paintLike(o);}if(on)boom(p._l,7);api({action:'like',id:p.id,on:on}).catch(function(){});}
function report(p,x){
  if(!confirm('Скрыть это у себя и отправить жалобу?'))return;hidden[p.id]=1;var k=Object.keys(hidden);if(k.length>300)delete hidden[k[0]];ls('gr-wall-hide',JSON.stringify(hidden));drop(p.id);marks();
  api(x[0]==='k'?{action:'report',pid:p.id}:{action:'report',id:x.slice(2)}).then(function(d){toast(d.ok?'Жалоба принята, посмотрим.':'Скрыли у вас. Жалобу отправить не вышло.');}).catch(function(){toast('Скрыли у вас. Жалобу отправить не вышло.');});
}

/* ---------- панель: аватарка, три места, отправка раз в 15 секунд ---------- */
var sel=[],re=null,rid=null,sending=false,next=+ls('gr-wall-next')||0,GAP=15000,tray=$('tray'),trayK='';
/* компьютер: набор всегда открыт справа. Границы те же, что в конце wall.css */
var WIDE=matchMedia('(min-width:900px) and (min-height:481px)'),LEFT=matchMedia('(min-width:1100px) and (min-height:481px)');
function wide(){return WIDE.matches&&!!$('lfx');}
function setAva(id){ava=id;ls('gr-wall-av',id);$('meBtn').innerHTML=W.avatar(id);$('meBtn').setAttribute('aria-label','Аватарка: '+W.CH[id].name+'. Сменить');}
function add(x,u){
  if(sel.length>=lim()){toast((rid?'В ребус влезает пять картинок':'Больше трёх за раз не клеим')+'. Нажмите на лишний, он отлепится.');return;}
  var o={x:x};if(isUser(x))o.m=u[x];if(o.m&&o.m.sig)o.k=o.m.sig;sel.push(o);recent(x,o.m);slots();var l=$('slots').lastElementChild;if(l&&l.animate)l.animate([{transform:'scale(.3) rotate(-20deg)'},{transform:'scale(1.15)'},{transform:'none'}],{duration:260});
}
/* загадываем песню: выбрали её, потом собираем картинки. В ребус влезает пять наклеек, в обычную запись три */
function lim(){return rid?5:MAX;}
function riddle(){
  if(!openWall){toast(ERR.closed);return;}
  window.GRSong().then(function(s){if(!s)return;rid=s;re=null;pk.q='';pk.tab='stk';pk.th='reb';slots();if(trayK==='pick')openTray('pick',true);else openTray('pick');if(!sel.length)toast('Соберите её из картинок, до пяти штук.');});
}
function noRiddle(){rid=null;sel=sel.slice(0,MAX);if(pk.th==='reb')pk.th='hot';slots();if(trayK==='pick')fresh();}
function uOf(o){var u={};if(o.m)u[o.x]=o.m;return u;}
function slots(){
  var s=$('slots');s.innerHTML='';sel.forEach(function(o,i){s.appendChild(btn('sl '+kind(o.x,uOf(o)),art(o.x,uOf(o))+'<em>'+svg(IC.x)+'</em>','Убрать: '+name(o.x,uOf(o)).toLowerCase(),function(){sel.splice(i,1);slots();}));});ansBar();nextRow();
  $('pill').classList.toggle('has',!!sel.length);dock.classList.toggle('rid',!!rid);var o=$('openBtn');o.innerHTML=svg(IC.smile)+(sel.length?(sel.length<lim()?'<span class="pl2">ещё</span>':''):'<span>'+(openWall?rid?'Картинки для ребуса':wide()?'Выберите справа до трёх стикеров':'Стикер, гифка, мем…':'Стена на покраске')+'</span>');o.setAttribute('aria-label','Выбрать стикер или гифку');state();
}
function setRe(p){if(rid)noRiddle();re={n:p.n,av:p.av,it:p.it,u:p.u,me:!!mine[p.id]};ansBar();if(!sel.length)openTray('pick',true);}
function ansBar(){var a=$('ans'),qa=qOn()&&(trayK==='pick'||sel.length);a.innerHTML='';a.hidden=!re&&!qa&&!rid;if(a.hidden)return;if(rid){a.appendChild(el('span','qa','Загадываем: '+rid.t));a.appendChild(btn('rb-c','Другая','Выбрать другую песню',riddle));a.appendChild(btn('x',svg(IC.x),'Не загадывать',noRiddle));return;}if(!re){a.appendChild(el('span','qa','Отвечаем: '+dayQ().q));a.appendChild(btn('x',svg(IC.x),'Просто на стену, без вопроса',function(){setView('all');if(trayK==='pick')grid();}));return;}var t=el('span','th');re.it.slice(0,3).forEach(function(x){var i=el('i');i.innerHTML=art(x,re.u);t.appendChild(i);});a.appendChild(t);a.appendChild(el('span','','В ответ: '+(re.me?'себе':W.CH[re.av].name)));a.appendChild(btn('x',svg(IC.x),'Не отвечать',function(){re=null;ansBar();}));}
var RING=147.7;
function state(){
  var b=$('send'),left=Math.max(0,next-Date.now()),s=Math.ceil(left/1000),wait=left>0;b.classList.toggle('wait',wait);b.classList.toggle('off',!sel.length||!openWall||sending);b.classList.toggle('go',!!sel.length&&!wait&&!sending&&openWall);b.classList.toggle('busy',sending);
  $('cd').textContent=wait?s:'';b.querySelector('.ring circle').style.strokeDashoffset=wait?(RING*(1-left/GAP)).toFixed(1):0;b.setAttribute('aria-label',wait?'Следующая запись через '+s+' с':'Приклеить на стену');
  clearTimeout(state.t);if(wait)state.t=setTimeout(function(){state();if(Date.now()>=next&&sel.length){b.classList.add('ping');setTimeout(function(){b.classList.remove('ping');},900);}},Math.min(250,left+10));
}
function setNext(ms){next=Date.now()+ms;ls('gr-wall-next',String(next));state();}
function shake(){var b=$('send');b.animate&&b.animate([{transform:'none'},{transform:'translateX(-5px)'},{transform:'translateX(5px)'},{transform:'translateX(-3px)'},{transform:'none'}],{duration:260});}
function send(){
  if(sending)return;if(!openWall){toast(ERR.closed);return;}if(!sel.length){if(wide()){if(trayK!=='pick')openTray('pick');toast('Сначала выберите стикер справа.');seek();}else openTray('pick',true);return;}
  var left=next-Date.now();if(left>0){shake();toast('Ещё '+Math.ceil(left/1000)+' с. У всех одна запись в 15 секунд, даже у гуся.');return;}
  sending=true;state();var b={action:'post',av:ava,it:sel.map(function(o){return o.x;})},k=sel.filter(function(o){return o.k;}).map(function(o){return o.k;});if(k.length)b.k=k;if(rid)b.rb=rid.n;else{if(re)b.re=re.n;if(qOn()&&!W.isWhen(b.it))b.q=mskDay();}
  api(b).then(function(d){
    if(!d.ok){if(d.error==='fast'&&d.left)setNext(d.left);toast(ERR[d.error]||'Стена не приняла. Попробуйте ещё раз.',5000);return;}
    own(d.item.id);if(b.rb)keepRb(d.item.id,[b.rb,0]);setNext(d.next||GAP);setTotal(total+1);place(d.item,true);marks();sel=[];re=null;rid=null;if(b.rb)pk.th='hot';pk.q='';ansBar();slots();openTray('');if(wide())fresh();var wh=!b.rb&&W.isWhen(b.it);if(wh){vown.unshift(d.item);cityOf(wh.c);}else if(b.q||b.rb&&view==='reb')viewMine(d.item);else setView('all');toEnd(true);boom($('send'),26);toast(b.rb?'Ребус на стене. Посмотрим, кто отгадает.':wh?'Приклеено. Ваш выбор учтён.':pick(DONE));goal(b.rb?'wall_rebus_post':wh?'wall_when':b.q?'wall_answer':'wall_post');
  }).catch(function(){toast('Не отправилось. Проверьте сеть, стикеры никуда не делись.');}).finally(function(){sending=false;state();});
}
$('send').onclick=send;
$('meBtn').onclick=function(){openTray('ava');};$('openBtn').onclick=openPick;$('pill').onclick=function(e){if(e.target===this||e.target===$('slots'))openPick();};
function openPick(){if(!wide()){openTray('pick');return;}if(trayK!=='pick')openTray('pick');seek();}
function seek(){var i=tray.querySelector('.fnd input');if(i&&matchMedia('(pointer:fine)').matches)i.focus({preventScroll:true});}
function sync(){var i=tray.querySelector('.fnd input');if(i)i.value=pk.q;}$('makeBtn').onclick=function(){make('s');};

/* ---------- набор: поиск, три вкладки, темы ---------- */
var REC=js('gr-wall-rec',[]),NAR={items:[],at:0,u:{},ext:{},asked:{}},pk={tab:'stk',th:'hot',q:''},find=null;
function recent(x,m){if(x[0]==='k')return;REC=REC.filter(function(r){return r.x!==x;});REC.unshift(m?{x:x,m:m}:{x:x});REC=REC.slice(0,40);ls('gr-wall-rec',JSON.stringify(REC));}
function lib(){var all=W.STICKERS.concat(W.PICS,W.GIFS).map(function(s){return {x:s.id,g:s.id[0]==='g',th:s.th,text:s.text,tag:s.tag,names:s.ch.split('+').map(function(c){return W.CH[c]?W.CH[c].name.split(/[,.]/)[0]:'';}).join(' ')};});
    NAR.items.concat(Object.keys(NAR.ext).map(function(k){return NAR.ext[k];})).forEach(function(n){var x='u:'+n.id;all.push({x:x,n:1,text:n.rc?(n.rc.k==='s'?n.rc.t:n.rc.t.map(function(z){return z.t;}).join(' ')):[n.g||OLD[n.id],n.t].filter(Boolean).join(' '),tag:(n.rc&&n.g||'')+' народное'});});return all;}
function finder(){if(!find){var all=lib();find=window.GRFind.index(all);find.all=all;}return find;}
/* поиск готовим заранее и понемногу, пока человек ничего не нажимает */
function warm(){var a=lib(),i=0;(function step(){if(find)return;for(var e=i+30;i<e&&i<a.length;i++)window.GRFind.doc(a[i]);if(i<a.length)idle(step);else idle(finder);})();}
function nu(n){var x='u:'+n.id,z=NAR.u[x]=n.g||n.m!=null?[n.w,n.h,n.k,n.rc||0,0,n.g||''].concat(n.m!=null?[n.m]:[]):n.rc?[n.w,n.h,'rc',n.rc]:[n.w,n.h,n.k];if(n.t&&n.m==null&&window.GRMat(n.t))z.x18=true;}
function regrid(){find=null;if(trayK!=='pick'){prep();return;}if((pk.tab==='nar'||pk.q)){var y=gridBox.scrollTop;grid();gridBox.scrollTop=y;}}
/* странице приходят 400 последних народных карточек; те, что старше, подсказывает сервер, когда человек ищет */
var oldT=0;
function findOld(q){clearTimeout(oldT);q=window.GRFind.norm(q);if(!NAR.more||q.length<2||NAR.asked[q])return;oldT=setTimeout(function(){NAR.asked[q]=1;jget('lib=1&find='+encodeURIComponent(q)).then(function(d){var k=0;(d.items||[]).forEach(function(n){if(NAR.u['u:'+n.id])return;NAR.ext[n.id]=n;nu(n);k++;});if(k&&pk.q)regrid();}).catch(function(){delete NAR.asked[q];});},600);}
function narod(){if(NAR.busy||Date.now()-NAR.at<25000)return Promise.resolve();NAR.busy=true;return jget('lib=1').then(function(d){NAR.items=d.items;NAR.more=!!d.more;NAR.u={};d.items.forEach(function(n){delete NAR.ext[n.id];nu(n);});Object.keys(NAR.ext).forEach(function(k){nu(NAR.ext[k]);});NAR.at=Date.now();regrid();}).catch(function(){}).finally(function(){NAR.busy=false;});}
var cio=null;
/* по карточкам, сохранённым в «Недавних», метка могла прийти позже: верим свежему списку */
function show18(ids,U){return adult?ids:ids.filter(function(x){return ok18(x,NAR.u[x]?NAR.u:U);});}
function cells(box,ids,U){ids=show18(ids,U||NAR.u); // ячейки рисуем, только когда они рядом с экраном: в наборе почти тысяча картинок
  ids.forEach(function(x){var u=U||NAR.u,k=kind(x,u);if(!k)return;var b=btn('c '+k,'',name(x,u).toLowerCase(),function(){add(x,u);});b.removeAttribute('title');var g=isUser(x)&&window.GRFind.tags(tagOf(x,u),2,14);if(g&&g.length)b.classList.add('sgn');b._d=function(){b.innerHTML=art(x,u);if(g&&g.length)b.appendChild(el('span','ct','#'+g.join(' #')));};box.appendChild(b);cio.observe(b);});
}
/* набор ходит туда-сюда: открылся по нажатию, свернулся, когда человек вернулся к ленте. Вкладка, поиск, место в списке и выбранные стикеры не теряются.
   Чтобы он летал (29.12 по слову автора): содержимое строится заранее, пока человек смотрит ленту, и лежит готовым под нижним краем экрана.
   Нажатие ничего не строит и не пересчитывает по кадрам, только сдвигает готовые слои; лента меняет размер один раз, когда панель доехала */
var hold=false,shown='',gk='',mv=null,SLOW=matchMedia('(prefers-reduced-motion:reduce)').matches?0:1,dock=$('dock');
function idle(f){if(window.requestIdleCallback)requestIdleCallback(f,{timeout:3000});else setTimeout(f,300);}
function key(){return [pk.tab,pk.th,pk.q,!!rid,!!re,adult,!!REC.length,pk.th==='rec'?REC.map(function(r){return r.x;}).join():'',qOn(),pk.tab==='nar'||pk.q?NAR.at:0].join('|');}
function fresh(){if(gk!==key()){sync();grid();}}
/* пока панель закрыта: построить её или привести в порядок к следующему нажатию */
var prepT=0;function prep(){clearTimeout(prepT);prepT=setTimeout(function(){idle(function(){if(trayK||sending||mv)return;if(shown!=='pick')picker();else fresh();still(!trayK);if(!find)warm();});},350);}
function openTray(k,keep,still){
  if(trayK===k&&!keep)k='';if(wide()&&!k){if(trayK==='pick'){ansBar();return;}k='pick';}var was=trayK,w=wide();if(!k&&!was)return;
  if(mv)mv();var end=!still&&atEnd(),y=0,h=0,a0=$('ans').hidden;if(!w&&!was!==!k){h=tray.offsetHeight+8;y=dock.getBoundingClientRect().top;}
  hold=false;trayK=k;$('openBtn').setAttribute('aria-expanded',String(k==='pick'));
  if(!k){
    if(tray.contains(document.activeElement))document.activeElement.blur();
    ansBar();slide(false,end,h,y,a0);if(was==='ava')shown='';prep();return;
  }
  if(k==='ava'){if(shown!=='ava')avas();}else if(shown!=='pick')picker();else fresh();
  if(k==='pick'){ // набор на компьютере открыт сразу, но народные карточки грузим, только когда к нему потянулись
    nextRow();if(!w||NAR.at)narod();else ['pointerenter','focusin'].forEach(function(e){tray.addEventListener(e,narod,{once:true});});}
  ansBar();if(!was&&!w)slide(true,end,h,y,a0);else if(end)toEnd();
}
/* закрытый набор: чтецу с экрана его не видно, а с клавиатуры он сам открывается. inert и visibility тут дорогие, пересчитывают каждый стикер */
function lock(v){tray.setAttribute('aria-hidden',String(v));}
tray.addEventListener('focusin',function(){if(!trayK){$('app').scrollTop=0;openTray('pick');}});
function still(v){if(shown==='pick'&&gridBox)gridBox.classList.toggle('zz',v&&!!gridBox.querySelector('.gif'));}
function slide(open,end,h,y,a0){
  var f=view==='all'?feed:vbox,low=end&&view==='all',an=[],t;dock.classList.toggle('shut',!open);lock(!open);
  if($('ans').hidden!==a0)h=Math.abs(y-dock.getBoundingClientRect().top); // вместе с панелью сменилась строка ответа
  function fin(){if(!mv)return;mv=null;clearTimeout(t);an.forEach(function(a){a.cancel();});feed.style.top=vbox.style.bottom=feed.style.bottom='';if(end)toEnd();if(!open){hold=false;stick=atEnd();}still(!open);downBtn();}
  if(!SLOW||!dock.animate||h<2){mv=fin;fin();return;}
  if(open)f.style[low?'top':'bottom']=-h+'px';else if(low)toEnd();
  var o={duration:open?190:150,easing:'cubic-bezier(.2,.8,.2,1)'},k=[{transform:'translateY('+(open?h:-h)+'px)'},{transform:'none'}];
  an.push(dock.animate(k,o));if(low)an.push(feed.animate(k,o));mv=fin;an[0].onfinish=fin;t=setTimeout(fin,o.duration+120);
}
/* человек листает ленту сам: набор уезжает, лента при этом не дёргается к концу */
function backToFeed(){if(!trayK||wide())return;openTray('',false,true);hold=true;}
function avas(){
  if(shown==='pick'&&gridBox)pk.sc={k:pk.tab+pk.th+pk.q,y:gridBox.scrollTop};if(cio){cio.disconnect();cio=null;}tray.innerHTML='';shown='ava';nx=secRow=gridBox=null;
  var h=el('div','th1'),s=el('span');h.appendChild(s);h.appendChild(btn('mini','Наугад','',function(){setAva(pick(W.CHARS).id);mark(true);}));if(wide())h.appendChild(btn('mini','К стикерам','',function(){openTray('pick');}));tray.appendChild(h);var g=el('div','avs');tray.appendChild(g);
  function mark(scr){s.innerHTML='';s.appendChild(document.createTextNode('Вы на стене: '));s.appendChild(el('b','',W.CH[ava].name));g.querySelectorAll('button').forEach(function(b){var on=b.dataset.id===ava;b.setAttribute('aria-pressed',String(on));if(on&&scr)b.scrollIntoView({block:'nearest'});});}
  W.CHARS.forEach(function(c){var b=btn('',W.avatar(c.id),c.name,function(){setAva(c.id);mark();});b.dataset.id=c.id;g.appendChild(b);});mark(true);
}
var gridBox=null,chipBox=null,qt=0;
function picker(){
  tray.innerHTML='';shown='pick';nx=secRow=null;if(cio)cio.disconnect();
  var h=el('div','pk-h'),lab=el('label','fnd',null);lab.innerHTML=svg(IC.find);var i=el('input');i.type='search';i.placeholder='Найти: '+pick(FINDS);i.value=pk.q;i.maxLength=40;i.autocomplete='off';i.setAttribute('enterkeyhint','search');i.setAttribute('aria-label','Поиск по стикерам и гифкам');lab.appendChild(i);h.appendChild(lab);
  i.oninput=function(){clearTimeout(qt);qt=setTimeout(function(){pk.q=i.value.trim();grid();},70);};i.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();i.blur();}else if(e.key==='Escape'&&i.value){e.stopPropagation();i.value='';pk.q='';grid();}};
  var t=el('div','tabs');[['stk','Стикеры'],['gif','Гифки'],['nar','Народное']].forEach(function(r){var b=btn('',svg(IC[r[0]])+'<span>'+r[1]+'</span>',r[1],function(){pk.tab=r[0];pk.th=r[0]==='nar'?'new':'hot';pk.q='';i.value='';grid();});b.dataset.t=r[0];t.appendChild(b);});h.appendChild(t);h.appendChild(sw18());tray.appendChild(h);
  chipBox=el('div','chips');tray.appendChild(GRRow(chipBox));gridBox=el('div','grid');tray.appendChild(gridBox);
  cio=new IntersectionObserver(function(es){es.forEach(function(e){var b=e.target;if(e.isIntersecting){if(!b.firstChild)b._d();}else if(b.firstChild&&!b.querySelector('img'))b.innerHTML='';});},{root:gridBox,rootMargin:'160px 0px'});
  nextRow();grid();if(pk.sc&&pk.sc.k===pk.tab+pk.th+pk.q)gridBox.scrollTop=pk.sc.y;
}
/* переключатель 18+ */
function sw18(){var b=btn('r18','<span>18+</span><i></i>','',function(){if(adult)set18(false);else ask18();});b.id='r18';paint18(b);return b;}
function paint18(b){b=b||$('r18');if(!b)return;b.classList.toggle('on',adult);b.setAttribute('role','switch');b.setAttribute('aria-checked',String(adult));b.setAttribute('aria-label','Режим 18+, с матом');b.title=adult?'18+ включён: мат виден':'18+ выключен: мат спрятан';}
function set18(on){
  adult=on;ls('gr-wall-18',on?'1':'0');lfAt=0;left();goal(on?'wall_18_on':'wall_18_off');
  if(!on){sel=sel.filter(function(o){return !isMat(o.x,uOf(o));});if(re&&byNum(re.n)&&hid(byNum(re.n)))re=null;ansBar();slots();}
  var end=atEnd(),y=feed.scrollTop,h=feed.scrollHeight;order.forEach(function(id){var p=posts[id],was=p._e;if(hid(p)===!!p._h&&!p.re)return;io.unobserve(was);was.replaceWith(render(p));io.observe(p._e);});
  marks();if(end)toEnd();else feed.scrollTop=y+feed.scrollHeight-h;fill();paint18();if(shown==='pick'){sync();grid();}
  toast(on?'18+ включён. Мат снова на стене.':'Мат спрятан: и в наборе, и в ленте.');
}
function ask18(){ // первый раз человек сам подтверждает возраст, дальше просто переключает
  if(T18||ls('gr-wall-18ok')){set18(true);return;}
  var ov=el('div','a18'),bx=el('div','a18-in');ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Вам есть 18?');ov.appendChild(bx);bx.innerHTML='<em>18+</em><b>Вам есть 18?</b><span>В этом режиме на стене и в наборе появится мат.</span>';
  bx.appendChild(btn('pri','Да, мне есть 18','',function(){ls('gr-wall-18ok','1');off();set18(true);}));bx.appendChild(btn('sec2','Нет, без мата','',function(){off();}));
  function off(){ov.remove();document.removeEventListener('keydown',k);var b=$('r18');if(b)b.focus({preventScroll:true});}function k(e){if(e.key==='Escape')off();}document.addEventListener('keydown',k);ov.onclick=function(e){if(e.target===ov)off();};document.body.appendChild(ov);bx.querySelector('.sec2').focus({preventScroll:true});
}
/* один раз говорим тем, кто привык к стене с матом, куда он делся */
function tell18(){if(adult||ls('gr-wall-18t')||!ls('gr-wall-hi')||!order.some(function(id){return posts[id]._h;}))return;ls('gr-wall-18t','1');setTimeout(function(){toast('Мат теперь спрятан. Вернуть: кнопка «18+» в наборе стикеров.',7000);},900);}
function sect(t,n){var e=el('div','sec');e.appendChild(el('b','',t));if(n)e.appendChild(el('span','',n));gridBox.appendChild(e);}
function box(c){var b=el('div','g '+c);gridBox.appendChild(b);return b;}
var kq=0;
function grid(){if(!gridBox||shown!=='pick')return;grid0();gk=key();}
function grid0(){
  cio.disconnect();gridBox.onscroll=null;if(secRow){secRow.remove();secRow=null;}gridBox.innerHTML='';gridBox.scrollTop=0;chipBox.innerHTML='';kq++;
  tray.querySelectorAll('.tabs button').forEach(function(b){var on=!pk.q&&b.dataset.t===pk.tab;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
  if(pk.q){ // ищем сразу везде
    chipBox.hidden=true;nextRow();var all=finder()(pk.q),r=all.filter(function(o){return ok18(o.x,NAR.u);}),s=r.filter(function(o){return !o.g&&!o.n;}).slice(0,60),g=r.filter(function(o){return o.g;}).slice(0,40),n=r.filter(function(o){return o.n;}).slice(0,30),X=function(o){return o.x;};
    words(pk.q);if(s.length){sect('Стикеры',r.filter(function(o){return !o.g&&!o.n;}).length);cells(box('gs'),s.map(X));}if(g.length){sect('Гифки',r.filter(function(o){return o.g;}).length);cells(box('gg'),g.map(X));}if(n.length){sect('Народное',n.length);cells(box('gn'),n.map(X));}
    if(klipy)live(pk.q);
    findOld(pk.q);
    var no=el('div','none');no.appendChild(el('span','',r.length?'Нужен свой вариант?':all.length?'Такое есть только в режиме 18+.':'Такого стикера ещё нет.'));no.appendChild(btn('pri','Собрать «'+pk.q.replace(/</g,'&lt;').slice(0,24)+'»','',function(){make('s',pk.q);}));gridBox.appendChild(no);return;
  }
  var chips=[],nar=pk.tab==='nar',RU={};REC.forEach(function(r){if(r.m)RU[r.x]=r.m;});if(show18(REC.map(function(r){return r.x;}),RU).length)chips.push(['rec','Недавние']);
  if(nar)chips.push(['new','Новые'],['top','Популярные']);else{if(pk.tab==='stk'&&rid)chips.push(['reb','Без слов']);chips.push(['hot','Хиты']);W.THEMES.forEach(function(t){if((adult||t[0]!=='mat')&&t[0]!=='hit'&&(t[0]!=='gorod'&&t[0]!=='vre'||pk.tab==='stk'))chips.push(t);});chips.push(['all','Все']);}
  if(!chips.some(function(c){return c[0]===pk.th;}))pk.th=nar?'new':'hot';
  if(!nar&&pk.tab==='stk'&&!rid)chips.splice(chips[0][0]==='rec'?2:1,0,['reb','Без слов']);
  chipBox.hidden=false;nextRow();if(!rid&&!nar&&!re){chipBox.appendChild(btn('rdl',svg(IC.clock)+'<span>Когда и где</span>','',function(){whenAsk({});}));var rn=btn('rdl',svg(IC.note)+'<span>Загадать песню</span>','',riddle);chipBox.appendChild(rn);}chips.forEach(function(c){var b=btn(pk.th===c[0]?'on':'',c[1],'',function(){var l=chipBox.scrollLeft;pk.th=c[0];grid();chipBox.scrollLeft=l;});chipBox.appendChild(b);});
  if(qOn()&&!nar&&pk.th==='hot'&&pk.tab==='stk'){sect('Подойдёт к вопросу');cells(box('gs'),dayQ().h.map(byText).filter(Boolean));sect('Хиты');}
  if(pk.th==='rec'){cells(box('mix'),REC.map(function(r){return r.x;}),RU);return;}
  if(nar){
    if(!NAR.items.length){var e=el('div','none');e.appendChild(el('span','',NAR.at?'Пока пусто. Соберите первый народный стикер, он появится здесь у всех.':'Открываем…'));if(NAR.at)e.appendChild(btn('pri','Собрать своё','',function(){make('s');}));gridBox.appendChild(e);return;}
    var a=NAR.items.slice();if(pk.th==='top')a.sort(function(x,y){return y.c-x.c;});cells(box('gn'),a.map(function(x){return 'u:'+x.id;}));return;}
  var src=pk.tab==='gif'?W.GIFS:W.STICKERS,l=pk.th==='hot'?W.HOT.filter(function(x){return (x.id[0]==='g')===(pk.tab==='gif');}):pk.th==='all'?src:src.filter(function(x){return x.th===pk.th;});
  if(pk.th==='slo'&&pk.tab==='stk'&&W.SECT){slova(W.SECT,'gs gw');return;}
  if(pk.th==='vre'&&pk.tab==='stk'){slova(W.WSECT,'gs gw');return;}
  if(pk.th==='reb'&&pk.tab==='stk'){slova(W.PSECT,'gs gp');return;}
  cells(box(pk.tab==='gif'?'gg':'gs'),l.map(function(x){return x.id;}));if(pk.tab==='gif'&&klipy&&pk.th==='hot')live('');
  if(pk.th==='gorod'){var ng=el('div','none');ng.appendChild(el('span','','Вашего города нет?'));ng.appendChild(btn('pri','Сделать знак со своим','',function(){make('s','МОЙ ГОРОД','znak');}));gridBox.appendChild(ng);}
}
/* «Слова»: пятьсот стикеров по разделам, второй ряд кнопок прыгает к нужному и подсвечивает тот, что сейчас на экране */
var secRow=null;
function slova(SC,cls){
  var r=el('div','chips sub'),H=[],B=[],cur=-1,lock=0;secRow=GRRow(r);gridBox.parentNode.insertBefore(secRow,gridBox);
  function on(i,scr){if(i===cur)return;if(B[cur])B[cur].classList.remove('on');cur=i;B[i].classList.add('on');if(scr!==false)r.scrollTo({left:B[i].offsetLeft-r.clientWidth/2+B[i].offsetWidth/2,behavior:'smooth'});}
  SC.forEach(function(s,i){sect(s.n,s.l.length);H.push(gridBox.lastElementChild);cells(box(cls),s.l.map(function(x){return x.id;}));
    var b=btn('',s.n,'',function(){lock=Date.now()+300;gridBox.scrollTop=H[i].offsetTop-gridBox.offsetTop;pk.sec=i;on(i);});B.push(b);r.appendChild(b);});
  gridBox.onscroll=function(){if(!secRow||Date.now()<lock)return;var y=gridBox.scrollTop+gridBox.offsetTop+40,k=0;H.forEach(function(h,i){if(h.offsetTop<=y)k=i;});pk.sec=k;on(k);};on(0,false);
}
/* набрали несколько слов: показываем, какими стикерами это сказать, и ставим все одним нажатием */
function words(q){
  if(!/\S\s+\S/.test(q))return;finder();var p=window.GRFind.phrase(find.all.filter(function(o){return ok18(o.x);}))(q),L=p.l;if(L.length<2)return;
  sect('Сказать стикерами',p.miss.length?'нет слова: '+p.miss.slice(0,2).join(', '):L.length>lim()?'за раз влезает '+lim():'');var h=gridBox.lastElementChild;
  if(L.length<=lim()){var b=btn('mini put','Поставить фразу','',function(){sel=[];L.forEach(function(o){add(o.x,{});});});h.appendChild(b);}
  cells(box('gs gw'),L.map(function(o){return o.x;}));
}
function live(q){ // настоящие гифки, если автор сайта подключил KLIPY
  var id=kq,s=el('div','sec');s.appendChild(el('b','','Живые гифки'));s.appendChild(el('span','','Powered by KLIPY'));var b=el('div','g gg');gridBox.appendChild(s);gridBox.appendChild(b);
  jget('gif='+encodeURIComponent(q)).then(function(d){if(id!==kq)return;if(!d.items.length){s.remove();return;}var U={};d.items.forEach(function(k){var m=[k.w,k.h,'kl',k.u];m.sig={k:k.k,u:k.u,w:k.w,h:k.h,s:k.s};U['k:'+k.k]=m;});cells(b,Object.keys(U),U);}).catch(function(){s.remove();});
}
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&trayK&&!wide()&&!document.querySelector('[role=dialog]')){openTray('');$('openBtn').focus({preventScroll:true});}});
/* «Ответить» и хэштеги сами открывают набор, остальные нажатия в ленте его сворачивают */
var grab=false,ty=0;
[feed,$('vw')].forEach(function(f){
f.addEventListener('click',function(e){if(trayK&&!e.target.closest('.rp,.tg,.empty,.nq button,.vh button,.rb,.wd'))openTray('');});
f.addEventListener('wheel',function(e){if(Math.abs(e.deltaY)>3)backToFeed();},{passive:true});
f.addEventListener('touchstart',function(e){ty=e.touches[0].clientY;},{passive:true});
f.addEventListener('touchmove',function(e){if(Math.abs(e.touches[0].clientY-ty)>14)backToFeed();},{passive:true});});
feed.addEventListener('pointerdown',function(e){grab=e.pointerType==='mouse';});addEventListener('pointerup',function(){grab=false;});
feed.addEventListener('scroll',function(){if(grab)backToFeed();},{passive:true});
feed.addEventListener('keydown',function(e){if(/^(Page|Arrow)(Up|Down)$|^(Home|End)$/.test(e.key))backToFeed();});

/* ---------- виды ленты (29.12 по слову автора): одна строка кнопок над стеной. Стена общая, это только отбор ---------- */
var VW=[['all','Всё'],['reb','Ребусы'],['q','Вопрос дня'],['top','Топ дня'],['pol','Политика'],['byt','Быт'],['lov','Любовь'],['city','Мой город']],view='all',vbox=$('vw'),vkey='',vat=0,vown=[],vio=null,qSeen=ls('gr-wall-q'),rSeen=ls('gr-wall-rs'),rDone={},myc=ls('gr-wall-city')||'';
if(!W.ST[myc]||myc[0]!=='c')myc='';
var vcy='',wn0=null,cSeen=ls('gr-wall-ws');function vc(){return vcy||myc;} // vcy: чужой город, открытый из ленты; свой при этом не меняется
function dayQ(){return W.dayQ?W.dayQ(mskDay()):null;}
function qOn(){return view==='q'&&!re&&!rid&&!!dayQ();}
function byText(t){var r=null;W.STICKERS.forEach(function(x){if(x.text===t&&x.th!=='mat'&&(!r||x.id[0]==='w'))r=x;});return r&&r.id;}
function viewRow(){
  var n=$('vws'),r=el('div','chips vr');VW.forEach(function(v){var b=btn('',v[1],'',function(){if(view===v[0]&&v[0]!=='all'&&!(v[0]==='city'&&vcy)){vbox.scrollTo({top:0,behavior:'smooth'});loadView(false);}else{if(v[0]==='city'&&vcy){vcy='';view='';wn0=null;}setView(v[0]);}});b.removeAttribute('title');b.dataset.v=v[0];r.appendChild(b);});n.appendChild(GRRow(r));paintViews();
}
function paintViews(){$('vws').querySelectorAll('button[data-v]').forEach(function(b){var v=b.dataset.v,on=v===view;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));if(v==='q')b.classList.toggle('hot',!on&&qSeen!==mskDay());if(v==='reb')b.classList.toggle('hot',!on&&!rSeen);if(v==='city')b.classList.toggle('hot',!on&&!cSeen);if(v==='city')b.textContent=myc?W.CH[W.ST[myc].ch]&&cityName(myc):'Мой город';if(on)b.scrollIntoView({block:'nearest',inline:'center'});});}
function cityName(c){var t=W.ST[c].text.toLowerCase();return t.replace(/(^|[\s-])([а-яё])/g,function(m,a,b){return a+b.toUpperCase();}).replace(/-На-/g,'-на-');}
function setView(v){
  if(v===view)return;view=v;if(v==='q')ls('gr-wall-q',qSeen=mskDay());if(v==='reb'){ls('gr-wall-rs',rSeen='1');rDone=Object.assign({},RB);}if(v==='city')ls('gr-wall-ws',cSeen='1');else vcy='';paintViews();ansBar();var all=v==='all';vbox.hidden=all;feed.classList.toggle('under',!all);if(vio){vio.disconnect();vio=null;}vbox.innerHTML='';vkey='';downBtn();if(all)return;
  goal('wall_view_'+v);vio=new IntersectionObserver(function(es){es.forEach(function(e){e.target.classList.toggle('on',e.isIntersecting);});},{root:vbox,rootMargin:'120px 0px'});
  if(v==='city'&&!vc()){cities();return;}vhead(0);for(var i=0;i<3;i++)vbox.appendChild(el('div','skel'));loadView(false);
}
function loadView(quiet){
  var v=view,c=vc();if(v==='all'||v==='city'&&!c||quiet&&Date.now()-vat<(v==='reb'?6e4:14000))return;vat=Date.now();
  jget('vw='+v+(v==='city'?'&c='+c:v==='reb'?'&p='+W.PICS.length:'')).then(function(d){if(view!==v||v==='city'&&vc()!==c)return;drawView(d);}).catch(function(){if(view!==v||quiet)return;vhead(0);vbox.appendChild(el('p','vn','Не догрузилось. Дело в сети или в нас.'));});
}
function drawView(d){
  var l=d.items.slice(),k;if(view==='q'||view==='reb')vown.forEach(function(o){if(!!o.rb===(view==='reb')&&!l.some(function(p){return p.id===o.id;}))l.unshift(o);});if(view==='city'){wn0=d.w||wn0;vown.forEach(function(o){var z=W.isWhen(o.it);if(!z||z.c!==vc()||l.some(function(p){return p.id===o.id;}))return;l.unshift(o);if(wn0&&d.w){wn0={n:wn0.n+1,t:up(wn0.t,z.t),p:up(wn0.p,z.p)};}});}l=l.filter(function(p){return !hidden[p.id]&&!hid(p);});if(view==='reb')l=mix(l);
  k=view+vc()+(view==='city'?JSON.stringify(wn0):'')+l.map(function(p){return p.id+p.l;}).join();if(k===vkey)return;vkey=k;var y=vbox.scrollTop;if(view==='reb'&&!l.length)return;vio.disconnect();vhead(view==='q'?Math.max(d.n||0,l.length):l.length);
  l.forEach(function(p,i){var q=Object.assign({},p);if(p.rb)q.rb=Object.assign({},p.rb);var e=render(q);e.removeAttribute('id');if(view==='q'||view==='reb'){var z=e.querySelector('.qd');if(z)z.remove();}if(view==='city'){var wd=e.querySelector('.wd');if(wd)wd.remove();}if(view==='top')e.appendChild(el('div','rk'+(i<3?' r'+(i+1):''),i+1));vbox.appendChild(e);vio.observe(e);});
  if(!l.length)vbox.appendChild(el('p','vn',{q:'Пока никто не ответил. Будьте первым.',top:'За сутки пока ни одного сердечка. Поставьте первое.',city:'Про ваш город пока молчат. Приклейте первым.'}[view]||'По этой теме пока тихо.'));
  else vbox.appendChild(el('p','vn',view==='reb'?'Кто что ответил, не записываем. Считаем только, сколько угадали.':view==='top'?'Одно сердечко от человека. Себе не считается.':'Это всё за последнее время. Вся стена во вкладке «Всё».'));vbox.scrollTop=y;
}
/* порядок ребусов: сначала неотгаданные, свежие от людей вперемежку с готовыми, отгаданные до открытия вкладки внизу */
function mix(l){var A=[],B=[],D=[],r=[];l.forEach(function(p){(rDone[p.id]?D:p.s?B:A).push(p);});while(A.length||B.length){if(A.length)r.push(A.shift());if(B.length)r.push(B.shift());}return r.concat(D);}
function paintScore(){var e=vbox.querySelector('.vr-s');if(!e)return;var s=score();e.textContent=s.n?'Вы угадали '+fmtN(s.w)+' из '+fmtN(s.n):'Картинки вместо слов. Угадайте, что за песня.';}
function vhead(n){ // шапка вида: у вопроса и города своя, у тем не нужна
  vbox.innerHTML='';if(view==='q'){var q=dayQ(),h=el('div','vh vq');h.appendChild(el('small','','Вопрос дня'));h.appendChild(el('b','',q.q));h.appendChild(btn('','Ответить стикером','',answer));if(n)h.appendChild(el('span','',fmtN(n)+' '+plural(n,['ответ','ответа','ответов'])));vbox.appendChild(h);}
  else if(view==='reb'){var g=el('div','vh vq vr1');g.appendChild(el('small','','Музыкальные ребусы'));g.appendChild(el('b','','Угадай песню по стикерам'));g.appendChild(el('span','vr-s'));g.appendChild(btn('',svg(IC.note)+'Загадать песню','',riddle));vbox.appendChild(g);paintScore();}
  else if(view==='city'){var c=el('div','vh vc'),i=el('i');i.innerHTML=art(vc());c.appendChild(i);var t=el('div');t.appendChild(el('b','',cityName(vc())));t.appendChild(btn('sm','Сменить город','',function(){vbox.innerHTML='';vkey='';cities();}));c.appendChild(t);c.appendChild(btn('','Приклеить','',function(){add(vc(),{});openTray('pick',true);}));vbox.appendChild(c);vbox.appendChild(whenBox());}
}
/* «Когда и где»: что чаще выбирают в этом городе за двое суток. Нажал на строку — окно откроется с этим же временем или местом */
function up(a,x){if(!x)return a;var o=a.map(function(z){return z.slice();}),f=o.filter(function(z){return z[0]===x;})[0];if(f)f[1]++;else o.push([x,1]);return o.sort(function(m,n){return n[1]-m[1];});}
function plc(x){var t=W.ST[x].text.toLowerCase();return t[0].toUpperCase()+t.slice(1);}
function whenBox(){
  var c=vc(),b=el('div','vh vq wb'),w=wn0;b.appendChild(el('small','','Когда и где'));
  if(!w)b.appendChild(el('b','','Смотрим, что выбирают…'));
  else if(w.n){var t=w.t[0],p=w.p[0];b.appendChild(el('b','','Чаще всего: '+[t&&'в\u00a0'+W.ST[t[0]].text,p&&plc(p[0]).toLowerCase()].filter(Boolean).join(', ')));
    var g=el('div','wb-g');[['t',w.t],['p',w.p]].forEach(function(r){if(!r[1].length)return;var k=el('div'),mx=r[1][0][1];r[1].slice(0,4).forEach(function(z){var y=btn('wb-r','',(r[0]==='t'?W.ST[z[0]].text:plc(z[0]))+', голосов: '+z[1]+'. Выбрать так же',function(){var o={c:c};o[r[0]]=z[0];whenAsk(o);});y.style.setProperty('--w',Math.max(8,Math.round(z[1]/mx*100))+'%');y.appendChild(el('span','',r[0]==='t'?W.ST[z[0]].text:plc(z[0])));y.appendChild(el('em','',fmtN(z[1])));k.appendChild(y);});g.appendChild(k);});b.appendChild(g);
  }else b.appendChild(el('b','','Пока никто не выбрал. Начните первым'));
  b.appendChild(btn('','Выбрать время и место','',function(){whenAsk({c:c});}));b.appendChild(el('span','',W.WHENNOTE));return b;
}
function whenAsk(o){
  if(!openWall){toast(ERR.closed);return;}
  GRWhen({c:o.c||vc(),t:o.t,p:o.p,name:cityName,pop:function(c){return jget('vw=city&c='+c).then(function(d){return d.w;});}}).then(function(r){if(!r)return;if(rid)noRiddle();re=null;sel=[];[r.c,r.t,r.p].filter(Boolean).forEach(function(x){add(x,{});});send();});
}
function cityOf(c){if(!myc){myc=c;ls('gr-wall-city',c);}vcy=c===myc?'':c;if(view==='city'){view='';}wn0=null;setView('city');}
function answer(){if(re){re=null;}pk.q='';pk.tab='stk';pk.th='hot';openTray('pick',true);}
/* левая колонка на компьютере: под темами вопрос дня и три верхних места топа. Топ спрашиваем раз в десять минут и только у видимой страницы */
var lfAt=0;
function left(){
  var b=$('lfx');if(!b)return;b.hidden=!LEFT.matches;if(b.hidden)return;
  var q=dayQ(),c=b.querySelector('.lf-q');if(q&&(!c||c._q!==q.q)){if(c)c.remove();c=el('div','lf-c lf-q');c._q=q.q;c.appendChild(el('small','','Вопрос дня'));c.appendChild(el('b','',q.q));c.appendChild(btn('','Ответить стикером','',function(){setView('q');answer();}));b.insertBefore(c,b.firstChild);}
  if(document.hidden||Date.now()-lfAt<6e5)return;lfAt=Date.now();jget('vw=top').then(function(d){leftTop(d.items);}).catch(function(){});
}
function leftTop(l){
  var b=$('lfx'),o=b.querySelector('.lf-t');if(o)o.remove();l=l.filter(function(p){return !hidden[p.id]&&!hid(p);}).slice(0,3);if(!l.length)return;
  o=el('div','lf-c lf-t');o.appendChild(el('small','','Топ дня'));l.forEach(function(p,i){var r=btn('','','Место '+(i+1)+', сердечек: '+p.l,function(){setView('top');});r.appendChild(el('i','',i+1));var s=el('span');p.it.forEach(function(x){var k=el('i');k.innerHTML=art(x,p.u);s.appendChild(k);});r.appendChild(s);var h=el('em');h.innerHTML=svg(IC.like||IC.heart);h.appendChild(document.createTextNode(p.l));r.appendChild(h);o.appendChild(r);});b.appendChild(o);
}
/* окно растянули или сузили: набор переезжает направо или обратно под поле отправки */
function lay(){
  var w=wide(),h=w?$('app'):$('dock');if(tray.parentNode!==h)h.appendChild(tray);
  if(mv)mv();if(w){dock.classList.remove('shut');lock(false);if(trayK!=='pick')openTray('pick');}else{trayK='';dock.classList.add('shut');lock(true);$('openBtn').setAttribute('aria-expanded','false');}slots();left();
}
[WIDE,LEFT].forEach(function(m){m.addEventListener('change',lay);});setInterval(function(){if(LEFT.matches)left();},60000);
function viewMine(p){vown.unshift(p);vkey='';drawView({items:[],n:0});loadView(false);vbox.scrollTop=0;}
function cities(){
  var h=el('div','vh vq');h.appendChild(el('small','','Мой город'));h.appendChild(el('b','','Откуда вы?'));vbox.appendChild(h);var lab=el('label','fnd');lab.innerHTML=svg(IC.find);var i=el('input');i.type='search';i.placeholder='Найти город';i.autocomplete='off';i.setAttribute('aria-label','Найти город');lab.appendChild(i);vbox.appendChild(lab);var g=el('div','vcs');vbox.appendChild(g);
  function draw(){var q=window.GRFind.norm(i.value);g.innerHTML='';W.CITIES.filter(function(c){return !q||window.GRFind.norm(c.text+' '+c.tag).split(' ').some(function(w){return w.indexOf(q)===0;})||window.GRFind.norm(c.text).indexOf(q)===0;}).forEach(function(c){g.appendChild(btn('',cityName(c.id),'',function(){myc=c.id;vcy='';wn0=null;ls('gr-wall-city',myc);paintViews();vhead(0);loadView(false);}));});if(!g.firstChild)g.appendChild(el('p','vn','Такого города в наборе пока нет.'));}
  i.oninput=draw;draw();
}
/* ---------- подсказка следующего слова: выбрали «я», на месте ряда тем появились «хочу», «говорю», «устал». Место то же, набор не прыгает ---------- */
var nx=null,nxOff=false;
function nextRow(){
  if(!sel.length)nxOff=false;var w=sel.map(function(o){return W.ST[o.x];}),last=w[w.length-1],l=[];
  if(shown==='pick'&&chipBox&&!nxOff&&!rid&&sel.length&&sel.length<MAX&&last&&W.next)l=W.whenNext(sel.map(function(o){return o.x;}));if(!l.length&&shown==='pick'&&chipBox&&!nxOff&&!rid&&sel.length&&sel.length<MAX&&last&&W.next)l=W.next(w.filter(Boolean).map(function(s){return s.text;})).map(function(t){return byText(t.toUpperCase());}).filter(Boolean).slice(0,12);
  var row=chipBox&&GRRow(chipBox);if(!l.length){if(nx){nx.remove();nx=null;}if(row)row.classList.remove('gone');return;}
  var r=el('div','chips nx');r.appendChild(btn('th2',svg('<path d="M4 7h16M4 12h16M4 17h10"/>'),'Показать темы',function(){nxOff=true;nextRow();}));r.appendChild(el('span','','Дальше:'));l.forEach(function(x){var b=btn('',W.ST[x].text.toLowerCase(),'',function(){add(x,{});});b.removeAttribute('title');r.appendChild(b);});
  var n=GRRow(r);if(nx)nx.replaceWith(n);else tray.insertBefore(n,row);nx=n;row.classList.add('gone');
}

/* ---------- «Своё»: конструктор и рисовалка. Фото и гифки с телефона не принимаем ---------- */
function make(mode,text,ch){if(!takeMemes||!openWall){toast(openWall?'Своё пока не принимаем, вахтёр разбирает завал.':ERR.closed);return;}goal('wall_make');signed='';GRMake.open({mode:mode,text:text,ch:ch,done:function(rc){return sign({html:W.recipe(rc),stk:rc.k==='s',words:rc.k==='s'?rc.t:rc.t.map(function(z){return z.t;}).join(' ')},function(g){return submit({rc:rc,tag:g},{rc:rc,k:'rc',w:rc.k==='s'?194:240,h:rc.k==='s'?184:180});});},other:other});}
/* перед отправкой спрашиваем подпись для поиска; «Назад» возвращает в редактор, не отправилось — подпись не теряется */
var signed='';
function sign(o,f){o.value=signed;return GRSign(o).then(function(g){if(g===null)return false;signed=g;return f(g).then(function(ok){if(ok!==false)signed='';return ok;});});}
function other(){signed='';GRDraw.open({mode:'graf',done:pic});}
function pic(r){return sign({html:'<img alt="" src="'+r.url+'">',words:r.txt},function(g){return submit({d64:r.url.slice(r.url.indexOf(',')+1),k:r.k,tag:g,tx:r.txt},{url:r.url,k:r.k,w:r.w,h:r.h});});}
function submit(b,w){
  return api(Object.assign({action:'meme',av:ava},b)).then(function(d){
    if(!d.ok){toast(d.error==='fast'&&d.left?'Ещё '+Math.ceil(d.left/1000)+' с. Своё принимаем по одному в минуту.':ERR[d.error]||'Не отправилось. Попробуйте ещё раз.',5000);return false;}
    if(d.live){own(d.item.id);setTotal(total+1);setView('all');place(d.item,true);marks();openTray('');toEnd(true);boom($('makeBtn'),26);NAR.at=0;toast('Уже на стене! Стикер теперь есть и в «Народном».',5200);return true;}
    w.id=d.id;w.av=ava;w.at=Date.now();w.w=d.w||w.w;w.h=d.h||w.h;waits.unshift(w);saveWaits();setView('all');place(waitPost(w),true);marks();openTray('');toEnd(true);boom($('makeBtn'),26);toast('Ушло на проверку. Пройдёт — появится у всех.',5200);return true;
  }).catch(function(){toast('Не отправилось. Проверьте сеть, работа никуда не делась.');return false;});
}

function boom(at,n){ // конфетти из хлопушки
  if(matchMedia('(prefers-reduced-motion:reduce)').matches||!at||!at.animate)return;var r=at.getBoundingClientRect(),c=['#e5303b','#ffd23f','#2aa7e0','#39b36b','#ff7bb0','#7a3fe0'];
  for(var i=0;i<n;i++){(function(){var s=el('i','boom');s.style.left=r.left+r.width/2+'px';s.style.top=r.top+r.height/2+'px';s.style.background=c[i%6];document.body.appendChild(s);var a=-Math.PI*(.15+Math.random()*.9),d=60+Math.random()*(n>10?210:50),x=Math.cos(a)*d,y=Math.sin(a)*d;
    s.animate([{transform:'none',opacity:1},{transform:'translate('+x+'px,'+y+'px) rotate('+Math.random()*700+'deg)',opacity:1,offset:.6,easing:'ease-in'},{transform:'translate('+x*1.2+'px,'+(y+120)+'px) rotate('+Math.random()*1200+'deg)',opacity:0}],{duration:900+Math.random()*500,easing:'cubic-bezier(.15,.8,.4,1)'}).onfinish=function(){s.remove();};})();}
}

/* ---------- очередь у стены: сбоку на компьютере и в приветствии ---------- */
function crowd(line,n){
  var must=['goose','capy','cat','window'],rest=Object.keys(SAY).filter(function(i){return must.indexOf(i)<0;}).sort(function(){return Math.random()-.5;}).slice(0,Math.max(0,n-4));
  must.slice(0,n).concat(rest).sort(function(){return Math.random()-.5;}).forEach(function(id){var b=el('span');b.dataset.id=id;b.innerHTML=W.body(id);b.onclick=function(){speak(line,b);};line.appendChild(b);});
  var si=0;return setInterval(function(){if(document.hidden||!line.offsetParent)return;speak(line,line.children[(si+=1+Math.floor(Math.random()*2))%line.children.length]);},3400);
}
function speak(line,b){var o=line.querySelector('.say');if(o)o.remove();var s=el('span','say',SAY[b.dataset.id]||'Когда?');b.appendChild(s);b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');var r=s.getBoundingClientRect(),w=line.closest('.side,.hi-in'),c=(w||document.body).getBoundingClientRect(),m=r.left<c.left+6?c.left+6-r.left:r.right>c.right-6?c.right-6-r.right:0;if(m)s.style.marginLeft=m*2+'px';clearTimeout(line._t);line._t=setTimeout(function(){s.remove();},2600);}
function hello(){
  var ov=el('div','hi'),bx=el('div','hi-in');ov.appendChild(bx);ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Правила стены');
  bx.innerHTML='<div class="hi-w"><div class="spray"><b>Стена</b><b>госрасстрела</b><em>Всем к&nbsp;стене!</em></div><div class="lineup"></div></div><ul><li><i>1</i><span><b>Говорим стикерами.</b> Слов писать нельзя, зато до трёх наклеек за раз.</span></li><li><i>2</i><span><b>Одна запись в 15&nbsp;секунд.</b> У всех, даже у гуся.</span></li><li><i>3</i><span><b>Нет нужного? Соберите своё.</b> Простой стикер выйдет сразу, рисунки и новые слова после проверки.</span></li></ul><p>Без имён и регистрации. Шутки взрослые, мат спрятан: он включается кнопкой «18+» в наборе стикеров. В своих карточках без мата. Не пройдут угрозы живым людям, чужие данные, реклама и запрещёнка.</p>';
  var l=bx.querySelector('.lineup'),iv=crowd(l,5),go=btn('pri','К стене!','',off);bx.appendChild(go);setTimeout(function(){if(l.children[0])speak(l,l.querySelector('[data-id=goose]')||l.children[0]);},700);
  function off(){clearInterval(iv);ls('gr-wall-hi','1');ov.classList.add('out');setTimeout(function(){ov.remove();},220);document.removeEventListener('keydown',k);boom(go,20);}function k(e){if(e.key==='Escape')off();}document.addEventListener('keydown',k);ov.onclick=function(e){if(e.target===ov)off();};document.body.appendChild(ov);go.focus({preventScroll:true});
}
if($('lineup'))crowd($('lineup'),5);
$('rulesBtn').onclick=hello;
$('shareBtn').onclick=function(){var u='https://gosrasstrel-queue.web.app/wall.html',t='Всем к стене! Тут говорят только стикерами:';if(navigator.share)navigator.share({title:'Стена госрасстрела',text:t,url:u}).catch(function(){});else if(navigator.clipboard)navigator.clipboard.writeText(t+' '+u).then(function(){toast('Ссылка скопирована. Зовите всех к стене.');});};

/* клавиатура телефона не должна закрывать панель, а лента — прыгать при смене высоты */
var vv=window.visualViewport;function vh(){var h=vv?vv.height:innerHeight;document.documentElement.style.setProperty('--vh',h+'px');$('app').classList.toggle('low',h<560);if(vv&&vv.offsetTop)scrollTo(0,0);}
if(vv){vv.addEventListener('resize',vh);vv.addEventListener('scroll',vh);}addEventListener('resize',vh);vh();
var lastH=feed.clientHeight,stick=true;feed.addEventListener('scroll',function(){if(!hold&&feed.clientHeight===lastH)stick=atEnd();},{passive:true});if(window.ResizeObserver)new ResizeObserver(function(){if(feed.clientHeight!==lastH){lastH=feed.clientHeight;if(stick&&!hold)feed.scrollTop=feed.scrollHeight;downBtn();}}).observe(feed);

/* заходы за всё время: Стена прибавляет к тому же счётчику, что и главная, правило общее (visit.js) */
function mskDay(t){return new Date((t||Date.now())+3*3600e3).toISOString().slice(0,10);}
if(window.GRVisit)GRVisit();
setAva(ava);viewRow();slots();lay();skel();load().then(function(){plan(5000);prep();});if(!ls('gr-wall-hi'))hello();if(location.hash==='#rebus')setView('reb');if(location.hash==='#gorod')setView('city');
})();
