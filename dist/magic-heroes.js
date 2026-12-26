/* Госрасстрел — волшебные заявители для режима «Платформа 9¾».
   Свои пародийные архетипы и свои рисунки, никаких персонажей и актёров из фильмов.
   Подменяет вкладку «Классика» только при включённом волшебном режиме. Номера героев не меняются,
   поэтому сохранённые талоны не ломаются; при выключении режима всё возвращается как было. */
(function(root){
'use strict';
if(!root.GR_MAGIC||!root.GR||!root.GR.HEROES)return;
var GR=root.GR,EN=!!(root.GRI&&root.GRI.lang==='en');
var VIDX=GR.HEROES.length;
var NEW={
 0:{mg:'witch',name:'Бабушка-ведьма на метле',badge:'Я ЗА ВАМИ',joke:'Прилетела за час до открытия. Заняла очередь себе и метле.',bg:'#e6dcf7'},
 4:{mg:'cat',name:'Кот-анимаг из МФЦ',badge:'ОКНО № 2',joke:'Днём кот, вечером инспектор. Я только спросить, четвёртый век.',bg:'#efe4cf'},
 6:{mg:'elf',name:'Домовик из ЖЭКа',badge:'ЗАЯВКА № 4512',joke:'Починил трубу без заявки. Теперь стоит в очереди за заявкой.',bg:'#dcefe0'},
 7:{mg:'owl',name:'Сова-почтальон',badge:'ДОСТАВКА 3–5 ДНЕЙ',joke:'Разнесла 600 писем. Своё письмо потеряла.',bg:'#dfe8f6'},
 9:{mg:'goblin',name:'Гоблин-кассир',badge:'КУРС НЕ ВАШ',joke:'Меняет галлеоны по курсу ЦБ плюс сорок процентов.',bg:'#f3ead0'},
 10:{mg:'ghost',name:'Призрак окна № 3',badge:'ЖДЁТ С 1998',joke:'Не дождался справку и остался ждать насовсем.',bg:'#e2e9f3'},
 18:{mg:'troll',name:'Тролль-охранник',badge:'ВХОД ПО ПАРОЛЮ',joke:'Пропускает только по паролю. Пароль не знает никто, включая его.',bg:'#e9e3d8'},
 20:{mg:'potion',name:'Зельевар из аптеки',badge:'БЕЗ РЕЦЕПТА НЕЛЬЗЯ',joke:'Сварил зелье от очередей. Очередь за зельем три года.',bg:'#e0f0ea'}
};
Object.keys(NEW).forEach(function(k){var h=GR.HEROES[+k];if(!h)return;var n=NEW[k];var c={};for(var p in h)c[p]=h[p];for(var q in n)c[q]=n[q];delete c.meme;GR.HEROES[+k]=c;});
var V={id:'nonamed',mg:'hood',name:'Тот-Кого-Нельзя-Называть',badge:'ИМЯ СКРЫТО',joke:'В очередь не встаёт. Его дело у Визенгамота: голосуйте за Азкабан.',bg:'#1b2230',skin:'#000',body:'#000'};
GR.HEROES.push(V);
if(GR.HERO_GROUPS&&GR.HERO_GROUPS[0]){GR.HERO_GROUPS[0]=[EN?'Wizarding':'Волшебные',GR.HERO_GROUPS[0][1].concat([VIDX])];}
root.GR_MAGIC_VIDX=VIDX;
/* 25.12 по слову автора: раздел «Ученики и учителя» — свои ученики и преподаватели волшебной школы со своими портретами и именами */
var NM=[
 ['t_kvit','Профессор Квитанцевич','Professor Receiptson','ТРЕТИЙ ЭКЗЕМПЛЯР','THIRD COPY','Ведёт «Заполнение бланков». Зачёт принимает только в трёх экземплярах. Один теряет сам.','Teaches Form Filling. Accepts exams only in triplicate. Loses one himself.','#efe1cf'],
 ['t_shtamp','Мадам Штампель','Madame Stampelle','ПЕЧАТЬ ГДЕ НАДО','STAMP WHERE NEEDED','Ведёт «Печати и штампы». Ставит печать быстрее заклинания. Куда, не объясняет.','Teaches Seals and Stamps. Stamps faster than any spell. Where, she never says.','#e6dcf7'],
 ['t_ocher','Магистр Очередько','Master Queuewell','КТО ПОСЛЕДНИЙ?','WHO IS LAST?','Ведёт «Теорию очередей». Читает лекции стоя в очереди. Ни одна пара пока не началась.','Teaches Queue Theory. Lectures while standing in line. No class has started yet.','#dcecef'],
 ['t_vatr','Профессор Ватрушкина','Professor Cheesecake','КОМПОТ С ЭФФЕКТОМ','COMPOTE WITH SIDE EFFECTS','Ведёт «Зельеварение в столовой». Рецепт компота ей продиктовал Хагрид. Компот рычит.','Teaches Canteen Potions. Hagrid gave her the compote recipe. The compote growls.','#f6e0d8'],
 ['t_metl','Завхоз Метлович','Caretaker Broomsky','МЁТЛЫ ПОД ПОДПИСЬ','BROOMS BY SIGNATURE','Выдаёт мётлы под подпись. Хагрид расписался и унёс метлу вместе с завхозом.','Hands out brooms against a signature. Hagrid signed and carried off the broom with the caretaker.','#e8e6d8'],
 ['t_tish','Библиотекарь Тишкина','Librarian Hushkina','ТИШЕ, ОЧЕРЕДЬ!','QUIET, QUEUE!','Шикнула на очередь так, что та замерла на неделю. Это был её лучший день.','Hushed the queue so hard it froze for a week. Her best day ever.','#ece2f0'],
 ['s_vasya','Вася Палочкин','Vasya Wandkin','ЗАКЛИНАНИЕ НЕ ТО','WRONG SPELL','Первокурсник. Хотел наколдовать талон, наколдовал квитанцию за свет.','First-year. Tried to conjure a ticket, conjured an electricity bill.','#dde8f6'],
 ['s_liza','Лиза Отличникова','Liza Topmark','СДАЛА ДОСРОЧНО','PASSED EARLY','Сдала все экзамены досрочно и поправила Гермиону. Дважды.','Passed every exam early and corrected Hermione. Twice.','#f6dede'],
 ['s_timur','Тимур Совиный','Timur Owlsky','ПОЧТА С ОПОЗДАНИЕМ','LATE POST','Третий год тренирует сову. Сова считает, что это она тренирует его.','Training his owl for the third year. The owl thinks it is training him.','#dfeedf'],
 ['s_dasha','Даша Котова','Dasha Kotova','КОТ В РЮКЗАКЕ','CAT IN THE BACKPACK','Пронесла кота в рюкзаке. Кот уже записан на два факультета.','Smuggled a cat in her backpack. The cat is already enrolled in two houses.','#f8e0ec'],
 ['s_gosha','Гоша Прогульщиков','Gosha Skipwell','ПРОГУЛ ПО СПРАВКЕ','SKIPPING WITH A NOTE','Наколдовал себе справку. Теперь справка ходит на пары вместо него.','Conjured himself a sick note. Now the note goes to class instead of him.','#e2e4ec'],
 ['s_anya','Аня Зельева','Anya Potionova','ВЗРЫВ НА ЛАБЕ','LAB EXPLOSION','Её зелье взорвалось и разогнало очередь в столовой. Ей поставили пять.','Her potion exploded and cleared the canteen queue. She got top marks.','#e2f2e4']
];
var NMI=[];
NM.forEach(function(r){NMI.push(GR.HEROES.length);GR.HEROES.push({id:'mgs_'+r[0],mg:r[0],name:r[1],badge:r[3],joke:r[5],bg:r[7],skin:'#000',body:'#000'});});
if(EN&&root.GRI&&root.GRI.add){var ND={'Ученики и учителя':'Students and staff'};NM.forEach(function(r){ND[r[1]]=r[2];ND[r[3]]=r[4];ND[r[5]]=r[6];});root.GRI.add(ND);}


// 24.12: волшебная страница целиком для фанатов: только волшебные заявители, свои причины, табло и цитаты
if(GR.HERO_GROUPS&&GR.HERO_GROUPS.length>1)GR.HERO_GROUPS.splice(1);
if(GR.HERO_GROUPS)GR.HERO_GROUPS.push([EN?'Students and staff':'Ученики и учителя',NMI]);
/* 25.12 по слову автора: свои волшебники с портретами. Придуманы с нуля, ни на кого из книг и фильмов не похожи */
var NW=[
 ['courier','courier','Курьер на метле','Broom courier','ДОСТАВКА ЗА 15 МИНУТ','DELIVERY IN 15 MINUTES','Довезёт что угодно и куда угодно. Кроме вашего талона.','Delivers anything anywhere. Except your ticket.','#fbe9c6'],
 ['intern','intern','Стажёрка Министерства','Ministry intern','ПЕРВЫЙ ДЕНЬ','FIRST DAY','Выдала сорок талонов. Все сорок на своё имя.','Issued forty tickets. All forty in her own name.','#dde3f5'],
 ['astro','astro','Звездочёт-синоптик','Stargazer forecaster','ПРОГНОЗ НЕТОЧЕН','FORECAST UNRELIABLE','По звёздам ваша очередь подойдёт в четверг. Какой, не уточняет.','The stars say your turn comes on Thursday. Which Thursday, unclear.','#dfe0f2'],
 ['dragon','dragon','Драконоводка','Dragon keeper','ОГНЕТУШИТЕЛЬ С СОБОЙ','BRINGS AN EXTINGUISHER','Пришла с драконом. Дракон чихнул, и она теперь первая.','Came with a dragon. The dragon sneezed, now she is first.','#f6e0d0'],
 ['herb','herb','Травник с дачи','Allotment herbalist','ГРЯДКИ ЖДУТ','THE GARDEN IS WAITING','Принёс мандрагору в горшке. Кричит громче всей очереди.','Brought a mandrake in a pot. It screams louder than the whole queue.','#e2eedb'],
 ['blogger','blogger','Маг-блогер','Wizard blogger','ВЕДЁТ ЭФИР','LIVE NOW','Снимает сторис из очереди. Зрителей больше, чем людей впереди.','Filming stories from the queue. More viewers than people ahead.','#f8dde6'],
 ['abacus','abacus','Бухгалтер-нумеролог','Numerologist accountant','ДЕБЕТ С КРЕДИТОМ','DEBIT MEETS CREDIT','Посчитала очередь по нумерологии. Вышло 147 миллионов и ещё чуть-чуть.','Counted the queue by numerology. Got 147 million and a bit.','#eadff0'],
 ['dj','dj','Диджей-заклинатель','DJ spellcaster','БИТ ДЛЯ ОЧЕРЕДИ','A BEAT FOR THE QUEUE','Ставит музыку, чтобы очередь двигалась. Очередь танцует, но стоит.','Plays music to keep the queue moving. The queue dances but stays put.','#e4e0f4']
];
var NWI=[];
NW.forEach(function(r){NWI.push(GR.HEROES.length);GR.HEROES.push({id:'mgo_'+r[0],mg:r[1],name:r[2],badge:r[4],joke:r[6],bg:r[8],skin:'#000',body:'#000'});});
if(EN&&root.GRI&&root.GRI.add){var NWD={'Новенькие':'Newcomers'};NW.forEach(function(r){NWD[r[2]]=r[3];NWD[r[4]]=r[5];NWD[r[6]]=r[7];});root.GRI.add(NWD);}
if(GR.HERO_GROUPS)GR.HERO_GROUPS.push([EN?'Newcomers':'Новенькие',NWI]);

var MR=[['Сова принесла квитанцию за ЖКХ','An owl brought a utility bill'],['Палочку не пропустили на рамке','Security would not let my wand through'],['Шляпа отправила не на тот факультет','The Hat sorted me into the wrong house'],['Потерял письмо из школы магии','Lost my letter from the school of magic'],['Камин подключили к соседям','My fireplace got connected to the neighbours'],['Метлу увезли на штрафстоянку','My broom was towed to the impound lot'],['Сливочное пиво подорожало к Новому году','Butterbeer went up for New Year'],['Домовик ушёл на больничный','My house-elf is on sick leave'],['Я только спросить, но заклинанием','Just a question, but by spell'],['Нюхль утащил зарплату','A niffler took my salary'],['Застрял на движущейся лестнице','Stuck on a moving staircase'],['Конфундус в маршрутке','Confunded on the minibus'],['Дементор в лифте','A dementor in the lift'],['Разбежался в стену не на том вокзале','Ran at the wall at the wrong station']];
if(GR.REASONS){GR.REASONS.length=0;MR.forEach(function(r){GR.REASONS.push(r[0]);});}
var MQ=[['Ваш номер скоро объявит Шляпа. Если не уснёт.','The Hat will call your number soon. Unless it dozes off.'],['Перед вами только кот-анимаг. Он только спросить.','Only the animagus cat is ahead of you. Just a question.'],['Очередь движется со скоростью улитки из оранжереи.','The queue moves at the speed of a greenhouse snail.'],['Сова с вашим талоном уже вылетела. Кажется.','The owl with your ticket has left. Probably.'],['Пожалуйста, не трансгрессируйте без очереди.','Please do not apparate past the queue.']];
if(GR.QUOTES){GR.QUOTES.length=0;MQ.forEach(function(r){GR.QUOTES.push(r[0]);});}
var MW=[['до полнолуния','until the full moon'],['∞ дней','∞ days'],['7 курсов','7 school years'],['до матча по квиддичу','until the Quidditch match'],['после обеда Шляпы','after the Hat\u2019s lunch'],['три кубка огня','three goblets of fire']];
if(GR.WAITS){GR.WAITS.length=0;MW.forEach(function(r){GR.WAITS.push(r[0]);});}
var MT=[['Уважаемые волшебники! Шляпа № 2 работает с 9:00 до 9:05','Dear wizards! Hat No. 2 works from 9:00 to 9:05'],['Просьба не занимать очередь за котом-анимагом, он только спросить','Please do not queue behind the animagus cat, he only has a question'],['Совы в зал ожидания не допускаются','No owls in the waiting hall'],['Мётлы паркуются у входа. За превышение скорости штраф 10 галлеонов','Park brooms at the entrance. Speeding fine: 10 galleons'],['Трансгрессия в зале ожидания запрещена','No apparating in the waiting hall'],['Зелья проносить нельзя, кроме сливочного пива','No potions allowed, except butterbeer'],['Мантии-невидимки сдайте в гардероб: очередь вас всё равно видит','Hand invisibility cloaks to the cloakroom: the queue sees you anyway'],['Шляпа обедает. Пожалуйста, не надевайте её сами','The Hat is at lunch. Please do not put it on yourself'],['Платформа 9¾ временно в белом списке','Platform 9¾ is temporarily whitelisted'],['Дементоры обслуживаются вне очереди. Это не ошибка','Dementors are served out of turn. This is not a mistake'],['Тот-Кого-Нельзя-Называть правит с 2000 года, имя на табло не выводится в целях вашего спокойствия','He-Who-Must-Not-Be-Named has ruled since 2000; his name is not shown for your peace of mind'],['Голосование за Азкабан ниже, сова донесёт ваш голос','The Azkaban vote is below, an owl will carry your vote']];
function mgTicker(){var el=document.getElementById('ticker');if(!el||el.children.length<2)return;var en=root.GRI&&GRI.lang==='en';var txt=MT.map(function(r){return en?r[1]:r[0];}).join('   ·   ')+'   ·   ';el.setAttribute('data-noi18n','');el.children[0].textContent=txt;el.children[1].textContent=txt;var w=el.children[0].offsetWidth;if(w)el.style.setProperty('--tick-d',Math.max(20,w/70)+'s');}
function mgTk(){[0,400,1500,4000].forEach(function(t){setTimeout(mgTicker,t);});}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mgTk);else mgTk();
if(EN&&root.GRI&&root.GRI.add){var D={'Найти место: Нора, Азкабан…':'Find a place: Burrow, Azkaban…'};MR.concat(MQ,MW).forEach(function(r){D[r[0]]=r[1];});root.GRI.add(D);}

if(EN&&root.GRI&&root.GRI.add)root.GRI.add({
 'Бабушка-ведьма на метле':'Granny witch on a broomstick','Прилетела за час до открытия. Заняла очередь себе и метле.':'Flew in an hour before opening. Saved places for herself and the broom.',
 'Кот-анимаг из МФЦ':'Animagus Service Center cat','Днём кот, вечером инспектор. Я только спросить, четвёртый век.':'A cat by day, an inspector by night. Just a quick question, fourth century now.',
 'Домовик из ЖЭКа':'House-elf from the housing office','ЗАЯВКА № 4512':'REQUEST No. 4512','Починил трубу без заявки. Теперь стоит в очереди за заявкой.':'Fixed the pipe without a request. Now queuing for the request.',
 'Сова-почтальон':'Owl letter carrier','ДОСТАВКА 3–5 ДНЕЙ':'DELIVERY 3–5 DAYS','Разнесла 600 писем. Своё письмо потеряла.':'Delivered 600 letters. Lost her own.',
 'Гоблин-кассир':'Goblin cashier','КУРС НЕ ВАШ':'NOT YOUR RATE','Меняет галлеоны по курсу ЦБ плюс сорок процентов.':'Exchanges galleons at the central bank rate plus forty percent.',
 'Призрак окна № 3':'Ghost of Window No. 3','ЖДЁТ С 1998':'WAITING SINCE 1998','Не дождался справку и остался ждать насовсем.':'Never got his certificate and stayed to wait forever.',
 'Тролль-охранник':'Troll security guard','ВХОД ПО ПАРОЛЮ':'PASSWORD ONLY','Пропускает только по паролю. Пароль не знает никто, включая его.':'Lets in by password only. Nobody knows the password, including him.',
 'Зельевар из аптеки':'Pharmacy potion maker','БЕЗ РЕЦЕПТА НЕЛЬЗЯ':'PRESCRIPTION ONLY','Сварил зелье от очередей. Очередь за зельем три года.':'Brewed a potion against queues. The queue for it is three years long.',
 'Тот-Кого-Нельзя-Называть':'He-Who-Must-Not-Be-Named','ИМЯ СКРЫТО':'NAME HIDDEN','В очередь не встаёт. Его дело у Визенгамота: голосуйте за Азкабан.':'Does not queue. His case is with the Wizengamot: vote for Azkaban.',
 'Волшебные':'Wizarding'
});

/* ---------- рисунки (поле 100×100) ---------- */
function P(g,pts,c){g.beginPath();pts.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);});g.closePath();g.fillStyle=c;g.fill();}
function C(g,x,y,r,c){g.beginPath();g.arc(x,y,r,0,7);g.fillStyle=c;g.fill();}
function E(g,x,y,rx,ry,c,rot){g.beginPath();g.ellipse(x,y,rx,ry,rot||0,0,7);g.fillStyle=c;g.fill();}
function R(g,x,y,w,h,c,r){g.beginPath();g.roundRect(x,y,w,h,r||0);g.fillStyle=c;g.fill();}
function L(g,pts,c,w){g.beginPath();pts.forEach(function(p,i){i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]);});g.strokeStyle=c;g.lineWidth=w||1.6;g.lineCap='round';g.lineJoin='round';g.stroke();}
function body(g,c,c2){g.beginPath();g.moveTo(12,102);g.bezierCurveTo(12,78,28,70,50,70);g.bezierCurveTo(72,70,88,78,88,102);g.closePath();g.fillStyle=c;g.fill();if(c2){P(g,[[44,70],[56,70],[52,102],[48,102]],c2);}}
function face(g,skin,eyes,mouth,x,y){x=x||50;y=y||46;C(g,x,y,21,skin);var ink='#2a2230';
  if(eyes!=='none'){C(g,x-8,y-2,2.6,ink);C(g,x+8,y-2,2.6,ink);}
  E(g,x-14,y+6,4,2.4,'#f29a9a55');E(g,x+14,y+6,4,2.4,'#f29a9a55');
  g.strokeStyle=ink;g.lineWidth=1.8;g.lineCap='round';g.beginPath();
  if(mouth==='smile'){g.arc(x,y+9,6,Math.PI*.2,Math.PI*.8);g.stroke();}else if(mouth==='o'){E(g,x,y+12,2.6,3.2,ink);}else{g.moveTo(x-5,y+12);g.lineTo(x+5,y+12);g.stroke();}}
