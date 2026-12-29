/* Госрасстрел — памятники для задания «Надпись на памятнике» (29.12, по слову автора: разные цвета и виды, без серого).
   Всё рисуется кодом на canvas. GR_TOMB.scene(g,x,y,w,h,вид,надпись,имя) рисует памятник с фоном в прямоугольник.
   Вид: {c:цвет,f:форма,t:сверху,b:снизу,s:фон}, хранится в браузере номерами, поэтому новое только в конец списков. */
(function(root){
'use strict';
let g=null;
const OUT='#1b1530',PI=Math.PI;
const tr=s=>root.GRT?root.GRT(s):s;
const FD=s=>'900 '+s+'px GRDisplay, "Inter Display", Inter, "Segoe UI", Arial, sans-serif';
const FT=(w,s)=>w+' '+s+'px GRInter, Inter, "Segoe UI", Arial, sans-serif';
const R=(x,y,w,h,c,r)=>{g.beginPath();if(r)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fillStyle=c;g.fill();};
const C=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,PI*2);g.fillStyle=c;g.fill();};
const E=(x,y,a,b,c,rot)=>{g.beginPath();g.ellipse(x,y,a,b,rot||0,0,PI*2);g.fillStyle=c;g.fill();};
const P=(pts,c)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();if(c){g.fillStyle=c;g.fill();}};
const L=(pts,c,w)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.lineJoin='round';g.stroke();};
const S=(w,c)=>{g.strokeStyle=c||OUT;g.lineWidth=w;g.lineJoin='round';g.lineCap='round';g.stroke();};
const Q=(d,c,w)=>{g.beginPath();g.moveTo(d[0],d[1]);for(let i=2;i<d.length;i+=4)g.quadraticCurveTo(d[i],d[i+1],d[i+2],d[i+3]);if(c){g.fillStyle=c;g.fill();}if(w)S(w);};
const lin=(x0,y0,x1,y1,st)=>{const k=g.createLinearGradient(x0,y0,x1,y1);st.forEach((c,i)=>k.addColorStop(i/(st.length-1),c));return k;};
const rad=(x,y,r,st)=>{const k=g.createRadialGradient(x,y,0,x,y,r);st.forEach((c,i)=>k.addColorStop(i/(st.length-1),c));return k;};
function rnd(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
const star=(x,y,r,r2,n,c,a0)=>{const p=[];for(let i=0;i<n*2;i++){const a=(a0==null?-PI/2:a0)+i*PI/n,q=i%2?r2:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q]);}P(p,c);};

/* ---------- цвета: g — заливка, i — буквы, d — бок, p — узор, l — подложка под буквы ---------- */
const flower=(x,y,r,c,c2)=>{for(let i=0;i<5;i++){const a=i*PI*2/5;C(x+Math.cos(a)*r*.62,y+Math.sin(a)*r*.62,r*.46,c);}C(x,y,r*.34,c2);};
const COLORS=[
 {n:'Красный',e:'Red',g:['#ff7a6b','#e8262e','#b30f2a'],d:'#7c0a22',i:'#ffffff'},
 {n:'Фиолетовый',e:'Purple',g:['#c79bff','#8b3df0','#5a17b8'],d:'#3a0c80',i:'#ffffff'},
 {n:'Зелёный',e:'Green',g:['#8ff0a0','#1fb35a','#0a7d44'],d:'#064f2d',i:'#ffffff'},
 {n:'Жёлтый',e:'Yellow',g:['#fff29a','#ffd21f','#f5a800'],d:'#b06f00',i:'#3a2300'},
 {n:'Розовый',e:'Pink',g:['#ffd0ea','#ff6fb8','#e0308d'],d:'#97195c',i:'#ffffff'},
 {n:'Бирюзовый',e:'Turquoise',g:['#b6fff2','#22d3c5','#0a95a0'],d:'#075a66',i:'#04303a'},
 {n:'Оранжевый',e:'Orange',g:['#ffd29a','#ff8a1f','#e85a05'],d:'#9a3400',i:'#ffffff'},
 {n:'Синий',e:'Blue',g:['#9cc8ff','#2f7bf6','#1546c0'],d:'#0c2c80',i:'#ffffff'},
 {n:'Золотой',e:'Gold',g:['#fff6c9','#f3c64a','#fff0a8','#c98a12'],d:'#7d5200',i:'#4a2c00',x:1},
 {n:'Голограмма',e:'Hologram',g:['#8ff7ff','#b79bff','#ff9be0','#ffe58a','#9bffc4','#8fd0ff'],d:'#5b4a9e',i:'#2a1458',x:1},
 {n:'Чёрный с золотом',e:'Black and gold',g:['#4a4458','#1e1a2a','#0d0b14'],d:'#000000',i:'#ffd86b',r:'#ffd86b'},
 {n:'Арбуз',e:'Watermelon',g:['#ff8a8a','#ff4d5e','#e8304a'],d:'#0b5d2b',i:'#ffffff',r:'#2fbf5f',p(b){const q=rnd(5);for(let i=0;i<34;i++){const x=b.x+q()*b.w,y=b.y+q()*b.h;E(x,y,.8,1.5,'#3a0d12',q()*3);}}},
 {n:'Хохлома',e:'Khokhloma',g:['#2a0f0a','#170705'],d:'#000000',i:'#ffd86b',r:'#e8262e',l:'rgba(20,6,4,.86)',p(b){const q=rnd(9);for(let i=0;i<30;i++){const x=b.x+q()*b.w,y=b.y+q()*b.h,s=2+q()*2.4;L([[x,y],[x+s*2.4,y+s*(q()-.5)*3]],'#e9b334',.7);E(x+s*1.6,y-s*.7,s*.9,s*.42,'#e9b334',q()*2);if(i%2)for(let k=0;k<3;k++)C(x+(k-1)*s*.8,y+(k%2)*s*.8,s*.46,'#e8262e');else flower(x,y,s*1.3,'#e8262e','#ffd86b');}}},
 {n:'Гжель',e:'Gzhel',g:['#ffffff','#eef4ff','#d5e3fb'],d:'#6f8fc9',i:'#123c9c',r:'#2257c9',l:'rgba(255,255,255,.88)',p(b){const q=rnd(17);for(let i=0;i<20;i++){const x=b.x+q()*b.w,y=b.y+q()*b.h,s=2.4+q()*2.6;L([[x,y],[x+s*2.2,y-s]],'#5b8be8',.7);E(x+s*1.7,y-s*.3,s,s*.4,'#5b8be8',-.5);flower(x,y,s*1.35,'#2257c9','#cfe0ff');}}},
 {n:'Леопард',e:'Leopard',g:['#ffd98a','#f2ab3c','#d98416'],d:'#7a4300',i:'#2a1400',l:'rgba(255,236,190,.92)',p(b){const q=rnd(23);for(let i=0;i<46;i++){const x=b.x+q()*b.w,y=b.y+q()*b.h,s=1.8+q()*1.5;C(x,y,s*.66,'#b3661a');g.beginPath();g.arc(x,y,s,q()*6,q()*6+4.2);S(1.3,'#2a1400');}}},
 {n:'Малахит',e:'Malachite',g:['#2fd08a','#0c8f5c','#04603c'],d:'#023823',i:'#ffffff',l:'rgba(2,58,36,.72)',p(b){const q=rnd(31);for(let i=0;i<7;i++){const x=b.x+q()*b.w,y=b.y+q()*b.h;for(let k=1;k<9;k++){g.beginPath();g.ellipse(x,y,k*2.6,k*1.9,i,0,PI*2);S(k%2?.9:.5,k%2?'rgba(3,70,44,.75)':'rgba(170,255,214,.55)');}}}},
 {n:'Бабушкин ковёр',e:'Granny’s carpet',g:['#a3172b','#7d0f22'],d:'#3d0610',i:'#ffe9b8',r:'#ffcf5a',l:'rgba(78,8,20,.9)',p(b){const X=b.x+b.w/2,Y=b.y+b.h/2;for(let r=0;r<9;r++)for(let k=-5;k<6;k++){const x=X+k*10+(r%2)*5,y=b.y+4+r*10;P([[x,y-5],[x+5,y],[x,y+5],[x-5,y]],r%2?'#14305e':'#c9922a');P([[x,y-3],[x+3,y],[x,y+3],[x-3,y]],'#e8d3a0');C(x,y,1.1,'#a3172b');}}},
 {n:'Кислотный',e:'Acid',g:['#f6ff6b','#a8ff1f','#33e06b'],d:'#1c7a2f',i:'#1b0a3a',r:'#ff2fb0'}
];

