// Проверки «Стены»: чистка картинок, набор стикеров и сама функция на базе-заглушке. Запуск: node tests/wall.test.cjs
const assert=require('assert'),zlib=require('zlib');
const {cleanMedia}=require('../functions/wall-media');

/* ---- JPEG, PNG, GIF: служебные данные и хвост не сохраняем, лишнее не пропускаем ---- */
const seg=(m,d)=>Buffer.concat([Buffer.from([0xFF,m]),(()=>{const l=Buffer.alloc(2);l.writeUInt16BE(d.length+2);return l;})(),d]);
const sof=(w,h)=>{const d=Buffer.alloc(15);d[0]=8;d.writeUInt16BE(h,1);d.writeUInt16BE(w,3);d[5]=3;return seg(0xC0,d);};
const mk=(w,h,extra)=>Buffer.concat([Buffer.from([0xFF,0xD8]),...(extra||[]),seg(0xDB,Buffer.alloc(65)),sof(w,h),seg(0xC4,Buffer.alloc(30)),seg(0xDA,Buffer.alloc(10)),Buffer.alloc(300,7),Buffer.from([0xFF,0x00,1,2,0xFF,0xD9])]);
const dirty=Buffer.concat([mk(800,400,[seg(0xE1,Buffer.from('Exif\0\0GPS-SECRET-LOCATION')),seg(0xFE,Buffer.from('comment'))]),Buffer.from('<script>TRAILER</script>')]);
const c=cleanMedia(dirty);assert(c&&c.w===800&&c.h===400);assert(!c.buf.includes('GPS')&&!c.buf.includes('TRAILER')&&!c.buf.includes('comment'));
assert(!cleanMedia(mk(5000,400)));assert(!cleanMedia(Buffer.from('<svg onload=alert(1)>'.repeat(20))));
const ch=(t,d)=>{const b=Buffer.alloc(12+d.length);b.writeUInt32BE(d.length,0);b.write(t,4,'latin1');d.copy(b,8);return b;};
const ihdr=(w,h)=>{const d=Buffer.alloc(13);d.writeUInt32BE(w,0);d.writeUInt32BE(h,4);d[8]=8;d[9]=6;return ch('IHDR',d);};
const PNG=Buffer.concat([Buffer.from([0x89,0x50,0x4E,0x47,13,10,26,10]),ihdr(64,64),ch('tEXt',Buffer.from('Author\0SECRET-NAME')),ch('IDAT',zlib.deflateSync(Buffer.alloc(64*257))),ch('IEND',Buffer.alloc(0)),Buffer.from('TRAILER')]);
const pn=cleanMedia(PNG);assert(pn&&pn.mime==='image/png'&&pn.w===64&&!pn.buf.includes('SECRET')&&!pn.buf.includes('TRAILER'));assert(!cleanMedia(PNG.subarray(0,90)));
const GIF=Buffer.concat([Buffer.from('GIF89a'),Buffer.from([64,0,64,0,0x80,0,0,0,0,0,255,255,255]),Buffer.from([0x21,0xFE,6]),Buffer.from('SECRET'),Buffer.from([0]),Buffer.from([0x21,0xF9,4,0,10,0,0,0]),Buffer.from([0x2C,0,0,0,0,64,0,64,0,0,2,2,0x4C,1,0]),Buffer.from([0x3B]),Buffer.from('TRAILER')]);
const gi=cleanMedia(GIF);assert(gi&&gi.mime==='image/gif'&&gi.frames===1&&!gi.buf.includes('SECRET')&&!gi.buf.includes('TRAILER'));

/* ---- набор: номера сервера и страницы совпадают ---- */
require('../dist/wall-art.js');require('../dist/wall-lib.js');const W=globalThis.GRWall,SRC=require('fs').readFileSync(__dirname+'/../functions/wall.js','utf8');
const NST=+/NST=(\d+)/.exec(SRC)[1],NGIF=+/NGIF=(\d+)/.exec(SRC)[1];assert.strictEqual(W.STICKERS.length,NST);
const AV=/new Set\('([^']*)'/.exec(SRC)[1].split(' ');assert.deepStrictEqual(AV.slice().sort(),W.CHARS.map(x=>x.id).sort());
require('../dist/wall-cities.js');const NCITY=+/NCITY=(\d+)/.exec(SRC)[1];assert.strictEqual(W.CITIES.length,NCITY);assert.strictEqual(new Set(W.CITIES.map(x=>x.text)).size,NCITY);assert.strictEqual(W.STICKERS.length,NST+NCITY);
/* слова и новые гифки: номера подряд, подписи не повторяются, у каждого слова своя картинка */
require('../dist/wall-words.js');const NWORD=+/NWORD=(\d+)/.exec(SRC)[1],WW=W.WORDS.concat(W.EXTRA);assert.strictEqual(WW.length,NWORD);WW.forEach((x,i)=>assert.strictEqual(x.id,'w'+(i+1)));assert.strictEqual(W.GIFS.length,NGIF);W.GIFS.forEach((x,i)=>assert.strictEqual(x.id,'g'+(i+1)));
assert.strictEqual(new Set(W.WORDS.map(x=>x.text)).size,W.WORDS.length);assert.strictEqual(new Set(W.WORDS.map(x=>x.ch+x.ex)).size,W.WORDS.length);
W.SECT.forEach(s=>s.l.forEach(x=>assert(x&&W.ST[x.id]===x&&x.th!=='mat',s.n)));W.STICKERS.filter(x=>x.th==='slo').forEach(x=>assert(W.SECT.some(s=>s.l.includes(x)),'слово без раздела: '+x.text));
W.STICKERS.forEach(x=>{assert(W.CH[x.ch]&&x.text&&W.sticker(x.id).length>500,x.id);});W.GIFS.forEach(x=>assert(x.ch.split('+').every(z=>W.CH[z])&&W.gif(x.id).length>500,x.id));

