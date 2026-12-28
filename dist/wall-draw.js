/* Рисовалка для «Стены»: кисть, ластик, текст, стикеры, фон, отмена. Рисует на чистом листе (586×293, как граффити в 2007-м) или поверх картинки.
   GRDraw.open({mode:'meme'|'sticker'|'graf', img, done(r) -> Promise<bool>}): true закрывает окно */
(function(){
'use strict';
var W=window.GRWall,$=function(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e;};
var I=function(d){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>';};
var COLS=['#111827','#ffffff','#e5303b','#ff8a1f','#ffd23f','#39b36b','#2aa7e0','#2457a6','#7a3fe0','#ff7bb0','#8a5a34','#8c98a9'];
var cache={};
var fontCss=null; // внутри картинки шрифт страницы не виден, поэтому кладём его прямо в стикер
function face(){return fontCss||(fontCss=fetch('fonts/inter-display-900.woff2').then(function(r){if(!r.ok)throw 0;return r.blob();}).then(function(b){return new Promise(function(ok,no){var f=new FileReader();f.onload=function(){ok('<style>@font-face{font-family:GRDisplay;font-weight:900;src:url('+String(f.result).replace(/^data:[^;,]*/,'data:font/woff2')+')}</style>');};f.onerror=no;f.readAsDataURL(b);});}).catch(function(){fontCss=null;return '';}));}
function stkImg(id){return cache[id]||(cache[id]=face().then(function(css){return new Promise(function(ok,no){var s=W.sticker(id).replace('<svg ','<svg width="388" height="360" ').replace('>','>'+css);var im=new Image();im.onload=function(){ok(im);};im.onerror=no;im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);});}));}

/* JPEG не тяжелее max байт: сначала снижаем качество, потом размер */
function toJpeg(cv,max){
  return new Promise(function(ok){
    var q=.88,c=cv;(function go(){c.toBlob(function(b){
      if(!b){ok(null);return;}
      if(b.size<=max||c.width<420){var r=new FileReader();r.onload=function(){ok({url:r.result,w:c.width,h:c.height});};r.readAsDataURL(b);return;}
      if(q>.6)q-=.08;else{var n=document.createElement('canvas');n.width=Math.round(c.width*.85);n.height=Math.round(c.height*.85);n.getContext('2d').drawImage(c,0,0,n.width,n.height);c=n;q=.8;}
      go();},'image/jpeg',q);})();});
}

/* стикер: обрезаем пустоту, добавляем белый контур, PNG с прозрачностью */
function toSticker(c){
  var g=c.getContext('2d'),d=g.getImageData(0,0,c.width,c.height).data,x0=1e9,y0=1e9,x1=-1,y1=-1;
  for(var y=0;y<c.height;y+=2)for(var x=0;x<c.width;x+=2)if(d[(y*c.width+x)*4+3]>20){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
  if(x1<0||x1-x0<24||y1-y0<24)return Promise.resolve(null);
  var w=x1-x0+2,h=y1-y0+2,k=Math.min(1,480/Math.max(w,h)),p=16;
  return new Promise(function(ok){(function go(){
    var W2=Math.max(60,Math.round(w*k)+p*2),H2=Math.max(60,Math.round(h*k)+p*2),s=document.createElement('canvas'),r=document.createElement('canvas');s.width=r.width=W2;s.height=r.height=H2;
    var sg=s.getContext('2d'),rg=r.getContext('2d'),dw=w*k,dh=h*k,dx=(W2-dw)/2,dy=(H2-dh)/2;
    sg.drawImage(c,x0,y0,w,h,dx,dy,dw,dh);sg.globalCompositeOperation='source-in';sg.fillStyle='#fff';sg.fillRect(0,0,W2,H2);
    for(var i=0;i<28;i++){var a=i/28*Math.PI*2;rg.drawImage(s,Math.cos(a)*9,Math.sin(a)*9);}
    rg.drawImage(c,x0,y0,w,h,dx,dy,dw,dh);
    r.toBlob(function(b){if(!b){ok(null);return;}if(b.size>450000&&k>.35){k*=.8;go();return;}var f=new FileReader();f.onload=function(){ok({url:f.result,w:W2,h:H2});};f.readAsDataURL(b);},'image/png');
  })();});
}

function open(o){
  var base=o.img||null,SM=o.mode==='sticker',fmt=base||SM?null:(innerWidth<760?'sq':'wide'),cw,ch,bx=0,by=0,bw=0,bh=0;
  var st={bg:'#ffffff',ops:[],objs:[],cut:null},hist=[],redoS=[],tool=SM&&base?'cut':'pen',col=base?'#e5303b':'#111827',size=base?10:8,alpha=1,sel=-1,live=null,ptr=null,closed=false,dirty=false,gd={x:0,y:0},gdT=0;
  var prev=document.activeElement;
  var ov=$('div','dr');ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Рисовалка');
  var box=$('div','dr-in');ov.appendChild(box);
  var top=$('div','dr-top');box.appendChild(top);
  function B(cls,html,label,fn){var b=$('button',cls,html);b.type='button';if(label){b.setAttribute('aria-label',label);b.title=label;}b.onclick=fn;return b;}
  var bX=B('ic',I('<path d="M6 6l12 12M18 6 6 18"/>'),'Закрыть',function(){if(!dirty||confirm('Стереть рисунок и выйти?'))close();});
  var bU=B('ic',I('<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>'),'Отменить',function(){if(!hist.length)return;redoS.push(JSON.stringify(st));st=JSON.parse(hist.pop());sel=-1;all();});
  var bR=B('ic',I('<path d="m15 14 5-5-5-5M20 9H10a6 6 0 0 0 0 12h3"/>'),'Вернуть',function(){if(!redoS.length)return;hist.push(JSON.stringify(st));st=JSON.parse(redoS.pop());sel=-1;all();});
  var bC=B('ic',I('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),'Стереть всё',function(){if(!st.ops.length&&!st.objs.length&&!st.cut)return;snap();st.ops=[];st.objs=[];st.cut=null;sel=-1;all();});
  var bOk=B('ok','На проверку','',finish);
  var ttl=$('b','t',SM?'Свой стикер':base?'Свой мем':'Рисовалка');[bX,ttl,bU,bR,bC,bOk].forEach(function(x){top.appendChild(x);});ttl.style.marginRight='auto';bX.style.marginRight='4px';
  var stage=$('div','dr-stage');box.appendChild(stage);var cv=$('canvas');cv.setAttribute('role','img');cv.setAttribute('aria-label','Лист для рисования');stage.appendChild(cv);var g=cv.getContext('2d');
  var layer=document.createElement('canvas'),lg;
  var pan=$('div','dr-panel');box.appendChild(pan);
  var tools=$('div','dr-tools'),opt=$('div'),cols=$('div','dr-cols'),sl=$('div','dr-sl');pan.appendChild(GRRow(tools));pan.appendChild(GRRow(opt));pan.appendChild(GRRow(cols));pan.appendChild(sl);
  var TB={};
  [['cut','Вырезать','<path d="M6 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM20 4 8.2 15.8M14.5 14.5 20 20M8.2 8.2 12 12"/>'],['pen','Кисть','<path d="M20 4c-6 2-9 6-10.5 9.5l2.5 2.5C15.5 14.5 18.5 11 20 4zM8 14c-3 0-2 4-5 5 3 1.5 8 1 7.5-3"/>'],['era','Ластик','<path d="m4 15 9-9 6 6-7 7H8zM9 10l6 6M4 21h16"/>'],['txt','Текст','<path d="M5 6V4h14v2M12 4v16M9 20h6"/>'],['stk','Стикер','<path d="M20 12V8a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h4zM12 20c0-5 3-8 8-8"/>'],['bg','Фон','<path d="m5 12 7-8 7 8-7 7zM5 12h14M20 16c2 3 1 4 0 4s-2-1 0-4z"/>']].forEach(function(r){
    if(r[0]==='bg'&&(base||SM))return;if(r[0]==='cut'&&!(SM&&base))return;TB[r[0]]=B('',I(r[2])+r[1],'',function(){tool=r[0];if(tool!=='txt'&&tool!=='stk')sel=-1;ui();draw();if(tool==='txt'&&sel<0){var f=opt.querySelector('input');if(f)f.focus();}});tools.appendChild(TB[r[0]]);});
  var bF=null;if(!base&&!SM){bF=B('fmt','','Формат листа',function(){if((st.ops.length||st.objs.length)&&!confirm('Сменить формат? Рисунок сотрётся.'))return;fmt=fmt==='wide'?'sq':'wide';st.ops=[];st.objs=[];hist=[];redoS=[];sel=-1;setup();});tools.appendChild(bF);}
  function snap(){hist.push(JSON.stringify(st));if(hist.length>60)hist.shift();redoS=[];dirty=true;}

  COLS.forEach(function(c){var b=B('','','Цвет '+c,function(){setCol(c);});b.style.background=c;b.dataset.c=c;cols.appendChild(b);});
  var lab=$('label','','<input type="color" value="#ff00aa" aria-label="Свой цвет">');lab.title='Свой цвет';cols.appendChild(lab);lab.firstChild.oninput=function(e){setCol(e.target.value,true);};
  function setCol(c,cont){if(tool==='bg'){if(!cont)snap();st.bg=c;all();return;}col=c;if(tool==='era')tool='pen';if(sel>=0&&st.objs[sel].t==='x'){if(!cont)snap();st.objs[sel].c=c;}ui();draw();}
  sl.innerHTML='<label><span>Толщина</span><input type="range" min="2" max="80" step="1"></label><label><span>Интенсивность</span><input type="range" min="10" max="100" step="5" value="100"></label><div class="dr-dot"><i></i></div>';
  var sS=sl.querySelectorAll('input')[0],sA=sl.querySelectorAll('input')[1],dot=sl.querySelector('i'),sN=sl.querySelector('span');sS.value=size;
  sS.oninput=function(){if(sel>=0){var o=st.objs[sel];o.s=+sS.value/20;if(o.t==='x')keep(o,o.y);draw();}else size=+sS.value;ui(true);};
  sS.onpointerdown=function(){if(sel>=0)snap();};
  sA.oninput=function(){alpha=+sA.value/100;ui(true);};
  function ui(soft){
    for(var k in TB)TB[k].classList.toggle('on',k===tool);
    var ob=sel>=0;sN.textContent=ob?'Размер':'Толщина';if(!soft)sS.value=ob?Math.round(st.objs[sel].s*20):size;
    sA.closest('label').style.visibility=ob||tool==='era'?'hidden':'';
    var d=Math.max(3,Math.min(40,(ob?20:size)*.5));dot.style.cssText='width:'+d+'px;height:'+d+'px;background:'+(tool==='era'?'#fff':col)+';opacity:'+(tool==='era'||ob?1:alpha)+';box-shadow:0 0 0 1px #12284a33';
    var cur=tool==='bg'?st.bg:col;cols.querySelectorAll('button').forEach(function(b){b.classList.toggle('on',b.dataset.c===cur&&tool!=='era');});
    bU.disabled=!hist.length;bR.disabled=!redoS.length;bC.disabled=!st.ops.length&&!st.objs.length&&!st.cut;
    if(bF)bF.innerHTML=I(fmt==='wide'?'<rect x="5" y="5" width="14" height="14" rx="2"/>':'<rect x="2.5" y="7" width="19" height="10" rx="2"/>')+(fmt==='wide'?'Квадрат':'Как в 2007');
    if(!soft){options();fit();}
  }
  /* подпись целиком на листе: длинная не уезжает за край, y0 — где её оставил человек */
  function keep(o,y0){var L=txtLay(g,o),m=L.fs*.12,a=L.h/2+m,b=L.w/2+m;o.y=2*a>ch?ch/2:Math.max(a,Math.min(ch-a,y0));if(2*b<=cw)o.x=Math.max(b,Math.min(cw-b,o.x));}
  function center(x,y){var o=st.objs[sel];if(!o)return;snap();if(x)o.x=cw/2;if(y)o.y=ch/2;gd={x:x,y:y};clearTimeout(gdT);gdT=setTimeout(function(){gd={x:0,y:0};if(!closed)draw();},900);ui(true);draw();}
  function centerRow(){var r=$('div','ctr');
    r.appendChild(B('','<span>Ровно в центр</span>','Поставить ровно в центр',function(){center(1,1);}));r.firstChild.insertAdjacentHTML('afterbegin',I('<path d="M12 3v5M12 16v5M3 12h5M16 12h5"/><circle cx="12" cy="12" r="1.6"/>'));
    r.appendChild(B('ic',I('<path d="M12 3v18M9 12H3m3-3-3 3 3 3M15 12h6m-3-3 3 3-3 3"/>'),'По центру слева направо',function(){center(1,0);}));
    r.appendChild(B('ic',I('<path d="M3 12h18M12 9V3M9 6l3-3 3 3M12 15v6m-3-3 3 3 3-3"/>'),'По центру сверху вниз',function(){center(0,1);}));return r;}
  function options(){
    opt.innerHTML='';opt.className='';opt.hidden=!(tool==='txt'||tool==='stk'||tool==='cut');
    if(tool==='cut'){opt.className='dr-hint';opt.textContent=st.cut?'Готово. Не так? Обведите ещё раз.':'Обведите пальцем то, что станет стикером';return;}
    if(tool==='txt'){
      opt.className='dr-ob';var s=sel>=0&&st.objs[sel].t==='x'?st.objs[sel]:null,y0=s?s.y:0,row=$('div','dr-txt');opt.appendChild(row);
      var f=$('input');f.type='text';f.maxLength=80;f.placeholder=st.objs.length?'Ещё подпись':'Например: когда?';f.value=s?s.v:'';f.setAttribute('aria-label','Подпись');row.appendChild(f);
      var add=function(){var v=f.value.trim();if(!v)return;if(s){s.v=v;sel=-1;}else{snap();var n=st.objs.filter(function(o){return o.t==='x';}).length;var q={t:'x',v:v,x:cw/2,y:ch/2,s:1,c:base?'#ffffff':col};st.objs.push(q);keep(q,base?(n%2?ch:0):n?(n%2?0:ch):ch/2);sel=st.objs.length-1;}ui();draw();};
      f.oninput=function(){if(s){s.v=f.value||' ';keep(s,y0);draw();}};f.onkeydown=function(e){if(e.key==='Enter'){e.preventDefault();add();f.blur();}};
      row.appendChild(B(s?'':'ok',s?'Готово':'Добавить','',add));
      if(s)opt.appendChild(centerRow());
      if(s)row.appendChild(B('ic',I('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),'Убрать подпись',function(){snap();st.objs.splice(sel,1);sel=-1;ui();draw();}));
    }else if(tool==='stk'){
      if(sel>=0&&st.objs[sel].t==='s'){opt.className='dr-ob';var row2=$('div','dr-txt');opt.appendChild(row2);opt.appendChild(centerRow());row2.appendChild(B('','Другой стикер','',function(){sel=-1;ui();draw();}));row2.appendChild(B('','Перевернуть','',function(){snap();st.objs[sel].f=!st.objs[sel].f;draw();}));row2.appendChild(B('ic',I('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),'Убрать стикер',function(){snap();st.objs.splice(sel,1);sel=-1;ui();draw();}));return;}
      opt.className='dr-stk';W.HOT.filter(function(x){return x.id[0]!=='g';}).concat(W.STICKERS.filter(function(x){return !x.hot;})).slice(0,90).forEach(function(x){opt.appendChild(B('',W.sticker(x.id),'Стикер: '+x.text.toLowerCase(),function(){snap();st.objs.push({t:'s',v:x.id,x:cw/2,y:ch/2,s:1,f:false});sel=st.objs.length-1;stkImg(x.id).then(draw);ui();draw();}));});
    }
  }
  function setup(){
    if(SM){cw=ch=720;if(base){var q=Math.min(cw/base.width,ch/base.height)*.96;bw=base.width*q;bh=base.height*q;bx=(cw-bw)/2;by=(ch-bh)/2;}cv.style.background='repeating-conic-gradient(#e6ebf2 0 25%,#fff 0 50%) 0 0/24px 24px';}
    else if(base){var k=Math.min(1,1080/Math.max(base.width,base.height));cw=Math.max(60,Math.round(base.width*k));ch=Math.max(60,Math.round(base.height*k));}
    else if(fmt==='wide'){cw=1172;ch=586;}else{cw=900;ch=900;}
    cv.width=layer.width=cw;cv.height=layer.height=ch;lg=layer.getContext('2d');fit();all();
  }
  function fit(){var r=stage.getBoundingClientRect(),p=innerWidth<760?16:28,k=Math.min((r.width-p)/cw,(r.height-p)/ch);if(base||k<1||innerWidth<760){}k=Math.min(k,base?1.5:1);cv.style.width=Math.floor(cw*k)+'px';cv.style.height=Math.floor(ch*k)+'px';}
  function stroke(c,p){
    c.save();c.lineCap=c.lineJoin='round';c.lineWidth=p.w;c.globalAlpha=p.e?1:p.o;c.strokeStyle=c.fillStyle=p.e?'#000':p.c;if(p.e)c.globalCompositeOperation='destination-out';
    var a=p.p;c.beginPath();
    if(a.length<4){c.arc(a[0],a[1],p.w/2,0,7);c.fill();}
    else{c.moveTo(a[0],a[1]);for(var i=2;i<a.length-2;i+=2)c.quadraticCurveTo(a[i],a[i+1],(a[i]+a[i+2])/2,(a[i+1]+a[i+3])/2);c.lineTo(a[a.length-2],a[a.length-1]);c.stroke();}
    c.restore();
  }
  function all(){lg.clearRect(0,0,cw,ch);st.ops.forEach(function(p){stroke(lg,p);});ui();draw();}
  function txtLay(c,o){ // перенос подписи по ширине листа
    var fs=Math.round(Math.min(cw,ch*1.6)*.085*o.s);c.font='900 '+fs+'px GRDisplay,"Arial Black",Impact,Arial,sans-serif';
    var ws=o.v.split(/\s+/),ls=[],l='';ws.forEach(function(w){var t=l?l+' '+w:w;if(l&&c.measureText(t).width>cw*.94){ls.push(l);l=w;}else l=t;});ls.push(l);
    var mw=Math.max.apply(null,ls.map(function(x){return c.measureText(x).width;}));return {fs:fs,ls:ls,w:mw,h:ls.length*fs*1.08};
  }
  function obj(c,o){
    if(o.t==='x'){var L=txtLay(c,o);c.save();c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=L.fs*.17;
      var n=parseInt(o.c.slice(1),16),lum=((n>>16)*.3+((n>>8)&255)*.59+(n&255)*.11);c.strokeStyle=lum>120?'#0b1220':'#ffffff';c.fillStyle=o.c;
      L.ls.forEach(function(t,i){var y=o.y-L.h/2+L.fs*1.08*(i+.5);c.strokeText(t,o.x,y);c.fillText(t,o.x,y);});c.restore();o._w=L.w;o._h=L.h;}
    else{var w=Math.min(cw,ch)*.42*o.s,h=w*.928;o._w=w;o._h=h;var p=stkImg(o.v);if(p&&p.im)put(p.im);else p.then(function(im){var f=!p.im;p.im=im;if(f&&!closed)draw();});}
    function put(im){c.save();c.translate(o.x,o.y);if(o.f)c.scale(-1,1);c.drawImage(im,-w/2,-h/2,w,h);c.restore();}
  }
  function paint(c,final){
    if(SM){if(!final)c.clearRect(0,0,cw,ch);
      if(base){c.save();if(st.cut){var a=st.cut;c.beginPath();c.moveTo(a[0],a[1]);for(var i=2;i<a.length;i+=2)c.lineTo(a[i],a[i+1]);c.closePath();
        if(!final){c.save();c.globalAlpha=.18;c.drawImage(base,bx,by,bw,bh);c.restore();}c.clip();}c.drawImage(base,bx,by,bw,bh);c.restore();}}
    else if(base)c.drawImage(base,0,0,cw,ch);else{c.fillStyle=st.bg;c.fillRect(0,0,cw,ch);}
    if(live&&live.e){var t=document.createElement('canvas');t.width=cw;t.height=ch;var tg=t.getContext('2d');tg.drawImage(layer,0,0);stroke(tg,live);c.drawImage(t,0,0);}
    else{c.drawImage(layer,0,0);if(live)stroke(c,live);}
    st.objs.forEach(function(o){obj(c,o);});
    if(!final&&cutting){c.save();c.lineWidth=5;c.setLineDash([14,10]);c.strokeStyle='#c9252c';c.beginPath();c.moveTo(cutting[0],cutting[1]);for(var j=2;j<cutting.length;j+=2)c.lineTo(cutting[j],cutting[j+1]);c.stroke();c.restore();}
    if(!final&&(gd.x||gd.y)){c.save();c.lineWidth=Math.max(3,cw/300);c.strokeStyle='#ff2f7d';c.beginPath();if(gd.x){c.moveTo(cw/2,0);c.lineTo(cw/2,ch);}if(gd.y){c.moveTo(0,ch/2);c.lineTo(cw,ch/2);}c.stroke();c.restore();}
    if(!final&&sel>=0){var o=st.objs[sel];c.save();c.strokeStyle='#2aa7e0';c.lineWidth=3;c.setLineDash([12,9]);c.strokeRect(o.x-o._w/2-10,o.y-o._h/2-8,o._w+20,o._h+16);c.restore();}
  }
  var raf=0;function draw(){if(raf)return;raf=requestAnimationFrame(function(){raf=0;if(!closed)paint(g);});}
  function pos(e){var r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width*cw,(e.clientY-r.top)/r.height*ch];}
  function hit(x,y){for(var i=st.objs.length-1;i>=0;i--){var o=st.objs[i];if(Math.abs(x-o.x)<o._w/2+16&&Math.abs(y-o.y)<o._h/2+16)return i;}return -1;}
  var drag=null,pts={},cutting=null;
  stage.addEventListener('pointerdown',function(e){
    if(e.button)return;e.preventDefault();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur();
    pts[e.pointerId]=[e.clientX,e.clientY];var ids=Object.keys(pts);
    if(ids.length===2&&sel>=0){var a=pts[ids[0]],b=pts[ids[1]];drag={pinch:Math.hypot(a[0]-b[0],a[1]-b[1])||1,s:st.objs[sel].s};return;}
    if(ptr!==null)return;ptr=e.pointerId;try{stage.setPointerCapture(ptr);}catch(_){}
    var p=pos(e),h=hit(p[0],p[1]);
    if((tool==='txt'||tool==='stk')){if(h>=0){if(h!==sel){sel=h;tool=st.objs[h].t==='x'?'txt':'stk';ui();}snap();drag={dx:p[0]-st.objs[h].x,dy:p[1]-st.objs[h].y};}else if(sel>=0){sel=-1;ui();}draw();return;}
    if(tool==='bg'){return;}
    if(tool==='cut'){cutting=[p[0],p[1]];draw();return;}
    var k=cw/parseFloat(cv.style.width||cw);live={p:[p[0],p[1]],c:col,w:size*Math.max(1,k*.8),o:alpha,e:tool==='era'?1:0};draw();
  });
  stage.addEventListener('pointermove',function(e){
    if(pts[e.pointerId])pts[e.pointerId]=[e.clientX,e.clientY];
    if(drag&&drag.pinch){var ids=Object.keys(pts);if(ids.length<2)return;var a=pts[ids[0]],b=pts[ids[1]];st.objs[sel].s=Math.max(.2,Math.min(4,drag.s*Math.hypot(a[0]-b[0],a[1]-b[1])/drag.pinch));sS.value=st.objs[sel].s*20;draw();return;}
    if(e.pointerId!==ptr)return;
    if(drag&&sel>=0){var q=pos(e);var ob=st.objs[sel],nx=Math.max(0,Math.min(cw,q[0]-drag.dx)),ny=Math.max(0,Math.min(ch,q[1]-drag.dy)),z=Math.max(cw,ch)*.018,gx=Math.abs(nx-cw/2)<z,gy=Math.abs(ny-ch/2)<z; // у середины прилипает и показывает линию
      ob.x=gx?cw/2:nx;ob.y=gy?ch/2:ny;clearTimeout(gdT);gd={x:gx,y:gy};draw();return;}
    if(cutting){var w=pos(e),m=cutting.length;if(Math.hypot(w[0]-cutting[m-2],w[1]-cutting[m-1])>4)cutting.push(w[0],w[1]);draw();return;}
    if(!live)return;(e.getCoalescedEvents?e.getCoalescedEvents():[e]).forEach(function(v){var p=pos(v),n=live.p.length;if(Math.hypot(p[0]-live.p[n-2],p[1]-live.p[n-1])>1.5)live.p.push(+p[0].toFixed(1),+p[1].toFixed(1));});draw();
  });
  function up(e){delete pts[e.pointerId];if(drag&&drag.pinch){drag=null;ptr=null;gd={x:0,y:0};return;}if(e.pointerId!==ptr)return;ptr=null;if(drag){drag=null;gd={x:0,y:0};var ox=st.objs[sel];if(ox&&ox.t==='x')keep(ox,ox.y);if(tool==='txt')options();draw();}if(cutting){var cc=cutting;cutting=null;if(cc.length>16){snap();st.cut=cc.map(function(v){return Math.round(v);});}ui();draw();return;}if(live){var l=live;live=null;snap();st.ops.push(l);stroke(lg,l);ui(true);draw();}}
  stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',up);
  function key(e){if(e.key==='Escape'){e.preventDefault();bX.click();}else if((e.ctrlKey||e.metaKey)&&/^[zя]$/i.test(e.key)&&e.target.tagName!=='INPUT'){e.preventDefault();(e.shiftKey?bR:bU).click();}
    else if(e.key==='Tab'){var f=[].filter.call(box.querySelectorAll('button:not([disabled]),input'),function(x){return x.offsetParent;});if(!f.length)return;if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus();}}}
  function close(){closed=true;removeEventListener('resize',fit);document.removeEventListener('keydown',key,true);ov.remove();document.documentElement.style.overflow='';if(prev&&prev.focus)prev.focus();}
  function finish(){
    if(!st.ops.length&&!st.objs.length&&(!base)&&st.bg==='#ffffff'){window.GRToast&&GRToast('Лист пустой. Нарисуйте хоть что-нибудь, даже кота.');return;}
    bOk.disabled=true;sel=-1;Promise.all(st.objs.filter(function(o){return o.t==='s';}).map(function(o){return stkImg(o.v).then(function(im){cache[o.v].im=im;});})).then(function(){
      var c=document.createElement('canvas');c.width=cw;c.height=ch;paint(c.getContext('2d'),true);return SM?toSticker(c):toJpeg(c,base?170000:170000);
    }).then(function(r){if(!r){bOk.disabled=false;window.GRToast&&GRToast('Не получилось сохранить. Попробуйте ещё раз.');return;}
      bOk.textContent='Отправляем…';return Promise.resolve(o.done(Object.assign(r,{k:SM?'stk':base?'pic':'graf',txt:st.objs.filter(function(z){return z.t==='x';}).map(function(z){return z.v;}).join(' ')}))).then(function(ok){bOk.disabled=false;bOk.textContent='На проверку';if(ok!==false)close();});});
  }
  document.body.appendChild(ov);document.documentElement.style.overflow='hidden';addEventListener('resize',fit);document.addEventListener('keydown',key,true);
  if(o.mode==='meme')tool='txt';ui();setup();if(document.fonts)document.fonts.load('900 40px GRDisplay','Когда?').then(draw,draw);
  requestAnimationFrame(function(){fit();draw();if(o.mode!=='meme')bOk.focus({preventScroll:true});});
}
window.GRDraw={open:open,toJpeg:toJpeg};
})();