/* ---------- формы: b — габарит, t — место под буквы, y — верх для украшения ---------- */
const FORMS=[
 {n:'Классика',e:'Classic',b:[-32,-80,64,80],t:[-26,-73,52,66],p(){g.moveTo(-32,0);g.lineTo(-32,-48);g.arc(0,-48,32,PI,0);g.lineTo(32,0);g.closePath();}},
 {n:'Сердце',e:'Heart',b:[-42,-80,84,80],t:[-28,-61,56,41],y:-65,p(){g.moveTo(0,0);g.bezierCurveTo(-14,-14,-42,-30,-42,-57);g.bezierCurveTo(-42,-84,-8,-86,0,-64);g.bezierCurveTo(8,-86,42,-84,42,-57);g.bezierCurveTo(42,-30,14,-14,0,0);g.closePath();}},
 {n:'Телефон',e:'Phone',b:[-31,-86,62,86],t:[-25,-75,50,62],l:'#0d1b33',i:'#ffffff',p(){g.roundRect(-31,-86,62,86,10);},o(){R(-8,-83,16,3.4,OUT,1.7);R(-9,-5,18,1.8,'rgba(255,255,255,.75)',.9);}},
 {n:'Талон',e:'Ticket',b:[-32,-84,64,84],t:[-26,-76,52,56],p(){g.moveTo(-32,0);for(let i=0;i<8;i++){g.lineTo(-28+i*8,-4);g.lineTo(-24+i*8,0);}g.lineTo(32,-14);g.arc(32,-18,4,PI/2,PI*1.5,false);g.lineTo(32,-84);for(let i=0;i<8;i++){g.lineTo(28-i*8,-80);g.lineTo(24-i*8,-84);}g.lineTo(-32,-22);g.arc(-32,-18,4,-PI/2,PI/2,false);g.closePath();},o(c){g.setLineDash([2,2]);L([[-26,-18],[26,-18]],c.i,.7);g.setLineDash([]);const q=rnd(3);for(let x=-20;x<20;){const w=.6+q()*1.5;R(x,-14,w,7,c.i);x+=w+.7+q();}}},
 {n:'Котик',e:'Kitty',b:[-34,-84,68,84],t:[-27,-50,54,46],y:-71,p(){g.moveTo(-32,0);g.lineTo(-32,-60);g.lineTo(-33,-84);g.lineTo(-15,-71);g.quadraticCurveTo(0,-75,15,-71);g.lineTo(33,-84);g.lineTo(32,-60);g.lineTo(32,0);g.closePath();},o(c){P([[-29,-77],[-28,-66],[-20,-71]],'rgba(255,255,255,.5)');P([[29,-77],[28,-66],[20,-71]],'rgba(255,255,255,.5)');C(-12,-61,2.7,OUT);C(12,-61,2.7,OUT);C(-11,-62,.9,'#fff');C(13,-62,.9,'#fff');P([[-2,-58.5],[2,-58.5],[0,-56]],'#ff8fb5');Q([0,-56,-2,-52.6,-5,-54.6]);S(1);Q([0,-56,2,-52.6,5,-54.6]);S(1);[[-1,-60],[1,-60]].forEach(([k])=>{L([[k*20,-58],[k*37,-61]],OUT,.8);L([[k*20,-55.5],[k*37,-55]],OUT,.8);});}},
 {n:'Телевизор',e:'TV set',b:[-42,-68,84,68],t:[-34,-60,55,50],l:'#10233f',i:'#ffffff',y:-68,p(){g.roundRect(-42,-68,84,68,8);},w(){L([[-4,-66],[-20,-86]],OUT,1.8);L([[4,-66],[20,-88]],OUT,1.8);C(-20,-86,2,'#ffd23f');C(20,-88,2,'#ffd23f');},o(c){C(32,-52,4.4,OUT);L([[32,-52],[34.4,-54.6]],'#fff',1);C(32,-40,4.4,OUT);L([[32,-40],[29,-40]],'#fff',1);for(let i=0;i<5;i++)R(27,-29+i*4,10,1.7,OUT,.8);}},
 {n:'Обелиск',e:'Obelisk',b:[-33,-92,66,92],t:[-24,-68,48,62],p(){g.moveTo(-33,0);g.lineTo(-27,-72);g.lineTo(0,-92);g.lineTo(27,-72);g.lineTo(33,0);g.closePath();},o(){L([[-27,-72],[27,-72]],'rgba(255,255,255,.45)',1);}},
 {n:'Панелька',e:'Block of flats',b:[-36,-86,72,86],t:[-26,-62,52,46],l:'rgba(255,255,255,.95)',i:'#1b2c4d',p(){g.rect(-36,-86,72,86);},o(){const q=rnd(12);for(let r=0;r<2;r++)for(let k=0;k<6;k++){const x=-32+k*11,y=-82+r*9;R(x,y,8.6,6.4,OUT,.6);R(x+.7,y+.7,7.2,5,q()>.35?'#ffe27a':'#35507e',.3);}for(let r=0;r<5;r++)[-34,28.6].forEach(x=>{const y=-62+r*9.4;R(x,y,5.6,6.4,OUT,.6);R(x+.7,y+.7,4.2,5,q()>.4?'#ffe27a':'#35507e',.3);});R(-6,-12,12,12,OUT,.8);R(-5,-11,10,11,'#7a4a24',.4);C(3,-6,.8,'#ffd23f');R(-9,-14.4,18,2.6,'#8c98a9',.6);}},
 {n:'Ёлка',e:'Fir tree',b:[-44,-92,88,92],t:[-25,-47,50,39],y:-90,p(){g.moveTo(0,-92);g.lineTo(19,-68);g.lineTo(12,-68);g.lineTo(31,-46);g.lineTo(25,-46);g.lineTo(44,-6);g.quadraticCurveTo(0,4,-44,-6);g.lineTo(-25,-46);g.lineTo(-31,-46);g.lineTo(-12,-68);g.lineTo(-19,-68);g.closePath();},o(){[[-7,-72,'#ff4d5e'],[8,-66,'#ffd23f'],[-1,-60,'#5ad1ff'],[-22,-48,'#ffd23f'],[21,-49,'#ff4d5e'],[-35,-12,'#5ad1ff'],[35,-12,'#ffd23f'],[-31,-26,'#ff4d5e'],[31,-26,'#5ad1ff']].forEach(([x,y,c])=>{C(x,y,2.9,OUT);C(x,y,2.2,c);C(x-.7,y-.7,.6,'#fff');});}},
 {n:'Книга',e:'Open book',b:[-46,-66,92,66],t:[-37,-57,74,46],l:'#fffaf0',i:'#2a1f4a',p(){g.moveTo(0,-60);g.quadraticCurveTo(-22,-72,-46,-62);g.lineTo(-46,0);g.quadraticCurveTo(-22,-8,0,0);g.quadraticCurveTo(22,-8,46,0);g.lineTo(46,-62);g.quadraticCurveTo(22,-72,0,-60);g.closePath();}}
];

