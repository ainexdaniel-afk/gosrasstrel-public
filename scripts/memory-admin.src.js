// Модерация раздела «Память». Вход только через Google, проверка адреса — на сервере.
import {initializeApp} from 'firebase/app';
import {getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut} from 'firebase/auth';

const $=s=>document.querySelector(s);
const TEST_HOST=/gosrasstrel-test/.test(location.hostname);
let auth,user=null,base=TEST_HOST?1:0,status='pending';

function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
function say(t){$('#msg').textContent=t||'';}

// Для разбора очереди по готовому списку (memory-bulk.js)
window.grMemApi=b=>api(b);window.grMemReload=()=>load();
async function api(body){
  const tok=await user.getIdToken();
  const r=await fetch('/api/memory',{method:'POST',headers:{'Content-Type':'application/json','Authorization':'Bearer '+tok},body:JSON.stringify(Object.assign({t:base},body))});
  const d=await r.json().catch(()=>({}));if(!r.ok)throw new Error(d.error||r.status);return d;
}

function row(x){
  const li=el('li','a-item');
  const f=k=>{const w=el('label','a-f');w.appendChild(el('span',null,{name:'Имя',years:'Годы',what:'Что случилось',source:'Источник'}[k]));
    const inp=k==='what'?el('textarea'):el('input');inp.value=x[k]||'';inp.dataset.k=k;if(k==='what')inp.rows=4;w.appendChild(inp);return w;};
  ['name','years','what','source'].forEach(k=>li.appendChild(f(k)));
  let u=null;try{u=new URL(x.source);}catch(e){}
  if(u&&/^https?:$/.test(u.protocol)){const p=el('p','a-src');const a=el('a',null,'Открыть источник: '+u.hostname);a.href=u.href;a.target='_blank';a.rel='noopener noreferrer';p.appendChild(a);li.appendChild(p);}
  li.appendChild(el('p','a-meta',(x.createdAt?new Date(x.createdAt).toLocaleString('ru-RU'):'')+' · '+({pending:'на проверке',approved:'опубликовано',rejected:'отклонено'}[x.status]||x.status)));
  const bar=el('div','a-bar');
  const mk=(txt,cls,fn)=>{const b=el('button',cls,txt);b.type='button';b.onclick=async()=>{b.disabled=true;try{await fn();await load();}catch(e){say('Ошибка: '+e.message);b.disabled=false;}};bar.appendChild(b);};
  const edit=()=>{const e={};li.querySelectorAll('[data-k]').forEach(i=>e[i.dataset.k]=i.value);return e;};
  if(x.status!=='approved')mk('Опубликовать','ok',()=>api({action:'approve',id:x.id,edit:edit()}));
  if(x.status==='approved')mk('Сохранить правки','ok',()=>api({action:'approve',id:x.id,edit:edit()}));
  if(x.status!=='rejected')mk(x.status==='approved'?'Снять с сайта':'Отклонить','no',()=>api({action:'reject',id:x.id}));
  if(x.status==='rejected')mk('Удалить навсегда','no',()=>{if(!confirm('Удалить запись навсегда?'))throw new Error('отменено');return api({action:'delete',id:x.id});});
  li.appendChild(bar);return li;
}

async function load(){
  say('Загружаю…');
  try{
    const d=await api({action:'list',status});
    const ol=$('#list');ol.textContent='';
    d.items.forEach(x=>ol.appendChild(row(x)));
    say(d.items.length?'':'Здесь пусто.');
    $('#who').textContent=d.me;
  }catch(e){say(e.message==='auth'?'Этот аккаунт не может модерировать. Войдите как owner@example.com.':'Ошибка: '+e.message);$('#list').textContent='';}
}

async function tgStatus(){
  try{const d=await api({action:'tgstatus',t:0});
    $('#tgState').textContent=d.on?'· подключены'+(d.chat?' ('+d.chat+')':''):d.pending?'· ждём «Старт» в боте '+d.bot:'· не подключены';
    $('#tgTest').hidden=!d.on;$('#tgOff').hidden=!(d.on||d.pending);
  }catch(e){$('#tgState').textContent='';}
}
function tgInit(){
  const m=t=>$('#tgMsg').textContent=t||'';
  const run=(b,fn)=>b.onclick=async()=>{b.disabled=true;try{await fn();}catch(e){m(e.message==='token'?'Токен не подошёл. Скопируйте его из @BotFather целиком.':'Ошибка: '+e.message);}b.disabled=false;tgStatus();};
  run($('#tgSave'),async()=>{const d=await api({action:'tgset',t:0,token:$('#tgToken').value.trim()});$('#tgToken').value='';
    m(d.ok?'Подключено. Проверочное сообщение отправлено в Telegram.':d.need==='start'?'Токен принят. Откройте бота '+d.bot+', нажмите «Старт» и снова нажмите «Подключить» (поле можно оставить пустым).':'Не удалось отправить сообщение.');});
  run($('#tgTest'),async()=>{const d=await api({action:'tgtest',t:0});m(d.ok?'Отправлено, проверьте Telegram.':'Не отправилось. Откройте бота и нажмите «Старт», затем «Подключить».');});
  run($('#tgOff'),async()=>{if(!confirm('Отключить уведомления в Telegram?'))return;await api({action:'tgoff',t:0});m('Уведомления отключены.');});
}

async function start(){
  const cfg=await (await fetch('/__/firebase/init.json')).json();
  // authDomain из init.json (danilbelyatskiy.firebaseapp.com): только он прописан в OAuth-клиенте Google
  auth=getAuth(initializeApp(cfg));
  $('#in').onclick=async()=>{try{await signInWithPopup(auth,new GoogleAuthProvider());}catch(e){say('Вход не удался: '+(e.code||e.message));}};
  $('#out').onclick=()=>signOut(auth);
  document.querySelectorAll('[data-st]').forEach(b=>b.onclick=()=>{status=b.dataset.st;document.querySelectorAll('[data-st]').forEach(x=>x.classList.toggle('on',x===b));load();});
  const bs=$('#base');bs.value=String(base);bs.onchange=()=>{base=Number(bs.value);load();};
  tgInit();
  onAuthStateChanged(auth,u=>{user=u;$('#gate').hidden=!!u;$('#panel').hidden=!u;if(u){load();tgStatus();}});
}
start().catch(e=>say('Не загрузилось: '+e.message));
