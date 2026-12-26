// Английская версия превью для ссылок (dist/og-en.jpg): тот же талон, тексты через словарь i18n-en.js.
// Запуск: NODE_PATH=... node scripts/og-en.cjs
const path=require('path'),fs=require('fs'),vm=require('vm');
const {createCanvas,GlobalFonts}=require('@napi-rs/canvas');
const root=path.resolve(__dirname,'..');
for(const [f,fam] of [['inter-400','GRInter'],['inter-600','GRInter'],['inter-700','GRInter'],['inter-display-900','GRDisplay'],['mono-700','GRMono']])GlobalFonts.registerFromPath(path.join(root,'dist/fonts',f+'.woff2'),fam);
// мини-переводчик с той же логикой, что в i18n.js
const D=Object.create(null),DU=Object.create(null);let P=[];const CY=/[А-Яа-яЁё]/;
const norm=s=>String(s).replace(/[\u00a0\u202f]/g,' ').replace(/\s+/g,' ').trim();
function look(k){if(D[k]!==undefined)return D[k];const lo=k.toLowerCase();if(DU[lo]!==undefined){const v=DU[lo];return k===k.toUpperCase()?v.toUpperCase():v;}
 for(const p of P){const m=p[0].exec(k);if(m){const r=p[1](m);if(r!=null)return r;}}return undefined;}
const miss=new Set();
function tr(s){if(s==null)return s;s=String(s);if(!CY.test(s))return s;const k=norm(s);let v=look(k);
 if(v===undefined){const m=/^«([\s\S]+)»$/.exec(k);if(m){const x=look(m[1]);if(x!==undefined)v='“'+x+'”';}}
 if(v===undefined&&k.indexOf(' · ')>0){const parts=k.split(' · ');let ok=true;for(let i=0;i<parts.length;i++){if(!CY.test(parts[i]))continue;const t=look(parts[i]);if(t===undefined){ok=false;break;}parts[i]=t;}if(ok)v=parts.join(' · ');}
 if(v===undefined){miss.add(k);return s;}return v;}
const GRI={lang:'en',tr,add:(d,p)=>{for(const k in d){const n=norm(k);D[n]=d[k];DU[n.toLowerCase()]=d[k];}if(p)P=P.concat(p);},url:u=>u,norm};
const ectx={console,Math,Date,String,Array,Number,Object,JSON,RegExp,GRI,document:{addEventListener(){}},window:{}};ectx.window.GRI=GRI;vm.createContext(ectx);
vm.runInContext(fs.readFileSync(path.join(root,'dist/i18n-en.js'),'utf8'),ectx);
const ctx={console,Math,Date,String,Array,Number,Object,JSON};ctx.GRT=tr;ctx.window=ctx;vm.createContext(ctx);vm.runInContext(fs.readFileSync(path.join(root,'dist/ticket.js'),'utf8'),ctx);
const GR=ctx.GR,F=GR.F,C=GR.C;
function make(w,h){const c=createCanvas(w,h),g=c.getContext('2d');const ft=g.fillText.bind(g),mt=g.measureText.bind(g);
 g.fillText=(t,...a)=>ft(tr(t),...a);g.measureText=t=>mt(tr(t));return c;}
const sample={number:'Р-0067',lucky:true,window:1,code:'7KQ2-M9XA',hero:4,name:'Гражданин без очереди',reason:'Отключили мобильный интернет',date:'1 января 2027',time:'00:01',ahead:146238511,wait:'∞ дней'};
function ticket(g,x,y,scale,rot,t){g.save();g.translate(x,y);g.rotate(rot);g.scale(scale,scale);g.translate(-460,-760);GR.drawTicketCard(g,t,null);g.restore();}
function header(g,x,y,s=1){GR.drawEmblem(g,x+44*s,y+44*s,44*s,{color:'#ffffff',bg:'#0f2342',accent:'#e0444b'});g.fillStyle='#fff';g.textAlign='left';g.font=F.display(38*s);g.fillText('GOSRASSTREL',x+104*s,y+44*s);g.fillStyle='#9fb6da';g.font=F.text(600,19*s);g.fillText('Unified Queue Portal',x+105*s,y+74*s);}
function chip(g,x,y,text,bg='#ffffff1c',col='#fff',size=26){g.font=F.text(700,size);const w=g.measureText(text).width+size*1.3;g.beginPath();g.roundRect(x,y,w,size*1.9,size*.95);g.fillStyle=bg;g.fill();g.fillStyle=col;g.textAlign='left';g.fillText(text,x+size*.65,y+size*1.28);return w;}
{const W=1200,H=630,c=make(W,H),g=c.getContext('2d');GR.drawBackdrop(g,W,H);
 header(g,60,52,.9);
 g.fillStyle='#fff';g.font=F.display(96);g.textAlign='left';g.fillText('Book your',58,262);g.fillText('execution',58,360);
 g.fillStyle=C.red;g.fillRect(62,384,150,8);
 g.fillStyle='#c9d6ea';g.font=F.text(600,28);g.fillText('146 million people ahead of you.',62,446);g.fillText('One window is open.',62,484);
 let x=62;x+=chip(g,x,530,'January 1, 2027',C.red,'#fff',22)+10;chip(g,x,530,'a ticket with your photo',undefined,'#fff',22);
 ticket(g,948,330,.42,.07,sample);
 fs.writeFileSync(path.join(root,'dist/og-en.jpg'),c.toBuffer('image/jpeg',90));}
if(miss.size)console.log('untranslated:',[...miss].join(' | '));
console.log('og-en ok');
