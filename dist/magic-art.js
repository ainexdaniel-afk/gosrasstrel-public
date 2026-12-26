/* Госрасстрел — магическая тема (25.12): заклинания, магические места, факультеты-пародии.
   Всё своё: никаких гербов, логотипов, шрифтов и персонажей из книг, фильмов и сериала. Поле 100×100.
   Подключается после prep-art.js: id с префиксами sp_ mg_ fa_ рисует этот файл. */
(function(root){
'use strict';
let g=null,CL=false;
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

function star(x,y,r){const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,k=i%2?r*.45:r;p.push([x+Math.cos(a)*k,y+Math.sin(a)*k]);}return p;}
function plate(y,rx,c){E(50,y,rx||36,(rx||36)*.28,'#00000018');E(50,y-1.5,rx||36,(rx||36)*.27,c||'#ffffff');E(50,y-1.5,(rx||36)*.72,(rx||36)*.18,'#eef1f5');}
function table(y,c){R(0,y,100,100-y,c||'#b07a4a');R(0,y,100,1.4,'#00000022');}
function hanger(x,y,c){A(x,y-6,3,Math.PI*1.1,Math.PI*2.1,c||'#5b6577',1.3);L([[x,y-3],[x,y]],c||'#5b6577',1.3);L([[x-22,y+10],[x,y],[x+22,y+10]],c||'#5b6577',1.6);}
function rack(){L([[8,14],[92,14]],'#8592a6',1.8);}
function tomb(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);R(-9,6,18,3,'#3a4456',1);g.beginPath();g.moveTo(-7,7);g.lineTo(-7,-6);g.arc(0,-6,7,Math.PI,0);g.lineTo(7,7);g.closePath();g.fillStyle=c||'#a8b0bd';g.fill();
  g.strokeStyle='#5c6577';g.lineWidth=.8;g.stroke();T('2027',0,-2,3.6,'#3a4456',900);R(-4,2,8,.8,'#5c6577');g.restore();}
function splat(x,y,n,seed){if(CL)return;confetti(n||40,seed||5,y-22,y+22);const r=rnd((seed||5)+9);for(let i=0;i<12;i++){const a=r()*7,d=6+r()*12;g.save();g.translate(x+Math.cos(a)*d,y+Math.sin(a)*d);g.rotate(r()*3);R(-1.6,-.7,3.2,1.4,['#ffd34d','#ff5a5a','#5ad1ff','#ffffff'][i%4]);g.restore();}
  sparks(x,y,12,'#ffd34d',12);}
function night(a,b){bg(a||'#0b1030',b||'#241a4a');const r=rnd(7);for(let i=0;i<38;i++)C(r()*100,r()*70,r()*.7+.25,'#ffffffcc');}
function moon(x,y,r){C(x,y,r,'#fff3c4');C(x+r*.45,y-r*.2,r*.85,'#141a3d');}
function wand(x,y,len,rot,c){g.save();g.translate(x,y);g.rotate(rot);R(-1.6,0,3.2,len,c||'#6b4423',1.4);R(-2,len*.62,4,len*.38,'#4a2c14',1.6);for(let i=0;i<3;i++)R(-2.1,len*.66+i*4,4.2,1,'#c8a24a');g.restore();}
function burst(x,y,r,c,n){g.save();g.globalAlpha=.25;C(x,y,r*1.4,c);g.restore();C(x,y,r*.55,c);C(x,y,r*.28,'#ffffff');sparks(x,y,r,c,n||14);}
function spell(c1,c2,col,label,extra){night(c1,c2);moon(84,16,7);wand(30,74,34,-2.35,'#7a4f2a');burst(58,40,16,col);if(extra)extra();if(label&&!CL){R(8,82,84,13,'#00000066',4);TF(label,50,88.5,6.6,'#fff7d6',78);}}
function hat(x,y,s,c){g.save();g.translate(x,y);g.scale(s,s);E(0,10,18,4,c||'#3b2a5c');P([[-11,9],[11,9],[4,-14],[-2,-20],[-5,-12]],c||'#3b2a5c');R(-11,5,22,3.5,'#c8a24a');g.restore();}
function owl(x,y,s){g.save();g.translate(x,y);g.scale(s,s);E(0,0,7,9,'#8a6a4a');E(0,3,5,6,'#d9c3a0');C(-2.8,-3,2.4,'#fff');C(2.8,-3,2.4,'#fff');C(-2.8,-3,1.1,'#222');C(2.8,-3,1.1,'#222');P([[-1,0],[1,0],[0,2]],'#e0a030');P([[-6,-8],[-3,-6],[-6,-4]],'#8a6a4a');P([[6,-8],[3,-6],[6,-4]],'#8a6a4a');g.restore();}
function castle(y,c){c=c||'#3a3170';R(12,y-20,76,20,c);[[12,y-34,10],[30,y-28,9],[48,y-42,10],[66,y-30,9],[80,y-36,9]].forEach(([x,yy,w])=>{R(x,yy,w,y-yy,c);P([[x-1,yy],[x+w+1,yy],[x+w/2,yy-9]],c);});
  const r=rnd(3);for(let i=0;i<14;i++)R(14+r()*72,y-18+r()*14,1.6,2.4,'#ffd76a');}