/* подсказка слова, вопросы дня и темы: у каждой надписи есть стикер без мата, таблица тем свежая */
require('../dist/wall-next.js');require('../dist/wall-day.js');{const T=new Set(W.STICKERS.filter(x=>x.th!=='mat').map(x=>x.text));
  for(const k in W.NEXT)W.NEXT[k].forEach(x=>assert(T.has(x.toUpperCase()),'подсказка без стикера: '+k+' > '+x));assert(W.next(['Я']).includes('хочу')&&W.next(['Я','ХОЧУ'])[0]==='домой'&&!W.next(['Я','НЕ']).includes('не'));
  [...Object.values(W.DAYS),...W.RING].forEach(r=>{assert(r[0].length<48,r[0]);r[1].split('|').forEach(x=>assert(T.has(x),'вопрос дня, нет стикера: '+x));});assert(W.dayQ('2027-03-01').q&&W.dayQ('2026-12-29').h.length===7);}

/* ---- база-заглушка ---- */
const DEL={__d:1},INC=n=>({__i:n});const store=new Map();
const snapOf=(p,id)=>({id,exists:store.has(p),data:()=>{const d=store.get(p);return d?Object.assign({},d):undefined;}});
function apply(p,d,merge){const o=merge?Object.assign({},store.get(p)||{}):{};for(const k in d){if(d[k]&&d[k].__d)delete o[k];else if(d[k]&&d[k].__i!=null)o[k]=(o[k]||0)+d[k].__i;else o[k]=d[k];}store.set(p,o);}
let nid=0;
const docRef=(c,id)=>{const p=c+'/'+id;return {id,p,get:async()=>snapOf(p,id),set:async(d,o)=>apply(p,d,o&&o.merge),update:async d=>{if(!store.has(p))throw new Error('no doc');apply(p,d,true);},delete:async()=>store.delete(p)};};
const query=(c,w,o,l)=>({where:(f,op,v)=>query(c,[...w,[f,op,v]],o,l),orderBy:(f,d)=>query(c,w,[f,d||'asc'],l),limit:n=>query(c,w,o,n),
  get:async()=>{let r=[...store].filter(([p])=>p.startsWith(c+'/')).map(([p,d])=>({id:p.slice(c.length+1),d}));
    w.forEach(([f,op,v])=>r=r.filter(x=>x.d[f]!==undefined&&(op==='array-contains'?x.d[f].includes(v):op==='=='?x.d[f]===v:op==='>'?x.d[f]>v:x.d[f]<v)));
    if(o){r=r.filter(x=>x.d[o[0]]!==undefined).sort((a,b)=>o[1]==='desc'?b.d[o[0]]-a.d[o[0]]:a.d[o[0]]-b.d[o[0]]);}
    if(l)r=r.slice(0,l);return {docs:r.map(x=>({id:x.id,data:()=>Object.assign({},x.d)}))};}});
const col=c=>Object.assign(query(c,[],null,0),{doc:id=>docRef(c,id||'doc'+String(++nid).padStart(17,'0'))});
const db={collection:col,runTransaction:async f=>f({get:r=>r.get(),set:(r,d,o)=>apply(r.p,d,o&&o.merge),update:(r,d)=>{if(!store.has(r.p))throw new Error('no doc '+r.p);apply(r.p,d,true);},delete:r=>store.delete(r.p)})};
const fs=()=>db;fs.FieldValue={increment:INC,delete:()=>DEL,serverTimestamp:()=>0};
const admin={firestore:fs,auth:()=>({verifyIdToken:async t=>t==='boss'?{email:'owner@example.com',email_verified:true}:t==='other'?{email:'x@y.z',email_verified:true}:Promise.reject(new Error('bad'))})};
let clock=1798000000000,asked='';
{const L=require('../functions/wall-card').LISTS,W=globalThis.GRWall||(require('../dist/wall-art.js'),globalThis.GRWall),eq=(a,b,n)=>assert.deepStrictEqual([...a].sort(),[...b].sort(),n);eq(L.PROP,W.PROPS.map(p=>p[0]),'вещи');eq(L.BG,W.BG,'фоны');eq(L.FX,W.FX,'эффекты');}
// 18+: один и тот же фильтр у сервера и у страницы; у готовых стикеров матные ровно те, что в теме «Без цензуры»
{const fs=require('fs'),mat=require('../functions/wall-mat');assert.strictEqual(fs.readFileSync(__dirname+'/../functions/wall-mat.js','utf8'),fs.readFileSync(__dirname+'/../dist/wall-mat.js','utf8'),'wall-mat.js разошлись');
  W.STICKERS.concat(W.GIFS).forEach(x=>assert.strictEqual(mat(x.text)||mat(x.tag),x.th==='mat',x.id+' '+x.text));
  'хуй хуй! х*й п***ц бл*ть бля нахуй похуй охуеть Охуеть! пиздец пиздатый ебать ёбаный заебись долбоёб уёбок съебись ниёбет невъебенный мудак сука суки сучка хутин пхн нахер херня xyй пидор'.split(' ').concat(['хутин пуй','х у й','#пиздец','птн пхн']).forEach(x=>assert(mat(x),x));
  'хулиган екатеринбург себе тебе требует хлеб обед небо учёба мандарин мандат сухую плохую страхуй психую бляшка блюдо сукно мудрый херсон херувим звезда поезд рубля корабля употреблять победа дебил вебинар барсук худой хутор хобби скипидар голубь эхуе ебитда волшебник лебедь паук наука нахимов еле а.. к..? 18+ 15м² (хх) :)'.split(' ').forEach(x=>assert(!mat(x),x));}
