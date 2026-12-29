/* Поиск по стикерам и гифкам «Стены»: формы слов, опечатки, ё/е, не та раскладка (rjulf = когда), латиница (kogda), близкие слова.
   GRFind.index(список) -> поиск(запрос) -> [элементы по убыванию близости]. Проверки: tests/find.test.cjs */
(function(root){
'use strict';
var LAY={q:'й',w:'ц',e:'у',r:'к',t:'е',y:'н',u:'г',i:'ш',o:'щ',p:'з','[':'х',']':'ъ',a:'ф',s:'ы',d:'в',f:'а',g:'п',h:'р',j:'о',k:'л',l:'д',';':'ж',"'":'э',z:'я',x:'ч',c:'с',v:'м',b:'и',n:'т',m:'ь',',':'б','.':'ю','`':'е'};
var TR=[['shch','щ'],['sch','щ'],['yo','е'],['zh','ж'],['kh','х'],['ts','ц'],['ch','ч'],['sh','ш'],['yu','ю'],['ya','я'],['ju','ю'],['ja','я'],['a','а'],['b','б'],['c','ц'],['v','в'],['w','в'],['g','г'],['d','д'],['e','е'],['z','з'],['i','и'],['j','й'],['y','ы'],['k','к'],['q','к'],['l','л'],['m','м'],['n','н'],['o','о'],['p','п'],['r','р'],['s','с'],['t','т'],['u','у'],['f','ф'],['h','х'],['x','кс']];
/* близкие по смыслу слова: нашли одно, показываем и соседей, но ниже точных */
var SYN=['да ага угу согласен давай окей ок принято база','нет неа отказ отказано против','привет хай ку здарова здравствуйте здрасте салют','пока прощай ушел пошел поехал','смешно смех ору лол ахаха ржу хаха угар','грустно грусть печаль плачу обидно слезы','злой злость бесит бесишь ярость','деньги бабки бабло денег рубль зарплата цена дорого','спасибо благодарю спс','прости извини сорри','люблю любовь сердце обнял обнимаю','работа начальник офис работаю','еда есть вкусно кушать голодный','сон спать сплю спокойной ночи','устал заебался усталость','новый год елка снег мандарин','полиция росгвардия менты','интернет вайфай ютуб телеграм связь','очередь мфц талон окно','путин власть государство депутат дума политика','бензин азс заправка','запрет запретить нельзя запрещено','круто класс огонь красава супер пиздато заебись','плохо капец пиздец ужас жесть','офигеть вау ого охуеть нихуя','неважно пофиг похуй плевать','почему зачем','быстро срочно сейчас','сколько цена','не знаю хз незнаю','кот кошка котик','собака пес песик','расстрел стена палач казнь','когда скоро ждать жду'];
var STOP={'и':1,'а':1,'в':1,'на':1,'с':1,'у':1,'к':1,'о':1,'по':1,'за':1,'ли':1,'же':1,'бы':1,'the':1};
function norm(t){return String(t||'').toLowerCase().replace(/ё/g,'е').replace(/[^0-9a-zа-я]+/g,' ').trim();}
/* грубая основа слова: окончания существительных, прилагательных и глаголов */
var END=/(?:иями|ями|ами|иях|ого|его|ому|ему|ыми|ими|ешь|ишь|ете|ите|ает|яет|ают|яют|уют|ует|ать|ять|ить|еть|уть|ешься|ишься|ться|тся|ал|ял|ил|ел|ала|ила|ели|али|или|ало|ило|ов|ев|ей|ой|ый|ий|ая|яя|ое|ее|ые|ие|ую|юю|ом|ем|ам|ям|ах|ях|ою|ею|ет|ит|ут|ют|ат|ят|им|ым|их|ых|у|ю|а|я|о|е|ы|и|ь|й)$/;
function stem(w){if(w.length<4)return w;var s=w.replace(END,'');s=s.length>=3?s:w.slice(0,3);return s.length>4?s.replace(/([б-джзй-нп-тф-щ])[ое]к$/,'$1к'):s;} // котенок и котенка — одно слово
function dist(a,b,max){ // Дамерау — Левенштейн с порогом
  if(Math.abs(a.length-b.length)>max)return 9;var p2=null,p=[],c,i,j;for(j=0;j<=b.length;j++)p[j]=j;
  for(i=1;i<=a.length;i++){c=[i];var mn=i;for(j=1;j<=b.length;j++){var k=a[i-1]===b[j-1]?0:1;c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+k);if(p2&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])c[j]=Math.min(c[j],p2[j-2]+1);if(c[j]<mn)mn=c[j];}if(mn>max)return 9;p2=p;p=c;}
  return p[b.length];
}
function lay(q){return q.toLowerCase().split('').map(function(c){return LAY[c]||c;}).join('');}
function translit(q){var s=q.toLowerCase();TR.forEach(function(r){s=s.split(r[0]).join(r[1]);});return s;}
var syn={};SYN.forEach(function(l){var a=l.split(' ').map(stem);a.forEach(function(w){syn[w]=(syn[w]||[]).concat(a.filter(function(x){return x!==w;}));});});
/* насколько слово запроса подходит слову стикера: 0 — никак */
function word(q,qs,w,ws){
  if(q===w)return 12;
  if(q.length>=2&&w.indexOf(q)===0)return 9-Math.min(3,(w.length-q.length)*.3);
  if(q.length>=3&&qs===ws)return 8;
  if(qs.length>=4&&ws.indexOf(qs)===0)return 6;
  if(q.length>=4&&w.indexOf(q)>0)return 4;
  var m=q.length>=8?2:q.length>=4?1:0;if(m){var d=dist(q,w,m);if(d<=m)return 5-d*1.5;if(w.length>q.length+1&&q.length>=5&&dist(q,w.slice(0,q.length),1)<=1)return 3;}
  return 0;
}
var low=function(t){return String(t||'').toLowerCase().trim();};
/* разбор одной подписи запоминаем: его считают заранее по кусочкам, чтобы страница не задумывалась */
var memo={};
function pack(s){return s?s.split(' ').map(function(w){return [w,stem(w)];}):[];}
function doc(x){var k=[x.id||x.x,x.text,x.tag,x.names].join('|');if(memo[k])return memo[k];var c=norm(x.text);return memo[k]={c:c,low:low(x.text),city:/^c\d/.test(x.id||x.x),cap:pack(c),tag:pack(norm([x.tag,x.names].join(' ')))};}
function index(list){
  var docs=list.map(function(x){var d=doc(x);return {x:x,c:d.c,low:d.low,city:d.city,cap:d.cap,tag:d.tag};});
  function one(q){
    var ws=norm(q).split(' ').filter(Boolean);if(!ws.length)return [];var full=ws.join(' '),k=ws.filter(function(w){return !STOP[w];});if(k.length)ws=k;
    var qs=ws.map(function(w){return [w,stem(w)];}),r=[];
    docs.forEach(function(d,i){
      var sum=0,hit=0,best=0;
      qs.forEach(function(p){
        var b=0,j,v;for(j=0;j<d.cap.length;j++){v=word(p[0],p[1],d.cap[j][0],d.cap[j][1]);if(v>b)b=v;}
        for(j=0;j<d.tag.length;j++){v=word(p[0],p[1],d.tag[j][0],d.tag[j][1])*.72;if(v>b)b=v;}
        if(b<2.2&&syn[p[1]]){var s=syn[p[1]];for(j=0;j<s.length&&b<2;j++){if(d.cap.some(function(z){return z[1]===s[j];}))b=2;else if(d.tag.some(function(z){return z[1]===s[j];}))b=Math.max(b,1.6);}}
        if(b){hit++;sum+=b;if(b>best)best=b;}});
      if(!hit)return;if(d.c===full)sum+=d.low===low(q)?14.5:14;else if(d.c.indexOf(full)===0)sum+=d.city?5:4;
      r.push([hit/qs.length,sum-d.cap.length*.12,i,d.x,best]);});
    var all=r.filter(function(z){return z[0]===1;});if(!all.length)all=r.filter(function(z){return z[4]>=4;});
    return all.sort(function(a,b){return b[0]-a[0]||b[1]-a[1]||a[2]-b[2];});
  }
  return function(q){
    var r=one(q),top=r.length?r[0][4]:0;
    if(/[a-z\[\];',.`]/i.test(q)&&top<8){[lay(q),translit(q)].forEach(function(v){var z=one(v);if(z.length&&z[0][4]>top){r=z;top=z[0][4];}});}
    return r.map(function(z){return z[3];});
  };
}
/* фраза целиком: «я говорю правду» раскладывается на стикеры-слова. Сначала самые длинные подписи, потом слово в любой форме.
   phrase(список) -> f(запрос) -> {l:[элементы по порядку], miss:[слова, для которых стикера нет]}. Слова из набора «Слова» важнее одинаковых в других темах */
function phrase(list){
  var by={},one=[];list.forEach(function(x){var c=norm(x.text);if(!c||x.g||x.n)return;var o={x:x,w:/^w\d/.test(x.id||x.x)||x.th==='slo'?1:0,q:/\?/.test(x.text)?1:0,l:low(x.text)};(by[c]=by[c]||[]).push(o);if(c.indexOf(' ')<0)one.push([c,stem(c),o]);});
  return function(q){
    var ask=/\?\s*$/.test(q),raw=low(q).split(/[^0-9a-zа-яё]+/).filter(Boolean),ws=raw.map(function(w){return norm(w);}),l=[],miss=[],i=0;
    function fit(o,t){return o.w*2+(o.l.replace(/[^0-9a-zа-яё ]/g,'')===t?1:0)+(o.q&&!ask?-1.5:0);}
    while(i<ws.length){
      var n=Math.min(4,ws.length-i),hit=null;
      for(;n>0&&!hit;n--){var a=by[ws.slice(i,i+n).join(' ')],t=raw.slice(i,i+n).join(' ');if(a)hit=a.slice().sort(function(u,v){return fit(v,t)-fit(u,t);})[0];if(hit)break;}
      if(hit){l.push(hit.x);i+=n;continue;}
      var b=0,bx=null,s=stem(ws[i]);if(ws[i].length>3)one.forEach(function(o){var v=word(ws[i],s,o[0],o[1]);if(v<8)return;v+=o[2].w*.5-(o[2].q&&!ask?.4:0);if(v>b){b=v;bx=o[2].x;}});
      if(bx)l.push(bx);else miss.push(raw[i]);i++;
    }
    return {l:l,miss:miss};
  };
}
/* хэштеги под картинкой: до трёх слов подписи, вместе не длиннее строки */
function tags(t,max,len){var r=[],n=0;String(t||'').toLowerCase().split(/[^0-9a-zа-яё]+/).forEach(function(w){if(w.length<2||STOP[w]||r.indexOf(w)>=0||r.length>=(max||3)||(r.length&&n+w.length>(len||24)))return;r.push(w);n+=w.length+2;});return r;}
root.GRFind={index:index,doc:doc,phrase:phrase,norm:norm,stem:stem,tags:tags};
})(typeof window!=='undefined'?window:globalThis);