function wizhat(g,x,y,w,h,c,band){P(g,[[x-w,y],[x+w,y],[x+w*.2,y-h],[x+w*.55,y-h*1.08]],c);E(g,x,y,w*1.45,w*.32,c);if(band)R(g,x-w*.92,y-5,w*1.84,4,band,1);}
var ICON={
 letter:function(g,a){R(g,24,34,52,36,'#f6efdc',3);P(g,[[24,34],[76,34],[50,56]],'#e9dfc4');L(g,[[24,34],[50,56],[76,34]],'#c9b98f',1.4);C(g,50,56,7,a);C(g,50,56,3.4,'#e8c25a');},
 book:function(g,a){R(g,26,30,48,42,a,3);R(g,30,33,40,36,'#f6efdc',2);L(g,[[50,33],[50,69]],'#c9b98f',1.4);for(var i=0;i<4;i++){L(g,[[34,40+i*7],[46,40+i*7]],'#b8ad98',1.2);L(g,[[54,40+i*7],[66,40+i*7]],'#b8ad98',1.2);}},
 tape:function(g,a){g.save();g.translate(50,52);g.rotate(-.7);R(g,-3,-30,6,60,'#6b4423',2);R(g,-5,-6,10,12,'#e8e0b8',1);L(g,[[-5,-3],[5,-1]],'#c9b98f',1);L(g,[[-5,2],[5,4]],'#c9b98f',1);g.restore();C(g,30,30,2,'#ffe27a');C(g,26,36,1.4,'#ffe27a');},
 scroll:function(g,a){R(g,28,28,44,48,'#f6efdc',2);E(g,50,28,24,4,'#e2d6b6');E(g,50,76,24,4,'#e2d6b6');for(var i=0;i<5;i++)L(g,[[34,38+i*7],[66-(i%2)*8,38+i*7]],'#9aa4b4',1.3);C(g,62,68,5,a);},
 hourglass:function(g,a){R(g,32,26,36,4,a,1);R(g,32,74,36,4,a,1);P(g,[[36,30],[64,30],[52,52],[64,74],[36,74],[48,52]],'#f6efdc');P(g,[[40,34],[60,34],[50,48]],'#e8c25a');P(g,[[42,72],[58,72],[50,62]],'#e8c25a');},
 cauldron:function(g,a){E(g,50,58,22,16,'#2a2a30');R(g,26,44,48,6,'#3a3a44',3);E(g,50,46,20,4,'#5ad17a');for(var i=0;i<3;i++)C(g,42+i*8,38-i*3,3-i*.5,'#7ae09a');R(g,34,72,4,6,'#2a2a30');R(g,62,72,4,6,'#2a2a30');},
 egg:function(g,a){E(g,50,56,16,21,'#b8c8a0');E(g,44,50,3,4,'#8aa070');E(g,56,60,3.5,4.5,'#8aa070');E(g,50,44,2.5,3,'#8aa070');L(g,[[42,52],[46,56],[44,60]],'#3a4a2a',1.2);P(g,[[30,78],[70,78],[64,70],[36,70]],'#c99a5a');},
 sock:function(g,a){g.beginPath();g.moveTo(44,28);g.lineTo(60,28);g.lineTo(60,58);g.quadraticCurveTo(60,72,46,72);g.lineTo(34,72);g.quadraticCurveTo(26,66,34,60);g.lineTo(44,56);g.closePath();g.fillStyle='#f4f1e6';g.fill();R(g,44,28,16,6,a,1);R(g,44,40,16,3,a);},
 mag:function(g,a){g.save();g.translate(50,52);g.rotate(Math.PI);R(g,-22,-26,44,52,'#f6efdc',2);R(g,-22,-26,44,12,a,2);g.fillStyle='#fff';g.font='900 7px Arial';g.textAlign='center';g.fillText('ЖУРНАЛ',0,-18);for(var i=0;i<4;i++)L(g,[[-16,-6+i*7],[16,-6+i*7]],'#9aa4b4',1.2);g.restore();},
 orb:function(g,a){C(g,50,50,18,'#e8eef8');g.save();g.globalAlpha=.75;C(g,50,52,13,'#e04a4a');g.restore();C(g,44,44,4,'#ffffffcc');R(g,40,68,20,6,'#c8a24a',2);},
 teacup:function(g,a){E(g,50,72,24,5,'#e8e2d6');P(g,[[30,46],[70,46],[64,70],[36,70]],'#f6efdc');E(g,50,46,20,4,'#8a5a30');L(g,[[70,52],[78,54],[76,62],[66,62]],'#f6efdc',3);for(var i=0;i<3;i++)L(g,[[44+i*6,40],[46+i*6,32],[44+i*6,26]],'#ffffffaa',1.4);R(g,34,56,32,4,a);}
};
var DRAW={
 witch:function(g){L(g,[[8,96],[92,58]],'#7a5230',4);for(var i=0;i<7;i++)L(g,[[86,60],[98,52+i*2.6]],'#c99a4a',1.6);
  body(g,'#5a3a8a','#3e2766');face(g,'#f1c7a8','eyes','smile');
  g.strokeStyle='#2b2f3a';g.lineWidth=1.6;g.beginPath();g.arc(42,44,6,0,7);g.moveTo(64,44);g.arc(58,44,6,0,7);g.moveTo(48,44);g.lineTo(52,44);g.stroke();
  P(g,[[28,40],[24,64],[34,58]],'#d9d4cf');P(g,[[72,40],[76,64],[66,58]],'#d9d4cf');
  wizhat(g,50,30,20,30,'#2a2140','#c9a24a');R(g,46,24,8,6,'#e8c25a',1);R(g,48.5,25.5,3,3,'#2a2140',.5);},
 cat:function(g){body(g,'#5d5f86','#45476a');var sk='#8f8f9c';
  P(g,[[29,34],[33,12],[45,28]],sk);P(g,[[71,34],[67,12],[55,28]],sk);P(g,[[33,28],[35,18],[41,26]],'#f2b7c5');P(g,[[67,28],[65,18],[59,26]],'#f2b7c5');
  C(g,50,46,21,sk);E(g,50,54,10,7,'#d6d6de');E(g,42,43,3,4,'#f7e27a');E(g,58,43,3,4,'#f7e27a');R(g,41.4,40,1.2,6,'#2a2230',.6);R(g,57.4,40,1.2,6,'#2a2230',.6);
  P(g,[[47.5,51],[52.5,51],[50,53.5]],'#e48aa0');L(g,[[46,56],[48,58.5],[50,56],[52,58.5],[54,56]],'#2a2230',1.4);
  L(g,[[38,53],[27,51]],'#ffffffcc',.9);L(g,[[38,56],[27,57]],'#ffffffcc',.9);L(g,[[62,53],[73,51]],'#ffffffcc',.9);L(g,[[62,56],[73,57]],'#ffffffcc',.9);
  wizhat(g,58,27,9,16,'#3b2d6a','#c9a24a');
  R(g,70,74,4,22,'#6b4423',1.5);for(var j=0;j<3;j++)C(g,72+Math.cos(j*2.1)*6,70+Math.sin(j*2.1)*6,1.3,'#ffe27a');},
 elf:function(g){P(g,[[20,102],[24,74],[50,68],[76,74],[80,102]],'#d8cfbf');L(g,[[30,82],[70,82]],'#b8ad98',1.2);L(g,[[34,92],[66,92]],'#b8ad98',1.2);
  var sk='#c9b48c';P(g,[[32,42],[4,30],[30,52]],sk);P(g,[[68,42],[96,30],[70,52]],sk);P(g,[[28,42],[10,33],[28,48]],'#d9a3a3');P(g,[[72,42],[90,33],[72,48]],'#d9a3a3');
  C(g,50,46,20,sk);E(g,42,43,5.5,6.5,'#ffffff');E(g,58,43,5.5,6.5,'#ffffff');C(g,42,44,3.4,'#3b6a3a');C(g,58,44,3.4,'#3b6a3a');C(g,42,44,1.6,'#111');C(g,58,44,1.6,'#111');
  E(g,50,52,2.6,4,'#b39a72');L(g,[[44,59],[50,61],[56,59]],'#2a2230',1.6);
  R(g,70,76,5,18,'#8a95a6',1.5);C(g,72.5,74,5,'#8a95a6');C(g,72.5,74,2.4,'#dcefe0');},
 owl:function(g){body(g,'#2f4f86','#25406e');R(g,58,74,24,18,'#c99a5a',3);R(g,58,74,24,5,'#a87d44',2);R(g,62,80,14,9,'#fff6e0',1);
  var sk='#f4f2ee';E(g,50,46,22,21,sk);E(g,42,44,9,9.5,'#ece6da');E(g,58,44,9,9.5,'#ece6da');
  [42,58].forEach(function(x){C(g,x,44,5.2,'#f2b233');C(g,x,44,2.8,'#1a1410');C(g,x+1.2,42.8,1,'#fff');});P(g,[[47,50],[53,50],[50,56]],'#3a3026');
  P(g,[[30,30],[36,22],[40,32]],sk);P(g,[[70,30],[64,22],[60,32]],sk);
  R(g,34,20,32,8,'#2f4f86',3);R(g,30,26,40,4,'#25406e',2);C(g,50,23,2.4,'#e8c25a');},
 goblin:function(g){body(g,'#2c3a2e','#c9a24a');var sk='#9db08a';P(g,[[32,40],[10,30],[30,52]],sk);P(g,[[68,40],[90,30],[70,52]],sk);
  C(g,50,46,20,sk);C(g,42,42,2.4,'#1a1a1a');C(g,58,42,2.4,'#1a1a1a');L(g,[[36,37],[46,39]],'#5a6a4a',1.6);L(g,[[64,37],[54,39]],'#5a6a4a',1.6);
  P(g,[[49,44],[54,44],[58,54],[50,52]],'#8a9c76');L(g,[[42,58],[50,56],[58,58]],'#2a2230',1.6);
  g.strokeStyle='#c9a24a';g.lineWidth=1.3;g.beginPath();g.arc(42,42,5,0,7);g.moveTo(63,42);g.arc(58,42,5,0,7);g.stroke();
  R(g,34,22,32,6,'#1f241f',2);R(g,40,10,20,14,'#1f241f',2);
  for(var i=0;i<4;i++){E(g,78,94-i*4,8,2.6,'#e6b93c');E(g,78,93.2-i*4,8,2.2,'#f6d36a');}},
 ghost:function(g){g.save();g.globalAlpha=.85;g.beginPath();g.moveTo(22,102);g.lineTo(22,54);g.bezierCurveTo(22,22,78,22,78,54);g.lineTo(78,102);
  for(var i=0;i<4;i++)g.quadraticCurveTo(72-i*14,94,64-i*14,102);g.closePath();g.fillStyle='#f4f8ff';g.fill();g.restore();
  E(g,40,48,4.2,5.4,'#3a4a6a');E(g,60,48,4.2,5.4,'#3a4a6a');E(g,50,62,4,5,'#3a4a6a');
  R(g,62,70,22,26,'#ffffff',2);g.strokeStyle='#b7c3d6';g.lineWidth=1;for(var j=0;j<4;j++){g.beginPath();g.moveTo(65,76+j*5);g.lineTo(81,76+j*5);g.stroke();}
  g.fillStyle='#c9252c';g.font='700 5px Arial';g.textAlign='center';g.fillText('СПРАВКА',73,93);},
 troll:function(g){body(g,'#3d4656','#2c3442');var sk='#9aa39a';C(g,50,48,24,sk);E(g,50,30,20,8,'#8a938a');
  C(g,42,46,2.2,'#1a1a1a');C(g,58,46,2.2,'#1a1a1a');L(g,[[37,41],[47,43]],'#5a625a',2);L(g,[[63,41],[53,43]],'#5a625a',2);
  E(g,50,54,5,4,'#868f86');R(g,40,61,20,4,'#5a625a',2);P(g,[[43,61],[45,57],[47,61]],'#f4f0e0');P(g,[[53,61],[55,57],[57,61]],'#f4f0e0');
  R(g,30,22,40,9,'#2c3442',3);R(g,26,29,48,4,'#1f2530',2);R(g,40,23,20,6,'#c9a24a',1);g.fillStyle='#1f2530';g.font='800 4.6px Arial';g.textAlign='center';g.fillText('ОХРАНА',50,27.8);
  g.save();g.translate(80,86);g.rotate(-.5);R(g,-4,-24,8,30,'#6b4a2a',4);C(g,0,-24,7,'#7a5634');g.restore();},
 potion:function(g){body(g,'#f2f6f4','#dfe8e4');R(g,30,80,8,8,'#2f9a5a',1);R(g,32.8,81.5,2.4,5,'#fff');R(g,31.5,82.8,5,2.4,'#fff');face(g,'#f0c7a6','eyes','smile');
  for(var k=0;k<7;k++)C(g,[30,70,34,66,50,28,72][k],[40,40,28,28,22,52,52][k],[11,11,11,11,13,8,8][k],'#b9b4ae');g.beginPath();g.moveTo(29,42);g.bezierCurveTo(28,18,72,18,71,42);g.bezierCurveTo(66,28,40,26,29,42);g.fillStyle='#b9b4ae';g.fill();
  g.strokeStyle='#2b2f3a';g.lineWidth=1.5;g.beginPath();g.arc(42,44,5.5,0,7);g.moveTo(63.5,44);g.arc(58,44,5.5,0,7);g.moveTo(47.5,44);g.lineTo(52.5,44);g.stroke();
  E(g,74,90,15,9,'#2a2a2a');E(g,74,82,15,4,'#3a3a3a');E(g,74,82,12,3,'#5fd38a');
  for(var i=0;i<4;i++)C(g,68+i*4,76-i*3,1.6+i*.4,'#8ff0b5aa');R(g,60,94,6,6,'#d9813a',1);R(g,82,94,6,6,'#d9813a',1);},
 courier:function(g){R(g,12,50,32,32,'#f2b630',4);R(g,12,50,32,6,'#d9962a',3);P(g,[[28,60],[30.5,66],[37,66],[32,70],[34,77],[28,73],[22,77],[24,70],[19,66],[25.5,66]],'#fff6d8');
  body(g,'#2f8a5a','#f2b630');L(g,[[30,80],[30,102]],'#d9962a',4);
  face(g,'#f0c4a0','eyes','smile');E(g,50,26,21,9,'#e2382d');R(g,29,24,42,7,'#e2382d',3);E(g,64,31,15,3.6,'#b82820');R(g,44,18,12,5,'#ffffff',2);
  L(g,[[62,102],[96,66]],'#7a5230',3.6);for(var i=0;i<6;i++)L(g,[[92,70],[100,62+i*2.6]],'#c99a4a',1.5);},
 intern:function(g){E(g,50,52,26,30,'#4a2e22');L(g,[[70,60],[76,74],[72,88]],'#4a2e22',6);C(g,72,90,3,'#e2382d');
  body(g,'#3b4f8a','#2c3c6c');R(g,58,80,12,8,'#ffffff',1.5);R(g,60,82,8,1.4,'#3b4f8a');R(g,60,85,6,1.4,'#3b4f8a');
  face(g,'#f3cfb3','eyes','smile');P(g,[[29,40],[34,24],[50,22],[66,24],[71,40],[60,30],[44,32]],'#4a2e22');
  C(g,64,30,3.4,'#e8c25a');C(g,64,30,1.4,'#e2382d');
  R(g,20,74,8,14,'#6b4423',2);R(g,15,86,18,8,'#c8302a',2);R(g,15,92,18,3,'#8e1f24',1);},
 astro:function(g){body(g,'#24306a','#e8c25a');face(g,'#e9bf98','eyes','o');
  wizhat(g,48,30,22,30,'#24306a','#e8c25a');[[40,14],[52,6],[46,22],[58,18],[36,24]].forEach(function(d,i){C(g,d[0],d[1],i%2?1.4:2,'#ffe27a');});
  g.save();g.translate(78,74);g.rotate(-.85);R(g,-4,-26,8,40,'#c9a24a',3);R(g,-5.5,-28,11,6,'#a87d44',2);R(g,-3,12,6,8,'#7a5230',2);g.restore();
  for(var k=0;k<3;k++)C(g,[86,94,90][k],[30,40,22][k],1.4,'#ffe27a');},
 dragon:function(g){body(g,'#7a4a2a','#5a3418');
  face(g,'#f5d0b5','eyes','smile');for(var f=0;f<5;f++)C(g,[38,41,59,62,44][f],[52,55,52,55,53][f],.9,'#c97a4a');
  P(g,[[28,40],[30,24],[38,30],[42,18],[50,26],[58,16],[62,28],[70,22],[72,40],[60,32],[40,32]],'#e8662a');
  R(g,32,30,36,6,'#3a3a3a',3);C(g,41,33,4.6,'#7ac8e8');C(g,59,33,4.6,'#7ac8e8');C(g,41,33,2,'#ffffffaa');C(g,59,33,2,'#ffffffaa');
  P(g,[[70,72],[86,58],[84,74]],'#3f9a5a');P(g,[[74,74],[94,70],[86,82]],'#2f7a46');C(g,80,68,8,'#4fb46a');C(g,83,66,1.8,'#1a1a1a');C(g,83.5,65.5,.6,'#fff');
  P(g,[[77,61],[79,55],[81,61]],'#e8c25a');P(g,[[87,70],[96,68],[88,73]],'#ff9a3a');P(g,[[96,68],[100,66],[97,70]],'#ffd84a');},
 herb:function(g){body(g,'#5a7a4a','#3e5a32');for(var i=0;i<4;i++){L(g,[[22+i*16,76],[22+i*16,102]],'#46633a',2);}
  face(g,'#e8b996','eyes','line');E(g,43,55,8,3.4,'#f2f2f2',-.2);E(g,57,55,8,3.4,'#f2f2f2',.2);L(g,[[36,38],[46,40]],'#d8d8d8',2.2);L(g,[[64,38],[54,40]],'#d8d8d8',2.2);
  E(g,50,29,22,8,'#6b6f5a');R(g,29,26,42,6,'#6b6f5a',3);E(g,50,33,24,3.4,'#585c48');
  P(g,[[66,82],[90,82],[86,102],[70,102]],'#b8653a');R(g,64,79,28,5,'#9a5230',2);
  E(g,72,66,4,9,'#4fa05a',-.5);E(g,84,64,4,10,'#3f8a4a',.5);E(g,78,62,3.4,11,'#5fb46a');C(g,78,76,5,'#d8b88a');C(g,76.3,75,1,'#2a2230');C(g,79.7,75,1,'#2a2230');E(g,78,78.4,1.4,1.8,'#2a2230');},
 blogger:function(g){body(g,'#ff5d8f','#e0457a');E(g,50,46,27,27,'#ff5d8f');L(g,[[44,72],[42,86]],'#ffffff',1.4);L(g,[[56,72],[58,86]],'#ffffff',1.4);
  face(g,'#c98e6a','eyes','smile');for(var j=0;j<7;j++)C(g,34+j*5.3,30-Math.sin(j/6*3.14)*4,5,'#1f1a1a');
  R(g,66,62,18,30,'#1f2330',3);R(g,68,65,14,22,'#7a6ad8',1.5);C(g,75,68,1.6,'#ff3a3a');P(g,[[72,74],[72,82],[79,78]],'#ffffff');
  [[22,32],[16,46],[24,58]].forEach(function(d){C(g,d[0],d[1],2.2,'#ff8ab0');});},
 abacus:function(g){body(g,'#8a5a8a','#6a3e6a');C(g,50,22,10,'#c9b89a');E(g,50,30,22,10,'#c9b89a');
  face(g,'#f1cdb4','none','smile');C(g,42,44,2.2,'#2a2230');C(g,58,44,2.2,'#2a2230');
  g.strokeStyle='#8a6a3a';g.lineWidth=1.6;g.beginPath();g.rect(35,39,13,9);g.rect(52,39,13,9);g.moveTo(48,43);g.lineTo(52,43);g.stroke();
  R(g,18,78,64,22,'#7a5230',3);R(g,21,81,58,16,'#f3e6c8',2);
  for(var r=0;r<3;r++){L(g,[[21,85+r*5],[79,85+r*5]],'#7a5230',1);for(var b=0;b<5;b++)C(g,26+b*7+(r==1?14:0),85+r*5,2.2,['#d9534a','#3a8ad9','#e8b43a'][r]);}},
 dj:function(g){body(g,'#1f1f2a','#1f1f2a');C(g,50,86,7,'#ffe27a');C(g,53,84,6,'#1f1f2a');
  for(var j=0;j<9;j++)C(g,30+j*5,28-Math.sin(j/8*3.14)*6,7,'#2a1a14');
  face(g,'#a06a4a','none','smile');R(g,36,39,12,7,'#1a1a1a',3);R(g,52,39,12,7,'#1a1a1a',3);L(g,[[48,41],[52,41]],'#1a1a1a',1.6);
  g.strokeStyle='#e8e8f0';g.lineWidth=4;g.beginPath();g.arc(50,46,25,Math.PI*1.08,Math.PI*1.92);g.stroke();
  R(g,21,38,9,16,'#e2382d',4);R(g,70,38,9,16,'#e2382d',4);
  g.strokeStyle='#7a6ad8';g.lineWidth=1.6;g.beginPath();g.arc(84,46,6,-.9,.9);g.stroke();g.beginPath();g.arc(84,46,11,-.9,.9);g.stroke();g.beginPath();g.arc(16,46,6,Math.PI-.9,Math.PI+.9);g.stroke();},
 t_kvit:function(g){body(g,'#6a4a2e','#4e3420');R(g,62,76,26,22,'#f6efdc',2);for(var i=0;i<4;i++)L(g,[[66,82+i*4],[84,82+i*4]],'#b8ad98',1.2);R(g,60,73,26,22,'#fbf6e8',2);for(var j=0;j<4;j++)L(g,[[64,79+j*4],[82,79+j*4]],'#b8ad98',1.2);
  face(g,'#efc8a6','eyes','line');E(g,50,28,17,7,'#efc8a6');E(g,40,55,10,4,'#9a9a9a',-.25);E(g,60,55,10,4,'#9a9a9a',.25);
  g.strokeStyle='#c9a24a';g.lineWidth=1.6;g.beginPath();g.arc(58,44,6,0,7);g.stroke();L(g,[[63,48],[66,60]],'#c9a24a',1);E(g,29,47,3,5,'#e4b896');E(g,71,47,3,5,'#e4b896');},
 t_shtamp:function(g){E(g,50,18,13,15,'#7a3fa0');C(g,50,30,18,'#7a3fa0');body(g,'#3a2a5a','#c9a24a');face(g,'#f3d1bd','none','smile');
  g.strokeStyle='#2a2230';g.lineWidth=1.6;P(g,[[34,40],[47,41],[46,47],[36,47]],'#2a2230');P(g,[[66,40],[53,41],[54,47],[64,47]],'#2a2230');P(g,[[36,41.5],[45.5,42.5],[44.8,45.6],[37.5,45.6]],'#e6dcf7');P(g,[[64,41.5],[54.5,42.5],[55.2,45.6],[62.5,45.6]],'#e6dcf7');
  C(g,41,44,1.6,'#2a2230');C(g,59,44,1.6,'#2a2230');E(g,50,56,4,2.2,'#d8304a');
  R(g,16,78,10,12,'#6b4423',2);C(g,21,76,5,'#6b4423');R(g,12,88,18,8,'#c8302a',2);R(g,13,95,16,2.5,'#8e1f24',1);},
 t_ocher:function(g){body(g,'#2f4a5a','#244050');for(var i=0;i<5;i++){R(g,30+i*0,72+i*6,40,3,i%2?'#e8762a':'#2fa0a0');}
  E(g,50,44,17,23,'#e9c3a0');C(g,43,41,2.3,'#2a2230');C(g,57,41,2.3,'#2a2230');P(g,[[49,43],[52,43],[56,55],[49,54]],'#d9a882');L(g,[[44,60],[56,60]],'#2a2230',1.6);
  P(g,[[33,30],[38,16],[50,13],[62,16],[67,30],[58,24],[42,24]],'#3a3a44');
  R(g,72,74,14,4,'#c9a24a',1);R(g,72,92,14,4,'#c9a24a',1);P(g,[[74,78],[84,78],[79,85]],'#ffe27a');P(g,[[74,92],[84,92],[79,86]],'#e9c080');},
 t_vatr:function(g){body(g,'#e8e2d6','#d0c8b8');E(g,50,96,30,12,'#c94a4a');face(g,'#f5c9a8','eyes','smile');E(g,36,52,5,3,'#f08a8a88');E(g,64,52,5,3,'#f08a8a88');
  wizhat(g,50,30,22,22,'#ffffff','#c94a4a');R(g,20,62,4,30,'#9aa0aa',2);E(g,22,62,8,5,'#9aa0aa');for(var k=0;k<3;k++)C(g,[18,24,28][k],[52,48,54][k],2,'#ffffffaa');},
 t_metl:function(g){L(g,[[86,100],[60,40]],'#7a5230',3.6);for(var i=0;i<7;i++)L(g,[[61,42],[54+i*2.4,28]],'#c99a4a',1.6);
  body(g,'#5a5a4a','#3e3e32');face(g,'#e4b48e','eyes','line');for(var d=0;d<18;d++)C(g,36+Math.random()*28,54+Math.random()*10,.6,'#7a6a5a');
  E(g,50,29,22,8,'#4a4a3e');R(g,29,26,42,6,'#4a4a3e',3);E(g,38,33,16,3.4,'#3a3a30');
  g.strokeStyle='#c9a24a';g.lineWidth=1.6;g.beginPath();g.arc(30,86,5,0,7);g.stroke();R(g,33,88,2,8,'#c9a24a',1);R(g,26,90,2,7,'#c9a24a',1);},
 t_tish:function(g){body(g,'#7a5a8a','#5a3e6a');E(g,50,40,25,22,'#c8c8d0');face(g,'#f1d2bd','none','o');P(g,[[29,34],[36,20],[50,18],[64,20],[71,34],[60,28],[40,28]],'#c8c8d0');
  g.strokeStyle='#4a3a2a';g.lineWidth=1.6;g.beginPath();g.rect(35,39,12,9);g.rect(53,39,12,9);g.moveTo(47,43);g.lineTo(53,43);g.stroke();C(g,41,44,1.8,'#2a2230');C(g,59,44,1.8,'#2a2230');
  R(g,48,50,4,18,'#f1d2bd',2);C(g,50,66,4,'#f1d2bd');R(g,66,78,20,16,'#8e1f24',2);R(g,68,80,16,12,'#f6efdc',1);},
 s_vasya:function(g){body(g,'#2f6a9a','#e8c25a');face(g,'#f4cfae','eyes','smile');R(g,48,55,3,3,'#ffffff');R(g,51.5,55,3,3,'#2a2230');
  for(var i=0;i<7;i++)P(g,[[30+i*6.5,32],[33+i*6.5,16-((i%2)*4)],[37+i*6.5,32]],'#f2d36a');E(g,50,30,20,6,'#f2d36a');
  L(g,[[70,96],[90,66]],'#6b4423',3);C(g,91,64,4,'#ffe27a');for(var k=0;k<5;k++)C(g,91+Math.cos(k*1.3)*8,64+Math.sin(k*1.3)*8,1.4,'#ffe27a');},
 s_liza:function(g){body(g,'#3b4f8a','#e2382d');C(g,25,48,7,'#1f1a1a');C(g,75,48,7,'#1f1a1a');L(g,[[25,54],[22,66]],'#1f1a1a',4);L(g,[[75,54],[78,66]],'#1f1a1a',4);C(g,25,50,2.4,'#e2382d');C(g,75,50,2.4,'#e2382d');
  face(g,'#f3d6c0','eyes','smile');P(g,[[29,40],[33,26],[50,22],[67,26],[71,40],[62,32],[50,30],[38,32]],'#1f1a1a');L(g,[[45,57],[55,57]],'#9aa8b8',1.4);
  R(g,62,80,26,6,'#2f7a46',1);R(g,64,74,24,6,'#c8302a',1);R(g,63,68,24,6,'#3a6ad9',1);},
 s_timur:function(g){body(g,'#2c5a3a','#1f4229');face(g,'#d9a27c','eyes','smile');P(g,[[29,40],[32,26],[50,20],[68,26],[71,40],[60,30],[40,30]],'#2a1a14');
  E(g,50,16,13,11,'#9aa0aa');C(g,45,13,4,'#e8e8ec');C(g,55,13,4,'#e8e8ec');C(g,45,13,2,'#f2b233');C(g,55,13,2,'#f2b233');C(g,45,13,1,'#1a1410');C(g,55,13,1,'#1a1410');P(g,[[48.5,16],[51.5,16],[50,19]],'#3a3026');
  P(g,[[38,18],[30,12],[38,22]],'#8a909a');P(g,[[62,18],[70,12],[62,22]],'#8a909a');R(g,62,80,18,12,'#f3e6c4',1);P(g,[[62,80],[80,80],[71,86]],'#e6d6a8');C(g,71,86,2,'#9a1f2a');},
 s_dasha:function(g){R(g,58,72,30,28,'#e86a9a',6);C(g,73,72,9,'#f2a65a');P(g,[[66,66],[68,58],[72,64]],'#f2a65a');P(g,[[80,66],[78,58],[74,64]],'#f2a65a');C(g,70,72,1.4,'#2a2230');C(g,76,72,1.4,'#2a2230');
  body(g,'#5a4aa0','#4a3a86');E(g,50,42,26,22,'#ff8ab8');face(g,'#f6d5c2','eyes','smile');P(g,[[27,46],[28,28],[50,22],[72,28],[73,46],[66,34],[34,34]],'#ff8ab8');R(g,30,30,40,5,'#ff8ab8',2);},
 s_gosha:function(g){body(g,'#3a3a4a','#2a2a36');E(g,50,44,27,27,'#3a3a4a');face(g,'#e9b894','eyes','line');R(g,34,30,32,7,'#1a1a1a',3);R(g,37,31,10,5,'#5a7aa0',2);R(g,53,31,10,5,'#5a7aa0',2);
  C(g,58,60,7,'#ff8ab0');C(g,56,58,2,'#ffffffaa');R(g,64,78,18,12,'#ffffff',1);L(g,[[67,82],[79,82]],'#8a8a8a',1);L(g,[[67,85],[76,85]],'#8a8a8a',1);C(g,76,88,2,'#c8302a');},
 s_anya:function(g){for(var i=0;i<9;i++)C(g,26+i*6,26-Math.sin(i/8*3.14)*8,8,'#4a3a32');[[30,10],[48,4],[68,10]].forEach(function(d){C(g,d[0],d[1],5,'#b8b8c0aa');C(g,d[0]+4,d[1]-3,4,'#c8c8d0aa');});
  body(g,'#f2f2f2','#d8d8d8');face(g,'#e8bd9a','eyes','o');E(g,40,52,6,3,'#4a4a4a66');E(g,58,40,5,2.6,'#4a4a4a55');E(g,62,55,4,2.4,'#4a4a4a55');
  R(g,70,74,10,20,'#d8eef0',3);R(g,72,70,6,6,'#d8eef0',1);R(g,71,84,8,9,'#7ad86a',2);for(var k=0;k<3;k++)C(g,74+k*2,64-k*4,2,'#7ad86a');},
 icon:function(g,h){var a=h.acc||'#4b2f8a';C(g,50,52,34,'#ffffffaa');C(g,50,52,34,'#00000000');g.save();g.globalAlpha=.16;C(g,50,52,40,a);g.restore();
  var I=ICON[h.ic];if(I)I(g,a);
  for(var i=0;i<6;i++){var t=i/6*6.28;C(g,50+Math.cos(t)*40,52+Math.sin(t)*40,1.3,'#e8c25a');}},
 hood:function(g){var gr=g.createRadialGradient(50,46,4,50,50,60);gr.addColorStop(0,'#2e5a3e');gr.addColorStop(1,'#1b2230');g.fillStyle=gr;g.fillRect(0,0,100,100);
  g.beginPath();g.moveTo(10,102);g.bezierCurveTo(12,80,24,72,34,70);g.lineTo(66,70);g.bezierCurveTo(76,72,88,80,90,102);g.closePath();g.fillStyle='#0b0d12';g.fill();
  g.beginPath();g.moveTo(26,76);g.bezierCurveTo(22,40,32,14,50,12);g.bezierCurveTo(68,14,78,40,74,76);g.closePath();g.fillStyle='#11141b';g.fill();
  E(g,50,48,15,20,'#000');g.fillStyle='#ffffff';g.globalAlpha=.08;E(g,50,40,8,10,'#fff');g.globalAlpha=1;
  R(g,22,84,56,12,'#000000aa',3);g.fillStyle='#e8eef8';g.font='800 6px Arial';g.textAlign='center';g.fillText('ИМЯ СКРЫТО',50,92);}
};
root.GR_MAGIC_HERO=function(g,h){var f=DRAW[h.mg];if(f)f(g,h);};
// 24.12: волшебная шляпа на фото заявителя вместо нимба (своя, нарисованная)
root.GR_MAGIC_PHOTOHAT=function(g,px,py,pw,ph){
  var w=pw*.6,cx=px+pw/2,by=py+ph*.2,hh=ph*.32,u=w/100;
  g.save();g.translate(cx,by);g.rotate(-.13);
  g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=18*u;g.shadowOffsetY=6*u;
  // поля
  var br=g.createLinearGradient(0,-8*u,0,10*u);br.addColorStop(0,'#5a3a9e');br.addColorStop(1,'#25124f');
  g.fillStyle=br;g.beginPath();g.ellipse(0,0,50*u,11*u,0,0,Math.PI*2);g.fill();
  g.shadowColor='transparent';
  // конус с загнутой верхушкой
  var cg=g.createLinearGradient(-30*u,0,30*u,0);cg.addColorStop(0,'#2c1660');cg.addColorStop(.45,'#5b39a6');cg.addColorStop(1,'#26124f');
  g.fillStyle=cg;g.beginPath();g.moveTo(-31*u,-2*u);
  g.bezierCurveTo(-24*u,-hh/u*.35*u,-10*u,-hh*.7,4*u,-hh*.86);
  g.bezierCurveTo(14*u,-hh*.98,30*u,-hh*.92,38*u,-hh*.8);
  g.bezierCurveTo(26*u,-hh*.8,18*u,-hh*.74,14*u,-hh*.62);
  g.bezierCurveTo(18*u,-hh*.4,26*u,-hh*.18,31*u,-2*u);
  g.quadraticCurveTo(0,6*u,-31*u,-2*u);g.closePath();g.fill();
  // складки
  g.strokeStyle='rgba(255,255,255,.12)';g.lineWidth=2*u;g.beginPath();g.moveTo(-14*u,-6*u);g.quadraticCurveTo(-6*u,-hh*.4,6*u,-hh*.72);g.stroke();
  // лента
  g.fillStyle='#d4a72c';g.beginPath();g.moveTo(-30*u,-4*u);g.quadraticCurveTo(0,4*u,30*u,-4*u);g.lineTo(28.5*u,-13*u);g.quadraticCurveTo(0,-5*u,-28.5*u,-13*u);g.closePath();g.fill();
  g.fillStyle='#8a6410';g.fillRect(-6*u,-11*u,12*u,9*u);g.fillStyle='#d4a72c';g.fillRect(-3*u,-8.5*u,6*u,4*u);
  // звёзды
  function star(x,y,r){g.beginPath();for(var i=0;i<10;i++){var a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.45:r;g.lineTo(x+Math.cos(a)*rr,y+Math.sin(a)*rr);}g.closePath();g.fill();}
  g.fillStyle='#ffe27a';star(-12*u,-hh*.32,4.2*u);star(8*u,-hh*.5,3.2*u);star(-2*u,-hh*.2,2.4*u);star(14*u,-hh*.24,2.8*u);
  // искры
  g.fillStyle='rgba(255,236,160,.9)';[[44,-hh/u*.72,1.6],[-40,-hh/u*.4,1.3],[48,-hh/u*.55,1.1]].forEach(function(d){g.beginPath();g.arc(d[0]*u,d[1]*u,d[2]*u,0,Math.PI*2);g.fill();});
  g.restore();
};


