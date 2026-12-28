/* Ряды, которые листаются вбок (разделы стикеров, полоски редактора и рисовалки): пальцем как раньше, а на компьютере ещё колесом, мышью и стрелками.
   GRRow(ряд) оборачивает ряд и возвращает обёртку, её и надо ставить на страницу. Стрелки видны, только когда за краем что-то есть. */
(function(){
var SV='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="';
window.GRRow=function(r){
  if(r.parentNode&&r.parentNode.classList&&r.parentNode.classList.contains('rw'))return r.parentNode;
  var w=document.createElement('div'),d=null,moved=false;w.className='rw';if(r.parentNode)r.parentNode.insertBefore(w,r);w.appendChild(r);
  function arrow(c,p,k,l){var b=document.createElement('button');b.type='button';b.className='rw-b '+c;b.tabIndex=-1;b.setAttribute('aria-label',l);b.innerHTML=SV+p+'"/></svg>';b.onclick=function(){r.scrollBy({left:k*Math.max(120,r.clientWidth*.7),behavior:'smooth'});};w.appendChild(b);}
  arrow('rw-l','M14.5 6l-6 6 6 6',-1,'Листать назад');arrow('rw-r','M9.5 6l6 6-6 6',1,'Листать дальше');
  function max(){return r.scrollWidth-r.clientWidth;}
  function edges(){var m=max();w.hidden=r.hidden;w.classList.toggle('has-l',m>4&&r.scrollLeft>3);w.classList.toggle('has-r',m>4&&r.scrollLeft<m-3);}
  r.addEventListener('scroll',edges,{passive:true});
  if(window.ResizeObserver)new ResizeObserver(edges).observe(r);new MutationObserver(edges).observe(r,{childList:true,attributes:true,attributeFilter:['class','hidden']});w.hidden=r.hidden;setTimeout(edges,0);
  r.addEventListener('wheel',function(e){
    if(e.ctrlKey||Math.abs(e.deltaX)>=Math.abs(e.deltaY)||max()<=4)return;
    e.preventDefault();r.scrollLeft+=e.deltaY*(e.deltaMode===1?32:e.deltaMode===2?r.clientWidth:1);
  },{passive:false});
  r.addEventListener('pointerdown',function(e){moved=false;if(e.pointerType==='mouse'&&e.button===0&&max()>4&&e.target.tagName!=='INPUT')d={x:e.clientX,l:r.scrollLeft};});
  function mv(e){if(!d||e.pointerType!=='mouse')return;if(!(e.buttons&1)){up();return;}var k=e.clientX-d.x;if(!moved&&Math.abs(k)<5)return;if(!moved){moved=true;r.classList.add('drag');try{r.setPointerCapture(e.pointerId);}catch(x){}}r.scrollLeft=d.l-k;}
  function up(){if(!d)return;d=null;r.classList.remove('drag');setTimeout(function(){moved=false;},0);}
  r.addEventListener('pointermove',mv);r.addEventListener('pointerup',up);r.addEventListener('pointercancel',up);
  r.addEventListener('dragstart',function(e){e.preventDefault();});
  r.addEventListener('click',function(e){if(moved){moved=false;e.stopPropagation();e.preventDefault();}},true); // потянули, а не нажали
  return w;
};
})();
