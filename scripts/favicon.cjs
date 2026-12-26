// Иконки сайта: маленькие (16–96) из простого favicon.svg, большие (180–512) из герба GR.drawEmblem.
// Запуск: node scripts/favicon.cjs && python3 scripts/favicon-ico.py
const path=require('path'),fs=require('fs'),vm=require('vm');
const {createCanvas,loadImage}=require('@napi-rs/canvas');
const root=path.join(__dirname,'..'),out=path.join(root,'dist');
const ctx={console,Math,Date,String,Array,Number,Object,JSON};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(out,'ticket.js'),'utf8'),ctx);
const GR=ctx.GR;
function big(size,round){
  const c=createCanvas(size,size),g=c.getContext('2d');
  g.fillStyle='#12284a';
  if(round){g.beginPath();g.arc(size/2,size/2,size/2,0,Math.PI*2);g.fill();}else g.fillRect(0,0,size,size);
  GR.drawEmblem(g,size/2,size/2,size/2*(round?0.9:0.8),{color:'#ffffff',bg:'#12284a',accent:'#e0444b',ring:true});
  return c.toBuffer('image/png');
}
(async()=>{
  const svg=await loadImage(fs.readFileSync(path.join(out,'favicon.svg')));
  for(const s of [16,32,48,96]){const c=createCanvas(s,s),g=c.getContext('2d');g.drawImage(svg,0,0,s,s);fs.writeFileSync(path.join(out,`icon-${s}.png`),c.toBuffer('image/png'));}
  for(const s of [192,512])fs.writeFileSync(path.join(out,`icon-${s}.png`),big(s,true));
  fs.writeFileSync(path.join(out,'apple-touch-icon.png'),big(180,false));
  console.log('ok');
})();
