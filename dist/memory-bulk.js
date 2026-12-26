// Разбор очереди «Памяти» по готовому списку решений. Работает от имени того, кто вошёл в модерацию.
(()=>{
const $=s=>document.querySelector(s);
const key=t=>new Date(t).toISOString().replace('T',' ').slice(0,19);
let plan=null;
const out=t=>$('#bulkOut').textContent=t;
$('#bulkCheck').onclick=async()=>{
  plan=null;$('#bulkGo').disabled=true;
  let dec;try{dec=JSON.parse($('#bulkIn').value);}catch(e){out('Список не читается: '+e.message);return;}
  try{
    const d=await window.grMemApi({action:'list',status:'pending'});
    const seen=new Set(),items=[],left=[];
    for(const x of d.items){const k=key(x.createdAt),v=dec[k];
      if(!v||seen.has(k)){left.push(k+' · '+x.name);continue;}seen.add(k);items.push({x,v});}
    const miss=Object.keys(dec).filter(k=>!seen.has(k));
    const ap=items.filter(i=>i.v.a==='approve').length;
    plan=items;$('#bulkGo').disabled=!items.length;
    out(`На проверке: ${d.items.length}\nОпубликовать: ${ap}\nОтклонить: ${items.length-ap}\nОстаются на проверке: ${left.length}\n`+left.map(s=>'  '+s).join('\n')+(miss.length?`\nНе найдено в очереди: ${miss.length}\n`+miss.map(s=>'  '+s).join('\n'):''));
  }catch(e){out('Ошибка: '+e.message);}
};
$('#bulkGo').onclick=async()=>{
  if(!plan)return;const b=$('#bulkGo');b.disabled=true;let ok=0,bad=[];
  for(const {x,v} of plan){
    try{await window.grMemApi(v.a==='approve'?{action:'approve',id:x.id,edit:v.edit}:{action:'reject',id:x.id});ok++;}
    catch(e){bad.push(x.name+': '+e.message);}
    out(`Готово ${ok} из ${plan.length}`+(bad.length?'\nОшибки:\n'+bad.join('\n'):''));
  }
  plan=null;out(`Готово ${ok} из ${ok+bad.length}`+(bad.length?'\nОшибки:\n'+bad.join('\n'):'')+'\nBULK_DONE');
  window.grMemReload();
};
})();
