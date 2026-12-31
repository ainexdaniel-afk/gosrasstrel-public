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
 '.grm-go.c{margin:0;flex:none;height:34px;padding:0 11px;border-radius:99px;box-shadow:inset 0 0 0 1.5px #ffffff66;background:transparent;font-size:13px}'+
 '.grm-bar{display:none}'+
 '.grm-on{position:fixed!important;left:var(--grm-x,auto)!important;top:var(--grm-y,auto)!important;right:auto!important;bottom:auto!important;width:var(--grm-w,300px)!important;max-width:none!important;height:calc(var(--grm-w,300px) * 9 / 16 + 36px)!important;aspect-ratio:auto!important;margin:0!important;z-index:2147482000!important;border-radius:14px!important;overflow:hidden!important;background:#140a26!important;box-shadow:0 0 0 2px #ffd59a,0 14px 40px #000a!important;transform:none!important}'+
 '.grm-on iframe{top:36px!important;height:calc(100% - 36px)!important}'+
 '.grm-on .grm-bar{display:flex;position:absolute;left:0;right:0;top:0;height:36px;align-items:center;gap:4px;padding:0 4px 0 10px;background:#2a0d22;color:#ffe3b8;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}'+
 '.grm-rz{display:none}.grm-on .grm-rz{display:block;position:absolute;right:0;bottom:0;width:28px;height:28px;z-index:2;cursor:nwse-resize;touch-action:none;background:linear-gradient(135deg,transparent 0 52%,#ffd59a 52% 60%,transparent 60% 70%,#ffd59a 70% 78%,transparent 78%)}'+
 '.grm-on.grm-drag{cursor:grabbing;transition:none!important}.grm-on.grm-drag iframe{pointer-events:none}'+
 '.grm-bar b{flex:1;min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;font:800 12.5px/1 GRInter,Inter,Arial,sans-serif;letter-spacing:.02em}'+
 '.grm-bar b:before{content:"";display:inline-block;width:8px;height:12px;margin-right:8px;vertical-align:-1px;background:radial-gradient(circle,#ffe3b8 1.3px,transparent 1.6px) 0 0/4px 4px}'+
 '.grm-bar button{appearance:none;border:0;cursor:pointer;min-width:32px;height:28px;padding:0 8px;border-radius:8px;background:#ffffff1f;color:#fff;font:800 14px/1 GRInter,Inter,Arial,sans-serif}'+
 '.grm-bar button.r{background:#ffd59a;color:#4a0f1c;font-size:12.5px}'+
 '.grm-ph.on+p{display:none}.grm-ph{display:none}.grm-ph.on{display:flex;align-items:center;justify-content:space-between;gap:10px;max-width:880px;padding:12px 14px;border-radius:12px;background:#ffffff12;color:#ffe3b8;font:600 13.5px/1.35 GRInter,Inter,Arial,sans-serif}'+
 '.grm-ph button{appearance:none;border:0;cursor:pointer;flex:none;padding:9px 12px;border-radius:10px;background:#ffd59a;color:#4a0f1c;font:800 13px/1 GRInter,Inter,Arial,sans-serif}'+
 '@media (prefers-reduced-motion:no-preference){.grm-on{transition:width .18s,height .18s}}';
 document.head.appendChild(s);}
