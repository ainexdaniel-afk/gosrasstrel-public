/* Госрасстрел — картинки для заданий подготовки: блюдо, наряд, музыка, могила, тир.
   Всё рисуется кодом на canvas, без чужих картинок, логотипов и персонажей. Поле 100×100.
   Подключается после weapons-art.js: id с префиксами pd_ po_ pm_ pg_ pa_ рисует этот файл. */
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
/* 27.12: пластинки для задания «Музыка Госрасстрела» (как обложки в разделе музыки) */
function rec(c0,c1,top,bot,warm,seed){bg(c0,c1);const r=rnd(seed);for(let i=0;i<46;i++){g.save();g.globalAlpha=.3+r()*.6;C(r()*100,r()*70,r()<.85?.5+r()*.6:1.2,'#ffffff');g.restore();}
  g.save();const gl=g.createRadialGradient(24,12,2,24,12,60);gl.addColorStop(0,warm?'rgba(255,214,140,.5)':'rgba(255,255,255,.35)');gl.addColorStop(1,'rgba(255,255,255,0)');R(0,0,100,100,gl);g.restore();
  C(70,74,26,'#0b0b10');for(let k=1;k<6;k++)A(70,74,26-k*3.6,0,Math.PI*2,'#ffffff14',.6);C(70,74,8,warm?'#c9252c':'#ffcf6e');C(70,74,1.4,'#0b0b10');
  TF(top,50,22,12,warm?'#ffe2a8':'#fff6e2',88,900);TF(bot,30,44,warm?9:16,warm?'#ffb43c':'#ffcf6e',56,900);}