/* ---------- сверху: (0,0) — вершина памятника ---------- */
const TOPS=[
 {n:'Ничего',e:'Nothing',d(){}},
 {n:'Звезда',e:'Star',d(){star(0,-7,10,4.6,5,'#ffd23f');S(1.3);star(-1,-8,4,1.8,5,'#fff3b8');}},
 {n:'Корона',e:'Crown',d(){P([[-13,1],[-16,-13],[-7,-6],[0,-17],[7,-6],[16,-13],[13,1]],'#ffcf33');S(1.3);[[-16,-13,'#ff4d5e'],[0,-17,'#5ad1ff'],[16,-13,'#ff4d5e']].forEach(([x,y,c])=>{C(x,y,2.6,OUT);C(x,y,1.8,c);});R(-12.6,-3,25.2,3.2,'#f09a00');}},
 {n:'Голубь',e:'Pigeon',d(){L([[-2,1],[-2,-4]],'#ff8a3d',1.4);L([[3,1],[3,-4]],'#ff8a3d',1.4);Q([-20,-6,-8,-3,2,-3,12,-3,12,-12,13,-20,6,-20,0,-20,0,-13,-6,-12,-20,-6],'#8fa3c4',1.3);E(-3,-8,7,3.4,'#6f84ab',.2);S(1);E(6.5,-12.5,4.6,2.2,'#7fd8b4');C(7.6,-16.6,1.4,'#fff');C(8,-16.6,.8,OUT);P([[12,-17],[17,-15.4],[12,-14.4]],'#ffb23f');S(1);}},
 {n:'Кот',e:'Cat',d(){Q([16,0,25,-6,18,-14]);S(5.6);Q([16,0,25,-6,18,-14]);S(3.2,'#ff9f45');E(0,-7,14,8.4,'#ff9f45');S(1.3);C(-9,-15,8,'#ff9f45');S(1.3);P([[-16,-18],[-16.4,-27],[-10,-22.6]],'#ff9f45');S(1.3);P([[-2.4,-18],[-2,-27],[-8,-22.6]],'#ff9f45');S(1.3);C(-9,-15,7.3,'#ff9f45');C(-12,-16,1.3,OUT);C(-6,-16,1.3,OUT);P([[-10,-13.6],[-8,-13.6],[-9,-12.4]],'#ff6f91');L([[2,-14.6],[3,-10]],'#d9721c',1.4);L([[6,-14],[7,-9.6]],'#d9721c',1.4);}},
 {n:'Шапка Деда Мороза',e:'Santa hat',d(){Q([-16,0,-14,-20,4,-22,16,-22,20,-10,12,-13,13,-4,16,0],'#e8262e',1.3);R(-19,-3.4,38,7,'#ffffff',3.5);S(1.3);C(20,-9,4.2,'#ffffff');S(1.3);}},
 {n:'Бант',e:'Bow',d(){Q([0,-6,-10,-20,-20,-14,-22,-4,-18,1,-10,2,0,-6],'#ff5fa2',1.3);Q([0,-6,10,-20,20,-14,22,-4,18,1,10,2,0,-6],'#ff5fa2',1.3);E(-12,-7,3.4,2,'#ff9cc7');E(12,-7,3.4,2,'#ff9cc7');C(0,-6,4.4,'#e0308d');S(1.3);}},
 {n:'Нимб',e:'Halo',d(){g.beginPath();g.ellipse(0,-10,17,5,0,0,PI*2);S(5,OUT);g.beginPath();g.ellipse(0,-10,17,5,0,0,PI*2);S(3,'#ffe066');g.save();g.globalAlpha*=.35;g.beginPath();g.ellipse(0,-10,17,5,0,0,PI*2);S(8,'#fff3a8');g.restore();}},
 {n:'Касатка',e:'Orca',d(){Q([-24,-6,-16,-20,2,-18,18,-16,22,-4,12,2,-6,1,-16,1,-24,-6],'#232b45',1.3);P([[18,-6],[28,-16],[27,-6],[30,1]],'#232b45');S(1.3);P([[-2,-17],[4,-28],[7,-16]],'#232b45');S(1.3);Q([-20,-4,-10,3,10,-1,-4,-6,-20,-4],'#ffffff');E(-14,-10.6,3.4,1.9,'#ffffff',-.3);C(-17,-8,1,'#fff');E(-4,-1,5,2.2,'#232b45',.6);S(.8);}},
 {n:'Самовар',e:'Samovar',d(){R(-8,-2,16,3.4,'#c98a12',1);S(1.2);Q([-9,-3,-15,-16,-8,-18,0,-20,8,-18,15,-16,9,-3,0,-1,-9,-3],'#ffcf33',1.3);R(-5,-23,10,4.6,'#f09a00',1.4);S(1.2);C(0,-25,2.2,'#ffcf33');S(1);L([[11,-9],[17,-9],[17,-6]],OUT,3.2);L([[11,-9],[17,-9],[17,-6]],'#f0a500',1.6);E(-4,-12,2,4,'#fff3b8',.2);}},
 {n:'Диско-шар',e:'Disco ball',d(){C(0,-11,11,'#b9c8ff');S(1.3);g.save();g.beginPath();g.arc(0,-11,10.4,0,PI*2);g.clip();const cs=['#ff9be0','#8ff7ff','#ffe58a','#c9b0ff','#ffffff','#7dd3fc'];for(let r=0;r<7;r++)for(let k=0;k<7;k++)R(-11+k*3.2,-22+r*3.2,2.7,2.7,cs[(r*5+k*3)%6]);g.restore();star(6,-18,4,1.1,4,'#ffffff');}}
];

