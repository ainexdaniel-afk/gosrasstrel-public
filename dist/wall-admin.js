// Страница проверки «Стены». Вход через Google; пускает только автора сайта, и решает это сервер (functions/wall.js), а не эта страница.
const W=window.GRWall,$=id=>document.getElementById(id),TEST=/gosrasstrel-test/.test(location.hostname);
const DEMO=TEST&&/[?&]demo/.test(location.search); // показ без входа и без сервера, только на тестовом сайте
const SDK='https://www.gstatic.com/firebasejs/10.14.1/firebase-';
// где остановились: вкладка, карточка, недописанные слова и место в списке. Телефон выгружает вкладку из памяти, после возврата всё на месте
const MEM='gr-wall-adm';let mem={};try{mem=JSON.parse(localStorage.getItem(MEM))||{};}catch(e){}
const keep=o=>{Object.assign(mem,o);try{localStorage.setItem(MEM,JSON.stringify(mem));}catch(e){}};
let user=null,tab=mem.tab==='live'?'live':'wait',items=[],busy=false,seen=0;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const say=t=>{$('msg').textContent=t||'';clearTimeout(say.t);say.t=setTimeout(()=>{$('msg').textContent='';},6000);};
async function api(b){
  if(DEMO)return demo(b);
  // пропуск живёт час и обновляется сам; если сервер его не принял, берём свежий и пробуем ещё раз
  const go=async fresh=>fetch('/api/wall',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+await user.getIdToken(fresh)},body:JSON.stringify({t:TEST?1:0,...b})});
  let r=await go(false);if(r.status===403)r=await go(true);const d=await r.json().catch(()=>({}));
  if(r.status===403)throw new Error('Этому аккаунту сюда нельзя.');if(!r.ok)throw new Error(d.error==='key'?'Это не похоже на ключ KLIPY.':'Сервер ответил ошибкой, попробуйте ещё раз.');return d;
}
let wait=0;const count=()=>{$('nWait').textContent=Math.max(wait,tab==='wait'?items.length:0);};
async function cfg(b){const d=await api(b?{action:'setcfg',...b}:{action:'getcfg'});wait=d.wait||0;count();$('nLive').textContent=d.live;$('open').checked=d.open;$('memes').checked=d.memes;$('auto').checked=d.auto!==false;$('kState').textContent=d.klipy?'подключены':'не подключены';return d;}
$('open').onchange=e=>cfg({open:e.target.checked}).then(()=>say(e.target.checked?'Стена открыта.':'Стена закрыта, только просмотр.')).catch(x=>say(x.message));
$('auto').onchange=e=>cfg({auto:e.target.checked}).then(()=>say(e.target.checked?'Простые стикеры выходят сами.':'Теперь на проверку идут все стикеры.')).catch(x=>say(x.message));
$('memes').onchange=e=>cfg({memes:e.target.checked}).then(()=>say(e.target.checked?'Своё снова принимаем.':'Своё не принимаем.')).catch(x=>say(x.message));
$('kSave').onclick=()=>cfg({klipy:$('kKey').value.trim()}).then(d=>{$('kKey').value='';say(d.klipy?'Ключ сохранён на сервере. Гифки появятся в поиске за минуту.':'Ключ убран.');}).catch(x=>say(x.message));
const tabs=()=>document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x.dataset.tab===tab));
document.querySelectorAll('[data-tab]').forEach(b=>{b.onclick=()=>{tab=b.dataset.tab;keep({tab,y:0});tabs();load().catch(e=>say(e.message));};});tabs();
async function load(){const l=$('list'),my=tab,y=mem.y||0;items=[];$('act').hidden=true;l.textContent='';l.append(el('p','none','Открываем…'));const d=await api({action:'list',status:my});if(my!==tab)return;items=d.items;seen=Date.now();first(mem.id);paint();if(my==='live'&&y)scrollTo(0,y);}
function first(id){const i=items.findIndex(x=>x.id===id);if(tab==='wait'&&i>0)items.unshift(items.splice(i,1)[0]);} // та же карточка снова сверху
// вернулись на страницу: тихо дочитываем очередь, карточка перед глазами не меняется
async function fresh(){
  if(!user&&!DEMO||busy||document.hidden||Date.now()-seen<20000)return;seen=Date.now();
  try{await cfg();if(tab!=='wait')return;const cur=items[0]&&items[0].id,d=await api({action:'list',status:'wait'});if(tab!=='wait'||busy)return;const same=d.items.some(x=>x.id===cur);items=d.items;if(same){first(cur);count();}else paint();}catch(e){}
}
document.addEventListener('visibilitychange',fresh);addEventListener('online',fresh);
let sy=0;addEventListener('scroll',()=>{clearTimeout(sy);sy=setTimeout(()=>{if(tab==='live'&&items.length)keep({y:Math.round(scrollY)});},250);},{passive:true});
// на проверке показываем по одной карточке, решение внизу под большим пальцем; уже опубликованные идут списком
function paint(){
  const l=$('list'),w=tab==='wait';l.textContent='';l.className=w?'':'live';if(w)keep({id:items.length?items[0].id:''});$('act').hidden=!w||!items.length;count();
  if(!items.length){l.append(el('p','none',w?'Очередь пуста. Все у стены.':'Пока ничего не опубликовано.'));return;}
  (w?items.slice(0,1):items).forEach(x=>l.append(card(x)));
}
const K={pic:'Картинка',stk:'Стикер из фото',gif:'Гифка',graf:'Рисунок'};
let words=null,adult=null;
async function act(q,x,c,t){
  if(busy)return;busy=true;c.classList.add('go');$('act').classList.add('go');
  try{
    const d=await api(q);say(d.ok?t(d):'Уже решено раньше.');items=items.filter(y=>y!==x);wait=Math.max(0,wait-(tab==='wait'?1:0));
    if(q.action==='removeAll'||(tab==='wait'&&!items.length))await load();else paint();
    if(tab==='wait')scrollTo(0,0);cfg().catch(()=>{});
  }catch(e){c.classList.remove('go');say(e.message);}
  busy=false;$('act').classList.remove('go');
}
$('ok').onclick=()=>{const x=items[0];if(x)act({action:'approve',id:x.id,tag:words?words.value:'',x18:!!(adult&&adult.checked)},x,$('list').firstChild,()=>'Одобрили. Карточка на стене и в «Народном»'+(adult&&adult.checked?', видна в режиме 18+.':'.'));};
$('no').onclick=()=>{const x=items[0];if(x)act({action:'remove',id:x.id},x,$('list').firstChild,()=>'Отклонили.');};
function card(x){
  const c=el('article','it'),a=el('div','art'+(x.rc&&x.rc.k==='s'?' s':''));if(x.rc)a.innerHTML=W.recipe(x.rc);else if(/^data:image\//.test(x.img)){const i=el('img');i.src=x.img;i.alt='';a.append(i);}else a.textContent='Картинки нет';c.append(a);
  const b=el('div','in');c.append(b);b.append(el('b','',x.rc?(x.rc.k==='s'?'Стикер из редактора':'Карточка из редактора'):K[x.k]||x.k),el('small','',new Date(x.at).toLocaleString('ru-RU')+(x.rep?' · жалоб: '+x.rep:'')+(tab==='live'?' · клеили '+x.uses:'')));
  const B=(p,t,k,f)=>{const z=el('button',k,t);z.type='button';z.onclick=f;p.append(z);};
  // подпись от автора уже вписана: её видно хэштегом под картинкой и по ней ищут; пусто — без хэштега
  const f=el('input'),lb=el('label','','Подпись для поиска'),hs=el('div');f.placeholder='Например: котёнок';f.maxLength=120;f.value=x.tag||'';f.autocomplete='off';lb.append(f);
  const tags=()=>{hs.textContent='';const g=window.GRTags(f.value);if(g)hs.append(g);};
  if(x.tx)b.append(el('span','tx','На рисунке написано: «'+x.tx+'»'));b.append(lb,hs);
  // метка 18+: мат в словах сервер находит сам, на рисунке без слов её ставит проверяющий
  const ch=el('input'),cl=el('label','ch');ch.type='checkbox';ch.checked=!!x.x18;cl.append(ch,'18+ (есть мат)');b.append(cl);const auto=()=>{if(window.GRMat(f.value))ch.checked=true;};
  if(tab==='wait'){
    words=f;adult=ch;if(mem.wid===x.id){f.value=mem.w;if(typeof mem.x==='boolean')ch.checked=mem.x;}const sv=()=>keep({wid:x.id,w:f.value,x:ch.checked});f.oninput=()=>{auto();sv();tags();};ch.onchange=sv;tags();
    const r=el('div','two');b.append(r);
    B(r,'Позже','sm',()=>{if(busy||items.length<2)return;items.push(items.shift());paint();scrollTo(0,0);});
    B(r,'Убрать всё от автора','sm',()=>confirm('Убрать всё, что он прислал сегодня, и не принимать до завтра?')&&act({action:'removeAll',id:x.id},x,c,d=>'Убрали: '+d.n+'.'));
  }else{
    tags();const s=el('div','two');b.append(s);let sv;
    B(s,'Сохранить','sm',async()=>{sv.disabled=true;try{const d=await api({action:'tag',id:x.id,tag:f.value,x18:ch.checked});if(d.ok){x.tag=f.value=d.tag;x.x18=ch.checked;}say(d.ok?'Сохранили: и в поиске, и под картинкой.'+(x.x18?' Видно в режиме 18+.':''):'Карточки уже нет на стене.');tags();}catch(e){say(e.message);}same();});
    sv=s.firstChild;const same=()=>{sv.disabled=f.value===(x.tag||'')&&ch.checked===!!x.x18;};same();f.oninput=()=>{auto();tags();same();};ch.onchange=same;
    B(s,'Снять со стены','sm rd',()=>confirm('Снять отовсюду? Картинка удалится насовсем.')&&act({action:'remove',id:x.id},x,c,()=>'Сняли.'));
  }
  return c;
}
function show(on){$('boot').hidden=true;$('out').hidden=!on;$('gate').hidden=on;$('panel').hidden=$('work').hidden=$('cnt').hidden=!on;if(!on)$('act').hidden=true;}
const DM=[],DEMO_RC=[{k:'s',c:'goose',e:'angry',t:'Когда?'},{k:'c',b:'brick',c:[{c:'goose',e:'angry',x:120,y:150,s:1},{c:'penguin',e:'sad',x:230,y:150,s:1}],t:[{t:'Кто последний?',x:180,y:40}]},{k:'s',c:'brick',t:'К стене!'}];
if(DEMO){const z=/[?&]w=(\d{3})\b/.exec(location.search);if(z)document.documentElement.style.zoom=innerWidth/z[1];} // ширина телефона в широком окне
function demo(b){
  if(!DM.length){const v=document.createElement('canvas');v.width=v.height=480;const g=v.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,480,480);g.lineWidth=14;g.strokeStyle='#c9252c';g.beginPath();g.arc(240,240,150,0,7);g.stroke();
    DEMO_RC.forEach((rc,i)=>DM.push({id:'d'+i,rc,k:'rc',at:Date.now()-i*9e4,uses:i,rep:0}));DM.push({id:'m',rc:{k:'s',c:'cat',e:'wow',t:'Охуеть'},x18:true,k:'rc',at:Date.now(),uses:0,rep:0});DM.splice(1,0,{id:'g',k:'graf',tag:'красный круг',tx:'кто последний',img:v.toDataURL('image/jpeg'),at:Date.now(),uses:0,rep:0});}
  if(b.action==='list')return {items:b.status==='wait'?DM.filter(x=>!x.done):DM.filter(x=>x.done===1)};
  if(b.action==='tag')return {ok:true,tag:b.tag.trim()};
  if(b.id)DM.find(x=>x.id===b.id).done=b.action==='approve'?1:2;
  return {ok:true,n:1,wait:DM.filter(x=>!x.done).length,live:0,open:true,memes:true,auto:true};
}
if(TEST)document.querySelector('h1').textContent='Тест';
if(DEMO){show(true);$('who').textContent='показ';$('out').onclick=()=>show(false);cfg().then(load);}
else start();
/* Вход. Сохранённого человека достаём сразу из памяти браузера. Обычный getAuth() на телефоне сначала ждёт окно входа Google с другого адреса,
   и всё это время страница выглядит так, будто из неё выкинули; поэтому окно входа готовим, только если входить правда нужно. */
