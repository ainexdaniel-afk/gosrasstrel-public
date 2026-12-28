// Страница проверки «Стены». Вход через Google; пускает только автора сайта, и решает это сервер (functions/wall.js), а не эта страница.
import {initializeApp} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js';
import {getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut} from 'https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js';
const W=window.GRWall,$=id=>document.getElementById(id),TEST=/gosrasstrel-test/.test(location.hostname);
let user=null,tab='wait',items=[],busy=false;
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
const say=t=>{$('msg').textContent=t||'';clearTimeout(say.t);say.t=setTimeout(()=>{$('msg').textContent='';},6000);};
async function api(b){
  const r=await fetch('/api/wall',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+await user.getIdToken()},body:JSON.stringify({t:TEST?1:0,...b})}),d=await r.json().catch(()=>({}));
  if(r.status===403)throw new Error('Этому аккаунту сюда нельзя.');if(!r.ok)throw new Error(d.error==='key'?'Это не похоже на ключ KLIPY.':'Сервер ответил ошибкой, попробуйте ещё раз.');return d;
}
async function cfg(b){const d=await api(b?{action:'setcfg',...b}:{action:'getcfg'});$('nWait').textContent=d.wait||'';$('nLive').textContent=d.live;$('open').checked=d.open;$('memes').checked=d.memes;$('kState').textContent=d.klipy?'подключены':'не подключены';return d;}
$('open').onchange=e=>cfg({open:e.target.checked}).then(()=>say(e.target.checked?'Стена открыта.':'Стена закрыта, только просмотр.')).catch(x=>say(x.message));
$('memes').onchange=e=>cfg({memes:e.target.checked}).then(()=>say(e.target.checked?'Своё снова принимаем.':'Своё не принимаем.')).catch(x=>say(x.message));
$('kSave').onclick=()=>cfg({klipy:$('kKey').value.trim()}).then(d=>{$('kKey').value='';say(d.klipy?'Ключ сохранён на сервере. Гифки появятся в поиске за минуту.':'Ключ убран.');}).catch(x=>say(x.message));
document.querySelectorAll('[data-tab]').forEach(b=>{b.onclick=()=>{tab=b.dataset.tab;document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('on',x===b));load().catch(e=>say(e.message));};});
async function load(){const l=$('list');l.innerHTML='';l.append(el('p','none','Открываем…'));items=(await api({action:'list',status:tab})).items;paint();}
function paint(){const l=$('list');l.innerHTML='';if(!items.length){l.append(el('p','none',tab==='wait'?'Очередь пуста. Все у стены.':'Пока ничего не опубликовано.'));return;}items.forEach(x=>l.append(card(x)));}
const K={pic:'Картинка',stk:'Стикер из фото',gif:'Гифка',graf:'Рисунок'};
function card(x){
  const c=el('article','it'),a=el('div','art');if(x.rc)a.innerHTML=W.recipe(x.rc);else if(/^data:image\//.test(x.img)){const i=el('img');i.src=x.img;i.alt='';a.append(i);}else a.textContent='Картинки нет';c.append(a);
  const b=el('div','in');c.append(b);b.append(el('b','',x.rc?(x.rc.k==='s'?'Стикер из конструктора':'Карточка из конструктора'):K[x.k]||x.k),el('small','',new Date(x.at).toLocaleString('ru-RU')+(x.rep?' · жалоб: '+x.rep:'')+(tab==='live'?' · клеили '+x.uses:'')));
  const g=el('input');g.placeholder='Слова для поиска: кот, пятница';g.maxLength=120;g.value=x.tag||'';if(tab==='wait')b.append(g);
  const r=el('div','bt');b.append(r);const B=(t,k,f)=>{const z=el('button',k,t);z.type='button';z.onclick=f;r.append(z);};
  const act=async(q,t)=>{if(busy)return;busy=true;c.classList.add('go');try{const d=await api(q);say(d.ok?t(d):'Уже решено раньше.');items=items.filter(y=>y!==x);if(q.action==='removeAll')await load();else{c.remove();if(!items.length)paint();}cfg().catch(()=>{});}catch(e){c.classList.remove('go');say(e.message);}busy=false;};
  if(tab==='wait'){
    B('На стену','ok',()=>act({action:'approve',id:x.id,tag:g.value},()=>'Повесили. Теперь есть у всех.'));B('Не пускать','no',()=>act({action:'remove',id:x.id},()=>'Не пустили.'));
    B('Убрать всё от этого автора','sm',()=>confirm('Убрать всё, что он прислал сегодня, и не принимать до завтра?')&&act({action:'removeAll',id:x.id},d=>'Убрали: '+d.n+'.'));
  }else B('Снять со стены','no',()=>confirm('Снять отовсюду? Картинка удалится насовсем.')&&act({action:'remove',id:x.id},()=>'Сняли.'));
  return c;
}
if(TEST)$('site').textContent='Тестовая стена';
try{
  const auth=getAuth(initializeApp(await (await fetch('/__/firebase/init.json')).json()));auth.languageCode='ru';
  $('in').onclick=()=>signInWithPopup(auth,new GoogleAuthProvider()).catch(e=>say(e.code==='auth/popup-closed-by-user'?'Окно входа закрыли.':'Вход не удался: '+(e.code||e.message)));
  $('out').onclick=()=>signOut(auth);
  onAuthStateChanged(auth,async u=>{user=u;$('gate').hidden=!!u;$('panel').hidden=!u;if(u){$('who').textContent=u.email;try{await cfg();await load();}catch(e){say(e.message);$('list').innerHTML='';}}});
}catch(e){say('Вход не загрузился. Обновите страницу.');}
