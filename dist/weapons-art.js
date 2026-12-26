/* Госрасстрел — картинки орудий для задания «Орудие» (25.12).
   Всё рисуется кодом на canvas, без чужих картинок и без персонажей. Поле 100×100.
   Подключается после places-art.js: id с префиксом w_ рисует этот файл, остальные — places-art.js. */
(function(root){
'use strict';
let g=null;
const R=(x,y,w,h,c,r)=>{g.beginPath();if(r)g.roundRect(x,y,w,h,r);else g.rect(x,y,w,h);g.fillStyle=c;g.fill();};
const C=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fillStyle=c;g.fill();};
const E=(x,y,rx,ry,c,rot)=>{g.beginPath();g.ellipse(x,y,rx,ry,rot||0,0,Math.PI*2);g.fillStyle=c;g.fill();};
const P=(pts,c)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=c;g.fill();};
const L=(pts,c,w)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=c;g.lineWidth=w||1;g.lineCap='round';g.lineJoin='round';g.stroke();};
const A=(x,y,r,a0,a1,c,w)=>{g.beginPath();g.arc(x,y,r,a0,a1);g.strokeStyle=c;g.lineWidth=w||1;g.lineCap='round';g.stroke();};
const tr=s=>root.GRT?root.GRT(s):s;
const T=(s,x,y,size,c,w,al)=>{g.font=(w||800)+' '+size+'px Inter,Arial,sans-serif';g.fillStyle=c;g.textAlign=al||'center';g.textBaseline='middle';g.fillText(s,x,y);};
const TF=(s,x,y,size,c,maxW,w)=>{s=tr(s);let z=size;g.font=(w||900)+' '+z+'px Inter,Arial,sans-serif';while(z>3&&g.measureText(s).width>maxW){z-=.4;g.font=(w||900)+' '+z+'px Inter,Arial,sans-serif';}T(s,x,y,z,c,w);};
function rnd(seed){let s=seed>>>0||1;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
function bg(a,b){const gr=g.createLinearGradient(0,0,0,100);gr.addColorStop(0,a);gr.addColorStop(1,b);R(0,0,100,100,gr);}
function rays(x,y,c,n){g.save();g.globalAlpha=.18;for(let i=0;i<(n||12);i++){const a=i/(n||12)*Math.PI*2;P([[x,y],[x+Math.cos(a)*90,y+Math.sin(a)*90],[x+Math.cos(a+.18)*90,y+Math.sin(a+.18)*90]],c);}g.restore();}
function confetti(n,seed,y0,y1){const r=rnd(seed),cs=['#ff5a5a','#ffd34d','#5ad1ff','#7dff9a','#ff9ad5','#ffffff'];for(let i=0;i<n;i++){const x=r()*100,y=(y0||0)+r()*((y1||100)-(y0||0));g.save();g.translate(x,y);g.rotate(r()*3);R(-1.3,-.6,2.6,1.2,cs[i%cs.length]);g.restore();}}
function sparks(x,y,r,c,n){for(let i=0;i<(n||10);i++){const a=i/(n||10)*Math.PI*2;L([[x+Math.cos(a)*r*.4,y+Math.sin(a)*r*.4],[x+Math.cos(a)*r,y+Math.sin(a)*r]],c,.9);}}
function snow(n,seed){const r=rnd(seed);for(let i=0;i<n;i++)C(r()*100,r()*100,r()*.9+.4,'#ffffffd9');}
function floor(y,c){R(0,y,100,100-y,c);}
/* маленькая очередь внизу: фирменный мотив */
function queue(y,n,c,x0){x0=x0??6;for(let i=0;i<n;i++){const x=x0+i*5.2;C(x,y-6.2,1.7,c);R(x-1.9,y-4.4,3.8,4.6,c,1.4);}}
function stamp(x,y,s,txt,c,rot){g.save();g.translate(x,y);g.rotate(rot||-.18);g.strokeStyle=c;g.lineWidth=1.4;g.beginPath();g.roundRect(-s,-s*.32,s*2,s*.64,2);g.stroke();TF(txt,0,.3,s*.36,c,s*1.8);g.restore();}
function screen(x,y,w,h,c){R(x,y,w,h,'#1d2738',2.5);R(x+2,y+2,w-4,h-4,c||'#2f7de1',1.2);}
function note(x,y,s,c){E(x,y,2.2*s,1.6*s,c,-.4);L([[x+2*s,y],[x+2*s,y-8*s]],c,.9*s);L([[x+2*s,y-8*s],[x+5*s,y-6.5*s]],c,.9*s);}
function sock(x,y,s,c){g.beginPath();g.moveTo(x-4*s,y-12*s);g.lineTo(x+3*s,y-12*s);g.lineTo(x+3*s,y);g.quadraticCurveTo(x+3*s,y+5*s,x-3*s,y+5*s);g.lineTo(x-9*s,y+5*s);g.quadraticCurveTo(x-12*s,y+2*s,x-8*s,y-1*s);g.lineTo(x-4*s,y-2*s);g.closePath();g.fillStyle=c;g.fill();R(x-4*s,y-12*s,7*s,3*s,'#ffffff');}
function tv(){bg('#2b2140','#141022');R(14,18,72,50,'#3a2f22',4);R(18,22,64,42,'#9cc7ff',2);L([[40,18],[30,8]],'#c9b79c',1.2);L([[60,18],[70,8]],'#c9b79c',1.2);R(30,68,8,6,'#3a2f22');R(62,68,8,6,'#3a2f22');floor(74,'#5b3b2a');}

const W={
/* ---------- классика ---------- */
w_popper(){bg('#14306b','#0c1a3a');rays(62,38,'#ffd34d');confetti(40,3,0,60);
  g.save();g.translate(38,66);g.rotate(-.7);R(-6,-22,12,30,'#c8102e',2);R(-6,-22,12,5,'#ffd34d');R(-6,-6,12,3,'#ffffff');R(-4,8,8,6,'#ffd34d',1.5);g.restore();
  sparks(56,40,14,'#ffd34d',14);queue(96,9,'#ffffff55',30);},
w_sling(){bg('#2f9ad8','#bfe6ff');confetti(26,7,0,45);
  L([[50,92],[50,62]],'#7a4a24',5);L([[50,64],[36,36]],'#7a4a24',4.5);L([[50,64],[64,36]],'#7a4a24',4.5);
  L([[36,38],[50,58],[64,38]],'#d9534f',1.6);R(46,55,8,6,'#8a5a3b',1.5);C(50,30,4.5,'#ff9ad5');C(44,24,2.2,'#ffd34d');C(57,22,2,'#7dff9a');},
w_bow(){bg('#3a7d44','#1e4227');C(78,30,13,'#ffffff');C(78,30,9,'#c8102e');C(78,30,5,'#ffffff');C(78,30,2,'#c8102e');
  A(26,52,30,-1.25,1.25,'#8a5a3b',3);L([[34,23],[34,81]],'#e8e1d2',.8);L([[34,52],[66,46]],'#c9b79c',1.4);P([[66,46],[62,43.5],[62.5,48.7]],'#9aa6b8');E(70.5,45.3,4,3.5,'#e0486f',-.2);},
w_water(){bg('#5ad1ff','#1f7ac9');for(let i=0;i<9;i++)C(66+i*3.6,40+Math.sin(i)*2,1.6+i*.15,'#e9f8ff');
  R(20,40,40,14,'#ff7a1a',4);R(52,43,14,6,'#ffd34d',2);R(26,52,12,22,'#ff7a1a',3);R(22,32,14,9,'#5ad1ff',2);R(22,32,14,3,'#ffffff88',1);A(42,58,6,0,Math.PI,'#c25a10',2);},
w_snowball(){bg('#9fc4ef','#eaf3fc');snow(30,5);floor(76,'#ffffff');E(30,78,26,5,'#dfe9f5');
  C(56,44,16,'#ffffff');C(51,39,5,'#eef4fb');C(62,50,4,'#e2ebf6');L([[30,62],[44,52]],'#ffffff',1.2);L([[28,56],[42,48]],'#ffffff',1);T('?',82,22,14,'#12284a',900);},
w_tangerine(){bg('#ffb34d','#ff7a1a');rays(50,50,'#fff3c9');
  for(let i=0;i<3;i++){const x=24+i*26,y=58-i%2*8;C(x,y,11,'#ff8a00');C(x-3,y-3,3,'#ffb84d');R(x-1,y-13,2,4,'#3d7a2a');E(x+4,y-12,4,1.8,'#3fa14a',-.4);}
  P([[10,84],[90,84],[82,96],[18,96]],'#8a5a3b');L([[60,30],[74,18]],'#fff',1.2);L([[66,34],[82,26]],'#fff',1.2);},
w_cork(){bg('#1b1640','#3b2a6b');for(let i=0;i<6;i++){const a=-1.9+i*.25;L([[44,38],[44+Math.cos(a)*30,38+Math.sin(a)*30]],'#ffd34d',1);}
  g.save();g.translate(44,70);g.rotate(.35);R(-7,-14,14,34,'#1f6b3a',3);R(-4,-24,8,12,'#1f6b3a',2);R(-5,-27,10,5,'#ffd34d',1.5);R(-7,-2,14,10,'#f5e6b8');g.restore();
  R(60,12,7,8,'#c9a26b',2);C(80,20,6,'#ffe69a');sparks(80,20,10,'#ffe69a',8);},
w_puh(){bg('#bfe6ff','#eaf6ff');for(let i=0;i<26;i++){const r=rnd(11);void r;}const r=rnd(19);for(let i=0;i<24;i++)C(52+r()*46,10+r()*50,1+r()*1.6,'#ffffff');
  R(14,52,36,16,'#9aa6b8',6);R(46,56,18,8,'#7d8aa0',3);R(62,57,16,6,'#5b6b82',2);R(20,66,6,16,'#5b6b82',2);R(10,48,12,8,'#c8102e',3);C(18,82,4,'#3a4558');C(36,82,4,'#3a4558');floor(86,'#d8e4f0');},

/* ---------- Новый год ---------- */
w_sparkler(){bg('#0f1d42','#1d2e66');snow(14,21);L([[30,92],[56,40]],'#8f98a8',1.6);sparks(57,38,16,'#ffd34d',16);sparks(57,38,10,'#ffffff',10);C(57,38,2.4,'#fff6d6');
  const r=rnd(4);for(let i=0;i<18;i++)C(40+r()*36,22+r()*34,.6,'#ffd34d');},
w_serpentine(){bg('#ffcf5a','#ff8c3a');const cs=['#c8102e','#1f7ac9','#2f8a5a','#ff9ad5','#ffffff'];
  for(let k=0;k<5;k++){g.beginPath();for(let t=0;t<=1;t+=.02){const x=8+t*84,y=18+k*15+Math.sin(t*12+k)*6;t?g.lineTo(x,y):g.moveTo(x,y);}g.strokeStyle=cs[k];g.lineWidth=2.2;g.stroke();}},
w_tinsel(){bg('#5b1f6b','#2a0f36');g.beginPath();g.ellipse(50,48,26,20,0,0,Math.PI*2);g.strokeStyle='#ffd34d';g.lineWidth=4;g.setLineDash([1.2,1.6]);g.stroke();g.setLineDash([]);
  L([[76,48],[92,92]],'#ffd34d',4);for(let i=0;i<20;i++){const a=i/20*Math.PI*2;L([[50+Math.cos(a)*26,48+Math.sin(a)*20],[50+Math.cos(a)*30,48+Math.sin(a)*24]],'#fff0a6',.8);}queue(94,6,'#ffffff55',8);},
w_ornament(){bg('#1f5a3a','#0f2e1f');L([[50,0],[50,24]],'#d8d8d8',.8);R(45,22,10,6,'#d8b24a',1.5);C(50,50,23,'#c8102e');E(42,42,6,9,'#ffffff55',-.5);
  L([[28,50],[72,50]],'#ffd34d',2);for(let i=0;i<5;i++)C(32+i*9,58,1.4,'#ffd34d');L([[70,78],[82,86]],'#ffffff',1);L([[72,84],[86,80]],'#ffffff',1);},
w_olivier(){bg('#f3e9d6','#e2d3b5');E(50,64,36,12,'#c9d6e6');R(14,52,72,12,'#aebfd4',4);E(50,52,36,10,'#f4f0e2');
  const r=rnd(8),cs=['#ffd34d','#7dbf5a','#ff8a5a','#f7f2d8','#c98a5a'];for(let i=0;i<40;i++)R(18+r()*64,47+r()*9,2.2,2.2,cs[i%5],.5);
  g.save();g.translate(64,34);g.rotate(.6);R(-1.5,-20,3,28,'#c0c7d1',1);E(0,10,5,7,'#c0c7d1');E(0,10,3.5,5,'#f7f2d8');g.restore();},
w_chimes(){bg('#0c1a3a','#22407a');R(36,20,28,80,'#8a2d22');P([[32,22],[50,4],[68,22]],'#2f8a5a');C(50,40,12,'#f4ecd6');C(50,40,12.5,'#00000000');
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2;C(50+Math.cos(a)*10,40+Math.sin(a)*10,.8,'#12284a');}L([[50,40],[50,31]],'#12284a',1.4);L([[50,40],[50,31.5]],'#12284a',1);
  P([[50,2],[52,8],[48,8]],'#ff3b3b');sparks(20,24,8,'#ffd34d');sparks(82,18,7,'#ff9ad5');T('12',50,56,6,'#ffd34d',900);},
w_salute(){bg('#0a1330','#1d2b5c');[[26,30,14,'#ff5a5a'],[66,22,12,'#ffd34d'],[80,48,10,'#5ad1ff'],[42,52,9,'#7dff9a']].forEach(([x,y,r,c])=>{sparks(x,y,r,c,14);C(x,y,1.2,c);});
  for(let x=0;x<100;x+=14){const h=18+((x*7)%17);R(x,100-h,12,h,'#141d38');for(let wy=100-h+3;wy<98;wy+=5)R(x+3,wy,2,2,'#ffd34d');}},
w_holodets(){bg('#d9e6f2','#b8c9dc');E(50,70,34,9,'#ffffff');R(22,44,56,24,'#e9c98a',6);R(24,46,52,20,'#f2dcaa',5);
  const r=rnd(5);for(let i=0;i<10;i++)C(28+r()*44,52+r()*10,1.6,'#c98a5a');C(40,54,2.4,'#ff8a3a');C(62,58,2.4,'#ff8a3a');
  A(16,48,6,-1,1,'#7d8aa0',1);A(84,48,6,2.1,4.2,'#7d8aa0',1);A(12,52,9,-1,1,'#7d8aa0',.8);A(88,52,9,2.1,4.2,'#7d8aa0',.8);},
w_shuba(){bg('#f2e4cf','#dcc3a0');E(50,70,38,10,'#ffffff');R(16,44,68,24,'#8a3a6b',5);R(16,44,68,6,'#f4f0e2',[5,5,0,0]);R(16,56,68,4,'#ff8a3a');
  const r=rnd(9);for(let i=0;i<14;i++)C(20+r()*60,47+r()*2,1,'#ffffff');P([[70,30],[90,26],[86,36]],'#9aa6b8');C(74,30,1,'#12284a');},
w_sack(){bg('#c8102e','#7a0a1c');snow(16,13);P([[30,90],[24,50],[38,30],[62,30],[76,50],[70,90]],'#a8662f');R(38,26,24,6,'#d8b24a',2);
  L([[40,30],[60,30]],'#7a4a1c',1.5);sock(52,64,1.4,'#2f7de1');sock(42,60,1.2,'#ff5a7a');},

/* ---------- быт ---------- */
w_drill(){bg('#ece3d3','#d6c8af');R(0,0,100,70,'#efe7da');for(let y=8;y<70;y+=10)L([[0,y],[100,y]],'#e2d7c4',.6);floor(70,'#b08a62');
  R(18,36,40,16,'#2f8a5a',4);R(54,40,10,8,'#3a4558',2);L([[64,44],[86,44]],'#9aa6b8',2.4);R(28,50,12,22,'#2f8a5a',3);R(30,56,8,10,'#1d4a3a',2);
  sparks(88,44,8,'#ffd34d',8);TF('СБ 07:01',30,20,7,'#c8102e',40);},
w_slipper(){bg('#fbe7c6','#f2cf98');L([[8,74],[30,56],[52,44],[74,36]],'#ffffff',1.4);L([[10,82],[34,66]],'#ffffffaa',1);
  g.save();g.translate(72,36);g.rotate(-.35);E(0,0,18,8,'#ff5a7a');E(-4,0,13,5.5,'#ffd0dc');R(-6,-8,12,8,'#ff5a7a',4);C(0,-8,3,'#ffffff');g.restore();
  R(4,86,30,14,'#8a5a3b');R(4,84,30,3,'#c9a26b');},
w_bill(){bg('#e9edf3','#cfd8e3');g.save();g.translate(50,50);g.rotate(-.08);R(-28,-38,56,76,'#ffffff',2);R(-28,-38,56,9,'#12284a',[2,2,0,0]);
  TF('ЖКХ',0,-33.5,6,'#ffffff',40);for(let i=0;i<6;i++){R(-22,-22+i*8,30,2,'#c3ccd8');R(12,-22+i*8,10,2,'#9aa6b8');}R(-22,26,44,8,'#ffe3e3',1.5);T('99 999 ₽',0,30.4,6.4,'#c8102e',900);g.restore();
  T('!!!',84,16,12,'#c8102e',900);},
w_printer(){bg('#dfe6ee','#c3cedb');R(18,40,64,28,'#eef1f5',4);R(18,40,64,6,'#c3ccd8',[4,4,0,0]);R(26,30,48,12,'#ffffff',1);R(28,64,44,4,'#3a4558');
  R(60,48,16,8,'#1d2738',1.5);TF('НЕТ БУМАГИ',68,52.2,3.5,'#ff5a5a',14);C(26,52,1.6,'#ff3b3b');R(28,70,44,22,'#ffffff');L([[34,78],[66,78]],'#c3ccd8',.8);L([[34,84],[56,84]],'#c3ccd8',.8);},
w_voice(){bg('#2b5fd9','#1a3a8a');R(14,30,72,26,'#ffffff',13);C(28,43,7,'#2b5fd9');P([[26,39],[32,43],[26,47]],'#ffffff');
  for(let i=0;i<14;i++){const h=3+((i*7)%11);R(40+i*2.6,43-h/2,1.4,h,'#2b5fd9',.6);}T('7:03',76,62,6,'#ffffff',800);P([[22,56],[16,66],[30,56]],'#ffffff');},
w_alarm(){bg('#14306b','#2b4f9e');C(50,52,24,'#c8102e');C(50,52,19,'#ffffff');C(34,30,7,'#c8102e');C(66,30,7,'#c8102e');R(36,74,6,8,'#c8102e',1);R(58,74,6,8,'#c8102e',1);
  L([[50,52],[50,39]],'#12284a',2);L([[50,52],[61,52]],'#12284a',2);A(50,52,30,-2.6,-2.2,'#ffd34d',1.4);A(50,52,30,-.9,-.5,'#ffd34d',1.4);T('6:00',50,92,7,'#ffd34d',900);},
w_update(){bg('#0a5fb8','#0a3e80');for(let i=0;i<8;i++){const a=i/8*Math.PI*2-Math.PI/2;C(50+Math.cos(a)*10,38+Math.sin(a)*10,1.6-(i*.12),'#ffffff');}
  TF('Не выключайте компьютер',50,62,5.4,'#ffffff',80,600);TF('Обновление 3 из 147',50,72,5,'#cfe2ff',70,600);},
w_bankcall(){bg('#1d2738','#0f1520');R(32,14,36,72,'#2f3a4f',6);R(35,20,30,56,'#0f8a5a',2);C(50,82,2.4,'#5b6b82');
  TF('Служба',50,30,5.4,'#ffffff',26);TF('безопасности',50,37,4.4,'#ffffff',28);C(42,62,5,'#2fbf6a');C(58,62,5,'#e0484f');
  A(78,30,8,-1,1,'#ffd34d',1.2);A(78,30,13,-1,1,'#ffd34d',1);A(22,30,8,2.1,4.2,'#ffd34d',1.2);},
w_bagofbags(){bg('#f3efe6','#dcd5c5');P([[24,90],[20,40],[80,40],[76,90]],'#ffffff');P([[24,90],[20,40],[80,40],[76,90]],'#00000000');
  A(36,40,8,Math.PI,0,'#d0d6df',3);A(64,40,8,Math.PI,0,'#d0d6df',3);const cs=['#e8483f','#2b8fd9','#ffd34d','#2f8a5a','#ff9ad5'];
  for(let i=0;i<5;i++)E(30+i*10,40-((i*3)%5),5,4,cs[i]);L([[20,40],[24,90],[76,90],[80,40]],'#c3ccd8',1);},
w_pan(){bg('#3a2a1e','#1e140d');C(42,54,24,'#2b2b2b');C(42,54,20,'#3f3f3f');E(36,48,7,4,'#ffffff22',-.5);R(62,50,32,8,'#5b3b2a',3);
  E(44,56,8,6,'#ffffff');C(45,57,3.4,'#ffc21a');for(let i=0;i<3;i++)L([[30+i*8,22],[32+i*8,14],[30+i*8,6]],'#ffffff55',1);},
w_captcha(){bg('#f1f3f6','#dde2ea');R(14,12,72,76,'#ffffff',2);R(14,12,72,12,'#4a7fe0',[2,2,0,0]);TF('Выберите все светофоры',50,18.2,4.4,'#ffffff',66,700);
  for(let i=0;i<9;i++){const x=17+(i%3)*23,y=27+Math.floor(i/3)*20;R(x,y,21,18,['#9fb3cf','#b8c4d6','#aebfd4'][i%3]);if(i===4||i===7){R(x+8,y+3,5,12,'#2b2b2b',1);C(x+10.5,y+5.5,1.3,'#ff3b3b');C(x+10.5,y+9,1.3,'#ffd34d');C(x+10.5,y+12.5,1.3,'#2fbf6a');}}},

/* ---------- из кино ---------- */
w_jellyfish(){tv();R(18,22,64,42,'#cfe3f5',2);E(50,50,24,8,'#ffffff');E(50,46,20,7,'#e9d48a');E(50,45,16,5,'#f3e3a6');
  P([[36,45],[56,45],[64,40],[64,50],[56,45]],'#d9a25a');C(40,44,1,'#12284a');R(46,40,2,3,'#ff8a3a');R(54,42,2,3,'#7dbf5a');},
w_cast(){bg('#2a6fb5','#123a6b');rays(50,52,'#bfe6ff');R(30,30,24,46,'#f4f2ec',6);R(30,26,24,10,'#efe9dc',5);for(let i=0;i<4;i++)L([[30,40+i*9],[54,44+i*9]],'#d8d2c4',.8);
  [[40,48],[46,58],[38,64]].forEach(([x,y])=>{P([[x,y-3],[x+2.6,y],[x,y+3],[x-2.6,y]],'#9be7ff');P([[x,y-3],[x+1,y],[x,y+3]],'#ffffff');});
  L([[54,60],[76,52]],'#f4f2ec',8);C(80,50,5,'#f1c9a5');},
w_caviar(){bg('#f2c14e','#d98a1a');rays(50,40,'#fff3c9');E(50,70,32,8,'#ffffff');R(30,46,40,24,'#f4f0e2',4);E(50,46,20,5,'#d8b24a');
  const r=rnd(3);for(let i=0;i<30;i++)C(34+r()*32,48+r()*16,1.4,'#c9772a');R(36,32,28,14,'#d8b24a',2);TF('ЗАМОРСКАЯ',50,39.3,4.6,'#7a3a0a',26);},
w_helmet(){bg('#e3c27a','#b88a3a');rays(50,46,'#fff3c9');g.beginPath();g.moveTo(28,70);g.quadraticCurveTo(26,28,50,24);g.quadraticCurveTo(74,28,72,70);g.lineTo(62,70);g.lineTo(60,52);g.lineTo(40,52);g.lineTo(38,70);g.closePath();g.fillStyle='#c9a24a';g.fill();
  P([[46,24],[50,6],[54,24]],'#c8102e');R(48,52,4,14,'#c9a24a');L([[30,46],[70,46]],'#8a6a2a',1.2);for(let i=0;i<5;i++)C(34+i*8,40,1.2,'#8a6a2a');R(18,78,64,8,'#8a5a3b',2);},
w_staff(){bg('#7fb5e8','#eaf4fc');snow(40,17);floor(80,'#ffffff');L([[44,96],[56,20]],'#b9dcf5',4);L([[44,96],[56,20]],'#ffffff',1.4);
  for(let i=0;i<6;i++){const a=i/6*Math.PI*2;L([[57,17],[57+Math.cos(a)*9,17+Math.sin(a)*9]],'#ffffff',1.6);}C(57,17,3,'#e9f6ff');TF('Тепло ли тебе?',30,56,5.6,'#12284a',44,800);},
w_mars(){bg('#2a0f36','#5b1f6b');C(74,26,12,'#d9622b');C(70,22,3,'#e98a52');C(78,30,2.4,'#b84a1c');R(26,58,30,30,'#8a5a3b',2);R(22,56,38,5,'#c9a26b',2);
  R(36,46,10,10,'#2b2b2b',2);L([[41,46],[41,38]],'#2b2b2b',1.4);C(41,36,3,'#5b6b82');T('?',74,26,10,'#ffffff',900);},
w_paint(){bg('#3a5a8a','#1f3456');R(0,0,40,100,'#5b4636');for(let y=6;y<100;y+=14)R(0,y,40,3,'#4a3828');L([[70,0],[60,50]],'#e8e1d2',1);
  R(52,48,16,18,'#d8dce3',2);R(52,48,16,5,'#2f7de1');E(60,48,8,2,'#2f7de1');P([[68,56],[78,58],[74,66]],'#2f7de1');C(76,70,2,'#2f7de1');C(72,76,1.4,'#2f7de1');},
w_pill(){bg('#0a1a10','#0f2a18');const r=rnd(6);for(let i=0;i<40;i++)T(r()>.5?'1':'0',r()*100,r()*100,5,'#2fbf6a66',700);
  g.save();g.translate(50,50);g.rotate(-.5);R(-18,-8,36,16,'#2f6be0',8);R(-18,-8,18,16,'#5a8cff',[8,0,0,8]);E(-8,-4,6,2,'#ffffff55');g.restore();},
w_saber(){bg('#05070f','#141a33');const r=rnd(12);for(let i=0;i<40;i++)C(r()*100,r()*100,r()*.8+.2,'#ffffffcc');
  g.save();g.translate(50,56);g.rotate(-.7);g.shadowColor='#5ad1ff';g.shadowBlur=8;R(-2.6,-44,5.2,46,'#bdf3ff',2.6);g.shadowBlur=0;R(-3.5,2,7,18,'#9aa6b8',1.5);R(-3.5,6,7,2,'#3a4558');R(-3.5,12,7,2,'#3a4558');g.restore();},
w_wand(){bg('#2a1a4a','#120a26');const r=rnd(14);for(let i=0;i<26;i++)C(r()*100,r()*60,r()*.8+.3,'#ffe69a');
  L([[24,84],[62,40]],'#6b4423',3.4);L([[24,84],[34,72]],'#3a2414',4);sparks(64,38,10,'#ffe69a',12);C(64,38,2.2,'#ffffff');
  for(let i=0;i<5;i++){const a=-.6+i*.35;C(64+Math.cos(a)*18,38+Math.sin(a)*14-6,1.2,'#ff9ad5');}},

/* ---------- мемы 2026 ---------- */
w_penguin(){bg('#cfe3f5','#f4f8fc');P([[40,62],[62,28],[80,50],[92,40],[100,52],[100,64]],'#ffffff');P([[54,46],[62,28],[68,38]],'#e3eef8');floor(64,'#eef4fb');
  for(let i=0;i<5;i++){const x=8+i*6;E(x,62,2.4,4,'#1d2738');E(x,63,1.4,2.6,'#ffffff');}E(56,70,3.2,5.4,'#1d2738');E(56.6,71,1.8,3.4,'#ffffff');C(56,64.6,2,'#1d2738');P([[57.4,64.4],[60,65],[57.4,65.6]],'#ffa21a');
  L([[20,74],[52,72]],'#c3d3e4',.8);},
w_67(){bg('#ffd34d','#ffb21a');R(12,34,76,34,'#ffffff',6);R(12,34,76,10,'#ff7a1a',[6,6,0,0]);for(let i=0;i<4;i++)R(18+i*17,48,13,10,'#9cc7ff',1.5);
  C(26,70,6,'#2b2b2b');C(74,70,6,'#2b2b2b');C(26,70,2.4,'#9aa6b8');C(74,70,2.4,'#9aa6b8');R(54,24,30,12,'#12284a',2);T('67',69,30.6,9,'#ffd34d',900);
  T('6',16,16,10,'#c8102e',900);T('7',30,12,10,'#c8102e',900);},
w_mozhno(){bg('#e9edf3','#cfd8e3');R(10,60,80,18,'#9aa6b8',6);R(20,48,50,16,'#b8c4d6',6);R(26,51,16,9,'#dfe9f3',2);R(46,51,16,9,'#dfe9f3',2);C(26,78,7,'#2b2b2b');C(74,78,7,'#2b2b2b');
  R(56,12,38,22,'#ffffff',6);P([[62,34],[60,42],[70,34]],'#ffffff');TF('А зачем?',75,23.4,7,'#12284a',32);},
w_airfryer(){bg('#ff9ad5','#c85aa8');confetti(30,21,0,40);R(30,30,40,52,'#2b2b2b',10);R(34,36,32,20,'#3f3f3f',6);C(50,46,6,'#ff7a1a');R(36,62,28,14,'#1d1d1d',4);R(44,64,12,3,'#9aa6b8',1.5);
  L([[30,52],[16,40]],'#2b2b2b',3);L([[70,52],[86,38]],'#2b2b2b',3);L([[40,82],[34,94]],'#2b2b2b',3);L([[60,82],[68,94]],'#2b2b2b',3);note(14,26,1,'#ffffff');note(82,24,1,'#ffffff');},
w_air(){bg('#8fc7ff','#d9ecff');for(let i=0;i<5;i++){E(22+i*14,40+Math.sin(i)*4,12,8,'#ffffffcc');}
  g.save();g.globalAlpha=.55;R(36,20,28,22,'#ffffff',2);P([[34,20],[50,8],[66,20]],'#ffffff');R(44,30,12,12,'#d9ecff');g.restore();for(let i=0;i<3;i++)A(60+i*4,72+i*6,10-i*2,-2.4,.2,'#ffffff',1.6);},
w_cake(){bg('#f7e6d2','#e8c9a8');E(50,80,36,7,'#ffffff');P([[18,76],[50,40],[82,76]],'#7a3a1c');
  for(let i=0;i<4;i++)L([[22+i*4,72-i*8],[78-i*4,72-i*8]],'#f4e9d6',1.6);L([[50,40],[50,78]],'#f4e9d6',1);C(36,60,1.6,'#c8102e');C(60,56,1.6,'#c8102e');
  g.save();g.translate(76,30);g.rotate(.5);R(-1.5,-16,3,24,'#c0c7d1',1);g.restore();},
w_puffer(){bg('#2f9ad8','#1a5f8f');for(let i=0;i<6;i++)L([[0,70+i*5],[100,70+i*5]],'#bfe6ff55',1);
  E(50,50,30,26,'#ffd34d');for(let i=0;i<4;i++)A(50,50,10+i*6,.3,2.8,'#e0a81a',1.2);E(50,32,10,6,'#ffd34d');C(50,30,5,'#f1c9a5');R(16,46,10,8,'#ffd34d',4);R(74,46,10,8,'#ffd34d',4);},
w_filyay(){bg('#ff5ad1','#7a2ad9');for(let i=0;i<6;i++){const a=i/6*Math.PI*2;C(50+Math.cos(a)*30,46+Math.sin(a)*30,2,'#ffffff');}
  C(50,40,14,'#1d1d1d');C(50,40,5,'#ff5ad1');C(50,40,1.4,'#1d1d1d');note(20,74,1.3,'#ffffff');note(76,74,1.3,'#ffffff');TF('Vielleicht',50,86,8,'#ffffff',70);},
w_choker(){bg('#2a1a3a','#5b2a5b');rays(50,50,'#ff9ad5');A(50,40,22,.4,2.74,'#1d1d1d',4.5);C(50,62,3.6,'#c0c7d1');C(50,62,1.6,'#ffffff');TF('2016',50,86,10,'#ff9ad5',40);},
w_fruit(){bg('#7dd36a','#2f8a4a');R(20,24,60,40,'#1d2738',3);R(23,27,54,34,'#bfe6ff',1.5);C(50,46,10,'#ff8a00');R(49,34,2,4,'#3d7a2a');C(46,44,1.4,'#12284a');C(54,44,1.4,'#12284a');A(50,50,3,.3,2.8,'#12284a',1);
  C(47,49,1,'#5ad1ff');R(32,70,36,4,'#1d2738',2);TF('Серия 40',50,82,6,'#ffffff',40);},

/* ---------- из МФЦ ---------- */
w_refused(){bg('#efe7da','#ddd0b8');R(20,22,60,64,'#ffffff',2);for(let i=0;i<6;i++)R(26,30+i*7,42,1.6,'#d8d2c4');stamp(50,62,22,'ОТКАЗАНО','#c8102e',-.22);
  R(70,10,12,22,'#7a4a24',2);R(66,30,20,6,'#3a2414',2);},
w_ticket2(){bg('#12284a','#1d3d73');R(22,20,56,64,'#ffffff',3);R(22,20,56,12,'#c8102e',[3,3,0,0]);TF('ОКНО № 2',50,26.4,6,'#ffffff',48);T('Р-0412',50,50,10,'#12284a',900);
  TF('обед до марта',50,66,6,'#c8102e',48,800);for(let i=0;i<9;i++)R(30+i*4.6,74,2.2,6,'#12284a');},
w_bahily(){bg('#d9f2f0','#a8dcd8');E(34,62,18,12,'#5ad1e0');E(66,58,18,12,'#5ad1e0');E(34,60,10,6,'#a8eef5');E(66,56,10,6,'#a8eef5');
  L([[16,62],[52,62]],'#2a9aa8',1);L([[48,58],[84,58]],'#2a9aa8',1);TF('ОБЯЗАТЕЛЬНО',50,24,6,'#12284a',80);},
w_spravka(){bg('#e9edf3','#cfd8e3');g.save();g.translate(50,50);g.rotate(.06);R(-26,-36,52,72,'#ffffff',2);TF('СПРАВКА',0,-26,7,'#12284a',44);for(let i=0;i<5;i++)R(-20,-14+i*7,40,1.6,'#c3ccd8');
  C(12,22,9,'#2b5fd9');C(12,22,6.5,'#ffffff');C(12,22,5,'#2b5fd9');g.restore();C(18,84,8,'#ffffff');A(18,84,8,0,Math.PI*2,'#12284a',1.2);L([[18,84],[18,78.5]],'#12284a',1.2);L([[18,84],[22,84]],'#12284a',1.2);R(16.5,74,3,2,'#12284a');}
};
W.w_popper.n=1;
function draw(canvas,id,meta){const c=canvas.getContext('2d');const s=canvas.width/100;g=c;c.save();c.setTransform(s,0,0,s,0,0);c.clearRect(0,0,100,100);
  try{W[id](meta);}catch(e){R(0,0,100,100,'#e8edf5');}c.restore();g=null;}
const base=root.GR_PLACE_ART;
root.GR_PLACE_ART=function(canvas,id,meta){if(id&&W[id])return draw(canvas,id,meta);if(base)return base(canvas,id,meta);};
root.GR_WEAPON_IDS=Object.keys(W);
})(typeof window!=='undefined'?window:globalThis);
