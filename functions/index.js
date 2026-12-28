// Живой счётчик талонов «Госрасстрела».
// GET  /api/count  -> {count}
// POST /api/count  -> +1 (один раз на талон), {count}; тело {reason:N} добавляет +1 к причине обращения
// POST /api/count  {visit:1} -> +1 к заходам за сегодня (по Москве). Клиент шлёт не чаще раза в 30 минут на браузер.
// GET ?x=1 и POST {x:1,...}: города, «приведи друга», особые талоны (см. extras ниже).
// GET отдаёт и visits: заходы за сегодняшний день по Москве, и total: заходы за всё время (с 21.12).
const {onRequest}=require('firebase-functions/v2/https');
const admin=require('firebase-admin');
admin.initializeApp();
const db=admin.firestore();
const ref=db.collection('gosrasstrel').doc('counter');

// Стартовое число: посетители по Яндекс Метрике до запуска счётчика.
const SEED=445; // посетители по Метрике 21.12.2026 с 09:20 до ~10:00 по Алматы
// Простая защита от накрутки: не чаще одного +1 с одного IP за 20 секунд (в пределах инстанса).
const seen=new Map();

/* ---------- заходы за день ----------
   Нагрузка: каждый заход не пишет в базу. Инстанс копит заходы в памяти и раз в 3 секунды
   одной записью добавляет их в свой «шард» документа дня (до 20 шардов, без гонок за один документ). */
const VBASE={'2026-12-21':58000}; // заходы по Метрике 21.12 до запуска счётчика (визиты на момент выкладки)
const SHARD='s'+Math.floor(Math.random()*20);
const mskDay=()=>new Date(Date.now()+3*3600e3).toISOString().slice(0,10);
const vref=day=>db.collection('gosrasstrel').doc('visits-'+day);
let vPend=0,vPendDay=null,vFlushAt=0,vCache={day:null,n:0,at:0};
const vSeen=new Map();
async function vFlush(force){
  if(!vPend)return;const now=Date.now();if(!force&&now-vFlushAt<3000)return;
  const n=vPend,day=vPendDay;vPend=0;vFlushAt=now;
  try{await vref(day).set({[SHARD]:admin.firestore.FieldValue.increment(n)},{merge:true});if(vCache.day===day)vCache.n+=n;if(tCache.at)tCache.n+=n;}
  catch(e){if(vPendDay===day)vPend+=n;console.error('visits flush',e);}
}
async function vTotal(){
  const day=mskDay(),now=Date.now();
  if(vCache.day!==day||now-vCache.at>5000){
    const s=await vref(day).get();const d=s.exists?s.data():{};
    let n=VBASE[day]||0;for(const k in d){if(/^s\d+$/.test(k))n+=Number(d[k])||0;}
    vCache={day,n,at:now};
  }
  return vCache.n+(vPendDay===day?vPend:0);
}

/* ---------- заходы за всё время: сумма всех дней с 21.12 (день запуска счётчика) ----------
   Прошлые дни меняются редко, поэтому весь итог перечитывается не чаще раза в 5 секунд на инстанс. */
const VSTART=Date.UTC(2026,11,21);
let tCache={n:0,at:0};
function vDays(){const out=[],end=mskDay();for(let t=VSTART;;t+=864e5){const d=new Date(t).toISOString().slice(0,10);out.push(d);if(d>=end||out.length>400)break;}return out;}
async function vAll(){
  const now=Date.now();
  if(!tCache.at||now-tCache.at>5000){
    const days=vDays();const snaps=await db.getAll(...days.map(vref));
    let n=0;snaps.forEach((s,i)=>{n+=VBASE[days[i]]||0;const d=s.exists?s.data():{};for(const k in d){if(/^s\d+$/.test(k))n+=Number(d[k])||0;}});
    tCache={n,at:now};
  }
  return tCache.n+vPend;
}


/* ---------- новинки 22.12: битва городов, «приведи друга», час особых талонов ----------
   Отдельный вход (тело или запрос с x=1), старые счётчики не трогает.
   t=1 — тестовый сайт: всё пишется в отдельную коллекцию gosrasstrel-test, основной рейтинг не задевается.
   Горячие документы (города, особые талоны за день) пишутся пачками раз в 3 секунды, как заходы. */