/* ---------- снизу: (0,0) — середина земли перед памятником, w — половина ширины памятника ---------- */
const mand=(x,y,r)=>{C(x,y,r,'#ff8a1f');S(1.1);C(x-r*.3,y-r*.35,r*.24,'#ffd29a');E(x+r*.3,y-r*1.05,r*.5,r*.24,'#2fae55',-.4);};
const gift=(x,y,w,h,c,c2)=>{R(x-w/2,y-h,w,h,c,1.2);S(1.2);R(x-w*.1,y-h,w*.2,h,c2);R(x-w*.56,y-h-2.6,w*1.12,3.4,c,.8);S(1.1);R(x-w*.1,y-h-2.6,w*.2,3.4,c2);Q([x,y-h-2.6,x-6,y-h-10,x-6,y-h-4,x-5,y-h-2,x,y-h-2.6],c2,1);Q([x,y-h-2.6,x+6,y-h-10,x+6,y-h-4,x+5,y-h-2,x,y-h-2.6],c2,1);};
const swan=(x,y,k)=>{g.save();g.translate(x,y);g.scale(k,1);Q([-11,0,-13,-9,-4,-9,8,-9,15,-15,12,-2,9,0,0,1,-11,0],'#ffffff',1.2);Q([-9,-5,-15,-12,-11,-19,-8,-24,-13,-25]);S(5.4);Q([-9,-5,-15,-12,-11,-19,-8,-24,-13,-25]);S(3.2,'#ffffff');P([[-14,-26.6],[-20,-24.4],[-14,-22.8]],'#ff7a2f');S(1);C(-12.6,-25.4,.8,OUT);L([[-2,-6],[9,-9]],'#c5d2e6',1);L([[-1,-3.4],[9,-5.4]],'#c5d2e6',1);g.restore();};
const candle=(x,h,c)=>{R(x-2.4,-h,4.8,h,c,1);S(1.1);L([[x,-h],[x,-h-2]],OUT,.9);g.save();g.globalAlpha*=.35;C(x,-h-5,6,'#ffe27a');g.restore();Q([x,-h-10,x+3.6,-h-4,x,-h-2,x-3.6,-h-4,x,-h-10],'#ffb01f',.8);E(x,-h-4,1,1.8,'#fff3b8');};
const goose=(x,k)=>{g.save();g.translate(x,0);g.scale(k,1);L([[-2,0],[-2,-4]],'#ff8a1f',1.5);L([[3,0],[3,-4]],'#ff8a1f',1.5);Q([-11,-11,-4,-2,6,-3,14,-5,14,-14,6,-15,-11,-11],'#ffffff',1.2);R(8,-25,5.4,14,'#ffffff',2.6);S(1.2);R(8.7,-16,4,6,'#ffffff');C(11,-25,4.2,'#ffffff');S(1.2);P([[14.6,-26.6],[20.6,-24.6],[14.6,-22.8]],'#ff8a1f');S(1);C(11.6,-25.8,.9,OUT);g.restore();};
const FEET=[
 {n:'Ничего',e:'Nothing',d(){}},
 {n:'Оливье и хлопушка',e:'Olivier and popper',d(w){const x=-w+2;Q([x-12,-9,x-9,2,x,2,x+9,2,x+12,-9],'#5ad1ff',1.3);const q=rnd(4);for(let i=0;i<14;i++)C(x-9+q()*18,-10-q()*3.4,2,['#8fd66b','#ffb15c','#fff3c8','#ff8f8f'][i%4]);L([[x-12,-9],[x+12,-9]],OUT,1.2);const y=w-1;g.save();g.translate(y,0);g.rotate(.5);P([[-4,0],[4,0],[2,-15],[-2,-15]].map(p=>[p[0]*(p[1]?1.9:.5),p[1]]),'#ff4d5e');S(1.2);L([[-2.6,-6],[2.6,-6]],'#ffd23f',1.6);L([[-3.4,-11],[3.4,-11]],'#ffd23f',1.6);g.restore();const r=rnd(8);for(let i=0;i<16;i++){g.save();g.translate(y+6+r()*13,-16-r()*17);g.rotate(r()*3);R(-1.2,-.7,2.4,1.4,['#ffd23f','#5ad1ff','#ff8fd0','#8ff0a0'][i%4]);g.restore();}}},
 {n:'Тюльпаны',e:'Tulips',d(w){[-w-1,w+1].forEach((X,j)=>{g.save();g.translate(X,1);g.scale(.8,.8);[-11,-3,4,11].forEach((x,i)=>{i+=j;L([[x*.4,1],[x,-13-(i%2)*4]],'#1c7a3c',1.8);const y=-15-(i%2)*4;P([[x-5.4,y-4],[x-3,y-7],[x-1,y-5.4],[x+1,y-8],[x+3,y-5.6],[x+5.4,y-6],[x+3,y+2],[x-3,y+2]],i%2?'#ff4d5e':'#ff7fb0');S(1);});P([[-7,-3],[7,-3],[5,2],[-5,2]],'#ffffff');S(1.1);g.restore();});}},
 {n:'Мандарины',e:'Tangerines',d(w){mand(-w-1,-5,5);mand(-w+9,-5,5);mand(-w+4,-13,5);mand(w-3,-5,5);mand(w+7,-4.4,4.4);}},
 {n:'Лебеди из шин',e:'Tyre swans',d(w){swan(-w-2,1,1);swan(w+2,1,-1);}},
 {n:'Свечи',e:'Candles',d(w){g.save();g.translate(-w,1);candle(-5,9,'#ff8fd0');candle(2,15,'#ffd23f');candle(9,8,'#8ff0a0');g.restore();g.save();g.translate(w,1);candle(-7,8,'#8fd0ff');candle(0,13,'#ff7a6b');candle(7,10,'#c9a0ff');g.restore();}},
 {n:'Подарки',e:'Gifts',d(w){gift(-w+1,1,17,14,'#8b3df0','#ffd23f');gift(-w+12,2,10,9,'#1fb35a','#ff4d5e');gift(w-1,1,15,16,'#ff4d5e','#ffffff');}},
 {n:'Гуси',e:'Geese',d(w){goose(-w-9,1);goose(w+9,-1);}},
 {n:'Лавочка с чаем',e:'Bench with tea',d(w){[-w-3,-w+15].forEach(x=>{R(x,-7,2.6,8,'#8a5a34');S(1);});R(-w-8,-10,28,4,'#ff9f45',1);S(1.2);R(-w-1,-18,7.4,8,'#ffffff',1.4);S(1.1);g.beginPath();g.arc(-w+7.4,-14,2.4,-1.4,1.4);S(1.1);L([[-w+1,-20],[-w+2.4,-23],[-w+1,-26]],'rgba(255,255,255,.8)',1.1);mand(w-3,-5,5);}},
 {n:'Мухоморы',e:'Toadstools',d(w){[[-w,1,1.15],[-w+11,1.4,.75],[w-1,1,1]].forEach(([x,y,k])=>{g.save();g.translate(x,y);g.scale(k,k);Q([-3.6,0,-2,-8,-2.6,-10,2.6,-10,2.6,-10,2,-8,3.6,0,0,1.6,-3.6,0],'#fff6e0',1.2);Q([-11,-9,-9,-20,0,-20,9,-20,11,-9,0,-6,-11,-9],'#e8262e',1.2);[[-5,-12,1.7],[1,-16,2],[6,-11.4,1.4]].forEach(([a,b,r])=>C(a,b,r,'#fff'));g.restore();});}}
];

