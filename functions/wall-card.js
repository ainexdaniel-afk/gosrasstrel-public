// Карточка из конструктора «Стены»: рецепт вместо картинки. Всё, кроме фразы, выбирается из готовых списков, лишнее отбрасываем.
// Стикер:   {k:'s',c:<персонаж>,e:<лицо>,t:<фраза>,p:<цвет подписи>}
// Карточка: {k:'c',b:<фон>,f:<эффект>,a:<движение>,c:[{c — персонаж или вещь,e,x,y,s,r,m}],t:[{t,x,y,s,r,k — вид подписи,p}]}, лист 240×180
const FACE=new Set('ok laugh love cool cry angry wow side flat sleep wink'.split(' '));
const BG=new Set('sun mount night brick office kitchen disco road gas snowy pink dump water tribune'.split(' '));
const FX=new Set('rain snow conf heart zzz quest money fire bang paper load stampx oks'.split(' '));
const AN=new Set('zoom land walk dance inflate shake breathe drive nod pace bounce flip melt spin sway stomp fade blink peek fly'.split(' '));
// вещи: шапки, очки, таблички — тот же список, что PROPS в dist/wall-art.js
const PROP=new Set('ushanka crown santa party helmet specs stache bow tie megaphone talon okno obed vip bubble quest excl hearts star balloon bouquet confetti bigstamp pardon wallet broom'.split(' '));
const num=(v,a,b,d)=>{v=Number(v);return Number.isFinite(v)?Math.round(Math.max(a,Math.min(b,v))*100)/100:d;};
// буквы, цифры, знаки и эмодзи; невидимые и разворачивающие символы, а также «строительные леса» из надстрочных знаков не пропускаем
const text=(v,max)=>[...String(v==null?'':v).normalize('NFC').replace(/[^\p{L}\p{N}\p{P}\p{S}\p{Zs}\u200d\ufe0f]/gu,' ').replace(/\s+/g,' ').trim()].slice(0,max).join('');
function cleanCard(r,chars){
  if(!r||typeof r!=='object')return null;
  if(r.k==='s'){
    const t=text(r.t,40);if(!chars.has(r.c)||!t)return null;
    return {k:'s',c:r.c,e:FACE.has(r.e)?r.e:'ok',t,p:num(r.p,0,9,0)|0};
  }
  if(r.k!=='c'||!BG.has(r.b))return null;
  const c=(Array.isArray(r.c)?r.c:[]).slice(0,10).filter(x=>x&&(chars.has(x.c)||PROP.has(x.c))).map(x=>({c:x.c,e:FACE.has(x.e)?x.e:'ok',x:num(x.x,0,240,120),y:num(x.y,0,180,90),s:num(x.s,.25,2.2,.8),r:num(x.r,-180,180,0),m:x.m?1:0}));
  const t=(Array.isArray(r.t)?r.t:[]).slice(0,3).map(x=>x&&({t:text(x.t,70),x:num(x.x,0,240,120),y:num(x.y,0,180,150),s:num(x.s,.4,2.4,1),r:num(x.r,-180,180,0),k:num(x.k,0,4,0)|0,p:num(x.p,0,9,0)|0})).filter(x=>x&&x.t);
  if(!c.length&&!t.length)return null;
  return {k:'c',b:r.b,f:FX.has(r.f)?r.f:'',a:AN.has(r.a)?r.a:'',c,t};
}
module.exports={cleanCard,LISTS:{FACE,BG,FX,AN,PROP}};
