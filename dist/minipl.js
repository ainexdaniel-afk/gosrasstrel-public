/* Мини-окно для плеера эфира: видео можно уменьшить, двигать по экрану пальцем или мышкой и вернуть на место.
   Плеер не перезагружается: меняется только оформление его рамки. Подключают efir.js (главная) и wall-efir.js (Стена):
   GRMini.attach(рамка, место_для_кнопки). Рамка: блок с iframe внутри. */
(function(){
'use strict';
const en=()=>document.documentElement.lang==='en',tx=(r,e)=>en()?e:r;
const KEY='gr-mini-pos';
let css=false;
function style(){if(css)return;css=true;const s=document.createElement('style');s.textContent=
 '.grm-go{appearance:none;border:0;cursor:pointer;display:inline-flex;align-items:center;gap:8px;margin-top:8px;padding:9px 14px;border-radius:12px;background:#ffffff1f;color:#fff;box-shadow:inset 0 0 0 2px #ffd59a88;font:800 13.5px/1 GRInter,Inter,Arial,sans-serif}'+
 '.grm-go:before{content:"";width:14px;height:10px;border-radius:2px;box-shadow:inset 0 0 0 2px currentColor;background:linear-gradient(currentColor 0 0) 100% 100%/7px 5px no-repeat}'+
 '.grm-row{display:flex;flex-wrap:wrap;align-items:stretch;gap:8px;margin-top:8px}.grm-row .grm-go{margin:0}'+
 '.grm-wall{display:inline-flex;flex-direction:column;justify-content:center;gap:3px;padding:7px 14px 7px 40px;border-radius:12px;background:#ffd59a;color:#4a0f1c;text-decoration:none;font:800 13.5px/1.1 GRInter,Inter,Arial,sans-serif;position:relative}'+
 '.grm-wall:before{content:"";position:absolute;left:13px;top:50%;width:18px;height:14px;margin-top:-8px;border-radius:5px;background:currentColor;clip-path:polygon(0 0,100% 0,100% 75%,45% 75%,20% 100%,22% 75%,0 75%)}'+
 '.grm-wall small{font:600 11.5px/1 GRInter,Inter,Arial,sans-serif;opacity:.75}.grm-wall:hover{background:#ffe3b8}'+
 '.grm-bar a.w{flex:none;height:26px;padding:0 9px;border-radius:8px;background:#ffffff1f;color:#fff;text-decoration:none;font:800 12px/26px GRInter,Inter,Arial,sans-serif}'+
 
 '.grm-go.c{margin:0;flex:none;height:34px;padding:0 11px;border-radius:99px;box-shadow:inset 0 0 0 1.5px #ffffff66;background:transparent;font-size:13px}'+
 '.grm-bar{display:none}'+
 '.grm-on{position:fixed!important;left:var(--grm-x,auto)!important;top:var(--grm-y,auto)!important;right:auto!important;bottom:auto!important;width:var(--grm-w,300px)!important;max-width:none!important;height:calc(var(--grm-w,300px) * 9 / 16 + 36px)!important;aspect-ratio:auto!important;margin:0!important;z-index:2147482000!important;border-radius:14px!important;overflow:hidden!important;background:#140a26!important;box-shadow:0 0 0 2px #ffd59a,0 14px 40px #000a!important;transform:none!important}'+
 '.grm-on iframe{top:36px!important;height:calc(100% - 36px)!important}'+
 '.grm-on .grm-bar{display:flex;position:absolute;left:0;right:0;top:0;height:36px;align-items:center;gap:4px;padding:0 4px 0 10px;background:#2a0d22;color:#ffe3b8;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}'+
 '.grm-grab{display:none}.grm-grab,.grm-on .grm-grab{display:none!important}'+
 '.grm-rz{display:none}.grm-on .grm-rz{display:block;position:absolute;right:0;bottom:0;width:22px;height:22px;z-index:2;cursor:nwse-resize;touch-action:none;background:linear-gradient(135deg,transparent 0 52%,#ffd59a 52% 60%,transparent 60% 70%,#ffd59a 70% 78%,transparent 78%)}'+
 '.grm-on.grm-drag{cursor:grabbing;transition:none!important}.grm-on.grm-drag iframe{pointer-events:none}'+
 '.grm-bar b{flex:1;min-width:52px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:800 12.5px/1 GRInter,Inter,Arial,sans-serif;letter-spacing:.02em}'+
 '.grm-bar b:before{content:"";display:inline-block;width:8px;height:12px;margin-right:8px;vertical-align:-1px;background:radial-gradient(circle,#ffe3b8 1.3px,transparent 1.6px) 0 0/4px 4px}'+
 '.grm-bar button{appearance:none;border:0;cursor:pointer;min-width:32px;height:28px;padding:0 8px;border-radius:8px;background:#ffffff1f;color:#fff;font:800 14px/1 GRInter,Inter,Arial,sans-serif}'+
 '.grm-bar button.r{background:#ffd59a;color:#4a0f1c;font-size:12.5px}'+
 '.grm-bar button.f{display:grid;place-items:center;padding:0}'+
 '.grm-on:fullscreen{left:0!important;top:0!important;width:100vw!important;height:100vh!important;border-radius:0!important;box-shadow:none!important;background:#000!important}'+
 '.grm-on:fullscreen .grm-rz,.grm-on:fullscreen .grm-bar [data-a=m],.grm-on:fullscreen .grm-bar [data-a=p],.grm-on:fullscreen .grm-bar .r{display:none!important}.grm-on:fullscreen .grm-bar{cursor:default}'+
 '.grm-on:fullscreen .grm-bar button.f{display:inline-flex;gap:7px;padding:0 12px;background:#ffd59a;color:#4a0f1c}.grm-on:fullscreen .grm-bar button.f:after{content:"'+tx('Свернуть','Exit full screen')+'";font-size:12.5px}'+
 '.grm-ph.on+p{display:none}.grm-on~.wv-n{display:none}.grm-ph,.grm-ph.on{display:none!important}.grm-ph.on{display:flex;align-items:center;justify-content:space-between;gap:10px;max-width:880px;padding:12px 14px;border-radius:12px;background:#ffffff12;color:#ffe3b8;font:600 13.5px/1.35 GRInter,Inter,Arial,sans-serif}'+
 '.grm-ph button{appearance:none;border:0;cursor:pointer;flex:none;padding:9px 12px;border-radius:10px;background:#ffd59a;color:#4a0f1c;font:800 13px/1 GRInter,Inter,Arial,sans-serif}'+
 '@media (prefers-reduced-motion:no-preference){.grm-on{transition:width .18s,height .18s}}';
 document.head.appendChild(s);}
const vw=()=>document.documentElement.clientWidth||innerWidth,vh=()=>innerHeight;
const FS=!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen),MINW=260,maxW=()=>Math.max(MINW,Math.min(vw()-12,(vh()-48)*16/9));
function defW(){const w=vw();return w<600?Math.round(w*.66):440;}
function attach(box,after,opt){opt=opt||{};
 if(!box||box.dataset.grm)return;box.dataset.grm='1';style();
 const bar=document.createElement('div');bar.className='grm-bar';
 bar.innerHTML='<b title="'+tx('Тяните, чтобы двигать','Drag to move')+'">'+tx('Мирные огоньки','Peaceful Lights')+'</b>'+
  '<button type="button" data-a="m" aria-label="'+tx('Меньше','Smaller')+'">−</button><button type="button" data-a="p" aria-label="'+tx('Больше','Bigger')+'">+</button>'+
  (opt.wall?'<a class="w" href="'+opt.wall+'" title="'+tx('Продолжить смотреть на Стене, там чат','Keep watching on the Wall, with chat')+'">'+tx('На Стену','Wall')+'</a>':'')+
  (opt.full&&FS?'<button type="button" class="f" data-a="f" aria-label="'+tx('На весь экран','Full screen')+'" title="'+tx('На весь экран','Full screen')+'"><svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/></svg></button>':'')+
  '<button type="button" class="r" data-a="x">'+tx('Вернуть','Dock')+'</button>';
 box.appendChild(bar);
 const rz=document.createElement('div');rz.className='grm-rz';rz.title=tx('Потяните, чтобы изменить размер','Drag to resize');box.appendChild(rz);
 const go=document.createElement('button');go.type='button';go.className='grm-go';go.textContent=opt.compact?tx('Мини','Mini'):tx('Мини-окно: уменьшить и двигать','Mini window: shrink and move');if(opt.compact){go.classList.add('c');go.setAttribute('aria-label',tx('Мини-окно: уменьшить и двигать видео','Mini window: shrink and move the video'));}
 const ph=document.createElement('div');ph.className='grm-ph';ph.innerHTML='<span>'+tx('Видео в мини-окне. Его можно двигать по экрану.','The video is in a mini window. You can move it around.')+'</span><button type="button">'+tx('Вернуть сюда','Bring back')+'</button>';
 let row=go;
 if(opt.wall&&!opt.goBefore){row=document.createElement('div');row.className='grm-row';row.appendChild(go);const wl=document.createElement('a');wl.className='grm-wall';wl.href=opt.wall;wl.innerHTML=tx('Продолжить на Стене','Continue on the Wall')+'<small>'+tx('там чат и комменты','chat and comments')+'</small>';row.appendChild(wl);}
 if(opt.goBefore){opt.goBefore.before(go);box.after(ph);}else{(after||box).after(row);row.after(ph);}
 let W=0,x=0,y=0,lifted=[];
 const has=()=>!!box.querySelector('iframe');
 function clamp(){W=Math.round(Math.max(MINW,Math.min(maxW(),W||defW())));const w=W,h=w*9/16+36;x=Math.max(6,Math.min(vw()-w-6,x));y=Math.max(6,Math.min(vh()-h-6,y));
  box.style.setProperty('--grm-w',w+'px');box.style.setProperty('--grm-x',x+'px');box.style.setProperty('--grm-y',y+'px');}
 function save(){try{sessionStorage.setItem(KEY,JSON.stringify({x:x/vw(),y:y/vh(),w:W/vw()}));}catch(e){}}
 function on(){if(!has())return;let p=null;try{p=JSON.parse(sessionStorage.getItem(KEY));}catch(e){}
  if(p&&typeof p.x==='number'&&p.w){W=p.w*vw();x=p.x*vw();y=p.y*vh();}else{W=defW();x=vw()-W-10;y=Math.min(84,vh()*.12);if(opt.place){const q=opt.place(W);if(q){x=q.x;y=q.y;}}}
  box.classList.add('grm-on');lift(true);clamp();go.hidden=true;ph.classList.add('on');try{window.gtag&&gtag('event','efir_mini',{on:1});}catch(e){}}
 function lift(up){if(up){lifted=[];for(let el=box.parentElement;el&&el!==document.body;el=el.parentElement){const c=getComputedStyle(el);if(c.position!=='static'&&c.zIndex!=='auto'){lifted.push([el,el.style.zIndex]);el.style.zIndex='2147481999';}}}else{lifted.forEach(([el,z])=>el.style.zIndex=z);lifted=[];}}
 // «На весь экран» (по слову автора 31.12): во весь экран разворачивается само окно с видео, Esc возвращает мини-окно
 function full(){const d=document,on=d.fullscreenElement||d.webkitFullscreenElement;if(on){const x=d.exitFullscreen||d.webkitExitFullscreen;if(x){try{const r=x.call(d);r&&r.catch&&r.catch(()=>{});}catch(e){}}return;}
  const f=box.requestFullscreen||box.webkitRequestFullscreen;if(f){try{const r=f.call(box);r&&r.catch&&r.catch(()=>{});}catch(e){}try{window.gtag&&gtag('event','efir_full');}catch(e){}}}
 function off(){lift(false);box.classList.remove('grm-on','grm-drag','grm-free');go.hidden=false;ph.classList.remove('on');}
 go.addEventListener('click',on);ph.querySelector('button').addEventListener('click',()=>{off();box.scrollIntoView({block:'nearest',behavior:'smooth'});});
 bar.addEventListener('click',e=>{const a=e.target.closest('button');if(!a)return;e.stopPropagation();
  if(a.dataset.a==='f'){full();return;}
  if(a.dataset.a==='x')off();else{const r=x+W;W=W*(a.dataset.a==='p'?1.25:.8);const o=W;clamp();x=r-W;clamp();save();}});
 // 31.12 по слову автора: слой над видео убран, кнопки YouTube нажимаются с первого раза; окно двигают за шапку, размер меняют уголком, «−»/«+» и колёсиком над шапкой
 // жесты: один палец или мышь двигают окно, два пальца меняют размер, касание без движения
 // на пару секунд открывает кнопки самого YouTube (через слой поверх видео их не нажать)
 const grab=document.createElement('div');grab.className='grm-grab';grab.title='';box.appendChild(grab);
 const pts=new Map();let g=null,free=0;
 function startG(){const a=[...pts.values()];
  if(a.length>=2){const c={x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2};g={m:'z',d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)||1,w:W,x,y,cx:c.x,cy:c.y,moved:true};}
  else if(a.length===1)g={m:'d',sx:a[0].x,sy:a[0].y,x,y,moved:g&&g.moved||false};}
 function down(e){if(e.target.closest('button,a'))return;if(e.button>0)return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});try{e.currentTarget.setPointerCapture(e.pointerId);}catch(_){}startG();box.classList.add('grm-drag');e.preventDefault();}
 function move(e){if(!pts.has(e.pointerId)||!g)return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});const a=[...pts.values()];
  if(g.m==='z'&&a.length>=2){const dd=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),k=dd/g.d,cx=(a[0].x+a[1].x)/2,cy=(a[0].y+a[1].y)/2;
   const ow=g.w,oh=ow*9/16+36;W=ow*k;const nw=Math.max(MINW,Math.min(maxW(),W)),nh=nw*9/16+36;
   x=g.x+(cx-g.cx)-(nw-ow)*((g.cx-g.x)/ow);y=g.y+(cy-g.cy)-(nh-oh)*((g.cy-g.y)/oh);clamp();}
  else if(g.m==='d'){const dx=e.clientX-g.sx,dy=e.clientY-g.sy;if(!g.moved&&Math.hypot(dx,dy)<6)return;g.moved=true;x=g.x+dx;y=g.y+dy;clamp();}}
 function up(e){if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);
  if(pts.size){startG();return;}
  const tap=g&&!g.moved;g=null;box.classList.remove('grm-drag');save();
  if(tap&&e.currentTarget===grab){box.classList.add('grm-free');clearTimeout(free);free=setTimeout(()=>box.classList.remove('grm-free'),4000);}}
 [bar,grab].forEach(el=>{el.addEventListener('pointerdown',down);el.addEventListener('pointermove',move);el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);});
 // колёсико мыши над окном: размер
 box.addEventListener('wheel',e=>{if(!box.classList.contains('grm-on'))return;e.preventDefault();const r=x+W,b=y+W*9/16+36;W=W*(e.deltaY<0?1.1:1/1.1);clamp();x=r-W;y=b-(W*9/16+36);clamp();save();},{passive:false});
 // курсор ушёл с окна в режиме кнопок: снова можно двигать
 box.addEventListener('pointerleave',()=>{if(box.classList.contains('grm-free')){clearTimeout(free);free=setTimeout(()=>box.classList.remove('grm-free'),1200);}});
 let r=null;
 rz.addEventListener('pointerdown',e=>{r={id:e.pointerId,sx:e.clientX,sy:e.clientY,w:W};box.classList.add('grm-drag');try{rz.setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();e.stopPropagation();});
 rz.addEventListener('pointermove',e=>{if(!r||e.pointerId!==r.id)return;const dw=Math.max(e.clientX-r.sx,(e.clientY-r.sy)*16/9);W=r.w+dw;clamp();});
 const rup=e=>{if(!r||e.pointerId!==r.id)return;r=null;box.classList.remove('grm-drag');save();};
 rz.addEventListener('pointerup',rup);rz.addEventListener('pointercancel',rup);
 addEventListener('resize',()=>{if(box.classList.contains('grm-on'))clamp();});
 // плеер закрыли или убрали: мини-окно тоже уходит, кнопка видна только при живом плеере
 const sync=()=>{if(has()&&bar.parentNode!==box)box.appendChild(bar);if(has()&&rz.parentNode!==box)box.appendChild(rz);if(has()&&grab.parentNode!==box)box.appendChild(grab);if(!has()){off();go.hidden=true;}else if(!box.classList.contains('grm-on'))go.hidden=false;
  if(!box.isConnected){go.remove();ph.remove();}};
 new MutationObserver(sync).observe(box,{childList:true});sync();
}
window.GRMini={attach};
})();