/* ---------- фоны: поле шириной 100 и высотой H, земля на H*.88 ---------- */
const ground=(H,c,c2)=>{const y=H*.86;Q([0,y+1,30,y-4,62,y,86,y+2,100,y-2],null);g.lineTo(100,H);g.lineTo(0,H);g.closePath();g.fillStyle=lin(0,y,0,H,[c,c2||c]);g.fill();};
const sky=(H,st)=>R(0,0,100,H,lin(0,0,0,H,st));
const boom=(x,y,r,c,n)=>{for(let i=0;i<n;i++){const a=i*PI*2/n;L([[x+Math.cos(a)*r*.35,y+Math.sin(a)*r*.35],[x+Math.cos(a)*r,y+Math.sin(a)*r]],c,.8);C(x+Math.cos(a)*r*1.1,y+Math.sin(a)*r*1.1,.8,c);}};
const cloud=(x,y,k,c)=>{[[0,0,6],[7,-3,7],[14,0,6],[7,2,6]].forEach(([a,b,r])=>C(x+a*k,y+b*k,r*k,c));};
const SCENES=[
 {n:'Салют',e:'Fireworks',d(H){sky(H,['#1c0f4f','#4a1a86','#a02c8c']);const q=rnd(2);for(let i=0;i<40;i++)C(q()*100,q()*H*.6,.35+q()*.4,'#ffffffaa');boom(15,H*.16,11,'#ffd23f',14);boom(86,H*.13,12,'#5ff2ff',14);boom(9,H*.5,7,'#ff7fd0',12);boom(93,H*.45,8,'#9bff8a',12);ground(H,'#3a1f7a','#22104f');}},
 {n:'Закат',e:'Sunset',d(H){sky(H,['#ff4f8b','#ff8a4d','#ffd66b']);C(50,H*.5,30,'#fff0a0');C(50,H*.5,24,'#ffe066');cloud(4,H*.2,1,'#ffc2b8');cloud(78,H*.28,.9,'#ffd0b0');ground(H,'#8c2f6b','#5a1a4f');}},
 {n:'Снегопад',e:'Snowfall',d(H){sky(H,['#2f8cff','#8fd0ff','#d8f1ff']);[[8,.86],[22,.85],[80,.86],[93,.85]].forEach(([x,k],i)=>{const y=H*k,s=i%2?14:19;P([[x,y-s*1.7],[x+s*.55,y],[x-s*.55,y]],i%2?'#2c8f63':'#1f7a55');P([[x,y-s*1.7],[x+s*.2,y-s*1.05],[x-s*.2,y-s*1.05]],'#ffffff');});ground(H,'#ffffff','#cfe6ff');const q=rnd(6);for(let i=0;i<54;i++)C(q()*100,q()*H*.9,.5+q()*.9,'#ffffff');}},
 {n:'Космос',e:'Space',d(H){sky(H,['#090422','#2a0f63','#6a1fa0']);const q=rnd(11);for(let i=0;i<80;i++)C(q()*100,q()*H*.85,.2+q()*.6,['#ffffff','#ffe9a8','#a8e6ff'][i%3]);C(84,H*.17,9,'#ff9f45');E(84,H*.17,15,3,'rgba(255,224,138,.75)',-.3);C(12,H*.22,6,'#5ff2d0');C(10,H*.2,1.6,'#2fb89c');ground(H,'#b9a6ff','#7a5fd0');[[16,.93],[80,.94],[62,.96]].forEach(([x,k])=>E(x,H*k,5,1.6,'#8f78e0'));}},
 {n:'Пляж',e:'Beach',d(H){sky(H,['#17c3ff','#8ff0ff','#e6fff6']);C(83,H*.15,8,'#ffe14d');cloud(8,H*.14,1,'#ffffff');R(0,H*.66,100,H*.2,lin(0,H*.66,0,H*.86,['#12a5d8','#5fe3e0']));const y=H*.87;Q([12,y,8,y-26,15,y-44]);S(3.6,'#a4672f');[[-14,2],[-10,-8],[2,-12],[13,-6],[14,5]].forEach(([a,b])=>{Q([15,y-44,15+a*.6,y-46+b,15+a,y-42+b+4]);S(3.6,'#18a558');});ground(H,'#ffe2a0','#f5c56b');}},
 {n:'Поп-арт',e:'Pop art',d(H){R(0,0,100,H,'#ff3f8e');for(let i=0;i<14;i++){const a=i*PI*2/14,z=PI/14;P([[50,H*.5],[50+Math.cos(a)*160,H*.5+Math.sin(a)*160],[50+Math.cos(a+z)*160,H*.5+Math.sin(a+z)*160]],i%2?'#ffd21f':'#ffe95c');}for(let r=0;r<6;r++)for(let k=0;k<6;k++){C(3+k*4,4+r*4,1.35-r*.18,'#17c3ff');C(97-k*4,H*.8-r*4,1.35-r*.18,'#17c3ff');}ground(H,'#17c3ff','#0a86d8');}},
 {n:'Район',e:'The neighbourhood',d(H){sky(H,['#23105c','#6b2fb0','#ff7a9c']);C(82,H*.14,6,'#fff3c4');const q=rnd(14);[[0,20,.5],[21,16,.36],[66,17,.4],[84,16,.52]].forEach(([x,w,k],i)=>{const y=H*(.88-k);R(x,y,w,H*k,['#3b2a86','#4c37a0','#43309a','#362680'][i]);for(let r=0;r<Math.floor(H*k/7);r++)for(let c=0;c<Math.floor(w/4.6);c++)R(x+1.6+c*4.6,y+3+r*7,2.6,3.4,q()>.45?'#ffe27a':'#5a45b8');});ground(H,'#2b1c66','#1a1046');}},
 {n:'Ковёр на стене',e:'Carpet on the wall',d(H){R(0,0,100,H,'#e8b04a');for(let k=0;k<13;k++)R(k*8,0,4,H,'#efbd5e');R(5,H*.05,90,H*.72,'#5a0f22',1);R(8,H*.05+3,84,H*.72-6,'#b01c36');for(let r=0;r<8;r++)for(let k=0;k<9;k++){const x=14+k*9,y=H*.05+9+r*(H*.72-18)/7;P([[x,y-4.4],[x+4.4,y],[x,y+4.4],[x-4.4,y]],(r+k)%2?'#ffcf5a':'#1f4fa0');C(x,y,1.6,(r+k)%2?'#b01c36':'#ffe9b8');}for(let k=0;k<30;k++)L([[6.5+k*3,H*.77],[6.5+k*3,H*.795]],'#ffe9b8',.7);R(0,H*.86,100,H*.14,'#a4622a');for(let k=0;k<6;k++)R(k*18,H*.86,.7,H*.14,'#7d4519');}},
 {n:'Ромашковое поле',e:'Daisy field',d(H){sky(H,['#4cc3ff','#bdf0ff']);C(16,H*.15,8,'#ffe14d');cloud(68,H*.16,1.1,'#ffffff');cloud(34,H*.08,.8,'#ffffff');ground(H,'#6bd84f','#2fa044');const q=rnd(21);for(let i=0;i<26;i++){const x=q()*100,y=H*(.87+q()*.11);for(let k=0;k<6;k++)C(x+Math.cos(k)*1.3,y+Math.sin(k)*1.3,.8,'#ffffff');C(x,y,.9,'#ffc21f');}}}
];

