// Карточка для поста с донатами: node scripts/donate-card.cjs
const path=require('path'),fs=require('fs');
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const segno=JSON.parse(fs.readFileSync(process.argv[2]||path.join(__dirname,'donate-qr.json'),'utf8'));
const root=path.join(__dirname,'..');
for(const [f,fam] of [['inter-400','GRInter'],['inter-600','GRInter'],['inter-700','GRInter'],['inter-display-900','GRDisplay'],['mono-700','GRMono']])GlobalFonts.registerFromPath(path.join(root,'dist/fonts',f+'.woff2'),fam);
const W=1080,H=1350,c=createCanvas(W,H),g=c.getContext('2d');
const navy='#0f1f3d',red='#d62828',gold='#ffd166';
g.fillStyle=navy;g.fillRect(0,0,W,H);
g.fillStyle=red;g.fillRect(0,0,W,14);
g.fillStyle='#ffffff';g.textAlign='left';
g.font='900 40px GRDisplay';g.fillText('ГОСРАССТРЕЛ',64,96);
g.fillStyle='#9fb0c8';g.font='600 26px GRInter';g.fillText('Единый портал очередей · сатира',64,136);
g.fillStyle='#ffffff';g.font='900 84px GRDisplay';g.fillText('Окно для донатов',64,262);
g.fillStyle='#c9d4e6';g.font='400 34px GRInter';
['Очередь растёт, хостинг подбирается к','бесплатному лимиту. Закиньте на хлопушки.'].forEach((t,i)=>g.fillText(t,64,328+i*46));
function panel(x,y,w,h,key,title,net){
  g.fillStyle='#ffffff';g.beginPath();g.roundRect(x,y,w,h,28);g.fill();
  g.fillStyle=navy;g.textAlign='center';g.font='900 46px GRDisplay';g.fillText(title,x+w/2,y+70);
  g.fillStyle=red;g.font='700 26px GRInter';g.fillText(net,x+w/2,y+110);
  const m=segno[key].m,n=m.length,q=380,s=q/n,qx=x+(w-q)/2,qy=y+140;
  g.fillStyle=navy;m.forEach((row,j)=>row.forEach((v,i)=>{if(v)g.fillRect(qx+i*s,qy+j*s,s+.5,s+.5);}));
  const a=segno[key].addr;g.font='700 22px GRMono';g.fillStyle=navy;
  g.fillText(a.slice(0,17),x+w/2,qy+q+52);g.fillText(a.slice(17),x+w/2,qy+q+82);
}
const pw=456,py=420,ph=700;
panel(64,py,pw,ph,'usdt','USDT','сеть TRC20 (TRON)');
panel(W-64-pw,py,pw,ph,'btc','BTC','сеть Bitcoin');
g.textAlign='left';g.fillStyle=gold;g.font='700 28px GRInter';g.fillText('Отправляйте только эту монету в этой сети.',64,1180);
g.fillStyle='#9fb0c8';g.font='400 26px GRInter';g.fillText('Иначе перевод потеряется, как талон в МФЦ.',64,1220);
g.fillStyle='#ffffff';g.font='700 30px GRInter';g.fillText('gosrasstrel-queue.web.app',64,1296);
g.textAlign='right';g.fillStyle='#9fb0c8';g.font='600 24px GRInter';g.fillText('danilbelyatskiy.me',W-64,1296);
const out=path.join(root,'smm/donate-card.png');fs.writeFileSync(out,c.toBuffer('image/png'));console.log(out);