function shield(c1,c2,sym){R(0,0,100,100,'#151b3a');g.save();g.beginPath();g.moveTo(22,14);g.lineTo(78,14);g.lineTo(78,52);g.quadraticCurveTo(78,80,50,92);g.quadraticCurveTo(22,80,22,52);g.closePath();
  const gr=g.createLinearGradient(0,14,0,92);gr.addColorStop(0,c1);gr.addColorStop(1,c2);g.fillStyle=gr;g.fill();g.strokeStyle='#d9b85a';g.lineWidth=2.4;g.stroke();g.clip();sym();g.restore();}
let MB=false;
function medal(c1,c2,rim,body){if(MB){body();return;}const gr=g.createRadialGradient(42,38,6,50,50,48);gr.addColorStop(0,c1);gr.addColorStop(1,c2);C(50,50,48,rim);C(50,50,44,gr);
  g.save();g.beginPath();g.arc(50,50,44,0,Math.PI*2);g.clip();body();g.restore();g.save();g.globalAlpha=.35;A(50,50,40,0,Math.PI*2,rim,1.2);g.restore();}
const ART={
/* ---------- заклинания (орудие) ---------- */
sp_avada(){spell('#07160c','#0d2a18','#3dff7a','АВАДА КЕДАВРА',()=>{confetti(26,11,20,60);});},
sp_expelliarmus(){spell('#1a0b0b','#3a1414','#ff5a4a','ЭКСПЕЛЛИАРМУС',()=>{R(70,52,14,6,'#2b2f3a',2);C(73,55,1,'#e33');});},
sp_obliviate(){spell('#0f1530','#26305e','#9ad7ff','ОБЛИВИЭЙТ',()=>{g.save();g.translate(74,58);g.rotate(.2);R(-8,-6,16,12,'#f4f1e6',1);for(let i=0;i<3;i++)R(-6,-3+i*3,12,1,'#b9b3a0');g.restore();});},
sp_leviosa(){spell('#141a3d','#2a1f55','#ffd76a','ВИНГАРДИУМ ЛЕВИОСА',()=>{E(72,58,12,4,'#cfd8e6');E(72,56,10,3,'#f3ead2');for(let i=0;i<10;i++)C(65+i*1.5,55,.8,['#e84','#5c5','#fd4'][i%3]);});},
sp_stupefy(){spell('#1b0d28','#3a1550','#ff6ad5','СТУПЕФАЙ');},
sp_petrificus(){spell('#11161f','#2b3443','#cfd8e6','ПЕТРИФИКУС ТОТАЛУС',()=>{R(66,46,12,22,'#9aa4b4',3);C(72,42,5,'#9aa4b4');});},
sp_confundus(){spell('#120f2a','#2f2266','#b388ff','КОНФУНДУС',()=>{for(let i=0;i<3;i++)A(74,52,4+i*3,0,Math.PI*1.5,'#b388ff',1);});},
sp_lumos(){spell('#0b0f22','#1c2246','#fff6b0','ЛЮМОС',()=>{g.save();g.globalAlpha=.18;C(58,40,34,'#fff6b0');g.restore();});},
/* ---------- магические места ---------- */
mg_platform(){night('#1a2238','#3a4660');R(0,64,100,36,'#5a4a3a');for(let i=0;i<10;i++)R(i*10,64,9.4,36,'#6b5644');R(6,22,88,42,'#8a3a2a');for(let y=26;y<62;y+=6)for(let x=6+(y%12?0:5);x<92;x+=10)R(x,y,9,5,'#a24a36');
  R(36,30,28,14,'#1d2738',2);T('9 ¾',50,37.5,9,'#ffd76a',900);queue(92,12,'#20283a',10);},
mg_forest(){night('#06140c','#0f2a18');moon(78,16,8);for(let i=0;i<9;i++){const x=6+i*11,h=40+(i%3)*10;P([[x-8,96],[x+8,96],[x,96-h]],i%2?'#0d2a18':'#123a22');}
  C(40,70,1.4,'#ffd76a');C(44,70,1.4,'#ffd76a');R(62,58,22,30,'#2b3443',2);T('МФЦ',73,64,5,'#fff',900);},
mg_alley(){night('#1a1430','#3a2a4a');for(let i=0;i<5;i++){R(2+i*20,30+i%2*8,18,70,['#5a3a5a','#3a4a6a','#6a4a3a'][i%3],1);R(6+i*20,44,10,8,'#ffd76a');}
  R(0,86,100,14,'#3a3040');hat(50,70,.7,'#2b1f4a');T('ПВЗ',50,20,8,'#ffd76a',900);},
mg_castle(){night('#0b1030','#3a2a6a');moon(80,18,9);castle(84,'#4a3f86');R(0,84,100,16,'#1a1440');owl(18,30,.9);T('ШКОЛА МАГИИ',50,93,5,'#ffd76a',900);},
mg_owlery(){night('#151a36','#2a2350');for(let i=0;i<6;i++)owl(16+i*14,58+(i%2)*10,.9);R(0,78,100,22,'#3a2a20');T('ОЧЕРЕДЬ НА ОТПРАВКУ',50,90,4.6,'#ffd76a',900);},
mg_hall(){night('#1a1430','#3a2a5a');R(0,70,100,30,'#4a3020');for(let i=0;i<3;i++)R(8,74+i*8,84,4,'#7a5434',1);const r=rnd(11);for(let i=0;i<16;i++){const x=6+r()*88,y=10+r()*44;R(x-.7,y,1.4,5,'#f4eee0');C(x,y-1,1.2,'#ffd76a');}queue(96,12,'#20283a',10);},
mg_ministry(){night('#0d1424','#1c2a44');R(0,82,100,18,'#2a3040');R(38,24,24,60,'#b3262e',2);R(41,30,18,20,'#ffd76a55',1);for(let i=0;i<3;i++)for(let k=0;k<2;k++)R(42+k*9,52+i*9,7,7,'#ffd76a44',1);R(38,18,24,8,'#8a1a22',2);T('ВХОД',50,22.5,4.2,'#fff',900);queue(96,6,'#0a0d14',66);},
mg_bank(){bg('#2a1f10','#4a3618');R(10,20,80,64,'#d8cfb8',2);for(let i=0;i<5;i++)R(16+i*15,30,8,48,'#efe6cf',1);P([[6,20],[94,20],[50,6]],'#c8bfa8');for(let i=0;i<8;i++)C(20+i*9,92,3,'#ffd34d');T('СЕЙФ № 2',50,14,5,'#4a3618',900);},
mg_pitch(){bg('#5a8ad8','#a8c8ff');R(0,64,100,36,'#3a8a3a');E(50,80,40,12,'#4aa04a');for(const x of[14,86]){R(x-.8,30,1.6,40,'#c8a24a');A(x,26,5,0,Math.PI*2,'#c8a24a',1.6);}g.save();g.translate(50,36);R(-14,-1,28,2,'#7a4f2a',1);for(let i=0;i<5;i++)L([[-14,0],[-20,-3+i*1.5]],'#c8a24a',.8);C(4,-6,3,'#20283a');g.restore();C(70,22,2,'#ffd34d');},
mg_pub(){night('#141a36','#2a2350');snow(30,6);R(16,40,68,50,'#6a4a2a',1);P([[12,42],[88,42],[50,18]],'#3a2a40');for(const x of[24,60])R(x,54,14,12,'#ffd76a');R(44,66,12,24,'#3a2414',1);R(30,30,40,9,'#2a1a10',1);T('ПАБ',50,34.8,5,'#ffd76a',900);},
mg_lake(){night('#0b1030','#1c2a50');moon(80,14,7);castle(56,'#2a2860');R(0,56,100,44,'#10203a');for(let i=0;i<6;i++)L([[8+i*15,66+i%2*8],[18+i*15,66+i%2*8]],'#3a5a8a',.8);for(let i=0;i<4;i++)A(30+i*10,84,4,Math.PI,Math.PI*2,'#6a4a8a',2.4);C(70,80,5,'#6a4a8a');C(68,79,1,'#fff');},
/* ---------- факультеты-пародии ---------- */
fa_och(){shield('#b3262e','#6e1219',()=>{R(36,30,28,40,'#f4e6c0',2);T('№',50,40,9,'#6e1219',900);T('001',50,56,9,'#6e1219',900);});},
fa_zhd(){shield('#e0b432','#9a7414',()=>{for(let i=0;i<5;i++){C(32+i*9,56,3,'#2b1f0a');R(29.5+i*9,59,5,9,'#2b1f0a',1.6);}A(50,40,9,0,Math.PI*2,'#2b1f0a',2);L([[50,40],[50,34]],'#2b1f0a',1.6);L([[50,40],[55,42]],'#2b1f0a',1.6);});},
fa_kvit(){shield('#2a4fa8','#122a66',()=>{R(36,28,28,44,'#f4f1e6',1);for(let i=0;i<5;i++)R(40,34+i*6,20,1.6,'#9aa4b4');T('₽₽₽',50,66,6,'#122a66',900);});},
fa_stav(){shield('#1f7a4a','#0c3a22',()=>{L([[30,62],[42,52],[52,58],[70,34]],'#e8f6ee',3);P([[70,34],[63,35],[69,41]],'#e8f6ee');T('%',50,74,11,'#e8f6ee',900);});},
/* ---------- волшебные существа ---------- */
cr_dragon(){night('#2a0d0d','#4a1a10');moon(84,14,6);g.save();g.translate(46,58);E(0,0,22,12,'#2f8a4a');E(20,-10,10,7,'#2f8a4a');P([[26,-14],[34,-12],[27,-8]],'#2f8a4a');C(22,-12,1.4,'#ffd76a');
  P([[-6,-8],[-26,-34],[8,-12]],'#246b39');P([[-24,4],[-44,10],[-22,10]],'#2f8a4a');for(let i=0;i<5;i++)P([[-14+i*7,-11],[-10+i*7,-17],[-7+i*7,-11]],'#1d5a2f');g.restore();
  g.save();g.globalAlpha=.9;for(let i=0;i<4;i++)C(86+i*2,46-i*3,4-i*.6,['#ffb020','#ff6a20','#ffd76a','#fff3c4'][i]);g.restore();},
cr_hippogriff(){night('#13203a','#2a3a5a');g.save();g.translate(50,58);E(0,4,20,11,'#a07850');E(18,-10,7,8,'#e8e2d6');P([[24,-11],[31,-8],[24,-6]],'#e0a030');C(19,-12,1.2,'#e07a10');
  P([[-4,-4],[-30,-30],[-10,-2]],'#e8e2d6');P([[2,-4],[-12,-36],[10,-4]],'#d0c8b8');for(const x of[-12,-4,8,14])R(x,12,3,14,'#7a5a3a',1);g.restore();},
mg_azkaban(){night('#070a14','#1c2438');g.save();g.globalAlpha=.35;R(0,60,100,40,'#3a4a66');g.restore();
  for(let i=0;i<5;i++)L([[0,66+i*7],[30,64+i*7],[60,67+i*7],[100,65+i*7]],'#4f6688',.6);
  P([[34,74],[66,74],[56,10],[44,10]],'#232a3a');P([[44,10],[56,10],[50,2]],'#1a2030');
  for(let r=0;r<5;r++)for(let k=0;k<2;k++)R(45.5+k*6,18+r*11,3,4.5,(r+k)%3?'#ffd76a':'#3a4456',.8);
  for(const [x,y,s] of[[18,24,.7],[80,30,.8],[70,14,.5]]){g.save();g.translate(x,y);g.scale(s,s);P([[-6,-8],[6,-8],[9,12],[3,8],[0,13],[-3,8],[-9,12]],'#0d1018');E(0,-6,4,5,'#05070c');g.restore();}
  C(84,12,5,'#e8eef8');C(86.5,11,4.3,'#0e1426');},
cr_dementor(){night('#0a0d14','#1a2030');g.save();g.globalAlpha=.5;C(50,40,30,'#9ab0c8');g.restore();P([[36,22],[64,22],[74,92],[60,80],[50,94],[40,80],[26,92]],'#141820');E(50,30,10,12,'#0a0d14');
  L([[30,50],[20,60]],'#2a3040',2);L([[70,50],[80,60]],'#2a3040',2);snow(30,9);},
cr_dog3(){night('#1a1430','#2f2350');g.save();g.translate(50,60);E(0,8,24,14,'#6b4a2a');for(const [x,y] of[[-16,-12],[0,-18],[16,-12]]){C(x,y,9,'#7a5634');E(x,y+5,5,4,'#5a3a20');C(x-3,y-2,1.3,'#ffd76a');C(x+3,y-2,1.3,'#ffd76a');P([[x-8,y-6],[x-5,y-14],[x-2,y-7]],'#5a3a20');P([[x+8,y-6],[x+5,y-14],[x+2,y-7]],'#5a3a20');}
  for(const x of[-16,-6,6,16])R(x,18,5,12,'#5a3a20',2);g.restore();},
cr_niffler(){bg('#2a1f10','#4a3618');rays(50,50,'#ffd76a');g.save();g.translate(50,60);E(0,4,16,13,'#2a2a30');E(0,-6,10,9,'#2a2a30');E(0,-2,5,4,'#e8c8a0');C(-4,-9,1.4,'#fff');C(4,-9,1.4,'#fff');E(0,-3,2,1.4,'#e07aa0');g.restore();
  for(let i=0;i<9;i++)C(20+i*7,86-Math.sin(i)*4,3,'#ffd34d');T('ТАЛОН УКРАДЕН',50,20,6,'#ffd76a',900);},
cr_phoenix(){bg('#3a0d0a','#a0301a');rays(50,46,'#ffd76a',14);g.save();g.translate(50,50);E(0,0,8,14,'#ff6a20');C(0,-16,6,'#ff8a30');P([[4,-17],[10,-15],[4,-13]],'#ffd76a');P([[-6,-4],[-36,-20],[-10,8]],'#ff8a30');P([[6,-4],[36,-20],[10,8]],'#ff8a30');
  P([[-4,12],[0,36],[4,12]],'#ffd76a');g.restore();T('ВОСКРЕСНЕТ 7-ГО',50,88,6,'#fff3c4',900);},
cr_spider(){night('#07100a','#132418');g.save();g.translate(50,56);E(0,6,12,10,'#1a1a1a');C(0,-8,7,'#1a1a1a');for(let i=0;i<4;i++){L([[-8,0],[-22,-10+i*8],[-30,4+i*8]],'#1a1a1a',2);L([[8,0],[22,-10+i*8],[30,4+i*8]],'#1a1a1a',2);}
  for(const x of[-3,-1,1,3])C(x,-10,.9,'#ff4040');g.restore();L([[50,0],[50,40]],'#cfd8e6',.5);},
cr_thestral(){night('#1a2040','#3a3a6a');moon(80,18,8);g.save();g.translate(48,60);E(0,0,20,9,'#0a0a10');E(20,-14,6,9,'#0a0a10',-.5);C(22,-18,1.2,'#e0e8ff');P([[-4,-4],[-34,-34],[8,-6]],'#2a2a3a');for(const x of[-14,-6,8,14])R(x,6,2.4,18,'#0a0a10',1);
  for(let i=0;i<5;i++)L([[-14+i*6,-4],[-12+i*6,4]],'#3a3a4a',.6);g.restore();},
/* ---------- 25.12: места для крестража и новые места проведения (рисунки свои) ---------- */
mg_room(){bg('#2a2236','#4a3a56');for(let y=0;y<90;y+=10)for(let x=(y/10)%2*10-10;x<100;x+=20)R(x+1,y+1,18,8,'#3a3048',1);g.save();g.globalAlpha=.35;E(50,58,30,40,'#ffd76a');g.restore();
  R(34,34,32,52,'#6b4423',2);E(50,34,16,12,'#6b4423');R(37,36,26,48,'#8a5a30',2);E(50,36,13,9,'#8a5a30');C(58,62,2,'#ffd76a');sparks(50,18,16,'#ffd76a',10);R(0,86,100,14,'#1a1424');},
mg_chamber(){night('#04140c','#0a2a18');C(50,48,34,'#1f3a2a');C(50,48,30,'#2a4a36');for(let i=0;i<10;i++){const a=i/10*Math.PI*2;C(50+Math.cos(a)*26,48+Math.sin(a)*26,2.2,'#7ab08a');}
  g.save();g.lineCap='round';g.strokeStyle='#9ad0a0';g.lineWidth=5;g.beginPath();g.moveTo(40,70);g.bezierCurveTo(66,70,66,52,50,48);g.bezierCurveTo(34,44,36,28,58,28);g.stroke();g.restore();E(61,28,5,3.6,'#9ad0a0');C(62,27,.9,'#ff4040');L([[66,28],[70,28]],'#ff6060',.8);
  R(0,86,100,14,'#06100a');for(let i=0;i<10;i++)L([[i*11,92],[i*11+6,92]],'#2a6a4a',.6);},
mg_shack(){night('#141a30','#2a2a44');moon(80,16,7);P([[0,80],[40,66],[100,74],[100,100],[0,100]],'#1a2216');g.save();g.translate(48,58);g.rotate(-.08);R(-24,-14,48,30,'#4a3a2a',1);P([[-28,-14],[28,-14],[6,-36]],'#2e2418');
  R(-16,-6,10,9,'#1a1410');R(8,-6,10,9,'#1a1410');L([[-16,-6],[-6,3]],'#6a5a40',1);L([[8,3],[18,-6]],'#6a5a40',1);R(-4,2,8,14,'#2a1e14');for(let i=0;i<4;i++)L([[-24,-10+i*7],[24,-12+i*7]],'#3a2e20',.6);g.restore();T('УУУ!',80,44,6,'#cfd8ff',900);},
mg_cupboard(){bg('#efe2c4','#d6c49a');const pts=[[8,90]];for(let i=0;i<8;i++){pts.push([8+i*10,82-i*8]);pts.push([18+i*10,82-i*8]);}pts.push([92,90]);P(pts,'#8a5a30');for(let i=0;i<8;i++)R(8+i*10,82-i*8,10,2,'#a8743e');
  R(50,52,22,38,'#5a3418',2);R(52,54,18,34,'#6b4423',1);for(let r=0;r<2;r++)for(let k=0;k<3;k++)R(54+k*5,58+r*5,2.4,2.4,'#2a1408');C(67,72,1.4,'#c8a24a');R(0,90,100,10,'#7a6a4a');},
mg_cave(){night('#05080f','#0d1a26');P([[0,0],[100,0],[100,100],[82,100],[88,40],[66,16],[34,16],[12,40],[18,100],[0,100]],'#1a2028');R(18,70,64,30,'#0a2236');for(let i=0;i<4;i++)L([[22+i*14,80+i%2*6],[30+i*14,80+i%2*6]],'#2a5a7a',.7);
  E(50,70,14,4,'#3a3a44');g.save();g.globalAlpha=.35;C(50,58,16,'#5aff9a');g.restore();P([[42,60],[58,60],[55,68],[45,68]],'#c8d0d8');E(50,60,8,2,'#5aff9a');},
mg_burrow(){bg('#8ab8e8','#d8ecff');R(0,86,100,14,'#6a9a4a');[[28,72,44,16],[33,58,32,14],[27,46,36,12],[38,34,26,12],[35,24,20,10]].forEach(([x,y,w,h],i)=>{g.save();g.translate(x+w/2,y+h/2);g.rotate((i%2?1:-1)*.06);R(-w/2,-h/2,w,h,['#c87a4a','#a8603a','#d89a6a','#b87050','#c88a5a'][i],1);R(-w/2+3,-h/2+3,5,5,'#ffe9a8',1);if(i===0)R(w/2-12,-h/2+4,7,12,'#5a3418',1);g.restore();});
  P([[33,24],[57,24],[45,12]],'#7a3a2a');R(52,8,3,10,'#5a4a3a');for(let i=0;i<3;i++)C(56+i*4,6-i*1.5,1.6+i*.5,'#ffffffaa');},
mg_godric(){night('#0d1430','#2a2f5a');snow(30,7);R(0,80,100,20,'#e8eef8');R(38,46,24,34,'#5a5068',1);P([[36,46],[64,46],[50,32]],'#3a3450');R(46,18,8,16,'#5a5068');P([[45,18],[55,18],[50,8]],'#3a3450');R(47,58,6,10,'#ffd76a',3);
  for(const x of[8,76]){R(x,60,16,20,'#4a4058',1);P([[x-2,60],[x+18,60],[x+8,50]],'#2e283e');R(x+5,66,5,5,'#ffd76a');}},
mg_goblet(){night('#140a24','#2a1440');g.save();g.globalAlpha=.3;C(50,30,26,'#5aa8ff');g.restore();for(let i=0;i<6;i++)E(44+i*2.4,30-i*3,6-i*.7,9-i,i%2?'#7ac8ff':'#3a7aff');
  P([[34,40],[66,40],[60,58],[40,58]],'#8a7a6a');E(50,40,16,4,'#a8988a');R(47,58,6,18,'#7a6a5a');E(50,78,14,4,'#6a5a4a');for(let i=0;i<4;i++)C(40+i*7,48,1.4,'#ffd76a');R(0,86,100,14,'#1a1030');},
/* ---------- 25.12: знаки факультетов и школ, свои рисунки, без гербов ---------- */
an_castle(){medal('#3a2a7a','#140c3a','#e0b04a',()=>{for(let i=0;i<9;i++)C(18+(i*37)%64,18+(i*23)%28,.9,'#fff3c4');moon(70,28,6);castle(76,'#c8b8f0');R(0,76,100,24,'#2a2060');});},
an_lion(){medal('#c8323a','#6e1219','#e0b04a',()=>{const p=[];for(let i=0;i<36;i++){const a=i/36*Math.PI*2,r=i%2?25:33;p.push([50+Math.cos(a)*r,52+Math.sin(a)*r]);}P(p,'#e0a03a');
  C(36,35,6,'#f2c66a');C(64,35,6,'#f2c66a');C(36,35,3,'#a8601a');C(64,35,3,'#a8601a');E(50,54,17,19,'#f6d27a');E(50,63,9,7,'#fbe3a8');C(43,49,2.3,'#3a1a0a');C(57,49,2.3,'#3a1a0a');
  P([[46,57],[54,57],[50,62]],'#7a3a1a');L([[50,62],[50,65],[45,68]],'#7a3a1a',1.4);L([[50,65],[55,68]],'#7a3a1a',1.4);});},
an_eagle(){medal('#3a64c0','#122a66','#c8904a',()=>{const B='#e0aa70';P([[50,42],[16,28],[22,40],[12,42],[22,50],[14,55],[30,58],[44,58]],B);P([[50,42],[84,28],[78,40],[88,42],[78,50],[86,55],[70,58],[56,58]],B);
  E(50,54,9,15,B);C(50,35,7.5,B);P([[55,33],[64,36],[55,39]],'#f6d27a');C(52.5,33,1.5,'#122a66');P([[43,66],[50,80],[57,66]],B);for(let i=0;i<3;i++){L([[22+i*4,46],[30+i*4,52]],'#a8743e',.8);L([[78-i*4,46],[70-i*4,52]],'#a8743e',.8);}});},
an_badger(){medal('#f0c43a','#b0880a','#2b2b2b',()=>{C(29,36,6.5,'#2b2b2b');C(71,36,6.5,'#2b2b2b');C(29,36,3,'#f4f1e6');C(71,36,3,'#f4f1e6');E(50,55,25,23,'#2b2b2b');
  P([[45,31],[55,31],[58,74],[50,80],[42,74]],'#f4f1e6');E(31,65,8,6,'#f4f1e6');E(69,65,8,6,'#f4f1e6');C(40,52,2.8,'#f4f1e6');C(60,52,2.8,'#f4f1e6');C(40,52,1.5,'#111');C(60,52,1.5,'#111');E(50,77,4.2,3,'#111');});},
an_snake(){medal('#2a8a54','#0c3a22','#c4cbd2',()=>{g.save();g.lineCap='round';g.strokeStyle='#d8dee4';g.lineWidth=10;g.beginPath();g.moveTo(30,78);g.bezierCurveTo(72,82,74,58,50,54);g.bezierCurveTo(26,50,28,28,58,28);g.stroke();
  g.lineWidth=3;g.strokeStyle='#8a949e';g.setLineDash([2,4]);g.stroke();g.setLineDash([]);g.restore();E(62,28,8.5,6.5,'#d8dee4');C(64.5,26,1.5,'#0c3a22');L([[70,29],[76,30]],'#e04040',1.1);L([[76,30],[79,27.5]],'#e04040',.9);L([[76,30],[79,32.5]],'#e04040',.9);});},
an_beaux(){medal('#7aa8e8','#2a4a8a','#e8d8a8',()=>{P([[50,26],[36,52],[50,46],[64,52]],'#fff6e0');R(36,52,28,18,'#f4ead0',3);for(let i=0;i<3;i++)R(40+i*8,56,4,10,'#9ab8e8',2);C(42,74,4,'#c8a24a');C(58,74,4,'#c8a24a');for(const [x,y] of[[24,30],[76,30],[50,16]])C(x,y,1.6,'#fff6e0');});},
an_durm(){medal('#a8402a','#4a1a10','#c8b8a0',()=>{P([[24,58],[76,58],[68,70],[32,70]],'#3a2414');R(48.5,22,3,36,'#3a2414');P([[52,24],[72,42],[52,44]],'#e8e0d0');P([[48,28],[32,44],[48,46]],'#d8d0c0');for(let i=0;i<4;i++)L([[22+i*16,76],[30+i*16,76]],'#e8e0d0',1.2);});},
an_ilver(){medal('#2a5a8a','#0c2238','#d8c08a',()=>{g.save();g.strokeStyle='#f2e2b0';g.lineWidth=4;for(let k=0;k<4;k++){g.save();g.translate(50,50);g.rotate(k*Math.PI/2);g.beginPath();g.ellipse(0,-12,9,15,0,0,Math.PI*2);g.stroke();g.restore();}g.restore();C(50,50,4,'#f2e2b0');});},
an_castelo(){medal('#2a9a4a','#0c4a20','#f2d04a',()=>{for(let i=0;i<5;i++){g.save();g.translate(50,74);g.rotate(-1+i*.5);E(0,-22,6,20,'#1a6a30');g.restore();}E(50,44,9,12,'#e84a2a');C(50,32,7,'#e84a2a');P([[55,30],[62,34],[55,36]],'#f2d04a');C(52,30,1.4,'#111');P([[44,48],[34,64],[48,54]],'#3a7aff');P([[46,54],[50,70],[54,54]],'#f2d04a');});},
an_mahou(){medal('#2aa88a','#0c4a3a','#f2b8c8',()=>{R(24,72,52,6,'#0c3a2a');P([[50,22],[30,40],[70,40]],'#0c3a2a');R(34,40,32,6,'#3a2a20');P([[50,46],[34,58],[66,58]],'#0c3a2a');R(38,58,24,14,'#3a2a20');for(const [x,y] of[[22,30],[78,34],[28,56],[74,60],[50,16]]){for(let i=0;i<5;i++){const a=i/5*Math.PI*2;C(x+Math.cos(a)*2.6,y+Math.sin(a)*2.6,2,'#f8c8d8');}C(x,y,1.2,'#f2d04a');}});},
an_uagadou(){medal('#d8902a','#6a3a0a','#f2e2b0',()=>{C(66,30,9,'#f6e6b8');C(70,27,7.6,'#a86414');P([[14,80],[40,40],[56,62],[66,50],[90,80]],'#5a2a0a');P([[34,50],[40,40],[46,50]],'#f6e6b8');for(let i=0;i<5;i++)C(24+i*12,86,1.6,'#f6e6b8');});},
/* ---------- школы ---------- */
mg_beaux(){bg('#7fb0e8','#d8e8ff');for(let i=0;i<4;i++)E(16+i*24,22-i%2*4,10,4,'#ffffffcc');R(20,46,60,40,'#f4eee6',1);[[20,34,12],[44,26,12],[68,34,12]].forEach(([x,y,w])=>{R(x,y,w,52,'#f8f2ea');P([[x-1,y],[x+w+1,y],[x+w/2,y-10]],'#7a9ad8');});
  for(let i=0;i<6;i++)R(26+i*9,60,4,10,'#a8c8ff',2);R(0,86,100,14,'#9ad08a');g.save();g.translate(78,16);R(-8,-3,16,7,'#6a9ad8',2);P([[-8,-3],[-14,-8],[-6,-3]],'#fff');P([[8,-3],[14,-8],[6,-3]],'#fff');g.restore();},
mg_durm(){night('#0d1a2a','#1a3048');P([[0,60],[22,30],[38,52],[56,24],[78,50],[100,32],[100,70],[0,70]],'#2a3a4a');R(0,66,100,34,'#16304a');for(let i=0;i<8;i++)L([[i*13,74+i%2*4],[i*13+8,74+i%2*4]],'#3a6a8a',.8);
  g.save();g.translate(50,70);P([[-24,0],[24,0],[18,8],[-18,8]],'#3a2414');R(-1,-28,2,28,'#3a2414');P([[1,-26],[16,-12],[1,-10]],'#cfd8e6');g.restore();snow(30,4);},
/* ---------- еда и одежда ---------- */
dm_butterbeer(){bg('#4a2a14','#7a4a20');rays(50,46,'#ffd76a');R(34,30,32,48,'#e0a030',3);R(34,26,32,10,'#fff3d6',4);R(66,40,10,24,'#00000000');A(66,52,9,-1.4,1.4,'#c8901a',3);T('СЛИВОЧНОЕ',50,86,6,'#fff3d6',900);},
dm_frog(){bg('#3a2a5a','#6a4a9a');rays(50,50,'#ffd76a');P([[30,40],[70,40],[76,70],[24,70]],'#c8a24a');g.save();g.translate(50,56);E(0,0,14,9,'#5a3418');C(-6,-8,3,'#5a3418');C(6,-8,3,'#5a3418');C(-6,-9,1,'#fff');C(6,-9,1,'#fff');g.restore();},
dm_beans(){bg('#fff3d6','#ffd9a0');const r=rnd(5);for(let i=0;i<22;i++){E(14+r()*72,20+r()*60,4,2.6,['#e84','#5c5','#fd4','#a5f','#f6a','#5af','#964'][i%7],r()*3);}T('ВКУС: ШПИНАТ?',50,90,6,'#7a4a20',900);},
om_cloak(){night('#151a36','#2a2350');hanger(50,22,'#c8a24a');g.save();g.globalAlpha=.35;P([[30,30],[70,30],[80,90],[20,90]],'#cfd8ff');g.restore();T('ВАС ТУТ НЕТ',50,62,6,'#fff3c4',900);},
om_scarf(){bg('#f3ead2','#e0d4b0');for(let i=0;i<8;i++)R(38,10+i*10,24,10,i%2?'#b3262e':'#e0b432');R(38,84,24,4,'#b3262e');for(let i=0;i<6;i++)L([[40+i*4,88],[40+i*4,96]],'#b3262e',1.2);},
dm_pumpkin(){bg('#f6e6c4','#ecc98a');R(36,26,26,56,'#ffffffaa',4);R(38,40,22,40,'#f08a2a',3);E(49,40,11,3,'#ffb45a');E(72,74,12,10,'#e8762a');L([[66,68],[66,80]],'#c8601a',1.2);L([[72,64],[72,84]],'#c8601a',1.2);L([[78,68],[78,80]],'#c8601a',1.2);R(71,60,2.4,6,'#4a7a2a',1);T('ТЫКВЕННЫЙ',50,92,6,'#7a3a10',900);},
dm_rockcake(){bg('#efe4d0','#d8c8a8');plate(72,34);E(50,60,22,14,'#a8763a');E(40,54,9,7,'#b8864a');E(60,55,10,7,'#9a6a32');[[42,58],[52,52],[58,62],[46,64],[63,57]].forEach(([x,y])=>C(x,y,1.6,'#4a2a14'));L([[66,40],[72,34]],'#8a8a8a',1.4);L([[70,44],[78,40]],'#8a8a8a',1.4);T('КАМЕННЫЙ КЕКС',50,90,6,'#6b4423',900);},
dm_cauldron(){bg('#2a1f4a','#4a3a7a');E(50,78,26,5,'#00000044');R(26,46,48,30,'#1a1410',12);E(50,46,24,6,'#2a2420');E(50,46,21,4.6,'#7ad86a');for(let i=0;i<5;i++)C(36+i*7,40-(i%2)*6,2.4,'#9af08a');A(50,40,30,Math.PI*1.15,Math.PI*1.85,'#c8a24a',2);T('КЕКС-КОТЕЛОК',50,90,6,'#ffe9a8',900);},
om_sweater(){bg('#f3ead2','#e0d4b0');P([[30,22],[70,22],[86,40],[78,48],[70,42],[70,88],[30,88],[30,42],[22,48],[14,40]],'#a8262e');R(30,80,40,8,'#8a1e24');T('Д',50,56,26,'#f2d36a',900);L([[42,22],[50,30],[58,22]],'#8a1e24',2);},
om_sock(){bg('#e8f0f6','#c8d8e6');sock(56,54,3.2,'#f4f4f0');R(43.4,16,22.2,6,'#5a7ab0',1);for(let i=0;i<3;i++)R(43.4,26+i*7,22.2,2.6,'#5a7ab0');T('СВОБОДЕН',50,92,6,'#3a4a6a',900);},
om_hat(){night('#2a2a5a','#4a3a7a');hat(50,52,2.2,'#3a2a1a');C(44,46,1.6,'#1a1410');C(54,44,1.6,'#1a1410');L([[42,52],[48,54],[54,51]],'#1a1410',1.4);T('«ГРИФ… ОЙ»',50,88,6,'#ffe9a8',900);},
om_robe(){night('#2a2a5a','#4a3a7a');hanger(50,22,'#c8a24a');P([[34,30],[66,30],[78,90],[22,90]],'#0d0a22');P([[44,30],[50,46],[56,30]],'#e0b432');hat(50,18,.8,'#1a1440');}
};
function draw(canvas,id,meta){const c=canvas.getContext('2d');const s=canvas.width/100;g=c;CL=!!(meta&&meta.clean);c.save();c.setTransform(s,0,0,s,0,0);c.clearRect(0,0,100,100);
  try{ART[id](meta);}catch(e){R(0,0,100,100,'#1c2246');}c.restore();g=null;}
