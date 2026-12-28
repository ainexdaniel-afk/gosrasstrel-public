// Страница проверки «Стены». Вход через Google; пускает только автора сайта, и решает это сервер (functions/wall.js), а не эта страница.
import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
const W=window.GRWall,$=id=>document.getElementById(id),TEST=/gosrasstrel-test/.test(location.hostname);
const DEMO=TEST&&/[?&]demo/.test(location.search); // показ без входа и без сервера, только на тестовом сайте
let user=null,tab='wait',items=[],busy=false;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const say=t=>{$('msg').textContent=t||'';clearTimeout(say.t);say.t=setTimeout(()=>{$('msg').textContent='';},6000);};
async function api(b){
  if(DEMO)return demo(b);
  const r=await fetch('/api/wall',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+await user.getIdToken()},body:JSON.stringify({t:TEST?1:0,...b})}),d=await r.json().catch(()=>({}));
  if(r.status===403)throw new Error('Этому аккаунту сюда нельзя.');if(!r.ok)throw new Error(d.error==='key'?'Это не похоже на ключ KLIPY.':'Сервер ответил ошибкой, попробуйте ещё раз.');return d;
}
let wait=0;const count=()=>{$('nWait').textContent=Math.max(wait,tab==='wait'?items.length:0);};
async function cfg(b){const d=await api(b?{action:'setcfg',...b}:{action:'getcfg'});wait=d.wait||0;count();$('nLive').textContent=d.live;$('open').checked=d.open;$('memes').checked=d.memes;$('kState').textContent=d.klipy?'подключены':'не подключены';return d;}
$('open').onchange=e=>cfg({open:e.target.checked}).then(()=>say(e.target.checked?'Стена открыта.':'Стена закрыта, только просмотр.')).catch(x=>say(x.message));
$('memes').onchange=e=>cfg({memes:e.target.checked}).then(()=>say(e.target.checked?'Своё снова принимаем.':'Своё не принимаем.')).catch(x=>say(x.message));
$('kSave').onclick=()=>cfg({klipy:$('kKey').value.trim()}).then(d=>{$('kKey').value='';say(d.klipy?'Ключ сохранён на сервере. Гифки появятся в поиске за минуту.':'Ключ убран.');}).catch(x=>say(x.message));
document.querySelectorAll('[data-tab]').forEach(b=>{b.onclick=()=>{tab=b.dataset.tab;document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));load().catch(e=>say(e.message));};});
async function load(){const l=$('list'),my=tab;items=[];$('act').hidden=true;l.textContent='';l.append(el('p','none','Открываем…'));const d=await api({action:'list',status:my});if(my!==tab)return;items=d.items;paint();}
// на проверке показываем по одной карточке, решение внизу под большим пальцем; уже опубликованные идут списком
function paint(){
  const l=$('list'),w=tab==='wait';l.textContent='';$('act').hidden=!w||!items.length;count();
  if(!items.length){l.append(el('p','none',w?'Очередь пуста. Все у стены.':'Пока ничего не опубликовано.'));return;}
  (w?items.slice(0,1):items).forEach(x=>l.append(card(x)));
}
const K={pic:'Картинка',stk:'Стикер из фото',gif:'Гифка',graf:'Рисунок'};
let words=null;
async function act(q,x,c,t){
  if(busy)return;busy=true;c.classList.add('go');$('act').classList.add('go');
  try{
    const d=await api(q);say(d.ok?t(d):'Уже решено раньше.');items=items.filter(y=>y!==x);wait=Math.max(0,wait-(tab==='wait'?1:0));
    if(q.action==='removeAll'||(tab==='wait'&&!items.length))await load();else paint();
    if(tab==='wait')scrollTo(0,0);cfg().catch(()=>{});
  }catch(e){c.classList.remove('go');say(e.message);}
  busy=false;$('act').classList.remove('go');
}
$('ok').onclick=()=>{const x=items[0];if(x)act({action:'approve',id:x.id,tag:words?words.value:''},x,$('list').firstChild,()=>'Одобрили. Карточка на стене и в «Народном».');};
$('no').onclick=()=>{const x=items[0];if(x)act({action:'remove',id:x.id},x,$('list').firstChild,()=>'Отклонили.');};
function card(x){
  const c=el('article','it'),a=el('div','art'+(x.rc&&x.rc.k==='s'?' s':''));if(x.rc)a.innerHTML=W.recipe(x.rc);else if(/^data:image\//.test(x.img)){const i=el('img');i.src=x.img;i.alt='';a.append(i);}else a.textContent='Картинки нет';c.append(a);
  const b=el('div','in');c.append(b);b.append(el('b','',x.rc?(x.rc.k==='s'?'Стикер из редактора':'Карточка из редактора'):K[x.k]||x.k),el('small','',new Date(x.at).toLocaleString('ru-RU')+(x.rep?' · жалоб: '+x.rep:'')+(tab==='live'?' · клеили '+x.uses:'')));
  const B=(p,t,k,f)=>{const z=el('button',k,t);z.type='button';z.onclick=f;p.append(z);};
  if(tab==='wait'){
    words=el('input');words.placeholder='Слова для поиска, можно пусто';words.maxLength=120;words.value=x.tag||'';b.append(words);
    const r=el('div','two');b.append(r);
    B(r,'Позже','sm',()=>{if(busy||items.length<2)return;items.push(items.shift());paint();scrollTo(0,0);});
    B(r,'Убрать всё от автора','sm',()=>confirm('Убрать всё, что он прислал сегодня, и не принимать до завтра?')&&act({action:'removeAll',id:x.id},x,c,d=>'Убрали: '+d.n+'.'));
  }else B(b,'Снять со стены','no1',()=>confirm('Снять отовсюду? Картинка удалится насовсем.')&&act({action:'remove',id:x.id},x,c,()=>'Сняли.'));
  return c;
}
function show(on){$('gate').hidden=on;$('panel').hidden=$('work').hidden=$('cnt').hidden=!on;if(!on)$('act').hidden=true;}
const DM=[],DEMO_RC=[{k:'s',c:'goose',e:'angry',t:'Когда?'},{k:'c',b:'brick',c:[{c:'goose',e:'angry',x:120,y:150,s:1},{c:'penguin',e:'sad',x:230,y:150,s:1}],t:[{t:'Кто последний?',x:180,y:40}]},{k:'s',c:'brick',t:'К стене!'}];
if(DEMO){const z=/[?&]w=(\d{3})\b/.exec(location.search);if(z)document.documentElement.style.zoom=innerWidth/z[1];} // ширина телефона в широком окне
function demo(b){
  if(!DM.length){const v=document.createElement('canvas');v.width=v.height=480;const g=v.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,480,480);g.lineWidth=14;g.strokeStyle='#c9252c';g.beginPath();g.arc(240,240,150,0,7);g.stroke();
    DEMO_RC.forEach((rc,i)=>DM.push({id:'d'+i,rc,k:'rc',at:Date.now()-i*9e4,uses:i,rep:0}));DM.splice(1,0,{id:'g',k:'graf',img:v.toDataURL('image/jpeg'),at:Date.now(),uses:0,rep:0});}
  if(b.action==='list')return {items:b.status==='wait'?DM.filter(x=>!x.done):DM.filter(x=>x.done===1)};
  if(b.id)DM.find(x=>x.id===b.id).done=b.action==='approve'?1:2;
  return {ok:true,n:1,wait:DM.filter(x=>!x.done).length,live:0,open:true,memes:true};
}
if(TEST)document.querySelector('h1').textContent='Проверка: тест';
if(DEMO){show(true);$('who').textContent='показ';cfg().then(load);}
else try{
  const auth=getAuth(initializeApp(await (await fetch('/__/firebase/init.json')).json()));auth.languageCode='ru';
  $('in').onclick=()=>signInWithPopup(auth,new GoogleAuthProvider()).catch(e=>say(e.code==='auth/popup-closed-by-user'?'Окно входа закрыли.':'Вход не удался: '+(e.code||e.message)));
  $('out').onclick=()=>signOut(auth);
  onAuthStateChanged(auth,async u=>{user=u;show(!!u);if(u){$('who').textContent=u.email;try{await cfg();await load();}catch(e){say(e.message);$('list').innerHTML='';}}});
}catch(e){say('Вход не загрузился. Обновите страницу.');}
