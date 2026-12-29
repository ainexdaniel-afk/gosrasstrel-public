// «Память» на сервере (functions/memory.js): коды с секретом дня, счёт свечей, ограничения формы, уборка вчерашних кодов.
const assert=require('assert'),crypto=require('crypto');
let clock=Date.UTC(2026,11,29,9,0);const RD=Date;global.Date=class extends RD{constructor(...a){super(...(a.length?a:[clock]));}static now(){return clock;}};
const store=new Map(),INC=n=>({__i:n});let nid=0;
const snap=(p,id)=>({id,ref:docRef(p,id),exists:store.has(p),data:()=>store.get(p)&&Object.assign({},store.get(p))});
const put=(p,d,m)=>{const o=m?Object.assign({},store.get(p)||{}):{};for(const k in d)o[k]=d[k]&&d[k].__i!==undefined?(o[k]||0)+d[k].__i:d[k];store.set(p,o);};
function docRef(p,id){return {id,p,get:async()=>snap(p,id),set:async(d,o)=>put(p,d,o&&o.merge),delete:async()=>{store.delete(p);}};}
const query=(c,w,l)=>({where:(f,op,v)=>query(c,[...w,[f,op,v]],l),limit:n=>query(c,w,n),get:async()=>{let r=[...store].filter(([p,d])=>p.startsWith(c+'/')&&w.every(([f,op,v])=>d[f]!==undefined&&(op==='<'?d[f]<v:d[f]===v)));if(l)r=r.slice(0,l);return {docs:r.map(([p])=>snap(p,p.slice(c.length+1)))};}});
const db={collection:c=>Object.assign(query(c,[],0),{doc:id=>docRef(c+'/'+id,id),add:async d=>put(c+'/n'+(++nid),d)}),runTransaction:async f=>f({get:r=>r.get(),set:(r,d,o)=>put(r.p,d,o&&o.merge)})};
const fs=()=>db;fs.FieldValue={increment:INC,serverTimestamp:()=>0};
const make=()=>{delete require.cache[require.resolve('../functions/memory')];return require('../functions/memory')({firestore:fs,auth:()=>({verifyIdToken:async()=>{throw 0;}})},(o,h)=>h);};
let h=make();
const call=(method,body,ip,query)=>new Promise(r=>{const res={code:200,set(){},status(c){this.code=c;return this;},json(o){r({code:this.code,o});},end(){r({code:this.code});}};h({method,query:query||{},body,headers:{'x-forwarded-for':ip||'1.2.3.4'}},res);});
const dev=n=>('dev'+n).padEnd(20,'x'),candle=(n,ip,t)=>call('POST',{action:'candle',d:dev(n),t},ip).then(r=>r.o);
const rl=()=>[...store.keys()].filter(k=>k.startsWith('memory-rl/'));
const form=(ip)=>call('POST',{action:'submit',name:'Имя Проверки',years:'1900',what:'Текст проверки длиннее двадцати знаков',source:'источник'},ip);
(async()=>{
  // счётчик продолжает с того числа, что было; старые записи без срока лежат как лежали
  store.set('memory-stats/candles',{n:21104});const oldIp='memory-rl/ci-'+crypto.createHash('sha256').update('gr-ci:1.2.3.4').digest('hex').slice(0,32);store.set(oldIp,{day:'2026-12-28',c:3});
  let r=await candle(1);assert.deepStrictEqual(r,{ok:true,candles:21105});
  r=await candle(1);assert.deepStrictEqual(r,{ok:false,candles:21105},'второй раз за день не считаем');
  assert.strictEqual((await candle(2)).candles,21106,'другое устройство в той же сети');
  // в базе нет ни адреса, ни устройства, ни кода, который можно посчитать без секрета
  const all=JSON.stringify([...store]);assert(!all.includes('1.2.3.4')&&!all.includes('dev1'));
  const guess=[];for(const pre of ['gr-ci:','ci:','gr-cd:','cd:',''])for(const x of ['1.2.3.4',dev(1)])guess.push(crypto.createHash('sha256').update(pre+x).digest('hex').slice(0,32));
  assert(!rl().filter(k=>k!==oldIp).some(k=>guess.some(g=>k.includes(g))),'код без секрета подобрать нельзя');
  // тридцать с одного адреса
  let ok=0;for(let i=0;i<40;i++)if((await candle(100+i,'5.5.5.5')).ok)ok++;assert.strictEqual(ok,30);
  assert.strictEqual(store.get('memory-stats/candles').n,21106+30);
  // форма: три в час, восемь в день
  for(let i=0;i<3;i++)assert.strictEqual((await form('6.6.6.6')).code,200);assert.strictEqual((await form('6.6.6.6')).code,429);
  // вторая копия функции берёт тот же секрет
  h=make();assert.strictEqual((await candle(1)).ok,false);
  // новый день: секрет другой, вчерашние коды стёрты, старая запись без срока цела, счёт свечей цел
  const s1=store.get('memory-rl/salt').v,was=rl().filter(k=>/\/(cd|ci|f)-/.test(k)&&k!==oldIp);assert(was.length>30);
  clock=Date.UTC(2026,11,29,21,5);h=make();r=await candle(1);assert(r.ok,'новый день, новая свеча');assert.strictEqual(r.candles,21137);
  assert.notStrictEqual(store.get('memory-rl/salt').v,s1);
  for(let i=0;i<4;i++)await candle(200+i,'7.7.7.'+i);
  assert(!was.some(k=>store.has(k)),'вчерашние коды стёрты');assert(store.has(oldIp));
  assert.strictEqual((await call('GET',null,'',{})).o.candles,store.get('memory-stats/candles').n);
  // тестовая копия пишет только в тестовые записи, что бы ей ни прислали
  const live=()=>JSON.stringify([...store].filter(([k])=>/^memory(-rl|-stats)?\//.test(k))),b=live();
  process.env.K_SERVICE='grmemorytest';h=make();assert.strictEqual((await candle(1)).candles,1);assert.strictEqual((await form('8.8.8.8')).code,200);assert.strictEqual(live(),b);
  console.log('Память: все проверки прошли');
})().catch(e=>{console.error(e);process.exit(1);});