const base=root.GR_PLACE_ART;
root.GR_PLACE_ART=function(canvas,id,meta){if(id&&ART[id])return draw(canvas,id,meta);if(base)return base(canvas,id,meta);};
root.GR_MAGIC_ART_IDS=Object.keys(ART);
/* 25.12: рисует картинку прямо в чужой холст (пропуск, кнопки): заполняет рамку, лишнее обрезает. bare: знак без медальона */
root.GR_MAGIC_DRAW=function(ctx,id,x,y,w,h,opt){if(!ART[id])return false;const s=Math.max(w,h)/100;const pg=g,pc=CL,pm=MB;g=ctx;CL=true;MB=!!(opt&&opt.bare);
  ctx.save();ctx.beginPath();ctx.rect(x,y,w,h);ctx.clip();ctx.translate(x+(w-100*s)/2,y+(h-100*s)/2);ctx.scale(s,s);try{ART[id](opt||{});}catch(e){}ctx.restore();g=pg;CL=pc;MB=pm;return true;};
const SRC={};root.GR_MAGIC_SRC=function(id,w,h){const k=id+'|'+w+'x'+h;if(SRC[k])return SRC[k];if(!ART[id]||typeof document==='undefined')return '';const c=document.createElement('canvas');c.width=w;c.height=h;root.GR_MAGIC_DRAW(c.getContext('2d'),id,0,0,w,h);try{SRC[k]=c.toDataURL('image/png');}catch(e){SRC[k]='';}return SRC[k];};
})(typeof window!=='undefined'?window:globalThis);
