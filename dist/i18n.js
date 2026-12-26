/* Госрасстрел — язык сайта (RU/EN).
   Русский остаётся как есть. Для английского подгружается словарь i18n-en.js,
   и все русские тексты (страница, всплывашки, талоны на canvas) переводятся по нему на лету.
   Выбор языка: ?lang=en / ?lang=ru в адресе, иначе последний выбор в localStorage (gr-lang), иначе русский.
   Раздел «Память» (memory.html) не переводится. */
(function(){
'use strict';
var KEY='gr-lang',L='ru';
try{var q=new URLSearchParams(location.search).get('lang');
  if(q==='en'||q==='ru'){L=q;localStorage.setItem(KEY,q);}
  else{var s=localStorage.getItem(KEY);if(s==='en')L='en';}}catch(e){}
/* Экран смены языка: короткая плашка «перепечатываем талон», чтобы страница не мигала полупереведённым текстом. */
var LSW='gr-lsw',LCSS='html.lsw::before{content:"";position:fixed;inset:0;z-index:2147483000;background:#f2f3f6;transition:opacity .35s ease}'+
  'html.lsw::after{content:attr(data-lsw);position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:2147483001;white-space:pre;text-align:center;'+
  'font:900 22px/1.35 GRDisplay,GRInter,Inter,Arial,sans-serif;color:#12284a;padding:0 0 14px;letter-spacing:-.01em;'+
  'background:linear-gradient(90deg,#c9252c 0 40%,transparent 40%) 0 100%/220% 4px no-repeat,linear-gradient(#e2e6ec,#e2e6ec) 0 100%/100% 4px no-repeat;'+
  'animation:lswBar .9s linear infinite;transition:opacity .3s ease}'+
  'html.lsw-out::before,html.lsw-out::after{opacity:0}'+
  '@keyframes lswBar{from{background-position:120% 100%,0 100%}to{background-position:-120% 100%,0 100%}}'+
  'html.lsw-in::before{animation:lswIn .2s ease}html.lsw-in::after{animation:lswIn .2s ease,lswBar .9s linear infinite}'+
  '@keyframes lswIn{from{opacity:0}to{opacity:1}}'+
  '@media (prefers-reduced-motion:reduce){html.lsw::after{animation:none}}'+
  '@media (max-width:640px){html.lsw::after{font-size:18px}}';
function lswText(l){return l==='en'?'Switching to English…\nReprinting your ticket':'Переключаем на русский…\nПерепечатываем талон';}
function lswOn(l){var h=document.documentElement;h.setAttribute('data-lsw',lswText(l));
  if(!document.getElementById('lswCss')){var st=document.createElement('style');st.id='lswCss';st.textContent=LCSS;(document.head||h).appendChild(st);}
  h.classList.remove('lsw-out');h.classList.add('lsw');}
window.addEventListener('pageshow',function(e){if(e.persisted)lswOff();});
function lswOff(){var h=document.documentElement;if(!h.classList.contains('lsw'))return;h.classList.add('lsw-out');
  setTimeout(function(){h.classList.remove('lsw','lsw-out','lsw-in');h.removeAttribute('data-lsw');},380);}
(function(){var v=null;try{v=sessionStorage.getItem(LSW);sessionStorage.removeItem(LSW);}catch(e){}
  if(!v)return;var p=v.split('|');if(p[0]!==L||Date.now()-(+p[1]||0)>15000)return;
  var t0=Date.now();lswOn(L);
  var done=false;function off(){if(done)return;done=true;setTimeout(lswOff,Math.max(0,650-(Date.now()-t0)));}
  window.addEventListener('load',off);setTimeout(off,3000);
  document.addEventListener('DOMContentLoaded',function(){setTimeout(off,900);});})();
var CY=/[А-Яа-яЁё]/;
var D=Object.create(null),DU=Object.create(null),P=[],miss=Object.create(null);
function norm(s){return String(s).replace(/[\u00a0\u202f]/g,' ').replace(/\s+/g,' ').trim();}
function look(k){
  if(D[k]!==undefined)return D[k];
  var lo=k.toLowerCase();
  if(DU[lo]!==undefined){var v=DU[lo];return k===k.toUpperCase()?v.toUpperCase():v;}
  for(var i=0;i<P.length;i++){var m=P[i][0].exec(k);if(m){var r=P[i][1](m);if(r!=null)return r;}}
  return undefined;}
function tr(s){
  if(L!=='en'||s==null)return s;s=String(s);if(!CY.test(s))return s;
  var k=norm(s);var v=look(k);
  if(v===undefined){
    var m=/^«([\s\S]+)»$/.exec(k);
    if(m){var x=look(m[1]);if(x!==undefined)v='“'+x+'”';}
  }
  if(v===undefined&&k.indexOf(' · ')>0){var tail=/ ·$/.test(k)?' ·':'',parts=(tail?k.slice(0,-2):k).split(' · '),ok=true;
    for(var i=0;i<parts.length;i++){if(!CY.test(parts[i]))continue;var t=look(parts[i]);if(t===undefined){ok=false;break;}parts[i]=t;}
    if(ok)v=parts.join(' · ')+tail;}
  if(v===undefined){miss[k]=1;return s;}
  var lead=/^\s*/.exec(s)[0],trail=/\s*$/.exec(s)[0];
  return lead+v+trail;}
function add(dict,pats){
  for(var k in dict){var n=norm(k);D[n]=dict[k];DU[n.toLowerCase()]=dict[k];}
  if(pats)P=P.concat(pats);}
function url(u){if(L!=='en')return u;try{var x=new URL(u,location.href);x.searchParams.set('lang','en');return x.href;}catch(e){return u;}}
window.GRT=tr;window.GRU=url;
window.GRI={lang:L,tr:tr,add:add,url:url,miss:miss,norm:norm,set:setLang};

function setLang(l){try{localStorage.setItem(KEY,l);sessionStorage.setItem(LSW,l+'|'+Date.now());}catch(e){}
  lswOn(l);document.documentElement.classList.add('lsw-in');setTimeout(function(){try{var x=new URL(location.href);x.searchParams.set('lang',l);location.replace(x.href);}catch(e){location.reload();}},280);}

/* Переключатель RU/EN в шапке — нужен на обоих языках. */
function mountSwitch(){
  if(!document.getElementById('langSwCss')){var st=document.createElement('style');st.id='langSwCss';st.textContent=
    '.lang-sw{display:inline-flex;flex:none;border-radius:10px;box-shadow:inset 0 0 0 1.5px #c9d2df;padding:3px;gap:2px}'+
    '.lang-sw button{border:0;background:transparent;font:700 13px/1 Inter,system-ui,sans-serif;color:#4a5568;padding:7px 9px;border-radius:7px;cursor:pointer;letter-spacing:.02em}'+
    '.lang-sw button.on{background:#12284a;color:#fff}'+
    '.lang-sw button:focus-visible{outline:2px solid #2b6cb0;outline-offset:1px}'+
    '@media (max-width:640px){.lang-sw{margin-left:auto}.lang-sw button{padding:7px 7px;font-size:12px}#myTicketBtn{margin-left:0!important}}';
    document.head.appendChild(st);}
  var nav=document.querySelector('header.top .nav');if(!nav||document.getElementById('langSw'))return;
  var w=document.createElement('div');w.className='lang-sw';w.id='langSw';w.setAttribute('role','group');w.setAttribute('aria-label','Language / Язык');
  ['ru','en'].forEach(function(l){var b=document.createElement('button');b.type='button';b.textContent=l.toUpperCase();b.lang=l;
    b.setAttribute('aria-pressed',String(l===L));if(l===L)b.className='on';
    b.addEventListener('click',function(){if(l!==L){try{if(window.ym)ym(115237480,'reachGoal','lang_'+l);}catch(e){}setLang(l);}});w.appendChild(b);});
  var my=document.getElementById('myTicketBtn');if(my)nav.insertBefore(w,my);else nav.appendChild(w);}

if(L!=='en'){document.addEventListener('DOMContentLoaded',mountSwitch);return;}

document.documentElement.lang='en';
document.documentElement.classList.add('lang-en');
/* Словарь грузится синхронно, до скриптов страницы. */
document.write('<script src="i18n-en.js?v=8ap3"><\/script>');

var ATTRS=['placeholder','title','aria-label','alt','aria-roledescription','data-net'];
function trNode(n){
  if(n.nodeType===3){var p=n.parentNode;if(!p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='CODE'||(p.closest&&p.closest(NOI)))return;
    if(CY.test(n.data)){if(p.nodeName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',p.textContent);
      var t=tr(n.data);if(t!==n.data)n.data=t;}return;}
  if(n.nodeType!==1)return;
  if(n.closest&&n.closest(NOI))return;
  for(var i=0;i<ATTRS.length;i++){var a=n.getAttribute&&n.getAttribute(ATTRS[i]);if(a&&CY.test(a)){var t2=tr(a);if(t2!==a)n.setAttribute(ATTRS[i],t2);}}
  if(n.nodeName==='SCRIPT'||n.nodeName==='STYLE')return;
  var w=document.createTreeWalker(n,5,null),c;
  while((c=w.nextNode())){if(c.nodeType===3)trNode(c);else{
    if(c.matches&&c.matches(NOI)){continue;}
    for(var j=0;j<ATTRS.length;j++){var b=c.getAttribute(ATTRS[j]);if(b&&CY.test(b)){var t3=tr(b);if(t3!==b)c.setAttribute(ATTRS[j],t3);}}}}}
var NOI='[data-noi18n],.partner,.wpromo,.svpn';
function skip(n){var e=n.nodeType===1?n:n.parentNode;return !!(e&&e.closest&&e.closest(NOI));}
var mo=new MutationObserver(function(list){
  for(var i=0;i<list.length;i++){var m=list[i];
    if(m.type==='childList'){for(var j=0;j<m.addedNodes.length;j++){var a=m.addedNodes[j];if(!skip(a))trNode(a);}}
    else if(m.type==='characterData'){if(!skip(m.target))trNode(m.target);}
    else if(m.type==='attributes'){if(!skip(m.target)){var v=m.target.getAttribute(m.attributeName);if(v&&CY.test(v)){var t=tr(v);if(t!==v)m.target.setAttribute(m.attributeName,t);}}}}});
mo.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS});

/* Тексты на canvas (талон, протокол, свидетельство, надгробие). */
try{var CP=CanvasRenderingContext2D.prototype;
  ['fillText','strokeText','measureText'].forEach(function(f){var o=CP[f];CP[f]=function(t){var a=[].slice.call(arguments);a[0]=tr(t);return o.apply(this,a);};});}catch(e){}
var oc=window.confirm;window.confirm=function(t){return oc.call(window,tr(t));};
var oa=window.alert;window.alert=function(t){return oa.call(window,tr(t));};
try{if(navigator.share){var os=navigator.share.bind(navigator);
  Object.defineProperty(navigator,'share',{configurable:true,value:function(d){if(d){d=Object.assign({},d);if(d.title)d.title=tr(d.title);if(d.text)d.text=tr(d.text);}return os(d);}});}}catch(e){}
try{if(navigator.clipboard&&navigator.clipboard.writeText){var ow=navigator.clipboard.writeText.bind(navigator.clipboard);
  navigator.clipboard.writeText=function(t){return ow(tr(t));};}}catch(e){}

document.addEventListener('DOMContentLoaded',function(){
  document.title=tr(document.title);
  trNode(document.body);mountSwitch();
  /* Ссылки «Память» ведут на русскую страницу. */
  document.querySelectorAll('a.nav-mem').forEach(function(a){if(!a.querySelector('.ru-only')){var s=document.createElement('small');s.className='ru-only';s.textContent=' (RU)';a.appendChild(s);}});
});
})();
