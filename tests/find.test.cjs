// Поиск по стикерам: node tests/find.test.cjs
const assert=require('assert');require('../dist/wall-art.js');require('../dist/wall-lib.js');require('../dist/wall-find.js');
const f=GRFind.index([...GRWall.STICKERS,...GRWall.GIFS]);const T=q=>f(q).map(x=>x.text),has=(q,re,n)=>{const r=T(q).slice(0,n||8);assert(r.some(t=>re.test(t)),q+' -> '+r.join(' | '));};
assert.strictEqual(f('когда')[0].text,'КОГДА?');for(const q of ['Когда','КОГДА?','кагда','кгода','когд','rjulf','kogda','когда?'])has(q,/^КОГДА\?$/,3);
assert(T('когда').length>=5);
has('расстрел',/РАССТРЕЛ/);has('растрел',/РАССТРЕЛ/);has('к стене',/СТЕН/);has('стену',/СТЕН/);has('ёлка',/./);has('денег',/ДЕН/);has('деньги',/ДЕН/);has('бабло',/ДЕН|ДОРОГ|РУБ/i,12);
has('привет',/ПРИВЕТ/,3);has('хай',/ПРИВЕТ|КУ/);has('спасибо',/СПАСИБО/,2);has('нахуй',/НАХУЙ/);has('ебать не должно',/ЕБАТЬ НЕ ДОЛЖНО/,2);has('омск',/ОМСК/);has('лисевский',/./);has('депутаты',/ДЕПУТАТ/);has('смешно',/СМЕ/);has('пингвин',/./);
assert.strictEqual(T('ыыщщъъ').length,0);
// подписи к рисункам: «катёнок» и «котенок» находят одно и то же, регистр, ё и решётка не мешают
{const g=GRFind.index([{text:'катёнок ждёт расстрел',tag:' народное',x:1},{text:'ёжик в ожидании',tag:' народное',x:2}]);for(const q of ['катёнок','катенок','КОТЕНОК','котёнок','катён','#катёнок','расстрел','ждет','катёнка'])assert.strictEqual((g(q)[0]||{}).x,1,q);assert.strictEqual(g('ежик')[0].x,2);}
assert.deepStrictEqual(GRFind.tags('Катёнок, и ждёт РАССТРЕЛ. Очень долго'),['катёнок','ждёт','расстрел']);assert.deepStrictEqual(GRFind.tags(' # '),[]);
if(process.argv[2])console.log(process.argv.slice(2).map(q=>q+': '+T(q).slice(0,14).join(' | ')).join('\n'));
console.log('Поиск: все проверки прошли');