const crypto=require('crypto');const RSA=crypto.generateKeyPairSync('rsa',{modulusLength:2048}),RSA2=crypto.generateKeyPairSync('rsa',{modulusLength:2048}),b64=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const ghTok=(over,key)=>{const s=clock/1000,p=b64({alg:'RS256',kid:'k1'})+'.'+b64(Object.assign({iss:'https://token.actions.githubusercontent.com',aud:'gosrasstrel-wall',nbf:s-5,exp:s+300,repository_id:'1505080437',repository_owner_id:'249054812',job_workflow_ref:'ainexdaniel-afk/gosrasstrel/.github/workflows/wall-moderation.yml@refs/heads/main'},over));return p+'.'+crypto.sign('RSA-SHA256',Buffer.from(p),(key||RSA).privateKey).toString('base64url');};
const kfetch=async u=>{if(u.includes('jwks'))return {ok:true,json:async()=>({keys:[Object.assign(RSA.publicKey.export({format:'jwk'}),{kid:'k1',alg:'RS256'})]})};asked=u;return {ok:true,json:async()=>({result:true,data:{has_next:true,data:[
  {slug:'bogdan-1',title:'Богдан',file:{sm:{webp:{url:'https://static.klipy.com/ii/a/b.webp',width:220,height:160}},xs:{webp:{url:'https://static.klipy.com/ii/a/x.webp',width:90,height:66}}}},
  {slug:'evil',title:'x',file:{sm:{webp:{url:'https://evil.example/a.webp',width:220,height:160}}}}]}})};};
const h=require('../functions/wall')(admin,null,{raw:true,quiet:true,now:()=>clock,fetch:kfetch,libn:400});
const call=(method,q,body,ip,tok)=>new Promise(r=>{const res={code:200,h:{},set(k,v){this.h[k]=v;},status(c){this.code=c;return this;},json(o){r({code:this.code,o,h:this.h});},send(b){r({code:this.code,b,h:this.h});},end(){r({code:this.code,h:this.h});}};
  h({method,query:q||{},body,headers:Object.assign({'x-forwarded-for':ip||'1.1.1.1'},tok?{authorization:tok.includes(' ')?tok:'Bearer '+tok}:{})},res);});