const NCITY=200;
const nsOf=t=>t?'gosrasstrel-test':'gosrasstrel';
const xdoc=(ns,id)=>db.collection(ns).doc(id);
const REFRE=/^[2-9A-HJ-NP-Z]{8}$/;
let xPend=new Map(),xFlushAt=0;
function xAdd(ns,id,field,n){const k=ns+'/'+id;let m=xPend.get(k);if(!m){m={};xPend.set(k,m);}m[field]=(m[field]||0)+n;}
async function xFlush(force){
  if(!xPend.size)return;const now=Date.now();if(!force&&now-xFlushAt<3000)return;
  const batch=xPend;xPend=new Map();xFlushAt=now;
  await Promise.all([...batch].map(async([k,m])=>{const [ns,id]=k.split('/');const upd={};for(const f in m)upd[f]=admin.firestore.FieldValue.increment(m[f]);
    try{await xdoc(ns,id).set(upd,{merge:true});const c=xCache.get(k);if(c)for(const f in m)c.d[f]=(c.d[f]||0)+m[f];}
    catch(e){console.error('extras flush',k,e);for(const f in m)xAdd(ns,id,f,m[f]);}}));
}
const xCache=new Map();
async function xRead(ns,id){const k=ns+'/'+id,now=Date.now(),c=xCache.get(k);if(c&&now-c.at<5000)return c.d;
  const s=await xdoc(ns,id).get();const d=s.exists?s.data():{};xCache.set(k,{d,at:now});if(xCache.size>200)xCache.clear();return d;}
/* 23.12: раздача пропусков на воскрешение идёт с 04:00 МСК 23.12 до 10:00 МСК 24.12, через полночь.
   Весь этот отрезок считается одним днём раздачи 2026-12-23, иначе после полуночи счётчик обнулился бы. */
/* 23.12 ~20:50 МСК по слову автора: 24.12 ничего не выключаем, раздача идёт до 1 января 00:01 МСК, счётчики остаются общими */
function goldDay(){const t=Date.now();if(t>=Date.UTC(2026,11,23,1,0)&&t<Date.UTC(2026,11,31,21,1))return '2026-12-23';return mskDay();}
function sumShards(d){let n=0;for(const k in d){if(/^s\d+$/.test(k))n+=Number(d[k])||0;}return n;}
async function xState(ns,ref){
  const day=goldDay();const [cd,gd,vd]=await Promise.all([xRead(ns,'cities'),xRead(ns,'gold-'+day),xRead(ns,'resvote-'+day)]);
  const cities={};for(const k in cd){if(/^c\d+$/.test(k))cities[k]=Number(cd[k])||0;}
  const pend=xPend.get(ns+'/cities')||{};for(const k in pend)cities[k]=(cities[k]||0)+pend[k];
  const gp=xPend.get(ns+'/gold-'+day)||{};
  const vp=xPend.get(ns+'/resvote-'+day)||{};
  const out={cities,gold:sumShards(gd)+sumShards(gp),day,ex:Math.max(0,sumShards(vd)+sumShards(vp))};
  if(ref&&REFRE.test(ref)){const s=await xdoc(ns,'ref-'+ref).get();out.refs=s.exists?Number(s.data().n)||0:0;}
  return out;
}
const xSeen=new Map();
function xLimit(ip,kind,max){const key=kind+'|'+ip,now=Date.now(),w=xSeen.get(key);if(!w||now-w.t>600000){xSeen.set(key,{t:now,n:1});if(xSeen.size>30000)xSeen.clear();return true;}if(w.n>=max)return false;w.n++;return true;}
async function extras(req,res,ip,body){
  const isGet=req.method==='GET';const q=isGet?req.query:body;const ns=nsOf(String(q.t)==='1');
  if(isGet){const ref=String(req.query.ref||'');res.set('Cache-Control',ref?'public, max-age=20, s-maxage=20':'public, max-age=5, s-maxage=10');res.json(await xState(ns,ref));return;}
  res.set('Cache-Control','no-store');const got={};
  const ci=Number(body.city);
  if(Number.isInteger(ci)&&ci>=0&&ci<NCITY&&xLimit(ip,'city',3)){xAdd(ns,'cities','c'+ci,1);got.city=true;}
  const rf=String(body.ref||'');
  if(REFRE.test(rf)&&xLimit(ip,'ref',3)){try{await xdoc(ns,'ref-'+rf).set({n:admin.firestore.FieldValue.increment(1)},{merge:true});got.ref=true;}catch(e){console.error('ref',e);}}
  if(body.gold&&xLimit(ip,'gold',3)){xAdd(ns,'gold-'+goldDay(),SHARD,1);got.gold=true;}
  // выбор «на расстрел» вместо воскрешения: +1 когда выбрал, -1 когда передумал (одно устройство — один голос)
  const ex=Number(body.ex);
  if((ex===1||ex===-1)&&xLimit(ip,'ex',20)){xAdd(ns,'resvote-'+goldDay(),SHARD,ex);got.ex=true;}
  await xFlush(ns!=='gosrasstrel');
  res.json(Object.assign({ok:true,got},await xState(ns,'')));
}