const vw=()=>document.documentElement.clientWidth||innerWidth,vh=()=>innerHeight;
const MINW=180,maxW=()=>Math.max(MINW,Math.min(vw()-12,(vh()-48)*16/9));
function defW(){const w=vw();return w<600?Math.round(w*.66):440;}
function attach(box,after,opt){opt=opt||{};
 if(!box||box.dataset.grm)return;box.dataset.grm='1';style();
 const bar=document.createElement('div');bar.className='grm-bar';
 bar.innerHTML='<b title="'+tx('Тяните, чтобы двигать','Drag to move')+'">'+tx('Мирные огоньки','Peaceful Lights')+'</b>'+
  '<button type="button" data-a="m" aria-label="'+tx('Меньше','Smaller')+'">−</button><button type="button" data-a="p" aria-label="'+tx('Больше','Bigger')+'">+</button>'+
  '<button type="button" class="r" data-a="x">'+tx('Вернуть','Dock')+'</button>';
 box.appendChild(bar);
 const rz=document.createElement('div');rz.className='grm-rz';rz.title=tx('Потяните, чтобы изменить размер','Drag to resize');box.appendChild(rz);
 const go=document.createElement('button');go.type='button';go.className='grm-go';go.textContent=opt.compact?tx('Мини','Mini'):tx('Мини-окно: уменьшить и двигать','Mini window: shrink and move');if(opt.compact){go.classList.add('c');go.setAttribute('aria-label',tx('Мини-окно: уменьшить и двигать видео','Mini window: shrink and move the video'));}
 const ph=document.createElement('div');ph.className='grm-ph';ph.innerHTML='<span>'+tx('Видео в мини-окне. Его можно двигать по экрану.','The video is in a mini window. You can move it around.')+'</span><button type="button">'+tx('Вернуть сюда','Bring back')+'</button>';
 if(opt.goBefore){opt.goBefore.before(go);box.after(ph);}else{(after||box).after(go);go.after(ph);}
 let W=0,x=0,y=0;
 const has=()=>!!box.querySelector('iframe');
 function clamp(){W=Math.round(Math.max(MINW,Math.min(maxW(),W||defW())));const w=W,h=w*9/16+36;x=Math.max(6,Math.min(vw()-w-6,x));y=Math.max(6,Math.min(vh()-h-6,y));
  box.style.setProperty('--grm-w',w+'px');box.style.setProperty('--grm-x',x+'px');box.style.setProperty('--grm-y',y+'px');}
 function save(){try{sessionStorage.setItem(KEY,JSON.stringify({x:x/vw(),y:y/vh(),w:W/vw()}));}catch(e){}}
 function on(){if(!has())return;let p=null;try{p=JSON.parse(sessionStorage.getItem(KEY));}catch(e){}
  if(p&&typeof p.x==='number'&&p.w){W=p.w*vw();x=p.x*vw();y=p.y*vh();}else{W=defW();x=vw()-W-10;y=Math.min(84,vh()*.12);}
  box.classList.add('grm-on');clamp();go.hidden=true;ph.classList.add('on');try{window.gtag&&gtag('event','efir_mini',{on:1});}catch(e){}}
 function off(){box.classList.remove('grm-on','grm-drag');go.hidden=false;ph.classList.remove('on');}
 go.addEventListener('click',on);ph.querySelector('button').addEventListener('click',()=>{off();box.scrollIntoView({block:'nearest',behavior:'smooth'});});
 bar.addEventListener('click',e=>{const a=e.target.closest('button');if(!a)return;e.stopPropagation();
  if(a.dataset.a==='x')off();else{const r=x+W;W=W*(a.dataset.a==='p'?1.25:.8);const o=W;clamp();x=r-W;clamp();save();}});
 let d=null;
 bar.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;d={id:e.pointerId,sx:e.clientX,sy:e.clientY,x,y};box.classList.add('grm-drag');try{bar.setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();});
 bar.addEventListener('pointermove',e=>{if(!d||e.pointerId!==d.id)return;x=d.x+e.clientX-d.sx;y=d.y+e.clientY-d.sy;clamp();});
 let r=null;
 rz.addEventListener('pointerdown',e=>{r={id:e.pointerId,sx:e.clientX,sy:e.clientY,w:W};box.classList.add('grm-drag');try{rz.setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();e.stopPropagation();});
 rz.addEventListener('pointermove',e=>{if(!r||e.pointerId!==r.id)return;const dw=Math.max(e.clientX-r.sx,(e.clientY-r.sy)*16/9);W=r.w+dw;clamp();});
 const rup=e=>{if(!r||e.pointerId!==r.id)return;r=null;box.classList.remove('grm-drag');save();};
 rz.addEventListener('pointerup',rup);rz.addEventListener('pointercancel',rup);
 const up=e=>{if(!d||e.pointerId!==d.id)return;d=null;box.classList.remove('grm-drag');save();};
 bar.addEventListener('pointerup',up);bar.addEventListener('pointercancel',up);
 addEventListener('resize',()=>{if(box.classList.contains('grm-on'))clamp();});
 // плеер закрыли или убрали: мини-окно тоже уходит, кнопка видна только при живом плеере
 const sync=()=>{if(has()&&bar.parentNode!==box)box.appendChild(bar);if(has()&&rz.parentNode!==box)box.appendChild(rz);if(!has()){off();go.hidden=true;}else if(!box.classList.contains('grm-on'))go.hidden=false;
  if(!box.isConnected){go.remove();ph.remove();}};
 new MutationObserver(sync).observe(box,{childList:true});sync();
}
window.GRMini={attach};
})();
