/* Госрасстрел — страница «Прозрачность» (26.12).
   Показывает ответы серверных функций как есть, проверяет, что база закрыта для прямого чтения,
   и сверяет файлы сайта с открытой копией кода на GitHub по SHA-256. Ничего не записывает. */
(function(){
'use strict';
var REPO='ainexdaniel-afk/gosrasstrel-public',BR='main';
var TEST=/gosrasstrel-test|localhost|127\.0\.0\.1/.test(location.hostname);
var QS=new URLSearchParams(location.search);
var L=QS.get('lang');if(L!=='en'&&L!=='ru'){try{L=localStorage.getItem('gr-lang');}catch(e){}}
if(L!=='en')L='ru';else{try{localStorage.setItem('gr-lang','en');}catch(e){}}
if(QS.get('lang')==='ru'){try{localStorage.setItem('gr-lang','ru');}catch(e){}}
var EN=L==='en';
var $=function(id){return document.getElementById(id);};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var fmt=function(n){if(typeof n!=='number'||!isFinite(n))return '—';return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,EN?',':'\u00a0');};

var T={
 sat:'Satirical project · not a government service',brand:'Gosrasstrel',brandsub:'Unified queue portal',crumb:'Portal › Transparency',h1:'Transparency',
 lead:'This page shows, in real time, everything Gosrasstrel stores, who can read it, what Google Analytics collects and how to check the site against its open source code.',
 ssh:'SSH access is technically impossible: the site has no server of its own. The pages sit on Firebase static hosting (Google), and three small functions keep the counters. So instead of SSH, everything is open here.',
 dbh:'What the database stores',liveload:'Loading…',t1:'Tickets issued',t2:'Visits, all time',t3:'Visits today (Moscow time)',t4:'Resurrection passes',t5:'City battle votes',t6:'Candles in «Memory»',
 dbnote:'Below are the server responses exactly as they are. Any browser that opens the site gets them. They refresh every 10 seconds.',
 d1:'Tickets, reasons for applying (r0, r1… are reason numbers from the list on the site), visits today and all time.',
 d2:'City battle (c0, c1… are city numbers), resurrection passes (gold), people who chose execution over resurrection (ex).',
 d3:'The «Memory» section: number of candles and published names. Published names are already visible to everyone in «Memory», so here we only show how many there are.',
 alldocs:'Every record in the database',alldocsn:'This list follows the code of the server functions in the open repository. Gosrasstrel creates no other records.',
 rh:'Who can read the database directly',
 r1:'No visitor can: three server functions read and write the database, and only the site\u2019s author can see it directly in their Google console. The database access rules contain no permission for Gosrasstrel records, and anything not permitted is denied. A browser cannot read or change the database bypassing the site; it only sees the function responses shown above.',
 r2:'The Firebase database is shared with the author\u2019s other projects, so we don\u2019t publish its full rules here: they describe other people\u2019s apps. Instead, the button below tries right now to read Gosrasstrel records from the database without the site and shows what Google answers.',
 rbtn:'Check now',
 r3:'Code of the functions that read and write the database: <a href="https://github.com/'+REPO+'/blob/main/functions/index.js" target="_blank" rel="noopener">functions/index.js</a>, <a href="https://github.com/'+REPO+'/blob/main/functions/wall.js" target="_blank" rel="noopener">functions/wall.js</a> and <a href="https://github.com/'+REPO+'/blob/main/functions/memory.js" target="_blank" rel="noopener">functions/memory.js</a>. The functions run on Google\u2019s servers, so they can\u2019t be checked by hash like the site files below.',
 ih:'Who sees your IP address',
 i1:'<b>Our database: no.</b> We never write the address itself. To stop cheating we store a code computed from the address with a secret. The secret changes every day and the old one is erased; after that the code can\u2019t be turned back into an address. The exception is old candle and form codes from «Memory» made before the morning of 29 December 2026: they had no secret and are still in the database for now.',
 i2:'<b>Google: yes.</b> The site is on its hosting, so requests reach Google first. Under <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener">Google\u2019s rules</a> the hosting keeps request addresses for a few months. We can\u2019t switch that off.',
 i3:'<b>Server log: no address.</b> Google records the time of the request, the page address, the phone model and the browser. The site\u2019s author can see the log; it is kept for 30 days.',
 i4:'<b>Other sites: yes, as with any visit to them.</b> Some photos in «Memory» load from Wikimedia, music and the Peaceful Lights concert load from YouTube once you press «Listen» or «Watch here», and the file check button below contacts GitHub.',
 i5:'If nobody at all should see your address, use a VPN or Tor.',
 gh:'What Google Analytics collects',
 g1:'Since December 26, 2026, visits are counted by Google Analytics 4, property ID <code>G-XMKFK0GZH5</code>. Yandex Metrica is no longer on the site.',
 g2:'pages opened, where visitors came from, approximate country and city, phone model and browser;',
 g3:'page scrolling and clicks on external links;',
 g4:'clicks on site buttons, such as lighting a candle or going to an advertiser. These are events with names like <code>candle</code> or <code>promo_wayment</code>.',
 g6:'a tag in your browser: <code>_ga</code> cookies kept for up to two years. A random number in them lets Google tell a returning visitor from a new one. There is no name in it. Individual events are kept for 2 months, data tied to the tag for 14 months after the last visit.',
 offh:'How to opt out',off1:'Press the button: Analytics will stop loading in this browser and its tag will be erased. The site keeps working as before; the visit counter only adds «+1» with no data about you.',
 g5:'Your photo, name, ticket and the denunciation text never go to Google Analytics, and we don\u2019t have them on our server either. Names you send yourself through the «Memory» form are stored by us for moderation and don\u2019t go to Google Analytics either. There is no session recording and no click map. Connection code: <a href="https://github.com/'+REPO+'/blob/main/dist/ga.js" target="_blank" rel="noopener">dist/ga.js</a>.',
 fh:'Check the site against the open code',
 f1:'The button downloads every code file both from this site and from the open GitHub repository, computes SHA-256 for both and compares them. Images and fonts are not checked, only code and pages.',
 fbtn:'Check files',th1:'File',th2:'SHA-256 on the site',th3:'Result',selfh:'How to check it yourself',
 f2:'The hashes should match. There is one known difference: in the open copy, <code>memory-admin.js</code> has the admin email address replaced. Among the server functions, the only unpublished part is the rules that let simple stickers onto the Wall without manual review: knowing them would make the check easy to dodge. The GitHub copy is updated with every site release, so right after a release there may be a short mismatch.',
 back:'← Back to Gosrasstrel',foot:'Satirical project. Not a government service.'
};
var S={
 live:EN?'Live · updated ':'В реальном времени · обновлено ',err:EN?'The server did not answer, retrying':'Сервер не ответил, пробуем ещё раз',
 seen:EN?'Shown here':'Видно здесь',
 rTry:EN?'Asking the database…':'Спрашиваем базу…',
 rOk:EN?'Access denied, as it should be.':'Доступ запрещён, так и должно быть.',
 rOpen:EN?'The database answered with data. This should not happen, please tell us.':'База отдала данные. Так быть не должно, напишите нам.',
 rNet:EN?'Could not reach the database from this browser.':'Не получилось достучаться до базы из этого браузера.',
 rAt:EN?'Checked at ':'Проверено в ',
 fList:EN?'Getting the file list from GitHub…':'Получаем список файлов с GitHub…',
 fRun:EN?'Checking: ':'Проверяем: ',
 fSame:EN?'match':'совпадает',fDiff:EN?'differs':'отличается',fKnown:EN?'differs (admin email replaced)':'отличается (заменена почта админа)',
 fMiss:EN?'not on the site':'нет на сайте',fErr:EN?'could not download':'не скачался',
 fDone:function(a,b,k){return EN?(a+' of '+b+' files match'+(k?', '+k+' known difference':'')+'.'):(a+' из '+b+' файлов совпадают'+(k?', известных отличий: '+k:'')+'.');},
 fBad:function(n){return EN?(n+' files differ. If this is right after a release, try again in 5 minutes.'):('Отличаются файлов: '+n+'. Если сайт только что обновился, проверьте ещё раз через 5 минут.');},
 fGh:EN?'GitHub did not give the file list (it limits requests). Try again later or check by hand with the commands below.':'GitHub не отдал список файлов (у него есть лимит запросов). Попробуйте позже или проверьте вручную командами ниже.'
};

/* ---------- язык ---------- */
document.documentElement.lang=L;
if(EN){document.title='Transparency — what Gosrasstrel stores';
  [].forEach.call(document.querySelectorAll('[data-t]'),function(e){var k=e.getAttribute('data-t');if(T[k]!=null)e.innerHTML=T[k];});}
[].forEach.call(document.querySelectorAll('.lang a'),function(a){if(a.getAttribute('data-l')===L)a.className='on';});
[].forEach.call(document.querySelectorAll('a[href="/"]'),function(a){if(EN)a.href='/?lang=en';});

/* ---------- все записи базы (по коду функций) ---------- */
var DOCS=[
 ['gosrasstrel/counter','Число выданных талонов, счётчики причин обращения и время последнего изменения.','Number of tickets issued, reason counters and the time of the last change.',1,'целиком','in full'],
 ['gosrasstrel/visits-ДАТА','Заходы за один день по Москве. Число разбито на 20 частей, чтобы база выдерживала нагрузку.','Visits for one day, Moscow time. The number is split into 20 parts so the database can handle the load.',1,'сегодня и сумма за всё время','today and the all-time total'],
 ['gosrasstrel/cities','Голоса «Битвы городов»: одно число на город.','City battle votes: one number per city.',1,'целиком','in full'],
 ['gosrasstrel/gold-ДАТА','Выданные пропуска на воскрешение за раздачу.','Resurrection passes issued in the giveaway.',1,'текущая раздача','current giveaway'],
 ['gosrasstrel/resvote-ДАТА','Сколько человек выбрали расстрел вместо воскрешения.','How many people chose execution over resurrection.',1,'поле ex','field ex'],
 ['gosrasstrel/ref-КОД','Сколько друзей пришло по ссылке «Приведи друга». Только число, без имён.','How many friends came via a «Bring a friend» link. Only a number, no names.',0,'владельцу ссылки на его талоне','to the link owner on their ticket'],
 ['memory/…','Имена, которые прислали через форму «Памяти»: имя, годы, текст и источник.','Names sent through the «Memory» form: name, years, text and source.',0,'опубликованные в «Памяти», остальные только модератору','published ones in «Memory», the rest only to the moderator'],
 ['memory-stats/candles','Число зажжённых свечей.','Number of candles lit.',1,'целиком','in full'],
 ['memory-rl/…','Коды HMAC-SHA-256 от IP-адреса и случайного кода устройства, чтобы не накручивали свечи и не спамили форму. Секрет для них меняется каждые сутки, вчерашние коды стираются. Коды до утра 29 декабря 2026 года посчитаны по-старому, без секрета, и пока лежат в базе.','HMAC-SHA-256 codes of the IP address and a random device code, to stop candle cheating and form spam. Their secret changes every day and yesterday\u2019s codes are erased. Codes made before the morning of 29 December 2026 were computed the old way, without a secret, and are still in the database for now.',0,'не показываем: это данные посетителей','not shown: this is visitor data'],
 ['memory-config/telegram','Настройки уведомлений модератору в Telegram: туда приходит имя, отправленное через форму «Памяти».','Moderator notification settings for Telegram: a name sent through the «Memory» form arrives there.',0,'не показываем: служебные ключи','not shown: service keys'],
 ['wall/…','Записи «Стены»: номера стикеров, аватарка, время, число сердечек и одноразовый код автора.','Posts on the Wall: sticker numbers, avatar, time, likes and the author\u2019s one-day code.',0,'на «Стене», кроме кода автора','on the Wall, except the author code'],
 ['wall-likes/…','Кто поставил записи сердечко: дневные коды, как в wall-sys, чтобы одно сердечко не засчиталось дважды.','Who liked a post: one-day codes, as in wall-sys, so a like isn\u2019t counted twice.',0,'не показываем: это данные посетителей','not shown: visitor data'],
 ['wall-memes, wall-img…','Карточки и рисунки, которые посетители сделали сами: сама карточка, состояние проверки, число использований.','Cards and drawings made by visitors: the card itself, review state, number of uses.',0,'проверенные в «Народном», остальные только проверяющему','approved ones on the Wall, the rest only to the reviewer'],
 ['wall-sys/…','Счётчики «Стены» и защита от спама: коды HMAC-SHA-256 от IP-адреса и случайного кода устройства. Секрет для них меняется каждые сутки, поэтому вчерашний код с сегодняшним не связать.','Wall counters and spam protection: HMAC-SHA-256 codes of the IP address and a random device code. Their secret changes every day, so yesterday\u2019s code can\u2019t be linked to today\u2019s.',0,'не показываем: это данные посетителей и служебные ключи','not shown: visitor data and service keys'],
 ['gosrasstrel-test, memory-test, wall-test…','То же самое для тестового сайта.','The same for the test site.',0,'не показываем: тестовые нажатия','not shown: test clicks']
];
(function(){var ul=$('docs');if(!ul)return;var h='';DOCS.forEach(function(d){h+='<li><span class="k">'+esc(EN?d[0].replace('ДАТА','DATE').replace('КОД','CODE'):d[0])+'</span><span>'+esc(EN?d[2]:d[1])+'</span><span class="w '+(d[3]?'y':'n')+'">'+(d[3]?S.seen+': ':'')+esc(EN?d[5]:d[4])+'</span></li>';});
  h+='<li><span class="k">IP</span><span>'+(EN?'We don\u2019t write the address itself to the database, only the codes described above. Google, which hosts the site, does see it: details below.':'Сам адрес в базу не пишем, только коды, описанные выше. Но его видит Google, на чьём хостинге лежит сайт: подробности ниже.')+'</span><span class="w n">'+(EN?'not in the database':'в базе нет')+'</span></li>';ul.innerHTML=h;})();

/* ---------- живые данные ---------- */
var q=TEST?'&t=1':'',q1=TEST?'?t=1':'';
function get(u){return fetch(u,{cache:'no-store'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();});}
function sum(o){var n=0;for(var k in o){var v=Number(o[k]);if(isFinite(v))n+=v;}return n;}
function pretty(o){return JSON.stringify(o,null,2);}
function tick(){
  Promise.all([get('/api/count'+q1),get('/api/count?x=1'+q),get('/api/memory'+q1)]).then(function(a){
    var c=a[0]||{},x=a[1]||{},m=a[2]||{};
    $('j1').textContent=pretty(c);$('j2').textContent=pretty(x);
    var items=Array.isArray(m.items)?m.items.length:0;
    $('j3').textContent=pretty({candles:m.candles,items:EN?('['+items+' published names, see «Memory»]'):('['+items+' опубликованных имён, см. «Память»]')});
    $('vCount').textContent=fmt(c.count);$('vTotal').textContent=fmt(c.total);$('vToday').textContent=fmt(c.visits);
    $('vGold').textContent=fmt(x.gold);$('vCities').textContent=fmt(sum(x.cities||{}));$('vCandles').textContent=fmt(m.candles);
    var st=$('liveSt');st.className='live';var d=new Date();
    st.lastChild.textContent=S.live+d.toLocaleTimeString(EN?'en-GB':'ru-RU');
  }).catch(function(){var st=$('liveSt');st.className='live err';st.lastChild.textContent=S.err;});
}
tick();setInterval(function(){if(!document.hidden)tick();},10000);

/* ---------- отказ от Аналитики: метку gr-noga читает ga.js ---------- */
(function(){var b=$('gaBtn'),r=$('gaRes'),K='gr-noga';if(!b)return;
  function on(){try{return localStorage.getItem(K)==='1';}catch(e){return false;}}
  function wipe(){document.cookie.split(';').forEach(function(c){var n=c.split('=')[0].trim();if(/^_ga/.test(n))['','.'+location.hostname].forEach(function(d){document.cookie=n+'=;path=/;max-age=0'+(d?';domain='+d:'');});});}
  function paint(){b.textContent=on()?(EN?'Turn Analytics back on':'Включить Аналитику обратно'):(EN?'Turn off Analytics for me':'Отключить Аналитику у меня');
    r.textContent=on()?(EN?'Off in this browser. Another browser or phone has its own switch.':'В этом браузере отключена. В другом браузере или телефоне выключатель свой.'):'';}
  b.onclick=function(){try{if(on())localStorage.removeItem(K);else{localStorage.setItem(K,'1');window['ga-disable-G-XMKFK0GZH5']=true;wipe();}}catch(e){r.textContent=EN?'The browser did not let us save the choice.':'Браузер не дал сохранить выбор.';return;}paint();};
  paint();})();

/* ---------- прямое чтение базы ---------- */
var FS='https://firestore.googleapis.com/v1/projects/danilbelyatskiy/databases/(default)/documents/';
$('ruleBtn').addEventListener('click',function(){
  var b=this,res=$('ruleRes');b.disabled=true;res.textContent=S.rTry;
  var paths=['gosrasstrel/counter','memory','wall','wall-memes'];
  Promise.all(paths.map(function(p){return fetch(FS+p,{cache:'no-store',credentials:'omit'}).then(function(r){return r.text().then(function(t){return {p:p,s:r.status,t:t};});}).catch(function(){return {p:p,s:0,t:''};});}))
  .then(function(rs){var h='';rs.forEach(function(r){var status='';try{status=JSON.parse(r.t).error.status||'';}catch(e){}
      var cls=r.s===403?'ok':(r.s===200?'bad':'');var msg=r.s===403?S.rOk:(r.s===200?S.rOpen:S.rNet);
      h+='<div><code>GET …/documents/'+esc(r.p)+'</code> → <b>'+(r.s||'—')+' '+esc(status)+'</b>. <span class="'+cls+'">'+msg+'</span></div>';});
    h+='<div class="note">'+S.rAt+new Date().toLocaleTimeString(EN?'en-GB':'ru-RU')+'</div>';res.innerHTML=h;b.disabled=false;});
});

/* ---------- сверка файлов ---------- */
var EXT=/\.(html|js|css|json|txt|xml|webmanifest|svg)$/i;
function hex(buf){var a=new Uint8Array(buf),s='';for(var i=0;i<a.length;i++)s+=('0'+a[i].toString(16)).slice(-2);return s;}
function sha(u){return fetch(u,{cache:'no-store',credentials:'omit'}).then(function(r){if(r.status===404)return 'miss';if(!r.ok)throw new Error(r.status);return r.arrayBuffer().then(function(b){return crypto.subtle.digest('SHA-256',b);}).then(hex);});}
$('cmpBtn').addEventListener('click',function(){
  var b=this,res=$('cmpRes'),tbl=$('cmpTbl'),tb=tbl.querySelector('tbody');b.disabled=true;res.textContent=S.fList;tb.innerHTML='';
  fetch('https://api.github.com/repos/'+REPO+'/git/trees/'+BR+'?recursive=1',{cache:'no-store',credentials:'omit'}).then(function(r){if(!r.ok)throw new Error(r.status);return r.json();}).then(function(j){
    var files=(j.tree||[]).filter(function(t){return t.type==='blob'&&(/^dist\/[^/]+$/.test(t.path)||t.path==='dist/en/index.html')&&EXT.test(t.path);}).map(function(t){return t.path.slice(5);});
    files.sort();tbl.hidden=false;var i=0,done=0,same=0,known=0,bad=0;
    var rows={};files.forEach(function(f){var tr=document.createElement('tr');tr.innerHTML='<td class="f">'+esc(f)+'</td><td class="h">…</td><td>…</td>';tb.appendChild(tr);rows[f]=tr;});
    function row(f,h,st,cls){var tr=rows[f];tr.innerHTML='<td class="f">'+esc(f)+'</td><td class="h">'+esc(h)+'</td><td class="'+cls+'">'+esc(st)+'</td>';}
    function next(){if(i>=files.length)return Promise.resolve();var f=files[i++];
      return Promise.all([sha('/'+f).catch(function(){return 'err';}),sha('https://raw.githubusercontent.com/'+REPO+'/'+BR+'/dist/'+f).catch(function(){return 'err';})]).then(function(h){
        done++;res.textContent=S.fRun+done+' / '+files.length;
        if(h[0]==='miss'){row(f,'—',S.fMiss,'bad');bad++;}
        else if(h[0]==='err'||h[1]==='err'){row(f,h[0]==='err'?'—':h[0],S.fErr,'bad');bad++;}
        else if(h[0]===h[1]){row(f,h[0],S.fSame,'ok');same++;}
        else if(f==='memory-admin.js'){row(f,h[0],S.fKnown,'');known++;}
        else{row(f,h[0],S.fDiff,'bad');bad++;}
      }).then(next);}
    return Promise.all([next(),next(),next(),next(),next(),next()]).then(function(){
      res.innerHTML='<span class="'+(bad?'bad':'ok')+'">'+esc(S.fDone(same,files.length,known))+'</span>'+(bad?' '+esc(S.fBad(bad)):'');b.disabled=false;});
  }).catch(function(){res.textContent=S.fGh;b.disabled=false;});
});
})();