/* ---------- буквы ---------- */
function wrap(t,w){const out=[];let l='';for(const x of t.split(' ')){const n=l?l+' '+x:x;if(l&&g.measureText(n).width>w){out.push(l);l=x;}else l=n;}if(l)out.push(l);return out;}
function fit(t,w,h,max,font){let z=max,ls=[t];for(;z>1.6;z-=.25){g.font=font(z);ls=wrap(t,w);if(ls.length*z*1.12<=h&&ls.every(x=>g.measureText(x).width<=w))break;}return [z,ls];}
const LAT=/[A-Za-z]/;
function letters(st,F,M,text,name,path){
  const [x,y,w,h]=F.t,X=x+w/2,ink=F.i||M.i,pl=F.l||M.l;
  if(pl){g.save();if(!F.l){path();g.clip();}g.beginPath();g.roundRect(x-2,y-1.6,w+4,h+3.2,3);g.fillStyle=pl;g.fill();S(.8,F.l?OUT:(M.r||'rgba(0,0,0,.35)'));g.restore();}
  g.textAlign='center';g.textBaseline='middle';
  const lite=/^#f/i.test(ink);const put=(s,yy)=>{if(lite&&!pl){g.fillStyle='rgba(20,0,30,.42)';g.fillText(s,X+.45,yy+.55);}g.fillStyle=ink;g.fillText(s,X,yy);};
  const hd=h*.31,z1=Math.min(5,hd*.3);
  g.font=FT(800,z1);put(tr('ЗДЕСЬ ЛЕЖИТ'),y+hd*.15);
  let [zn,nl]=fit(name,w,hd*.42,Math.min(6.6,hd*.4),FD);if(nl.length>1||zn<2.6){zn=2.6;g.font=FD(zn);let s=name;while(g.measureText(s+'…').width>w&&s.length>3)s=s.slice(0,-1);nl=[s.trim()+'…'];}put(nl[0],y+hd*.52);
  g.font=FT(600,Math.min(3.5,hd*.22));put(tr('в очереди: 2026 — 2027'),y+hd*.86);
  g.save();g.globalAlpha*=.55;L([[X-w*.3,y+hd*1.04],[X+w*.3,y+hd*1.04]],ink,.5);g.restore();
  const T=tr('«'+text+'»');const [z,ls]=fit(T,w,h-hd*1.12,11.5,FD);const cy=y+hd*1.1+(h-hd*1.1)/2;
  ls.forEach((l,i)=>put(l,cy+(i-(ls.length-1)/2)*z*1.12));
}

/* ---------- памятник: (0,0) — середина основания ---------- */
function stone(st,text,name){
  const M=COLORS[st.c]||COLORS[0],F=FORMS[st.f]||FORMS[0],b=F.b,path=()=>{g.beginPath();F.p();};
  const box={x:b[0],y:b[1],w:b[2],h:b[3]},hw=Math.max(30,b[2]/2);
  E(3,3,hw+10,4.6,'rgba(20,5,40,.3)');
  /* ступенька того же цвета */
  R(-hw-6,-2,2*hw+12,7,M.d,1.6);S(1.3);R(-hw-5,-1.2,2*hw+10,2.4,lin(-hw,0,hw,0,M.g),1);
  g.save();g.translate(0,-2);
  if(F.w)F.w(M);
  /* бок */
  for(let i=4;i>0;i--){g.save();g.translate(i,-i*.35);path();g.fillStyle=M.d;g.fill();if(i===4)S(1.6);g.restore();}
  path();g.fillStyle=lin(b[0],b[1],b[0]+b[2],b[1]+b[3],M.g);g.fill();
  g.save();path();g.clip();if(M.p)M.p(box);
  /* блик */
  g.globalAlpha*=M.x?.5:.22;P([[b[0]+b[2]*.1,b[1]-4],[b[0]+b[2]*.3,b[1]-4],[b[0]-b[2]*.02,b[1]+b[3]*.62],[b[0]-b[2]*.22,b[1]+b[3]*.62]],'#ffffff');P([[b[0]+b[2]*.36,b[1]-4],[b[0]+b[2]*.41,b[1]-4],[b[0]+b[2]*.08,b[1]+b[3]*.64],[b[0]+b[2]*.03,b[1]+b[3]*.64]],'#ffffff');g.restore();
  g.save();path();g.clip();path();S(4.4,M.r||'rgba(255,255,255,.42)');g.restore();
  path();S(1.7);
  if(F.t&&text!=null)letters(st,F,M,text,name,path);
  if(F.o)F.o({i:F.i||M.i});
  const T=TOPS[st.t];if(T){g.save();g.translate(0,F.y||b[1]);T.d();g.restore();}
  g.restore();
  const B=FEET[st.b];if(B){g.save();g.translate(0,4.5);B.d(hw);g.restore();}
}
function withG(ctx,fn){const old=g;g=ctx;g.save();try{fn();}finally{g.restore();g=old;}}
function scene(ctx,x,y,w,h,st,text,name,o){o=o||{};withG(ctx,()=>{g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);const u=w/100,H=h/u;g.scale(u,u);
  (SCENES[st.s]||SCENES[0]).d(H);
  const top=TOPS[st.t]&&st.t?118:100,k=Math.min((o.w||92)/108,(H*(o.h||.9))/top);g.translate(50,H*(o.g||.91));g.scale(k,k);stone(st,text,name);});}
