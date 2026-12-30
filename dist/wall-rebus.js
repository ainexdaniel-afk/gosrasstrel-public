/* Стена госрасстрела — картинки без слов для ребусов: r1, r2… Нарисованы кодом с нуля теми же кистями, поле 120×120. Подключать после wall-words.js и wall-songs.js.
   Номер картинки — её место в списке PIC, он записан в ребусах: новые добавлять только в конец. Готовые ребусы портала лежат на сервере (functions/wall-reb.js), ответов на странице нет. */
(function(root){
'use strict';
var W=root.GRWall,k=W.kit,B=k.B,K=k.K,el=k.el,rc=k.rc,pa=k.pa,ln=k.ln,face=k.face,blush=k.blush;
var at=function(x,y,s,h,r){return '<g transform="translate('+x+' '+y+') rotate('+(r||0)+') scale('+s+')">'+h+'</g>';};
var rep=function(a,f){return a.map(f).join('');};
var TX=function(x,y,s,t,f){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="GRDisplay,Arial,sans-serif" font-weight="900" font-size="'+s+'" fill="'+(f||'#fff')+'">'+t+'</text>';};
var rose=function(c,d){return function(e){return ln('M60 74V114',6,'#3f9e63')+pa('M60 106Q36 108 30 90Q52 84 60 106zM60 100Q84 100 90 84Q68 80 60 100z','#57c072')+pa('M22 36Q14 6 40 12Q50-2 62 8Q80-2 86 14Q108 10 98 38Q102 78 60 82Q18 78 22 36z',c)+ln('M36 24Q44 12 60 20Q78 12 86 26M30 34Q38 26 46 30',3.4,d)+face(60,46,.92,e,14);};};
var num=function(t,c,s){return function(e){return rc(8,10,104,100,20,c)+TX(60,s>40?66:62,s,t)+face(60,86,.66,e,14);};};
var car=function(c,x){return function(e){return pa('M22 52L34 24Q38 16 48 16H76Q84 16 88 24L99 52z','#bfe6f5')+rc(6,48,108,42,14,c)+(x||'')+rc(16,84,22,22,8,'#1f2a44')+rc(82,84,22,22,8,'#1f2a44')+el(20,66,8,8,'#fff3c4')+el(100,66,8,8,'#fff3c4')+face(60,66,.94,e,15);};};
var N={
 kon:function(e){return pa('M78 110Q84 84 76 72Q58 84 42 78Q28 88 16 78Q8 66 20 56L40 28L42 8L56 20Q92 18 100 60Q104 90 100 110z','#ffffff')+pa('M56 20Q92 14 104 56Q110 84 104 110H92Q98 70 84 48Q74 32 56 20z','#c9d5e6')+el(22,66,3,3,K,0)+face(54,46,.84,e,11,0)+ln('M22 74Q32 80 40 74',3.4);},
 bell:function(e){return ln('M60 4V16',7)+pa('M60 14Q90 16 92 56Q94 78 108 90H12Q26 78 28 56Q30 16 60 14z','#ffd23f')+el(60,98,11,9,'#e0962a')+rc(8,84,104,12,6,'#ffb52e')+face(60,56,1,e,15);},
 valenki:function(e){return pa('M14 12H50V64Q54 82 50 104H8Q4 90 14 78z','#a9b4c6')+pa('M62 12H98V74Q114 84 114 104H62z','#c3cddc')+rc(10,8,44,14,5,'#e5303b')+rc(58,8,44,14,5,'#e5303b')+rc(4,98,50,12,6,'#5a4636')+rc(58,98,58,12,6,'#5a4636')+face(80,52,.78,e,11);},
 apple:function(e){return ln('M60 32Q58 16 68 6',6,'#7a4f2f')+pa('M68 18Q82 2 100 10Q92 28 70 24z','#57c072')+pa('M60 34Q38 18 20 36Q6 62 26 92Q42 116 60 104Q78 116 94 92Q114 62 100 36Q82 18 60 34z','#e5303b')+el(32,52,6,10,'#ff9aa2',0)+face(60,66,1.06,e,16);},
 cherry:function(e){return ln('M36 66Q44 26 78 8M88 74Q92 36 78 8',5,'#3f9e63')+pa('M78 10Q98-2 114 14Q98 28 78 10z','#57c072')+el(34,82,28,27,'#c9152f')+el(88,84,25,24,'#e5303b')+face(34,80,.76,e,12)+face(88,82,.68,e,12);},
 rose:rose('#e5303b','#8f1524'),roseb:rose('#ffffff','#b9c6da'),
 tulp:function(e){return ln('M60 74V114',6,'#3f9e63')+pa('M60 112Q30 104 30 72Q54 80 60 112zM60 112Q90 104 90 72Q66 80 60 112z','#57c072')+pa('M26 14Q40 18 46 28Q52 12 60 6Q68 12 74 28Q80 18 94 14Q100 74 60 80Q20 74 26 14z','#ffd23f')+ln('M46 30Q44 44 46 52M74 30Q76 44 74 52',3.4,'#e0962a')+face(60,50,.86,e,13);},
 svecha:function(e){return pa('M60 0Q78 18 70 32Q66 40 60 40T50 32Q44 18 60 0z','#ff9f1c')+pa('M60 16Q68 26 64 33T56 33Q52 26 60 16z','#ffe07a',0)+ln('M60 38V46',4)+rc(36,44,48,58,8,'#fff6e0')+pa('M36 58Q42 70 46 58Q50 46 56 56Q62 74 66 56Q70 48 84 56V50Q84 44 76 44H44Q36 44 36 50z','#ffe3ad',0)+rc(22,98,76,14,6,'#e0962a')+face(60,78,.86,e,13);},
 kotch:function(e){return pa('M22 48L20 12L46 28H74L100 12L98 48z','#2a3040')+pa('M18 66Q18 28 60 28T102 66Q102 104 60 104T18 66z','#2a3040')+pa('M29 32L28 22L38 29zM91 32L92 22L82 29z','#ff8fa3',0)+face(60,60,1.06,e,18)+pa('M55 69H65L60 74z','#ff8fa3',0)+ln('M12 70L28 73M12 82L28 80M108 70L92 73M108 82L92 80',3,'#c9d5e6');},
 bat:function(e){return rc(46,2,28,14,4,'#c3cddc')+rc(26,12,68,100,12,'#1f2a44')+rc(26,12,68,34,12,'#ff9f1c')+TX(60,39,26,'+','#1b2436')+TX(60,107,24,'−','#ffd23f')+face(60,66,1,e,15);},
 taxi:car('#ffd23f',rep([14,32,50,68,86],function(x){return '<rect x="'+x+'" y="50" width="10" height="7" fill="'+K+'"/>';})+rc(44,2,32,15,4,'#fff')+TX(60,14,11,'T','#1b2436')),
 mashch:car('#2a3040'),mashm:car('#e0246a'),
 glaz:function(e){return pa('M4 60Q30 18 60 18T116 60Q90 102 60 102T4 60z','#ffffff')+el(60,60,30,30,'#39b36b')+el(50,46,7,7,'#fff',0)+face(60,58,.9,e,13);},
 trava:function(e){return pa('M6 110Q10 60 2 34Q22 52 26 80Q26 40 38 10Q46 40 46 74Q54 34 72 8Q70 44 72 76Q80 44 102 24Q92 60 94 82Q104 62 118 54Q108 84 114 110z','#57c072')+face(60,88,.92,e,15);},
 berg:function(e){return pa('M10 66L34 26L52 38L70 4L110 66z','#eaf6ff')+pa('M4 66H116L92 104L64 116L30 102z','#6cc5ff')+ln('M34 26L42 48M70 4L78 36',3.4,'#9fdcff')+ln('M0 66H120',6,'#2a7fc0')+face(62,50,.86,e,14);},
 zvezda:function(e){return pa('M60 2L77 38L116 43L87 70L95 110L60 90L25 110L33 70L4 43L43 38z','#ffd23f')+face(60,56,1,e,14);},
 ravno:function(e){return rc(10,14,100,34,12,'#2aa7e0')+rc(10,70,100,34,12,'#2aa7e0')+face(60,28,.72,e,16);},
 ogur:function(e){return '<g transform="rotate(-18 60 60)">'+rc(2,32,116,56,28,'#4aa956')+rep([[22,46],[34,76],[96,44],[88,78],[60,40]],function(p){return el(p[0],p[1],3,3,'#a5e0ac',0);})+'</g>'+face(60,60,1.02,e,16);},
 palitra:function(e){return pa('M60 14Q112 14 114 56Q114 78 92 76Q76 76 82 92Q84 106 62 106Q8 104 6 58Q8 16 60 14z','#d9a066')+rep([['#e5303b',26,44],['#ffd23f',48,28],['#39b36b',78,28],['#2aa7e0',98,48]],function(p){return el(p[1],p[2],8,8,p[0]);})+face(54,66,.96,e,15);},
 strek:function(e){return pa('M54 38Q20 4 4 22Q0 42 52 48zM66 38Q100 4 116 22Q120 42 68 48zM54 54Q18 52 12 72Q24 86 56 62zM66 54Q102 52 108 72Q96 86 64 62z','#ffffff')+rc(53,46,14,68,7,'#dfe6f1')+ln('M55 72H65M55 84H65M55 96H65',3)+el(60,34,24,20,'#ffffff')+face(60,30,.74,e,12);},
 malina:function(e){return pa('M60 28Q42 28 30 12Q48 8 56 14Q54 4 60 0Q66 4 64 14Q72 8 90 12Q78 28 60 28z','#57c072')+rep([[36,36],[60,32],[84,36],[26,56],[94,56],[34,78],[86,78],[48,96],[72,96],[60,104],[48,54],[72,54],[60,76]],function(p){return el(p[0],p[1],15,14,'#e0246a');})+face(60,62,1,e,15);},
 zayac:function(e){return pa('M34 52Q14 4 36 2Q54 6 54 44zM86 52Q106 4 84 2Q66 6 66 44z','#8a5a34')+pa('M38 40Q28 12 37 12Q46 16 46 40zM82 40Q92 12 83 12Q74 16 74 40z','#ffb3a0',0)+el(60,74,42,36,'#8a5a34')+el(60,86,18,13,'#c9936a',0)+face(60,68,.98,e,16)+pa('M55 77H65L60 83z','#ffb3a0');},
 shok:function(e){return rc(18,6,84,108,10,'#6b3f22')+ln('M46 10V70M74 10V70M22 40H98',4,'#4b2a15')+pa('M14 62L30 70L46 60L62 70L78 60L94 70L106 62V104Q106 116 94 116H26Q14 116 14 104z','#e5303b')+face(60,90,.9,e,15);},
 kolb:function(e){return '<g transform="rotate(-14 60 60)">'+rc(4,36,112,50,25,'#d9583f')+el(98,61,14,24,'#ffc2b3')+rep([[95,52],[102,62],[95,72]],function(p){return el(p[0],p[1],3,3,'#fff',0);})+'</g>'+face(48,64,.98,e,15);},
 bereza:function(e){return pa('M60 2Q104 4 104 40Q112 72 78 74H42Q8 72 16 40Q16 4 60 2z','#6fce86')+rc(48,58,24,56,5,'#ffffff')+ln('M50 74H60M62 86H70M50 98H60',5)+face(60,38,1.04,e,16);},
 list:function(e){return pa('M60 2Q104 4 104 40Q112 72 78 74H42Q8 72 16 40Q16 4 60 2z','#3f9e63')+rc(50,66,20,48,5,'#7a4f2f')+ln('M60 90L74 80',5,'#7a4f2f')+face(60,38,1.04,e,16);},
 gitara:function(e){return '<g transform="rotate(24 60 60)">'+rc(53,-6,14,62,4,'#7a4f2f')+rc(49,-10,22,16,5,'#4b2a15')+pa('M60 42Q88 40 84 62Q80 70 90 80Q96 114 60 114T30 80Q40 70 36 62Q32 40 60 42z','#e0962a')+'</g>'+face(50,84,.86,e,14);},
 korabl:function(e){return ln('M60 6V70',6)+pa('M66 10Q104 34 100 66H66z','#ffffff')+pa('M54 18Q28 40 24 66H54z','#ffd9dc')+pa('M6 72H114L98 108H24z','#e5303b')+face(60,86,.86,e,15);},
 pchela:function(e){return el(38,24,22,18,'#dff3ff')+el(82,24,22,18,'#dff3ff')+pa('M60 28Q110 28 110 70T60 112T10 70T60 28z','#ffd23f')+pa('M26 98Q14 86 11 78H109Q106 88 94 98z','#1f2a44',0)+ln('M20 40Q60 30 100 40',9,'#1f2a44')+face(60,60,1.02,e,16);},
 molnia:function(e){return pa('M70 0L18 64H52L40 118L102 46H66L88 0z','#ffd23f')+face(60,54,.82,e,12);},
 oblako:function(e){return pa('M28 92Q2 90 6 64Q8 44 30 46Q36 18 62 20Q88 20 92 46Q118 46 116 70Q114 92 92 92z','#ffffff')+blush(34,86,76,'#ffc2cf')+face(60,62,1.08,e,17);},
 serdr:function(e){return pa('M60 108Q8 74 10 40Q14 10 42 14Q56 16 60 30Q64 16 78 14Q106 10 110 40Q112 74 60 108z','#ff3b6b')+pa('M58 30L70 46L52 58L68 72L56 106','none')+ln('M60 30L70 46L52 58L68 72L58 104',5)+face(60,50,.96,e,16);},
 korona:function(e){return pa('M10 100L4 34L34 60L60 14L86 60L116 34L110 100z','#ffd23f')+el(4,32,6,6,'#e5303b')+el(60,12,7,7,'#2aa7e0')+el(116,32,6,6,'#e5303b')+rc(10,92,100,16,5,'#ffb52e')+face(60,72,.94,e,15);},
 nogi:function(e){return pa('M22 4H52V70Q70 76 76 92Q78 104 66 104H22z','#2a7fc0')+pa('M22 86H52Q74 90 76 98Q78 110 66 110H22z','#ffffff')+at(34,0,1,pa('M22 4H52V70Q70 76 76 92Q78 104 66 104H22z','#4aa3df')+pa('M22 86H52Q74 90 76 98Q78 110 66 110H22z','#ffffff')+face(38,44,.66,e,9));},
 n1:num('1','#e5303b',60),n2:num('2','#2a7fc0',60),n3:num('3','#39b36b',60),n5:num('5','#ff7a1c',60),n6:num('6','#7a3fe0',60),n7:num('7','#e0246a',60),n10:num('10','#0f8f8a',54),n18:num('18','#2a3040',54),n100:num('100','#a5672a',44),n1000:num('1000','#c9252c',37),nmln:num('1 000 000','#5b3aa8',18),
 mishen:function(e){return ln('M36 96L24 116M84 96L96 116',7,'#7a4f2f')+el(60,54,52,52,'#ffffff')+el(60,54,38,38,'#e5303b')+el(60,54,24,24,'#ffffff')+face(60,52,.9,e,16);},
 luk:function(e){return '<g transform="rotate(-35 60 60)">'+ln('M40 6Q104 60 40 114',9,'#a5672a')+ln('M40 6L24 60L40 114',3.4,'#dfe6f1')+ln('M14 60H108',6,'#7a4f2f')+pa('M100 46L120 60L100 74z','#c3cddc')+pa('M4 48H18L26 60L18 72H4L12 60z','#e5303b')+'</g>'+face(66,62,.86,e,12);},
 amur:function(e){return ln('M6 104L114 16',7,'#a5672a')+pa('M96 8L118 12L112 34z','#ffd23f')+pa('M2 92L16 90L24 98L20 114L6 116z','#2aa7e0')+pa('M60 108Q8 74 10 40Q14 10 42 14Q56 16 60 30Q64 16 78 14Q106 10 110 40Q112 74 60 108z','#ff3b6b')+face(60,52,1.04,e,17);},
 vodpist:function(e){return pa('M46 60H76L70 112H44z','#ff9f1c')+ln('M78 74Q92 74 88 92H72',5,'#e0962a')+rc(12,28,86,38,14,'#39b36b')+rc(44,8,38,24,10,'#6cc5ff')+rc(96,36,14,18,5,'#ffd23f')+el(116,28,4,5,'#6cc5ff',0)+el(117,48,4,5,'#6cc5ff',0)+face(50,46,.86,e,15);},
 bah:function(e){return pa('M60 2L72 26L98 10L94 38L118 44L98 62L114 86L86 84L82 112L62 94L40 116L36 88L8 92L24 66L2 48L28 40L20 12L46 26z','#ff9f1c')+pa('M60 24L70 40L88 34L84 52L98 62L82 70L84 88L66 80L52 92L46 76L26 74L38 60L26 44L46 44z','#ffe07a',0)+face(61,58,.98,e,15);},
 sherif:function(e){return pa('M60 8L74 34H104L90 60L104 86H74L60 112L46 86H16L30 60L16 34H46z','#ffd23f')+rep([[60,8],[104,34],[104,86],[60,112],[16,86],[16,34]],function(p){return el(p[0],p[1],7,7,'#ffb52e');})+el(60,60,25,25,'#ffe07a')+face(60,58,.94,e,14);},
 mushk:function(e){return pa('M66 34Q70 0 112 6Q104 30 116 40Q92 56 70 46z','#ffffff')+pa('M28 66Q26 22 60 22T92 66z','#2a4fa8')+pa('M2 66Q60 48 118 66Q110 92 60 88Q10 92 2 66z','#3563cf')+rc(28,54,64,11,4,'#ffd23f')+face(60,76,.84,e,15);},
 disko:function(e){return ln('M60 0V18',5)+el(60,66,48,48,'#b9c6da')+ln('M14 52H106M12 72H108M22 92H98M28 32H92M60 18V114M40 24Q24 66 40 108M80 24Q96 66 80 108',3,'#8fa0bb')+rep([['#ff3b6b',30,42],['#ffd23f',88,42],['#2aa7e0',30,84],['#57c072',88,84]],function(p){return el(p[1],p[2],7,7,p[0],0);})+pa('M104 10L108 20L118 24L108 28L104 38L100 28L90 24L100 20z','#ffd23f')+face(60,64,1.02,e,16);},
 flamingo:function(e){return ln('M52 84V116M68 84V100L80 104',5,'#e0246a')+pa('M30 76Q24 52 54 54Q76 54 80 40Q82 28 70 28Q58 30 58 20Q60 4 78 6Q102 10 98 44Q96 92 58 92Q34 92 30 76z','#ff8fb8')+pa('M12 66Q26 56 42 62Q36 82 18 82z','#ff6aa0')+pa('M58 14Q44 16 44 30Q54 34 62 26z','#1f2a44')+el(74,18,3.4,3.4,K,0)+face(62,72,.86,e,14);},
 delfin:function(e){return pa('M58 22Q64 4 82 6Q78 18 84 28z','#2a7fc0')+pa('M4 74Q12 24 62 20Q104 22 110 72Q112 90 104 100Q116 102 118 116Q100 118 92 104Q82 116 70 110Q78 100 88 94Q82 66 52 74Q30 82 14 80Q2 82 4 74z','#4aa3df')+pa('M12 78Q34 68 56 70Q46 82 14 82z','#ffffff',0)+face(48,50,.98,e,14);},
 bakl:function(e){return '<g transform="rotate(28 60 60)">'+pa('M60 22Q92 24 96 66Q98 114 60 114T24 66Q28 24 60 22z','#6b2fa0')+el(38,62,5,16,'#a873d6',0)+pa('M60 30Q36 38 34 24Q44 12 56 14V0H66V14Q80 12 88 24Q84 38 60 30z','#57c072')+'</g>'+face(56,70,1.02,e,16);},
 marm:function(e){return pa('M34 40Q18 34 24 18Q38 8 48 22Q60 16 72 22Q82 8 96 18Q102 34 86 40Q92 54 82 62Q104 62 102 76Q92 84 84 78Q90 92 84 98Q100 100 96 112H66L60 104L54 112H24Q20 100 36 98Q30 92 36 78Q28 84 18 76Q16 62 38 62Q28 54 34 40z','#ff5a4f')+el(60,84,16,14,'#ff8a80',0)+face(60,40,.96,e,14);},
 glazch:function(e){return rep([32,88],function(x){return el(x,60,29,34,'#ffffff')+el(x,64,18,21,'#1f2a44')+el(x-6,55,6,7,'#ffffff',0);})+ln('M6 24Q30 8 54 22M66 22Q90 8 114 24',7)+ln('M44 106Q60 116 76 106',5);}
};
for(var id in N){B['r-'+id]=N[id];W.CH['r-'+id]={id:'r-'+id,name:''};}
/* картинка | как называется | ещё слова для поиска | раздел */
var PIC=`tree|ёлка|новый год дерево|ng
w-flake|снежинка|снег зима холод|ng
snow|снеговик|снег зима|ng
r-bell|колокольчик|звон колокол бубенцы|ng
r-valenki|валенки|зима обувь|ng
r-svecha|свеча|огонь праздник|ng
w-podar|подарок|новый год сюрприз|ng
w-moroz|мороженое|холодное|ng
w-grad|градусник|мороз жара температура|ng
r-kon|белый конь|лошадь конь|zv
bear|медведь|мишка|zv
w-umka|белый медведь|мишка умка|zv
cat|кот|кошка|zv
r-kotch|чёрный кот|кошка черный|zv
dog|собака|пёс|zv
r-zayac|заяц|зайка кролик|zv
elephant|слон|мамонт слоненок|zv
goose|гусь|птица|zv
pigeon|голубь|птица|zv
owl|сова|птица|zv
frog|лягушка|жаба|zv
fish|рыба|килька|zv
w-kos|касатка|кит акула|zv
w-enot|енот|улыбка|zv
w-osel|осёл|ишак|zv
w-zmeya|змея||zv
penguin|пингвин|птица|zv
capy|капибара||zv
r-strek|стрекоза|насекомое|zv
r-pchela|пчела|мед пчеловод|zv
w-boy|мальчик|парень я он|lyu
w-girl|девочка|девушка она невеста|lyu
w-baby|малыш|ребенок маленький крошка|lyu
w-mama|мама|женщина|lyu
w-papa|папа|мужчина|lyu
w-baba|бабушка|тетя|lyu
w-ded|дедушка|старый мужчина|lyu
w-crowd|толпа|мы группа нам народ друзья|lyu
w-pals|друзья|вдвоем|lyu
ghost|призрак|привидение|lyu
alien|инопланетянин|космос|lyu
robot|робот||lyu
w-hand|рука|привет пока|lyu
r-nogi|ноги|идет шаг ходить|lyu
w-eye|глаз|вижу|lyu
r-glaz|зелёный глаз|зеленоглазый|lyu
w-ear|ухо|слышу|lyu
w-brain|мозг|ум|lyu
w-serd|сердце|любовь люблю|lyu
r-serdr|разбитое сердце|любовь боль|lyu
w-sol|солнце|день жара лето|pri
w-luna|луна|ночь месяц|pri
r-zvezda|звезда|ночь небо|pri
r-oblako|облако|небо|pri
w-tucha|туча|дождь|pri
r-molnia|молния|электричество ток гроза|pri
w-fire|огонь|пожар|pri
w-more|море|волна вода|pri
r-berg|айсберг|лед|pri
r-trava|трава|зеленый поле|pri
r-bereza|берёза|дерево лес|pri
r-list|дерево|лес клен тополь|pri
w-leaf|осенний лист|осень клен сентябрь|pri
w-cvet|цветок|лепесток ромашка|pri
r-rose|красная роза|цветок|pri
r-roseb|белая роза|цветок|pri
r-tulp|жёлтый тюльпан|цветок|pri
cactus|кактус||pri
w-globus|планета|мир земля глобус|pri
r-apple|яблоко|фрукт|eda
r-cherry|вишня|ягода|eda
r-malina|малина|ягода|eda
berry|клубника|ягода|eda
banana|банан|фрукт|eda
mandarin|мандарин|фрукт новый год|eda
r-ogur|огурец||eda
r-kolb|колбаса|сосиска|eda
r-shok|шоколадка|шоколад|eda
cake|торт|день рождения|eda
w-syr|сыр||eda
w-pizza|пицца||eda
w-kofe|кофе|чашка чай|eda
w-pivo|кружка|пить пиво|eda
champ|шампанское|вино бутылка|eda
w-mash|синяя машина|авто|ves
r-mashch|чёрная машина|бумер авто|ves
r-mashm|малиновая машина|лада авто|ves
r-taxi|такси|машина авто|ves
bus|автобус|маршрутка|ves
w-poezd|поезд|вагон электричка|ves
plane|самолёт|рейс|ves
r-korabl|корабль|лодка парус|ves
w-raketa|ракета|быстро космос|ves
w-dom|дом|домой|ves
w-kv|высотка|дом квартал район город|ves
clock|будильник|часы время|ves
w-pes|песочные часы|время миг|ves
w-kal|календарь|дата день|ves
tv|телевизор||ves
phone|телефон|звонок|ves
r-gitara|гитара|музыка|ves
w-nota|нота|музыка песня|ves
w-kniga|книга|читать|ves
w-kluch|ключ||ves
w-zamok|замок|закрыто|ves
w-zont|зонт|дождь|ves
r-palitra|палитра|художник рисует краски|ves
r-bat|батарейка|заряд|ves
bulb|лампочка|свет|ves
w-kolco|кольцо|свадьба невеста|ves
r-korona|корона|король королева царица|ves
w-kubok|кубок|победа чемпион|ves
w-meshok|мешок денег|деньги богатый|ves
rub|рубль|деньги монета|ves
w-gir|гиря|тяжелый металл железо|ves
w-krov|кровать|сон спать|ves
w-ball|мяч|футбол|ves
w-shapka|шапочка|выпускной школа|ves
w-arr|стрелка вперёд|к в направо идет|zna
w-back|стрелка назад|от налево|zna
w-plus|плюс|и|zna
w-minus|минус|без|zna
r-ravno|равно|это по имени|zna
w-no|нельзя|нет не без|zna
w-yes|да|можно|zna
w-qm|вопрос|где что кто|zna
w-em|восклицание|внимание|zna
r-n1|один|1 цифра|zna
r-n2|два|2 цифра|zna
r-n3|три|3 цифра|zna
r-n5|пять|5 цифра|zna
r-n6|шесть|6 цифра|zna
r-n7|семь|7 цифра|zna
r-n10|десять|10 цифра|zna
r-n18|восемнадцать|18 цифра|zna
r-n100|сто|100 цифра|zna
r-n1000|тысяча|1000 цифра|zna
r-nmln|миллион|1000000 цифра|zna
r-vodpist|водяной пистолет|пиф паф стреляй вода игрушка|ves
r-mishen|мишень|цель тир попал|ves
r-luk|лук и стрела|стреляй стрелы|ves
r-amur|сердце со стрелой|любовь амур любимка|lyu
r-bah|бабах|взрыв пау бах хлопок выстрел|zna
r-sherif|звезда шерифа|полиция ковбой|ves
r-mushk|шляпа с пером|мушкетер|ves
r-disko|диско-шар|вечеринка дискотека танцы|ves
r-flamingo|фламинго|розовый птица|zv
r-delfin|дельфин|море|zv
r-bakl|баклажан||eda
r-marm|мармеладка|мармеладный мишка|eda
r-glazch|чёрные глаза|смотрит вижу|lyu`;
W.PICS=PIC.split('\n').map(function(r,i){var a=r.split('|'),s={id:'r'+(i+1),th:'reb',ch:a[0],ex:'ok',text:'',nm:a[1],tag:a[1]+' '+a[2],sec:a[3]};W.ST[s.id]=s;return s;});
W.PSECT=[['zna','Знаки и цифры'],['lyu','Люди'],['zv','Звери'],['pri','Природа'],['ng','Новый год'],['eda','Еда'],['ves','Вещи']].map(function(s){return {n:s[1],l:W.PICS.filter(function(p){return p.sec===s[0];})};});
/* окно «Какую песню загадываем?»: поиск, разделы, случайная. GRSong() -> Promise<песня | null> */
root.GRSong=function(){return new Promise(function(done){
  var S=root.GRSongs,el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;},g='',prev=document.activeElement;
  var btn=function(c,x,f){var b=el('button',c,x);b.type='button';b.onclick=f;return b;};
  var ov=el('div','sg sn'),bx=el('div','sg-in');ov.appendChild(bx);ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Какую песню загадываем?');
  var h=el('div','sn-h');h.appendChild(el('b','','Какую песню загадываем?'));var x=btn('sn-x','',function(){end(null);});x.setAttribute('aria-label','Закрыть');x.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';h.appendChild(x);bx.appendChild(h);
  bx.appendChild(el('p','','Другие увидят только ваши картинки и четыре варианта ответа.'));
  var i=el('input');i.type='search';i.placeholder='Найти песню или исполнителя';i.autocomplete='off';i.maxLength=40;i.setAttribute('aria-label','Найти песню');bx.appendChild(i);
  var ch=el('div','chips');[['','Все']].concat(S.G).forEach(function(r){var b=btn(r[0]===g?'on':'',r[1],function(){g=r[0];ch.querySelectorAll('button').forEach(function(z){z.classList.toggle('on',z===b);});list();});ch.appendChild(b);});bx.appendChild(root.GRRow?root.GRRow(ch):ch);
  var l=el('div','sn-l');bx.appendChild(l);
  var N=root.GRFind.norm;S.forEach(function(s){s.k=' '+N(s.t+' '+s.a);});
  function row(s){var b=btn('','',function(){end(s);});b.appendChild(el('b','',s.t));b.appendChild(el('span','',s.a));return b;}
  function list(){
    var q=N(i.value).split(' ').filter(Boolean),r=S.filter(function(s){return (!g||s.g===g)&&q.every(function(w){return s.k.indexOf(' '+w)>=0;});});l.innerHTML='';l.scrollTop=0;
    if(!q.length&&r.length>3)l.appendChild(btn('sn-r','Выбрать случайную',function(){end(r[Math.floor(Math.random()*r.length)]);}));
    r.forEach(function(s){l.appendChild(row(s));});if(!r.length)l.appendChild(el('p','','Такой песни в списке пока нет. Загадайте другую.'));
  }
  function end(v){removeEventListener('keydown',key,true);ov.remove();if(prev&&prev.focus)prev.focus({preventScroll:true});done(v);}
  function key(e){
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();end(null);}
    else if(e.key==='Tab'){var a=[].slice.call(bx.querySelectorAll('input,button')),n=a.indexOf(document.activeElement);e.preventDefault();e.stopImmediatePropagation();a[(n+(e.shiftKey?-1:1)+a.length)%a.length].focus();}
  }
  i.oninput=list;ov.onclick=function(e){if(e.target===ov)end(null);};addEventListener('keydown',key,true);list();document.body.appendChild(ov);if(matchMedia('(pointer:fine)').matches)i.focus();else x.focus({preventScroll:true});
});};
})(typeof window!=='undefined'?window:globalThis);
