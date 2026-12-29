// Раздел «Память»: имена, которые присылают посетители.
// GET  /api/memory[?t=1]            -> {items:[одобренные]}
// POST /api/memory {action:'submit'} -> в очередь со статусом pending (на сайте не видно)
// POST /api/memory {action:'list'|'approve'|'reject'|'delete'} + Authorization: Bearer <Firebase ID token>
//   только для owner@example.com (подтверждённый адрес). Посетители базу напрямую не читают и не пишут.
// POST /api/memory {action:'candle',d:'<id устройства>'} -> общий счётчик свечей (одна свеча на устройство в сутки, не больше 30 с одного адреса в сутки)
// t=1 — тестовый сайт: отдельная коллекция memory-test.
// IP и код устройства в базу не пишутся: для ограничений хранится их HMAC с секретом, который меняется каждый день (как на Стене).
//   Прошлый секрет затирается новым, поэтому вчерашние коды нельзя ни подобрать, ни связать с сегодняшними, а сами они после полуночи по Москве стираются.
const crypto=require('crypto');
const ADMINS=['owner@example.com'];
const LIM={hour:3,day:8,globalDay:300};
const ONLY_TEST=process.env.K_SERVICE==='grmemorytest'; // тестовая копия функции: к боевым записям не прикасается и писем не шлёт