/* маленькие картинки для кнопок выбора */
function thumb(cv,kind,i,st){/* w — оратор */const c=cv.getContext('2d'),W=cv.width;c.clearRect(0,0,W,W);withG(c,()=>{g.scale(W/100,W/100);
  if(kind==='s'){SCENES[i].d(100);return;}
  if(kind==='c'){const M=COLORS[i];g.beginPath();g.rect(0,0,100,100);g.fillStyle=lin(0,0,100,100,M.g);g.fill();g.save();g.clip();if(M.p)M.p({x:0,y:0,w:100,h:100});g.restore();return;}
  if(kind==='w'){g.translate(50,88);g.scale(1.72,1.72);WHO[i].d();return;}
  if(kind==='f'){g.translate(50,92);g.scale(.88,.88);stone({c:st.c,f:i,t:0,b:0},null,'');return;}
  if(kind==='t'){if(!i){L([[32,68],[68,32]],'#9fb0c8',7);return;}g.translate(49,72);g.scale(1.75,1.75);TOPS[i].d();return;}
  if(kind==='b'){if(!i){L([[32,68],[68,32]],'#9fb0c8',7);return;}g.translate(50,70);const z=1.35;g.scale(z,z);FEET[i].d(i===7?8:16);}});}

/* ---------- 30.12 «Последнее слово»: оратор за трибуной, (0,0) — край трибуны, рот открыт ---------- */
const eyes=(x,y,d,r)=>{C(x-d,y,r,OUT);C(x+d,y,r,OUT);C(x-d+r*.35,y-r*.35,r*.32,'#fff');C(x+d+r*.35,y-r*.35,r*.32,'#fff');};
const mouth=(x,y,r)=>{E(x,y,r,r*1.15,'#7c1f2b');S(1);E(x,y+r*.6,r*.6,r*.4,'#ff7d86');};
const WHO=[
 {n:'Гусь',e:'Goose',d(){R(-5,-22,10,24,'#ffffff',4);S(1.4);R(-3.6,-10,7.2,12,'#ffffff');C(0,-26,9,'#ffffff');S(1.4);P([[-6,-24.4],[6,-24.4],[0,-19]],'#ff8a1f');S(1.1);P([[-5,-22],[5,-22],[0,-14.6]],'#ff8a1f');S(1.1);E(0,-21,3,1.4,'#7c1f2b');eyes(0,-29,4,1.5);P([[0,-9],[-7,-13],[-7,-5]],'#e8262e');S(1);P([[0,-9],[7,-13],[7,-5]],'#e8262e');S(1);}},
 {n:'Кот',e:'Cat',d(){Q([-15,4,-15,-10,0,-11,15,-10,15,4],'#ff9f45',1.4);P([[-14,-26],[-14,-42],[-4,-34]],'#ff9f45');S(1.4);P([[14,-26],[14,-42],[4,-34]],'#ff9f45');S(1.4);E(0,-23,16,13,'#ff9f45');S(1.4);L([[-3,-35],[-3,-31]],'#d9721c',1.6);L([[0,-36],[0,-31]],'#d9721c',1.6);L([[3,-35],[3,-31]],'#d9721c',1.6);eyes(0,-26,6.4,1.9);P([[-1.6,-22.4],[1.6,-22.4],[0,-20.8]],'#ff6f91');mouth(0,-17,2.6);[-1,1].forEach(k=>{L([[k*10,-21],[k*21,-23]],OUT,.8);L([[k*10,-19],[k*21,-18]],OUT,.8);});}},
 {n:'Дед Мороз',e:'Father Frost',d(){Q([-19,4,-18,-10,0,-12,18,-10,19,4],'#e8262e',1.4);E(0,-22,12,12,'#ffd9b8');S(1.3);Q([-13,-22,-16,-4,0,2,16,-4,13,-22,0,-12,-13,-22],'#ffffff',1.3);Q([-13,-29,-10,-46,6,-46,16,-44,17,-34,13,-36,13,-29],'#e8262e',1.3);R(-15,-32,30,6,'#ffffff',3);S(1.2);C(17,-33,3.4,'#ffffff');S(1.2);eyes(0,-23,4.6,1.4);C(0,-19.6,2.2,'#ff8a7a');mouth(0,-12.6,2.4);}},
 {n:'Бабушка',e:'Grandma',d(){Q([-18,4,-17,-9,0,-11,17,-9,18,4],'#8b3df0',1.4);Q([-17,-6,-20,-38,0,-39,20,-38,17,-6,0,-1,-17,-6],'#e8262e',1.4);[[-13,-27],[13,-27],[-12,-15],[12,-15],[0,-35]].forEach(([x,y])=>flower(x,y,2.6,'#ffd23f','#ffffff'));E(0,-22,11,11.4,'#ffd9b8');S(1.2);g.beginPath();g.arc(-4.6,-24,3.8,0,PI*2);S(1.1);g.beginPath();g.arc(4.6,-24,3.8,0,PI*2);S(1.1);L([[-.8,-24],[.8,-24]],OUT,1.1);eyes(0,-24,4.6,1.2);mouth(0,-15.6,2.4);P([[-2,-6],[-8,-2],[-3,1]],'#c4122a');S(1);P([[2,-6],[8,-2],[3,1]],'#c4122a');S(1);}},
 {n:'Чиновник с папкой',e:'Official with a folder',d(){Q([-20,4,-19,-10,0,-12,19,-10,20,4],'#33415f',1.4);P([[-6,-11],[6,-11],[0,2]],'#ffffff');S(1);P([[-2,-9],[2,-9],[3,0],[0,3],[-3,0]],'#e8262e');S(1);E(0,-24,12,12.6,'#ffd9b8');S(1.4);Q([-12,-26,-11,-39,2,-39,13,-38,12,-26,8,-33,-4,-32,-9,-32,-12,-26],'#6b4a2a',1.2);L([[-8,-28.6],[-3,-27.4]],OUT,1.3);L([[8,-28.6],[3,-27.4]],OUT,1.3);eyes(0,-24.6,4.8,1.4);mouth(0,-17,2.4);g.save();g.translate(17,-3);g.rotate(.2);R(-6,-9,12,14,'#ffb01f',1);S(1.2);R(-3.6,-6,7.2,3,'#ffffff');g.restore();}},
 {n:'Касатка',e:'Orca',d(){P([[-3,-36],[3,-50],[8,-35]],'#232b45');S(1.4);Q([-19,4,-21,-38,0,-39,21,-38,19,4],'#232b45',1.4);Q([-12,4,-13,-15,0,-16,13,-15,12,4],'#ffffff');E(-10.6,-27,4.2,2.6,'#ffffff',-.5);E(10.6,-27,4.2,2.6,'#ffffff',.5);C(-7,-22,1.6,'#fff');C(7,-22,1.6,'#fff');C(-7,-22,.9,OUT);C(7,-22,.9,OUT);mouth(0,-14,4);Q([-19,-6,-30,-4,-31,5,-22,4,-18,1],'#232b45',1.3);Q([19,-6,30,-4,31,5,22,4,18,1],'#232b45',1.3);}},
 {n:'Робот из МФЦ',e:'Service centre robot',d(){R(-15,-9,30,14,'#8fd0ff',3);S(1.4);L([[0,-36],[0,-43]],OUT,1.6);C(0,-44,2.8,'#ff4d5e');S(1.1);R(-17,-36,34,25,'#d5e3fb',6);S(1.4);R(-13,-32,26,17,'#10233f',4);C(-5.6,-26,2.6,'#5ff2ff');C(5.6,-26,2.6,'#5ff2ff');Q([-6,-20.4,0,-15.6,6,-20.4,0,-19,-6,-20.4],'#5ff2ff');R(-20.6,-28,4,9,'#ffd23f',1.4);S(1.1);R(16.6,-28,4,9,'#ffd23f',1.4);S(1.1);}},
 {n:'Медведь',e:'Bear',d(){Q([-19,4,-18,-10,0,-12,18,-10,19,4],'#9a5f32',1.4);C(-12,-35,5,'#9a5f32');S(1.4);C(12,-35,5,'#9a5f32');S(1.4);C(-12,-35,2.4,'#d99b66');C(12,-35,2.4,'#d99b66');E(0,-24,17,14.6,'#9a5f32');S(1.4);E(0,-18,8,6.4,'#e8bd8d');E(0,-21.4,2.8,1.9,OUT);mouth(0,-15.4,2.6);eyes(0,-27,6.6,1.7);}}
];
/* слово длиннее строки режем на части, чтобы своя речь не вылезала */
const chop=t=>t.split(' ').map(x=>{if(x.length<=18)return x;const o=[];for(let i=0;i<x.length;i+=16)o.push(x.slice(i,i+16));return o.join('- ');}).join(' ');
function bubbleText(t,x,y,w,h){let z=9.4,ls=[];const ps=t.split('\n').map(chop);for(;z>2;z-=.2){g.font=FD(z);ls=[].concat(...ps.map(p=>wrap(p,w)));if(ls.length*z*1.12<=h&&ls.every(l=>g.measureText(l).width<=w))break;}g.textAlign='center';g.textBaseline='middle';g.fillStyle='#1b1530';ls.forEach((l,i)=>g.fillText(l,x+w/2,y+h/2+(i-(ls.length-1)/2)*z*1.12));}
/* v: {w:оратор,c:цвет трибуны,s:фон} */
function speech(ctx,x,y,w,h,v,text,name,o){o=o||{};withG(ctx,()=>{g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);const u=w/100,H=h/u;g.scale(u,u);
  (SCENES[v.s]||SCENES[0]).d(H);const M=COLORS[v.c]||COLORS[0],k=o.k||.84,by=H*(o.g||.975);
  g.save();g.translate(50,by-31*k);g.scale(k,k);
  E(0,32,34,4,'rgba(20,5,40,.3)');(WHO[v.w]||WHO[0]).d();
  /* микрофоны */
  [[-13,-.35],[13,.35]].forEach(([mx,a])=>{L([[mx,3],[mx*.72,-7]],OUT,1.5);g.save();g.translate(mx*.7,-8.6);g.rotate(-a);R(-2.4,-3.6,4.8,7,'#5a6785',2.4);S(1.1);g.restore();});
  P([[-26,2],[26,2],[21,32],[-21,32]],M.d);S(1.6);P([[-24,4],[24,4],[19.6,30],[-19.6,30]],lin(-24,4,24,30,M.g));g.save();P([[-24,4],[24,4],[19.6,30],[-19.6,30]]);g.clip();if(M.p)M.p({x:-24,y:4,w:48,h:26});g.restore();R(-28,-1,56,5,lin(-28,0,28,0,M.g),2);S(1.5);
  R(-17,9,34,14,'#ffffff',2.4);S(1.1);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#12284a';g.font=FT(800,2.9);g.fillText(tr('ПОСЛЕДНЕЕ СЛОВО'),0,13);g.fillStyle='#c4122a';const [nz,nls]=fit(name,30,7,4.6,FD);g.font=FD(nz);nls.slice(0,3).forEach((x,i,q)=>g.fillText(x,0,18.6+(i-(q.length-1)/2)*nz*1.1));
  g.restore();
  /* облачко */
  const t0=H*(o.t||.045),b0=by-(31+43)*k,hh=Math.max(20,b0-t0);g.beginPath();g.roundRect(7,t0,86,hh,8);g.moveTo(70,t0+hh-.6);g.lineTo(69,t0+hh+9*k);g.lineTo(82,t0+hh-.6);g.closePath();g.fillStyle='#1b1530';g.save();g.translate(1.6,1.8);g.fill();g.restore();g.fillStyle='#ffffff';g.beginPath();g.moveTo(70,t0+hh-1);g.lineTo(69,t0+hh+9*k);g.lineTo(82,t0+hh-1);g.closePath();S(3.2);g.beginPath();g.roundRect(7,t0,86,hh,8);S(3.2);g.fillStyle='#fff';g.fill();g.beginPath();g.moveTo(70.4,t0+hh-1.4);g.lineTo(69.2,t0+hh+8.2*k);g.lineTo(81.4,t0+hh-1.4);g.closePath();g.fill();
  bubbleText(text.split('\n').map(tr).join('\n'),11,t0+3,78,hh-6);});}
