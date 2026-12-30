// Поиск по стикерам: node tests/find.test.cjs
const assert=require('assert');require('../dist/wall-art.js');require('../dist/wall-lib.js');require('../dist/wall-cities.js');require('../dist/wall-words.js');require('../dist/wall-when.js');require('../dist/wall-find.js');
const f=GRFind.index([...GRWall.STICKERS,...GRWall.GIFS]);const T=q=>f(q).map(x=>x.text),has=(q,re,n)=>{const r=T(q).slice(0,n||8);assert(r.some(t=>re.test(t)),q+' -> '+r.join(' | '));};
assert.strictEqual(f('когда')[0].text,'КОГДА?');for(const q of ['Когда','КОГДА?','кагда','кгода','когд','rjulf','kogda','когда?'])has(q,/^КОГДА\?$/,3);
assert(T('когда').length>=5);
has('расстрел',/РАССТРЕЛ/);has('растрел',/РАССТРЕЛ/);has('к стене',/СТЕН/);has('стену',/СТЕН/);has('ёлка',/./);has('денег',/ДЕН/);has('деньги',/ДЕН/);has('бабло',/ДЕН|ДОРОГ|РУБ/i,12);
has('привет',/ПРИВЕТ/,3);has('хай',/ПРИВЕТ|КУ/);has('спасибо',/СПАСИБО/,2);has('нахуй',/НАХУЙ/);has('ебать не должно',/ЕБАТЬ НЕ ДОЛЖНО/,2);has('омск',/ОМСК/);has('лисевский',/./);has('депутаты',/ДЕПУТАТ/);has('смешно',/СМЕ/);has('пингвин',/./);
assert.strictEqual(T('ыыщщъъ').length,0);
// подписи к рисункам: «катёнок» и «котенок» находят одно и то же, регистр, ё и решётка не мешают
{const g=GRFind.index([{text:'катёнок ждёт расстрел',tag:' народное',x:1},{text:'ёжик в ожидании',tag:' народное',x:2}]);for(const q of ['катёнок','катенок','КОТЕНОК','котёнок','катён','#катёнок','расстрел','ждет','катёнка'])assert.strictEqual((g(q)[0]||{}).x,1,q);assert.strictEqual(g('ежик')[0].x,2);}
assert.deepStrictEqual(GRFind.tags('Катёнок, и ждёт РАССТРЕЛ. Очень долго'),['катёнок','ждёт','расстрел']);assert.deepStrictEqual(GRFind.tags(' # '),[]);
// города: каждый находится по полному имени первым, частые короткие имена и опечатки тоже
// и по началу слова, пока человек печатает: с третьей буквы город среди первых восьми стикеров
for(const c of GRWall.CITIES)for(let i=3;i<=c.text.length;i++){const k=f(c.text.slice(0,i).trim()).filter(x=>x.id[0]!=='g').findIndex(x=>x.id===c.id);assert(k>=0&&k<8,c.text.slice(0,i)+' -> '+c.text+' '+k);}
for(const c of GRWall.CITIES)assert.strictEqual(f(c.text)[0].id,c.id,c.text+' -> '+T(c.text).slice(0,3).join(' | '));
for(const [q,t] of Object.entries({'спб':'ПИТЕР','питер':'ПИТЕР','санкт-петербург':'ПИТЕР','екб':'ЕКАТЕРИНБУРГ','нск':'НОВОСИБИРСК','ростов':'РОСТОВ-НА-ДОНУ','челны':'НАБЕРЕЖНЫЕ ЧЕЛНЫ','йошка':'ЙОШКАР-ОЛА','ярик':'ЯРОСЛАВЛЬ','орел':'ОРЁЛ','королев':'КОРОЛЁВ','магнитогорск':'МАГНИТОГОРСК','нижневартовск':'НИЖНЕВАРТОВСК','казань':'КАЗАНЬ','rfpfym':'КАЗАНЬ','kazan':'КАЗАНЬ','екатиринбург':'ЕКАТЕРИНБУРГ','ижевс':'ИЖЕВСК','рыбенск':'РЫБИНСК','ленинградская область':'ЛЕНОБЛАСТЬ','московская область':'ПОДМОСКОВЬЕ','камчатка':'ПЕТРОПАВЛОВСК-КАМЧАТСКИЙ','улан удэ':'УЛАН-УДЭ','владик':'ВЛАДИВОСТОК','мамонт':'ЯКУТСК','удмуртия':'ИЖЕВСК'}))assert(T(q).slice(0,6).includes(t),q+' -> '+T(q).slice(0,8).join(' | '));
for(const q of ['не понял','что это','самоирония','так и не понял'])has(q,/^ЧТО ЭТО, ТАК И НЕ ПОНЯЛ$/,6);
// слова: каждое находится первым по полному написанию, фраза раскладывается на стикеры
for(const s of GRWall.WORDS.concat(GRWall.EXTRA)){const r=f(s.text).filter(x=>x.id[0]!=='g')[0];assert.strictEqual(r.id,s.id,s.text+' -> '+r.text);}
const P=GRFind.phrase([...GRWall.STICKERS.filter(x=>x.th!=='mat'),...GRWall.GIFS.map(x=>({id:x.id,g:1,text:x.text}))]);
for(const [q,t] of [['я говорю правду','Я ГОВОРЮ ПРАВДА'],['хочу домой','ХОЧУ ДОМОЙ'],['мы хотим перемен','МЫ ХОТИМ ПЕРЕМЕНЫ'],['Я не понимаю','Я НЕ ПОНИМАЮ'],['все будет хорошо','ВСЁ БУДЕТ ХОРОШО'],['все устали','ВСЕ УСТАЛ'],['дайте денег','ДАЙТЕ ДЕНЕГ'],['когда революция','КОГДА? РЕВОЛЮЦИЯ']])assert.strictEqual(P(q).l.map(x=>x.text).join(' '),t,q);
assert.deepStrictEqual(P('я абырвалг дома').miss,['абырвалг']);
if(process.argv[2])console.log(process.argv.slice(2).map(q=>q+': '+T(q).slice(0,14).join(' | ')).join('\n'));
console.log('Поиск: все проверки прошли');