module.exports=function(admin,onRequest){
  const db=admin.firestore();
  const col=t=>db.collection(t?'memory-test':'memory');
  const mskDay=()=>new Date(Date.now()+3*3600e3).toISOString().slice(0,10);
  const rl=t=>db.collection(t?'memory-test-rl':'memory-rl');
  const midnight=()=>new Date(Date.parse(mskDay()+'T00:00:00+03:00')+864e5); // конец сегодняшнего дня по Москве
  /* секрет дня: случайный, один на всех, живёт в memory-rl/salt и каждый день пишется поверх вчерашнего */
  const salts={0:null,1:null};
  async function salt(t){
    const k=t?1:0,day=mskDay();if(salts[k]&&salts[k].day===day)return salts[k].v;
    const ref=rl(t).doc('salt');
    const v=await db.runTransaction(async tx=>{const d=await tx.get(ref);if(d.exists&&d.data().day===day)return d.data().v;
      const nv=crypto.randomBytes(24).toString('hex');tx.set(ref,{day,v:nv});return nv;});
    salts[k]={day,v};return v;
  }
  const mac=(k,s)=>crypto.createHmac('sha256',k).update(s).digest('hex').slice(0,32);
  /* вчерашние коды стираем понемногу вместе с новыми свечами: у каждого кода записан конец его дня (exp). Записи без exp не трогаем */
  const swept={0:0,1:0};
  async function sweep(t){
    const k=t?1:0,n=Date.now();if(n<swept[k])return;
    try{const s=await rl(t).where('exp','<',new Date(n)).limit(25).get();if(s.docs.length<25)swept[k]=n+6e5;await Promise.all(s.docs.map(d=>d.ref.delete()));}catch(e){console.error('memory sweep',e.message);}
  }
  const clean=(s,max)=>String(s==null?'':s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g,'').replace(/[ \t]+/g,' ').trim().slice(0,max);
  let cache={0:null,1:null};
  const stat=t=>db.collection(t?'memory-test-stats':'memory-stats').doc('candles');
  let ccache={0:null,1:null};
  async function candles(t){
    const c=ccache[t?1:0];if(c&&Date.now()-c.at<15000)return c.n;
    const s=await stat(t).get();const n=s.exists?(s.data().n||0):0;ccache[t?1:0]={n,at:Date.now()};return n;
  }
  async function lightCandle(t,ip,dev){
    const day=mskDay();
    const key=await salt(t),hd=mac(key,'cd:'+dev),hi=mac(key,'ci:'+ip),rc=rl(t),exp=midnight();
    const dref=rc.doc('cd-'+hd),iref=rc.doc('ci-'+hi),gref=rc.doc('cday-'+day),sref=stat(t);
    return db.runTransaction(async tx=>{
      const [d,i,g,s]=await Promise.all([tx.get(dref),tx.get(iref),tx.get(gref),tx.get(sref)]);
      const n=s.exists?(s.data().n||0):0;
      const ic=(i.exists&&i.data().day===day)?(i.data().c||0):0;
      const gc=g.exists?(g.data().c||0):0;
      if((d.exists&&d.data().day===day)||ic>=30||gc>=50000)return {ok:false,n};
      tx.set(dref,{day,exp});tx.set(iref,{day,c:ic+1,exp});tx.set(gref,{c:gc+1});
      tx.set(sref,{n:admin.firestore.FieldValue.increment(1)},{merge:true});
      return {ok:true,n:n+1};
    });
  }

  async function approved(t){
    const c=cache[t?1:0];if(c&&Date.now()-c.at<30000)return c.items;
    const snap=await col(t).where('status','==','approved').limit(500).get();
    const items=snap.docs.map(d=>{const x=d.data();return {id:d.id,name:x.name,years:x.years||'',what:x.what,source:x.source,at:x.decidedAt?x.decidedAt.toMillis():0};})
      .sort((a,b)=>a.at-b.at).map(({at,...r})=>r);
    cache[t?1:0]={items,at:Date.now()};return items;
  }

  async function rateOk(t,ip){
    const ref=rl(t).doc('f-'+mac(await salt(t),'mem:'+ip)),gref=rl(t).doc('day-'+mskDay()),exp=midnight();
    return db.runTransaction(async tx=>{
      const [s,g]=await Promise.all([tx.get(ref),tx.get(gref)]);
      const now=Date.now();const ts=(s.exists&&Array.isArray(s.data().ts)?s.data().ts:[]).filter(x=>now-x<864e5);
      const n=g.exists?(g.data().n||0):0;
      if(ts.filter(x=>now-x<36e5).length>=LIM.hour||ts.length>=LIM.day||n>=LIM.globalDay)return false;
      ts.push(now);tx.set(ref,{ts,exp});tx.set(gref,{n:n+1},{merge:true});return true;
    });
  }

  // Уведомления в Telegram: токен и чат хранятся только на сервере (memory-config/telegram), на страницу не уходят.
  const tgRef=db.collection('memory-config').doc('telegram');
  async function tg(token,method,body){
    const ctl=new AbortController();const tm=setTimeout(()=>ctl.abort(),6000);
    try{const r=await fetch('https://api.telegram.org/bot'+token+'/'+method,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body||{}),signal:ctl.signal});
      return await r.json();}finally{clearTimeout(tm);}
  }
  async function tgSend(text){
    const c=await tgRef.get();if(!c.exists)return false;const x=c.data();if(!x.token||!x.chatId)return false;
    const r=await tg(x.token,'sendMessage',{chat_id:x.chatId,text,disable_web_page_preview:true});return !!(r&&r.ok);
  }
  async function notify(t,v){
    if(ONLY_TEST)return;
    try{
      const host=t?'gosrasstrel-test.web.app':'gosrasstrel-queue.web.app';
      const text=(t?'[тестовый сайт] ':'')+'Новое имя ждёт проверки в «Памяти»\n\n'+v.name+(v.years?' ('+v.years+')':'')+'\n'+v.what.slice(0,500)+'\n\nИсточник: '+v.source+'\n\nПроверить и опубликовать: https://'+host+'/memory-admin.html';
      await tgSend(text);
    }catch(e){console.error('tg notify',e.message);}
  }

  async function who(req){
    const m=/^Bearer (.+)$/.exec(req.headers.authorization||'');if(!m)return null;
    try{const u=await admin.auth().verifyIdToken(m[1]);return (u.email_verified&&ADMINS.includes(String(u.email).toLowerCase()))?u:null;}catch(e){return null;}
  }

  return onRequest({region:'us-central1',maxInstances:5,memory:'256MiB',cors:false},async(req,res)=>{
    try{
      res.set('X-Robots-Tag','noindex');
      if(req.method==='GET'){
        const t=ONLY_TEST||String(req.query.t)==='1';
        res.set('Cache-Control','public, max-age=30, s-maxage=60');
        const [items,n]=await Promise.all([approved(t),candles(t)]);
        res.json({items,candles:n});return;
      }
      if(req.method!=='POST'){res.status(405).end();return;}
      res.set('Cache-Control','no-store');
      let b=req.body;if(typeof b==='string'){try{b=JSON.parse(b);}catch(e){b={};}}b=b||{};
      const t=ONLY_TEST||Number(b.t)===1;

      if(b.action==='candle'){
        const dev=String(b.d||'');if(!/^[A-Za-z0-9]{16,40}$/.test(dev)){res.status(400).json({error:'d'});return;}
        const ip=String(req.headers['x-forwarded-for']||req.ip||'').split(',')[0].trim();
        const [r]=await Promise.all([lightCandle(t,ip,dev),sweep(t)]);ccache[t?1:0]={n:r.n,at:Date.now()};
        res.json({ok:r.ok,candles:r.n});return;
      }

      if(b.action==='submit'){
        if(b.hp){res.json({ok:true});return;} // ловушка для ботов: делаем вид, что всё хорошо
        const v={name:clean(b.name,120),years:clean(b.years,40),what:clean(b.what,800),source:clean(b.source,500)};
        if(v.name.length<3||v.what.length<20||v.source.length<4){res.status(400).json({error:'fields'});return;}
        const ip=String(req.headers['x-forwarded-for']||req.ip||'').split(',')[0].trim();
        const [free]=await Promise.all([rateOk(t,ip),sweep(t)]);if(!free){res.status(429).json({error:'rate'});return;}
        await col(t).add(Object.assign({},v,{status:'pending',createdAt:admin.firestore.FieldValue.serverTimestamp()}));
        await notify(t,v);
        res.json({ok:true});return;
      }

      const u=await who(req);
      if(!u){res.status(403).json({error:'auth'});return;}
      if(b.action==='list'){
        const st=['pending','approved','rejected'].includes(b.status)?b.status:'pending';
        const snap=await col(t).where('status','==',st).limit(300).get();
        const items=snap.docs.map(d=>{const x=d.data();return {id:d.id,name:x.name,years:x.years||'',what:x.what,source:x.source,status:x.status,
          createdAt:x.createdAt?x.createdAt.toMillis():0,decidedAt:x.decidedAt?x.decidedAt.toMillis():0};}).sort((a,b2)=>b2.createdAt-a.createdAt);
        res.json({items,me:u.email});return;
      }
      if(b.action==='tgstatus'){
        const c=await tgRef.get();const x=c.exists?c.data():{};
        res.json({on:!!(x.token&&x.chatId),pending:!!(x.token&&!x.chatId),chat:x.chatName||'',bot:x.botName||''});return;
      }
      if(b.action==='tgoff'){await tgRef.delete();res.json({ok:true});return;}
      if(b.action==='tgtest'){const ok=await tgSend('Проверка: уведомления о новых именах в «Памяти» работают.');res.json({ok});return;}
      if(b.action==='tgset'){
        let token=String(b.token||'').trim();
        if(!token){const c=await tgRef.get();token=c.exists?(c.data().token||''):'';}
        if(!/^\d{5,15}:[A-Za-z0-9_-]{30,60}$/.test(token)){res.status(400).json({error:'token'});return;}
        const me=await tg(token,'getMe');
        if(!me||!me.ok){res.status(400).json({error:'token'});return;}
        const up=await tg(token,'getUpdates',{limit:50,timeout:0});
        const msgs=((up&&up.result)||[]).map(u=>u.message||u.edited_message).filter(m=>m&&m.chat&&m.chat.type==='private');
        const last=msgs[msgs.length-1];
        const botName='@'+(me.result.username||'');
        if(!last){await tgRef.set({token,botName,updatedAt:admin.firestore.FieldValue.serverTimestamp()});res.json({ok:false,need:'start',bot:botName});return;}
        const chatName=[last.chat.first_name,last.chat.last_name].filter(Boolean).join(' ')||(last.chat.username?'@'+last.chat.username:'');
        await tgRef.set({token,botName,chatId:last.chat.id,chatName,updatedAt:admin.firestore.FieldValue.serverTimestamp()});
        const ok=await tgSend('Готово. Сюда будут приходить новые имена, которые присылают в «Память». Публикуются они только после вашей проверки.');
        res.json({ok,chat:chatName,bot:botName});return;
      }

      const id=String(b.id||'');if(!/^[A-Za-z0-9]{10,40}$/.test(id)){res.status(400).json({error:'id'});return;}
      const ref=col(t).doc(id);
      if(b.action==='approve'||b.action==='reject'){
        const upd={status:b.action==='approve'?'approved':'rejected',decidedAt:admin.firestore.FieldValue.serverTimestamp(),decidedBy:u.email};
        if(b.action==='approve'&&b.edit){const e=b.edit;
          if(e.name!=null)upd.name=clean(e.name,120);if(e.years!=null)upd.years=clean(e.years,40);
          if(e.what!=null)upd.what=clean(e.what,800);if(e.source!=null)upd.source=clean(e.source,500);}
        await ref.update(upd);cache={0:null,1:null};res.json({ok:true});return;
      }
      if(b.action==='delete'){await ref.delete();cache={0:null,1:null};res.json({ok:true});return;}
      res.status(400).json({error:'action'});
    }catch(e){console.error('memory',e);res.status(500).json({error:'server'});}
  });
};