/* карточка Того-Кого-Нельзя-Называть не ставит его в очередь, а ведёт к голосованию за Азкабан */
var VN=EN?'He-Who-Must-Not-Be-Named':'Тот-Кого-Нельзя-Называть';
document.addEventListener('click',function(e){
  var b=e.target&&e.target.closest&&e.target.closest('#heroPick button,.cat');if(!b)return;
  var isV=(b.dataset&&b.dataset.i==String(VIDX))||(b.textContent||'').indexOf(VN)>-1||(b.textContent||'').indexOf('Тот-Кого-Нельзя-Называть')>-1;if(!isV)return;
  e.preventDefault();e.stopImmediatePropagation();
  var a=document.getElementById('azk');if(a){a.scrollIntoView({behavior:'smooth',block:'center'});a.classList.remove('azk-flash');void a.offsetWidth;a.classList.add('azk-flash');}
},true);
// 24.12: та же шляпа поверх редактора фото — человек двигает фото, чтобы голова встала под шляпу
function mountHatGuide(){
  var box=document.getElementById('photoBox'),ed=document.getElementById('photoEdit');if(!box||!ed||box.querySelector('.mghat'))return;
  var st=document.createElement('style');st.textContent='html.magic .photo-box{overflow:visible}html.magic .photo-box canvas#photoEdit{border-radius:14px}.mghat{position:absolute;left:0;top:-30%;width:100%;height:130%;pointer-events:none;z-index:2}';document.head.appendChild(st);
  var c=document.createElement('canvas');c.className='mghat';c.width=360;c.height=624;c.setAttribute('aria-hidden','true');box.appendChild(c);
  root.GR_MAGIC_PHOTOHAT(c.getContext('2d'),0,144,360,480);
  var hint=box.parentNode&&box.parentNode.querySelector('.photo-tools .hint');
  var sync=function(){c.hidden=ed.hidden;if(hint&&!ed.hidden)hint.textContent=(root.GRI&&GRI.lang==='en')?'Drag the photo so your head sits right under the hat.':'Перетащите фото пальцем, чтобы голова встала ровно под шляпу.';};
  sync();if(window.MutationObserver)new MutationObserver(sync).observe(ed,{attributes:true,attributeFilter:['hidden']});
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mountHatGuide);else setTimeout(mountHatGuide,0);