async function start(){
  const slow=setTimeout(()=>{$('boot').textContent='Сеть медленная, ещё открываем…';},7000);
  try{
    const [A,U,cf]=await Promise.all([import(SDK+'app.js'),import(SDK+'auth.js'),fetch('/__/firebase/init.json').then(r=>r.json())]);
    let app=A.initializeApp(cf),auth=U.initializeAuth(app,{persistence:[U.indexedDBLocalPersistence,U.browserLocalPersistence]});await auth.authStateReady();
    if(!auth.currentUser){await A.deleteApp(app);app=A.initializeApp(cf);auth=U.getAuth(app);} // эта же память, но с окном входа
    auth.languageCode='ru';clearTimeout(slow);
    $('in').onclick=()=>{const g=new U.GoogleAuthProvider();if(mem.me)g.setCustomParameters({login_hint:mem.me});U.signInWithPopup(auth,g).catch(e=>say(e.code==='auth/popup-closed-by-user'?'Окно входа закрыли.':e.code==='auth/popup-blocked'?'Браузер не дал открыть окно входа. Нажмите ещё раз.':'Вход не удался: '+(e.code||e.message)));};
    $('out').onclick=()=>{if(confirm('Выйти? Потом придётся входить через Google заново.'))U.signOut(auth).then(()=>{try{localStorage.removeItem(MEM);}catch(e){}location.reload();});};
    if(!auth.currentUser)gate();
    U.onAuthStateChanged(auth,async u=>{
      if(!u){if(user){user=null;gate();}return;}
      const was=user;user=u;if(was&&was.uid===u.uid)return;show(true);$('who').textContent=u.email;keep({me:u.email});
      try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){} // просим браузер не чистить память сайта
      try{await cfg();await load();}catch(e){say(e.message);$('list').textContent='';}
    });
  }catch(e){
    clearTimeout(slow);const b=$('boot');b.hidden=false;b.textContent='Не открылось: сеть пропала. Вход не потерялся. ';const z=el('button','sm','Ещё раз');z.type='button';z.onclick=()=>location.reload();b.append(z);addEventListener('online',()=>location.reload(),{once:true});
  }
}
function gate(){
  show(false);const ua=navigator.userAgent; // встроенный браузер другого приложения хранит вход отдельно, а Google в нём часто и не пускает
  if(/; wv\)|FBAN|FBAV|Instagram|Barcelona|Telegram|VKAndroidApp/.test(ua)){$('inapp').hidden=false;$('chrome').href=/Android/.test(ua)?'intent://'+location.host+'/wall-admin.html#Intent;scheme=https;package=com.android.chrome;end':location.href;}
}
let ask=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;$('add').hidden=false;});addEventListener('appinstalled',()=>{$('add').hidden=true;});
$('add').onclick=()=>{if(ask){ask.prompt();ask=null;$('add').hidden=true;}};
