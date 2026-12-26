// Переход с главной в раздел «Память»: мягкое затемнение со свечой вместо резкого скачка.
(function(){
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,pre=false;
  function isMem(a){return a&&/(^|\/)memory\.html(\?|#|$)/.test(a.getAttribute('href')||'')}
  function prefetch(){if(pre)return;pre=true;try{document.fonts.load('400 34px GRMemVeil','Память')}catch(_){}var l=document.createElement('link');l.rel='prefetch';l.href='memory.html';document.head.appendChild(l)}
  ['pointerenter','touchstart','focusin'].forEach(function(ev){
    document.addEventListener(ev,function(e){if(e.target.closest&&isMem(e.target.closest('a')))prefetch()},{passive:true,capture:true});
  });
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a');
    if(!isMem(a)||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;
    e.preventDefault();prefetch();
    var v=document.createElement('div');v.className='mem-veil';v.setAttribute('aria-hidden','true');
    v.innerHTML='<i></i><b>Память</b><small>Чтобы помнить имена</small>';document.body.appendChild(v);
    var done=false;function txt(){if(!done){done=true;v.classList.add('fr')}}
    try{Promise.all([document.fonts.load('400 34px GRMemVeil','Память'),document.fonts.load('400 11px GRInter','ЧТОБЫ ПОМНИТЬ ИМЕНА')]).then(txt,txt)}catch(_){txt()}setTimeout(txt,350);
    requestAnimationFrame(function(){requestAnimationFrame(function(){v.classList.add('on')})});
    try{sessionStorage.setItem('memVeil',String(Date.now()))}catch(_){}
    setTimeout(function(){location.href=a.href},reduce?450:800);
  });
  addEventListener('pageshow',function(e){if(e.persisted){var x=document.querySelectorAll('.mem-veil');for(var i=0;i<x.length;i++)x[i].remove()}});
})();