/* 25.12 по слову автора: крестраж прячут в местах волшебного мира, а не в странах. Названия текстом, картинки свои (magic-art.js).
   Старые выборы стран остаются рабочими через полный список стран. */
(function(){
  var P=[
   ['mg_room','Выручай-комната','в Выручай-комнате','«Спрячу крестраж в Выручай-комнате. Найдёт только тот, кому очень надо.»','Room of Requirement','in the Room of Requirement','“I’ll hide my Horcrux in the Room of Requirement. Only those who really need it will find it.”'],
   ['mg_chamber','Тайная комната','в Тайной комнате','«Спрячу крестраж в Тайной комнате. Вход через туалет, очереди нет.»','Chamber of Secrets','in the Chamber of Secrets','“I’ll hide my Horcrux in the Chamber of Secrets. Entrance through the bathroom, no queue.”'],
   ['mg_bank','Сейф в Гринготтсе','в сейфе Гринготтса','«Спрячу крестраж в Гринготтсе. Гоблины берут всего сорок процентов.»','Gringotts vault','in a Gringotts vault','“I’ll hide my Horcrux at Gringotts. The goblins only take forty percent.”'],
   ['mg_forest','Запретный лес','в Запретном лесу','«Спрячу крестраж в Запретном лесу. Кентавры не сдадут.»','Forbidden Forest','in the Forbidden Forest','“I’ll hide my Horcrux in the Forbidden Forest. The centaurs won’t tell.”'],
   ['mg_shack','Визжащая хижина','в Визжащей хижине','«Спрячу крестраж в Визжащей хижине. Соседи всё равно не заходят.»','Shrieking Shack','in the Shrieking Shack','“I’ll hide my Horcrux in the Shrieking Shack. The neighbours never come in anyway.”'],
   ['mg_alley','Косой переулок','в Косом переулке','«Спрячу крестраж в Косом переулке. Между лавкой палочек и пунктом выдачи.»','Diagon Alley','in Diagon Alley','“I’ll hide my Horcrux in Diagon Alley. Between the wand shop and the parcel point.”'],
   ['mg_pub','Хогсмид','в Хогсмиде','«Спрячу крестраж в Хогсмиде. Под кружкой сливочного пива.»','Hogsmeade','in Hogsmeade','“I’ll hide my Horcrux in Hogsmeade. Under a mug of butterbeer.”'],
   ['mg_platform','Платформа 9¾','на платформе 9¾','«Спрячу крестраж на платформе 9¾. Разбегусь и в стену.»','Platform 9¾','on Platform 9¾','“I’ll hide my Horcrux on Platform 9¾. A run-up and straight into the wall.”'],
   ['mg_cupboard','Чулан под лестницей','в чулане под лестницей','«Спрячу крестраж в чулане под лестницей. Там и так кто-то живёт.»','Cupboard under the stairs','in the cupboard under the stairs','“I’ll hide my Horcrux in the cupboard under the stairs. Someone already lives there anyway.”'],
   ['mg_cave','Пещера у моря','в пещере у моря','«Спрячу крестраж в пещере у моря. Зелье на входе за счёт заведения.»','Sea cave','in a sea cave','“I’ll hide my Horcrux in a sea cave. The potion at the entrance is on the house.”'],
   ['mg_burrow','Нора','в Норе','«Спрячу крестраж в Норе. Там столько вещей, что никто не найдёт.»','The Burrow','at the Burrow','“I’ll hide my Horcrux at the Burrow. There’s so much stuff nobody will ever find it.”'],
   ['mg_godric','Годрикова впадина','в Годриковой впадине','«Спрячу крестраж в Годриковой впадине. Тихо, туристы только на Рождество.»','Godric’s Hollow','in Godric’s Hollow','“I’ll hide my Horcrux in Godric’s Hollow. Quiet, tourists only come at Christmas.”'],
   ['mg_hall','Большой зал','в Большом зале','«Спрячу крестраж в Большом зале. Под свечой номер 412.»','Great Hall','in the Great Hall','“I’ll hide my Horcrux in the Great Hall. Under candle No. 412.”'],
   ['mg_ministry','Министерство магии','в Министерстве магии','«Спрячу крестраж в Министерстве магии. Там всё равно ничего не найти.»','Ministry of Magic','at the Ministry of Magic','“I’ll hide my Horcrux at the Ministry of Magic. Nobody can find anything there anyway.”'],
   ['mg_azkaban','Азкабан','в Азкабане','«Спрячу крестраж в Азкабане. Скоро там будет кое-кто знакомый.»','Azkaban','in Azkaban','“I’ll hide my Horcrux in Azkaban. Someone familiar will be there soon.”']];
  var RC=GR.RES_C;if(!RC||!RC.splice)return;
  var ru=RC.find(function(c){return c.k==='ru';});
  var L=P.map(function(p){return {k:p[0],n:p[1],v:p[2],q:p[3],f:['mg',p[0]]};});
  if(ru)L.push({k:'ru',n:ru.n,v:ru.v,q:'«Спрячу крестраж в России. Сомнительно, но окей.»',f:ru.f});
  RC.splice.apply(RC,[0,RC.length].concat(L));
  if(EN&&root.GRI&&root.GRI.add){var d={};P.forEach(function(p){d[p[1]]=p[4];d['Воскресну '+p[2]]='I’ll hide my Horcrux '+p[5];d[p[3]]=p[6];d['Флаг на пропуске. Воскреснете '+p[2]+'.']='It’s on your pass now. Your Horcrux goes '+p[5]+'.';});
    d['«Спрячу крестраж в России. Сомнительно, но окей.»']='“I’ll hide my Horcrux in Russia. Doubtful, but okay.”';root.GRI.add(d);}
  root.GR_MAGIC_PLACESRC=function(k){var c=RC.find(function(z){return z.k===k;});return c&&c.f&&c.f[0]==='mg'&&root.GR_MAGIC_SRC?root.GR_MAGIC_SRC(c.f[1],84,64):'';};
})();