const dev=n=>('dev'+n).padEnd(20,'x');
const post=(b,ip)=>call('POST',null,Object.assign({action:'post',t:1,av:'goose',d:dev(1)},b),ip);
const send=(b,ip)=>call('POST',null,Object.assign({action:'meme',t:1,av:'cat',d:dev(1)},b),ip);
const adm=(b,tok)=>call('POST',null,Object.assign({t:1},b),'9.9.9.9',tok===undefined?'boss':tok);
const G=q=>call('GET',Object.assign({t:'1'},q||{}));
/* поиск у сервера и у страницы один и тот же */
const fsx=require('fs');assert.strictEqual(fsx.readFileSync(__dirname+'/../functions/wall-find.js','utf8'),fsx.readFileSync(__dirname+'/../dist/wall-find.js','utf8'),'wall-find.js разошлись');
(async()=>{
  store.set('wall-test-sys/cfg',{auto:false}); // старые проверки идут с выключенным автопуском
  // только готовые наклейки, до трёх; текст сервер не хранит, даже если его прислать
  let r=await post({it:['s1','g2','s3'],text:'t.me/spam'});assert(r.o.ok);assert.strictEqual(r.o.item.n,1);assert(!JSON.stringify([...store.values()]).includes('spam'));const first=r.o.item.id;
  for(const bad of [[],['s0'],['s'+(NST+1)],['g'+(NGIF+1)],['c0'],['c'+(NCITY+1)],['s01'],['<b>'],['u:nope'],['k:evil']])assert.strictEqual((await post({it:bad,d:dev(2)})).code,400,JSON.stringify(bad));
  // одна запись в 15 секунд с устройства; сосед по той же сети не заблокирован
  r=await post({it:['s2']});assert.strictEqual(r.o.error,'fast');assert(r.o.left>14000&&r.o.left<=15000);
  assert((await post({it:['s2'],d:dev(3)})).o.ok);clock+=14000;assert.strictEqual((await post({it:['s2']})).o.error,'fast');clock+=1100;assert((await post({it:['s2'],re:1})).o.ok);
  r=await G();assert.strictEqual(r.o.items.length,3);assert.strictEqual(r.o.items[0].re,1);assert(!('a' in r.o.items[0]));const cur=r.o.cur;
  assert(![...store.values()].some(d=>JSON.stringify(d).includes('1.1.1.1')),'адрес не должен попадать в базу');
  // свой мем ждёт проверки, снаружи не виден и клеить его нельзя
  for(const f of [{d64:dirty.toString('base64'),k:'pic'},{d64:dirty.toString('base64')},{d64:PNG.toString('base64'),k:'graf'},{d64:GIF.toString('base64'),k:'graf'},{d64:mk(640,480,[]).toString('base64'),k:'graf'}])assert.strictEqual((await send(f)).o.error,'img','фото и гифки с телефона не принимаем');
  r=await send({d64:dirty.toString('base64'),k:'graf'});assert(r.o.ok);const m=r.o.id;
  clock+=20000;r=await send({d64:dirty.toString('base64'),k:'graf'});assert(r.o.error==='fast'&&r.o.left>39000,'свои карточки раз в минуту');
  assert.strictEqual((await G({img:m})).code,404);assert.strictEqual((await G({lib:'1'})).o.items.length,0);clock+=61000;assert.strictEqual((await post({it:['u:'+m]})).o.error,'gone');
  assert.strictEqual((await send({d64:'PHN2Zz4=',d:dev(4)})).o.error,'img');
  // проверка закрыта для чужих
  assert.strictEqual((await adm({action:'list'},null)).code,403);assert.strictEqual((await adm({action:'list'},'other')).code,403);
  r=await adm({action:'list'});assert.strictEqual(r.o.items.length,1);assert(r.o.items[0].img.startsWith('data:image/jpeg'));
  // одобрили: мем на стене и в «Народном», его может клеить любой
  assert((await adm({action:'approve',id:m})).o.ok);assert(!(await adm({action:'approve',id:m})).o.ok);
  r=await G({img:m});assert.strictEqual(r.code,200);assert(!r.b.includes('GPS'));
  // старые открытые страницы получают карточку «обнови страницу», новые (p=1) нет
  {const z=(await G({after:String(cur)})).o.items,y=(await G({after:String(cur),p:'1'})).o.items;assert(/^upd\d+$/.test(z[0].id));assert.strictEqual(z.length,y.length+1);assert(!y.some(x=>/^upd/.test(x.id)));}
  clock+=5000;r=await G({after:String(cur)});assert(r.o.items.some(x=>x.it[0]==='u:'+m));assert.strictEqual((await G({lib:'1'})).o.items[0].id,m);
  r=await post({it:['u:'+m,'s5'],d:dev(5)},'5.5.5.5');assert(r.o.ok&&r.o.item.u['u:'+m][0]===800);const reuse=r.o.item.id;
  // «нравится»
  const like=(id,n,ip,on)=>call('POST',null,{action:'like',t:1,id,on:on!==false,d:dev(n)},ip);
  assert.strictEqual((await call('POST',null,{action:'like',t:1,id:first,on:true},'2.2.2.2')).code,400,'без метки устройства не считаем');
  await like(first,900,'2.2.2.2');clock+=5000;await G();r=await G();assert.strictEqual(r.o.items.find(x=>x.id===first).l,1);
  // накрутка: второй раз с того же устройства, шестое с одного адреса и сердечко самому себе не засчитываются; снять можно только своё
  {const cnt=async()=>{clock+=5000;await G();clock+=4000;return (await G()).o.items.find(x=>x.id===first).l;},own=store.get('wall-test/'+first).a;
  assert.strictEqual((await like(first,900,'2.2.2.2')).o.n,0);await like(first,901,'2.2.2.3',false);assert.strictEqual(await cnt(),1);
  for(let i=0;i<9;i++)await like(first,910+i,'2.2.2.9');assert.strictEqual(await cnt(),6);
  await like(first,910,'2.2.2.9',false);assert.strictEqual(await cnt(),5);await like(first,919,'2.2.2.9');assert.strictEqual(await cnt(),6);
  store.get('wall-test/'+reuse).l;assert.strictEqual((await like(reuse,5,'5.5.5.5')).o.n,0,'себе нельзя');assert(own);
  const L=store.get('wall-test-likes/'+first);assert(!JSON.stringify(L).includes('2.2.2')&&!JSON.stringify(L).includes('dev9'),'адреса и устройства в базу не пишутся');
  // топ за сутки: по сердечкам, без пустых; через двое суток туда попадает только новое
  clock+=61000;r=await G({vw:'top'});assert.strictEqual(r.o.items[0].id,first);assert(r.o.items.every(x=>x.l>0));assert(/s-maxage=60/.test(r.h['Cache-Control']));}
  // темы, города и вопрос дня: стена та же, записи отбираются
  {const {pol,lov}=require('../functions/wall-temy'),one=k=>k.split(' ')[0],msk=()=>new Date(clock+108e5).toISOString().slice(0,10);
  const P=(await post({it:[one(pol)],d:dev(301)},'9.1.1.1')).o.item.id,Lv=(await post({it:[one(lov)],d:dev(302)},'9.1.1.2')).o.item.id,C=(await post({it:['c12'],d:dev(303)},'9.1.1.3')).o.item.id;
  const Q=(await post({it:['s1'],q:msk(),d:dev(304)},'9.1.1.4')).o.item;assert.strictEqual(Q.q,msk());assert.strictEqual((await post({it:['s1'],q:'2020-01-01',d:dev(305)},'9.1.1.5')).o.item.q,undefined,'чужой день не принимаем');
  const V=async(k,c)=>(await G(Object.assign({vw:k},c?{c}:{}))).o.items.map(x=>x.id);
  assert((await V('pol')).includes(P)&&!(await V('pol')).includes(Lv));assert((await V('lov')).includes(Lv));assert.deepStrictEqual(await V('city','c12'),[C]);assert(!(await V('city','c13')).includes(C));assert((await V('city')).includes(C));assert.deepStrictEqual(await V('q'),[Q.id]);
  clock+=1000;const P2=(await post({it:[one(pol)],d:dev(306)},'9.1.1.6')).o.item.id;assert.strictEqual((await V('pol'))[0],P2,'новая запись сразу в теме');
  assert((await adm({action:'unpost',id:P2})).o.ok);clock+=4000;assert(!(await V('pol')).includes(P2),'снятая запись из темы уходит');
  for(const bad of [{vw:'x'},{vw:'pol',c:'c1'},{vw:'city',c:'constructor'},{vw:'city',c:'c999'}])assert.strictEqual((await G(bad)).code,400,JSON.stringify(bad));}
  // жалобы: одна сеть считается один раз; одобренный автором мем просто так не снять, удаление убирает и все записи с ним
  for(const ip of ['3.1.1.1','3.1.1.1','3.1.1.2','3.1.1.3'])await call('POST',null,{action:'report',t:1,id:m},ip);
  clock+=4000;assert((await G()).o.items.some(x=>x.id===reuse));const tot=(await G()).o.total;
  assert((await adm({action:'remove',id:m})).o.ok);clock+=4000;r=await G({after:String(cur)});assert(r.o.gone.includes(reuse));assert.strictEqual(r.o.total,tot-2);assert.strictEqual((await G({img:m})).code,404);assert(!store.has('wall-test-img/'+m));
  // поиск настоящих гифок: без ключа выключен, с ключом адреса только с KLIPY и только подписанные
  assert((await G({gif:'богдан'})).o.off);await adm({action:'setcfg',klipy:'testkey_1234567890'});
  r=await G({gif:'богдан <b>'});assert.strictEqual(r.o.items.length,1);assert(asked.includes('content_filter=high')&&!asked.includes('%3C'));const kg=r.o.items[0];
  clock+=61000;assert.strictEqual((await post({it:['k:'+kg.k],k:[Object.assign({},kg,{u:'https://static.klipy.com/other.webp'})]})).code,400);
  r=await post({it:['k:'+kg.k],k:[kg]});assert(r.o.ok&&r.o.item.u['k:bogdan-1'][3]===kg.u);const kp=r.o.item.id;
  assert(!JSON.stringify((await adm({action:'getcfg'})).o).includes('testkey'),'ключ не отдаём даже на страницу проверки');
  for(const ip of ['4.1.1.1','4.1.1.2','4.1.1.3'])await call('POST',null,{action:'report',t:1,pid:kp},ip);clock+=4000;assert(!(await G()).o.items.some(x=>x.id===kp));
  await call('POST',null,{action:'report',t:1,pid:first},'4.1.1.9');assert((await G()).o.items.some(x=>x.id===first),'на готовые стикеры жаловаться нельзя');
  // карточка из конструктора: сервер хранит только рецепт из готовых частей, до проверки её никто не видит
  clock+=61000;assert.strictEqual((await send({rc:{k:'c',b:'evil',c:[],t:[{t:'x'}]},d:dev(6)},'6.6.6.6')).o.error,'card');assert.strictEqual((await send({rc:{k:'s',c:'hacker',t:'x'},d:dev(6)},'6.6.6.6')).o.error,'card');
  r=await send({d:dev(6),rc:{k:'c',b:'brick',f:'conf',a:'<b>',evil:1,c:[{c:'goose',e:'angry',x:9999,y:50,s:1,url:'http://x'}],t:[{t:'Когда\u202e, <img src=x>?',x:120,y:150}]}},'6.6.6.6');assert(r.o.ok&&r.o.k==='rc');const card=r.o.id;
  const kept=store.get('wall-test-memes/'+card).rc;assert.strictEqual(kept.a,'');assert.strictEqual(kept.c[0].x,240);assert(!JSON.stringify(kept).match(/evil|http|\\u202e|\u202e/));assert(!store.has('wall-test-img/'+card));
  assert(!JSON.stringify((await G()).o).includes(card));assert(!JSON.stringify((await G({lib:'1'})).o).includes(card));clock+=5000;assert.strictEqual((await G({head:'1'})).o.wait,1);
  // проверяющий по токену GitHub: чужая подпись, репозиторий, процесс, адресат и просроченный токен не проходят; прав только на очередь
  const gh=(b,o,k)=>adm(b,'GitHub '+ghTok(o,k));
  for(const [o,k] of [[{},RSA2],[{repository_id:'1'}],[{repository_owner_id:'1'}],[{aud:'other'}],[{exp:clock/1000-90}],[{iss:'https://evil'}],[{job_workflow_ref:'ainexdaniel-afk/gosrasstrel/.github/workflows/other.yml@refs/heads/main'}],[{job_workflow_ref:'ainexdaniel-afk/gosrasstrel/.github/workflows/wall-moderation.yml@refs/heads/x'}]])assert.strictEqual((await gh({action:'list'},o,k)).code,403);
  // ветка wall-check: разрешение автора от 28.12.2026, права те же, только очередь
  {const W={job_workflow_ref:'ainexdaniel-afk/gosrasstrel/.github/workflows/wall-moderation.yml@refs/heads/wall-check'};assert.strictEqual((await gh({action:'list'},W)).code,200);for(const a of ['setcfg','removeAll','unpost'])assert.strictEqual((await gh({action:a,id:'x'},W)).code,403);}
  assert.strictEqual((await call('POST',null,{action:'list'},'9.9.9.9','GitHub '+ghTok({job_workflow_ref:'ainexdaniel-afk/gosrasstrel/.github/workflows/wall-moderation.yml@refs/heads/stena'}))).code,403,'тестовая ветка не видит боевую очередь');
  for(const a of ['setcfg','getcfg','unpost','removeAll'])assert.strictEqual((await gh({action:a,id:card,open:false})).code,403);assert.strictEqual((await gh({action:'list',status:'live'})).code,403);
  r=await gh({action:'list'});assert.strictEqual(r.o.items.length,1);assert.strictEqual(r.o.items[0].rc.t[0].t,kept.t[0].t);
  assert((await gh({action:'approve',id:card,tag:'когда <гусь>'})).o.ok);clock+=21000;r=(await G({lib:'1'})).o.items.find(x=>x.id===card);assert(r.rc&&r.g==='когда гусь');
  assert(!(await gh({action:'remove',id:card})).o.ok,'опубликованное проверяющий не снимает');
  r=await post({it:['u:'+card],d:dev(7)},'7.7.7.7');assert(r.o.ok&&r.o.item.u['u:'+card][3].b==='brick');await adm({action:'remove',id:card});
  // подпись для поиска: из неё остаются только слова, до решения её никто не видит, под картинкой и в поиске она после одобрения
  clock+=61000;r=await send({d64:dirty.toString('base64'),k:'graf',tag:'#Катёнок <b>t.me/spam @nick 8 999 123-45-67 сайт.рф',tx:'катёнок ждёт расстрел. '+'я'.repeat(400),d:dev(20)},'20.0.0.1');const kt=r.o.id;
  assert.strictEqual(store.get('wall-test-memes/'+kt).tag,'Катёнок');assert(store.get('wall-test-memes/'+kt).tx.startsWith('катёнок ждёт расстрел')&&store.get('wall-test-memes/'+kt).tx.length<=160);
  assert(!JSON.stringify((await G()).o).includes('Катёнок'));r=(await adm({action:'list'})).o.items.find(x=>x.id===kt);assert(r.tag==='Катёнок'&&r.tx);
  assert((await adm({action:'approve',id:kt,tag:'катёнок'})).o.ok);clock+=21000;r=(await G()).o.items.find(x=>x.it[0]==='u:'+kt);assert.deepStrictEqual(r.u['u:'+kt],[800,400,'graf',0,0,'катёнок']);
  r=(await G({lib:'1'})).o.items.find(x=>x.id===kt);assert(r.g==='катёнок'&&r.t.startsWith('катёнок ждёт'));
  r=await post({it:['u:'+kt],d:dev(21)},'20.0.0.2');assert.strictEqual(r.o.item.u['u:'+kt][5],'катёнок');const kr=r.o.item.id;clock+=4000;const c2=(await G()).o.cur;
  assert.strictEqual((await gh({action:'tag',id:kt,tag:'x'})).code,403,'подпись на стене меняет только автор сайта');
  clock+=30000;assert.strictEqual((await adm({action:'tag',id:kt,tag:'кот #расстрел'})).o.tag,'кот расстрел');clock+=4000;r=await G({after:String(c2)});assert.strictEqual(r.o.items.find(x=>x.id===kr).u['u:'+kt][5],'кот расстрел');
  assert((await adm({action:'tag',id:kt,tag:''})).o.ok);assert.strictEqual(store.get('wall-test/'+kr).u['u:'+kt].length,3);await adm({action:'remove',id:kt});assert(!(await adm({action:'tag',id:kt,tag:'x'})).o.ok);
  // проверяющий не прислал своих слов: подпись автора остаётся
  clock+=61000;r=await send({d64:dirty.toString('base64'),k:'graf',tag:'ёжик',d:dev(22)},'20.0.0.3');const ez=r.o.id;assert((await gh({action:'approve',id:ez})).o.ok);assert.strictEqual(store.get('wall-test-memes/'+ez).tag,'ёжик');await adm({action:'remove',id:ez});
  // 18+: мат в карточке отмечается сам, проверяющий может поставить и снять метку, живая карточка меняется и в записях
  {const card=async(rc,tag,d,ip)=>{clock+=61000;const z=(await send({rc,tag,d:dev(d)},ip)).o;assert(z.ok,JSON.stringify(z));return z.id;},it=async id=>{clock+=61000;return (await G({lib:'1'})).o.items.find(x=>x.id===id);},pst=async id=>(await G({before:String(clock+1)})).o.items.find(x=>x.it[0]==='u:'+id).u['u:'+id];
    const a=await card({k:'s',c:'goose',e:'angry',t:'Охуеть'},'гусь',40,'30.0.0.1');assert.strictEqual((await adm({action:'list'})).o.items.find(x=>x.id===a).x18,true);assert((await gh({action:'approve',id:a})).o.ok);assert.strictEqual((await it(a)).m,1);assert.strictEqual((await pst(a))[6],1);
    const c=await card({k:'s',c:'goose',e:'angry',t:'Когда?'},'',41,'30.0.0.2');assert.strictEqual((await adm({action:'list'})).o.items.find(x=>x.id===c).x18,false);assert((await adm({action:'approve',id:c,tag:'',x18:false})).o.ok);assert.strictEqual((await it(c)).m,0);assert.strictEqual((await pst(c)).length,4);
    assert((await adm({action:'tag',id:c,tag:'',x18:true})).o.x18);assert.strictEqual((await pst(c))[6],1);assert((await adm({action:'tag',id:c,tag:'гусь',x18:false})).o.ok);assert.deepStrictEqual((await pst(c)).slice(4),[0,'гусь']);
    assert((await adm({action:'tag',id:a,tag:'гусь',x18:false})).o.ok);assert.strictEqual((await pst(a))[6],0,'метку сняли вручную');
    for(const x of [a,c])await adm({action:'remove',id:x});}
  // скрытая по слову автора карточка: пропадает из набора, ленты, старых записей и счётчика, клеить её нельзя, в базе всё остаётся и возвращается
  {clock+=61000;const z=(await send({d64:dirty.toString('base64'),k:'graf',tag:'ёлка',d:dev(50)},'31.0.0.1')).o.id;assert((await gh({action:'approve',id:z})).o.ok);const p1=(await post({it:['u:'+z,'s3'],d:dev(51)},'31.0.0.2')).o.item.id;clock+=61000;
    const w=(await G()).o,snap=JSON.stringify([...store].filter(([k])=>k.startsWith('wall-test')&&!k.includes('-sys')));assert(w.items.some(x=>x.id===p1));
    const h2=require('../functions/wall')(admin,null,{raw:true,quiet:true,now:()=>clock,fetch:kfetch,off:[z]}),c2=(m,q,b,tok)=>new Promise(r=>{const res={code:200,set(){},status(c){this.code=c;return this;},json(o){r({code:this.code,o});},send(b){r({code:this.code,b});},end(){r({code:this.code});}};h2({method:m,query:q||{},body:b,headers:Object.assign({'x-forwarded-for':'31.0.0.9'},tok?{authorization:'Bearer '+tok}:{})},res);});
    const v=(await c2('GET',{t:'1'})).o,has=o=>JSON.stringify(o).includes(z);assert(!has(v)&&v.items.length);assert.strictEqual(v.total,w.total-2);assert(!has((await c2('GET',{t:'1',lib:'1'})).o));assert(!has((await c2('GET',{t:'1',before:String(clock+1)})).o));assert.strictEqual((await c2('GET',{t:'1',img:z})).code,404);
    assert((await c2('GET',{t:'1',after:String(w.cur),p:'1'})).o.gone.includes(p1),'открытая страница убирает запись сама');
    assert.strictEqual((await c2('POST',null,{action:'post',t:1,av:'goose',d:dev(52),it:['u:'+z]})).o.error,'gone');assert(!has((await c2('POST',null,{action:'list',status:'live',t:1},'boss')).o));
    assert.strictEqual(JSON.stringify([...store].filter(([k])=>k.startsWith('wall-test')&&!k.includes('-sys'))),snap,'в базе ничего не изменилось');assert((await G()).o.items.some(x=>x.id===p1));await adm({action:'remove',id:z});}
  // набор больше четырёхсот: странице последние 400, остальные находит поиск на сервере; очередь — самые старые первыми
  {for(let i=0;i<430;i++)store.set('wall-test-memes/bulk'+String(i).padStart(16,'0'),{k:'rc',w:194,h:184,rc:{k:'s',c:'goose',e:'ok',t:i<3?'Старая карта':'Карта',p:0},status:'live',at:i,liveAt:1000+i,mod:clock,uses:1});clock+=61000;
    const l=(await G({lib:'1'})).o;assert.strictEqual(l.items.length,400);assert.strictEqual(l.more,true);assert(!l.items.some(x=>x.rc&&x.rc.t==='Старая карта'));const f=(await G({lib:'1',find:'старые карты'})).o.items;assert(f.length&&f[0].rc.t==='Старая карта');assert.strictEqual((await G({lib:'1',find:' '})).code,400);
    for(let i=0;i<430;i++)store.delete('wall-test-memes/bulk'+String(i).padStart(16,'0'));
    for(let i=0;i<50;i++)store.set('wall-test-memes/wait'+String(99-i).padStart(16,'0'),{k:'rc',w:1,h:1,rc:{k:'s',c:'goose',e:'ok',t:'Х',p:0},status:'wait',at:5000+i,av:'goose'});const q=(await gh({action:'list'})).o;assert.strictEqual(q.items.length,40);assert(q.all>=50&&q.items.every((x,i)=>!i||x.at>=q.items[i-1].at)&&q.items[0].at===5000);for(let i=0;i<50;i++)store.delete('wall-test-memes/wait'+String(99-i).padStart(16,'0'));}
  // закрытая стена, удаление записи, запрет на день, отдельная боевая лента
  // толпа: одновременные записи получают разные номера подряд и все попадают на стену
  clock+=61000;{const was=(await G()).o,rs=await Promise.all(Array.from({length:130},(_,i)=>post({it:['s'+(i+1)],d:dev('crowd'+i)},'10.0.'+(i%9)+'.'+i)));assert(rs.every(x=>x.o.ok));
    const ns=rs.map(x=>x.o.item.n).sort((a,b)=>a-b);assert.strictEqual(new Set(ns).size,130);assert.strictEqual(ns[129]-ns[0],129);assert.strictEqual((await G()).o.total,was.total+130);}
  await adm({action:'setcfg',open:false});clock+=61000;assert.strictEqual((await post({it:['s1']})).o.error,'closed');await adm({action:'setcfg',open:true});
  assert((await adm({action:'unpost',id:first})).o.ok);
  r=await send({d64:dirty.toString('base64'),k:'graf',d:dev(8)},'8.8.8.8');assert.strictEqual(r.o.k,'graf');r=await adm({action:'removeAll',id:r.o.id});assert.strictEqual(r.o.n,1);clock+=61000;assert.strictEqual((await send({d64:dirty.toString('base64'),k:'graf',d:dev(8)},'8.8.8.8')).o.error,'ban');
  assert.strictEqual((await call('GET',{})).o.items.length,0);assert((await G({after:'5'})).o.reset);assert(Array.isArray((await G({before:String(clock)})).o.items));assert.strictEqual((await adm({action:'getcfg'})).o.wait,0);
  assert((await post({it:['c1','c'+NCITY],d:dev(77)},'7.7.7.7')).o.ok); // города
  // партнёр: между карточками не меньше 30 записей и 15 минут, рядом с объявлением портала не встаёт, место одно у всех
  for(const [step,cnt,min,max] of [[12e3,900,10,13],[60e3,200,5,7],[6e5,120,3,4]]){ // пять записей в минуту, одна в минуту, одна в десять минут
    clock+=36e5;const ads=[];let lastN=0,lastAt=0,l;
    for(let i=0;i<cnt;i++){clock+=step;l=(await post({it:['s1'],d:dev(1000+i%60)},'6.6.'+(i%250)+'.6')).o.item;assert(l,'запись '+i);if(l.ad){ads.push(l);}}
    ads.forEach((x,i)=>{assert(x.n%12>=3&&x.n%12<=9);if(i){assert(x.n-ads[i-1].n>=30,'записи');assert(x.at-ads[i-1].at>=9e5,'время');assert.strictEqual(x.ad,ads[i-1].ad+1);}});
    assert(ads.length>=min&&ads.length<=max,step+': '+ads.length);
    clock+=60e3;const f=(await G({before:String(ads[ads.length-1].at+1)})).o.items;assert.strictEqual(f.find(x=>x.id===ads[ads.length-1].id).ad,ads[ads.length-1].ad);}
  {clock+=36e5;const rs=await Promise.all(Array.from({length:200},(_,i)=>post({it:['s1'],d:dev(3000+i)},'5.5.'+(i%200)+'.5')));assert.strictEqual(rs.filter(x=>x.o.item&&x.o.item.ad).length,1,'залп: одна карточка');}
  console.log('Стена: все проверки прошли, стикеров '+NST+', гифок '+NGIF);
})().catch(e=>{console.error(e);process.exit(1);});
// в скриптах страницы имя на верхнем уровне занято один раз: переменная с именем функции молча её затирает
for(const f of ['wall.js','wall-make.js','wall-draw.js','wall-admin.js']){const s=require('fs').readFileSync(__dirname+'/../dist/'+f,'utf8'),n={};for(const l of s.split('\n')){const m=/^(?:async )?function (\w+)/.exec(l);if(m)(n[m[1]]=n[m[1]]||[]).push('f');const v=/^(?:var|let|const) (.*)/.exec(l);if(v){let d=0,t='';for(const c of v[1]){if('([{'.includes(c))d++;if(')]}'.includes(c))d--;t+=d&&!'([{'.includes(c)?' ':c;}t.split(';')[0].split(',').forEach(x=>{const k=/^\s*(\w+)/.exec(x);if(k)(n[k[1]]=n[k[1]]||[]).push('v');});}}
  for(const k in n)assert(!(n[k].includes('f')&&n[k].length>1),f+': имя '+k+' занято дважды');}
