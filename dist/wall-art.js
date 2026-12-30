/* Стена госрасстрела — персонажи (аватарки) и стикеры. Всё нарисовано кодом, без чужих картинок и персонажей.
   GRWall.CHARS — аватарки с подписями, GRWall.STICKERS — стикеры, GRWall.avatar(id) и GRWall.sticker(id) отдают SVG-строку. */
(function(root){
'use strict';
var K='#1b2436',SW='stroke="'+K+'" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"',LN='fill="none" '+SW;
function el(x,y,rx,ry,f,o){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"'+(o===0?'':' '+SW)+(typeof o==='string'?' '+o:'')+'/>';}
function rc(x,y,w,h,r,f,o){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'"'+(o===0?'':' '+SW)+(typeof o==='string'?' '+o:'')+'/>';}
function pa(d,f,o){return '<path d="'+d+'" fill="'+(f||'none')+'"'+(o===0?'':' '+SW)+(typeof o==='string'?' '+o:'')+'/>';}
function ln(d,w,c){return '<path d="'+d+'" fill="none" stroke="'+(c||K)+'" stroke-width="'+(w||4)+'" stroke-linecap="round" stroke-linejoin="round"/>';}

/* лицо: x,y — между глаз; s — масштаб; e — выражение; g — полрасстояния между глаз; m=0 — без рта (у кого клюв) */
function face(x,y,s,e,g,m){
  g=g||13;var o='',my=17;
  function eyes(px,py,r){return [-g,g].map(function(d){return '<circle cx="'+d+'" cy="0" r="'+(r||9)+'" fill="#fff" stroke="'+K+'" stroke-width="3.5"/><circle cx="'+(d+(px||0))+'" cy="'+(py||0)+'" r="4.6" fill="'+K+'"/><circle cx="'+(d+(px||0)+1.6)+'" cy="'+((py||0)-1.8)+'" r="1.6" fill="#fff"/>';}).join('');}
  function mouth(d,f){return m===0?'':'<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+K+'" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>';}
  var arc=function(d,up){return ln('M'+(d-7)+' '+(up?3:-2)+'q7 '+(up?-10:9)+' 14 0',4);};
  if(e==='laugh'){o=arc(-g,1)+arc(g,1)+mouth('M-10 '+(my-5)+'h20q-1 15-10 15t-10-15z','#7c1f2b')+(m===0?'':'<path d="M-5 '+(my+6)+'q5-5 10 0q-2 4-5 4t-5-4z" fill="#ff7d86"/>');}
  else if(e==='cry'){o=arc(-g,0)+arc(g,0)+mouth('M-7 '+(my+3)+'q7-9 14 0')+[-g,g].map(function(d){return '<path d="M'+(d-3)+' 6q-3 16 3 26q7-10 4-26z" fill="#6cc5ff" stroke="'+K+'" stroke-width="2.4"/>';}).join('');}
  else if(e==='angry'){o=eyes(0,1)+ln('M'+(-g-9)+' -13L'+(-g+8)+' -6M'+(g+9)+' -13L'+(g-8)+' -6',4.6)+mouth('M-8 '+(my+3)+'q8-8 16 0');}
  else if(e==='sleep'){o=arc(-g,0)+arc(g,0)+mouth('M-3 '+my+'a4 4.5 0 1 0 6 0a4 4.5 0 1 0-6 0','#7c1f2b');}
  else if(e==='love'){o=[-g,g].map(function(d){return '<path d="M'+d+' 9C'+(d-15)+' -2 '+(d-8)+' -13 '+d+' -5C'+(d+8)+' -13 '+(d+15)+' -2 '+d+' 9z" fill="#ff3b52" stroke="'+K+'" stroke-width="3"/>';}).join('')+mouth('M-8 '+(my-3)+'q8 10 16 0');}
  else if(e==='wow'){o=eyes(0,0,10.5)+mouth('M-5 '+(my+2)+'a5 6.5 0 1 0 10 0a5 6.5 0 1 0-10 0','#7c1f2b');}
  else if(e==='cool'){o='<path d="M'+(-g-12)+' -7H'+(g+12)+'l-2 9q-3 7-10 7t-'+(g-3)+'-9h-2q-2 9-'+(g-3)+' 9t-10-7z" fill="#111827" stroke="'+K+'" stroke-width="3"/><path d="M'+(-g-5)+' -3l5 7M'+(g-5)+' -3l5 7" stroke="#8fb4ff" stroke-width="2.6" stroke-linecap="round"/>'+mouth('M-7 '+my+'q9 6 14-2');}
  else if(e==='side'){o=eyes(4,0)+ln('M'+(-g-9)+' -7H'+(-g+9)+'M'+(g-9)+' -7H'+(g+9),5)+mouth('M-6 '+(my+1)+'h12');}
  else if(e==='flat'){o=eyes(0,1)+mouth('M-7 '+(my+1)+'h14');}
  else if(e==='wink'){o='<circle cx="'+(-g)+'" cy="0" r="9" fill="#fff" stroke="'+K+'" stroke-width="3.5"/><circle cx="'+(-g+1)+'" cy="0" r="4.6" fill="'+K+'"/>'+arc(g,1)+mouth('M-8 '+(my-2)+'q9 10 16-1');}
  else {o=eyes(0,0)+mouth('M-8 '+(my-2)+'q8 10 16 0');}
  return '<g transform="translate('+x+' '+y+') scale('+s+')">'+o+'</g>';
}
var blush=function(x1,x2,y,c){return el(x1,y,6,3.6,c||'#ff8f8f',0)+el(x2,y,6,3.6,c||'#ff8f8f',0);};
var santa=function(x,y,s,r){return '<g transform="translate('+x+' '+y+') rotate('+(r||0)+') scale('+s+')">'+pa('M-24 0Q-20-34 6-36Q26-34 33-14Q22-20 16-14Q22-8 24 0z','#e5303b')+rc(-29,-5,58,13,6.5,'#fff')+el(34,-10,8,8,'#fff')+'</g>';};

/* тела персонажей, поле 120×120 */
var B={
 brick:function(e){return rc(15,34,90,62,9,'#d9583f')+rc(17,36,86,11,6,'#ee7a5e',0)+ln('M17 78H34M86 78H103M43 95V88M77 95V88M60 36V43',3.4,'#a93c29')+face(60,63,1.12,e,17);},
 pigeon:function(e){return pa('M24 104Q14 66 36 44Q40 18 62 18Q86 20 86 46Q104 66 98 104z','#8d9bb5')+pa('M36 62Q60 78 87 60Q92 72 90 80Q60 92 32 80z','#4fb79a')+pa('M36 74Q60 88 90 74Q93 82 91 90Q60 100 31 90z','#a06cc9',0)+face(61,44,.98,e,12,0)+pa('M52 54Q61 48 70 54L61 69z','#f3a13b')+el(61,53,7,3.6,'#fff');},
 kettle:function(e){return ln('M34 46Q34 14 60 14T86 46',7)+ln('M34 46Q34 14 60 14T86 46',2.5,'#5d6b85')+pa('M94 66L112 46L117 52L103 86z','#4aa3df')+pa('M26 102Q14 46 42 42H78Q106 46 94 102z','#4aa3df')+ln('M31 64Q34 53 43 51',5,'#a9dbf8')+rc(42,34,36,11,5.5,'#2f7fb8')+face(60,68,1.1,e,15);},
 capy:function(e){return el(33,32,10,10,'#8c5a34')+el(87,32,10,10,'#8c5a34')+pa('M22 104V58Q22 28 60 28T98 58V104z','#b57a48')+face(60,52,.95,e==='ok'?'flat':e,23,0)+pa('M36 74Q36 58 60 58T84 74Q84 94 60 94T36 74z','#8c5a34')+el(51,70,4,3,K,0)+el(69,70,4,3,K,0)+(e==='laugh'?pa('M50 79h20q-2 10-10 10t-10-10z','#7c1f2b'):ln('M60 76V82M50 84Q55 88 60 82Q65 88 70 84',3.6))+el(60,20,15,13,'#ff9a2e')+pa('M60 9q6-7 13-4q-3 7-13 4z','#4aa956');},
 goose:function(e){return pa('M34 108Q30 88 40 76V40Q40 14 62 14T84 40V76Q96 90 90 108z','#ffffff')+pa('M37 104Q35 94 40 87Q62 98 87 88Q90 96 88 104z','#dfe6f1',0)+face(62,40,.98,e==='ok'?'angry':e,12,0)+pa('M40 58Q62 44 84 58Q80 70 62 70T40 58z','#ff9f1c')+ln('M44 60Q62 66 80 60',3.2);},
 cactus:function(e){return pa('M34 66H24Q14 66 14 56V46Q14 40 20 40T26 46V54H34zM86 58H96V44Q96 38 102 38T108 44V56Q108 68 97 68H86z','#43a45c')+pa('M34 92V44Q34 16 60 16T86 44V92z','#57c072')+ln('M46 28V34M74 28V34M42 84V78M78 84V78M60 21V26',3,'#d8f7df')+pa('M28 88H92L86 112H34z','#e07a4b')+rc(24,82,72,12,4,'#f29468')+face(60,52,.98,e,13)+[0,72,144,216,288].map(function(a){return '<ellipse cx="60" cy="9" rx="4" ry="6.5" fill="#ff7bb0" stroke="'+K+'" stroke-width="2.4" transform="rotate('+a+' 60 14)"/>';}).join('')+el(60,14,4,4,'#ffd23f',0);},
 pelmen:function(e){return pa('M12 74Q10 34 42 32Q60 18 80 32Q110 36 108 74Q104 100 60 100T12 74z','#f7e6c8')+pa('M20 84Q60 98 100 84Q92 98 60 98T20 84z','#e6cda0',0)+ln('M26 48Q32 40 40 40M52 36Q60 31 70 36M82 40Q92 42 96 50',3.4,'#cfae78')+blush(28,92,78)+face(60,64,1.1,e,16);},
 printer:function(e){return rc(32,12,56,34,4,'#ffffff')+ln('M41 22H78M41 30H70',3.2,'#b8c3d6')+rc(14,38,92,54,10,'#6f7f9b')+rc(14,38,92,14,8,'#8fa0bd')+el(94,45,3.4,3.4,'#ff4d55',0)+pa('M30 84H90V108H30z','#ffffff')+ln('M38 94H82M38 101H66',3,'#e5303b')+face(60,64,.9,e,16);},
 battery:function(e){return [16,38,60,82].map(function(x){return rc(x,26,22,74,9,'#eef1f6')+ln('M'+(x+6)+' 36V56',3.2,'#ffffff');}).join('')+ln('M6 90H16M104 90H114',7)+rc(24,50,72,38,14,'#eef1f6',0)+face(60,62,1.02,e,16)+ln('M30 8q-5 5 0 10M60 6q-5 5 0 10M90 8q-5 5 0 10',3.4,'#7cc8ff');},
 snow:function(e){return el(60,92,38,24,'#ffffff')+el(60,52,31,30,'#ffffff')+pa('M34 76Q60 90 87 76L88 86Q60 98 33 86z','#e5303b')+pa('M78 84L90 82L92 106L80 107z','#e5303b')+rc(38,8,44,22,4,'#2c3750')+rc(28,24,64,9,4.5,'#2c3750')+rc(38,18,44,6,0,'#e5303b',0)+face(60,46,.92,e,13)+pa('M56 52L82 57L57 61z','#ff8a1f');},
 cat:function(e){return pa('M22 48L20 12L46 28H74L100 12L98 48z','#7d86a3')+pa('M29 32L28 22L38 29zM91 32L92 22L82 29z','#ffb3c1',0)+pa('M18 66Q18 28 60 28T102 66Q102 104 60 104T18 66z','#7d86a3')+ln('M50 30V40M60 29V42M70 30V40',4,'#59617d')+face(60,60,1.06,e,18)+pa('M55 69H65L60 74z','#ff8fa3',0)+ln('M12 70L28 73M12 82L28 80M108 70L92 73M108 82L92 80',3);},
 robot:function(e){return ln('M60 26V14',4)+el(60,11,6,6,'#ff4d55')+rc(8,52,14,24,5,'#7a8aa8')+rc(98,52,14,24,5,'#7a8aa8')+rc(18,26,84,72,16,'#b9c6dc')+rc(27,36,66,48,11,'#e9f2ff')+face(60,55,1.02,e,15)+rc(40,88,40,5,2.5,'#7a8aa8',0);},
 ghost:function(e){return pa('M22 106V56Q22 16 60 16T98 56V106L86 96L73 107L60 96L47 107L34 96z','#f1ecff')+pa('M88 42Q93 56 92 96L98 104V56Q97 48 92 40z','#d5c9f7',0)+blush(36,84,66,'#f7a8c9')+face(60,52,1.1,e,15);},
 alien:function(e){return ln('M44 26L34 10M76 26L86 10',4)+el(33,9,5,5,'#ffd23f')+el(87,9,5,5,'#ffd23f')+pa('M60 110Q18 82 16 52Q18 20 60 20T104 52Q102 82 60 110z','#8bdc62')+el(38,34,7,4,'#c7f5ac',0)+face(60,56,1.14,e,18);},
 bulb:function(e){return pa('M42 84Q42 76 34 67Q24 56 24 44Q26 12 60 12T96 44Q96 56 86 67Q78 76 78 84z','#ffd84a')+ln('M36 40Q38 25 52 22',5,'#fff5c2')+rc(42,84,36,9,4,'#a9b4c8')+rc(45,93,30,8,4,'#8792a8')+pa('M52 101H68L64 108H56z','#4b566c')+face(60,48,1.08,e,15);},
 slipper:function(e){return pa('M14 92Q8 66 36 58Q44 28 74 26Q104 28 108 62Q110 88 100 96Q56 104 14 92z','#c46bd6')+pa('M12 86Q56 98 104 88Q106 98 98 102Q56 110 18 102Q10 98 12 86z','#7a3a8a')+[[90,40],[34,72],[98,72]].map(function(p){return el(p[0],p[1],4.5,4.5,'#ffd23f',0);}).join('')+el(62,24,11,10,'#ffe9a8')+face(66,56,1.04,e,15);},
 mandarin:function(e){return el(60,64,44,41,'#ff9a2e')+[[28,58],[34,84],[92,56],[86,84],[60,97]].map(function(p){return el(p[0],p[1],1.8,1.8,'#d97410',0);}).join('')+pa('M60 25Q64 6 86 8Q86 26 60 25z','#4aa956')+ln('M60 26Q58 18 54 14',4.6,'#6b4a2f')+blush(33,87,74,'#ff6f4d')+face(60,60,1.12,e,16);},
 tree:function(e){return rc(50,96,20,14,3,'#7a4f2f')+pa('M60 8L82 40H72L94 70H82L106 100H14L38 70H26L48 40H38z','#3f9e63')+[['#ff4d55',36,90],['#ffd23f',86,88],['#5ab4ff',40,62],['#ff8fd0',82,60]].map(function(p){return el(p[1],p[2],5,5,p[0]);}).join('')+pa('M60 0L64 9L73 10L66 16L68 25L60 20L52 25L54 16L47 10L56 9z','#ffd23f')+face(60,66,.98,e,13);},
 owl:function(e){return pa('M24 14Q36 24 60 22T96 14Q102 34 98 58Q104 108 60 108T22 58Q18 34 24 14z','#a9744a')+pa('M40 82Q60 70 80 82Q80 104 60 104T40 82z','#e9cfa7')+ln('M50 86q4 4 8 0M62 86q4 4 8 0M56 95q4 4 8 0',3,'#a9744a')+el(43,48,18,18,'#f3dfbd')+el(77,48,18,18,'#f3dfbd')+face(60,48,1.24,e,14,0)+pa('M54 58H66L60 70z','#f3a13b');},
 frog:function(e){return el(34,34,17,17,'#5fbf5a')+el(86,34,17,17,'#5fbf5a')+pa('M10 72Q12 38 60 38T110 72Q108 104 60 104T10 72z','#5fbf5a')+pa('M24 84Q60 104 96 84Q88 101 60 101T24 84z','#bfe9a8',0)+face(60,36,1.12,e==='ok'?'side':e,23,0)+(e==='laugh'?pa('M34 68H86Q82 92 60 92T34 68z','#7c1f2b'):e==='cry'||e==='angry'?ln('M36 82Q60 66 84 82',4.4):ln('M30 70Q60 88 90 70',4.4))+el(52,60,2,2,K,0)+el(68,60,2,2,K,0);},
 router:function(e){return ln('M28 60V18M92 60V18',7)+ln('M28 58V18M92 58V18',2.4,'#6b7896')+rc(10,56,100,44,12,'#2f3b55')+[26,38].map(function(x,i){return el(x,92,3,3,i?'#ff4d55':'#ffd23f',0);}).join('')+rc(26,60,68,28,12,'#e9f2ff')+face(60,70,.86,e,15)+ln('M46 34Q60 22 74 34M52 43Q60 36 68 43',4.4,'#ff4d55')+ln('M50 24L72 50',4.4,'#ff4d55');},
 popper:function(e){return pa('M34 52H86L70 110Q60 115 50 110z','#7a5cff')+pa('M40 74L82 66L78 80L44 90z','#ffd23f',0)+el(60,51,27,9,'#ffb0de')+face(60,73,.82,e,12)+[['#ff4d55',34,26,20],['#ffd23f',52,14,-20],['#5ab4ff',72,24,40],['#57c072',88,12,10],['#ff8fd0',22,40,60],['#5ab4ff',100,36,-30]].map(function(p){return '<rect x="'+(p[1]-6)+'" y="'+(p[2]-3)+'" width="12" height="7" rx="2" fill="'+p[0]+'" stroke="'+K+'" stroke-width="2.4" transform="rotate('+p[3]+' '+p[1]+' '+p[2]+')"/>';}).join('')+ln('M46 40Q40 28 46 20M74 40Q82 34 78 24',3.2,'#ff4d55');},
 ficus:function(e){return ln('M60 84V44',5,'#5f7d3a')+[[60,20,0],[34,34,-48],[86,34,48],[30,62,-82],[90,62,82]].map(function(p){return '<ellipse cx="'+p[0]+'" cy="'+p[1]+'" rx="12" ry="20" fill="#3f9e63" stroke="'+K+'" stroke-width="4" transform="rotate('+p[2]+' '+p[0]+' '+p[1]+')"/>';}).join('')+pa('M26 72H94L86 112H34z','#e9edf5')+rc(22,66,76,12,4,'#ffffff')+face(60,88,.86,e,13);},
 tea:function(e){return pa('M90 52Q112 50 110 68T86 86','none')+pa('M20 42H94V80Q94 104 72 104H42Q20 104 20 80z','#f7f9fc')+el(57,42,37,10,'#b5622b')+rc(22,58,70,7,0,'#c9252c',0)+face(57,76,.98,e,14)+ln('M42 26q-6-7 0-14M58 26q-6-7 0-14M74 26q-6-7 0-14',3.6,'#9fb0c8');}
 ,penguin:function(e){return pa('M24 106Q18 60 28 40Q36 14 60 14T92 40Q102 60 96 106z','#2b3347')+pa('M36 106Q30 70 38 52Q46 40 60 46Q74 40 82 52Q90 70 84 106z','#ffffff')+pa('M25 58Q8 76 14 92Q24 88 29 78zM95 58Q112 76 106 92Q96 88 91 78z','#2b3347')+pa('M36 110q8-10 18 0zM66 110q10-10 18 0z','#f3a13b')+face(60,48,.96,e,13,0)+pa('M50 58H70L60 70z','#f3a13b');},
 airfryer:function(e){return rc(18,14,84,92,24,'#3a4256')+rc(26,22,68,18,9,'#232a3a')+el(38,31,4,4,'#ff4d55',0)+el(52,31,4,4,'#57c072',0)+rc(64,27,22,8,4,'#8fe3c0',0)+rc(24,48,72,48,12,'#4c566e')+rc(46,90,28,9,4.5,'#e5eaf3')+face(60,64,1,e,15)+ln('M10 40q-7 7 0 14M110 40q7 7 0 14',4,'#ff9a2e');},
 mayo:function(e){return pa('M46 20H74L78 34H42z','#4aa3df')+rc(24,32,72,80,18,'#fffbe9')+rc(24,50,72,46,0,'#ffd84a')+rc(50,10,20,12,4,'#2f7fb8')+face(60,68,1,e,15)+ln('M34 40H50',4,'#ffffff');},
 champ:function(e){return pa('M46 40V14H74V40Q92 50 92 68V112H28V68Q28 50 46 40z','#2f8f63')+rc(43,8,34,24,5,'#ffd23f')+ln('M46 40H74',4)+rc(28,62,64,38,0,'#ffe3ee')+face(60,76,.86,e,15)+ln('M34 58Q36 52 42 48',4,'#7fd3aa');},
 canister:function(e){return pa('M20 40L42 18H94Q102 18 102 28V100Q102 110 92 110H30Q20 110 20 100z','#e5303b')+pa('M54 18V8H88V18','none')+rc(54,5,36,14,6,'#b8202a')+pa('M14 32L30 16L40 26L24 42z','#ffd23f')+ln('M36 96L46 86M96 96L86 86',4,'#a11b25')+face(60,60,1.08,e,17)+'<text x="62" y="104" text-anchor="middle" font-family="GRDisplay,Arial,sans-serif" font-weight="900" font-size="16" fill="#fff">95</text>';},
 banana:function(e){return pa('M40 10Q52 6 54 18Q92 26 98 60Q102 96 66 110Q48 116 40 108Q44 104 50 100Q22 84 28 48Q32 30 42 22z','#ffd84a')+pa('M40 10Q52 6 54 18L42 22z','#8a6a2a')+ln('M88 48Q94 76 70 98',4,'#e0b324')+pa('M52 84L60 90L68 84L64 104L60 110L56 104z','#c9252c')+face(60,54,1.02,e,14);},
 berry:function(e){return pa('M60 112Q18 90 18 54Q20 30 60 32T102 54Q102 90 60 112z','#f0384a')+pa('M60 40Q44 44 30 32Q42 28 48 24Q42 16 44 8Q56 12 60 20Q64 12 76 8Q78 16 72 24Q78 28 90 32Q76 44 60 40z','#4aa956')+[[32,60],[88,60],[40,86],[80,86],[60,100],[60,46]].map(function(p){return el(p[0],p[1],2,3,'#ffd9a0',0);}).join('')+face(60,64,1.06,e,15);},
 plane:function(e){return pa('M8 66Q8 56 22 52L44 48L34 20H48L74 46L96 44L102 22H112L112 62Q112 76 96 80Q60 90 30 82Q8 78 8 66z','#eef3fa')+pa('M52 66L70 66L58 102H46z','#4aa3df')+ln('M84 60H98',4,'#4aa3df')+face(40,62,.82,e,13);},
 cake:function(e){return pa('M10 52L78 24Q108 32 110 52z','#fff3e4')+rc(10,52,100,54,6,'#c98a4b')+rc(12,64,96,8,0,'#fff3e4',0)+rc(12,86,96,8,0,'#fff3e4',0)+el(74,26,9,9,'#e5303b')+ln('M74 17Q76 8 84 8',3.4,'#4aa956')+face(60,72,1.04,e,17);},
 jacket:function(e){return pa('M34 22Q8 34 8 62Q8 92 22 98L34 88V108H86V88L98 98Q112 92 112 62Q112 34 86 22Q60 34 34 22z','#5b7cfa')+pa('M38 22Q60 6 82 22Q80 36 60 36T38 22z','#8fa8ff')+ln('M14 54Q24 50 32 54M12 76Q24 70 33 76M88 54Q98 50 106 54M87 76Q98 70 108 76M36 92Q60 100 84 92',4,'#3f5ad0')+face(60,58,1.08,e,15);},
 omsk:function(e){return ln('M38 114V92M82 114V92',7,'#7a8aa8')+rc(8,34,104,60,10,'#2f6fb3')+rc(15,41,90,46,6,'#ffffff',0)+pa('M40 34L36 12L50 22L60 8L70 22L84 12L80 34z','#ffd23f')+face(60,53,.7,e,17)+'<text x="60" y="85" text-anchor="middle" font-family="GRDisplay,Arial,sans-serif" font-weight="900" font-size="14" fill="#1b2436">ОМСК</text>';},
 list:function(e){return rc(22,16,76,96,8,'#ffffff')+rc(42,8,36,16,6,'#8792a8')+ln('M44 80H84M44 91H84M44 102H70',4,'#b8c3d6')+ln('M30 80l3 3l5-6M30 91l3 3l5-6',3.2,'#39a06b')+face(60,48,1.02,e,15);}
 ,tv:function(e){return ln('M42 26L28 6M74 26L92 6',4.5)+rc(8,24,104,76,16,'#8a5a34')+rc(17,33,72,58,12,'#bfe6f5')+el(100,48,4.5,4.5,'#ffd23f')+el(100,64,4.5,4.5,'#ffd23f')+ln('M96 78H104M96 86H104',3)+ln('M30 100L24 112M90 100L96 112',5)+face(53,57,1,e,15);},
 fridge:function(e){return rc(24,6,72,106,12,'#e8eef6')+ln('M24 46H96',4)+ln('M36 24V36M36 56V72',5,'#7a8aa8')+rc(66,18,16,12,2,'#ffd23f')+el(74,16,2.5,2.5,'#e5303b',0)+face(62,70,1.02,e,15);},
 rub:function(e){return el(60,60,50,50,'#ffc93c')+el(60,60,40,40,'#ffd968')+'<text x="60" y="44" text-anchor="middle" font-family="GRDisplay,Arial,sans-serif" font-weight="900" font-size="26" fill="#a8720a">₽</text>'+face(60,62,1.02,e,15);},
 phone:function(e){return rc(28,4,64,112,13,'#1f2a44')+rc(34,14,52,86,6,'#9fe0ff')+el(60,108,3,3,'#8c98a9',0)+rc(40,20,40,12,5,'#ffffff')+ln('M46 26H68',3,'#8c98a9')+face(60,58,.94,e,13);},
 clock:function(e){return el(28,22,13,13,'#c9252c')+el(92,22,13,13,'#c9252c')+ln('M34 102L26 112M86 102L94 112',6)+el(60,62,46,46,'#e5303b')+el(60,62,36,36,'#fffdf4')+ln('M60 30V35M60 90V94M28 62H33M87 62H92',3.4)+face(60,60,.92,e,13);},
 stamp:function(e){return rc(46,6,28,30,12,'#8a5a34')+pa('M50 34H70L78 56H42z','#a06a3c')+rc(20,54,80,40,9,'#c9252c')+rc(14,94,92,12,5,'#8f161c')+face(60,70,.94,e,16);},
 bear:function(e){return el(28,28,15,15,'#8a5a34')+el(92,28,15,15,'#8a5a34')+el(28,28,7,7,'#c99466',0)+el(92,28,7,7,'#c99466',0)+el(60,62,48,46,'#9c683d')+el(60,80,23,18,'#e0b78c')+el(60,72,7,5,K)+(e==='laugh'?pa('M49 81h22q-2 12-11 12t-11-12z','#7c1f2b'):e==='cry'||e==='angry'?ln('M51 90Q60 82 69 90',3.6):ln('M51 84Q60 92 69 84',3.6))+face(60,50,1.05,e,18,0);},
 fish:function(e){return pa('M88 60L114 38V84z','#6f93b8')+pa('M6 62Q26 28 62 32Q86 38 96 60Q86 86 60 90Q26 92 6 62z','#8fb4d6')+pa('M44 32Q58 12 76 20Q72 30 70 36z','#6f93b8')+pa('M20 72Q50 94 86 74Q74 90 58 90Q34 90 20 72z','#dfeaf5',0)+ln('M72 48q7 12 0 26M82 52q5 9 0 18',3,'#5d7fa3')+face(40,56,1,e,14);},
 elephant:function(e){return pa('M34 20Q2 12 4 50Q8 82 36 76zM86 20Q118 12 116 50Q112 82 84 76z','#9fb0c8')+pa('M36 24Q30 30 14 28Q10 50 20 64Q30 66 36 60zM84 24Q90 30 106 28Q110 50 100 64Q90 66 84 60z','#f3c1cf',0)+pa('M28 46Q28 12 60 12T92 46Q92 70 78 78Q74 86 74 100Q74 112 62 112T50 100Q48 84 42 78Q28 70 28 46z','#b4c3d9')+ln('M52 84Q62 88 72 84M51 95Q62 99 73 95',3.2,'#8295b3')+face(60,48,1.02,e,16,0);},
 ikra:function(e){return el(60,34,46,16,'#d3dae5')+pa('M14 34V84Q14 104 60 104T106 84V34Q106 50 60 50T14 34z','#2457a6')+el(60,33,38,11,'#ff5a2e')+[[34,30],[46,27],[58,30],[70,27],[84,31],[40,36],[52,37],[66,37],[78,36]].map(function(p){return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#ff7a3d" stroke="#b8330f" stroke-width="1.6"/><circle cx="'+(p[0]-1.5)+'" cy="'+(p[1]-1.7)+'" r="1.3" fill="#ffe2cf"/>';}).join('')+face(60,68,1.02,e,16);},
 bus:function(e){return rc(10,18,100,78,16,'#ffd23f')+rc(18,28,84,34,8,'#bfe6f5')+rc(40,8,40,16,5,'#12284a')+'<text x="60" y="20" text-anchor="middle" font-family="GRDisplay,Arial,sans-serif" font-weight="900" font-size="12" fill="#ffd23f">67</text>'+el(26,80,6,6,'#fff')+el(94,80,6,6,'#fff')+rc(18,94,20,16,5,'#2b3347')+rc(82,94,20,16,5,'#2b3347')+face(60,46,1,e,18,0)+(e==='laugh'?pa('M46 72h28q-2 14-14 14t-14-14z','#7c1f2b'):e==='cry'||e==='angry'?ln('M48 84Q60 74 72 84',4):ln('M46 74Q60 86 74 74',4));},
 window:function(e){return rc(12,16,96,92,8,'#c8d3e3')+rc(22,34,76,52,6,'#fff3cf')+rc(18,84,84,12,4,'#8a5a34')+rc(26,8,68,20,5,'#c9252c')+'<text x="60" y="23" text-anchor="middle" font-family="GRDisplay,Arial,sans-serif" font-weight="900" font-size="13" fill="#fff">ОКНО 2</text>'+face(60,54,1,e,16);},
 dog:function(e){return pa('M26 30Q6 34 8 66Q12 84 28 74zM94 30Q114 34 112 66Q108 84 92 74z','#8a5a34')+pa('M22 60Q20 20 60 20T98 60Q100 106 60 106T22 60z','#e8b06f')+pa('M76 22Q98 28 96 60Q84 66 74 54Q68 34 76 22z','#8a5a34',0)+el(60,78,22,17,'#fff3e0')+el(60,70,7,5,K)+(e==='laugh'||e==='ok'||e==='love'?pa('M52 82h16v8q0 9-8 9t-8-9z','#ff7d86'):ln('M52 88Q60 82 68 88',3.6))+face(60,50,1.05,e,17,0);},
 ticket:function(e){return pa('M14 20H106V46Q94 48 94 60T106 74V102H14V74Q26 72 26 60T14 46z','#fffdf4')+rc(20,26,80,12,3,'#c9252c',0)+ln('M34 92V98M40 92V98M46 92V98M54 92V98M58 92V98M66 92V98M74 92V98M80 92V98M86 92V98',3)+face(60,56,1,e,15);},
 znak:function(e){return rc(22,60,8,50,2,'#8792a8')+rc(90,60,8,50,2,'#8792a8')+rc(4,20,112,56,8,'#ffffff')+'<rect x="10" y="26" width="100" height="44" rx="5" fill="none" stroke="#33415f" stroke-width="3"/>'+pa('M6 110q6-12 16-7t18 0t20 0t20 0t18 0t16 7z','#6fb35a')+pa('M42 20V10H50V4H58V10H64V0H74V10H80V20z','#8fd0ee')+face(60,42,1.14,e,18);}
};
var ORDER=[
 ['goose','Гусь, который спрашивает «Когда?»','#cfe8ff'],
 ['brick','Просто кирпич в стене','#ffe0d6'],
 ['penguin','Пингвин, ушёл в горы','#cdd9ee'],
 ['omsk','Омск, уже почти столица','#ffe9c7'],
 ['list','Белый список. Вас там нет','#d6e4ff'],
 ['capy','Капибара, всех могнула','#dff3d4'],
 ['mayo','Майонез вне закона','#d9ecfb'],
 ['pigeon','Голубь. Он рэпер','#ffe1ef'],
 ['printer','Взбесившийся принтер','#dcf3ee'],
 ['berry','Клубника, ей изменили','#fff0c2'],
 ['banana','Банан, разрушил семью','#d9f2df'],
 ['cat','Кот на законных 18 м²','#ffdfe8'],
 ['router','Интернет, замедленный ради вас','#e4e9f3'],
 ['canister','Девяносто пятый, элитный','#ffe9c7'],
 ['jacket','Пуховик-самонадув','#ffeec4'],
 ['cake','Тортик. В разрезе','#efe4ff'],
 ['airfryer','Аэрогриль, танцует','#ffd9c9'],
 ['plane','Рейс, который задерживается','#bfe0f7'],
 ['champ','Детское шампанское, в розыске','#e3f1e0'],
 ['cactus','Нишевый кактус','#fff0c2'],
 ['robot','Робот-пухосос','#dff0ff'],
 ['kettle','Чайник. Можно. А зачем?','#fff3cf'],
 ['alien','Приезжий из Филяйска','#2e2a55'],
 ['tea','Чай с конструктивных переговоров','#e3f1e0'],
 ['mandarin','Мандарин, ушёл к финику','#d9f2df'],
 ['frog','Жаба, которая душит','#efe4ff'],
 ['pelmen','Последний пельмень','#d6e4ff'],
 ['ghost','Призрак 2016 года','#3a4a72'],
 ['owl','Сова, 03:47','#c9d6f5'],
 ['battery','Батарея, топить не начали','#ffd9c9'],
 ['popper','Хлопушка на взводе','#e6f6ff'],
 ['slipper','Мамин тапок','#dff0ff'],
 ['snow','Снеговик до марта','#bfe0f7'],
 ['tree','Ёлка до мая','#ffe1e1'],
 ['bulb','Лампочка из подъезда','#d7def0'],
 ['ficus','Фикус, всё видел','#ffe7d1'],
 ['tv','Телевизор, пока побеждает','#ffe9c7'],
 ['fridge','Холодильник, готовит реванш','#dff0ff'],
 ['rub','Рубль, держится','#d9f2df'],
 ['phone','Мессенджер, сам установился','#e4e9f3'],
 ['clock','Будильник, пять утра','#cfe8ff'],
 ['stamp','Печать, без неё нельзя','#fff0c2'],
 ['bear','Медведь с Красной площади','#d9f2df'],
 ['fish','Килька с заправки','#ffeec4'],
 ['elephant','Наш слон','#ffdfe8'],
 ['ikra','Икра поштучно','#e3f1e0'],
 ['bus','Маршрутка № 67','#d6e4ff'],
 ['window','Окно № 2, на обеде','#efe4ff'],
 ['dog','Собачка. Такие дела','#cdd9ee'],
 ['ticket','Талон Р-0067','#ffd9c9'],
 ['znak','Знак на въезде в ваш город','#dff0ff']
];
var CH={};ORDER.forEach(function(r){CH[r[0]]={id:r[0],name:r[1],bg:r[2]};});
function wrapSvg(vb,inner,extra){return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+vb+'"'+(extra||'')+' aria-hidden="true">'+inner+'</svg>';}
function avatar(id,e){var c=CH[id]||CH.brick;return wrapSvg('0 0 120 120','<rect width="120" height="120" fill="'+c.bg+'"/><g transform="translate(9 12) scale(.85)">'+B[c.id](e||'ok')+'</g>');}
function body(id,e){return wrapSvg('0 0 120 120',B[CH[id]?id:'brick'](e||'ok'));}

/* ---------- подписи ---------- */
var esc=function(t){return t.replace(/&/g,'&amp;').replace(/</g,'&lt;');};
function split(t,max){ // одна или две строки, поровну
  if(t.length<=max)return [t];var w=t.split(' '),best=null,bd=1e9;for(var i=1;i<w.length;i++){var a=w.slice(0,i).join(' '),b=w.slice(i).join(' '),d=Math.max(a.length,b.length);if(d<bd){bd=d;best=[a,b];}}return best||[t];
}
var PAL=['#c9252c','#12284a','#3f7d4e','#2f6fb3','#5b3f8c','#a24b17','#b0387f','#a8720a','#2b7a78','#3f5ad0'];
/* вопросительные знаки вокруг головы: для стикеров, где персонаж ничего не понял */
function quests(){var d='M36 42q0-24 25-24t25 22q0 14-16 21q-9 5-9 17';return [[-26,22,.4,-16],[92,-2,.5,14]].map(function(q){return '<g transform="translate('+q[0]+' '+q[1]+') scale('+q[2]+') rotate('+q[3]+' 60 60)">'+ln(d,50,'#fff')+el(61,100,25,25,'#fff',0)+PR.quest()+'</g>';}).join('');}
var hashS=function(t){var h=7;for(var i=0;i<t.length;i++)h=(h*31+t.charCodeAt(i))>>>0;return h;};

/* стикер: персонаж с выражением, белая обводка вырубки и подпись. s: {ch,ex,text,col,santa} */
function sticker(id){
  var s=typeof id==='string'?root.GRWall.ST[id]:id;if(!s)return '';
  var L=split(s.pl||s.text,13),m=Math.max.apply(null,L.map(function(x){return x.length;})),fs=L.length>1?(m>14?13:15.5):(m>14?13.5:m>11?16:19.5),w=Math.min(178,Math.max(74,m*fs*.71+28)),h=L.length>1?46:34,y=L.length>1?119:128;
  var txt=L.map(function(t,i){return '<text x="90" y="'+(y+(L.length>1?19+i*17:23))+'" text-anchor="middle" font-family="GRDisplay,GRInter,Arial,sans-serif" font-weight="900" font-size="'+fs+'" fill="#fff">'+esc(t)+'</text>';}).join('');
  var inner='<g transform="translate(30 '+(L.length>1?-1:6)+')">'+(B.hasOwnProperty(s.ch)?B[s.ch]:B.brick)(s.ex)+(s.santa?santa(48,30,.82,-14):'')+(s.q?quests():'')+'</g>';
  var lab='<g transform="rotate(-3 90 146)"><rect x="'+(90-w/2)+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="11" fill="'+(s.col||PAL[hashS(s.text)%PAL.length])+'" stroke="'+K+'" stroke-width="4"/>'+txt+'</g>';
  if(!s.text)lab=''; // картинка без слов: для ребусов
  var halo=(inner+lab).replace(/<text[\s\S]*?<\/text>/g,'').replace(/fill="(?!none)[^"]*"/g,'fill="#fff"').replace(/stroke="[^"]*"/g,'stroke="#fff"').replace(/stroke-width="[^"]*"/g,'stroke-width="17"');
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="'+(s.text?'-7 -6 194 184':'16 -8 148 148')+'" class="stk" role="img" aria-label="'+(s.text?'Стикер: ':'Картинка: ')+esc(s.text?s.text.toLowerCase():s.nm).replace(/"/g,'')+'"><g stroke-linejoin="round">'+halo+'</g>'+inner+lab+'</svg>';
}

/* ---------- гифки: сценка 240×180 с движением (классы анимации в wall.css) ---------- */
var BG={
 sun:function(){var o='<rect width="240" height="180" fill="#ffc93c"/>';for(var i=0;i<12;i++){var a=i*Math.PI/6;o+='<path d="M120 84L'+(120+220*Math.cos(a)).toFixed(0)+' '+(84+220*Math.sin(a)).toFixed(0)+'L'+(120+220*Math.cos(a+.26)).toFixed(0)+' '+(84+220*Math.sin(a+.26)).toFixed(0)+'z" fill="#ffb01f"/>';}return '<rect width="240" height="180" fill="#ffc93c"/><g class="an-ray">'+o+'</g>';},
 mount:function(){return '<rect width="240" height="180" fill="#bfe0f7"/><path d="M0 130L50 60L92 118L140 36L196 122L240 84V180H0z" fill="#7d9cc4"/><path d="M140 36L122 67L138 62L146 70L160 66zM50 60L36 80L50 76L64 80z" fill="#fff"/><rect y="136" width="240" height="44" fill="#f4f9ff"/>';},
 night:function(){var o='<rect width="240" height="180" fill="#1b2350"/><circle cx="200" cy="34" r="17" fill="#fff3c4"/><circle cx="208" cy="29" r="15" fill="#1b2350"/>';for(var i=0;i<16;i++)o+='<circle class="an-tw" style="animation-delay:-'+(i*.37%2).toFixed(2)+'s" cx="'+(i*67%236+3)+'" cy="'+(i*41%110+6)+'" r="1.7" fill="#fff"/>';return o+'<rect y="140" width="240" height="40" fill="#11183a"/>';},
 brick:function(){var o='<rect width="240" height="180" fill="#8f2f20"/>';for(var y=0;y<9;y++)for(var x=-1;x<6;x++)o+='<rect x="'+(x*48+(y%2?24:0)+1.5)+'" y="'+(y*20+1.5)+'" width="45" height="17" rx="2" fill="'+((x+y)%3?'#c14f37':'#cc5b42')+'"/>';return o;},
 office:function(){return '<rect width="240" height="180" fill="#dfe7f1"/><rect x="14" y="14" width="64" height="44" rx="4" fill="#bfe6f5" stroke="#8fa0bd" stroke-width="3"/><rect x="150" y="14" width="76" height="26" rx="4" fill="#12284a"/><text x="188" y="32" text-anchor="middle" font-family="GRMono,monospace" font-weight="700" font-size="14" fill="#ff4d55" class="an-tw">Р-0067</text><rect y="134" width="240" height="46" fill="#c6d1e0"/>';},
 kitchen:function(){var o='<rect width="240" height="180" fill="#fff1d6"/>';for(var i=0;i<12;i++)o+='<path d="M'+i*20+' 0V60" stroke="#f3dcae" stroke-width="2"/>';return o+'<path d="M0 30H240M0 60H240" stroke="#f3dcae" stroke-width="2"/><rect y="132" width="240" height="48" fill="#c98a4b"/><rect y="132" width="240" height="6" fill="#a86f38"/>';},
 disco:function(){return '<rect width="240" height="180" fill="#3b1470"/><path class="an-beam" d="M60 0L10 180H90z" fill="#ff4d9d" opacity=".45"/><path class="an-beam b2" d="M180 0L150 180H230z" fill="#2ad4ff" opacity=".45"/><circle cx="120" cy="14" r="12" fill="#e4e9f3"/><path d="M109 10h22M108 17h24M116 3v23M124 3v23" stroke="#8fa0bd" stroke-width="1.6"/><rect y="142" width="240" height="38" fill="#260a4d"/>';},
 road:function(){return '<rect width="240" height="180" fill="#cfe8ff"/><rect y="98" width="240" height="82" fill="#7ec27a"/><rect y="122" width="240" height="58" fill="#4c566e"/><path class="an-road" d="M-60 150H320" stroke="#ffd23f" stroke-width="5" stroke-dasharray="30 30"/>';},
 gas:function(){return '<rect width="240" height="180" fill="#ffe1c9"/><rect x="168" y="42" width="46" height="96" rx="6" fill="#c9252c" stroke="#1b2436" stroke-width="4"/><rect x="176" y="52" width="30" height="20" rx="3" fill="#12284a"/><text x="191" y="67" text-anchor="middle" font-family="GRMono,monospace" font-weight="700" font-size="13" fill="#ffd23f" class="an-tw">100</text><rect y="136" width="240" height="44" fill="#8c98a9"/>';},
 snowy:function(){return '<rect width="240" height="180" fill="#9cc8ec"/><path d="M0 140Q60 116 120 138T240 130V180H0z" fill="#f4f9ff"/><path d="M26 140L40 96L54 140zM196 134L208 98L220 134z" fill="#3f9e63"/>';},
 pink:function(){return '<rect width="240" height="180" fill="#ffc7dc"/><path d="M0 0H240V180H0z" fill="#ff9dc2" opacity=".35"/>';},
 dump:function(){return '<rect width="240" height="180" fill="#39465e"/><path d="M0 60H240M0 100H240" stroke="#46546f" stroke-width="3"/><rect y="138" width="240" height="42" fill="#2a3448"/>';},
 water:function(){return '<rect width="240" height="180" fill="#bfe6f5"/><path class="an-wave" d="M-60 120q15-12 30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0t30 0V180H-60z" fill="#4aa3df"/>';},
 tribune:function(){return '<rect width="240" height="180" fill="#8f161c"/><path d="M0 0Q30 60 0 130zM240 0Q210 60 240 130zM34 0Q60 40 40 100L0 0zM206 0Q180 40 200 100L240 0z" fill="#b8202a"/><rect y="134" width="240" height="46" fill="#5e0f14"/><path d="M80 116H160L152 180H88z" fill="#8a5a34" stroke="#1b2436" stroke-width="4"/>';}
};
var BK=Object.keys(BG);
function rep(n,f){var o='';for(var i=0;i<n;i++)o+=f(i);return o;}
var dl=function(i,n,d){return ' style="animation-delay:-'+(i*d/n).toFixed(2)+'s"';};
var FX={
 rain:function(){return rep(16,function(i){return '<path class="an-fall"'+dl(i*7%16,16,.9)+' d="M'+(i*15+6)+' -14l-3 12" stroke="#4a8fd0" stroke-width="3" stroke-linecap="round"/>';});},
 snow:function(){return rep(16,function(i){return '<circle class="an-fall slow"'+dl(i*7%16,16,4)+' cx="'+(i*15+6)+'" cy="-8" r="'+(2.5+i%3)+'" fill="#fff"/>';});},
 conf:function(){var c=['#e5303b','#ffd23f','#2aa7e0','#39b36b','#ff7bb0','#ffffff'];return rep(24,function(i){return '<rect class="an-fall slow2"'+dl(i*7%24,24,2.2)+' x="'+(i*10+2)+'" y="-12" width="8" height="5" rx="1" fill="'+c[i%6]+'"/>';});},
 heart:function(){return rep(7,function(i){return '<path class="an-up"'+dl(i,7,2.4)+' transform="translate(0 0)" d="M'+(22+i*33)+' 168c-9-6-12-10-12-15 0-4 3-6 6-6s5 2 6 4c1-2 3-4 6-4s6 2 6 6c0 5-3 9-12 15z" fill="#ff3b6b"/>';});},
 zzz:function(){return rep(3,function(i){return '<text class="an-up"'+dl(i,3,2.4)+' x="'+(152+i*16)+'" y="'+(92-i*10)+'" font-family="GRDisplay,Arial,sans-serif" font-weight="900" font-size="'+(18+i*5)+'" fill="#fff" stroke="#1b2436" stroke-width="3" paint-order="stroke">Z</text>';});},
 quest:function(){return rep(5,function(i){return '<text class="an-up"'+dl(i,5,2)+' x="'+(18+i*48)+'" y="'+(120-(i%2)*24)+'" font-family="GRDisplay,Arial,sans-serif" font-weight="900" font-size="34" fill="#fff" stroke="#c9252c" stroke-width="6" paint-order="stroke">?</text>';});},
 money:function(){return rep(10,function(i){return '<g class="an-fall slow2"'+dl(i*3%10,10,2.2)+'><rect x="'+(i*24+2)+'" y="-16" width="22" height="13" rx="2" fill="#7fd08a" stroke="#2b6b3a" stroke-width="2"/><circle cx="'+(i*24+13)+'" cy="-9.5" r="3" fill="#2b6b3a"/></g>';});},
 fire:function(){return rep(9,function(i){return '<path class="an-fire"'+dl(i*2%9,9,.7)+' d="M'+(i*28-2)+' 184q-4-34 10-54q2 16 8 20q6-10 4-20q14 22 8 54z" fill="'+(i%2?'#ff8a1f':'#ffc93c')+'"/>';});},
 bang:function(){return rep(12,function(i){var a=i*Math.PI/6;return '<path class="an-tw"'+dl(i%3,3,.6)+' d="M'+(120+74*Math.cos(a)).toFixed(0)+' '+(80+60*Math.sin(a)).toFixed(0)+'L'+(120+102*Math.cos(a)).toFixed(0)+' '+(80+84*Math.sin(a)).toFixed(0)+'" stroke="#fff" stroke-width="6" stroke-linecap="round"/>';});},
 paper:function(){return rep(8,function(i){return '<g class="an-fall slow2"'+dl(i*3%8,8,2.2)+'><rect x="'+(i*30+4)+'" y="-26" width="20" height="24" rx="2" fill="#fff" stroke="#8c98a9" stroke-width="2"/><path d="M'+(i*30+8)+' -19h12M'+(i*30+8)+' -13h12" stroke="#c9252c" stroke-width="2"/></g>';});},
 load:function(){return '<g transform="translate(120 28)"><circle r="15" fill="none" stroke="#ffffff66" stroke-width="6"/><path class="an-spin0" d="M0 -15A15 15 0 0 1 15 0" fill="none" stroke="#c9252c" stroke-width="6" stroke-linecap="round"/></g>';},
 stampx:function(){return '<g transform="translate(120 74) rotate(-14)"><g class="an-stamp"><rect x="-98" y="-23" width="196" height="46" rx="6" fill="#ffffffd9" stroke="#c9252c" stroke-width="6"/><text y="10" text-anchor="middle" font-family="GRDisplay,Arial,sans-serif" font-weight="900" font-size="27" fill="#c9252c">ЗАПРЕЩЕНО</text></g></g>';},
 oks:function(){return '<g transform="translate(120 74) rotate(-14)"><g class="an-stamp"><rect x="-76" y="-23" width="152" height="46" rx="6" fill="#ffffffd9" stroke="#2f8f63" stroke-width="6"/><text y="10" text-anchor="middle" font-family="GRDisplay,Arial,sans-serif" font-weight="900" font-size="27" fill="#2f8f63">ПРИНЯТО</text></g></g>';}
};
/* g: {ch:'a' или 'a+b', ex, an, bg, fx, text} */
function gif(id){
  var g=typeof id==='string'?root.GRWall.GF[id]:id;if(!g)return '';
  var cs=g.ch.split('+'),es=(g.ex||'ok').split('+'),n=cs.length,sz=n===1?.94:n===2?.74:.56,gap=n===1?0:n===2?92:62;
  var chars=cs.map(function(c,i){var x=120-60*sz+(i-(n-1)/2)*gap,y=(n===1?18:n===2?34:52);return '<g transform="translate('+x.toFixed(1)+' '+y+') scale('+sz+')"><g class="an-'+g.an+(n>1?' d'+i:'')+'">'+B[CH[c]?c:'brick'](es[i]||es[0])+'</g></g>';}).join('');
  var L=split(g.text,17),m=Math.max.apply(null,L.map(function(x){return x.length;})),fs=Math.min(24,226/(m*.745));
  var cap=L.map(function(t,i){return '<text x="120" y="'+(172-(L.length-1-i)*fs*1.02).toFixed(1)+'" text-anchor="middle" font-family="GRDisplay,Impact,Arial,sans-serif" font-weight="900" font-size="'+fs.toFixed(1)+'" fill="#fff" stroke="#0b1220" stroke-width="6" stroke-linejoin="round" paint-order="stroke">'+esc(t)+'</text>';}).join('');
  var back=g.fx==='load'||g.fx==='stampx'||g.fx==='oks'||g.fx==='rain'||g.fx==='snow'||g.fx==='zzz'||g.fx==='fire'||(FX[g.fx]||0).top;
  var fx=g.fx&&FX[g.fx]?FX[g.fx]():'';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180" class="gif" role="img" aria-label="Гифка: '+esc(g.text.toLowerCase()).replace(/"/g,'')+'">'+(BG[g.bg]||BG.sun)()+(back?'':fx)+chars+(back?fx:'')+cap+'</svg>';
}
/* вещи для конструктора: шапки, очки, таблички. Рисуются в том же квадрате 120×120, что и персонажи */
var TXT=function(x,y,s,t,f,r){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-family="GRDisplay,Arial,sans-serif" font-weight="900" font-size="'+s+'" fill="'+(f||'#fff')+'"'+(r?' transform="rotate('+r+')"':'')+'>'+t+'</text>';};
var PR={
 ushanka:function(){return pa('M18 66Q16 20 60 18Q104 20 102 66z','#7a5230')+pa('M14 58q-8 40 10 48q14-6 12-44zM106 58q8 40-10 48q-14-6-12-44z','#a87a4b')+rc(16,46,88,24,12,'#a87a4b')+pa('M60 49l3 7 7 .6-5.400 4.600 1.700 7L60 64l-6.300 4.200 1.700-7L50 56.600l7-.6z','#e5303b');},
 crown:function(){return pa('M18 92L12 40L38 62L60 28L82 62L108 40L102 92z','#ffd23f')+rc(18,84,84,14,5,'#ffb52e')+el(60,72,6,6,'#e5303b')+el(36,76,4.5,4.5,'#2aa7e0')+el(84,76,4.5,4.5,'#2aa7e0')+el(12,38,5,5,'#fff')+el(60,26,5,5,'#fff')+el(108,38,5,5,'#fff');},
 santa:function(){return santa(58,82,1.5,0);},
 party:function(){return pa('M26 100L60 14L94 100Q60 114 26 100z','#7a3fe0')+pa('M36 74q26 12 48 0M46 50q14 7 28 0','none')+el(60,14,9,9,'#ffd23f')+el(50,88,4,4,'#ffd23f',0)+el(70,64,4,4,'#ff7bb0',0)+el(66,92,4,4,'#6cc5ff',0);},
 helmet:function(){return pa('M14 78Q14 26 60 26T106 78z','#ff8a1f')+rc(8,74,104,13,6.5,'#ff8a1f')+rc(50,20,20,48,8,'#ffb466');},
 specs:function(){return pa('M4 46H116l-6 26q-6 14-24 14t-22-16h-8q-4 16-22 16T10 72z','#111827')+ln('M22 54l12 18M76 54l12 18',6,'#8fb4ff');},
 stache:function(){return pa('M60 58q-12-14-26-4T6 48q2 28 28 26q18-2 26-10q8 8 26 10q26 2 28-26q-14 16-28 6T60 58z','#4a2f1b');},
 bow:function(){return pa('M56 60L18 36Q8 60 18 84zM64 60l38-24q10 24 0 48z','#e5303b')+rc(48,48,24,24,8,'#b01f26');},
 tie:function(){return pa('M46 14h28l-6 18h-16z','#b01f26')+pa('M52 32h16l12 52-20 24-20-24z','#e5303b')+ln('M48 60l26 18M46 80l16 12',4,'#ffd23f');},
 megaphone:function(){return pa('M14 50L78 20V100L14 74z','#fff')+rc(6,48,18,28,7,'#e5303b')+pa('M28 78l8 26h14l-6-20z','#8c98a9')+ln('M92 44l16-8M94 60h18M92 78l16 8',6,'#ffb52e');},
 talon:function(){return pa('M12 30H108V52a9 9 0 0 0 0 18V92H12V70a9 9 0 0 0 0-18z','#fffdf3')+rc(12,30,96,16,0,'#e5303b',0)+TXT(60,43,12,'ТАЛОН')+TXT(60,71,18,'Р-0067','#1b2436')+ln('M26 82v6M32 82v6M38 82v6M46 82v6M52 82v6M60 82v6M66 82v6M74 82v6M80 82v6M88 82v6M94 82v6',2.4)+pa('M12 30H108V52a9 9 0 0 0 0 18V92H12V70a9 9 0 0 0 0-18z');},
 okno:function(){return rc(10,34,100,42,8,'#12284a')+TXT(60,63,22,'ОКНО 2','#ff5a5f')+ln('M30 34V16M90 34V16',5);},
 obed:function(){return rc(8,36,104,54,8,'#fff')+TXT(60,60,17,'ПЕРЕРЫВ','#e5303b')+TXT(60,80,17,'15 МИНУТ','#1b2436')+ln('M60 12L24 36M60 12L96 36',4)+el(60,12,4,4,'#ffd23f');},
 vip:function(){return rc(16,38,88,40,10,'#ffd23f')+TXT(60,68,28,'VIP','#1b2436');},
 bubble:function(){return pa('M60 14C28 14 8 32 8 54c0 14 8 26 22 33l-6 21 28-15c40 3 60-16 60-39 0-22-20-40-52-40z','#fff')+el(38,54,5,5,K,0)+el(60,54,5,5,K,0)+el(82,54,5,5,K,0);},
 quest:function(){return ln('M36 42q0-24 25-24t25 22q0 14-16 21q-9 5-9 17',26)+el(61,100,13,13,K,0)+ln('M36 42q0-24 25-24t25 22q0 14-16 21q-9 5-9 17',16,'#ffd23f')+el(61,100,8,8,'#ffd23f',0);},
 excl:function(){return ln('M60 20V72',28)+el(60,100,14,14,K,0)+ln('M60 20V72',18,'#e5303b')+el(60,100,9,9,'#e5303b',0);},
 hearts:function(){return pa('M60 104C22 76 10 60 10 40 10 24 22 14 35 14c11 0 20 6 25 17 5-11 14-17 25-17 13 0 25 10 25 26 0 20-12 36-50 64z','#ff3b6b')+ln('M28 34q4-8 12-8',6,'#fff');},
 star:function(){return pa('M60 8l15 34 37 4-28 25 8 37-32-19-32 19 8-37L8 46l37-4z','#ffd23f');},
 balloon:function(){return pa('M60 8C36 8 24 26 24 44c0 22 20 40 36 42 16-2 36-20 36-42C96 26 84 8 60 8z','#e5303b')+pa('M54 86h12l4 8H50z','#b01f26')+ln('M60 94q-10 8 0 14t0 10',3.500)+ln('M40 32q4-10 12-12',5,'#fff');},
 bouquet:function(){return pa('M38 62L60 114L82 62z','#a9e0b5')+el(40,44,16,16,'#ff7bb0')+el(80,44,16,16,'#ffd23f')+el(60,30,17,17,'#e5303b')+el(60,58,15,15,'#ff9dc2')+el(40,44,5,5,'#fff',0)+el(80,44,5,5,'#fff',0)+el(60,30,5,5,'#fff',0)+el(60,58,5,5,'#fff',0);},
 confetti:function(){var c=['#e5303b','#ffd23f','#2aa7e0','#39b36b','#ff7bb0','#7a3fe0'],o='';for(var i=0;i<16;i++)o+='<rect x="'+(8+(i*37)%100)+'" y="'+(8+(i*53)%98)+'" width="12" height="7" rx="2" fill="'+c[i%6]+'" transform="rotate('+(i*47)+' '+(14+(i*37)%100)+' '+(11+(i*53)%98)+')"/>';return o;},
 bigstamp:function(){return '<g transform="rotate(-14 60 60)"><rect x="4" y="36" width="112" height="48" rx="7" fill="#ffffffd9" stroke="#c9252c" stroke-width="6"/>'+TXT(60,68,21,'К СТЕНЕ','#c9252c')+'</g>';},
 pardon:function(){return '<g transform="rotate(10 60 60)"><rect x="0" y="38" width="120" height="44" rx="7" fill="#ffffffd9" stroke="#2f8f63" stroke-width="6"/>'+TXT(60,66,15,'ПОМИЛОВАН','#2f8f63')+'</g>';},
 wallet:function(){return rc(14,34,92,62,10,'#8a5a34')+rc(70,54,40,22,9,'#a87a4b')+el(82,65,4,4,'#ffd23f')+pa('M26 34l8-18h48l8 18z','#7fd08a');},
 broom:function(){return ln('M88 10L48 74',9)+ln('M88 10L48 74',4,'#d9a066')+pa('M34 66l28 16q-4 26-20 30L12 96q16-10 22-30z','#ffc93c')+ln('M30 88l-6 12M42 94l-6 12',3);}
};
var PROPS=[['ushanka','Ушанка'],['crown','Корона'],['santa','Колпак'],['party','Праздник'],['helmet','Каска'],['specs','Очки'],['stache','Усы'],['bow','Бабочка'],['tie','Галстук'],['megaphone','Рупор'],['talon','Талон'],['okno','Окно 2'],['obed','Перерыв'],['vip','Вип'],['bubble','Облачко'],['quest','Вопрос'],['excl','Восклик'],['hearts','Сердце'],['star','Звезда'],['balloon','Шарик'],['bouquet','Букет'],['confetti','Конфетти'],['bigstamp','К стене'],['pardon','Помилован'],['wallet','Деньги'],['broom','Метла']];
function thing(id,e){return PR[id]&&PROPS.some(function(p){return p[0]===id;})?PR[id]():B[CH[id]?id:'brick'](e||'ok');}
function prop(id){return wrapSvg('-4 -4 128 128',thing(id));}

/* фраза на карточке. k: 0 мем с обводкой, 1 плашка, 2 облачко, 3 штамп, 4 бегущая строка новостей */
/* сколько места занимает фраза на листе 240×180: те же правила, что в phrase */
function phraseSize(o){var k=o.k|0,L=split(String(o.t||'').toUpperCase(),k===4?26:17),m=Math.max.apply(null,L.map(function(x){return x.length;})),fs=Math.min(k?20:24,(k?200:226)/(m*.745)),z=Number(o.s)||1;return {w:(m*fs*.72+22)*z,h:(L.length*fs*1.04+14)*z};}
function phrase(o,i){
  var n=function(v,d){v=Number(v);return isFinite(v)?v:d;},k=o.k|0,L=split(String(o.t||'').toUpperCase(),k===4?26:17),m=Math.max.apply(null,L.map(function(x){return x.length;}));
  var fs=Math.min(k?20:24,(k?200:226)/(m*.745)),c=INK[o.p|0]||INK[0],lh=fs*1.04,w=m*fs*.72+22,h=L.length*lh+14,dark=/^#(fff|ffd|7fe|6fd|ff9|c9a|d8e)/.test(c),out='';
  var T=function(f,st,sw){return L.map(function(t,j){return '<text x="0" y="'+((j-(L.length-1)/2)*lh+fs*.36).toFixed(1)+'" text-anchor="middle" font-family="GRDisplay,Impact,Arial,sans-serif" font-weight="900" font-size="'+fs.toFixed(1)+'" fill="'+f+'"'+(st?' stroke="'+st+'" stroke-width="'+sw.toFixed(1)+'" stroke-linejoin="round" paint-order="stroke"':'')+'>'+esc(t)+'</text>';}).join('');};
  if(k===1)out='<rect x="'+(-w/2).toFixed(1)+'" y="'+(-h/2).toFixed(1)+'" width="'+w.toFixed(1)+'" height="'+h.toFixed(1)+'" rx="10" fill="'+c+'" stroke="'+K+'" stroke-width="4"/>'+T(dark?K:'#fff');
  else if(k===2)out='<path d="M'+(-w/2+12)+' '+(-h/2-3)+'H'+(w/2-12)+'q12 0 12 12V'+(h/2-9)+'q0 12-12 12H-6l-16 15 2-15H'+(-w/2+12)+'q-12 0-12-12V'+(-h/2+9)+'q0-12 12-12z" fill="#fff" stroke="'+K+'" stroke-width="4" stroke-linejoin="round"/>'+T(c==='#ffffff'?K:c==='#ffd23f'?'#a8720a':c);
  else if(k===3){var s=c==='#ffffff'?'#c9252c':c;out='<g opacity=".94"><rect x="'+(-w/2-2).toFixed(1)+'" y="'+(-h/2-2).toFixed(1)+'" width="'+(w+4).toFixed(1)+'" height="'+(h+4).toFixed(1)+'" rx="6" fill="#ffffffd9" stroke="'+s+'" stroke-width="5"/>'+T(s==='#ffd23f'?'#a8720a':s)+'</g>';}
  else if(k===4)out='<rect x="-400" y="'+(-h/2).toFixed(1)+'" width="800" height="'+h.toFixed(1)+'" fill="'+(c==='#ffffff'?'#c9252c':c)+'"/>'+T(c==='#ffffff'||!dark?'#fff':K);
  else out=T(c,c==='#0b1220'?'#ffffff':'#0b1220',fs*.24);
  return '<g data-i="t'+i+'" transform="translate('+n(o.x,120)+' '+n(o.y,150)+') rotate('+n(o.r,0)+') scale('+n(o.s,1)+')">'+out+'</g>';
}
/* карточка из конструктора: рецепт из functions/wall-card.js -> картинка. Наружу попадает только то, что есть в наших списках */
function recipe(r){
  if(!r)return '';if(r.k==='s')return sticker({ch:r.c,ex:r.e,text:String(r.t||'').toUpperCase(),col:PAL[r.p|0]});
  var n=function(v,d){v=Number(v);return isFinite(v)?v:d;};
  var an=r.a?'an-'+String(r.a).replace(/\W/g,''):'',grp=[],ch; // вещь двигается вместе с персонажем, на которого надета
  (r.c||[]).forEach(function(o,i){var s=n(o.s,.8),x=n(o.x,120),y=n(o.y,90),g='<g data-i="c'+i+'" transform="translate('+x+' '+y+') rotate('+n(o.r,0)+') scale('+(o.m?-s:s)+' '+s+') translate(-60 -60)">'+thing(o.c,o.e)+'</g>',near=null,best=72;
    if(!CH[o.c])grp.forEach(function(q){var d=Math.abs(q.x-x)+Math.abs(q.y-y)*.6;if(q.ch&&d<best){best=d;near=q;}});if(near)near.g+=g;else grp.push({x:x,y:y,ch:!!CH[o.c],g:g});});
  ch=grp.map(function(g,i){return '<g class="'+an+(an&&grp.length>1?' d'+i%3:'')+'">'+g.g+'</g>';}).join('');
  var tx=(r.t||[]).map(phrase).join('');
  var top=/^(load|stampx|oks|rain|snow|zzz|fire)$/.test(r.f),fx=r.f&&FX[r.f]?FX[r.f]():'';
  return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 180" class="gif" role="img" aria-label="Карточка: '+esc((r.t||[]).map(function(o){return o.t;}).join(' ').toLowerCase()).replace(/"/g,'')+'">'+(BG[r.b]||BG.sun)()+(top?'':fx)+ch+(top?fx:'')+tx+'</svg>';
}
var INK=['#ffffff','#ffd23f','#ff5a5f','#7fe08a','#6fd0ff','#ff9dc2','#ff9a3c','#c9a6ff','#d8e2f0','#0b1220'];
root.GRWall={kit:{B:B,K:K,el:el,rc:rc,pa:pa,ln:ln,face:face,blush:blush,BG:BG,FX:FX},recipe:recipe,phraseSize:phraseSize,PROPS:PROPS,prop:prop,PAL:PAL,INK:INK,CHARS:ORDER.map(function(r){return CH[r[0]];}),CH:CH,ST:{},GF:{},BG:BK,FX:Object.keys(FX),avatar:avatar,body:body,sticker:sticker,gif:gif};
})(typeof window!=='undefined'?window:globalThis);
