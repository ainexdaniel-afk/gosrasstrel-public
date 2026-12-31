/* Стена госрасстрела — новогодние стикеры (31.12 по слову автора сайта): поздравления по-русски и по-английски и новогодние мемы, n1…n48.
   Всё нарисовано кодом в том же стиле, что и остальные стикеры: свои персонажи, без чужих картинок и героев.
   Номера n1… живут в отправленных записях: не переставлять и не удалять, новые только в конец. Число NNY в functions/wall.js.
   Подключать после wall-bulki.js. Страница, открытая до выкладки, этих стикеров не знает: сервер кладёт к такой записи картинку из stikery/ng/.
   Стикеры идут в тему «Новый год» перед старыми, сама тема встаёт сразу за «Хитами», три поздравления открывают «Хиты». */
(function(root){
'use strict';
var W=root.GRWall,k=W.kit,B=k.B,K=k.K,el=k.el,rc=k.rc,pa=k.pa,ln=k.ln,face=k.face,blush=k.blush;
var tx=function(x,y,s,t,f){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="GRDisplay,GRInter,Arial,sans-serif" font-weight="900" font-size="'+s+'" fill="'+f+'">'+t+'</text>';};
var dot=function(x,y,r,f){return el(x,y,r,r,f,0);};
var star=function(x,y,R,r,n,f,o){var d='',i,a,q;for(i=0;i<n*2;i++){a=Math.PI*i/n-Math.PI/2;q=i%2?r:R;d+=(i?'L':'M')+(x+Math.cos(a)*q).toFixed(1)+' '+(y+Math.sin(a)*q).toFixed(1);}return pa(d+'z',f,o);};
var cal=function(e,m,n){return rc(20,14,80,96,9,'#fffdf4')+pa('M20 40V23Q20 14 29 14H91Q100 14 100 23V40z','#e5303b')+rc(36,6,8,16,4,'#d8e2f0')+rc(76,6,8,16,4,'#d8e2f0')+tx(60,33,11.5,m,'#fff')+tx(60,68,30,n,K)+face(60,84,.72,e,15)+pa('M82 110L100 92V101Q100 110 91 110z','#d8e2f0');};

/* тела новых персонажей, поле 120×120 */
var NB={
 ded:function(e){return pa('M24 60Q10 104 60 114Q110 104 96 60z','#ffffff')+el(60,62,33,27,'#ffd9b8')+pa('M27 68Q44 78 60 70Q76 78 93 68Q98 98 60 108Q22 98 27 68z','#ffffff')+pa('M24 44Q24 6 64 8Q88 8 100 24Q92 24 88 32Q96 38 96 44z','#e5303b')+el(102,22,9.5,9.5,'#ffffff')+rc(16,36,88,17,8.5,'#ffffff')+blush(31,89,71,'#ff9c8a')+face(60,64,.92,e,15);},
 ball:function(e){return rc(49,10,22,15,4,'#ffd23f')+ln('M60 10Q50 -2 60 -2T60 10',3.6)+el(60,68,43,43,'#7a5cff')+pa('M19 60L31 50L43 60L55 50L67 60L79 50L91 60L101 52V66L91 74L79 64L67 74L55 64L43 74L31 64L19 74z','#ffd23f',0)+ln('M30 44Q36 32 48 28',5,'#b9a6ff')+[[34,96],[86,96],[60,104]].map(function(p){return dot(p[0],p[1],3,'#ffffff');}).join('')+el(60,68,43,43,'none')+face(60,78,.92,e,15);},
 y27:function(e){return star(60,56,54,43,14,'#ffd23f')+el(60,56,36,36,'#ffe58a')+face(60,48,.9,e,14)+'<g transform="rotate(-4 60 92)">'+pa('M14 82H106L98 94L106 106H14L22 94z','#e5303b')+tx(60,101.5,19,'2027','#fff')+'</g>';},
 gift:function(e){return rc(18,50,84,60,8,'#3fae6a')+rc(52,50,16,60,0,'#ffd23f')+rc(11,36,98,20,7,'#57c072')+rc(52,36,16,20,0,'#ffd23f')+pa('M60 36Q38 8 26 20Q20 34 60 36z','#ff5a5f')+pa('M60 36Q82 8 94 20Q100 34 60 36z','#ff5a5f')+el(60,34,8,7,'#e5303b')+rc(24,60,72,44,10,'#3fae6a',0)+face(60,80,.95,e,15);},
 salut:function(e){return ln('M60 60L8 30M60 60L112 30M60 60L20 108M60 60L100 108M60 60V2',4,'#ffd23f')+[[8,30,'#5ab4ff'],[112,30,'#57c072'],[20,108,'#ff8fd0'],[100,108,'#5ab4ff'],[60,3,'#ff8fd0']].map(function(p){return el(p[0],p[1],5,5,p[2]);}).join('')+star(60,60,46,31,12,'#ff5fa2')+face(60,58,.98,e,14);},
 glass:function(e){return ln('M60 76V102',6)+el(60,106,24,6.5,'#dff0ff')+pa('M32 8H88Q94 62 60 78Q26 62 32 8z','#eaf6ff')+pa('M34 26H86Q88 60 60 73Q32 60 34 26z','#ffd23f',0)+[[44,34],[76,40],[50,18],[70,12],[62,30]].map(function(p){return dot(p[0],p[1],2.6,'#fff7cf');}).join('')+pa('M32 8H88Q94 62 60 78Q26 62 32 8z','none')+ln('M40 16Q39 30 42 40',3.6,'#ffffff')+face(60,48,.8,e,14);},
 star:function(e){return star(60,62,56,27,5,'#ffd23f')+ln('M44 40Q50 30 58 26',4.6,'#fff3b0')+blush(38,82,74,'#ffab57')+face(60,62,.92,e,14);},
 olivier:function(e){return el(60,46,45,30,'#fff1c9')+[[34,34,'#57c072',0],[52,24,'#ff9a3c',1],[72,30,'#ff8fa3',1],[88,40,'#57c072',0],[44,44,'#ff8fa3',1],[64,42,'#57c072',0],[80,24,'#ffd23f',1],[26,48,'#ff9a3c',1],[60,18,'#57c072',0]].map(function(p){return p[3]?'<rect x="'+(p[0]-5)+'" y="'+(p[1]-5)+'" width="10" height="10" rx="2.5" fill="'+p[2]+'" stroke="'+K+'" stroke-width="2.6" transform="rotate('+(p[0]%40)+' '+p[0]+' '+p[1]+')"/>':'<circle cx="'+p[0]+'" cy="'+p[1]+'" r="4.6" fill="'+p[2]+'" stroke="'+K+'" stroke-width="2.6"/>';}).join('')+pa('M8 52H112Q112 108 60 108Q8 108 8 52z','#5ab4ff')+ln('M22 96Q60 108 98 96',4,'#3f8fd6')+rc(4,46,112,12,6,'#8fd0ff')+face(60,78,1,e,16);},
 holodec:function(e){return el(60,104,54,10,'#ffffff')+pa('M20 102Q16 46 36 38Q60 28 84 38Q104 46 100 102z','#f6dfa8')+[[36,54,'#ff9a3c'],[84,52,'#ff9a3c'],[58,42,'#57c072']].map(function(p){return '<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="6" ry="5" fill="'+p[2]+'" stroke="'+K+'" stroke-width="2.6"/>';}).join('')+ln('M30 60Q32 48 42 44',4.6,'#fff6da')+ln('M8 58Q2 66 8 74M112 58Q118 66 112 74',3.6,'#9fb2cc')+face(60,76,1,e,15);},
 cal31:function(e){return cal(e,'ДЕКАБРЬ','31');},
 cal1:function(e){return cal(e,'ЯНВАРЬ','1');},
 snowf:function(e){var a='';[0,60,120].forEach(function(r){a+='<g transform="rotate('+r+' 60 60)">'+ln('M60 4V116M60 20L48 10M60 20L72 10M60 100L48 110M60 100L72 110',13)+'</g>';});[0,60,120].forEach(function(r){a+='<g transform="rotate('+r+' 60 60)">'+ln('M60 4V116M60 20L48 10M60 20L72 10M60 100L48 110M60 100L72 110',6,'#8fd8ff')+'</g>';});return a+el(60,60,30,30,'#c9efff')+face(60,58,.9,e,13);},
 mitten:function(e){return pa('M26 60Q22 10 60 10Q96 10 94 56V88H26z','#e5303b')+pa('M92 50Q112 40 114 58Q114 74 92 78z','#e5303b')+[[40,30],[78,30],[59,22]].map(function(p){return star(p[0],p[1],6,2.6,4,'#ffffff',0);}).join('')+rc(20,86,80,24,8,'#ffffff')+ln('M36 90V106M52 90V106M68 90V106M84 90V106',3,'#d8e2f0')+face(59,58,.92,e,14);},
 pryanik:function(e){return pa('M60 6C80 6 88 22 82 36Q112 34 114 48Q112 62 84 60V78Q98 100 90 110Q78 116 60 92Q42 116 30 110Q22 100 36 78V60Q8 62 6 48Q8 34 38 36C32 22 40 6 60 6z','#c98a4b')+ln('M12 44Q16 50 12 54M108 44Q104 50 108 54M30 100Q36 96 40 102M90 100Q84 96 80 102',3.2,'#ffffff')+dot(60,66,3.4,'#ff5a5f')+dot(60,78,3.4,'#57c072')+face(60,28,.82,e,13);}
};
Object.keys(NB).forEach(function(n){var key='ny-'+n;B[key]=NB[n];W.CH[key]={id:key,name:'',bg:'#dff0ff'};});

/* персонаж|выражение|ПОДПИСЬ|слова для поиска. Свои персонажи пишутся без приставки ny-, старые (mandarin, snow, clock, tree) как есть */
var S=[
'ded|laugh|С НОВЫМ ГОДОМ!|дед мороз поздравляю поздравление',
'y27|laugh|С НОВЫМ 2027!|поздравляю поздравление год',
'ball|wink|С НАСТУПАЮЩИМ 2027!|шар шарик поздравляю наступающий',
'gift|love|С НОВЫМ СЧАСТЬЕМ!|подарок счастье поздравляю',
'salut|laugh|УРА! НОВЫЙ ГОД!|салют ура фейерверк',
'glass|laugh|ЗА НОВЫЙ ГОД!|бокал тост шампанское выпьем',
'star|wink|ЧТОБЫ ВСЁ СБЫЛОСЬ!|звезда желание пожелание сбудется',
'snow|love|НОВОГОДНИЕ ОБНИМАШКИ|снеговик обнимаю обнять поздравляю',
'ded|love|ЗДОРОВЬЯ И МИРА!|дед мороз пожелание мир здоровье',
'snowf|love|МИРНОГО НЕБА!|снежинка мир пожелание небо',
'mandarin|love|ЛЮБВИ И МАНДАРИНОВ|мандарин любовь пожелание',
'mitten|love|ТЕПЛА В НОВОМ ГОДУ|варежка тепло пожелание',
'ball|love|СПАСИБО ЗА ЭТОТ ГОД|шар шарик спасибо благодарю',
'pryanik|laugh|С ПРАЗДНИКОМ, РОДНЫЕ!|пряник поздравляю семья родные',
'salut|laugh|HAPPY NEW YEAR!|хэппи нью еар поздравляю english салют',
'y27|wow|HELLO, 2027!|привет hello english',
'glass|wink|CHEERS!|бокал тост чирс english выпьем',
'ball|cool|NEW YEAR, NEW ME|шар новый я english мем',
'star|love|LOVE & PEACE|звезда любовь мир english',
'cal31|cool|BYE, 2026!|календарь пока прощай english',
'cal31|laugh|ДОЖИЛИ!|календарь 31 декабря дожили мем',
'cal31|side|2026, ДАВАЙ ДО СВИДАНИЯ|календарь прощай пока мем',
'cal1|sleep|1 ЯНВАРЯ, НЕ ЗВОНИТЬ|календарь сплю утро мем',
'cal1|cool|С 1 ЯНВАРЯ НОВАЯ ЖИЗНЬ|календарь обещание мем',
'olivier|cool|ОЛИВЬЕ ТОЖЕ ОВОЩИ|салат оливье диета еда мем',
'olivier|laugh|ТАЗИК ДО ФЕВРАЛЯ|салат оливье тазик еда мем',
'holodec|wow|ХОЛОДЕЦ ДРОЖИТ|холодец страшно еда мем',
'holodec|side|НА ДИЕТЕ С 1 ЯНВАРЯ|холодец диета еда мем',
'ball|side|НОВЫЙ ГОД, СТАРЫЙ Я|шар шарик мем',
'gift|cool|Я ПОДАРОК|подарок мем',
'gift|wow|ИНТЕРНЕТ БЕЗ ЗАМЕДЛЕНИЙ|подарок интернет пожелание замедление',
'ded|wink|ТЫ В СПИСКЕ ХОРОШИХ|дед мороз список хороший вёл себя',
'ded|cool|ОЧЕРЕДЕЙ ПОКОРОЧЕ!|дед мороз очередь пожелание',
'y27|cool|СТАВКУ ВНИЗ В 2027!|ключевая ставка цб пожелание деньги',
'pryanik|laugh|ПОМИЛОВАН К ПРАЗДНИКУ|пряник помилован помилование',
'salut|laugh|САЛЮТ, СОСЕДИ!|салют фейерверк соседи привет',
'clock|wow|УСПЕТЬ ДО КУРАНТОВ!|куранты часы успеть полночь',
'snowf|cry|ПЕРЕМОТАЙТЕ НА ВЕСНУ|снежинка зима холодно весна мем',
'tree|laugh|ЁЛОЧКА, ГОРИ!|ёлка елка гирлянда огни',
'mandarin|angry|КТО СЪЕЛ МАНДАРИНЫ?|мандарин съел еда',
'star|wink|ЖЕЛАНИЕ ЗАГАДАЛ?|звезда желание загадать',
'gift|love|ТАЛОН НА СЧАСТЬЕ|подарок талон счастье пожелание',
'pryanik|wink|Я ВЁЛ СЕБЯ ХОРОШО|пряник хороший подарок',
'mitten|sleep|ПРОСПАЛ КУРАНТЫ|варежка сплю куранты проспал мем',
'glass|laugh|ЧОКАЕМСЯ!|бокал тост чокаться выпьем',
'mitten|wink|ДЕРЖИ ПЯТЬ, 2027!|варежка дай пять привет',
'snowf|laugh|LET IT SNOW!|снежинка снег english',
'olivier|love|MORE OLIVIER, PLEASE|салат оливье ещё english еда'
];
W.NGNEW=S.map(function(l,i){var r=l.split('|'),s={id:'n'+(i+1),th:'ng',ch:NB[r[0]]?'ny-'+r[0]:r[0],ex:r[1],text:r[2],tag:'новый год нг праздник new year '+r[3],hot:1}; // hot: не занимать место в коротком списке рисовалки
  if(r[0]==='mandarin'||r[0]==='clock')s.santa=true;if(i===0)s.col='#c9252c';if(i===14)s.col='#12284a';W.ST[s.id]=s;return s;});
/* в общем списке новые стоят перед прежними новогодними, чтобы тема открывалась поздравлениями; номера при этом не меняются */
var at=-1;W.STICKERS.some(function(x,i){if(x.th==='ng'){at=i;return true;}return false;});
W.STICKERS=at<0?W.STICKERS.concat(W.NGNEW):W.STICKERS.slice(0,at).concat(W.NGNEW,W.STICKERS.slice(at));
if(W.HOT)W.HOT.unshift(W.NGNEW[0],W.NGNEW[14],W.NGNEW[2]);
if(W.THEMES){var th=W.THEMES.map(function(t){return t[0];}),a=th.indexOf('ng'),h=th.indexOf('hit');if(a>=0){var t=W.THEMES.splice(a,1)[0];W.THEMES.splice(h>=0&&h<a?h+1:0,0,t);}}
})(typeof window!=='undefined'?window:globalThis);
