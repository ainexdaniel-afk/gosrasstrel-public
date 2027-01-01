// «Стена госрасстрела»: анонимная мемная лента. Текст писать нельзя: запись состоит из готовых стикеров, гифок и проверенных мемов посетителей.
// GET  /api/wall[?t=1]        -> {items,total,cur}: последние записи
// GET  /api/wall?before=<at>  -> {items}: записи старше
// GET  /api/wall?after=<cur>  -> {items,gone,total,cur}: что изменилось (страница спрашивает раз в несколько секунд, отвечает CDN)
// GET  /api/wall?head=1       -> {total,last,wait}: счётчик для кнопки на главной и сколько карточек ждёт проверки
// GET  /api/wall?lib=1        -> {items}: «Народное», проверенные мемы посетителей
// GET  /api/wall?img=<id>     -> картинка проверенного мема
// GET  /api/wall?vw=pol|byt|lov|city|q|top [&c=c12] -> {items,n}: виды ленты: темы, город, ответы на вопрос дня, топ за сутки по сердечкам
// у вида города ещё w:{n,t:[[стикер времени,голосов]],p:[[стикер места,голосов]]}: что выбирают в этом городе за двое суток
// GET  /api/wall?vw=reb    -> {items}: музыкальные ребусы: последние от посетителей и готовые от портала (id reb1…). Правильный ответ не отдаём никогда, только четыре варианта
// GET  /api/wall?st=<id,id>   -> {id:'wait'|'live'|'del'}: судьба своей карточки
// GET  /api/wall?gif=<слова>&p=1 -> поиск гифок в KLIPY (если автор сайта вставил ключ); каждая находка подписана, чтобы на стену нельзя было подсунуть чужой адрес
// POST /api/wall {action:'post',av,it:['s1','g2','u:<id>','k:<slug>'],re}: до трёх наклеек, висит сразу
// POST /api/wall {action:'meme',av,d64,k} или {action:'meme',av,rc}: свой мем, стикер, гифка, рисунок или карточка из конструктора (rc — рецепт: фон, персонажи, фраза); на стену попадает только после проверки
// POST /api/wall {action:'post',…,rb:<номер песни>}: музыкальный ребус, до пяти наклеек; сервер сам добавляет к песне три чужих варианта
// POST /api/wall {action:'guess',id,a:<номер песни>} -> {ok,ans,n,w}: ответ на ребус; кто отвечал, не записывается, хранится только «ответили» и «угадали»
// POST /api/wall {action:'like'|'report'}
// POST /api/wall {action:'list'|'approve'|'remove'|'removeAll'|'unpost'|'getcfg'|'setcfg'} + Authorization: Bearer <Firebase ID token>, только автор сайта
// Проверяющий (Claude) ходит через GitHub Actions: .github/workflows/wall-moderation.yml предъявляет одноразовый токен GitHub (OIDC), ключей нигде нет; ему доступны только list, approve и remove для очереди.
// t=1 — тестовый сайт: отдельные коллекции wall-test*.
// IP в базу не пишется: для ограничений частоты хранится его HMAC с солью, которая меняется каждый день.
const crypto=require('crypto');
const {cleanMedia}=require('./wall-media');
const {cleanCard}=require('./wall-card');
const mat=require('./wall-mat');
const auto=require('./wall-auto'),TEMY=require('./wall-temy');
const SONGS=require('./wall-songs'),REB=require('./wall-reb').map((r,i)=>{const [n,...it]=r.split(' ');return {id:'reb'+(i+1),n:Number(n),it};});
require('./wall-find');const find=globalThis.GRFind.index; // тот же поиск, что на странице (копия dist/wall-find.js)
const ADMINS=['owner@example.com'];
const AVATARS=new Set('goose brick penguin omsk list capy mayo pigeon printer berry banana cat router canister jacket cake airfryer plane champ cactus robot kettle alien tea mandarin frog pelmen ghost owl battery popper slipper snow tree bulb ficus tv fridge rub phone clock stamp bear fish elephant ikra bus window dog ticket znak'.split(' '));
const NST=654,NGIF=358,NCITY=129,NWORD=570,NPIC=151,NTIME=48,NPLACE=32,NBUN=32,NNY=48,NNAV=26,PAGE=30,KEEP=15*60e3,TICK=5000;
// GAP: одна запись в 15 секунд с одного устройства, MGAP: свои карточки раз в минуту, чтобы не забили очередь на проверку. По адресу предел мягче: в мобильных сетях под одним IP сидят сотни разных людей.
const GAP=15e3,MGAP=60e3,SHARDS=10;
const LIM={devDay:600,ip10:450,ipDay:6000,day:60000, mdevDay:15,mip10:20,mipDay:100,mday:2000,wait:400,autoDay:20};
// кому GitHub может подписать право на проверку очереди: номер репозитория, владелец, один файл процесса, ветки main и stena (вторая только для теста)
const GH={iss:'https://token.actions.githubusercontent.com',aud:'gosrasstrel-wall',repo:'1505080437',owner:'249054812',wf:/^ainexdaniel-afk\/gosrasstrel\/\.github\/workflows\/wall-moderation\.yml@refs\/heads\/(main|stena|wall-check)$/};
const PXN='qKSenXm2X3fbfYZLIuYR'; // рисунок «птн пхн», одобренный до появления метки 18+
/* скрытые по слову автора карточки: ни в «Народном», ни в поиске, ни в ленте, картинка не открывается. Из базы ничего не стёрто: убрать номер отсюда, и карточка вернётся вместе со всеми записями */
const OFF=[
  'qjiM2KaFHPQht5aBiGI9','ZGC4uYQwI88DPT4NKwug','Pg0XgxF4laI3XOnYRrZJ','QLbApon2LfIQq0fRBlEJ', // 28.12: новогодняя виселица; 29.12: призыв расстреливать людей и две карточки про расстрел живых политиков
  // 30.12: чистка по слову автора сайта
  'tIYRA8c9SC9jhezjID8b','5RTKRrXadKP6I8KW8i9D','LPcqrJVx6QuWm5T3Ux5Z','xLT0Z6BxLvLY5lSCNqfx','tWrZUinLU1Eru98XUDuM','qKSenXm2X3fbfYZLIuYR',
  'HQkQjw57lM4m8Jxb33KZ','SSh4hJVPqV6dqc4Jecga','aQirqwJq5n1MIuHjlNrU','RhUsANHag1fOx9t42oQb','3PnQQeW7HXCDLarIN3Tq','u5gu2kdQl5geErcfYhOt',
  '6CaTb1EbfnbjTBbhKdGg','ZxptNZ5P8mWukf7lR8lc','kSP8ZXRfgbyMbTEclGzP','3dHW3CpODTYhb0Caq1zu','RdkFUOc16eMe6pGjocNs','YA71yqf6l8k1AF7PuSO5',
  'fSa4ci0wJl3rATnsxEfc','fBPFjerM6BUTpCqC6wCW','Vb0uYmPMz9Ah7gf50qSf','7H33uhXBtlOPQ6Jvi0c9','lpU36MWFJVwEEup0N2O4','i2VnD2xfRJTvnoPeYSYN',
  'kKYkkQxFqfAEQJSmxz1V','TjtPuGRSAzNnhIJ5VZYF','aibbhIV6Deyb4y3UZWTg','Wb9q1fsT3NN9jtEiavTz','JKjC1PjA13BapvPdCzJD','Fri5Qc0NpJTC489n9lBH',
  'amBwBOrg163dMD06xSwZ'
];
const MAXIMG=900*1024,HIDE_AT=3,HIDE_AT_OK=15;

