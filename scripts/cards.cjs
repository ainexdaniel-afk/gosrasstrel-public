// Рисует превью для ссылок (dist/og-v2.jpg) и SMM-карточки (smm/*.png) тем же кодом, что и талон.
// Запуск: npm install && npm run cards
const path=require('path'),fs=require('fs'),vm=require('vm');
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const root=path.resolve(__dirname,'..');
for(const [f,fam] of [['inter-400','GRInter'],['inter-600','GRInter'],['inter-700','GRInter'],['inter-display-900','GRDisplay'],['mono-700','GRMono']])GlobalFonts.registerFromPath(path.join(root,'dist/fonts',f+'.woff2'),fam);
const ctx={console,Math,Date,String,Array,Number,Object,JSON};vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'dist/ticket.js'),'utf8'),ctx);
const GR=ctx.GR,F=GR.F,C=GR.C,make=(w,h)=>createCanvas(w,h);
const sample={number:'Р-0067',lucky:true,window:1,code:'7KQ2-M9XA',hero:4,name:'Гражданин без очереди',reason:'Отключили мобильный интернет',date:'1 января 2027',time:'00:01',ahead:146238511,wait:'∞ дней'};

function ticket(g,x,y,scale,rot,t){g.save();g.translate(x,y);g.rotate(rot);g.scale(scale,scale);g.translate(-460,-760);GR.drawTicketCard(g,t,null);g.restore();}
function header(g,x,y,s=1){GR.drawEmblem(g,x+44*s,y+44*s,44*s,{color:'#ffffff',bg:'#0f2342',accent:'#e0444b'});g.fillStyle='#fff';g.textAlign='left';g.font=F.display(38*s);g.fillText('ГОСРАССТРЕЛ',x+104*s,y+44*s);g.fillStyle='#9fb6da';g.font=F.text(600,19*s);g.fillText('Единый портал очередей',x+105*s,y+74*s);}
function chip(g,x,y,text,bg='#ffffff1c',col='#fff',size=26){g.font=F.text(700,size);const w=g.measureText(text).width+size*1.3;g.beginPath();g.roundRect(x,y,w,size*1.9,size*.95);g.fillStyle=bg;g.fill();g.fillStyle=col;g.textAlign='left';g.fillText(text,x+size*.65,y+size*1.28);return w;}

// 1) Превью ссылки 1200×630
{const W=1200,H=630,c=make(W,H),g=c.getContext('2d');GR.drawBackdrop(g,W,H);
 header(g,60,52,.9);
 g.fillStyle='#fff';g.font=F.display(96);g.textAlign='left';g.fillText('Запись',58,262);g.fillText('на расстрел',58,360);
 g.fillStyle=C.red;g.fillRect(62,384,150,8);
 g.fillStyle='#c9d6ea';g.font=F.text(600,28);g.fillText('Перед вами 146 млн человек.',62,446);g.fillText('Окно работает одно.',62,484);
 let x=62;x+=chip(g,x,530,'1 января 2027',C.red,'#fff',22)+10;chip(g,x,530,'талон со своим фото',undefined,'#fff',22);
 ticket(g,948,330,.42,.07,sample);
 fs.writeFileSync(path.join(root,'dist/og-v2.jpg'),c.toBuffer('image/jpeg',90));}

// 2) Пост 1080×1350
{const W=1080,H=1350,c=make(W,H),g=c.getContext('2d');GR.drawBackdrop(g,W,H);
 header(g,64,64);
 g.fillStyle='#fff';g.font=F.display(108);g.textAlign='left';['Запись','на расстрел','открыта'].forEach((l,i)=>g.fillText(l,58,300+i*110));
 g.fillStyle=C.red;g.fillRect(64,536,170,10);
 g.fillStyle='#c9d6ea';g.font=F.text(600,32);g.fillText('Онлайн-очередь на 1 января 2027',64,606);
 ticket(g,800,905,.42,.06,sample);
 [['Перед вами 146 млн',C.red],['Окно работает одно'],['Обед до марта'],['Своё фото 3×4'],['Бесплатно']].forEach(([t,bg],i)=>chip(g,64,680+i*84,t,bg,'#fff',28));
 g.fillStyle=C.red;g.beginPath();g.roundRect(64,1222,952,84,20);g.fill();g.fillStyle='#fff';g.font=F.text(700,34);g.textAlign='center';g.fillText('Займи очередь: gosrasstrel-queue.web.app',540,1276);
 fs.writeFileSync(path.join(root,'smm/gosrasstrel-post-1080x1350.png'),c.toBuffer('image/png'));}

// 3) Сторис 1080×1920
{const W=1080,H=1920,c=make(W,H),g=c.getContext('2d');GR.drawBackdrop(g,W,H);
 header(g,64,96);
 g.fillStyle='#fff';g.font=F.display(124);g.textAlign='left';['Запись','на расстрел','открыта'].forEach((l,i)=>g.fillText(l,58,370+i*126));
 g.fillStyle='#c9d6ea';g.font=F.text(600,36);g.fillText('Перед вами 146 238 511 человек.',64,700);g.fillText('Окно работает одно. Обед до марта.',64,748);
 ticket(g,560,1300,.55,-.05,{...sample,hero:9,number:'Т-1231',lucky:false,reason:'Посмотрел на ключевую ставку',name:'Дедлайн Мороз'});
 let x=64;x+=chip(g,x,786,'бесплатно',C.red,'#fff',28)+12;x+=chip(g,x,786,'без паспорта',undefined,'#fff',28)+12;chip(g,x,786,'своё фото 3×4',undefined,'#fff',28);
 g.fillStyle='#fff';g.beginPath();g.roundRect(64,1752,952,96,24);g.fill();g.fillStyle=C.navy;g.font=F.text(700,36);g.textAlign='center';g.fillText('gosrasstrel-queue.web.app',540,1813);
 fs.writeFileSync(path.join(root,'smm/gosrasstrel-story-1080x1920.png'),c.toBuffer('image/png'));}
console.log('cards ok');
