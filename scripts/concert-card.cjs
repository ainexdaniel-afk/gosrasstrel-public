// Карточка «главное + донаты + концерт»: node scripts/concert-card.cjs
const path=require('path'),fs=require('fs'),vm=require('vm');
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const root=path.resolve(__dirname,'..');
for(const [f,fam] of [['inter-400','GRInter'],['inter-600','GRInter'],['inter-700','GRInter'],['inter-display-900','GRDisplay'],['mono-700','GRMono']])GlobalFonts.registerFromPath(path.join(root,'dist/fonts',f+'.woff2'),fam);
const ctx={console,Math,Date,String,Array,Number,Object,JSON};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'dist/ticket.js'),'utf8'),ctx);
const GR=ctx.GR,F=GR.F,C=GR.C;
const qr=JSON.parse(fs.readFileSync(path.join(__dirname,'donate-qr.json'),'utf8'));
const sample={number:'Р-0067',lucky:true,window:1,code:'7KQ2-M9XA',hero:4,name:'Гражданин без очереди',reason:'Отключили мобильный интернет',date:'1 января 2027',time:'00:01',ahead:146238511,wait:'∞ дней'};
const W=1080,H=1350,c=createCanvas(W,H),g=c.getContext('2d');GR.drawBackdrop(g,W,H);
// шапка
GR.drawEmblem(g,64+40,56+40,40,{color:'#ffffff',bg:'#0f2342',accent:'#e0444b'});
g.fillStyle='#fff';g.textAlign='left';g.font=F.display(36);g.fillText('ГОСРАССТРЕЛ',158,96);
g.fillStyle='#9fb6da';g.font=F.text(600,18);g.fillText('Единый портал очередей',159,124);
// талон
g.save();g.translate(905,330);g.rotate(.07);g.scale(.3,.3);g.translate(-460,-760);GR.drawTicketCard(g,sample,null);g.restore();
// заголовок
g.fillStyle='#fff';g.font=F.display(92);['Запись','на расстрел'].forEach((l,i)=>g.fillText(l,58,262+i*96));
g.fillStyle=C.red;g.fillRect(64,382,150,9);
g.fillStyle='#c9d6ea';g.font=F.text(600,28);g.fillText('Приём заявлений до 1 января 2027',64,436);
// концерт
g.fillStyle='#ffd166';g.beginPath();g.roundRect(64,470,690,150,24);g.fill();
g.fillStyle='#0f1f3d';g.font=F.text(700,22);g.fillText('НОВОГОДНЯЯ КОНЦЕРТНАЯ ПРОГРАММА',96,510);
g.font=F.display(44);g.fillText('Поёт Иосиф Кобзон',96,566);
g.font=F.text(600,22);g.fillText('Пока вы стоите в очереди. Артист, как всегда, на месте.',96,602);
// донаты
g.fillStyle='#fff';g.font=F.display(40);g.fillText('Окно для донатов',64,690);
g.fillStyle='#9fb6da';g.font=F.text(600,24);g.textAlign='right';g.fillText('закиньте на хлопушки',W-64,690);
function panel(x,y,w,h,key,title,net){
  g.fillStyle='#fff';g.beginPath();g.roundRect(x,y,w,h,24);g.fill();
  g.textAlign='center';g.fillStyle='#0f1f3d';g.font=F.display(40);g.fillText(title,x+w/2,y+56);
  g.fillStyle=C.red;g.font=F.text(700,22);g.fillText(net,x+w/2,y+90);
  const m=qr[key].m,n=m.length,q=300,s=q/n,qx=x+(w-q)/2,qy=y+110;
  g.fillStyle='#0f1f3d';m.forEach((row,j)=>row.forEach((v,i)=>{if(v)g.fillRect(qx+i*s,qy+j*s,s+.5,s+.5);}));
  const a=qr[key].addr;g.font='700 21px GRMono';g.fillText(a.slice(0,17),x+w/2,qy+q+42);g.fillText(a.slice(17),x+w/2,qy+q+70);
}
panel(64,716,464,500,'usdt','USDT','сеть TRC20 (TRON)');
panel(W-64-464,716,464,500,'btc','BTC','сеть Bitcoin');
g.textAlign='left';g.fillStyle='#ffd166';g.font=F.text(700,22);g.fillText('Только эта монета в этой сети, иначе перевод потеряется.',64,1252);
g.fillStyle=C.red;g.beginPath();g.roundRect(64,1270,952,58,16);g.fill();
g.fillStyle='#fff';g.font=F.text(700,28);g.textAlign='center';g.fillText('Займи очередь: gosrasstrel-queue.web.app',540,1309);
const out=path.join(root,'smm/concert-donate-card.png');fs.writeFileSync(out,c.toBuffer('image/png'));console.log(out);