// виды ленты: сколько последних записей держим в памяти, чтобы отбирать темы, и сколько отдаём
const POOL=1200,VIEW=60,RVIEW=100,LIKE_IP=5; // LIKE_IP: столько сердечек одной записи засчитываем с одного адреса (мобильный интернет сажает под один адрес много людей)
const TEM={};['pol','byt','lov'].forEach(k=>TEMY[k].split(' ').forEach(x=>{TEM[x]=k;}));
const TW={pol:/(?:^| )(?:путин|ввп|президент|выбор|войн|мир(?: |$)|миру|свобод|революц|протест|митинг|госдум|депутат|власт|расстрельн|цензур|балет|лебед)/,byt:/(?:^| )(?:работ|зарплат|денег|деньг|пельмен|оливье|кофе|чай|пиво|ипотек|цен[аы]|рубл|магазин|учеб|школ|универ)/,lov:/(?:^| )(?:любл|любов|любим|сердц|обним|целу|чмок|скуча)/};
const CITY=TEMY.city,CNAME=Object.values(CITY).filter(x=>x.length>3);
const nrm=t=>String(t||'').toLowerCase().replace(/ё/g,'е').replace(/[^0-9a-zа-я]+/g,' ').trim();
const said=(x,u)=>{const m=u&&u[x];return !m||m[2]==='kl'?'':nrm([m[5]].concat(m[3]&&typeof m[3]==='object'?m[3].k==='s'?m[3].t:(m[3].t||[]).map(z=>z.t):[]).filter(z=>typeof z==='string').join(' '));};
const hasW=(t,w)=>(' '+t+' ').includes(' '+w+' ');
function themed(o,k){return o.it.some(x=>TEM[x]===k||x[1]===':'&&TW[k].test(said(x,o.u)));}
/* «когда и где» (30.12): в записи есть город и время или место. Голоса считаем за двое суток; у одного человека в одном городе идёт в счёт последний */
const WHEN=48*36e5,WMAX=1500;
function when(it){const a=c=>it.find(x=>x[0]===c&&/^\d+$/.test(x.slice(1)));const c=a('c');return !!c&&!!(a('t')||a('p'));}
function tally(l,c,from){
  const seen=new Set(),T={t:{},p:{}};let n=0;
  for(const o of l){if(o.at<=from||!o.it.includes(c)||!when(o.it))continue;const k=o.a||o.id;if(seen.has(k))continue;seen.add(k);n++;for(const x of new Set(o.it))if(/^[tp]\d/.test(x))T[x[0]][x]=(T[x[0]][x]||0)+1;}
  const top=m=>Object.entries(m).sort((a,b)=>b[1]-a[1]||a[0].slice(1)-b[0].slice(1)).slice(0,8);return {n,t:top(T.t),p:top(T.p)};
}
function citied(o,c){const n=CITY[c];return o.it.some(x=>c?x===c||x[1]===':'&&hasW(said(x,o.u),n):/^c\d/.test(x)||x[1]===':'&&CNAME.some(w=>hasW(said(x,o.u),w)));}

// карточка партнёра в ленте: между двумя не меньше ADN записей и не меньше ADT времени сразу; не ближе трёх записей к объявлению портала (они через 12)
const ADN=30,ADT=15*60e3;
/* номер карточки пишется в саму запись, поэтому у всех она стоит на одном месте и не прыгает; M — счётчики до этой записи, ответ дописывается к ним */
function advert(M,doc){
  const z=doc.n%12;if(z<3||z>9||doc.n-(M.adN||0)<ADN||doc.pubAt-(M.adAt||0)<ADT)return null;
  doc.ad=(M.adK||0)+1;return {adN:doc.n,adAt:doc.pubAt,adK:doc.ad};
}

