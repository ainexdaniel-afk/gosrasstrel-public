/* Музыка Госрасстрела: пластинки «Мирных огоньков» + свой плейлист.
   Видео не грузится, пока человек не нажмёт «Слушать» (youtube.com/embed). Обложки рисуются на холсте. */
(function(){
'use strict';
const EN=!!(window.GRI&&GRI.lang==='en');
const T=EN?{
  h:'Music for Gosrasstrel',
  p:'Listen right here: Peaceful Lights concerts and our playlist of protest songs. Pick a record, videos play from YouTube.',
  live:'New concert · Dec 31, 2 pm Moscow time',
  pick:'Pick a record',full:'Whole concert',dir:'Director’s cut',chan:'Channel on YouTube',site:'Concert website',
  play:'Listen',tracks:'Performances',soon:'Songs coming soon',soonTx:'We are putting together our own playlist for the ceremony. The first songs will appear here soon.',
  pl:'Our playlist',soonS:'Soon',songs:'Songs',ownTx:'Songs about Gosrasstrel and protest classics.',cnt:n=>n+(n===1?' song':' songs'),cap:'A concert made by viewers',rec:'Record',now:'Now playing',yt:'Open on YouTube',
  loadTx:'The video loads from YouTube only after you press the button.',
  ytOnly:'The rights holder lets this recording play only on YouTube itself.',ytGo:'Listen on YouTube',ytTag:'on YouTube',
  next:'Soon · Dec 31',nextS:'The new concert airs on December 31 at 2 pm Moscow time',nextH:'The new New Year concert',nextTx:'Peaceful Lights will show the new concert on December 31, starting at 2 pm Moscow time. The recording will appear here. Meanwhile, listen to the earlier concerts.',
  year:y=>'Peaceful Lights '+y
}:{
  h:'Музыка Госрасстрела',
  p:'Слушайте прямо здесь: концерты «Мирных огоньков» и наш плейлист протестных песен. Выберите пластинку, видео идут с YouTube.',
  live:'Новый концерт · 31.12 в 14:00 МСК',
  pick:'Выберите пластинку',full:'Весь концерт',dir:'Режиссёрская версия',chan:'Канал на YouTube',site:'Сайт концерта',
  play:'Слушать',tracks:'Выступления',soon:'Песни скоро будут',soonTx:'Собираем свой плейлист для церемонии. Первые песни появятся здесь совсем скоро.',
  pl:'Наш плейлист',soonS:'Скоро',songs:'Песни',ownTx:'Песни про Госрасстрел и протестная классика.',cnt:n=>{const a=n%10,b=n%100;return n+(a===1&&b!==11?' песня':a>=2&&a<=4&&(b<12||b>14)?' песни':' песен');},cap:'Концерт, созданный зрителями',rec:'Пластинка',now:'Сейчас играет',yt:'Открыть на YouTube',
  loadTx:'Видео загрузится с YouTube только после нажатия.',
  ytOnly:'Эту запись правообладатель разрешает слушать только на самом YouTube.',ytGo:'Слушать на YouTube',ytTag:'на YouTube',
  next:'Скоро · 31.12',nextS:'Новый концерт покажут 31 декабря в 14:00 по Москве',nextH:'Новый новогодний концерт',nextTx:'«Мирные огоньки» покажут новый концерт 31 декабря, начало в 14:00 по Москве. Запись появится здесь, а пока можно послушать прошлые концерты.',
  year:y=>'Мирные огоньки '+y
};
/* После 14:00 МСК подписи концерта берутся по настоящему расписанию трансляций канала (efir.js). */
(function(){const E=window.GREfir;if(!E||!E.nextAt||E.now()<E.EFIR_FROM)return;const ph=E.phase();if(!ph)return;
 if(ph==='live'){T.live=EN?'Peaceful Lights 2027 · live now':'«Мирные огоньки 2027» · идёт трансляция';T.next=EN?'Live now':'Идёт сейчас';T.nextS=EN?'Watch it in the live block at the top of the page':'Смотрите в блоке эфира вверху страницы';T.nextTx=EN?'The concert is live now: watch it in the live block at the top of the page or on the Wall with the chat. The recording will appear here later.':'Концерт уже идёт: смотрите его в блоке эфира вверху страницы или на Стене с чатом. Запись появится здесь позже.';}
 else{T.live=EN?'New concert · first stream Dec 31, 7 pm Moscow time':'Новый концерт · первая трансляция 31.12 в 19:00 МСК';T.nextS=EN?'The first stream starts on December 31 at 7 pm Moscow time':'Первая трансляция 31 декабря в 19:00 по Москве';T.nextTx=EN?'Peaceful Lights stream the new concert on December 31, hour by hour across time zones, starting at 7 pm Moscow time. Meanwhile, listen to the earlier concerts.':'«Мирные огоньки» покажут новый концерт 31 декабря, каждый час в следующем часовом поясе, первая трансляция в 19:00 по Москве. А пока можно послушать прошлые концерты.';}
})();
const CH='https://www.youtube.com/@mirnie_ogonki',SITE='https://ogonki.tv';
const A=[
 {id:'mo27',y:2027,soon:true,c:['#3b1a52','#120a26'],tr:[]},
 {id:'mo24',y:2024,v:'qors3A23s5o',dir:'-5vgqJvGt0k',c:['#2a2550','#121a3a'],tr:[
  [25,'Соня Шац'],[215,'Александр Филиппенко'],[338,'Сансара'],[543,'Ice Hokku'],[838,'Татьяна Лазарева'],[1169,'MakCOK'],[1422,'OQJAV'],[1626,'Максим Леонидов'],[1865,'FromScratch'],[2168,'WHAT production'],[2437,'BANVIVAN'],[2717,'Евгений Хавтан'],[3147,'АлоэВера'],[3625,'Илья Аксельрод'],[4056,'Василий Зоркий'],[4335,'Варвара Шмыкова'],[4463,'Арсен Бегляров и Теона Дольникова'],[4631,'Борис Гребенщиков']]},
 {id:'mo25',y:2025,v:'QQ7BFj6IlU8',dir:'GT9Agw2XT3Q',c:['#33204f','#141634'],tr:[
  [24,'Би-2'],[394,'Муся Тотибадзе'],[601,'NaviBand'],[937,'Света Бень и Галя Чикис'],[1229,'Дмитрий Назаров и Ольга Васильева'],[1635,'Джавид Гагулов'],[1880,'Каста'],[2143,'Монеточка'],[2460,'Людмила Петрушевская'],[2984,'АлоэВера'],[3218,'Артур Смольянинов и cheLovek'],[3792,'Аигел'],[4014,'Alex Norden'],[4249,'Noize MC'],[4594,'Вася Обломов, Анна Друбич и Евгений Тонха']]},
 {id:'mo26',y:2026,v:'UToKYFqm0os',c:['#1d2a55','#0f1530'],tr:[
  [172,'Zdob și Zdub'],[375,'АлоэВера'],[715,'Би-2'],[1126,'Лусинэ Геворкян'],[1423,'Борис Гребенщиков'],[1789,'AP$ENT'],[1920,'Соня Шац'],[2175,'Voron & Nash'],[2478,'Noize MC и Стоптайм'],[3018,'Монеточка'],[3258,'Дмитрий Спирин'],[3533,'NaviBand'],[3924,'Мария Машкова'],[4166,'Siavash Rokni, Patrick Watson и Miriam Sekhon'],[4433,'Вася Обломов'],[4618,'Андрей Макаревич'],[4920,'Космос на потолке'],[5164,'Вадик Королёв и Женя Попова']]},
 {id:'gr',own:true,c:['#4a0f18','#1d070b'],tr:[
  ['w13CF7p7J_k','соня хочет танцевать','1 января'],
  ['KZagK23gGBM','Noize MC','Светлая полоса'],
  ['rcTXOCubtuI','Дмитрий Tankus','1 января госрасстрел'],
  ['J73JwziURP0','Dreamer Bull','Песня-мем про Госрасстрел'],
  ['o1hF_hs97f4','Гражданская оборона','Всё идёт по плану',1],
  ['vbQCDD_nEMM','Кино','Хочу перемен',1],
  ['5DRqD6TznoU','ДДТ','Родина'],
  ['v3RQ6x9qD8w','Аквариум','Поезд в огне'],
  ['K_tUpttdxTM','Порнофильмы','Это пройдёт'],
  ['NgUo5YwF5nM','Noize MC','Выход в город'],
  ['_otogxga6ww','Монеточка','Это было в России']
 ]}
];
const EN_NAMES={'Соня Шац':'Sonya Shats','Александр Филиппенко':'Alexander Filippenko','Сансара':'Sansara','Татьяна Лазарева':'Tatyana Lazareva','Максим Леонидов':'Maxim Leonidov','Евгений Хавтан':'Evgeny Khavtan','АлоэВера':'AloeVera','Илья Аксельрод':'Ilya Axelrod','Василий Зоркий':'Vasily Zorky','Варвара Шмыкова':'Varvara Shmykova','Арсен Бегляров и Теона Дольникова':'Arsen Beglyarov and Teona Dolnikova','Борис Гребенщиков':'Boris Grebenshchikov','Би-2':'Bi-2','Муся Тотибадзе':'Musya Totibadze','Света Бень и Галя Чикис':'Sveta Ben and Galya Chikis','Дмитрий Назаров и Ольга Васильева':'Dmitry Nazarov and Olga Vasilyeva','Джавид Гагулов':'Javid Gagulov','Каста':'Kasta','Монеточка':'Monetochka','Людмила Петрушевская':'Lyudmila Petrushevskaya','Артур Смольянинов и cheLovek':'Artur Smolyaninov and cheLovek','Аигел':'Aigel','Вася Обломов, Анна Друбич и Евгений Тонха':'Vasya Oblomov, Anna Drubich and Evgeny Tonkha','Лусинэ Геворкян':'Lusine Gevorkyan','Noize MC и Стоптайм':'Noize MC and Stoptime','Дмитрий Спирин':'Dmitry Spirin','Мария Машкова':'Maria Mashkova','Siavash Rokni, Patrick Watson и Miriam Sekhon':'Siavash Rokni, Patrick Watson and Miriam Sekhon','Вася Обломов':'Vasya Oblomov','Андрей Макаревич':'Andrei Makarevich','Космос на потолке':'Kosmos na Potolke','Вадик Королёв и Женя Попова':'Vadik Korolev and Zhenya Popova','Дмитрий Tankus':'Dmitry Tankus','Гражданская оборона':'Grazhdanskaya Oborona','Кино':'Kino','ДДТ':'DDT','Аквариум':'Aquarium','Порнофильмы':'Pornofilmy','Монеточка':'Monetochka','соня хочет танцевать':'sonya hochet tantsevat'};
const nm=s=>EN&&EN_NAMES[s]?EN_NAMES[s]:s;
const goal=g=>{try{if(window.ym)ym(115237480,'reachGoal',g)}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const tm=t=>{const h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s).padStart(2,'0');};

/* обложка: звёзды, свечение и надпись из лампочек */
function rnd(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296;};}
function dotText(g,lines,cx,top,size,col,glow){
  const W=640,o=document.createElement('canvas');o.width=W;o.height=W;const x=o.getContext('2d');
  const F=fs=>'900 '+fs+'px GRInter,"Arial Black",Arial,sans-serif';
  x.fillStyle=col;x.textAlign='center';x.textBaseline='top';try{x.letterSpacing=Math.round(size*.06)+'px';}catch(e){}
  let y=top;lines.forEach(l=>{let fs=size;x.font=F(fs);while(x.measureText(l).width>W*0.84&&fs>18){fs-=2;x.font=F(fs);}x.fillText(l,cx,y);y+=fs*1.08;});
  const m=document.createElement('canvas');m.width=W;m.height=W;const mx=m.getContext('2d');
  const st=Math.max(4,Math.round(size/17)),r=st*0.42;mx.fillStyle='#fff';
  for(let yy=st/2;yy<W;yy+=st)for(let xx=st/2;xx<W;xx+=st){mx.beginPath();mx.arc(xx,yy,r,0,7);mx.fill();}
  const d=document.createElement('canvas');d.width=W;d.height=W;const dx=d.getContext('2d');
  dx.drawImage(o,0,0);dx.globalCompositeOperation='destination-in';dx.drawImage(m,0,0);
  g.save();g.globalAlpha=.22;g.drawImage(o,0,0);g.globalAlpha=1;g.shadowColor=glow;g.shadowBlur=st*2.2;g.drawImage(d,0,0);g.shadowBlur=st*.8;g.drawImage(d,0,0);g.restore();
}
function cover(a){
  const c=document.createElement('canvas');c.width=640;c.height=640;const g=c.getContext('2d');
  const bg=g.createLinearGradient(0,0,640,640);bg.addColorStop(0,a.c[0]);bg.addColorStop(1,a.c[1]);g.fillStyle=bg;g.fillRect(0,0,640,640);
  const gl=g.createRadialGradient(150,70,10,150,70,360);gl.addColorStop(0,a.own?'rgba(255,214,140,.55)':'rgba(255,255,255,.5)');gl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gl;g.fillRect(0,0,640,640);
  const R=rnd(a.own?777:a.y);g.fillStyle='#fff';
  for(let i=0;i<120;i++){const x=R()*640,y=R()*640,s=R()<.85?1.4+R()*1.6:3+R()*2;g.globalAlpha=.35+R()*.65;g.beginPath();g.arc(x,y,s,0,7);g.fill();}
  g.globalAlpha=1;
  if(a.own){dotText(g,EN?['GOSRASSTREL','PLAYLIST']:['ПЛЕЙЛИСТ','ГОСРАССТРЕЛА'],320,190,EN?96:92,'#ffe2a8','#ffb43c');}
  else{dotText(g,['МИРНЫЕ','ОГОНЬКИ'],320,165,132,'#fff6e2','#ffd27a');dotText(g,[String(a.y)],320,452,92,'#ffcf6e','#ff9f2e');}
  if(a.soon){g.save();g.fillStyle='#ffcf6e';g.beginPath();if(g.roundRect)g.roundRect(196,48,248,52,26);else g.rect(196,48,248,52);g.fill();g.fillStyle='#2a1500';g.font='900 26px GRInter,Arial,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(EN?'SOON · DEC 31':'СКОРО · 31.12',320,75);g.restore();}
  g.fillStyle='rgba(255,255,255,.75)';g.font='600 17px GRInter,Arial,sans-serif';g.textAlign='center';
  g.fillText((a.own?(EN?'Satirical project · not a state service':'Сатирический проект · не госуслуга'):T.cap).toUpperCase(),320,610);
  return c.toDataURL('image/jpeg',.86);
}

function build(){
  const anchor=document.getElementById('podgotovka');if(!anchor||document.getElementById('muzyka'))return;
  const s=document.createElement('section');s.className='wrap mus';s.id='muzyka';s.setAttribute('aria-labelledby','h-mus');
  s.innerHTML='<div class="mus-stage"><div class="mus-head"><span class="mus-eye">'+esc(T.live)+'</span><h2 id="h-mus">'+esc(T.h)+'</h2><p>'+esc(T.p)+'</p></div>'+
   '<div class="mus-grid" role="list">'+A.map((a,i)=>'<button type="button" class="mus-al'+(a.soon?' next':'')+'" role="listitem" data-i="'+i+'" aria-pressed="false"><span class="mus-sleeve"><img alt="" width="320" height="320" data-cv="'+i+'"><span class="mus-disc" aria-hidden="true"></span></span><span class="mus-meta"><small>'+esc(a.soon?T.next:a.own?(a.tr.length?T.cnt(a.tr.length):T.soonS):T.rec)+'</small><b>'+esc(a.own?T.pl:T.year(a.y))+'</b>'+(a.soon?'<i class="mus-nx">'+esc(T.nextS)+'</i>':'')+'</span></button>').join('')+'</div>'+
   '<div class="mus-panel" id="musPanel" hidden></div>'+
   '<div class="mus-links"><a href="'+CH+'" target="_blank" rel="noopener">'+esc(T.chan)+' ↗</a><a href="'+SITE+'" target="_blank" rel="noopener">'+esc(T.site)+' ↗</a></div></div>';
  anchor.after(s);
  const imgs=s.querySelectorAll('img[data-cv]');
  const paint=()=>imgs.forEach(im=>{if(!im.src)im.src=cover(A[+im.dataset.cv]);});
  if('IntersectionObserver' in window){const io=new IntersectionObserver(e=>{if(e.some(x=>x.isIntersecting)){io.disconnect();(document.fonts&&document.fonts.ready||Promise.resolve()).then(paint);}},{rootMargin:'400px'});io.observe(s);}else paint();
  const P=s.querySelector('#musPanel');let cur=-1;
  function player(a,t,label){
    const box=P.querySelector('.mus-player');if(!box)return;
    box.classList.toggle('ext',t==='yt');
    if(t==='yt'){const u='https://www.youtube.com/watch?v='+a;box.innerHTML='<div class="mus-ext"><b>'+esc(label)+'</b><small>'+esc(T.ytOnly)+'</small><a class="btn primary" href="'+u+'" target="_blank" rel="noopener">'+esc(T.ytGo)+' ↗</a></div>';const n=P.querySelector('.mus-now');if(n)n.innerHTML='';return;}
    box.innerHTML='<iframe src="https://www.youtube.com/embed/'+a+'?autoplay=1&rel=0&playsinline=1&origin='+encodeURIComponent(location.origin)+(t?'&start='+t:'')+'" title="'+esc(label)+'" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
    const n=P.querySelector('.mus-now');if(n)n.innerHTML='<small>'+esc(T.now)+'</small> '+esc(label)+' <a href="https://www.youtube.com/watch?v='+a+(t?'&t='+t+'s':'')+'" target="_blank" rel="noopener">'+esc(T.yt)+' ↗</a>';
  }
  function open(i){
    const a=A[i];cur=i;s.querySelectorAll('.mus-al').forEach(b=>{const on=+b.dataset.i===i;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);});
    P.hidden=false;goal('music_'+a.id);
    if(a.own&&a.tr.length){
      const lab=r=>nm(r[1])+' · '+r[2];
      P.innerHTML='<div class="mus-pl"><div class="mus-top"><h3>'+esc(T.pl)+'</h3><p class="mus-own">'+esc(T.ownTx)+'</p></div>'+
       '<div class="mus-player"><button type="button" class="mus-ph" data-k="0"><span class="mus-play" aria-hidden="true"></span><b>'+esc(T.play)+'</b><small>'+esc(T.loadTx)+'</small></button></div><p class="mus-now"></p></div>'+
       '<div class="mus-tl"><h4>'+esc(T.songs)+' · '+a.tr.length+'</h4><ol>'+a.tr.map((r,k)=>'<li><button type="button" data-k="'+k+'"><span>'+(k+1)+'</span><b class="mus-lb">'+esc(lab(r))+(r[3]?'<em class="mus-yt">'+esc(T.ytTag)+' ↗</em>':'')+'</b></button></li>').join('')+'</ol></div>';
      P.querySelectorAll('[data-k]').forEach(b=>b.onclick=()=>{const k=+b.dataset.k,r=a.tr[k];player(r[0],r[3]?'yt':0,lab(r));goal(r[3]?'music_own_yt':'music_own');P.querySelectorAll('.mus-tl button').forEach(x=>x.classList.toggle('on',+x.dataset.k===k));if(innerWidth<760&&b.closest('.mus-tl'))P.querySelector('.mus-player').scrollIntoView({behavior:'smooth',block:'center'});});
      return;
    }
    if(a.soon&&!a.v){P.innerHTML='<div class="mus-soon"><b>'+esc(T.year(a.y))+' · '+esc(T.nextH)+'</b><p>'+esc(T.nextTx)+'</p></div>';return;}
    if(a.own){P.innerHTML='<div class="mus-soon"><b>'+esc(T.soon)+'</b><p>'+esc(T.soonTx)+'</p></div>';return;}
    P.innerHTML='<div class="mus-pl"><div class="mus-top"><h3>'+esc(T.year(a.y))+'</h3><div class="mus-btns"><button type="button" class="btn primary" data-v="'+a.v+'">'+esc(T.full)+'</button>'+(a.dir?'<button type="button" class="btn secondary" data-v="'+a.dir+'">'+esc(T.dir)+'</button>':'')+'</div></div>'+
     '<div class="mus-player"><button type="button" class="mus-ph" data-v="'+a.v+'"><span class="mus-play" aria-hidden="true"></span><b>'+esc(T.play)+'</b><small>'+esc(T.loadTx)+'</small></button></div><p class="mus-now"></p></div>'+
     '<div class="mus-tl"><h4>'+esc(T.tracks)+' · '+a.tr.length+'</h4><ol>'+a.tr.map(r=>'<li><button type="button" data-t="'+r[0]+'"><span>'+tm(r[0])+'</span>'+esc(nm(r[1]))+'</button></li>').join('')+'</ol></div>';
    P.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{const full=b.dataset.v===a.v;player(b.dataset.v,0,T.year(a.y)+' · '+(b.dataset.v===a.dir?T.dir:T.full));goal(full?'music_full':'music_dir');P.querySelectorAll('.mus-tl button').forEach(x=>x.classList.remove('on'));});
    P.querySelectorAll('.mus-tl button').forEach(b=>b.onclick=()=>{const t=+b.dataset.t,r=a.tr.find(x=>x[0]===t);player(a.v,t,nm(r[1])+' · '+a.y);goal('music_track');P.querySelectorAll('.mus-tl button').forEach(x=>x.classList.toggle('on',x===b));if(innerWidth<760)P.querySelector('.mus-player').scrollIntoView({behavior:'smooth',block:'center'});});
  }
  window.GRMusic={open(id){const i=A.findIndex(a=>a.id===id);if(i>=0&&i!==cur)open(i);s.scrollIntoView({behavior:'smooth',block:'start'});}};
  s.querySelectorAll('.mus-al').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i===cur){P.hidden=!P.hidden;b.classList.toggle('on',!P.hidden);b.setAttribute('aria-pressed',!P.hidden);if(P.hidden)P.innerHTML='',cur=-1;return;}open(i);if(innerWidth<760)setTimeout(()=>P.scrollIntoView({behavior:'smooth',block:'start'}),60);});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',build);else build();
})();