exports.grCounter=onRequest({region:'us-central1',maxInstances:10,memory:'256MiB',cors:false},async(req,res)=>{
  try{
    await vFlush(false);await xFlush(false).catch(()=>{});
    if(req.method==='GET'&&String(req.query.x)==='1'){await extras(req,res,'',null);return;}
    if(req.method==='GET'){
      const [s,visits,total]=await Promise.all([ref.get(),vTotal().catch(()=>null),vAll().catch(()=>null)]);
      res.set('Cache-Control','public, max-age=5, s-maxage=10');
      const d=s.exists?s.data():{};res.json({count:d.count||SEED,reasons:d.reasons||{},visits,total});return;
    }
    if(req.method!=='POST'){res.status(405).end();return;}
    res.set('Cache-Control','no-store');
    const ip=String(req.headers['x-forwarded-for']||req.ip||'').split(',')[0].trim();
    let vb=req.body;if(typeof vb==='string'){try{vb=JSON.parse(vb);}catch(e){vb={};}}
    if(vb&&Number(vb.x)===1){await extras(req,res,ip,vb);return;}
    if(vb&&vb.visit){
      // защита от накрутки: не больше 30 заходов с одного IP за 10 минут (с запасом на мобильные сети с общим IP)
      const now=Date.now(),w=vSeen.get(ip);let ok=true;
      if(!w||now-w.t>600000)vSeen.set(ip,{t:now,n:1});else if(w.n>=30)ok=false;else w.n++;
      if(vSeen.size>20000)vSeen.clear();
      const day=mskDay();
      if(ok){if(vPendDay!==day){await vFlush(true);vPendDay=day;}vPend++;await vFlush(false);}
      const [visits,total]=await Promise.all([vTotal().catch(()=>null),vAll().catch(()=>null)]);
      res.json({visits,total});return;
    }
    const now=Date.now(),last=seen.get(ip)||0;
    if(now-last<20000){const s=await ref.get();const d=s.exists?s.data():{};res.json({count:d.count||SEED,reasons:d.reasons||{},skipped:true});return;}
    seen.set(ip,now);if(seen.size>5000)seen.clear();
    let body=req.body;if(typeof body==='string'){try{body=JSON.parse(body);}catch(e){body={};}}
    const rn=Number(body&&body.reason),rk=Number.isInteger(rn)&&rn>=0&&rn<40?'r'+rn:null;
    const out=await db.runTransaction(async t=>{const s=await t.get(ref);const d=s.exists?s.data():{};const c=(d.count||SEED)+1;const reasons=Object.assign({},d.reasons||{});
      if(rk)reasons[rk]=(reasons[rk]||0)+1;
      t.set(ref,{count:c,reasons,updated:admin.firestore.FieldValue.serverTimestamp()},{merge:true});return {count:c,reasons};});
    res.json(out);
  }catch(e){console.error(e);res.status(500).json({error:'counter'});}
});

// Раздел «Память»: присланные имена и модерация (см. memory.js)
exports.grMemory=require('./memory')(admin,onRequest);
// «Стена госрасстрела»: анонимная мемная лента и модерация (см. wall.js)
exports.grWall=require('./wall')(admin,onRequest);
