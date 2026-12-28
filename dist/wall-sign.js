/* Последний шаг перед отправкой своего: подпись для поиска. Её видно хэштегом под картинкой, по ней карточку находят другие. Поле можно оставить пустым.
   GRSign({html, words, value}) -> Promise<строка | null>: null — вернулись в редактор */
(function(){
'use strict';
var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;};
/* хэштеги под картинкой: один вид в ленте, в просмотре, на проверке и здесь */
window.GRTags=function(tag,go,max,len){
  var l=window.GRFind.tags(tag,max,len);if(!l.length)return null;var r=el('div','tg');
  l.forEach(function(w){var b=el(go?'button':'span','','#'+w);if(go){b.type='button';b.setAttribute('aria-label','Найти: '+w);b.onclick=function(e){e.stopPropagation();go(w);};}r.appendChild(b);});return r;
};
window.GRSign=function(o){return new Promise(function(done){
  var prev=document.activeElement,ov=el('div','sg'),bx=el('div','sg-in');ov.appendChild(bx);ov.setAttribute('role','dialog');ov.setAttribute('aria-modal','true');ov.setAttribute('aria-label','Подпись для поиска');
  var pic=el('div','sg-p'+(o.stk?' stk':'')),art=el('div','sg-a');art.innerHTML=o.html;pic.appendChild(art);bx.appendChild(pic);
  var t=el('label','sg-t','Подпись для поиска'),f=el('input');f.type='text';f.maxLength=40;f.placeholder='Например: котёнок';f.value=o.value||'';f.autocomplete='off';f.setAttribute('enterkeyhint','send');t.appendChild(f);bx.appendChild(t);
  var ch=el('div','sg-c');bx.appendChild(ch);bx.appendChild(el('p','','По этим словам её найдут другие. Можно оставить пустым.'));
  var row=el('div','sg-b'),no=el('button','','Назад'),ok=el('button','ok','Отправить');no.type=ok.type='button';row.appendChild(no);row.appendChild(ok);bx.appendChild(row);
  var st={},sug=window.GRFind.tags(o.words,9,90).filter(function(w){var s=window.GRFind.stem(w.replace(/ё/g,'е'));if(w.length<3||st[s])return false;return st[s]=1;}).slice(0,5);
  function paint(){
    var old=pic.querySelector('.tg');if(old)old.remove();var g=window.GRTags(f.value);if(!g){g=el('div','tg no');g.appendChild(el('span','','#подпись'));}pic.appendChild(g);
    var has=window.GRFind.tags(f.value,9,99);ch.innerHTML='';sug.forEach(function(w){if(has.indexOf(w)>=0)return;var b=el('button','','+ '+w);b.type='button';b.onclick=function(){f.value=(f.value.trim()+' '+w).trim().slice(0,40);paint();};ch.appendChild(b);});ch.hidden=!ch.firstChild;
  }
  function end(v){removeEventListener('keydown',key,true);ov.remove();if(prev&&prev.focus)prev.focus({preventScroll:true});done(v);}
  function key(e){ // раньше редактора под нами: Esc и Tab относятся к этому окну
    if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation();end(null);}
    else if(e.key==='Enter'&&e.target===f){e.preventDefault();e.stopImmediatePropagation();end(f.value.trim());}
    else if(e.key==='Tab'){e.stopImmediatePropagation();var l=[].slice.call(bx.querySelectorAll('input,button')),i=l.indexOf(document.activeElement);e.preventDefault();l[(i+(e.shiftKey?-1:1)+l.length)%l.length].focus();}
  }
  f.oninput=paint;no.onclick=function(){end(null);};ok.onclick=function(){end(f.value.trim());};addEventListener('keydown',key,true);
  paint();document.body.appendChild(ov);ok.focus({preventScroll:true});
});};
})();
