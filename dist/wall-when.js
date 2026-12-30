/* Стена госрасстрела — «Когда и где» (30.12 по слову автора): 48 стикеров времени (каждые полчаса) и 32 стикера места без адресов.
   Город, время и место складываются в одну запись, внутри города видно, что выбирают чаще. Всё нарисовано кодом, поле 120×120, кисти из wall-art.js.
   Подключать после wall-cities.js и wall-words.js. GRWhen({c,t,p,pop}) -> Promise<{c,t,p} | null> — окно выбора. */
(function(root){
'use strict';
var W=root.GRWall,k=W.kit,B=k.B,K=k.K,el=k.el,rc=k.rc,pa=k.pa,ln=k.ln,face=k.face,blush=k.blush;
var rep=function(a,f){return a.map(f).join('');};
var star=function(x,y,s,f){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+pa('M0 -10l2.900 6.500 7 .7-5.300 4.700 1.600 6.900L0 5.200l-6.200 3.600 1.600-6.900-5.300-4.700 7-.7z',f||'#ffd23f')+'</g>';};
/* часть суток: цвет корпуса, цвет ушек, стекло, плашка, что рядом */
var PART={
 utro:['#ff9a2e','#ffd23f','#fffdf4','#a24b17',function(){return rep([[8,40,-16],[16,16,-45],[112,40,16],[104,16,45]],function(r){return '<g transform="translate('+r[0]+' '+r[1]+') rotate('+r[2]+')">'+ln('M0 -6V6',5,'#ffc93c')+'</g>';});}],
 den:['#e5303b','#c9252c','#fffdf4','#c9252c',function(){return '';}],
 vech:['#7a5af0','#5b3f8c','#fff6e6','#5b3f8c',function(){return star(10,42,.8,'#ffd23f')+star(110,34,1,'#ffd23f');}],
 noch:['#33407f','#1f2a5c','#dfe6ff','#12284a',function(){return pa('M112 2a15 15 0 1 0 13 22a13 13 0 0 1-13-22z','#ffe08a')+star(9,38,.75,'#fff')+star(16,12,.55,'#fff');}]
};
var part=function(h){return h<6?'noch':h<12?'utro':h<18?'den':'vech';};
var EX=['sleep','sleep','sleep','sleep','sleep','flat','cry','flat','side','ok','ok','wink','laugh','ok','wink','ok','cool','ok','love','laugh','wink','cool','side','sleep'];
var pt=function(a,r){a=a*Math.PI/180;return (60+r*Math.sin(a)).toFixed(1)+' '+(62-r*Math.cos(a)).toFixed(1);};
function clock(h,half){var P=PART[part(h)],ha=(h%12)*30+(half?15:0);return function(e){
  return P[4]()+el(28,22,13,13,P[1])+el(92,22,13,13,P[1])+ln('M34 102L26 112M86 102L94 112',6)+el(60,62,47,47,P[0])+el(60,62,38,38,P[2])
    +rep([0,1,2,3,4,5,6,7,8,9,10,11],function(i){return ln('M'+pt(i*30,i%3?34.5:32.5)+'L'+pt(i*30,35.5),i%3?2:3.4,'#8c98a9');})
    +'<g opacity=".96">'+ln('M60 62L'+pt(half?180:0,29),4.6,'#8fa0bd')+ln('M60 62L'+pt(ha,20),6.4,P[1])+'</g>'+face(60,59,.8,e,14.5);};}
var HOURW=['полночь двенадцать ночи','час ночи','два ночи','три ночи','четыре утра','пять утра','шесть утра','семь утра','восемь утра','девять утра','десять утра','одиннадцать утра','полдень двенадцать дня обед','час дня','два часа дня','три часа дня','четыре часа дня','пять вечера','шесть вечера','семь вечера','восемь вечера','девять вечера','десять вечера','одиннадцать вечера'];
var pin=function(x,y,s,f,e,r){return '<g transform="translate('+x+' '+y+') rotate('+(r||0)+') scale('+s+')">'+pa('M0 52Q-36 14-36-14A36 36 0 0 1 36-14Q36 14 0 52z',f)+face(0,-18,1.02,e,14)+'</g>';};
var target=function(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+el(0,0,48,14,'#fff')+el(0,0,31,9,'#e5303b')+el(0,0,14,4.500,'#fff')+'</g>';};
var win=function(x,y,f){return rc(x,y,12,13,2,f||'#ffe08a');};
var fir=function(x,y,s){return '<g transform="translate('+x+' '+y+') scale('+s+')">'+rc(-5,-8,10,12,2,'#7a4f2f')+pa('M0-62L20-34H12L28-8H-28L-12-34H-20z','#3f9e63')+'</g>';};
/* сторона света: компас, стрелка смотрит в нужную сторону */
var comp=function(a,c){return function(e){return el(60,60,52,52,c)+el(60,60,40,40,'#fffdf4')+rep([0,90,180,270],function(z){return '<g transform="rotate('+z+' 60 60)">'+ln('M60 12V17',4,'#fff')+'</g>';})+'<g transform="rotate('+a+' 60 60)">'+pa('M60-6L78 26H42z','#ffd23f')+'</g>'+face(60,56,1,e,14);};};
/* улица имени: бюст на постаменте */
var bust=function(b){return rc(28,92,64,18,3,'#8c98a9')+rc(36,84,48,10,2,'#a9b4c8')+b;};
var P={
 centr:function(e){return target(60,98,1)+pin(60,46,.98,'#e5303b',e);},
 necentr:function(e){return target(32,100,.6)+ln('M58 100H62M70 97H74',4,'#8c98a9')+pin(78,48,.88,'#2f8f63',e,9);},
 elka:function(e){return B.tree(e)+rc(4,86,28,24,3,'#4aa3df')+ln('M18 86V110',5,'#ffd23f')+pa('M18 86q-10-10-10-2q0 3 10 2q10-10 10-2q0 3-10 2z','#ffd23f')+rc(88,90,26,20,3,'#ff7bb0')+ln('M101 90V110',5,'#fff');},
 park:function(e){return pa('M14 62Q0 40 22 30Q26 4 54 10Q84 2 88 28Q112 36 100 62Q92 78 58 74Q22 80 14 62z','#57b06b')+rc(50,66,16,44,3,'#8a5a34')+face(58,42,1.080,e,15)+rc(70,88,46,7,2,'#c98a4b')+rc(70,76,46,7,2,'#c98a4b')+ln('M76 95V110M110 95V110',5);},
 plosch:function(e){return el(60,102,56,12,'#c8d3e3')+ln('M18 102H102M40 95L32 109M60 92V112M80 95L88 109',2.600,'#8fa0bd')+'<g transform="translate(12 -8) rotate(7 60 60) scale(.9)">'+ln('M52 106L44 119M70 106L82 117',5,'#ff9f1c')+B.goose(e)+'</g>'+ln('M2 46H18M0 62H14M4 78H17',5,'#4aa3df');},
 svob:function(e){return ln('M60 12V2',5)+rc(18,96,84,12,4,'#c98a4b')+pa('M22 96V52Q22 12 60 12T98 52V96','#fff6d6')+ln('M36 96V26M84 96V26M22 58H36M84 58H98',4,'#c98a4b')+'<g transform="translate(24 26) scale(.6)">'+B.pigeon(e)+'</g>'+pa('M98 50L118 40V92L98 96z','#ffe9a8');},
 lenin:function(e){return bust(pa('M22 86Q24 60 46 58H74Q96 60 98 86z','#5d6b85')+pa('M48 58L60 80L72 58z','#fff')+pa('M57 64h6l3 14l-6 6l-6-6z','#e5303b')+pa('M34 34Q34 2 60 2T86 34Q86 66 60 68Q34 66 34 34z','#f3cfa8')+pa('M34 40Q28 26 36 20Q38 30 36 42zM86 40Q92 26 84 20Q82 30 84 42z','#a9683a')+face(60,31,.92,e,12.5,0)+pa('M46 45Q60 38 74 45Q66 50 60 47Q54 50 46 45z','#a9683a')+pa('M51 55Q60 52 69 55Q67 74 60 76Q53 74 51 55z','#a9683a'));},
 sverd:function(e){return bust(pa('M22 86Q24 62 46 60H74Q96 62 98 86z','#2c3750')+pa('M50 60L60 74L70 60z','#e5303b')+pa('M30 36Q20 8 44 6Q60-8 78 5Q100 8 90 36Q92 46 86 48H34Q28 46 30 36z','#2b2430')+pa('M36 34Q38 16 60 16T84 34Q84 62 60 64Q36 62 36 34z','#f3cfa8')+face(60,36,.94,e,13,0)+ln('M46 36m-12 0a12 12 0 1 0 24 0a12 12 0 1 0-24 0M74 36m-12 0a12 12 0 1 0 24 0a12 12 0 1 0-24 0',3)+pa('M48 51Q60 45 72 51Q66 55 60 53Q54 55 48 51z','#2b2430')+pa('M53 59Q60 56 67 59Q66 70 60 72Q54 70 53 59z','#2b2430'));},
 strelka:function(e){return pa('M4 40Q30 30 60 40T116 40V104q0 6-6 6H10q-6 0-6-6z','#4aa3df')+pa('M22 38H98L64 98q-4 6-8 0z','#7ec27a')+ln('M14 62q5-5 10 0M96 62q5-5 10 0M22 86q5-5 10 0M88 86q5-5 10 0',3,'#bfe6f5')+pa('M46 28H74V4H46z','#fff')+pa('M60 4H92L102 16L92 28H60z','#e5303b')+ln('M46 28V40M74 28V40',5)+pa('M46 4H60V28H46z','#e5303b',0)+face(60,56,1.040,e,14);},
 naber:function(e){return el(66,42,32,32,'#ffd23f')+ln('M22 74V14',6)+el(22,12,9,9,'#ffe08a')+rc(6,58,108,8,3,'#dfe6f1')+rep([14,36,60,84,106],function(x){return ln('M'+x+' 66V84',5);})+pa('M2 82q10-9 20 0t20 0t19 0t19 0t19 0t19 0V108q0 5-5 5H7q-5 0-5-5z','#4aa3df')+face(66,36,1.060,e,14)+ln('M14 100q6-5 12 0M92 102q6-5 12 0',3,'#bfe6f5');},
 fontan:function(e){return ln('M60 34Q58 4 34 8Q16 12 16 40M60 34Q62 4 86 8Q104 12 104 40M60 34V2M60 34Q46 14 36 34M60 34Q74 14 84 34',6,'#4aa3df')+pa('M36 34H84Q82 48 66 48V62H54V48Q38 48 36 34z','#dfe6f1')+pa('M4 62H116Q114 108 88 110H32Q6 108 4 62z','#dfe6f1')+pa('M4 62Q60 78 116 62V60H4z','#8fd0ee')+face(60,84,1.040,e,16);},
 chasy:function(e){return rc(54,72,12,34,2,'#4b566c')+rc(40,102,40,9,3,'#4b566c')+ln('M36 76H84',5)+el(60,40,40,40,'#4b566c')+el(60,40,31,31,'#fffdf4')+rep([0,90,180,270],function(z){return '<g transform="rotate('+z+' 60 40)">'+ln('M60 13V17',3.400)+'</g>';})+face(60,38,.92,e,13);},
 dram:function(e){return pa('M8 40L60 10L112 40z','#fff3e4')+rc(8,38,104,10,2,'#fff3e4')+rep([14,34,74,94],function(x){return rc(x,48,12,52,2,'#fff');})+rc(4,100,112,10,2,'#e9dcc0')+pa('M36 44Q60 54 84 44V74Q82 100 60 104Q38 100 36 74z','#ffd23f')+face(60,68,1.020,e,12.5);},
 cirk:function(e){return ln('M60 14V-2',4)+pa('M60-3l16 5l-16 6z','#ffd23f')+pa('M60 12Q42 36 6 48H114Q78 36 60 12z','#e5303b')+pa('M60 12Q54 32 40 48H56zM60 12Q66 32 80 48H64z','#fff',0)+pa('M14 48H106V108H14z','#fff3e4')+pa('M14 48H28V108H14zM92 48H106V108H92z','#e5303b')+pa('M6 48q7 12 14 0q7 12 14 0q7 12 13 0q7 12 13 0q7 12 13 0q7 12 13 0q7 12 14 0q7 12 14 0z','#ffd23f')+face(60,78,1.100,e,16)+el(60,85,5,5,'#e5303b');},
 mira:function(e){return pa('M12 62Q-4 30 26 14Q36 34 46 44Q50 20 78 24Q98 28 96 52Q96 94 50 96Q30 96 10 108Q22 88 12 62z','#ffffff')+ln('M22 44Q30 58 44 62',3,'#c8d3e3')+face(74,48,.84,e,11,0)+pa('M92 50L112 56L92 64z','#ff9f1c')+ln('M108 56Q116 72 108 90',4,'#3f9e63')+rep([[108,68,30],[116,76,-30],[104,82,30],[112,90,-20]],function(l){return el(l[0],l[1],6,3.600,'#57c072','transform="rotate('+l[2]+' '+l[0]+' '+l[1]+')"');})+ln('M46 96V108M60 95V107',4,'#ff9f1c');},
 gagar:function(e){return pa('M12 112Q14 86 38 82H82Q106 86 108 112z','#ff8a1f')+el(60,46,46,46,'#ffffff')+el(60,50,34,33,'#f3cfa8')+pa('M28 40Q40 22 60 22T92 40Q76 30 60 30T28 40z','#8a5a34')+face(60,52,1,e,14)+rc(38,2,44,15,4,'#ffffff')+'<text x="60" y="13.500" text-anchor="middle" font-family="GRDisplay,Arial,sans-serif" font-weight="900" font-size="11.500" fill="#e5303b">СССР</text>'+rc(44,92,32,12,4,'#c8d3e3');},
 sovet:function(e){return pa('M60 2L76 38L116 42L86 68L95 108L60 87L25 108L34 68L4 42L44 38z','#e5303b')+pa('M60 14L70 41L60 46L50 41z','#ff7d86',0)+face(60,58,1,e,14);},
 pushk:function(e){return ln('M100 60Q112 20 104 2',3)+pa('M104 2Q122 26 100 60Q92 30 104 2z','#dfe6f1')+pa('M16 110Q18 84 42 80H78Q102 84 104 110z','#33415f')+pa('M46 80L60 98L74 80z','#fff')+pa('M30 48Q14 40 24 24Q24 6 44 8Q56-6 74 6Q94 4 94 24Q104 40 90 48z','#4a2f1b')+pa('M36 38Q40 24 60 24T84 38Q84 76 60 78Q36 76 36 38z','#f3cfa8')+pa('M34 40Q32 70 50 76Q42 62 44 46zM86 40Q88 70 70 76Q78 62 76 46z','#4a2f1b')+face(60,44,.94,e,12);},
 shaur:function(e){return pa('M34 46Q28 22 46 22Q52 6 66 16Q82 8 84 26Q98 30 88 48z','#7ec27a')+el(48,28,7,6,'#e5303b')+el(72,22,7,6,'#e5303b')+el(60,32,8,5,'#c98a4b')+pa('M28 40Q60 54 94 40Q100 90 74 110H48Q22 90 28 40z','#f1d9a4')+pa('M30 78Q60 90 92 78Q88 100 74 110H48Q34 100 30 78z','#ffffff')+ln('M36 90L46 104M60 88V106M86 90L76 104',3,'#e5303b')+ln('M36 52L42 56M84 50L78 55',3,'#c98a4b')+face(60,62,1,e,14);},
 lavka:function(e){return rc(6,34,108,14,4,'#d9944f')+rc(6,54,108,14,4,'#d9944f')+rc(2,76,116,12,4,'#c98a4b')+ln('M18 30V110M102 30V110',6,'#4b566c')+rc(30,30,60,42,10,'#d9944f')+face(60,46,1.060,e,15)+'<g transform="translate(76 0) scale(.34)">'+B.pigeon('ok')+'</g>';},
 katok:function(e){return pa('M30 12H66V44Q92 48 100 60Q106 70 100 78H26z','#ffffff')+ln('M66 20H54M66 30H54M67 41H56',4,'#4aa3df')+pa('M26 78H102V84H26z','#33415f')+ln('M38 86V97M88 86V97',5)+pa('M18 98H104Q114 98 114 88L118 90Q118 106 104 106H18z','#c8d3e3')+face(56,60,.98,e,14)+rc(27,6,42,11,5,'#e5303b');},
 gorka:function(e){return pa('M2 108L70 34Q82 26 92 34L118 108z','#eaf4ff')+ln('M14 104L64 50',4,'#bfd6ee')+'<g transform="translate(58 46) rotate(-24)">'+rc(-34,16,70,11,5,'#c98a4b')+ln('M-30 34H34Q44 32 44 22M-20 28V33M22 28V33',5,'#5d6b85')+el(0,-6,26,24,'#ff8a1f')+face(0,-9,.96,e,12)+pa('M-22-22Q0-46 22-22z','#2f7fb8')+el(0,-36,6,6,'#fff')+'</g>';},
 dvor:function(e){return rc(18,8,84,100,5,'#e9a07a')+pa('M10 42L60 22L110 42V50H10z','#4b566c')+rc(32,50,56,58,4,'#7a5236')+face(60,70,1,e,14)+el(80,92,3.500,3.500,'#ffd23f')+rc(2,86,24,7,2,'#c98a4b')+ln('M6 94V108M22 94V108',4)+rc(94,86,24,7,2,'#c98a4b')+ln('M98 94V108M114 94V108',4);},
 rayon:function(e){return rc(6,44,38,64,3,'#8fb4d6')+rep([54,74],function(y){return win(12,y)+win(28,y,'#fff');})+rc(80,52,34,56,3,'#c9b6e6')+rep([62,82],function(y){return win(96,y);})+rc(30,14,60,94,4,'#f3c98b')+rc(26,8,68,10,3,'#a9683a')+face(60,42,1,e,14)+rep([38,54,70],function(x){return win(x,74,x===54?'#fff':'#ffe08a');})+rc(53,92,14,16,2,'#7a4f2f');},
 balk:function(e){return rc(18,6,84,72,4,'#bfe6f5')+ln('M60 6V60',4)+pa('M18 8Q36 30 20 58zM102 8Q84 30 100 58z','#ffb3c1')+face(60,42,1.120,e,15)+rc(6,72,108,9,3,'#dfe6f1')+rep([14,29,45,60,75,91,106],function(x){return ln('M'+x+' 81V102',5);})+rc(6,100,108,10,3,'#dfe6f1')+pa('M80 72Q76 58 88 56Q102 58 98 72z','#57b06b');},
 doma:function(e){return rc(82,16,14,26,2,'#a9683a')+rc(22,48,76,60,4,'#ffe3b0')+pa('M8 54L60 10L112 54z','#d9583f')+face(60,70,1.120,e,15)+rc(50,94,20,14,3,'#4aa3df')+el(98,4,6,5,'#e9f2ff');},
 zagor:function(e){return fir(16,98,1)+fir(106,98,.92)+rc(30,56,62,50,3,'#c98a4b')+ln('M31 72H36M31 88H36M86 72H91M86 88H91',3,'#8a5a34')+pa('M20 60L61 20L102 60z','#ffffff')+rc(78,18,12,20,2,'#a9683a')+face(61,78,1.020,e,14)+pa('M2 104Q60 96 118 104V112H2z','#ffffff');},
 gdevse:function(e){return '<g transform="translate(-4 34) scale(.62)">'+B.brick('ok')+'</g><g transform="translate(50 30) scale(.62)">'+B.cat('laugh')+'</g><g transform="translate(22 -6) scale(.66)">'+B.goose('ok')+'</g><g transform="translate(2 58) scale(.5)">'+B.pelmen('love')+'</g><g transform="translate(56 58) scale(.5)">'+B.frog('ok')+'</g>';},
 sever:comp(0,'#3f7fd0'),yug:comp(180,'#e0612f'),zapad:comp(270,'#7a5af0'),vostok:comp(90,'#2f8f63')
};
/* места обобщённые, какие есть почти в каждом городе, без адресов (30.12, список по слову автора; мэрию и другую администрацию не добавлять) */
var PL=`centr|love|ЦЕНТР|в центре центр города
necentr|side|НЕ ЦЕНТР|не в центре подальше окраина
elka|laugh|ГЛАВНАЯ ЁЛКА|у ёлки елка новый год
park|ok|ЦЕНТРАЛЬНЫЙ ПАРК|в парке парк культуры сквер
plosch|cool|ГО НА ПЛОЩАДЬ|площадь на площади
svob|love|НА СВОБОДУ|улица свободы свобода
lenin|wink|НА ЛЕНИНА|улица ленина ленин у ленина памятник
sverd|side|НА СВЕРДЛОВА|улица свердлова свердлов
strelka|wow|НА СТРЕЛКУ|стрелка река слияние рек
naber|ok|НА НАБЕРЕЖНУЮ|набережная река вода
fontan|laugh|К ФОНТАНУ|фонтан у фонтана
chasy|ok|ПОД ЧАСАМИ|часы у часов городские
dram|wow|К ДРАМТЕАТРУ|драма театр драмтеатр у театра
cirk|laugh|К ЦИРКУ|цирк у цирка
mira|ok|НА МИРА|проспект мира улица мира
gagar|cool|НА ГАГАРИНА|улица гагарина гагарин космонавт
sovet|wink|НА СОВЕТСКУЮ|улица советская
pushk|side|НА ПУШКИНА, ДОМ КОЛОТУШКИНА|улица пушкина пушкин
shaur|love|К ШАУРМЕ|шаурма шаверма ларёк
lavka|ok|НА ЛАВОЧКУ|лавочка скамейка у подъезда
katok|laugh|НА КАТОК|каток коньки лёд
gorka|wow|НА ГОРКУ|горка санки снег
dvor|ok|СВОЙ ДВОР|во дворе мой двор подъезд
rayon|ok|СВОЙ РАЙОН|в своём районе мой район
balk|laugh|БАЛКОН|на балконе с балкона
doma|love|ИЗ ДОМА|дома не выходя
zagor|ok|ЗА ГОРОДОМ|лес природа дача деревня
gdevse|ok|ТАМ, ГДЕ ВСЕ|со всеми вместе компания
sever|cool|СЕВЕР|на севере северный
yug|love|ЮГ|на юге южный
zapad|wink|ЗАПАД|на западе западный
vostok|ok|ВОСТОК|на востоке восточный`;
/* Номера t1… (t1 это 00:00, дальше каждые полчаса) и p1… живут в отправленных записях: не переставлять, новые места только в конец. Числа NTIME и NPLACE в functions/wall.js */
W.TIMES=[];for(var h=0;h<24;h++)[0,1].forEach(function(z){var key='t-'+h+(z?'h':''),t=(h<10?'0':'')+h+':'+(z?'30':'00'),s={id:'t'+(W.TIMES.length+1),th:'vre',ch:key,ex:EX[h],text:t,tag:'время часы '+h+' '+(h%12||12)+' '+(h<4?'ночи':h<12?'утра':h<17?'дня':'вечера')+' '+HOURW[h]+(z?' половина':' ровно'),col:PART[part(h)][3],part:part(h)};B[key]=clock(h,z);W.CH[key]={id:key,name:'',bg:'#dff0ff'};W.ST[s.id]=s;W.TIMES.push(s);});
W.PLACES=PL.split('\n').map(function(l,i){var r=l.split('|'),key='p-'+r[0],s={id:'p'+(i+1),th:'vre',ch:key,ex:r[1],text:r[2],tag:'место где '+r[3],col:W.PAL[(i*3+1)%10]};B[key]=P[r[0]];W.CH[key]={id:key,name:'',bg:'#dff0ff'};W.ST[s.id]=s;return s;});
var by=function(p){return W.TIMES.filter(function(s){return s.part===p;});};
W.WSECT=[{n:'День',l:by('den')},{n:'Вечер',l:by('vech')},{n:'Утро',l:by('utro')},{n:'Ночь',l:by('noch')},{n:'Где',l:W.PLACES}];
W.STICKERS=W.STICKERS.concat(W.TIMES,W.PLACES);
if(W.THEMES)W.THEMES.splice(W.THEMES.map(function(t){return t[0];}).indexOf('gorod')+1,0,['vre','Время и место']);
/* выбрали город — рядом подсказываем время, выбрали время — место */
W.whenNext=function(ids){var has=function(c){return ids.some(function(x){return x[0]===c&&x[1]!==':';});};
  if(has('t')&&!has('p'))return W.PLACES.slice(0,12).map(function(s){return s.id;});
  if((has('c')||has('p'))&&!has('t'))return ['t25','t27','t29','t31','t33','t37','t39','t41','t23','t26','t28'];return [];};
/* запись «когда и где»: есть город и время или место */
W.isWhen=function(it){var a=function(c){return it.filter(function(x){return x[0]===c&&x[1]!==':';})[0]||'';},c=a('c'),t=a('t'),p=a('p');return c&&(t||p)?{c:c,t:t,p:p}:null;};
W.WHENNOTE='Стену видят все. Не оставляйте личного и помните о правилах своего города.';

/* ---------- окно «Когда и где» ---------- */
root.GRWhen=function(o){return new Promise(function(done){
  var v={c:o.c||'',t:o.t||'',p:o.p||''},step=!v.c?'c':!v.t?'t':'p',prev=document.activeElement,pop=null,q='';
  var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;},btn=function(c,x,f){var b=el('button',c,x);b.type='button';b.onclick=f;return b;};
  var ov=el('div','sg wn'),bx=el('div','sg-in');ov.appendChild(bx);ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Когда и где');
  var h=el('div','sn-h');h.appendChild(el('b','','Когда и где'));var x=btn('sn-x','',function(){end(null);});x.setAttribute('aria-label','Закрыть');x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';h.appendChild(x);bx.appendChild(h);
  var S={},r=el('div','wn-s');[['c','Город'],['t','Время'],['p','Место']].forEach(function(z){var b=btn('','',function(){go(z[0]);});b._n=z[1];S[z[0]]=b;r.appendChild(b);});bx.appendChild(r);
  var l=el('div','wn-l');bx.appendChild(l);var ft=el('div','wn-f'),ok=btn('pri','',function(){if(!v.c)go('c');else if(!v.t)go('t');else end({c:v.c,t:v.t,p:v.p});});ft.appendChild(ok);ft.appendChild(el('p','',W.WHENNOTE));bx.appendChild(ft);
  function votes(){pop=null;if(v.c&&o.pop){var c=v.c;o.pop(c).then(function(d){if(c!==v.c||!d)return;pop=d;if(step!=='c')draw();}).catch(function(){});}}
  function head(){for(var z in S){var b=S[z],id=v[z];b.className=(step===z?'on':'')+(id?' has':'');b.innerHTML=id?W.sticker(id):'<i>'+(z==='c'?1:z==='t'?2:3)+'</i>';b.appendChild(el('span','',b._n));b.setAttribute('aria-label',b._n+(id?': '+W.ST[id].text.toLowerCase():''));b.setAttribute('aria-pressed',String(step===z));}
    ok.textContent=!v.c?'Выберите город':!v.t?'Выберите время':v.p?'Приклеить на стену':'Приклеить без места';ok.classList.toggle('off',!v.c||!v.t);}
  function go(s){step=s;q='';draw();l.scrollTop=0;}
  function pick(z,id){v[z]=id;if(z==='c'){v.t=v.t||'';votes();go('t');}else if(z==='t')go('p');else{draw();}}
  function cnt(z,id){var a=pop&&pop[z]||[],i=0;a.forEach(function(y){if(y[0]===id)i=y[1];});return i;}
  function draw(){
    head();var y=l.scrollTop;l.innerHTML='';
    if(step==='c'){
      var i=el('input');i.type='search';i.placeholder='Найти город';i.autocomplete='off';i.maxLength=30;i.value=q;i.setAttribute('aria-label','Найти город');l.appendChild(i);var g=el('div','wn-c');l.appendChild(g);
      var N=root.GRFind.norm,list=function(){var w=N(i.value);q=i.value;g.innerHTML='';W.CITIES.slice().sort(function(a,b){return (+a.id.slice(1)>4)-(+b.id.slice(1)>4)||a.text.localeCompare(b.text,'ru');}).filter(function(c){return !w||N(c.text+' '+c.tag).split(' ').some(function(z){return z.indexOf(w)===0;})||N(c.text).indexOf(w)===0;}).forEach(function(c){g.appendChild(btn(v.c===c.id?'on':'',o.name(c.id),function(){pick('c',c.id);}));});if(!g.firstChild)g.appendChild(el('p','','Такого города в наборе пока нет.'));};
      i.oninput=list;list();if(matchMedia('(pointer:fine)').matches)i.focus({preventScroll:true});
    }else if(step==='t'){
      var top=pop&&pop.t||[];if(top.length){l.appendChild(el('b','wn-h','Чаще выбирают в\u00a0вашем городе'));var tg=el('div','wn-t');top.slice(0,4).forEach(function(z){tg.appendChild(tb(z[0]));});l.appendChild(tg);}
      W.WSECT.slice(0,4).forEach(function(s){l.appendChild(el('b','wn-h',s.n));var g=el('div','wn-t');s.l.forEach(function(t){g.appendChild(tb(t.id));});l.appendChild(g);});
    }else{var g2=el('div','wn-p');W.PLACES.forEach(function(s){var b=btn(v.p===s.id?'on':'','',function(){pick('p',v.p===s.id?'':s.id);});b.innerHTML=W.sticker(s.id);b.setAttribute('aria-label',s.text.toLowerCase());b.setAttribute('aria-pressed',String(v.p===s.id));var n=cnt('p',s.id);if(n)b.appendChild(el('em','',n));g2.appendChild(b);});l.appendChild(g2);}
    l.scrollTop=y;
  }
  function tb(id){var b=btn(v.t===id?'on':'',W.ST[id].text,function(){pick('t',id);}),n=cnt('t',id);if(n)b.appendChild(el('em','',n));return b;}
  function end(z){removeEventListener('keydown',key,true);ov.remove();if(prev&&prev.focus)prev.focus({preventScroll:true});done(z);}
  function key(e){
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();end(null);}
    else if(e.key==='Tab'){var a=[].slice.call(bx.querySelectorAll('input,button')),n=a.indexOf(document.activeElement);e.preventDefault();e.stopImmediatePropagation();a[(n+(e.shiftKey?-1:1)+a.length)%a.length].focus();}
  }
  ov.onclick=function(e){if(e.target===ov)end(null);};addEventListener('keydown',key,true);votes();document.body.appendChild(ov);draw();if(!matchMedia('(pointer:fine)').matches)x.focus({preventScroll:true});
});};
})(typeof window!=='undefined'?window:globalThis);
