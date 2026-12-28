/* Конструктор «Стены»: стикер (персонаж, лицо, фраза, цвет) или карточка (фон, персонажи, фразы, эффект, движение).
   Наружу отдаёт рецепт, а не картинку: его проверяет functions/wall-card.js, рисует GRWall.recipe.
   GRMake.open({mode:'s'|'c', text, ch (персонаж), done(rc) -> Promise<bool>, other('pic'|'draw'|'gif')}) */
(function(){
'use strict';
var W=window.GRWall;
var FACES=[['ok','Обычное'],['laugh','Смеётся'],['love','Влюблён'],['cool','В очках'],['wink','Подмигивает'],['side','Косится'],['wow','В шоке'],['angry','Злится'],['cry','Плачет'],['flat','Пофиг'],['sleep','Спит']];
var BGN={brick:'Стена',sun:'Лучи',office:'МФЦ',tribune:'Трибуна',kitchen:'Кухня',road:'Дорога',gas:'Заправка',mount:'Горы',snowy:'Зима',water:'Море',night:'Ночь',disco:'Диско',pink:'Любовь',dump:'Подвал'};
var FXN={'':'Без',conf:'Конфетти',bang:'Бабах',heart:'Сердца',quest:'Вопросы',money:'Деньги',fire:'Огонь',rain:'Дождь',snow:'Снег',zzz:'Сон',paper:'Бумаги',load:'Грузится',stampx:'Запрещено',oks:'Принято'};
var ANN={'':'Стоит',bounce:'Прыгает',dance:'Танцует',shake:'Трясётся',nod:'Кивает',sway:'Качается',breathe:'Дышит',spin:'Крутится',zoom:'Наезжает',walk:'Идёт',flip:'Кувырок',stomp:'Топает',melt:'Тает',fly:'Летает',peek:'Выглядывает',inflate:'Надувается',blink:'Мигает',fade:'Исчезает'};
var TK=[['0','Мем'],['1','Плашка'],['2','Облачко'],['3','Штамп'],['4','Срочно']];
/* куда вещь садится относительно персонажа: сдвиг и размер */
var PLACE={ushanka:[0,-36,.78],crown:[0,-50,.6],santa:[0,-50,.62],party:[0,-56,.62],helmet:[0,-44,.72],specs:[0,-8,.62],stache:[0,10,.5],bow:[0,34,.5],tie:[0,44,.5],megaphone:[52,0,.6],talon:[52,22,.55],okno:[0,-66,.8],obed:[0,30,.8],vip:[0,40,.55],bubble:[56,-44,.6],quest:[52,-34,.5],excl:[52,-34,.5],bouquet:[48,24,.6]};
var IDEAS=['Когда?','К стене!','Расстрел по записи','А меня за что?','Мне только спросить','Тебя это ебать не должно','Стою, жду','Чё, первый раз?','Кто последний?','Вы за мной','Гусь одобряет','Окно закрыто','Можно. А зачем?','Я в списке?','Без очереди','Такие дела','Всё по плану','План?'];
var el=function(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
var ic=function(d){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';};
var pick=function(a){return a[Math.floor(Math.random()*a.length)];};
var DIE='<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01"/>',BIN='<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',MIR='<path d="M12 3v18M8 8l-5 8h5zM16 8l5 8h-5z"/>',UN='<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',UPL='<path d="M12 5v14M5 12h14"/>';

function open(o){
  var mode=o.mode==='c'?'c':'s',txt0=(o.text||'').slice(0,40);
  var S={k:'s',c:o.ch||'goose',e:o.ch?'ok':'angry',t:txt0||'Когда?',p:o.ch?3:0},C={k:'c',b:'brick',f:'',a:'bounce',c:[{c:'goose',e:'angry',x:120,y:74,s:.95,r:0,m:0}],t:[{t:txt0||'Когда?',x:120,y:154,s:1,p:0}]};
  var tab={s:'who',c:'bg'},sel=null,hist=[],closed=false,dirty=false,prev=document.activeElement;
  var ov=el('div','mk');ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Собрать своё');
  var box=el('div','mk-in');ov.appendChild(box);
  function B(c,h,l,f){var b=el('button',c,h);b.type='button';if(l){b.setAttribute('aria-label',l);b.title=l;}b.onclick=f;return b;}
  var top=el('div','mk-top');box.appendChild(top);
  top.appendChild(B('ic',ic('<path d="M6 6l12 12M18 6 6 18"/>'),'Закрыть',function(){if(!dirty||confirm('Выйти и бросить карточку?'))close();}));
  var seg=el('div','seg');seg.setAttribute('role','tablist');top.appendChild(seg);var SB={};
  [['s','Стикер'],['c','Карточка']].forEach(function(r){SB[r[0]]=B('',r[1],'',function(){if(mode===r[0])return;if(r[0]==='c'&&!dirty){C.c[0].c=S.c;C.c[0].e=S.e;C.t[0].t=S.t;}mode=r[0];sel=null;hist=[];ui();});SB[r[0]].setAttribute('role','tab');seg.appendChild(SB[r[0]]);});
  var ok=B('ok','На проверку','',finish);top.appendChild(ok);
  var st=el('div','mk-stage');box.appendChild(st);var pv=el('div','mk-pv');st.appendChild(pv);
  var fr=el('div','mk-fr','<i class="h" title="Тяните: размер и поворот"></i>');fr.hidden=true;pv.appendChild(fr);var gx=el('i','mk-gx'),gy=el('i','mk-gy');gx.hidden=gy.hidden=true;pv.appendChild(gx);pv.appendChild(gy);var art=el('div','mk-art');pv.insertBefore(art,fr);
  var und=B('ic und',ic(UN),'Отменить',function(){if(!hist.length)return;var h=JSON.parse(hist.pop());if(mode==='s')S=h;else C=h;sel=null;ui();});st.appendChild(und);
  st.appendChild(B('rnd',ic(DIE)+'<span>Наугад</span>','Собрать наугад',function(){snap();random();sel=null;ui();}));
  var pan=el('div','mk-pan');box.appendChild(pan);var R=function(){return mode==='s'?S:C;};
  function snap(){hist.push(JSON.stringify(R()));if(hist.length>50)hist.shift();dirty=true;}
  function random(){
    var a=pick(W.CHARS).id,f=pick(FACES)[0],t=pick(IDEAS);
    if(mode==='s'){S={k:'s',c:a,e:f,t:dirtyText()||t,p:Math.floor(Math.random()*W.PAL.length)};}
    else{var n=Math.random()<.45?2:1,cs=[];for(var i=0;i<n;i++)cs.push({c:i?pick(W.CHARS).id:a,e:i?pick(FACES)[0]:f,x:n===1?120:74+i*92,y:n===1?74:80,s:n===1?.95:.74,r:0,m:0});if(Math.random()<.5){var hat=pick(['ushanka','crown','santa','party','helmet']);cs.push({c:hat,e:'ok',x:cs[0].x,y:cs[0].y-34*cs[0].s-6,s:cs[0].s*.62,r:-6,m:0});}C={k:'c',b:pick(W.BG),f:pick(['','','conf','bang','heart','quest','money','fire','rain','snow']),a:pick(['bounce','dance','shake','nod','sway','spin','walk','zoom']),c:cs,t:[{t:dirtyText()||t,x:120,y:152,s:1,r:0,k:pick([0,0,0,1,2,3,4]),p:0}]};}
  }
  function dirtyText(){return txt0;}
  var raf=0;function draw(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;if(closed)return;art.innerHTML=W.recipe(R());frame();});}
  function obj(){if(!sel||mode!=='c')return null;return (sel[0]==='c'?C.c:C.t)[+sel.slice(1)]||null;}
  function frame(){var e=obj()&&art.querySelector('[data-i="'+sel+'"]');fr.hidden=!e;pv.classList.toggle('still',!!e);if(!e)return;var a=e.getBoundingClientRect(),b=pv.getBoundingClientRect(),p=5,l=Math.max(6,a.left-b.left-p),t=Math.max(6,a.top-b.top-p),r=Math.min(b.width-18,a.right-b.left+p),d=Math.min(b.height-14,a.bottom-b.top+p);fr.style.cssText='left:'+l+'px;top:'+t+'px;width:'+Math.max(20,r-l)+'px;height:'+Math.max(20,d-t)+'px';}
  /* фраза целиком на листе: длинная не уезжает за край, y0 — где её оставил человек */
  function keep(x,y0){if(Math.abs(x.r||0)>8)return;var h=W.phraseSize(x).h/2+2;x.y=2*h>180?90:Math.max(h,Math.min(180-h,y0));}
  var gT=0;function guide(x,y){gx.hidden=!x;gy.hidden=!y;}
  function center(a,b){var x=obj();if(!x)return;snap();und.disabled=false;if(a)x.x=120;if(b)x.y=90;draw();guide(a,b);clearTimeout(gT);gT=setTimeout(function(){guide(0,0);},900);}
  function ui(){
    for(var k in SB){SB[k].classList.toggle('on',k===mode);SB[k].setAttribute('aria-selected',String(k===mode));}
    pv.className='mk-pv '+mode;und.disabled=!hist.length;panel();draw();
  }
  /* ---------- нижняя панель ---------- */
  function full(){if(C.c.length<10)return false;window.GRToast&&GRToast('В кадре уже десять. Больше стена не держит.');return true;}
  function tabs(list){var t=el('div','mk-tabs');list.forEach(function(r){var b=B(tab[mode]===r[0]?'on':'',r[1],'',function(){tab[mode]=r[0];sel=null;ui();});t.appendChild(b);});return GRRow(t);}
  function strip(cls,items,cur,html,set,name){var s=el('div','mk-strip '+cls);items.forEach(function(id){var b=B(id===cur?'on':'',html(id),name(id),function(){snap();set(id);ui();});s.appendChild(b);});setTimeout(function(){var x=s.querySelector('.on');if(x)s.scrollLeft=x.offsetLeft-s.clientWidth/2+x.offsetWidth/2;},0);return GRRow(s);}
  var ids=W.CHARS.map(function(c){return c.id;}),PN={},nm=function(id){return PN[id]||(W.CH[id]||{}).name||'';},FN={};FACES.forEach(function(f){FN[f[0]]=f[1];});W.PROPS.forEach(function(p){PN[p[0]]=p[1];});var fk=FACES.map(function(f){return f[0];});
  function field(v,max,ph,on,first){var f=el('input');f.type='text';f.maxLength=max;f.value=v;f.placeholder=ph;f.setAttribute('aria-label','Фраза');f.autocomplete='off';var s=false;f.oninput=function(){if(!s){snap();und.disabled=false;s=true;}on(f.value);draw();};f.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();f.blur();}};return f;}
  function pal(list,cur,set){var s=el('div','mk-cols');list.forEach(function(c,i){var b=B(i===cur?'on':'','','Цвет '+(i+1),function(){snap();set(i);ui();});b.style.background=c;s.appendChild(b);});return s;}
  function range(l,min,max,step,v,on){var w=el('label','mk-r','<span>'+l+'</span>'),i=el('input');i.type='range';i.min=min;i.max=max;i.step=step;i.value=v;i.onpointerdown=function(){snap();};i.oninput=function(){on(+i.value);draw();};w.appendChild(i);return w;}
  function panel(){
    pan.innerHTML='';
    if(mode==='s'){
      var r=el('div','mk-row');r.appendChild(field(S.t,40,'Фраза на стикере',function(v){S.t=v;}));pan.appendChild(r);
      pan.appendChild(tabs([['who','Персонаж'],['face','Лицо'],['col','Цвет']]));
      if(tab.s==='who')pan.appendChild(strip('ch',ids,S.c,function(i){return W.body(i);},function(i){S.c=i;},nm));
      else if(tab.s==='face')pan.appendChild(strip('ch',fk,S.e,function(f){return W.body(S.c,f);},function(f){S.e=f;},function(f){return FN[f];}));
      else pan.appendChild(pal(W.PAL,S.p,function(i){S.p=i;}));
    }else{
      var x=obj();
      if(x){ // выбран персонаж или фраза
        var y0=x.y,h=el('div','mk-row'),isC=sel[0]==='c',i=+sel.slice(1),pr=isC&&PN[x.c];
        if(!isC)h.appendChild(field(x.t,70,'Фраза',function(v){x.t=v||' ';keep(x,y0);}));else h.appendChild(el('b','mk-nm',nm(x.c)));
        if(isC)h.appendChild(B('ic',ic(MIR),'Отразить',function(){snap();x.m=x.m?0:1;ui();}));
        h.appendChild(B('ic',ic(BIN),'Убрать',function(){snap();(isC?C.c:C.t).splice(i,1);sel=null;ui();}));h.appendChild(B('dn','Готово','',function(){sel=null;ui();}));pan.appendChild(h);
        var g=el('div','mk-rs');g.appendChild(range('Размер',isC?.25:.4,isC?2.2:2.4,.01,x.s,function(v){x.s=v;if(!isC)keep(x,y0);}));g.appendChild(range('Поворот',-180,180,1,x.r||0,function(v){x.r=v;}));pan.appendChild(g);
        var cr=el('div','ctr');cr.appendChild(B('',ic('<path d="M12 3v5M12 16v5M3 12h5M16 12h5"/><circle cx="12" cy="12" r="1.6"/>')+'<span>Ровно в центр</span>','Поставить ровно в центр',function(){center(1,1);}));
        cr.appendChild(B('ic',ic('<path d="M12 3v18M9 12H3m3-3-3 3 3 3M15 12h6m-3-3 3 3-3 3"/>'),'По центру слева направо',function(){center(1,0);}));cr.appendChild(B('ic',ic('<path d="M3 12h18M12 9V3M9 6l3-3 3 3M12 15v6m-3-3 3 3 3-3"/>'),'По центру сверху вниз',function(){center(0,1);}));pan.appendChild(cr);
        if(!isC)pan.appendChild(strip('wd',TK.map(function(t){return t[0];}),String(x.k||0),function(k){return TK[+k][1];},function(k){x.k=+k;},function(){return '';}));
        if(pr){}else if(isC)pan.appendChild(strip('ch',fk,x.e,function(f){return W.body(x.c,f);},function(f){x.e=f;},function(f){return FN[f];}));else pan.appendChild(pal(W.INK,x.p,function(v){x.p=v;}));
      }else{
        pan.appendChild(tabs([['bg','Фон'],['who','Кто'],['pr','Вещи'],['txt','Фраза'],['fx','Эффект'],['an','Движение']]));var t=tab.c;
        if(t==='bg')pan.appendChild(strip('bg',Object.keys(BGN),C.b,function(b){return W.recipe({k:'c',b:b,c:[],t:[]})+'<span>'+BGN[b]+'</span>';},function(b){C.b=b;},function(b){return 'Фон: '+BGN[b];}));
        if(t==='who')pan.appendChild(strip('ch',ids,null,function(i){return W.body(i);},function(i){if(full())return;var n=C.c.filter(function(z){return !PN[z.c];}).length;C.c.push({c:i,e:'ok',x:n?[60,180,120,40,200][n-1]||120:120,y:n?96:74,s:n?.62:.95,r:0,m:0});sel='c'+(C.c.length-1);},nm));
        if(t==='pr')pan.appendChild(strip('ch',W.PROPS.map(function(p){return p[0];}),null,function(i){return W.prop(i);},function(i){if(full())return;var a=C.c.filter(function(z){return !PN[z.c];}).pop(),w=PLACE[i]||[34,-6,.5],k=a?a.s:1;C.c.push({c:i,e:'ok',x:Math.max(0,Math.min(240,(a?a.x:120)+w[0]*k)),y:Math.max(0,Math.min(180,(a?a.y:80)+w[1]*k)),s:w[2]*k,r:0,m:0});sel='c'+(C.c.length-1);},nm));
        if(t==='txt'){var q=el('div','mk-row');C.t.forEach(function(o,i){q.appendChild(B('chip',(o.t||'').replace(/&/g,'&amp;').replace(/</g,'&lt;'),'',function(){sel='t'+i;ui();}));});if(C.t.length<3)q.appendChild(B('chip add',ic(UPL)+'Фраза','Добавить фразу',function(){snap();C.t.push({t:'Когда?',x:120,y:!C.c.length&&!C.t.length?90:C.t.some(function(z){return z.y>120;})?24:154,s:1,r:0,k:0,p:0});sel='t'+(C.t.length-1);ui();var f=pan.querySelector('input');if(f){f.focus();f.select();}}));pan.appendChild(GRRow(q));}
        if(t==='fx')pan.appendChild(strip('wd',Object.keys(FXN),C.f,function(f){return FXN[f];},function(f){C.f=f;},function(){return '';}));
        if(t==='an')pan.appendChild(strip('wd',Object.keys(ANN),C.a,function(f){return ANN[f];},function(f){C.a=f;},function(){return '';}));
      }
    }
    if(o.other&&!obj()){var a=el('div','mk-alt');[['draw','Нарисовать от руки']].forEach(function(r){a.appendChild(B('',r[1],'',function(){if(dirty&&!confirm('Бросить эту карточку?'))return;close();o.other(r[0]);}));});pan.appendChild(a);}
  }
  /* ---------- мышь и пальцы на карточке ---------- */
  var pts={},drag=null;
  function P(e){var b=pv.getBoundingClientRect();return [(e.clientX-b.left)/b.width*240,(e.clientY-b.top)/b.height*180];}
  st.addEventListener('pointerdown',function(e){
    if(mode!=='c'||e.button||e.target.closest('button'))return;e.preventDefault();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
    pts[e.pointerId]=[e.clientX,e.clientY];try{st.setPointerCapture(e.pointerId);}catch(_){}
    var k=Object.keys(pts),x=obj();
    if(k.length===2&&x){var a=pts[k[0]],b=pts[k[1]];drag={two:Math.hypot(a[0]-b[0],a[1]-b[1])||1,an:Math.atan2(b[1]-a[1],b[0]-a[0]),s:x.s,r:x.r||0};return;}
    if(e.target.classList.contains('h')&&x){var c=P(e);snap();drag={han:Math.hypot(c[0]-x.x,c[1]-x.y)||1,an:Math.atan2(c[1]-x.y,c[0]-x.x),s:x.s,r:x.r||0};return;}
    var h=null;document.elementsFromPoint(e.clientX,e.clientY).some(function(z){var g=z.closest&&z.closest('[data-i]');if(g&&art.contains(g)){h=g.dataset.i;return true;}return false;});
    if(!h&&x&&!fr.hidden){var f=fr.getBoundingClientRect();if(e.clientX>f.left&&e.clientX<f.right&&e.clientY>f.top&&e.clientY<f.bottom)h=sel;}
    if(h!==sel){sel=h;ui();}x=obj();if(!x)return;snap();und.disabled=false;var p=P(e);drag={dx:p[0]-x.x,dy:p[1]-x.y};
  });
  st.addEventListener('pointermove',function(e){
    if(!pts[e.pointerId])return;pts[e.pointerId]=[e.clientX,e.clientY];var x=obj();if(!drag||!x)return;var lim=function(v,a,b){return Math.max(a,Math.min(b,v));},isC=sel[0]==='c';
    if(drag.two){var k=Object.keys(pts);if(k.length<2)return;var a=pts[k[0]],b=pts[k[1]];x.s=lim(drag.s*Math.hypot(a[0]-b[0],a[1]-b[1])/drag.two,isC?.25:.4,isC?2.2:2.4);x.r=turn(drag.r+(Math.atan2(b[1]-a[1],b[0]-a[0])-drag.an)*57.2958);}
    else if(drag.han){var c=P(e);x.s=lim(drag.s*Math.hypot(c[0]-x.x,c[1]-x.y)/drag.han,isC?.25:.4,isC?2.2:2.4);x.r=turn(drag.r+(Math.atan2(c[1]-x.y,c[0]-x.x)-drag.an)*57.2958);}
    else{var q=P(e);x.x=lim(q[0]-drag.dx,0,240);x.y=lim(q[1]-drag.dy,0,180);var sx=Math.abs(x.x-120)<4,sy=Math.abs(x.y-90)<4;if(sx)x.x=120;if(sy)x.y=90;clearTimeout(gT);guide(sx,sy);}
    draw();
  });
  function turn(r){r=((r+180)%360+360)%360-180;return Math.abs(r)<4?0:Math.round(r);}
  function up(e){delete pts[e.pointerId];if(drag){drag=null;guide(0,0);panel();}}
  st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
  function key(e){
    if(e.key==='Escape'){e.preventDefault();e.stopPropagation();top.firstChild.click();return;}
    var x=obj();if(x&&e.target.tagName!=='INPUT'){var d={ArrowLeft:[-3,0],ArrowRight:[3,0],ArrowUp:[0,-3],ArrowDown:[0,3]}[e.key];if(d){e.preventDefault();x.x=Math.max(0,Math.min(240,x.x+d[0]));x.y=Math.max(0,Math.min(180,x.y+d[1]));draw();return;}if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();snap();(sel[0]==='c'?C.c:C.t).splice(+sel.slice(1),1);sel=null;ui();return;}}
    if((e.ctrlKey||e.metaKey)&&/^[zя]$/i.test(e.key)&&e.target.tagName!=='INPUT'){e.preventDefault();und.click();return;}
    if(e.key==='Tab'){var f=[].filter.call(box.querySelectorAll('button:not([disabled]),input'),function(z){return z.offsetParent;});if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus();}}
  }
  function close(){closed=true;document.removeEventListener('keydown',key,true);removeEventListener('resize',frame);ov.remove();if(prev&&prev.focus)prev.focus({preventScroll:true});}
  function finish(){
    var r=JSON.parse(JSON.stringify(R()));
    if(mode==='s'&&!r.t.trim()){window.GRToast&&GRToast('Без фразы это просто гусь. Впишите что-нибудь.');return;}
    if(mode==='c'){r.t=r.t.filter(function(x){return x.t.trim();});if(!r.c.length&&!r.t.length){window.GRToast&&GRToast('Карточка пустая. Поставьте хоть кого-нибудь.');return;}}
    ok.disabled=true;ok.textContent='Отправляем…';Promise.resolve(o.done(r)).then(function(y){ok.disabled=false;ok.textContent='На проверку';if(y!==false)close();});
  }
  document.body.appendChild(ov);document.addEventListener('keydown',key,true);addEventListener('resize',frame);ui();if(document.fonts)document.fonts.load('900 20px GRDisplay','Когда?').then(draw,draw);
  if(txt0){dirty=false;}SB[mode].focus({preventScroll:true});
}
window.GRMake={open:open};
})();
