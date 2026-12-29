// Правило захода (dist/visit.js): открытие, соседние страницы, возвращение в открытую вкладку, новый день.
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const src=fs.readFileSync(__dirname+'/../dist/visit.js','utf8');
function world(host){const w={store:{},n:0,now:Date.UTC(2026,11,29,9,0),host:host||'gosrasstrel-queue.web.app'};
  w.page=(hidden)=>{const h={},doc={hidden:!!hidden,addEventListener:(k,f)=>{(h[k]=h[k]||[]).push(f);}};
    class D extends Date{constructor(...a){super(...(a.length?a:[w.now]));}static now(){return w.now;}}
    const c={document:doc,location:{hostname:w.host},Date:D,JSON,localStorage:{getItem:k=>k in w.store?w.store[k]:null,setItem:(k,v)=>{w.store[k]=v;}},
      fetch:()=>{w.n++;return Promise.resolve({ok:true,json:()=>({total:1})});},addEventListener:(k,f)=>{(h[k]=h[k]||[]).push(f);}};
    c.window=c;vm.runInNewContext(src,c);c.GRVisit();const go=(k,e)=>(h[k]||[]).forEach(f=>f(e||{}));
    return {hide(){doc.hidden=true;go('visibilitychange');},show(){doc.hidden=false;go('visibilitychange');},leave(){go('pagehide');},back(){go('pageshow',{persisted:true});}};};
  w.min=m=>{w.now+=m*60e3;};return w;}
let w=world(),p=w.page();assert.equal(w.n,1,'открытие считается');
w.min(5);p.leave();w.page();assert.equal(w.n,1,'соседняя страница сразу не считается');
w=world();p=w.page();w.min(3);p.hide();w.min(10);p.show();assert.equal(w.n,1,'вернулся через 10 минут: тот же заход');
p.hide();w.min(31);p.show();assert.equal(w.n,2,'вернулся через 31 минуту: новый заход');p.show();assert.equal(w.n,2,'повторно не считается');
w=world();p=w.page();w.min(50);p.leave();w.min(2);w.page();assert.equal(w.n,1,'читал 50 минут и открыл соседнюю: тот же заход');
w=world();p=w.page();p.leave();w.min(40);p.back();assert.equal(w.n,2,'кнопка «Назад» через 40 минут');
w=world();p=w.page(true);assert.equal(w.n,0,'вкладка открыта в фоне: пока не заход');p.show();assert.equal(w.n,1);
w=world('gosrasstrel-test.web.app');w.page();assert.equal(w.n,0,'тестовый сайт не считает');
console.log('visit ok');