/* 25.12 по слову автора: пять волшебных дизайнов пропуска. Классический = школа магии, четыре VIP = цвета пародийных факультетов.
   Знаки свои: лев, орёл, барсук, змея нарисованы в magic-art.js, никаких гербов. */
(function(){
  var MD=function(id){return function(g,x,y,s){if(root.GR_MAGIC_DRAW)root.GR_MAGIC_DRAW(g,id,x,y,s,s);};};
  var lin=function(g,x0,y0,x1,y1,st){var gr=g.createLinearGradient(x0,y0,x1,y1);st.forEach(function(a){gr.addColorStop(a[1],a[0]);});return gr;};
  var glowR=function(g,x,y,r,col,a){var gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.save();g.globalAlpha=a;g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2);g.restore();};
  /* 25.12 по слову автора: на волшебных пропусках нет надписи VIP, вместо неё крупный знак факультета: свой щит со своим зверем и лентой с названием */
  function shieldPath(g,cx,top,w,h){var l=cx-w/2,r=cx+w/2,b=top+h;g.beginPath();g.moveTo(l,top+18);g.quadraticCurveTo(cx-w*.25,top-6,cx,top+10);g.quadraticCurveTo(cx+w*.25,top-6,r,top+18);
    g.lineTo(r,top+h*.52);g.bezierCurveTo(r,top+h*.8,cx+w*.22,b-18,cx,b);g.bezierCurveTo(cx-w*.22,b-18,l,top+h*.8,l,top+h*.52);g.closePath();}
  function sparkle(g,x,y,r){g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x,y,x+r,y);g.quadraticCurveTo(x,y,x,y+r);g.quadraticCurveTo(x,y,x-r,y);g.quadraticCurveTo(x,y,x,y-r);g.fill();}
  function honey(g,W,H,col,a){var s=34,hh=s*Math.sqrt(3);g.save();g.strokeStyle=col;g.globalAlpha=a;g.lineWidth=1.6;
    for(var y=-hh,row=0;y<H+hh;y+=hh/2,row++){for(var x=(row%2?s*1.5:0)-s*3;x<W+s*3;x+=s*3){g.beginPath();for(var k=0;k<6;k++){var an=Math.PI/3*k;var px=x+Math.cos(an)*s,py=y+Math.sin(an)*s;k?g.lineTo(px,py):g.moveTo(px,py);}g.closePath();g.stroke();}}g.restore();}
  function crest(o){return function(g,W,t){var cx=W/2,top=206,sw=250,sh=270;
    /* лучи и сияние */glowR(g,cx,top+sh*.45,330,o.m1,.42);
    g.save();g.translate(cx,top+sh*.45);g.fillStyle=o.m1;for(var i=0;i<24;i++){g.globalAlpha=i%2?.07:.13;g.rotate(Math.PI/12);g.beginPath();g.moveTo(0,0);g.lineTo(-14,-360);g.lineTo(14,-360);g.closePath();g.fill();}g.restore();
    /* искры */var r=GR.rng(GR.hash(t.code+'cr'));g.save();g.fillStyle=o.m2;for(var k=0;k<14;k++){var a=Math.PI*(1.05+r()*.9)+(k%2?Math.PI:0),d=170+r()*120;g.globalAlpha=.5+r()*.5;sparkle(g,cx+Math.cos(a)*d*1.25,top+sh*.45+Math.sin(a)*d*.55,4+r()*9);}g.restore();
    /* щит: тень, металлическая кромка, поле */
    g.save();g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=36;g.shadowOffsetY=14;shieldPath(g,cx,top,sw,sh);g.fillStyle=lin(g,0,top,0,top+sh,o.vip);g.fill();g.restore();
    shieldPath(g,cx,top,sw,sh);g.fillStyle=lin(g,cx-sw/2,top,cx+sw/2,top+sh,o.vip);g.fill();
    g.save();g.translate(cx,top+sh*.5);g.scale(.9,.91);g.translate(-cx,-(top+sh*.5));shieldPath(g,cx,top,sw,sh);g.restore();
    g.save();g.translate(cx,top+sh*.5);g.scale(.9,.91);g.translate(-cx,-(top+sh*.5));shieldPath(g,cx,top,sw,sh);g.fillStyle=lin(g,0,top,0,top+sh,o.sf||[[o.c1,0],[o.c2,.55],[o.c3,1]]);g.fill();
    g.clip();g.save();g.globalAlpha=.16;g.fillStyle=o.sl||o.m1;for(var q=-6;q<12;q++){g.fillRect(cx-sw/2+q*34,top-40,14,sh+80);}g.restore();
    var hl=g.createLinearGradient(0,top,0,top+sh*.5);hl.addColorStop(0,'rgba(255,255,255,.28)');hl.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=hl;g.fillRect(cx-sw/2,top,sw,sh*.5);g.restore();
    /* зверь */if(root.GR_MAGIC_DRAW){g.save();g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=14;g.shadowOffsetY=5;root.GR_MAGIC_DRAW(g,o.an,cx-104,top+22,208,208,{bare:true});g.restore();}
    /* лента с названием */var ry=top+sh-58,rw=420,rh=58,nm=(root.GRT?root.GRT(o.name):o.name).toUpperCase();
    g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=18;g.shadowOffsetY=6;
    [[-1],[1]].forEach(function(sd){var s=sd[0],x0=cx+s*rw/2;g.fillStyle=o.rb2||o.c3;g.beginPath();g.moveTo(x0-s*30,ry+14);g.lineTo(x0+s*44,ry+14);g.lineTo(x0+s*26,ry+14+rh/2);g.lineTo(x0+s*44,ry+14+rh);g.lineTo(x0-s*30,ry+14+rh);g.closePath();g.fill();});
    g.fillStyle=lin(g,0,ry,0,ry+rh,o.rb||o.vip);g.beginPath();g.moveTo(cx-rw/2,ry);g.quadraticCurveTo(cx,ry+14,cx+rw/2,ry);g.lineTo(cx+rw/2,ry+rh);g.quadraticCurveTo(cx,ry+rh+14,cx-rw/2,ry+rh);g.closePath();g.fill();g.restore();
    var z=34;g.font='900 '+z+'px GRDisplay,Inter,Arial,sans-serif';while(z>18&&g.measureText(nm).width>rw-56){z-=1;g.font='900 '+z+'px GRDisplay,Inter,Arial,sans-serif';}
    g.textAlign='center';g.textBaseline='middle';g.fillStyle=o.rt||o.c3;g.fillText(nm,cx,ry+rh/2+7);g.textBaseline='alphabetic';};}
  function house(o){return {name:o.name,embBg:o.c2,embC:o.m1,tag:o.tag,crest:crest(o),
    bg:function(g,W,H,t){g.fillStyle=lin(g,0,0,W,H,[[o.c1,0],[o.c2,.6],[o.c3,1]]);g.fillRect(0,0,W,H);glowR(g,W*.8,240,520,o.m1,o.gl||.22);glowR(g,W*.1,1200,480,o.m1,(o.gl||.22)*.65);
      if(o.honey)honey(g,W,H,o.m1,o.honey);
      var r=GR.rng(GR.hash(t.code+'mg'));g.save();g.fillStyle=o.m2;for(var i=0;i<90;i++){g.globalAlpha=.15+r()*.45;g.beginPath();g.arc(r()*W,r()*H,r()*1.8+.4,0,7);g.fill();}g.restore();
      /* полосы шарфа */g.save();for(var k=0;k<6;k++){g.fillStyle=k%2?o.m1:o.c1;g.globalAlpha=.9;g.fillRect(0,150+k*7,W,7);}g.restore();},
    medal:MD(o.an),ink:o.ink,sub:o.sub,line:o.line,acc:o.m1,
    vip:function(g,x0,y0,x1,y1){return lin(g,x0,y0,x0,y1,o.vip);},vipStroke:o.vipStroke,numFill:function(g){return lin(g,0,600,0,700,o.vip);},
    chipF:function(){return o.m1;},chipL:'rgba(0,0,0,.4)',border:function(){return o.m1;},bar:o.ink};}
  var GOLD=[['#fff1bf',0],['#f2c35a',.45],['#b07a1a',.55],['#f6d27a',1]],BRONZE=[['#fbe0c0',0],['#d9a066',.45],['#8a5a2a',.55],['#e8b888',1]],
      SILVER=[['#ffffff',0],['#cfd6dc',.45],['#7a858e',.55],['#e8edf0',1]],BLACK=[['#3a3a3a',0],['#111111',.5],['#2b2b2b',1]],AMBER=[['#fff0b8',0],['#f6c445',.42],['#c2840c',.58],['#ffd76a',1]];
  root.GR_MAGIC_VIP={
   5:house({name:'Очередиффиндор',an:'an_lion',tag:'ОЧЕРЕДИФФИНДОР · ВНЕ ОЧЕРЕДИ',c1:'#7a0f18',c2:'#a51d27',c3:'#4a0a10',m1:'#f2c35a',m2:'#ffe9a8',ink:'#fff4dc',sub:'rgba(255,236,200,.72)',line:'rgba(242,195,90,.3)',vip:GOLD,wm:.2}),
   6:house({name:'Квитанцевран',an:'an_eagle',tag:'КВИТАНЦЕВРАН · ВНЕ ОЧЕРЕДИ',c1:'#0e1f4f',c2:'#1d3a8a',c3:'#0a1636',m1:'#d9a066',m2:'#fbe0c0',ink:'#f2f4ff',sub:'rgba(225,232,255,.72)',line:'rgba(217,160,102,.32)',vip:BRONZE,wm:.2}),
   /* 25.12 по слову автора: жёлтый был «плоский», теперь глубокий чёрный с тёплым золотом и сотами */
   7:house({name:'Ждуффендуй',an:'an_badger',tag:'ЖДУФФЕНДУЙ · ВНЕ ОЧЕРЕДИ',c1:'#1c1408',c2:'#0c0a06',c3:'#241a07',m1:'#f6b928',m2:'#ffe6a0',ink:'#fff3d6',sub:'rgba(255,233,186,.72)',line:'rgba(246,185,40,.32)',vip:AMBER,gl:.3,honey:.075,
     sf:[['#ffd965',0],['#f2b21f',.5],['#b97a06',1]],sl:'#7a4d00',rb:AMBER,rt:'#1c1408',rb2:'#8a5a06'}),
   8:house({name:'Ставкерин',an:'an_snake',tag:'СТАВКЕРИН · ВНЕ ОЧЕРЕДИ',c1:'#0a3020',c2:'#145a3a',c3:'#062014',m1:'#cfd6dc',m2:'#eef2f4',ink:'#eef6f0',sub:'rgba(220,236,228,.72)',line:'rgba(207,214,220,.3)',vip:SILVER,wm:.2})};
  root.GR_MAGIC_SCHOOL={C:{navy:'#24164f',ink:'#2a2038',gray:'#7a6a52',line:'#d9c79c',paper:'#f6ecd2',red:'#8e1b2a',gold:'#b8892c',soft:'#efe3c4'},guil:'#b89a5a',
    head:function(g,W){var r=GR.rng(7);g.save();g.fillStyle='#fff3c4';for(var i=0;i<34;i++){g.globalAlpha=.3+r()*.6;g.beginPath();g.arc(r()*W,8+r()*150,r()*1.6+.5,0,7);g.fill();}g.restore();
      g.save();g.globalAlpha=.3;if(root.GR_MAGIC_DRAW)root.GR_MAGIC_DRAW(g,'an_castle',W-300,6,160,160,{bare:true});g.restore();},
    paper:function(g,W,H,t){g.save();g.globalAlpha=.07;if(root.GR_MAGIC_DRAW)root.GR_MAGIC_DRAW(g,'an_castle',W-470,H-560,440,440,{bare:true});g.restore();}};
  if(EN&&root.GRI&&root.GRI.add)root.GRI.add({'Школа магии':'School of Magic','Очередиффиндор':'Queuendor','Квитанцевран':'Billenclaw','Ждуффендуй':'Waitlepuff','Ставкерин':'Ratherin',
    'ОЧЕРЕДИФФИНДОР · ВНЕ ОЧЕРЕДИ':'QUEUENDOR · NO QUEUE','КВИТАНЦЕВРАН · ВНЕ ОЧЕРЕДИ':'BILLENCLAW · NO QUEUE','ЖДУФФЕНДУЙ · ВНЕ ОЧЕРЕДИ':'WAITLEPUFF · NO QUEUE','СТАВКЕРИН · ВНЕ ОЧЕРЕДИ':'RATHERIN · NO QUEUE'});
})();

})(typeof window!=='undefined'?window:globalThis);