module.exports=function(admin,onRequest,opt){
  opt=opt||{};
  const db=admin.firestore(),FV=admin.firestore.FieldValue;
  const now=opt.now||(()=>Date.now());
  const pre=t=>t?'wall-test':'wall';
  const col=t=>db.collection(pre(t)),memes=t=>db.collection(pre(t)+'-memes'),imgs=t=>db.collection(pre(t)+'-img'),sys=t=>db.collection(pre(t)+'-sys');
  const mskDay=()=>new Date(now()+3*3600e3).toISOString().slice(0,10);
  const st={0:null,1:null};
  const S=t=>st[t?1:0]||(st[t?1:0]={items:new Map(),gone:new Map(),at:0,scan:0,total:0,busy:null,likes:new Map(),likeAt:0,cfg:null,cfgAt:0,salt:null,lib:null,libAt:0,all:null,allAt:0,scanM:0,fnd:null,keys:null,keysAt:0});
  const hid=new Set(opt.off||OFF),off=x=>!!x.us&&x.us.some(i=>hid.has(i));
  const IDRE=/^[A-Za-z0-9]{10,40}$/,DEVRE=/^[A-Za-z0-9]{16,40}$/;

  async function cfg(t,fresh){ // open=false — стена только для чтения; memes=false — свои мемы временно не принимаем; auto=false — простые стикеры тоже идут на проверку
    const s=S(t);if(!fresh&&s.cfg&&now()-s.cfgAt<10000)return s.cfg;
    const d=await sys(t).doc('cfg').get();const x=d.exists?d.data():{};
    s.cfg={open:x.open!==false,memes:x.memes!==false,auto:x.auto!==false};s.cfgAt=now();return s.cfg;
  }
  async function salt(t){
    const s=S(t),day=mskDay();if(s.salt&&s.salt.day===day)return s.salt.v;
    const ref=sys(t).doc('salt');
    const v=await db.runTransaction(async tx=>{const d=await tx.get(ref);if(d.exists&&d.data().day===day)return d.data().v;
      const nv=crypto.randomBytes(24).toString('hex');tx.set(ref,{day,v:nv});return nv;});
    s.salt={day,v};return v;
  }
  const mac=(k,s)=>crypto.createHmac('sha256',k).update(s).digest('hex').slice(0,24);
  const pub=(id,x)=>{const o={id,n:x.n,av:x.av,at:x.pubAt,l:x.likes||0,it:x.it||[]};if(x.rb)o.rb={o:x.rb,n:x.rn||0,w:x.rw||0};if(x.u)o.u=x.u;if(x.re)o.re=x.re;if(x.ad)o.ad=x.ad;if(x.q)o.q=x.q;return o;};

  const pubA=d=>{const x=d.data(),o=pub(d.id,x);if(x.sb)o.a=x.a;return o;}; // код автора нужен только подсчёту «когда и где», на страницу не уходит

  /* ---------- лента в памяти: первая загрузка — последние записи, дальше только изменённые документы ---------- */
  async function sync(t){
    const s=S(t);if(s.at&&now()-s.at<3000)return s;if(s.busy)return s.busy;
    s.busy=(async()=>{
      const t0=now(),meta=sys(t).doc('meta').get();
      if(!s.at){const snap=await col(t).orderBy('pubAt','desc').limit(120).get();snap.docs.forEach(d=>{if(!off(d.data()))s.items.set(d.id,pubA(d));});s.scan=t0-KEEP;
        const h=new Set();await Promise.all([...hid].map(async id=>{const z=await col(t).where('us','array-contains',id).get();z.docs.forEach(d=>{if(d.data().status==='live')h.add(d.id);});}));s.hid=h;h.forEach(id=>s.gone.set(id,t0));} // открытые страницы уберут скрытые записи сами
      const ch=await col(t).where('mod','>',s.scan-12000).get();
      ch.docs.forEach(d=>{const x=d.data();
        if(x.status==='live'&&!off(x)){const o=pubA(d);o.m=x.mod;s.items.set(d.id,o);if(s.pool)s.pool.set(d.id,o);s.gone.delete(d.id);}
        else{s.items.delete(d.id);if(s.pool)s.pool.delete(d.id);s.gone.set(d.id,Math.max(x.mod,s.gone.get(d.id)||0));}});
      s.scan=t0;const m=await meta;s.total=Math.max(0,(m.exists?(m.data().live||0):0)-s.hid.size);s.wait=m.exists?(m.data().wait||0):0;
      for(const [k,v] of s.gone)if(t0-v>KEEP)s.gone.delete(k);
      if(s.items.size>400)[...s.items.values()].sort((a,b)=>b.at-a.at).slice(300).forEach(o=>s.items.delete(o.id));
      s.at=t0;return s;
    })().finally(()=>{s.busy=null;});
    return s.busy;
  }
  /* запас для тем: последние записи и сегодняшние ответы на вопрос дня. Читаем один раз, дальше его подновляет sync */
  async function pool(t){
    const s=await sync(t);if(!s.pool){ // пока читаем, соседние запросы ждут то же самое чтение
      if(!s.poolB)s.poolB=(async()=>{const m=new Map(),put=q=>q.docs.forEach(d=>{const x=d.data();if(x.status==='live'&&!off(x))m.set(d.id,pubA(d));});
        const [a,b,c,e]=await Promise.all([col(t).orderBy('pubAt','desc').limit(POOL).get(),col(t).where('qo','>',now()-864e5).orderBy('qo','desc').limit(300).get(),col(t).where('rz','>',0).orderBy('rz','desc').limit(RVIEW).get(),col(t).where('sb','>',now()-WHEN).orderBy('sb','desc').limit(WMAX).get()]);put(a);put(b);put(c);put(e);s.items.forEach((o,id)=>m.set(id,o));s.gone.forEach((v,id)=>m.delete(id));s.pool=m;})().finally(()=>{s.poolB=null;});
      await s.poolB;}
    if(s.pool.size>POOL*2){const day=mskDay();[...s.pool.values()].sort((a,b)=>b.at-a.at).slice(POOL).forEach(o=>{if(o.q!==day&&!o.rb&&!(o.at>now()-WHEN&&when(o.it)))s.pool.delete(o.id);});}
    return s.pool;
  }
  /* топ за сутки: у записи с сердечком есть dl = день × 100000 + сердечки, поэтому лучшие читаются сразу, без перебора ленты */
  const dayN=at=>Math.floor((at+3*3600e3)/864e5);
  async function top(t){
    const s=S(t),n=now();if(s.top&&n-s.topAt<60000)return s.top;
    const d=dayN(n),from=n-864e5,m=new Map(),put=(q,old)=>q.docs.forEach(z=>{const x=z.data();if(x.status==='live'&&!off(x)&&(x.likes||0)>0&&(old||x.pubAt>from))m.set(z.id,pub(z.id,x));});
    const rd=k=>col(t).where('dl','>',k*1e5).where('dl','<',(k+1)*1e5).orderBy('dl','desc').limit(40).get();
    (await Promise.all([rd(d),rd(d-1)])).forEach(q=>put(q));
    if(m.size<10)put(await col(t).orderBy('likes','desc').limit(40).get(),true); // первые часы после выкладки: добираем любимое за всё время
    s.top=[...m.values()].sort((a,b)=>(b.at>from)-(a.at>from)||b.l-a.l||b.at-a.at).slice(0,30);s.topAt=n;return s.top;
  }
  const votes=(l,c)=>tally(l,c,now()-WHEN); // l идёт от новых к старым
  async function vw(t,q,res){
    const k=String(q.vw),c=String(q.c||'');if(!['pol','byt','lov','city','q','top','reb'].includes(k)||c&&(k!=='city'||!Object.prototype.hasOwnProperty.call(CITY,c))){res.status(400).json({error:'vw'});return;}
    if(k==='top'){res.set('Cache-Control','public, max-age=15, s-maxage=60');res.json({items:(await top(t)).map(out)});return;}
    if(k==='reb'){const np=Number(q.p)>=NPIC?NPIC:138,sees=x=>np===NPIC||x.it.every(y=>y[0]!=='r'||Number(y.slice(1))<=np)&&x.rb.o.every(n=>n<=220); // страница, открытая до пополнения, новых картинок и песен не знает: шлём ей прежние
      const l=[...(await pool(t)).values()].filter(o=>o.rb).sort((a,b)=>b.at-a.at).slice(0,RVIEW);res.set('Cache-Control','public, max-age=10, s-maxage=30');res.json({items:l.map(out).concat(await ready(t)).filter(sees)});return;}
    const day=mskDay(),l=[...(await pool(t)).values()].filter(o=>k==='q'?o.q===day:k==='city'?citied(o,c):themed(o,k)).sort((a,b)=>b.at-a.at);
    res.set('Cache-Control','public, max-age=5, s-maxage=15');res.json(Object.assign({items:l.slice(0,VIEW).map(out),n:l.length},c?{w:votes(l,c)}:{}));
  }
  const out=o=>{const {m,a,...r}=o;return r;}; // метка изменения и одноразовый код автора остаются на сервере

  /* ---------- музыкальные ребусы: ответ знает только сервер. Кто что ответил, не хранится; счётчики копим в памяти и пишем пачкой, лента из-за них не обновляется ---------- */
  function options(n,rnd,all=SONGS){ // правильная песня и три чужие: две из того же раздела, чтобы было над чем подумать
    const s=SONGS[n-1],r=k=>Math.floor(rnd()*k),o=[n],same=all.filter(x=>x.g===s.g&&x.n!==n);
    while(o.length<4){const l=o.length<3?same:all,x=l[r(l.length)].n;if(!o.includes(x))o.push(x);}
    for(let i=3;i>0;i--){const j=r(i+1);[o[i],o[j]]=[o[j],o[i]];}return o;
  }
  const RIX=new Map(REB.map((x,i)=>{let h=i*7919+13;const rnd=()=>{h=(Math.imul(h^h>>>15,2246822519)+0x9e3779b9)>>>0;return ((h^h>>>13)>>>0)/4294967296;};for(let k=0;k<9;k++)rnd();return [x.id,Object.assign({o:options(x.n,rnd,i<64?SONGS.slice(0,220):SONGS),av:[...AVATARS][Math.floor(rnd()*AVATARS.size)]},x)];}));
  async function counts(t){const s=S(t);if(s.rc&&now()-s.rcAt<60000)return s.rc;const d=await sys(t).doc('reb').get();s.rc=d.exists?d.data():{};s.rcAt=now();return s.rc;}
  const RORD=[...RIX.values()];RORD.splice(64).forEach((x,i)=>RORD.splice(1+i*3,0,x)); // новые ребусы вперемешку с первыми; варианты у первых 64 прежние, чтобы у ответивших ничего не сдвинулось
  async function ready(t){const c=await counts(t),g=S(t).gs||new Map();return RORD.map(x=>{const z=g.get(x.id)||{n:0,w:0};return {id:x.id,n:0,av:x.av,at:0,l:0,it:x.it,rb:{o:x.o,n:(c['n'+x.id]||0)+z.n,w:(c['w'+x.id]||0)+z.w},s:1};});}
  async function guessFlush(t){
    const s=S(t);if(!s.gs||!s.gs.size||now()-(s.gsAt||0)<4000)return;s.gsAt=now();const b=[...s.gs],p={};s.gs=new Map();
    b.forEach(([id,z])=>{if(RIX.has(id)){p['n'+id]=FV.increment(z.n);p['w'+id]=FV.increment(z.w);if(s.rc){s.rc['n'+id]=(s.rc['n'+id]||0)+z.n;s.rc['w'+id]=(s.rc['w'+id]||0)+z.w;}}});
    await Promise.all(b.filter(([id])=>!RIX.has(id)).map(([id,z])=>col(t).doc(id).update({rn:FV.increment(z.n),rw:FV.increment(z.w)}).catch(()=>{})).concat(Object.keys(p).length?[sys(t).doc('reb').set(p,{merge:true}).catch(()=>{})]:[]));
  }
  async function guess(t,req,res,b){
    const id=String(b.id||''),a=Number(b.a),r=RIX.get(id);if(!r&&!IDRE.test(id)||!DEVRE.test(String(b.d||''))||!Number.isInteger(a)){res.status(400).json({error:'id'});return;}
    const {ih,dh}=await ids(t,req,b),s=S(t);if(!memLimit('g'+ih,600,6e5)){res.status(429).json({error:'rate'});return;}
    let ans,o,mine=false,x=null;if(r){ans=r.n;o=r.o;}
    else{const d=await col(t).doc(id).get();x=d.exists?d.data():null;if(!x||x.status!=='live'||!x.rb||off(x)){res.status(409).json({error:'gone'});return;}ans=x.ra;o=x.rb;mine=x.a===dh;}
    if(!o.includes(a)){res.status(400).json({error:'a'});return;}
    // повторный ответ с того же устройства ничего не прибавляет; помним это только в памяти сервера
    const k='g'+dh+id,fresh=!mine&&memLimit(k,1,864e5)&&memLimit('g'+ih+id,40,864e5),z=(s.gs=s.gs||new Map()).get(id)||{n:0,w:0};
    if(fresh){z.n++;if(a===ans)z.w++;s.gs.set(id,z);}
    let c;if(r){const C=await counts(t);c={n:(C['n'+id]||0)+z.n,w:(C['w'+id]||0)+z.w};}
    else{c={n:(x.rn||0)+z.n,w:(x.rw||0)+z.w};[s.items,s.pool].forEach(m=>{const q=m&&m.get(id);if(q&&q.rb){q.rb.n=c.n;q.rb.w=c.w;}});}
    await guessFlush(t);res.json(Object.assign({ok:true,ans},c));
  }
  // метка для следующего запроса округлена, чтобы у всех читателей был один адрес и отвечал CDN
  const cursor=s=>Math.floor((s.at-8000)/TICK)*TICK;
  /* все пущенные карточки лежат в памяти: целиком читаем раз в полчаса, между этим раз в минуту только изменившиеся. Странице отдаём 400 последних, остальные находит поиск на сервере */
  const LIBN=t=>t?opt.libn||5:400; // на тестовой стене карточек мало: предел ниже, чтобы поиск старых можно было проверить глазами
  async function lib(t){
    const s=S(t),n=now();if(s.lib&&n-s.libAt<60000)return s.lib;
    const item=d=>{const x=d.data();if(x.status!=='live'||hid.has(d.id)){s.all.delete(d.id);return;}const o={id:d.id,w:x.w,h:x.h,k:x.k,c:x.uses||0};if(x.rc)o.rc=x.rc;if(x.tag)o.g=x.tag;if(x.tx)o.t=x.tx;if(typeof x.x18==='boolean')o.m=x.x18?1:0;s.all.set(d.id,{o,at:x.liveAt||0});};
    if(!s.all||n-s.allAt>18e5){const q=await memes(t).where('status','==','live').get();s.all=new Map();q.docs.forEach(item);s.allAt=n;}
    else (await memes(t).where('mod','>',s.scanM-15000).get()).docs.forEach(item);
    s.scanM=n;s.libAt=n;s.fnd=null;s.lib=[...s.all.values()].sort((a,b)=>b.at-a.at).map(x=>x.o);return s.lib;
  }
  async function older(t,q){ // карточки старше последних четырёхсот, подходящие под запрос
    const l=(await lib(t)).slice(LIBN(t)),s=S(t);if(!l.length)return [];
    if(!s.fnd)s.fnd=find(l.map(n=>({id:'u:'+n.id,n,text:n.rc?(n.rc.k==='s'?n.rc.t:n.rc.t.map(z=>z.t).join(' ')):[n.g,n.t].filter(Boolean).join(' '),tag:n.rc&&n.g||''})));
    return s.fnd(q).slice(0,30).map(x=>x.n);
  }

  async function keys(t,fresh){ // ключ KLIPY и секрет подписи лежат только на сервере
    const s=S(t);if(!fresh&&s.keys&&now()-s.keysAt<60000)return s.keys;
    const ref=sys(t).doc('keys');let x=await ref.get();x=x.exists?x.data():{};
    if(!x.sec){x.sec=crypto.randomBytes(24).toString('hex');await ref.set({sec:x.sec},{merge:true});}
    s.keys=x;s.keysAt=now();return x;
  }
  const KHOST=/^https:\/\/static\d?\.klipy\.com\/[\w\-./%]+$/,SLUG=/^[A-Za-z0-9_-]{1,140}$/;
  async function klipy(t,req,res){
    const k=await keys(t);if(!k.klipy){res.set('Cache-Control','public, max-age=30, s-maxage=60');res.json({items:[],off:true});return;}
    const w=String(req.query.gif||'').replace(/[^\p{L}\p{N} \-]/gu,' ').replace(/\s+/g,' ').trim().slice(0,60),p=Math.max(1,Math.min(20,Number(req.query.p)||1));
    if(!memLimit('k'+mac('k',ipOf(req)),40,6e4)){res.set('Cache-Control','no-store');res.status(429).json({error:'rate'});return;}
    const ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),6000);let d;
    try{const r=await (opt.fetch||fetch)('https://api.klipy.com/api/v1/'+encodeURIComponent(k.klipy)+'/gifs/'+(w?'search?q='+encodeURIComponent(w)+'&':'trending?')+'page='+p+'&per_page=24&content_filter=high&locale=ru_RU&format_filter=webp,gif',{signal:ctl.signal});
      if(!r.ok)throw new Error('klipy '+r.status);d=await r.json();}
    catch(e){console.error('klipy',e.message);res.set('Cache-Control','public, max-age=5, s-maxage=10');res.status(502).json({error:'klipy'});return;}finally{clearTimeout(tm);}
    const list=(d&&d.data&&Array.isArray(d.data.data))?d.data.data:[],items=[];
    for(const x of list){const f=x.file||x.files||{},pickF=(...a)=>{for(const z of a){const o=f[z]&&(f[z].webp||f[z].gif);if(o&&KHOST.test(o.url||'')&&o.width>0&&o.height>0)return o;}return null;};
      const b=pickF('sm','md','xs'),m=pickF('xs','sm');if(!b||!SLUG.test(String(x.slug||'')))continue;
      const it={k:x.slug,u:b.url,w:Math.round(b.width),h:Math.round(b.height),p:(m||b).url,n:String(x.title||'').slice(0,80)};it.s=mac(k.sec,[it.k,it.u,it.w,it.h].join('|'));items.push(it);}
    res.set('Cache-Control','public, max-age=300, s-maxage=1800');res.json({items,more:!!(d.data&&d.data.has_next)});
  }

  function oldNote(){
    const at=Math.floor(now()/6e5)*6e5,id='upd'+at;
    return {id,n:0,av:'printer',at:now(),l:0,it:['u:'+id],u:{['u:'+id]:[240,180,'rc',{k:'c',b:'brick',f:'conf',a:'',c:[{c:'printer',e:'love',x:120,y:88,s:.85,r:0,m:0}],t:[{t:'ВЫШЛИ ГОРОДА!',x:120,y:24,s:.95,r:0,k:0,p:0},{t:'ОБНОВИ СТРАНИЦУ',x:120,y:158,s:.95,r:0,k:0,p:0}]}]}};
  }
  async function get(req,res){
    const q=req.query,t=String(q.t)==='1';
    if(q.img){
      const id=String(q.img);if(!IDRE.test(id)){res.status(404).end();return;}
      const d=await imgs(t).doc(id).get();
      if(!d.exists||!d.data().pub||hid.has(id)){res.set('Cache-Control','public, max-age=5, s-maxage=5');res.status(404).end();return;}
      res.set('Cache-Control','public, max-age=3600, s-maxage=600');res.set('Content-Type',d.data().mime);res.set('X-Content-Type-Options','nosniff');res.set('Content-Security-Policy',"default-src 'none'");
      res.send(Buffer.from(d.data().b));return;
    }
    if(q.st){ // автор узнаёт судьбу своей карточки: ждёт, висит или не прошла
      const l=[...new Set(String(q.st).split(',').filter(x=>IDRE.test(x)))].slice(0,8),o={};
      await Promise.all(l.map(async id=>{const d=await memes(t).doc(id).get();o[id]=d.exists?d.data().status:'del';}));
      res.set('Cache-Control','public, max-age=10, s-maxage=10');res.json(o);return;
    }
    if(q.gif!==undefined){await klipy(t,req,res);return;}
    if(q.lib&&q.find!==undefined){
      const f=String(q.find).slice(0,60).trim();if(!f||!memLimit('f'+mac('f',ipOf(req)),60,6e4)){res.set('Cache-Control','no-store');res.status(f?429:400).json({error:f?'rate':'find'});return;}
      res.set('Cache-Control','public, max-age=60, s-maxage=300');res.json({items:await older(t,f)});return;
    }
    if(q.lib){const l=await lib(t),o={items:l.slice(0,LIBN(t))};if(l.length>LIBN(t))o.more=true;res.set('Cache-Control','public, max-age=20, s-maxage=60');res.json(o);return;}
    if(q.vw!==undefined){await vw(t,q,res);return;}
    if(q.before){
      const b=Number(q.before);if(!(b>0)){res.status(400).json({error:'before'});return;}
      const snap=await col(t).where('pubAt','<',b).orderBy('pubAt','desc').limit(PAGE).get();
      res.set('Cache-Control','public, max-age=20, s-maxage=30');res.json({items:snap.docs.filter(d=>!off(d.data())).map(d=>pub(d.id,d.data())),more:snap.docs.length===PAGE});return;
    }
    const s=await sync(t);await likeFlush(t).catch(()=>{});await guessFlush(t).catch(()=>{});
    if(q.head){let last=0;for(const o of s.items.values())if(o.at>last)last=o.at;res.set('Cache-Control','public, max-age=20, s-maxage=30');res.json({total:s.total,last,wait:s.wait||0});return;}
    res.set('Cache-Control','public, max-age=1, s-maxage=4');
    if(q.after){
      const a=Number(q.after);if(!(a>0)||s.at-a>KEEP-60000){res.json({reset:true});return;}
      const items=[...s.items.values()].filter(o=>o.m>a).sort((x,y)=>y.at-x.at).slice(0,150).map(out);
      // страницы, открытые до 28 декабря, сами обновляться не умеют (новые шлют p=1): раз в десять минут кладём им в ленту карточку с просьбой обновить. В базу она не пишется
      if(String(q.p)!=='1')items.unshift(oldNote());
      res.json({items,gone:[...s.gone].filter(x=>x[1]>a).map(x=>x[0]),total:s.total,cur:cursor(s)});return;
    }
    const c=await cfg(t),items=[...s.items.values()].sort((x,y)=>y.at-x.at);
    res.json({items:items.slice(0,PAGE).map(out),more:items.length>PAGE,total:s.total,cur:cursor(s),open:c.open,memes:c.memes,gifs:!!(await keys(t)).klipy});
  }

  /* ---------- «Мне нравится»: копим в памяти и пишем пачкой ---------- */
  async function likeFlush(t){
    const s=S(t);if(!s.likes.size||now()-s.likeAt<2000)return;s.likeAt=now();
    const b=[...s.likes];s.likes=new Map();
    await Promise.all(b.map(([id,z])=>z.n?col(t).doc(id).update({likes:FV.increment(z.n),dl:z.b==null?FV.increment(z.n):z.b+z.n,mod:now()}).catch(()=>{}):null));
  }
  /* одно сердечко от человека на запись, с одного адреса до LIKE_IP, себе не ставим. Кто поставил, помнит отдельный документ с дневными метками, адреса и устройства в базу не пишутся */
  async function likeOne(t,id,b,req){
    const {ih,dh}=await ids(t,req,b),lr=db.collection(pre(t)+'-likes').doc(id),pr=col(t).doc(id),on=b.on!==false,w=ih.slice(0,12);
    return db.runTransaction(async tx=>{
      const [L,P]=await Promise.all([tx.get(lr),tx.get(pr)]);if(!P.exists||P.data().status!=='live')return null;
      const x=P.data(),d=Object.assign({},(L.exists&&L.data().d)||{});
      if(on){if(d[dh]||x.a===dh||Object.values(d).filter(v=>v===w).length>=LIKE_IP||Object.keys(d).length>=3000)return null;d[dh]=w;}else{if(!d[dh])return null;delete d[dh];}
      tx.set(lr,{d,exp:new Date(now()+3*864e5)});return {n:on?1:-1,b:x.dl==null?dayN(x.pubAt)*1e5+(x.likes||0):null};});
  }
  const mem=new Map();
  function memLimit(key,max,ms){const n=now(),w=mem.get(key);if(!w||n-w.t>ms){if(mem.size>30000)mem.clear();mem.set(key,{t:n,n:1});return true;}if(w.n>=max)return false;w.n++;return true;}

  /* ---------- частота: по устройству и по адресу, отдельно для записей и для своих мемов ---------- */
  async function rate(t,ih,dh,m){
    const p=m?'m':'',dref=sys(t).doc(p+'d-'+dh),iref=sys(t).doc(p+'i-'+ih),gref=sys(t).doc('day-'+mskDay()+(m?'':'-'+Math.floor(Math.random()*SHARDS))),bref=sys(t).doc('ban-'+dh);
    const L=m?[LIM.mdevDay,LIM.mip10,LIM.mipDay,LIM.mday]:[LIM.devDay,LIM.ip10,LIM.ipDay,LIM.day/SHARDS];
    return db.runTransaction(async tx=>{
      const [d,i,g,b]=await Promise.all([tx.get(dref),tx.get(iref),tx.get(gref),tx.get(bref)]);
      if(b.exists)return {error:'ban'};
      const n=now(),D=d.exists?d.data():{},I=i.exists?i.data():{},G=g.exists?g.data():{},day=mskDay(),gk=m?'memes':'posts';
      const it=(I.ts||[]).filter(x=>n-x<6e5),dn=D.day===day?D.n||0:0,inn=I.day===day?I.n||0:0,left=(D.last||0)+(m?MGAP:GAP)-n;
      if(left>0)return {error:'fast',left};
      if(dn>=L[0]||it.length>=L[1]||inn>=L[2])return {error:'rate'};
      if((G[gk]||0)>=L[3])return {error:'full'};
      it.push(n);const exp=new Date(n+2*864e5);
      tx.set(dref,{last:n,day,n:dn+1,exp});tx.set(iref,{ts:it,day,n:inn+1,exp});tx.set(gref,{[gk]:(G[gk]||0)+1,exp},{merge:true});return null;
    });
  }
  const ipOf=req=>String(req.headers['x-forwarded-for']||req.ip||'').split(',')[0].trim();
  async function ids(t,req,b){const k=await salt(t);return {ih:mac(k,'ip:'+ipOf(req)),dh:mac(k,'d:'+b.d)};}
  // новая запись: номер и счётчик в одной транзакции
  async function publish(t,doc,extra){
    if(!extra)return enqueue(t,doc);
    const ref=col(t).doc(),mref=sys(t).doc('meta');
    await db.runTransaction(async tx=>{const m=await tx.get(mref),M=m.exists?m.data():{},e=await extra.read(tx,M);
      delete doc.ad;doc.n=(M.n||0)+1;const nm=Object.assign({n:doc.n,live:(M.live||0)+1},advert(M,doc));extra.write(tx,M,nm,ref.id,e);
      tx.set(mref,nm,{merge:true});tx.set(ref,doc);});
    return shown(t,ref.id,doc);
  }
  function shown(t,id,doc){const s=S(t);if(s.at){const o=pub(id,doc);o.m=doc.mod;if(doc.sb)o.a=doc.a;s.items.set(id,o);if(s.pool)s.pool.set(id,o);s.total++;}return id;}
  // толпа: записи, пришедшие одновременно, получают номера и пишутся одной пачкой, иначе все ждут один счётчик
  const lines={};
  function enqueue(t,doc){
    const L=lines[t?1:0]||(lines[t?1:0]={q:[],on:false});
    return new Promise((ok,no)=>{L.q.push({doc,ok,no,ref:col(t).doc()});if(!L.on)drain(t,L);});
  }
  async function drain(t,L){
    L.on=true;
    while(L.q.length){
      const b=L.q.splice(0,100),mref=sys(t).doc('meta');
      try{
        await db.runTransaction(async tx=>{const m=await tx.get(mref),M=m.exists?m.data():{},A={};b.forEach((x,i)=>{delete x.doc.ad;x.doc.n=(M.n||0)+1+i;Object.assign(A,advert(Object.assign({},M,A),x.doc));});
          tx.set(mref,Object.assign({n:(M.n||0)+b.length,live:(M.live||0)+b.length},A),{merge:true});b.forEach(x=>{tx.set(x.ref,x.doc);});});
        b.forEach(x=>x.ok(shown(t,x.ref.id,x.doc)));
      }catch(e){b.forEach(x=>x.no(e));}
    }
    L.on=false;
  }

  async function post(t,req,res,b){
    if(!DEVRE.test(String(b.d||''))){res.status(400).json({error:'d'});return;}
    const c=await cfg(t);if(!c.open){res.status(403).json({error:'closed'});return;}
    const rb=b.rb!==undefined,song=Number(b.rb);if(rb&&(!Number.isInteger(song)||song<1||song>SONGS.length)){res.status(400).json({error:'rb'});return;}
    const it=Array.isArray(b.it)?b.it.slice(0,rb?5:3).map(String):[],us=[],u={};
    if(!it.length){res.status(400).json({error:'empty'});return;}
    for(const x of it){
      const m=/^([sgcwrtpbna])(\d{1,4})$/.exec(x);if(m){const n=Number(m[2]);if(n<1||n>({s:NST,g:NGIF,c:NCITY,w:NWORD,r:NPIC,t:NTIME,p:NPLACE,b:NBUN,n:NNY,a:NNAV})[m[1]]||String(n)!==m[2]){res.status(400).json({error:'it'});return;}if(m[1]==='b')u[x]=[512,512,'stk',0,'/stikery/bulki/'+x+'.png'];if(m[1]==='n')u[x]=[512,512,'stk',0,'/stikery/ng/'+x+'.png'];if(m[1]==='a')u[x]=[512,512,'stk',0,'/stikery/nav/'+x+'.png'];continue;} // булки и новогодние (31.12), Навальный (1.01): страница, открытая до их выкладки, нарисует картинку вместо пустого места
      const uu=/^u:([A-Za-z0-9]{10,40})$/.exec(x);if(uu){if(!us.includes(uu[1]))us.push(uu[1]);continue;}
      const kl=/^k:(.+)$/.exec(x),kx=kl&&(Array.isArray(b.k)?b.k:[]).find(z=>z&&z.k===kl[1]);
      if(kx&&SLUG.test(kl[1])&&KHOST.test(String(kx.u))&&kx.s===mac((await keys(t)).sec,[kx.k,kx.u,kx.w,kx.h].join('|'))){u[x]=[kx.w,kx.h,'kl',kx.u];continue;}
      res.status(400).json({error:'it'});return;
    }
    for(const id of us){const d=await memes(t).doc(id).get();if(!d.exists||d.data().status!=='live'||hid.has(id)){res.status(409).json({error:'gone'});return;}const x=d.data();u['u:'+id]=desc(x,x.tag);}
    const {ih,dh}=await ids(t,req,b),r=await rate(t,ih,dh,false);
    if(r){res.status(r.error==='ban'?403:429).json(r);return;}
    const n0=now(),doc={av:AVATARS.has(b.av)?b.av:'goose',status:'live',pubAt:n0,mod:n0,likes:0,it,a:dh};
    if(Object.keys(u).length)doc.u=u;if(us.length)doc.us=us;if(!rb&&when(it))doc.sb=n0;
    if(Number.isInteger(b.re)&&b.re>0&&b.re<1e9)doc.re=b.re;
    if(rb){delete doc.re;doc.rb=options(song,()=>crypto.randomInt(2**32)/2**32);doc.ra=song;doc.rz=n0;}
    else if(b.q&&(b.q===mskDay()||b.q===new Date(n0-21*3600e3).toISOString().slice(0,10))){doc.q=b.q;doc.qo=n0;} // ответ на вопрос дня
    const id=await publish(t,doc);
    await Promise.all(us.map(x=>memes(t).doc(x).update({uses:FV.increment(1)}).catch(()=>{})));
    res.json({ok:true,item:pub(id,doc),next:GAP});
  }

  /* подпись для поиска: только слова; ссылки, ники и длинные номера выбрасываем, решётки ставит страница */
  const words=(v,n)=>String(v||'').slice(0,400).replace(/\S*[@\/\\]\S*|[^\s.]+\.(?:[a-z]{2,}|рф|рус)(?![\p{L}])\S*/giu,' ').replace(/[^\p{L}\p{N} \-]/gu,' ').replace(/\d[\d \-]{5,}\d/g,' ').replace(/\s+/g,' ').trim().slice(0,n).trim();
  /* описание карточки в записи: ширина, высота, вид, рецепт, запас под адрес у автора, подпись, метка 18+ (1 — с матом, 0 — проверяющий снял метку; нет её — страница смотрит по словам) */
  const desc=(x,g)=>x.x18||x.x18===false&&matIn(x,g)?[x.w,x.h,x.k,x.rc||0,0,g||'',x.x18?1:0]:g?[x.w,x.h,x.k,x.rc||0,0,g]:x.rc?[x.w,x.h,x.k,x.rc]:[x.w,x.h,x.k];
  /* есть ли мат: в подписи, на карточке из редактора или в надписи на рисунке */
  const matIn=(x,g)=>mat([g,x.tx].concat(x.rc?(x.rc.k==='s'?x.rc.t:x.rc.t.map(z=>z.t)):[]).filter(Boolean).join(' . '));

  /* простой стикер (functions/wall-auto.js) выходит сразу. Точно такой же уже есть — новую карточку не заводим, на стену идёт готовая. Три жалобы снимают его на проверку */
  async function autoLive(t,rc,g,m,av,a,ih){
    // против повторов: тот же стикер от одного человека не чаще раза в час, с одного адреса до трёх; больше двадцати за сутки с адреса — дальше через проверку
    const kk=[rc.c,rc.e,rc.p,rc.t.toLowerCase()].join('|'),aref=sys(t).doc('a-'+ih),v=await db.runTransaction(async tx=>{const d=await tx.get(aref),z=now(),l=((d.exists&&d.data().l)||[]).filter(x=>z-x.t<864e5),h=l.filter(x=>x.k===kk&&z-x.t<36e5);
      if(h.length>=3||h.some(x=>x.d===a))return 'dup';if(l.length>=LIM.autoDay)return 'wait';l.push({t:z,k:kk,d:a});tx.set(aref,{l,exp:new Date(z+2*864e5)});return '';});
    if(v)return v==='dup'?{error:'dup'}:null;
    const n0=now(),up=x=>x.toLowerCase(),tw=(await lib(t)).find(o=>o.rc&&o.rc.k==='s'&&o.rc.c===rc.c&&o.rc.e===rc.e&&(o.rc.p||0)===rc.p&&up(o.rc.t)===up(rc.t)&&(!g||g===(o.g||''))),old=tw&&await memes(t).doc(tw.id).get();
    const same=!!old&&old.exists&&old.data().status==='live',ref=same?memes(t).doc(tw.id):memes(t).doc(),x=same?old.data():{k:'rc',w:m.w,h:m.h,rc,x18:false,tag:g},key='u:'+ref.id;
    const doc={av,status:'live',pubAt:n0,mod:n0,likes:0,it:[key],u:{[key]:desc(x,x.tag)},us:[ref.id],a};let id;
    if(same){id=await publish(t,doc);await ref.update({uses:FV.increment(1)}).catch(()=>{});}
    else{id=await publish(t,doc,{read:async()=>null,write:tx=>{const y=Object.assign({},x,{status:'live',at:n0,liveAt:n0,mod:n0,av,uses:1,a,by:'auto',rep:[]});if(!g)delete y.tag;tx.set(ref,y);}});S(t).libAt=0;}
    return {ok:true,live:true,id:ref.id,w:x.w,h:x.h,k:'rc',item:pub(id,doc),next:MGAP};
  }

  async function meme(t,req,res,b){
    if(!DEVRE.test(String(b.d||''))){res.status(400).json({error:'d'});return;}
    const c=await cfg(t);if(!c.open||!c.memes){res.status(403).json({error:'closed'});return;}
    let m,rc=null;
    if(b.rc){rc=cleanCard(b.rc,AVATARS);if(!rc){res.status(400).json({error:'card'});return;}m=rc.k==='s'?{w:194,h:184}:{w:240,h:180};}
    else{const raw=String(b.d64||'');if(raw.length>MAXIMG*1.37){res.status(413).json({error:'big'});return;}
      // фото и гифки с телефона не принимаем: только лист рисовалки (JPEG, квадрат или два к одному)
      m=b.k==='graf'?cleanMedia(Buffer.from(raw,'base64')):null;if(!m||m.buf.length>MAXIMG||m.mime!=='image/jpeg'||(m.w!==m.h&&Math.abs(m.w-2*m.h)>2)){res.status(400).json({error:'img'});return;}}
    const k=rc?'rc':'graf';
    const {ih,dh}=await ids(t,req,b),r=await rate(t,ih,dh,true);
    if(r){res.status(r.error==='ban'?403:429).json(r);return;}
    if(rc&&c.auto&&auto.simple(rc,words(b.tag,60))){const z=await autoLive(t,rc,words(b.tag,60),m,AVATARS.has(b.av)?b.av:'goose',dh,ih);if(z){res.status(z.error?429:200).json(z);return;}}
    const ref=memes(t).doc(),mref=sys(t).doc('meta'),n0=now();
    const ok=await db.runTransaction(async tx=>{const d=await tx.get(mref),M=d.exists?d.data():{};if((M.wait||0)>=LIM.wait)return false;
      tx.set(mref,{wait:(M.wait||0)+1},{merge:true});const doc={k,w:m.w,h:m.h,status:'wait',at:n0,av:AVATARS.has(b.av)?b.av:'goose',uses:0,a:dh},g=words(b.tag,60),tx1=rc?'':words(b.tx,160);if(rc)doc.rc=rc;if(g)doc.tag=g;if(tx1)doc.tx=tx1;
      tx.set(ref,doc);if(!rc)tx.set(imgs(t).doc(ref.id),{b:m.buf,mime:m.mime,pub:false});return true;});
    if(!ok){res.status(429).json({error:'full'});return;}
    await notify(t).catch(()=>{});res.json({ok:true,id:ref.id,w:m.w,h:m.h,k,next:MGAP});
  }

  /* снять мем со стены: картинка закрывается сразу, записи с ним уходят (последние 300; в более старых картинка просто не откроется) */
  async function hidePosts(t,id){
    const snap=await col(t).where('us','array-contains',id).limit(300).get(),s=S(t);let n=0;
    for(const d of snap.docs){if(d.data().status!=='live')continue;await col(t).doc(d.id).set({status:'del',mod:now(),n:d.data().n});s.items.delete(d.id);if(s.pool)s.pool.delete(d.id);s.gone.set(d.id,now());if(s.hid)s.hid.delete(d.id);n++;}
    if(n)await sys(t).doc('meta').set({live:FV.increment(-n)},{merge:true});s.libAt=0;return n;
  }
  /* ---------- жалобы на мемы посетителей: три разных человека — мем снимается и ждёт решения ---------- */
  async function report(t,req,res,b){
    const pid=String(b.pid||''),id=pid||String(b.id||'');if(!IDRE.test(id)){res.status(400).json({error:'id'});return;}
    const ih=mac(await salt(t),'ip:'+ipOf(req));if(!memLimit('r'+ih,20,36e5)){res.status(429).json({error:'rate'});return;}
    if(pid){ // запись с гифкой из поиска: после трёх жалоб уходит с ленты
      const pr=col(t).doc(pid),mr=sys(t).doc('meta');
      const off=await db.runTransaction(async tx=>{const [d,m]=await Promise.all([tx.get(pr),tx.get(mr)]);if(!d.exists||d.data().status!=='live'||!(d.data().it||[]).some(z=>z.startsWith('k:')))return false;
        const x=d.data(),rep=(x.rep||[]).slice();if(rep.includes(ih))return false;rep.push(ih);if(rep.length<HIDE_AT){tx.update(pr,{rep});return false;}
        tx.set(pr,{status:'del',mod:now(),n:x.n});tx.set(mr,{live:Math.max(0,((m.exists&&m.data().live)||0)-1)},{merge:true});return true;});
      if(off){const s=S(t);s.items.delete(pid);s.gone.set(pid,now());}
      res.json({ok:true});return;
    }
    const ref=memes(t).doc(id),mref=sys(t).doc('meta');
    const hid=await db.runTransaction(async tx=>{
      const [d,m]=await Promise.all([tx.get(ref),tx.get(mref)]);if(!d.exists||d.data().status!=='live')return false;
      const x=d.data(),rep=(x.rep||[]).slice();if(rep.includes(ih)||rep.length>=40)return false;rep.push(ih);
      if(rep.length<(x.okd?HIDE_AT_OK:HIDE_AT)){tx.update(ref,{rep});return false;}
      tx.update(ref,{rep,status:'wait',liveAt:FV.delete(),mod:now()});if(!x.rc)tx.update(imgs(t).doc(id),{pub:false});tx.set(mref,{wait:((m.exists&&m.data().wait)||0)+1},{merge:true});return true;});
    if(hid){await hidePosts(t,id);await notify(t).catch(()=>{});}
    res.json({ok:true});
  }

  /* ---------- очередь смотрит Claude; автору пишет тот же бот, что у «Памяти», только если скопилось больше тридцати, не чаще раза в шесть часов; с тестового сайта не шлём ---------- */
  async function notify(t){
    if(t||opt.quiet)return;const m0=await sys(t).doc('meta').get();if(!m0.exists||(m0.data().wait||0)<=30)return;const ref=sys(t).doc('tg'),n=now();
    const go=await db.runTransaction(async tx=>{const d=await tx.get(ref);if(d.exists&&n-(d.data().at||0)<6*36e5)return false;tx.set(ref,{at:n});return true;});
    if(!go)return;const c=await db.collection('memory-config').doc('telegram').get(),x=c.exists?c.data():{};if(!x.token||!x.chatId)return;
    const m=await sys(t).doc('meta').get(),ctl=new AbortController(),tm=setTimeout(()=>ctl.abort(),5000);
    try{await fetch('https://api.telegram.org/bot'+x.token+'/sendMessage',{method:'POST',headers:{'Content-Type':'application/json'},signal:ctl.signal,
      body:JSON.stringify({chat_id:x.chatId,disable_web_page_preview:true,text:'Стена госрасстрела: мемов на проверке '+((m.exists&&m.data().wait)||1)+'.\nhttps://gosrasstrel-queue.web.app/wall-admin.html'})});}finally{clearTimeout(tm);}
  }

  async function who(req){
    const m=/^Bearer (.+)$/.exec(req.headers.authorization||'');if(!m)return null;
    try{const u=await admin.auth().verifyIdToken(m[1]);return (u.email_verified&&ADMINS.includes(String(u.email).toLowerCase()))?u:null;}catch(e){return null;}
  }
  /* проверяющий из GitHub Actions: подпись GitHub, свой адресат, тот самый репозиторий и тот самый файл процесса */
  let jw=null,jwAt=0;
  async function bot(req){
    const m=/^GitHub ([\w-]+)\.([\w-]+)\.([\w-]+)$/.exec(req.headers.authorization||'');if(!m)return null;
    try{
      const dec=x=>JSON.parse(Buffer.from(x,'base64url').toString('utf8')),h=dec(m[1]),c=dec(m[2]);if(h.alg!=='RS256')return null;
      if(!jw||now()-jwAt>36e5||!jw.some(k=>k.kid===h.kid)){if(jw&&now()-jwAt<6e4)return null;jwAt=now();const r=await (opt.fetch||fetch)(GH.iss+'/.well-known/jwks');jw=(await r.json()).keys||[];}
      const k=jw.find(z=>z.kid===h.kid);if(!k||!crypto.verify('RSA-SHA256',Buffer.from(m[1]+'.'+m[2]),crypto.createPublicKey({key:k,format:'jwk'}),Buffer.from(m[3],'base64url')))return null;
      const s=now()/1000;if(c.iss!==GH.iss||c.aud!==GH.aud||!(c.exp>s-30)||!(c.nbf<s+60)||String(c.repository_id)!==GH.repo||String(c.repository_owner_id)!==GH.owner||!GH.wf.test(String(c.job_workflow_ref)))return null;
      return {bot:true,test:/stena$/.test(c.job_workflow_ref)};
    }catch(e){console.error('oidc',e.message);return null;}
  }
  /* удалить мем насовсем: картинка стирается, записи с ним уходят */
  async function drop(t,id){
    const ref=memes(t).doc(id),mref=sys(t).doc('meta');
    const was=await db.runTransaction(async tx=>{const [d,m]=await Promise.all([tx.get(ref),tx.get(mref)]);if(!d.exists||d.data().status==='del')return '';
      const f=d.data().status;tx.set(ref,{status:'del',at:d.data().at,mod:now()});tx.delete(imgs(t).doc(id));if(f==='wait')tx.set(mref,{wait:Math.max(0,((m.exists&&m.data().wait)||0)-1)},{merge:true});return f;});
    if(was)await hidePosts(t,id);return !!was;
  }
  async function adminDo(t,b,u,res){
    if(u.bot){ // у проверяющего прав ровно на очередь: посмотреть, пустить, не пустить
      if((u.test&&!t)||!['list','approve','remove'].includes(b.action)||(b.action==='list'&&b.status==='live')){res.status(403).json({error:'auth'});return;}
      if(b.action==='remove'){const d=IDRE.test(String(b.id||''))&&await memes(t).doc(String(b.id)).get();if(!d||!d.exists||d.data().status!=='wait'){res.json({ok:false});return;}}
    }
    if(b.action==='getcfg'||b.action==='setcfg'){
      if(b.action==='setcfg'){const p={};if(typeof b.open==='boolean')p.open=b.open;if(typeof b.memes==='boolean')p.memes=b.memes;if(typeof b.auto==='boolean')p.auto=b.auto;await sys(t).doc('cfg').set(p,{merge:true});
        if(typeof b.klipy==='string'){const v=b.klipy.trim();if(v&&!/^[A-Za-z0-9_-]{16,200}$/.test(v)){res.status(400).json({error:'key'});return;}await sys(t).doc('keys').set({klipy:v||FV.delete()},{merge:true});await keys(t,true);}}
      const m=await sys(t).doc('meta').get(),M=m.exists?m.data():{};res.json(Object.assign({me:u.email,live:M.live||0,wait:M.wait||0,klipy:!!(await keys(t,true)).klipy},await cfg(t,true)));return;
    }
    if(b.action==='list'){
      const snap=b.status==='live'?await memes(t).orderBy('liveAt','desc').limit(60).get():await memes(t).where('status','==','wait').limit(LIM.wait).get();
      let ds=snap.docs.filter(d=>!hid.has(d.id));const all=ds.length;if(b.status!=='live')ds=ds.sort((x,y)=>x.data().at-y.data().at).slice(0,40); // самые старые первыми
      const items=await Promise.all(ds.map(async d=>{const x=d.data(),i=x.rc?{exists:false}:await imgs(t).doc(d.id).get();
        return {id:d.id,k:x.k,rc:x.rc||null,tag:x.tag||'',tx:x.tx||'',x18:typeof x.x18==='boolean'?x.x18:matIn(x,x.tag)||d.id===PXN,w:x.w,h:x.h,at:x.at,av:x.av,status:x.status,uses:x.uses||0,rep:(x.rep||[]).length,img:i.exists?'data:'+i.data().mime+';base64,'+Buffer.from(i.data().b).toString('base64'):''};}));
      res.json({items,all});return;
    }
    const id=String(b.id||'');if(!IDRE.test(id)){res.status(400).json({error:'id'});return;}
    if(b.action==='approve'){ // мем уходит в «Народное», проверяющий может дать ему слова для поиска и один раз публикуется на стене от аватарки автора
      const ref=memes(t).doc(id),d=await ref.get();if(!d.exists||d.data().status!=='wait'){res.json({ok:false});return;}
      const x=d.data(),n0=now(),g=typeof b.tag==='string'?words(b.tag,120):x.tag||'';x.x18=typeof b.x18==='boolean'?b.x18:matIn(x,g);const doc={av:x.av,status:'live',pubAt:n0,mod:n0,likes:0,it:['u:'+id],u:{['u:'+id]:desc(x,g)},us:[id],a:x.a};
      await publish(t,doc,{read:async tx=>{const y=await tx.get(ref);if(!y.exists||y.data().status!=='wait')throw new Error('state');},
        write:(tx,M,nm)=>{nm.wait=Math.max(0,(M.wait||0)-1);const up={status:'live',liveAt:n0,mod:n0,okd:true,by:u.bot?'claude':'admin',rep:[],uses:(x.uses||0)+1,tag:g,x18:x.x18};tx.update(ref,up);if(!x.rc)tx.update(imgs(t).doc(id),{pub:true});}});
      S(t).libAt=0;res.json({ok:true});return;
    }
    if(b.action==='tag'){ // поправить подпись у карточки, которая уже на стене: меняется и в поиске, и под картинкой в последних записях
      const ref=memes(t).doc(id),d=await ref.get(),g=words(b.tag,120);if(!d.exists||d.data().status!=='live'){res.json({ok:false});return;}
      const x=d.data();if(typeof b.x18==='boolean')x.x18=b.x18;else if(matIn(x,g))x.x18=true;await ref.update(Object.assign({tag:g,mod:now()},typeof x.x18==='boolean'?{x18:x.x18}:{}));const snap=await col(t).where('us','array-contains',id).limit(300).get();
      for(const p of snap.docs){const y=p.data();if(y.status==='live')await col(t).doc(p.id).update({u:Object.assign({},y.u,{['u:'+id]:desc(x,g)}),mod:now()});}
      S(t).libAt=0;res.json({ok:true,tag:g,x18:!!x.x18});return;
    }
    if(b.action==='remove'){res.json({ok:await drop(t,id)});return;}
    if(b.action==='removeAll'){ // всё, что сегодня прислал тот же человек, и запрет до конца дня
      const d=await memes(t).doc(id).get(),a=d.exists&&d.data().a;if(!a){res.json({ok:false,n:0});return;}
      const snap=await memes(t).where('a','==',a).limit(100).get();let n=0;for(const x of snap.docs)if(await drop(t,x.id))n++;
      await sys(t).doc('ban-'+a).set({exp:new Date(now()+2*864e5)});res.json({ok:true,n});return;
    }
    if(b.action==='unpost'){ // убрать одну запись с ленты
      const d=await col(t).doc(id).get();if(!d.exists||d.data().status!=='live'){res.json({ok:false});return;}
      await col(t).doc(id).set({status:'del',mod:now(),n:d.data().n});await sys(t).doc('meta').set({live:FV.increment(-1)},{merge:true});const s=S(t);s.items.delete(id);s.gone.set(id,now());res.json({ok:true});return;
    }
    res.status(400).json({error:'action'});
  }

  const handler=async(req,res)=>{
    try{
      res.set('X-Robots-Tag','noindex');
      if(req.method==='GET'){await get(req,res);return;}
      if(req.method!=='POST'){res.status(405).end();return;}
      res.set('Cache-Control','no-store');
      let b=req.body;if(typeof b==='string'){try{b=JSON.parse(b);}catch(e){b={};}}b=b||{};
      const t=Number(b.t)===1;
      if(b.hp){res.json({ok:true});return;} // ловушка для ботов
      if(b.action==='post'){await post(t,req,res,b);return;}
      if(b.action==='guess'){await guess(t,req,res,b);return;}
      if(b.action==='meme'){await meme(t,req,res,b);return;}
      if(b.action==='report'){await report(t,req,res,b);return;}
      if(b.action==='like'){
        const id=String(b.id||'');if(!IDRE.test(id)||!DEVRE.test(String(b.d||''))){res.status(400).json({error:'id'});return;}
        const h=mac('l',ipOf(req));if(!memLimit('l'+h,200,6e5)||!memLimit('l'+h+id,12,6e5)){res.json({ok:false});return;}
        const s=S(t),r=await likeOne(t,id,b,req);if(r){const z=s.likes.get(id)||{n:0,b:r.b};z.n+=r.n;s.likes.set(id,z);const o=s.items.get(id);if(o)o.l=Math.max(0,o.l+r.n);await likeFlush(t);}
        res.json({ok:true,n:r?r.n:0});return;
      }
      const u=await who(req)||await bot(req);if(!u){res.status(403).json({error:'auth'});return;}
      await adminDo(t,b,u,res);
    }catch(e){console.error('wall',e);res.status(500).json({error:'server'});}
  };
  return opt.raw?handler:onRequest({region:'us-central1',maxInstances:6,memory:'256MiB',cors:false},handler);
};