const LISTS={c:COLORS,f:FORMS,t:TOPS,b:FEET,s:SCENES};
const count=()=>Object.keys(LISTS).reduce((a,k)=>a*LISTS[k].length,1);
const any=q=>({c:Math.floor(q()*COLORS.length),f:Math.floor(q()*FORMS.length),t:Math.floor(q()*TOPS.length),b:Math.floor(q()*FEET.length),s:Math.floor(q()*SCENES.length)});
/* вид по умолчанию: у каждого свой, но постоянный, и всегда яркий */
const START=[[0,0,1,1,8],[1,4,2,4,5],[2,0,8,7,1],[3,1,6,3,7],[4,5,4,6,0],[6,3,5,1,2],[7,8,1,6,2],[9,2,10,5,3],[17,9,7,9,4],[11,0,3,8,8]];
const start=n=>{const a=START[Math.abs(Math.floor(n))%START.length];return {c:a[0],f:a[1],t:a[2],b:a[3],s:a[4]};};
const clean=v=>{if(!v||typeof v!=='object')return null;const o={};for(const k in LISTS){const n=v[k];if(!(Number.isInteger(n)&&n>=0&&n<LISTS[k].length))return null;o[k]=n;}return o;};
if(root.GRI&&root.GRI.lang==='en'&&root.GRI.add){const en={};Object.keys(LISTS).forEach(k=>LISTS[k].forEach(o=>{en[o.n]=o.e;}));WHO.forEach(o=>{en[o.n]=o.e;});root.GRI.add(en);}
root.GR_TOMB={speech,WHO,scene,thumb,LISTS,count,any,start,clean};
})(typeof window!=='undefined'?window:globalThis);