const ART={
/* ---------- блюдо ---------- */
pd_caviar(){bg('#ffe9c7','#f6c98a');rays(50,50,'#ffffff');plate(74,34);
  for(let k=0;k<3;k++){const x=30+k*20;g.save();g.translate(x,62-k*2);g.rotate(-.06+k*.06);R(-11,-6,22,10,'#e7c48a',3);R(-11,-6,22,3,'#f6e0b0',2);R(-10,-8,20,3,'#fff3c6',1.5);
    const r=rnd(k+4);for(let i=0;i<(k===1?1:9);i++)C(-8+r()*16,-8+r()*1.5,k===1?2.2:1.3,'#e8501f');g.restore();}
  T('1 икринка',50,22,7,'#8a4a12',900);T('на талон',50,31,5.5,'#8a4a12',700);},
pd_pelmeni(){bg('#dfe9f5','#b9cde4');E(50,72,34,12,'#00000015');E(50,64,34,12,'#ffffff');E(50,62,30,9,'#f4f7fb');
  const r=rnd(11);for(let i=0;i<14;i++){const x=28+r()*44,y=55+r()*12;g.save();g.translate(x,y);g.rotate(r()*3);E(0,0,6,4,'#f4ead6');E(0,-1,5,2.5,'#fffaf0');g.restore();}
  for(let i=0;i<4;i++){const x=34+i*8,y=62;E(x,y,4,3,'#efe2c8');}
  R(18,14,28,30,'#2f6fbf',3);R(18,14,28,8,'#c8102e',[3,3,0,0]);TF('ПЕЛЬМЕНИ',32,18.2,4.4,'#ffffff',24);E(32,32,9,6,'#f4ead6');TF('1 кг',32,40,4.5,'#ffffff',20);
  L([[60,26],[70,20],[80,26]],'#ffffffaa',1);L([[64,32],[72,27],[82,32]],'#ffffffaa',1);},
pd_doshirak(){bg('#ffe066','#ffb347');rays(50,40,'#ffffff');R(26,40,48,44,'#c8102e',4);R(26,40,48,10,'#9c0c23',[4,4,0,0]);
  E(50,40,24,6,'#fff3d6');for(let i=0;i<7;i++)A(36+i*4.5,40,3,Math.PI,0,'#f2c46a',1.2);C(58,38,2.4,'#7dbf4a');C(44,39,2,'#e8501f');
  TF('3 МИНУТЫ',50,64,8,'#ffffff',44);L([[34,20],[40,10]],'#c79a5a',1.6);L([[40,22],[47,12]],'#c79a5a',1.6);
  L([[56,30],[54,22],[58,16]],'#ffffffcc',1.2);L([[62,30],[60,22],[64,16]],'#ffffffcc',1.2);},
pd_kompot(){bg('#e9eef5','#c7d3e2');table(76,'#9aa6b8');
  g.save();g.globalAlpha=.9;P([[34,30],[66,30],[62,80],[38,80]],'#e7f1fb');g.restore();P([[35.5,44],[64.5,44],[61.6,78],[38.4,78]],'#d98c5f');
  P([[35.5,44],[64.5,44],[64.2,47],[35.8,47]],'#efb58f');C(50,74,3.2,'#7a1f3a');C(49,73,1,'#ffffff88');L([[34,30],[38,80],[62,80],[66,30]],'#ffffffcc',1);
  TF('ЯГОДА ОДНА',50,18,7,'#12284a',70);T('на всю очередь',50,26,4.6,'#5b6577',700);},
pd_bread(){bg('#7ec8a0','#3f9a6a');E(42,72,30,10,'#c9d6e6');R(12,60,60,12,'#aebfd4',4);E(42,60,30,8,'#f4f0e2');E(42,60,26,6,'#efe6c9');
  g.save();g.translate(66,44);g.rotate(.5);R(-9,-14,18,26,'#e7b973',4);R(-7,-12,14,22,'#f8e4b8',3);R(-9,6,18,8,'#e9e2b0',2);g.restore();
  C(56,66,1.6,'#f5e9a8');C(60,70,1.3,'#f5e9a8');T('ТРЕНД 2026',50,16,7,'#c8102e',900);},
pd_leftovers(){bg('#25324a','#151d2c');table(66,'#7b5233');E(26,74,15,5,'#ffffff');E(26,73,11,3.5,'#e9edf2');
  R(18,66,16,6,'#c8a24a',1.5);for(let i=0;i<4;i++)E(21+i*3.6,68.5,1.6,.9,'#8a6a2a',.4);
  R(46,52,14,18,'#7dbf4a',2);R(46,52,14,4,'#c9d1da',1);T('½',53,62,6,'#ffffff',900);C(51,66,1.4,'#a8d86a');
  g.save();g.translate(76,64);E(0,8,10,3,'#ffffff');R(-1,-16,2,20,'#e7f1fb');E(0,-18,6,4,'#e7f1fb');g.restore();
  T('...и надежда',50,24,8,'#ffd34d',800);for(let i=0;i<14;i++)C((i*37)%100,(i*23)%40+4,.6,'#ffffff88');},
pd_meatballs(){bg('#1f5bb5','#123a7a');R(0,70,100,30,'#f5d33b');plate(70,34);
  const r=rnd(7);for(let i=0;i<9;i++){const x=34+(i%3)*10+r()*3,y=56+Math.floor(i/3)*5+r()*2;C(x,y,4.4,'#8a4f2a');C(x-1.2,y-1.4,1.4,'#b8774a');}
  for(let i=0;i<5;i++)C(64+r()*8,62+r()*6,1.6,'#c8102e');R(60,58,14,10,'#e4d6b8',3);
  T('ПРОЙДИТЕ',50,16,6,'#ffffff',800);T('ВСЕ СПАЛЬНИ',50,25,7,'#f5d33b',900);L([[18,40],[30,40],[30,34]],'#ffffff99',1);L([[70,34],[82,34],[82,42]],'#ffffff99',1);},
pd_burger(){bg('#ff9f3a','#d9481f');rays(50,50,'#ffe066');E(50,40,26,14,'#e5a447');for(let i=0;i<8;i++)E(38+i*3.4,34+Math.sin(i)*2,.9,.5,'#fff3c6');
  R(22,46,56,5,'#7dbf4a',2);R(23,50,54,8,'#6b3a1e',3);R(22,56,56,4,'#ffd34d',1);R(24,59,52,7,'#6b3a1e',3);E(50,68,27,5,'#e5a447');
  stamp(50,84,15,'ТОТ САМЫЙ','#ffffff',-.08);},
pd_latte(){bg('#f6ead8','#e7c9a6');R(34,30,32,54,'#ffffff',3);P([[32,30],[68,30],[66,24],[34,24]],'#f0f0f0');R(36,18,28,6,'#ffffff',2);
  R(34,46,32,18,'#e78a3a');TF('ДАНЫИЛ',50,55,6.5,'#ffffff',28);C(50,40,3,'#f2b36b');L([[46,40],[54,40]],'#7dbf4a',1);
  T('с ошибкой, зато ваш',50,92,5,'#6b4a2a',700);L([[70,24],[74,16]],'#ffffffcc',1.2);L([[74,26],[78,18]],'#ffffffcc',1.2);},
pd_parmesan(){bg('#e7e2f2','#c9c0de');R(14,80,72,4,'#8a7aa6');R(20,40,60,40,'#ffffff55',2);L([[20,40],[20,80],[80,80],[80,40],[20,40]],'#8a7aa6',1.2);
  P([[30,74],[70,74],[70,60],[40,50]],'#f2d483');P([[40,50],[70,60],[70,64],[40,54]],'#e5bf5c');for(let i=0;i<6;i++)C(46+i*4,66,.9,'#d9a83a');
  R(34,22,32,10,'#ffffff',2);TF('ЭКСПОНАТ 2013',50,27,5,'#12284a',30);L([[24,40],[24,32]],'#8a7aa6',1);L([[76,40],[76,32]],'#8a7aa6',1);},
pd_jamon(){bg('#f3e1cf','#d8b48f');L([[50,8],[50,22]],'#6b4a2a',1);C(50,22,2,'#6b4a2a');
  P([[44,24],[56,24],[70,70],[60,86],[40,86],[32,70]],'#a8362f');P([[46,26],[54,26],[66,70],[58,82],[42,82],[36,70]],'#c75a4a');
  for(let i=0;i<4;i++)L([[40+i*5,40+i*8],[50+i*5,46+i*8]],'#f2d9c4',1.2);R(46,18,8,6,'#f2e2c8',1);
  T('теперь висит ипотека',50,93,5,'#6b3a1e',800);},
pd_salmon(){bg('#7ec8f0','#2f6fbf');R(0,74,100,26,'#245a9e');for(let i=0;i<6;i++)A(10+i*18,76,6,Math.PI,0,'#ffffff55',1);
  g.save();g.translate(50,50);g.scale(-1,1);E(0,0,26,10,'#f08a5d');E(4,-2,18,5,'#f6b08a');P([[22,0],[34,-9],[34,9]],'#e06a3e');C(-16,-2,2,'#12284a');g.restore();
  L([[22,36],[14,30]],'#ffffffaa',1);L([[22,44],[12,44]],'#ffffffaa',1);L([[22,52],[14,58]],'#ffffffaa',1);
  T('НАЗАД',50,18,8,'#ffffff',900);T('в Норвегию, 2014',50,26,4.8,'#e6f3ff',700);},
pd_caprese(){bg('#2f8f4a','#1d5e31');plate(70,36);for(let i=0;i<5;i++){const a=-2.4+i*.6,x=50+Math.cos(a)*22,y=62+Math.sin(a)*8+6;
    C(x,y,6,'#d93a2f');C(x+5,y+2,5.5,'#fbfaf2');}E(46,66,3,1.6,'#3a9a4a',.4);E(60,64,3,1.6,'#3a9a4a',-.4);
  R(28,18,44,14,'#ffffff',3);TF('АДЫГЕЙСКИЙ ОБИЖЕН',50,25,5,'#2f8f4a',40);},
/* ---------- наряд ---------- */
po_sweater(){bg('#1f5e3a','#123b24');snow(22,4);hanger(50,22);P([[30,32],[70,32],[86,56],[78,62],[72,52],[72,86],[28,86],[28,52],[22,62],[14,56]],'#c8102e');
  R(28,48,44,8,'#ffffff');for(let i=0;i<7;i++)P([[30+i*6,48],[33+i*6,52],[30+i*6,56]],'#1f5e3a');
  for(let k=0;k<2;k++){const x=40+k*20;C(x,68,3.4,'#8a5a3b');E(x,73,4,3,'#8a5a3b');L([[x-2,65],[x-4,60]],'#8a5a3b',.9);L([[x+2,65],[x+4,60]],'#8a5a3b',.9);}
  R(28,80,44,6,'#ffffff');},
po_ded(){bg('#3a6fd8','#173a85');snow(30,6);hanger(50,20,'#ffffff');P([[32,30],[68,30],[80,90],[20,90]],'#c8102e');R(46,30,8,60,'#ffffff');R(20,84,60,6,'#ffffff',2);R(26,58,48,5,'#ffd34d');
  P([[36,30],[64,30],[62,44],[56,52],[50,56],[44,52],[38,44]],'#ffffff');for(let i=0;i<5;i++)C(39+i*5.5,44+(i%2)*3,3,'#ffffff');T('БОРОДА ПО ГОСТУ',50,95.5,5,'#ffffff',900);},
po_treniki(){bg('#d9e2ec','#aab9cc');R(0,80,100,20,'#7c8aa0');
  P([[32,14],[68,14],[72,62],[58,62],[50,30],[42,62],[28,62]],'#2a3a6b');L([[34,16],[30,60]],'#ffffff',1.4);L([[66,16],[70,60]],'#ffffff',1.4);R(32,14,36,4,'#1d2a52');
  E(36,82,11,4,'#3a9ad8');E(64,82,11,4,'#3a9ad8');R(30,79,12,2.4,'#ffffff');R(58,79,12,2.4,'#ffffff');
  R(76,30,12,20,'#e7b973',3);T('ХЛЕБ',82,40,3.6,'#7a4a24',900);},
po_halat(){bg('#ffd6e7','#f7a8c7');P([[30,22],[70,22],[80,90],[20,90]],'#ff8fb8');P([[44,22],[56,22],[62,60],[50,90],[38,60]],'#ffb3cf');R(24,56,52,4,'#e0558a');
  for(let i=0;i<5;i++){const x=34+i*8;R(x-3,8,6,10,['#5ad1ff','#ffd34d','#7dff9a','#ff9ad5','#ffffff'][i],3);}
  for(let i=0;i<20;i++)C((i*41)%100,(i*29)%100,.6,'#ffffffaa');T('100%',82,30,7,'#c8102e',900);},
po_puhovik(){bg('#bfe2f7','#8fc3e6');snow(40,9);hanger(50,16);
  for(let i=0;i<6;i++){R(26,26+i*10,48,11,i%2?'#2a3a6b':'#34478a',5);}R(14,30,14,46,'#2a3a6b',6);R(72,30,14,46,'#2a3a6b',6);L([[50,26],[50,84]],'#c9d1da',1.2);
  C(50,22,6,'#7a8aa6');T('-30°',82,14,6,'#12284a',900);},
po_garland(){bg('#1a1430','#0b0818');P([[34,40],[66,40],[74,94],[26,94]],'#3a4a6b');C(50,30,10,'#2a3a5b');
  const cs=['#ff5a5a','#ffd34d','#5ad1ff','#7dff9a','#ff9ad5'];g.beginPath();g.moveTo(32,40);g.quadraticCurveTo(50,56,68,40);g.strokeStyle='#2f3a2f';g.lineWidth=1;g.stroke();
  for(let i=0;i<9;i++){const t=i/8,x=32+t*36,y=40+Math.sin(t*Math.PI)*8;C(x,y+2,2.4,cs[i%5]);g.save();g.globalAlpha=.25;C(x,y+2,6,cs[i%5]);g.restore();}
  T('ПАНИКА',50,14,8,'#ff5a5a',900);},
po_naked(){bg('#3a1d5a','#1a0d2e');rays(50,40,'#ff9ad5');hanger(50,26,'#ffd34d');
  g.save();g.globalAlpha=.9;R(46,38,8,4,'#ff9ad5',2);g.restore();for(let i=0;i<12;i++){const a=i/12*7;C(50+Math.cos(a)*16,46+Math.sin(a)*10,.8,'#ffd34d');}
  R(30,64,40,16,'#ffffff',2);TF('ПОЧТИ НИЧЕГО',50,70,5,'#3a1d5a',34);T('извинения отдельно',50,76.5,3.8,'#7a4a9a',700);},
po_balenciaga(){bg('#111111','#2a2a2a');rays(50,50,'#ffffff',10);sock(56,62,2.2,'#e9e9e9');R(34,26,22,6.6,'#111111');
  R(24,82,52,8,'#ffffff');TF('ОДИН. ЗАТО БРЕНДОВЫЙ',50,86,4.2,'#111111',48);T('€ € €',76,22,7,'#ffd34d',900);},
po_dress(){bg('#f2f2f2','#d9d9d9');R(0,0,50,100,'#e7e3d6');R(50,0,50,100,'#1d2f6b');
  g.save();g.beginPath();g.rect(0,0,50,100);g.clip();P([[40,18],[60,18],[64,40],[78,90],[22,90],[36,40]],'#f4ecd8');for(let i=0;i<5;i++)R(30,44+i*9,40,3.4,'#c9a43a');g.restore();
  g.save();g.beginPath();g.rect(50,0,50,100);g.clip();P([[40,18],[60,18],[64,40],[78,90],[22,90],[36,40]],'#3657b8');for(let i=0;i<5;i++)R(30,44+i*9,40,3.4,'#111111');g.restore();
  hanger(50,14,'#5b6577');T('?',50,96,6,'#c8102e',900);},
po_shaman(){bg('#2a1208','#120804');for(let i=0;i<7;i++){const x=24+i*9;P([[x-5,90],[x,60+(i%3)*6],[x+5,90]],i%2?'#ff7a1a':'#ffb31a');}
  P([[36,18],[64,18],[66,30],[60,80],[52,80],[50,36],[48,80],[40,80],[34,30]],'#1a1a1a');R(36,18,28,4,'#333333');L([[42,24],[58,24]],'#555555',.8);
  T('23 ИЮЛЯ',50,10,6,'#ffb31a',900);},
po_mail(){bg('#e6d7a8','#b89a52');hanger(50,18,'#6b5a2a');P([[30,28],[70,28],[82,52],[74,56],[70,46],[70,86],[30,86],[30,46],[26,56],[18,52]],'#a7adb8');
  for(let y=30;y<86;y+=3.4)for(let x=30+((y/3.4)%2)*1.7;x<70;x+=3.4)A(x,y,1.3,0,Math.PI*2,'#7d8494',.6);
  T('НЕ ЗАЩИЩАЕТ',50,94,5,'#5a4a1a',900);},
po_kitten(){bg('#ffd6e7','#f4a6c6');P([[34,30],[66,30],[70,70],[30,70]],'#b8c2d0');P([[38,34],[62,34],[64,64],[36,64]],'#d5dce6');R(30,70,40,8,'#9aa6b8',2);
  L([[48,40],[52,40],[50,60]],'#9aa6b8',1.2);g.save();g.translate(74,52);g.rotate(.4);R(-1.2,-28,2.4,30,'#e8eef6');R(-5,2,10,2.4,'#c9a43a');R(-1.2,4,2.4,6,'#6b4a2a');g.restore();
  P([[42,22],[50,26],[42,30]],'#ff4f9a');P([[58,22],[50,26],[58,30]],'#ff4f9a');C(50,26,2,'#e0347a');T('БАНТИК ОБЯЗАТЕЛЕН',50,90,4.6,'#a01f5a',900);},
po_boots(){bg('#3a2a5a','#1f1533');R(0,82,100,18,'#2a1d40');for(let k=0;k<2;k++){const x=20+k*36;
    R(x,36,13,34,'#7a3a1f',2);R(x-1,34,15,6,'#5a2a14',2);g.beginPath();g.moveTo(x,66);g.lineTo(x,80);g.lineTo(x+30,80);g.quadraticCurveTo(x+38,80,x+38,70);g.quadraticCurveTo(x+34,74,x+28,70);g.quadraticCurveTo(x+18,64,x+13,66);g.closePath();g.fillStyle='#7a3a1f';g.fill();
    C(x+38,68,2,'#c9a43a');L([[x,74],[x+30,76]],'#c9a43a',.8);}
  T('ОСТРЫЕ, КАК',50,14,6,'#ffd34d',900);T('КЛЮЧЕВАЯ СТАВКА',50,23,6,'#ffd34d',900);},
po_ushanka(){bg('#c9e4f7','#93bfe0');snow(36,12);E(50,54,28,22,'#6b4a2a');R(26,46,48,12,'#8a6a4a',6);
  E(28,66,8,14,'#6b4a2a');E(72,66,8,14,'#6b4a2a');L([[28,78],[50,84],[72,78]],'#3a2a1a',1);C(50,40,4,'#c8102e');
  T('новости не слышны',50,94,5,'#12284a',800);},
po_snowflake(){bg('#dff1ff','#a9d6f7');P([[36,34],[64,34],[78,76],[22,76]],'#ffffff');for(let i=0;i<16;i++){const a=i/16*7;C(50+Math.cos(a)*24,76,1.4,'#bfe0f7');}
  L([[30,76],[24,82]],'#ffffff',2);L([[70,76],[76,82]],'#ffffff',2);g.save();g.translate(50,20);for(let i=0;i<6;i++){g.rotate(Math.PI/3);L([[0,0],[0,-11]],'#5ab0e8',1.6);L([[0,-6],[3,-9]],'#5ab0e8',1);L([[0,-6],[-3,-9]],'#5ab0e8',1);}g.restore();
  T('НАЛЕЗ',50,90,7,'#2f6fbf',900);},
po_tag(){bg('#2a2f3a','#151821');hanger(50,18,'#9aa6b8');P([[30,28],[50,40],[70,28],[80,86],[20,86]],'#3a4a6b');P([[44,32],[50,40],[56,32],[52,86],[48,86]],'#f2f2f2');
  L([[60,40],[72,52]],'#ffd34d',.8);g.save();g.translate(74,58);g.rotate(.3);R(-7,-4,14,14,'#ffd34d',1.5);T('ВЕРНЁМ',0,3,3,'#3a2a00',900);g.restore();},
po_courier(){bg('#ffcc33','#f29a1a');P([[30,28],[70,28],[74,86],[26,86]],'#2f8f4a');P([[44,28],[56,28],[54,86],[46,86]],'#1d5e31');R(26,58,48,4,'#e6ff5a');R(26,70,48,4,'#e6ff5a');
  for(let i=0;i<5;i++)P(star(22+i*14,14,4),'#ffffff');},
po_uniqlo(){bg('#f4f4f4','#dcdcdc');hanger(50,20);P([[30,30],[70,30],[84,44],[74,52],[70,46],[70,86],[30,86],[30,46],[26,52],[16,44]],'#d93a2f');
  R(38,52,24,14,'#ffffff',1.5);TF('ПОСЛЕДНЯЯ',50,59,4.2,'#d93a2f',22);T('30°',50,78,6,'#ffffff',900);},
po_zara(){bg('#efe6dc','#d6c6b4');hanger(50,14);P([[42,22],[58,22],[62,40],[80,90],[20,90],[38,40]],'#111111');R(36,38,28,3,'#c9a43a');
  g.save();g.translate(66,56);g.rotate(.2);R(-9,-5,18,12,'#ffffff',1.5);TF('ВИНТАЖ',0,1,3.4,'#111111',16);g.restore();},
po_hm(){bg('#dfe6ee','#b5c3d4');R(12,12,76,82,'#8a6a4a',3);R(16,16,68,76,'#f4efe6',2);L([[20,22],[80,22]],'#8a6a4a',1.4);hanger(50,26);
  P([[34,34],[66,34],[72,90],[28,90]],'#c8102e');L([[50,34],[50,90]],'#8a0c1f',1);for(let i=0;i<3;i++)C(46,48+i*12,1.4,'#ffd34d');
  g.save();g.translate(70,70);g.rotate(-.3);R(-8,-5,16,10,'#ffd34d',2);T('−50%',0,0,3.6,'#3a2a00',900);g.restore();},
po_briefs(){bg('#9fd3ff','#5aa9e8');L([[4,24],[96,30]],'#ffffff',1);for(let i=0;i<3;i++){const x=18+i*30;R(x-1,24+i*2,2,6,'#c9a43a');}
  g.save();g.translate(50,52);P([[-18,-20],[18,-20],[16,0],[6,12],[-6,12],[-16,0]],'#ff5a5a');R(-18,-22,36,5,'#ffffff');C(-6,-6,2,'#ffffff');C(6,-10,2,'#ffffff');C(4,2,2,'#ffffff');g.restore();
  T('СЛУЧАЙ НАСТАЛ',50,90,6,'#12284a',900);},
/* ---------- музыка ---------- */
pm_rec24(){rec('#2a2550','#121a3a','МИРНЫЕ ОГОНЬКИ','2024',0,24);},
pm_rec25(){rec('#33204f','#141634','МИРНЫЕ ОГОНЬКИ','2025',0,25);},
pm_rec26(){rec('#1d2a55','#0f1530','МИРНЫЕ ОГОНЬКИ','2026',0,26);},
pm_rec27(){rec('#3b1a52','#120a26','МИРНЫЕ ОГОНЬКИ','2027',0,27);R(30,4,40,9,'#ffcf6e',4.5);T('СКОРО · 31.12',50,8.6,4.4,'#2a1500',900);},
pm_recgr(){rec('#4a0f18','#1d070b','ПЛЕЙЛИСТ','ГОСРАССТРЕЛА',1,777);},
pm_concert(){bg('#2a0f3a','#120618');g.save();g.globalAlpha=.35;P([[40,0],[60,0],[74,84],[26,84]],'#ffe9a8');g.restore();R(0,84,100,16,'#5a2a14');R(0,82,100,3,'#c9a43a');
  L([[50,84],[50,52]],'#c9d1da',1.4);L([[44,84],[50,74],[56,84]],'#c9d1da',1.2);g.save();g.translate(50,46);g.rotate(-.3);R(-3,-2,6,12,'#2a2a2a',2);E(0,-4,4.4,5,'#8a93a3');g.restore();
  for(let i=0;i<7;i++){g.save();g.globalAlpha=.5;C(10+i*13,95,3,'#ffffff');g.restore();}note(20,30,1.2,'#ffd34d');note(80,24,1,'#ff9ad5');T('КАК ОБЕЩАЛИ',50,12,6,'#ffd34d',900);},
pm_bayan(){bg('#3a3f4a','#1d2028');R(22,40,14,34,'#c8102e',2);R(64,40,14,34,'#c8102e',2);for(let i=0;i<7;i++)R(36+i*4,40,4,34,i%2?'#1d1d1d':'#444444');
  for(let i=0;i<4;i++)for(let j=0;j<3;j++)C(26+j*3.4,46+i*7,1,'#ffffff');for(let i=0;i<6;i++)R(68,44+i*5,6,3,'#ffffff');
  note(16,26,1,'#c9d1da');note(84,22,1,'#c9d1da');T('ИЗ СОСЕДНЕГО ПОДЪЕЗДА',50,88,4.6,'#c9d1da',900);},
pm_tree(){bg('#2b3d5a','#121c2e');snow(28,3);P([[50,14],[66,40],[58,40],[72,62],[62,62],[78,84],[22,84],[38,62],[28,62],[42,40],[34,40]],'#2f7a4a');R(46,84,8,8,'#6b4a2a');
  for(let i=0;i<6;i++)C(38+(i%3)*12,46+Math.floor(i/3)*20,2,'#5ad1ff');E(44,30,1.4,2.4,'#ffffffaa');
  P([[44,36],[46,34],[48,36]],'#12284a');P([[52,36],[54,34],[56,36]],'#12284a');A(50,44,4,Math.PI*1.2,Math.PI*1.8,'#12284a',1);note(84,30,1,'#9fb6da');T('В МИНОРЕ',50,8,6,'#9fb6da',900);},
pm_shanson(){bg('#ffd04a','#f29a1a');R(10,30,80,44,'#ffffff',8);R(10,30,80,10,'#f6c23a',[8,8,0,0]);for(let i=0;i<4;i++)R(18+i*17,44,13,12,'#9cc7ff',2);
  C(26,76,7,'#2a2a2a');C(74,76,7,'#2a2a2a');C(26,76,3,'#9aa6b8');C(74,76,3,'#9aa6b8');R(58,58,24,10,'#2a2a2a',2);T('ГРОМЧЕ',70,63,4,'#ff5a5a',900);
  note(20,18,1.1,'#7a1f3a');note(82,16,1.1,'#7a1f3a');T('№ 67',30,34.6,4.4,'#7a4a00',900);},
pm_schnein(){bg('#1d6b3a','#0f3a1f');R(28,30,44,56,'#1d1d1d',6);C(50,48,12,'#3a3a3a');C(50,48,6,'#111111');C(50,74,7,'#3a3a3a');C(50,74,3,'#111111');
  for(let i=0;i<3;i++)A(50,48,16+i*6,-.6,.6,'#7dff9a',1.2);for(let i=0;i<3;i++)A(50,48,16+i*6,Math.PI-.6,Math.PI+.6,'#7dff9a',1.2);T('ШНЕЙНЕ',50,16,9,'#7dff9a',900);},
pm_silence(){bg('#e9eef5','#c7d3e2');R(32,18,36,66,'#1d2738',6);R(35,24,30,52,'#f4f7fb',2);for(let i=0;i<4;i++)R(40+i*5,46-i*3,3,6+i*3,'#c9d1da',.6);
  L([[40,40],[62,62]],'#c8102e',1.6);T('нет сети',50,68,4.6,'#5b6577',800);C(50,80,2,'#3a4456');T('Тишина',50,94,7,'#12284a',900);},
/* ---------- могила ---------- */
pg_tree(){bg('#e7e2d6','#cbbfa6');R(0,74,100,26,'#f4f7fb');R(56,24,40,50,'#d8dfe9');R(60,30,32,14,'#9cc7ff',1);TF('МФЦ',76,52,7,'#12284a',30);
  P([[30,12],[46,38],[40,38],[52,58],[44,58],[56,76],[4,76],[16,58],[8,58],[20,38],[14,38]],'#2f7a4a');for(let i=0;i<5;i++)C(18+i*6,44+(i%2)*14,1.6,['#ff5a5a','#ffd34d','#5ad1ff'][i%3]);
  tomb(28,80,1.2);g.save();g.translate(46,86);E(0,0,6,4,'#3a3a3a');C(-5,-4,3,'#3a3a3a');P([[-7,-6],[-6,-9],[-4,-6]],'#3a3a3a');P([[-4,-6],[-3,-9],[-2,-6]],'#3a3a3a');L([[6,0],[10,-4]],'#3a3a3a',1.4);g.restore();},
pg_archive(){bg('#d6cdb8','#b3a582');for(let k=0;k<3;k++){R(10,22+k*24,80,3,'#7a6a4a');for(let i=0;i<7;i++)R(14+i*11,6+k*24,9,16,['#e8d9b0','#d9c69a','#f2e6c6'][(i+k)%3],1);}
  R(40,54,20,16,'#c8102e',1);TF('РАЗНОЕ',50,62,4.2,'#ffffff',18);tomb(78,86,1.1);T('3-я полка',22,90,4.6,'#4a3a1a',800);},
pg_mfc(){bg('#e9edf3','#cfd6e0');R(0,66,100,34,'#b9c2cf');R(14,46,72,24,'#2f4a7a',2);R(14,46,72,4,'#22385f');
  R(26,16,48,12,'#ffffff',2);TF('ИНФОРМАЦИЯ',50,22.4,5.2,'#2f4a7a',44);R(40,32,20,8,'#c8102e',2);TF('НЕТ',50,36.4,5,'#ffffff',18);
  C(30,56,2,'#ffcf6e');C(70,56,2,'#ffcf6e');tomb(84,84,1.25);},
pg_family(){bg('#dfe6ee','#b7c4d4');R(0,70,100,30,'#8fae7a');for(let i=0;i<9;i++)R(6+i*11,60,2,14,'#4a3a2a');R(6,62,90,2,'#4a3a2a');
  tomb(34,74,1.5);tomb(64,74,1.5);C(84,22,7,'#fff3c6');for(let i=0;i<3;i++)E(30+i*20,30,8,3,'#ffffffcc');},
pg_seed(){bg('#e8f4ff','#cfe6c6');R(0,74,100,26,'#7a9a5a');E(50,76,26,6,'#6b4a2a');R(48,46,4,30,'#6b4a2a',1);
  C(50,40,16,'#3f8f4a');C(38,46,10,'#4fa35a');C(62,46,10,'#4fa35a');C(50,30,10,'#5ab868');C(86,18,6,'#ffe08a');},
pg_sea(){bg('#ffd7a8','#ff9a7a');C(50,56,14,'#ffe9b0');R(0,58,100,42,'#3a6fa8');for(let i=0;i<5;i++)L([[8+i*18,68+i%2*8],[18+i*18,68+i%2*8]],'#ffffff99',1.2);
  const r=rnd(9);for(let i=0;i<24;i++)C(30+r()*40,30+r()*20,.6,'#ffffffcc');},
pg_mountain(){bg('#cfe3ff','#eef5ff');P([[0,84],[30,30],[52,64],[70,22],[100,84]],'#7a8aa8');P([[30,30],[24,42],[36,42]],'#ffffff');P([[70,22],[62,36],[78,36]],'#ffffff');
  R(0,84,100,16,'#a7b8cc');tomb(50,82,1.1);},
pg_science(){bg('#eef2f7','#cfd8e3');R(18,70,64,6,'#3a4456',2);R(28,30,10,40,'#5b6577',2);R(26,26,14,6,'#3a4456',2);E(58,60,16,10,'#9cc7ff');E(58,58,14,7,'#d7ecff');
  L([[38,40],[52,52]],'#5b6577',3);C(70,24,8,'#ffffff');T('+',70,24,9,'#c8102e',900);},
pg_candle(){bg('#1d2433','#0e121b');const gl=g.createRadialGradient(50,40,2,50,40,40);gl.addColorStop(0,'rgba(255,214,120,.55)');gl.addColorStop(1,'rgba(255,214,120,0)');R(0,0,100,100,gl);
  R(42,46,16,36,'#f4efe6',2);L([[50,46],[50,41]],'#2a2a2a',1);E(50,34,4,8,'#ffb43c');E(50,36,2,4,'#fff3c6');R(30,82,40,4,'#3a4456',2);},
/* ---------- тир: куда попали ---------- */
pa_tree(){bg('#16305a','#0e2140');P([[50,10],[68,40],[60,40],[76,64],[66,64],[82,88],[18,88],[34,64],[24,64],[40,40],[32,40]],'#2f7a4a');R(46,88,8,8,'#6b4a2a');
  for(let i=0;i<6;i++)C(36+(i%3)*14,48+Math.floor(i/3)*18,2.2,['#ff5a5a','#ffd34d','#5ad1ff'][i%3]);splat(56,42,36,3);P(star(50,10,5),'#ffd34d');},
pa_tv(){bg('#2b2140','#141022');R(14,20,72,50,'#3a2f22',4);R(18,24,64,42,'#9cc7ff',2);R(18,24,64,42,'#1d3d73',2);T('12:00',50,40,8,'#ffffff',900);
  splat(50,46,46,8);L([[40,20],[30,10]],'#c9b79c',1.2);L([[60,20],[70,10]],'#c9b79c',1.2);R(0,76,100,24,'#5b3b2a');},
pa_olivie(){bg('#f3e9d6','#e2d3b5');E(50,70,36,12,'#c9d6e6');R(14,56,72,14,'#aebfd4',4);E(50,56,36,10,'#f4f0e2');
  const r=rnd(5);for(let i=0;i<26;i++)C(22+r()*56,52+r()*8,1,['#e8501f','#7dbf4a','#ffd34d','#f2d9c4'][i%4]);splat(50,44,40,11);},
pa_cat(){bg('#d8dfe9','#b8c4d4');R(0,76,100,24,'#8a93a3');g.save();g.translate(70,66);E(0,4,12,8,'#e08a3a');C(-10,-6,7,'#e08a3a');P([[-15,-10],[-13,-18],[-9,-12]],'#e08a3a');P([[-8,-12],[-4,-18],[-3,-10]],'#e08a3a');
  C(-12,-7,1.2,'#12284a');C(-7,-7,1.2,'#12284a');L([[12,4],[20,-6]],'#e08a3a',3);g.restore();splat(30,50,34,14);if(!CL)T('увернулся',50,92,6,'#12284a',900);},
pa_hair(){bg('#ffe0ec','#ffb3cf');C(50,58,18,'#f2d2b6');E(50,38,26,20,'#6b3a1e');E(36,48,8,14,'#6b3a1e');E(64,48,8,14,'#6b3a1e');
  C(44,58,1.6,'#12284a');C(56,58,1.6,'#12284a');A(50,64,5,.3,Math.PI-.3,'#12284a',1.1);splat(50,30,44,17);if(!CL)T('УКЛАДКА «САЛЮТ»',50,92,5.4,'#a01f5a',900);},
pa_sock(){bg('#c8102e','#7a0a1c');for(let i=0;i<20;i++)C((i*37)%100,(i*53)%100,.7,'#ffffff66');sock(58,62,2.6,'#ffffff');R(36,30,6,6,'#2f7a4a',1);R(46,26,8,8,'#ffd34d',1);
  splat(50,38,40,21);if(!CL)T('ПРАЗДНИЧНЕЕ',50,92,6,'#ffffff',900);},
pa_miss(){bg('#efe7da','#d9cdb8');R(0,72,100,28,'#a77a4c');R(56,44,26,12,'#2f8f4a',3);R(48,48,10,4,'#5b6577',1);R(62,56,8,14,'#2f8f4a',2);
  splat(26,36,30,27);T('МИМО',26,64,8,'#c8102e',900);T('сосед доволен',70,86,5,'#3a2414',800);},
};
const OVER={pg_olivie:['kitchen',72,82],pg_sofa:['sofa',80,84],pg_pvz:['pvz',84,86],pg_baikal:['m_baikal',68,84],pg_backrooms:['backrooms',70,86],pg_fruit:['m_fruit',22,86],pg_kremlin:['kremlin',84,84],pg_tram:['tram',84,84],pg_rink:['rink',84,84],pg_bags:['w_bagofbags',84,84],pg_shuba:['w_shuba',84,84],pg_sack:['w_sack',84,84],pg_holodets:['w_holodets',84,84],pg_tangerine:['w_tangerine',84,84],pg_ornament:['w_ornament',84,84],pg_tinsel:['w_tinsel',84,84],pg_chimes:['w_chimes',84,84],pg_salute:['w_salute',84,84],pg_bill:['w_bill',84,84],pg_printer:['w_printer',84,84],pg_voice:['w_voice',84,84],pg_update:['w_update',84,84],pg_drill:['w_drill',84,84],pg_slipper:['w_slipper',84,84],pg_pan:['w_pan',84,84],pg_refused:['w_refused',84,84],pg_spravka:['w_spravka',84,84],pg_bahily:['w_bahily',84,84],pg_kassa:['kassa',84,84],pg_captcha:['w_captcha',84,84],pg_penguin:['m_penguin',84,84],pg_puffer:['m_puhovik',84,84],pg_67:['m_67',84,84],pg_airfryer:['m_airfryer',84,84],pg_2016:['m_2016',84,84],pg_air:['m_air',84,84],pg_mozhno:['m_mozhno',84,84],pg_puh:['m_puh',84,84],pg_cake:['m_cake',84,84],pg_spb:['spb',84,84],pg_pskov:['pskov',84,84],pg_ekb:['ekb',84,84],pg_nsk:['nsk',84,84],pg_kazan:['kazan',84,84],pg_sochi:['sochi',84,84],pg_kaliningrad:['kaliningrad',84,84],pg_vladivostok:['vladivostok',84,84],pg_tbilisi:['tbilisi',84,84],pg_yerevan:['yerevan',84,84],pg_belgrade:['belgrade',84,84],pg_almaty:['almaty',84,84],pg_astana:['astana',84,84],pg_berlin:['berlin',84,84],pg_dubai:['dubai',84,84],pg_barcelona:['barcelona',84,84],pg_paris:['paris',84,84],pg_nyc:['nyc',84,84]};
function draw(canvas,id,meta){const c=canvas.getContext('2d');const s=canvas.width/100;g=c;CL=!!(meta&&meta.clean);c.save();c.setTransform(s,0,0,s,0,0);c.clearRect(0,0,100,100);
  try{ART[id](meta);}catch(e){R(0,0,100,100,'#e8edf5');}c.restore();g=null;}
const base=root.GR_PLACE_ART;
root.GR_PLACE_ART=function(canvas,id,meta){
  if(id&&ART[id])return draw(canvas,id,meta);
  if(id&&OVER[id]&&base){const [b,x,y]=OVER[id];base(canvas,b,meta);const c=canvas.getContext('2d');const s=canvas.width/100;g=c;c.save();c.setTransform(s,0,0,s,0,0);try{tomb(x,y,1.25);}catch(e){}c.restore();g=null;return;}
  if(base)return base(canvas,id,meta);};
root.GR_PREP_ART_IDS=Object.keys(ART).concat(Object.keys(OVER));
})(typeof window!=='undefined'?window:globalThis);
