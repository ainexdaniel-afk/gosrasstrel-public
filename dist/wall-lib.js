/* Стена госрасстрела — набор стикеров и гифок. Строка: тема|персонаж|выражение|ПОДПИСЬ|слова для поиска.
   Номер строки и есть номер стикера (s1, s2…) и гифки (g1, g2…): новые дописывать ТОЛЬКО В КОНЕЦ, иначе старые записи на стене поменяют картинки.
   После добавления поправить NST и NGIF в functions/wall.js (это проверяет tests/wall.test.cjs). */
(function(root){
'use strict';
var TH=[['hit','Хиты'],['otv','Ответы'],['slo','Слова'],['ras','К расстрелу'],['mat','Без цензуры'],['pol','Политика'],['mem','Мемы 2026'],['old','Вечное'],['och','Очередь и МФЦ'],['din','Деньги'],['net','Интернет'],['ng','Новый год'],['nas','Настроение'],['eda','Еда'],['rab','Работа'],['lov','Любовь'],['dom','Быт'],['gor','Города']];
var S=`
hit|goose|angry|КОГДА?|когда вопрос гусь
hit|brick|laugh|К СТЕНЕ!|стена кирпич
hit|pigeon|cool|ОН РЭПЕР|прямая линия рэпер голубь
hit|capy|cool|ВСЕХ МОГНУЛА|могнул могать капибара
hit|kettle|side|МОЖНО. А ЗАЧЕМ?|можно зачем машина завод
hit|omsk|laugh|СТОЛИЦУ В ОМСК!|омск столица перенос
hit|list|side|ВАС НЕТ В СПИСКЕ|белый список
pol|printer|angry|ЗАПРЕТИТЬ!|запрет закон дума принтер
mem|cat|side|ОЧЕНЬ НЕОБЫЧНО, ЗАЙКА|необычно зайка кот
mem|robot|laugh|СИКС-СЕВЕН|67 six seven
mem|berry|cry|ВОЗЬМИ ТЕЛЕФОН|детка телефон клубника
mem|penguin|flat|УШЁЛ В ГОРЫ|пингвин нигилист горы
mem|cake|flat|ТОРТИК. В РАЗРЕЗЕ|тортик торт санчо
pol|mayo|angry|МАЙОНЕЗ НЕ ОТДАМ|майонез запрет
din|canister|cool|ПО СОТКЕ|бензин 95 цена
pol|tea|wink|КОНСТРУКТИВНО|переговоры раунд чай
net|router|cry|ЗАМЕДЛИЛИ|интернет замедление ютуб телеграм
mem|jacket|angry|САМОНАДУЛСЯ|самонадутие куртка пуховик авито
nas|plane|cry|РЕЙС ЗАДЕРЖАН|самолёт аэропорт ковёр
mem|ghost|wow|ВОЗДУХАН|воздухан обещал призрак
mem|cactus|cool|НИШЕВО|нишевый кактус
mem|alien|wink|ПЕПЕ ШНЕЙНЕ|фа ватафа ганвест
pol|champ|cry|НАС ЗАПРЕТИЛИ|детское шампанское запрет
mem|airfryer|laugh|ТАНЦУЕМ!|аэрогриль танец
mem|banana|cool|ЭТО НЕ МОИ ДЕТИ|нейрофрукты банан сериал
nas|frog|side|НУ ТАКОЕ|жаба так себе
mem|owl|cry|ВЕРНИТЕ 2016|ностальгия 2016
och|pelmen|cry|ТАЛОН ПОТЕРЯН|талон очередь пельмень
ng|popper|laugh|БАБАХ!|хлопушка салют
ng|mandarin|laugh|С НАСТУПАЮЩИМ!|новый год поздравление
dom|slipper|angry|КТО БЕЗ ШАПКИ?|мама тапок
dom|battery|cry|ТОПИТЬ НЕ НАЧАЛИ|батарея холодно отопление
pol|ficus|flat|ДЕРЖИТЕСЬ ТАМ|денег нет но вы держитесь
lov|snow|love|ОБНИМИ, НО БЫСТРО|снеговик обнимашки
nas|bulb|wow|ДОШЛО!|понял идея лампочка
ng|tree|wow|УЖЕ МАЙ?|ёлка
pol|tv|laugh|У НАС ВСЁ ХОРОШО|телевизор новости
pol|fridge|side|А У МЕНЯ ПУСТО|холодильник против телевизора
pol|tv|cool|ТЕЛЕВИЗОР ПОБЕДИЛ|холодильник телевизор
pol|printer|laugh|ЕЩЁ ОДИН ЗАКОН|дума принтер закон
pol|stamp|angry|РАЗРЕШИТЬ ЗАПРЕЩАТЬ|дума запрет печать
pol|stamp|laugh|В ТРЁХ ЧТЕНИЯХ|дума закон чтение
pol|bear|cool|ВСЁ ПО ПЛАНУ|план медведь
pol|bear|flat|ОТРИЦАТЕЛЬНЫЙ РОСТ|экономика рост
pol|elephant|cool|НАШ СЛОН|наш слон свой
pol|pigeon|laugh|НАС 25 ТЫСЯЧ|голуби много
pol|list|cool|ЩАС ПОКАЖУ, ОТКУДА|карта покажу откуда готовилось
pol|omsk|love|УЖЕ ПОЧТИ СТОЛИЦА|омск столица
pol|omsk|wow|МЕТРО-ТО ДОСТРОЯТ?|омск метро
pol|phone|cool|УСТАНОВИТСЯ САМ|мессенджер макс max
pol|phone|laugh|ЛОВИТ НА ПАРКОВКЕ|мессенджер макс max парковка
pol|phone|side|Я ВСЁ СЛЫШУ|мессенджер макс слежка
pol|window|flat|ВАШ ВОПРОС ПЕРЕДАН|прямая линия вопрос
pol|clock|flat|ВОПРОС № 2 000 001|прямая линия ждать
pol|tea|flat|СОДЕРЖАТЕЛЬНО|переговоры раунд
pol|kettle|angry|ЭТО ДРУГОЕ|другое двойные стандарты
pol|frog|side|НЕ ВСЁ ТАК ОДНОЗНАЧНО|всей правды не узнаем
pol|robot|cool|АНАЛОГОВ НЕТ|аналоговнет импортозамещение
pol|canister|laugh|ИМПОРТОЗАМЕСТИЛИ|импортозамещение
pol|rub|cry|ОБНУЛИЛИ|обнуление рубль
pol|cat|cool|18 МЕТРОВ, МОИ!|норма животные квадратные метры кот
pol|slipper|wow|50 ₽ ЗА КИЛОМЕТР|ходьба выплаты шаги
pol|list|angry|ВНЕСЁН В РЕЕСТР|реестр
pol|snow|flat|РЕЕСТР ЖЕНАТЫХ|реестр женатых мужчин
pol|alien|side|А НА ЗАПАДЕ ХУЖЕ|запад
pol|stamp|side|ДОГОВОРНЯЧОК|договорняк переговоры
pol|ghost|cool|ТУТ НАШИ ПОЛНОМОЧИЯ ВСЁ|полномочия всё
pol|bus|side|ВИНОВАТЫ ПРЕДЫДУЩИЕ|кто виноват
pol|dog|angry|НАЛОГ НА ВЫГУЛ|налог собачка
pol|bulb|cry|НАЛОГ НА СВЕТ|налог лампочка
pol|plane|flat|АВИАСБОР ВКЛЮЧЁН|сбор налог билет
pol|phone|cry|ТЕХСБОР 496 ₽|технологический сбор смартфон
pol|cactus|side|ГОСУДАРСТВЕННЫЙ КАКТУС|чиновник
pol|bear|wink|САНКЦИИ НА ПОЛЬЗУ|санкции
pol|berry|angry|ПАРАЛЛЕЛЬНЫЙ ИМПОРТ|импорт клубника
pol|capy|flat|МЕНЯ НЕ СПРОСИЛИ|голосование решили
pol|ticket|laugh|ГОЛОС УЧТЁН|выборы голосование
pol|goose|cool|ПОЛИТОЛОГ|эксперт гусь диван
pol|pelmen|flat|ВНЕ ПОЛИТИКИ|пельмень политика
pol|owl|side|ГРАЖДАНИН НАЧАЛЬНИК|русификация слова
pol|cake|side|ДОСТОЙНЫЙ НАРЯД|русификация модный лук
pol|tree|flat|ПОРУЧИЛ ПРОВЕРИТЬ|поручение проверка
pol|fish|side|ВЗЯЛИ НА КАРАНДАШ|проверка
pol|window|angry|НЕ ПОЛОЖЕНО|чиновник окно
mem|robot|wink|ПУХОСОС ПРИБЫЛ|пухосос пух
mem|fish|laugh|КИЛЬКА ТАНЦУЕТ|килька заправка танец
mem|dog|flat|ВОТ ТАКИЕ ДЕЛА, СОБАЧКА|собачка дела
mem|jacket|laugh|ЛИШЬ БЫ ДОЖДЬ|самонадутие дождь
mem|jacket|wow|А ОТ ВОДЫ НАДУЕТСЯ?|самонадутие авито
mem|berry|cry|ОН УШЁЛ К ФИНИКУ|нейрофрукты сериал
mem|banana|wow|СЕРИЯ СОРОКОВАЯ|нейрофрукты сериал
mem|mandarin|side|МЫ ПРОСТО ДРУЗЬЯ|нейрофрукты
mem|alien|laugh|ФИЛЯЙ, ФИЛЯЙ!|филяй рейв
mem|cat|cool|Я ЗВЕЗДА ЮТУБ|шопинг модный лук котёнок
mem|cat|flat|ШОПИНГ, МОДНЫЙ ЛУК|котёнок наушники
mem|pelmen|wow|МУСЯ, ЭТО ТЫ?|муся кошка
mem|brick|cool|ОФИЦИАЛЬНО МОГНУЛ|могать могнул
mem|cactus|side|ТЫ НЕ ПОЙМЁШЬ, ЭТО НИШЕВОЕ|нишевость
mem|ghost|side|УРОВЕНЬ 0|бэкрумс backrooms
mem|ghost|cry|ЗАСТРЯЛ В БЭКРУМС|backrooms коридор
mem|bus|laugh|СЛЕДУЮЩАЯ: 67|маршрутка сикс севен
mem|owl|love|2016 БЫЛ ПРАЙМ|прайм ностальгия
mem|penguin|cool|НИГИЛИСТ|пингвин
mem|kettle|cool|ПИКОВАЯ ДАМА|аэрогриль песня
mem|frog|laugh|КОЛОБОК ЛУЧШЕ|колобок паук кино
mem|slipper|flat|В БОЮ Я ДРУГОЙ|вы никогда не увидите меня таким в бою
mem|bulb|cool|ДИНАСТИЯ!|династия трек
mem|tea|cool|ОХАЁШЕЧКИ|охаё привет
mem|snow|cool|ВОЗДУХАНАМ НЕ ВЕРЮ|воздухан
mem|omsk|cool|ГЛАВНЫЙ ГЕРОЙ|герой
mem|printer|cool|МОГНИТ|магнит могнит вывеска
mem|ikra|side|РАССТОЯНИЕ 1,5 СМ|икра бутерброд
old|goose|wow|КТО ЗДЕСЬ?|кто здесь
old|pelmen|flat|ЭТО ФИАСКО, БРАТАН|фиаско
old|cat|wow|ЧТО ЭТО БЫЛО?|что было
old|frog|flat|ТЛЕН|тлен безысходность
old|bear|laugh|ПРЕВЕД!|превед медвед 2007
old|brick|cry|ПОТРАЧЕНО|gta потрачено
old|capy|ok|ЖИЗА|жиза правда
old|owl|cool|ЭТО БАЗА|база
old|cactus|flat|КРИНЖ|кринж стыдно
old|robot|love|ИМБА|имба круто
old|mandarin|laugh|ОР ВЫШЕ ГОР|ору смешно ахаха
old|berry|laugh|ОРУ|ору смешно ахаха
old|kettle|laugh|АХАХАХ|смех ржу
old|dog|laugh|ГАВ, НО ПО ДЕЛУ|собака гав
old|jacket|cool|ВСЕМ СПАСИБО, ВСЕ СВОБОДНЫ|спасибо свободны
old|alien|flat|ЧЕЛ, ТЫ…|чел хорош
old|fish|wow|НИЧЕГО СЕБЕ РЫБА|рыба
old|popper|cool|КРАСИВОЕ|красиво
old|tv|flat|ПЕРЕРЫВ НА РЕКЛАМУ|реклама
old|tv|sleep|ПОМЕХИ|помехи
old|bulb|side|ВЖУХ!|вжух
old|cake|love|КАК ТЕБЕ ТАКОЕ?|илон маск
old|clock|cry|НАТАША, ВСТАВАЙ|наташа вставай мы всё уронили
old|cat|laugh|МЫ ВСЁ УРОНИЛИ|наташа коты уронили
old|brick|flat|КИРПИЧ КАК КИРПИЧ|кирпич
old|elephant|wow|СЛОНА НЕ ЗАМЕТИЛИ|слон
old|ghost|laugh|Я ВИДЕЛ НЕКОТОРОЕ|я видел всякое
old|goose|laugh|ЗАПУСКАЕМ ГУСЯ|гусь работяги
old|penguin|side|МЫ ПЕРЕЗВОНИМ|перезвоним собеседование
old|frog|love|МОЯ ПРЕЛЕСТЬ|прелесть
old|pigeon|side|КУРЛЫК|голубь
old|slipper|laugh|ТАПКОМ ПО ПОПЕ|мама
old|owl|flat|УГУ|угу сова
old|bear|love|ЁЛКИ-ПАЛКИ|ёлки
old|mayo|cool|ДЕЛО БЫЛО ВЕЧЕРОМ|вечером делать нечего
old|plane|cool|УЛЕТЕЛ|улетел
och|goose|angry|КТО КРАЙНИЙ?|крайний последний очередь
och|cat|side|Я ТОЛЬКО СПРОСИТЬ|спросить очередь
och|window|flat|ОБЕД ДО МАРТА|обед окно
och|window|side|ОКНО ЗАКРЫТО|закрыто
och|tea|wink|У НАС ОБЕД|обед чай
och|stamp|angry|НУЖНА ПЕЧАТЬ|печать справка
och|stamp|cool|ОДОБРЕНО|одобрено да
och|stamp|flat|ОТКАЗАНО|отказ нет
och|printer|cry|БУМАГА КОНЧИЛАСЬ|бумага мфц
och|printer|flat|ПРИДИТЕ ЗАВТРА|завтра
och|ticket|laugh|МОЙ НОМЕР!|талон номер
och|ticket|cry|ПЕРЕДО МНОЙ 146 МЛН|очередь миллионов
och|ticket|wow|ВЫЗЫВАЮТ!|табло
och|capy|sleep|РАЗБУДИТЕ НА МОЙ НОМЕР|сон очередь
och|dog|love|Я ЗА ВАМИ|занял очередь
och|pigeon|angry|ВАС ТУТ НЕ СТОЯЛО|не стояло
och|frog|angry|ПО ЗАПИСИ!|запись
och|elephant|side|Я БЕЗ ОЧЕРЕДИ|без очереди
och|owl|angry|КОПИЮ ЗАВЕРИЛИ?|копия документ
och|ghost|flat|СТОЮ С 2016|очередь давно
och|penguin|sleep|ЕЩЁ ЖДУ|жду
och|bear|side|СПРАВКА О СПРАВКЕ|справка бюрократия
och|clock|sleep|ОКОЛО 2 ЛЕТ|ожидание
och|list|ok|РАСПИШИТЕСЬ|подпись
och|ficus|flat|ЖИВУ В МФЦ|мфц фикус
din|rub|cool|Я ДЕРЖУСЬ|рубль курс
din|rub|sleep|ПАДАЮ КРАСИВО|рубль курс
din|rub|side|А СКОЛЬКО СТАВКА?|ставка цб
din|canister|wow|50 ЛИТРОВ НА СВАДЬБУ|бензин подарок
din|canister|cry|БАК ИЛИ ИПОТЕКА|бензин ипотека
din|ikra|cool|ПОШТУЧНО|икра цена
din|ikra|love|Я НА ВАШЕЙ СВАДЬБЕ|икра богато
din|ikra|wow|СКОЛЬКО?!|цена дорого
din|fridge|cry|ДО ЗАРПЛАТЫ ДЕНЬ|зарплата пусто
din|frog|angry|ДОРОГО!|дорого жаба
din|frog|cry|ЖАБА ДУШИТ|жаба жадность
din|cat|cry|ГДЕ ДЕНЬГИ?|деньги
din|bear|cool|ВСЁ В АКЦИЯХ|инвестор
din|penguin|cry|ИПОТЕКА 29 ЛЕТ|ипотека
din|goose|laugh|ДОНАТ НА ХЛОПУШКИ|донат
din|elephant|cry|КВИТАНЦИЯ ПРИШЛА|жкх квитанция
din|bulb|angry|СЧЁТ ЗА СВЕТ|жкх
din|kettle|wow|НДС!|ндс налог
din|pelmen|cool|БОГАТЫЙ ПЕЛЬМЕНЬ|богат
din|cake|cry|ОДИН НА ВОСЬМЕРЫХ|экономия торт
net|router|angry|ОТДАЙТЕ ИНТЕРНЕТ|интернет верните
net|router|sleep|СЕТИ НЕТ|нет сети
net|router|laugh|ПОЯВИЛСЯ НА МИНУТУ!|интернет появился
net|router|side|ПЕРЕЗАГРУЗИ МЕНЯ|роутер
net|phone|wow|ОДНА ПАЛОЧКА!|связь
net|phone|sleep|3% ЗАРЯДА|батарея телефон
net|phone|angry|ПРОЧИТАЛ И МОЛЧИШЬ|прочитано игнор
net|robot|flat|Я НЕ РОБОТ|капча
net|robot|cry|ГДЕ ТУТ СВЕТОФОРЫ?|капча
net|robot|side|СГЕНЕРИРОВАНО|нейросеть ии
net|owl|wow|ЕЩЁ ОДИН РИЛС|рилс тикток ночь
net|ghost|sleep|БЫЛ(А) НЕДАВНО|онлайн
net|cat|love|КИНЬ ССЫЛКУ|ссылка
net|goose|side|СКРИН СДЕЛАЛ|скриншот
net|list|cry|СПИСОК ОБНОВИЛИ|белый список
net|tv|side|ЭТО ФЕЙК|фейк
net|pigeon|flat|ГОЛУБИНАЯ ПОЧТА|почта связь
net|penguin|wow|VPN ОТВАЛИЛСЯ|впн vpn
net|capy|love|ВКЛЮЧИ-ВЫКЛЮЧИ|впн госуслуги
net|frog|wow|НУ И КОММЕНТАРИИ|комментарии
ng|tree|laugh|Я ДО МАЯ|ёлка
ng|tree|cry|КОТ ИДЁТ СЮДА|ёлка кот
ng|tree|love|НАРЯДИ МЕНЯ|ёлка
ng|snow|laugh|НОС НЕ ТРОГАТЬ|снеговик
ng|snow|cry|ПЛЮС ПЯТЬ|тает погода
ng|mandarin|love|ТРЕТИЙ КИЛОГРАММ|мандарины
ng|mandarin|cry|ОСТАЛСЯ ОДИН|мандарин
ng|champ|laugh|С НОВЫМ ГОДОМ!|новый год шампанское
ng|champ|wink|КУРАНТЫ!|полночь
ng|popper|wow|1 ЯНВАРЯ, 00:01|расстрел хлопушка
ng|popper|love|ПЛИ!|хлопушка конфетти
ng|clock|laugh|СКОРО 2027|год
ng|clock|wow|БОЙ КУРАНТОВ|полночь
ng|pelmen|sleep|1 ЯНВАРЯ|спать
ng|fridge|laugh|ЭТО НА НОВЫЙ ГОД!|не трогай холодильник
ng|fridge|angry|НЕ ТРОЖЬ ДО БОЯ|салат холодильник
ng|bear|love|ГДЕ ПОДАРКИ?|подарок
ng|cat|laugh|УРОНИЛ ЁЛКУ|ёлка кот
ng|tv|love|С ЛЁГКИМ ПАРОМ|кино новый год
ng|mayo|laugh|ОЛИВЬЕ ГОТОВ|салат оливье
ng|goose|cry|Я НЕ НА СТОЛ!|гусь стол
ng|bus|love|ЕДУ К ВАМ|праздник
ng|ikra|laugh|НА ВИДНОЕ МЕСТО|икра стол
nas|capy|love|МНЕ НОРМ|норм спокойно
nas|capy|cry|МНЕ НЕ НОРМ|плохо
nas|kettle|angry|ЗАКИПАЮ|злость
nas|cactus|angry|НЕ ОБНИМАТЬ|злой
nas|cactus|cool|ТЕРПИМ|терпеть
nas|owl|sleep|ЕЩЁ 5 МИНУТ|спать
nas|owl|wow|03:47|ночь не сплю
nas|cat|sleep|НЕ СЕЙЧАС|устал
nas|cat|angry|ТАК, СТОП|стоп
nas|dog|cry|ПОЖАЛЕЙТЕ МЕНЯ|грустно
nas|dog|wow|ШТО?|что
nas|bear|sleep|ДО ВЕСНЫ|спячка
nas|bear|angry|Я В БЕШЕНСТВЕ|злость
nas|elephant|laugh|ХОРОШО СИДИМ|хорошо
nas|elephant|sleep|ДУМАЮ|мысли
nas|goose|love|СПАСИБО, МОЙ ГУСЬ|спасибо
nas|goose|flat|ЗАПОМНЮ|месть
nas|bulb|sleep|ПЕРЕГОРЕЛ|выгорание
nas|bulb|laugh|ГЕНИАЛЬНО|гений
nas|penguin|love|НУ ТЫ И ПИНГВИН|пингвин
nas|pelmen|love|ПРИЛИП К ТЕБЕ|любовь
nas|fish|cry|Я КАК РЫБА|молчу
nas|fish|cool|ПЛЫВУ|плыву
nas|clock|angry|ОПЯТЬ УТРО|понедельник
nas|ficus|wow|Я ЭТО ВИДЕЛ|видел фикус
nas|ficus|sleep|ПОЛЕЙТЕ МЕНЯ|устал
nas|alien|cry|ЗАБЕРИТЕ МЕНЯ|домой инопланетянин
nas|alien|laugh|Я НЕ ОТСЮДА|чужой
nas|ghost|love|Я ПРОЗРАЧНО НАМЕКАЮ|намёк
nas|jacket|sleep|Я ИЗ ДОМА НИ НОГОЙ|дом
nas|battery|laugh|ПОТЕПЛЕЛО|тепло
nas|slipper|cool|НЕ ЗАЛЕТАЙ|тапок
eda|pelmen|angry|НЕ ЕШЬ МЕНЯ|пельмень
eda|pelmen|laugh|СО СМЕТАНОЙ|пельмени
eda|mayo|love|В ЛЮБОЕ БЛЮДО|майонез
eda|mayo|cry|ДОСТАЮТ ИЗ-ПОД ПОЛЫ|майонез запрет
eda|cake|laugh|ЗАВТРА НА ДИЕТУ|диета торт
eda|cake|cool|Я ПОСЛЕ ШЕСТИ|диета
eda|airfryer|cool|В МЕНЯ ВЛЕЗЕТ ВСЁ|аэрогриль
eda|airfryer|love|КРЫЛЫШКИ ГОТОВЫ|крылышки
eda|fridge|love|ОТКРОЙ МЕНЯ|ночь еда
eda|fridge|wow|ОПЯТЬ ТЫ?|ночной дожор
eda|tea|love|ПО ЧАЙКУ?|чай
eda|tea|cry|ОСТЫЛ|чай
eda|kettle|love|СТАВЛЮ ЧАЙ|чай
eda|berry|love|СЛАДКАЯ ВАША|клубника
eda|banana|laugh|ЧИСТО Я|банан
eda|fish|love|ПОД ШУБОЙ ТЕПЛО|селёдка
eda|ikra|sleep|БУТЕР СЧАСТЬЯ|икра
eda|cactus|laugh|ТЕКИЛА?|вечеринка
eda|dog|side|ТЫ ЭТО ДОЕШЬ?|еда собака
eda|cat|wow|МИСКА ПОЛУПУСТАЯ|кот еда
rab|clock|cool|18:00, Я ПОШЁЛ|работа домой
rab|clock|cry|ТОЛЬКО ВТОРНИК|неделя
rab|goose|flat|СОЗВОН НА СОЗВОН|работа созвон
rab|goose|sleep|Я НА МЬЮТЕ|созвон
rab|robot|sleep|ЗАМЕНИЛИ НЕЙРОСЕТЬЮ|ии работа
rab|robot|angry|ДЕДЛАЙН ВЧЕРА|дедлайн
rab|printer|sleep|ЗАЖЕВАЛ ОТЧЁТ|отчёт
rab|cat|cool|Я НА УДАЛЁНКЕ|удалёнка
rab|bear|laugh|В ПЯТНИЦУ РЕШИМ|пятница
rab|penguin|laugh|УВОЛЕН И СЧАСТЛИВ|увольнение
rab|capy|side|ПРЕМИИ НЕ БУДЕТ|премия
rab|elephant|flat|РАБОТА НЕ ВОЛК|волк
rab|bus|cry|ОПОЗДАЛ|опоздание
rab|bus|sleep|СПЛЮ СТОЯ|утро метро
rab|stamp|love|СОГЛАСОВАНО|да
rab|list|wow|ЕЩЁ 47 ПРАВОК|правки
rab|owl|love|НОЧНАЯ СМЕНА|ночь
rab|fish|flat|ПЯТНИЦА?|пятница
lov|berry|love|ТЫ МОЯ КЛУБНИКА|любовь
lov|pigeon|love|ГОЛУБЬ МОЙ|любовь
lov|penguin|love|КАМЕШЕК ТЕБЕ|пингвин любовь
lov|frog|love|ПОЦЕЛУЙ, ПРЕВРАЩУСЬ|жаба царевна
lov|robot|love|ОШИБКА 404: СЕРДЦЕ|любовь
lov|cactus|love|КОЛЮЧИЙ, НО ТВОЙ|кактус любовь
lov|bear|love|МИШКА ТВОЙ|любовь
lov|battery|love|СОГРЕЮ|тепло
lov|kettle|love|ВСКИПЕЛ ОТ ЛЮБВИ|любовь
lov|dog|love|САМЫЙ ЛУЧШИЙ|любовь
lov|ghost|love|ГОСТИНГ ОКОНЧЕН|вернулся
lov|phone|love|ТЫ НАПИСАЛ!|сообщение
lov|mandarin|love|ТЫ МОЯ ДОЛЬКА|любовь
lov|cat|love|РАЗРЕШАЮ ГЛАДИТЬ|кот
dom|slipper|side|ГДЕ ВТОРОЙ?|тапок
dom|slipper|love|НАДЕНЬ, ПОЛ ХОЛОДНЫЙ|мама
dom|bulb|cry|КТО МЕНЯ ВЫКРУТИЛ?|подъезд
dom|bulb|love|ВЫКЛЮЧАЙ СВЕТ|мама
dom|battery|sleep|ЛЕДЯНАЯ|холод
dom|battery|angry|СТУЧАТ ПО МНЕ|соседи
dom|clock|sleep|СОСЕД, 07:01|перфоратор
dom|tv|angry|СОСЕДИ, ТИШЕ!|соседи
dom|kettle|sleep|ОТКЛЮЧИЛИ ВОДУ|вода жкх
dom|fridge|sleep|ГУДЮ ПО НОЧАМ|холодильник
dom|ficus|love|ПОГОВОРИ СО МНОЙ|фикус
dom|ficus|cry|ЗАБЫЛИ ПОЛИТЬ|фикус
dom|elephant|love|НА СЧАСТЬЕ, 7 ШТУК|слоники сервант
dom|bus|angry|ЗАДНЯЯ ДВЕРЬ!|маршрутка
dom|bus|wow|НА ОСТАНОВКЕ!|маршрутка
dom|snow|angry|ОПЯТЬ НЕ ЧИСТЯТ|снег дворник
dom|dog|sleep|САМ ГУЛЯЙ|собака
dom|jacket|flat|ЗИМА БЛИЗКО|холодно
dom|jacket|cry|МОЛНИЮ ЗАЕЛО|куртка
gor|omsk|flat|НЕ ПЫТАЙТЕСЬ ПОКИНУТЬ|омск
gor|pigeon|cool|ПИТЕРСКИЙ|питер голубь
gor|bear|ok|СИБИРЬ НА СВЯЗИ|сибирь
gor|fish|cool|МУРМАНСК ТУТ|мурманск
gor|snow|ok|НОРИЛЬСК, МИНУС 40|норильск холод
gor|canister|side|ЧУКОТКА ДЕШЕВЛЕ|чукотка бензин
gor|bus|cool|МОСКВА, ПРОБКА 10|москва пробка
gor|mandarin|cool|СОЧИ, +18|сочи тепло
gor|tea|ok|КАЗАНЬ, ЧАК-ЧАК|казань
gor|pelmen|cool|ИЖЕВСК РУЛИТ|ижевск пельмени
gor|goose|ok|НИЖНИЙ НЕ НИЖЕ|нижний новгород
gor|elephant|ok|САМАРА ГОРОДОК|самара
gor|cat|ok|ЕКБ НА МЕСТЕ|екатеринбург
gor|mayo|ok|ЕКБ, СТОЛИЦА МАЙОНЕЗА|екатеринбург майонез
gor|capy|ok|АЛМАТЫ СМОТРИТ|алматы казахстан
gor|bulb|ok|БИШКЕК СВЕТИТ|бишкек киргизия
gor|frog|ok|МИНСК СПОКОЕН|минск беларусь
gor|plane|laugh|ТБИЛИСИ, МЫ ТУТ|тбилиси релокация
gor|plane|love|БАЛИ НЕ ПРИНЯЛ|бали релокация
gor|omsk|cry|А МЕНЯ СПРОСИЛИ?|омск столица
ras|popper|cool|К РАССТРЕЛУ ГОТОВ|расстрел готов хлопушка
ras|goose|laugh|ЗАПИСАЛСЯ НА РАССТРЕЛ|расстрел запись
ras|ticket|cool|НА РАССТРЕЛ БЕЗ ОЧЕРЕДИ|расстрел вип
ras|stamp|laugh|К РАССТРЕЛУ!|расстрел печать приговор
ras|stamp|love|ПОМИЛОВАН|помилование прощён
ras|popper|angry|ЦЕЛЬСЯ, ПЛИ!|расстрел команда
ras|popper|cry|ОСЕЧКА|не сработало
ras|cat|flat|РАССТРЕЛЯЙТЕ МОЙ ПОНЕДЕЛЬНИК|расстрел понедельник
ras|pelmen|love|ПОСЛЕДНЕЕ ЖЕЛАНИЕ: СМЕТАНА|последнее желание расстрел
ras|mayo|love|ПОСЛЕДНЕЕ БЛЮДО: ОЛИВЬЕ|последнее желание расстрел
ras|clock|flat|РАССТРЕЛ В 00:01|время расстрел
ras|window|sleep|ПАЛАЧ НА ОБЕДЕ|расстрел окно обед
ras|window|flat|РАССТРЕЛ ПЕРЕНЕСЛИ|перенос
ras|list|cool|ВЫ В СПИСКАХ НА 1 ЯНВАРЯ|список расстрел
ras|list|laugh|МЕСТ НЕТ, ЖДИТЕ 2028|расстрел мест нет
ras|brick|love|ВСТАНЬТЕ РОВНЕНЬКО|стена расстрел
ras|brick|wink|СТЕНА СВОБОДНА|стена
ras|brick|angry|НЕ ПРИСЛОНЯТЬСЯ|стена
ras|penguin|side|МОЖНО СНАЧАЛА ЧАЙ?|расстрел чай
ras|capy|sleep|РАЗБУДИТЕ К РАССТРЕЛУ|расстрел сон
ras|dog|ok|РАССТРЕЛЯЛИ КОРМОМ|расстрел собака
ras|tree|cool|РАССТРЕЛЯЛИ ДОЖДИКОМ|мишура расстрел
ras|bear|laugh|РАССТРЕЛ КОНФЕТТИ|конфетти расстрел
ras|snow|wink|СНЕЖКОМ, НЕ БОЛЬНО|снежок расстрел
ras|mandarin|wink|МАНДАРИНОМ В УПОР|мандарин расстрел
ras|frog|side|РАССТРЕЛ ПЛАТНЫЙ?|расстрел сколько стоит
ras|rub|wink|РАССТРЕЛ В РАССРОЧКУ|расстрел деньги
ras|phone|wink|ВАМ ПУШ: К СТЕНЕ|уведомление расстрел
ras|router|cry|РАССТРЕЛ НЕ ГРУЗИТСЯ|расстрел интернет
ras|bus|laugh|ДО СТЕНЫ БЕЗ ПЕРЕСАДОК|маршрутка расстрел
ras|owl|side|А МОЖНО В 2028-М?|отсрочка расстрел
ras|alien|cry|Я ПРОСТО ПРОЛЕТАЛ|случайно расстрел
ras|elephant|wow|В МЕНЯ НЕ ПОПАДУТ|мимо расстрел
ras|cactus|side|ПОВЯЗКУ НЕ НАДО|расстрел смелый
ras|tv|wow|СРОЧНО: ОЧЕРЕДЬ К СТЕНЕ|новости расстрел
ras|ghost|laugh|РАССТРЕЛЯН, ДОВОЛЕН|расстрелян отзыв
ras|ghost|cool|5 ЗВЁЗД, СОВЕТУЮ|отзыв расстрел
ras|jacket|cool|Я В БРОНЕ|пуховик расстрел
ras|cake|wow|ТОЛЬКО НЕ В ТОРТ|расстрел торт
ras|robot|flat|ПРИГОВОР СГЕНЕРИРОВАН|нейросеть приговор
old|cat|love|У МЕНЯ ЛАПКИ|лапки кот не могу
old|cat|side|ОКАК|окак кот
old|cat|cry|ЗА ЧТО?|кот грустный
old|dog|laugh|МНОГО ВАУ|доге doge вау
old|dog|ok|ДРАТУТИ|дратути привет
old|fish|love|ПРОСТО ПОКАЗЫВАЕМ|рыбов продаёте красивое
old|fish|flat|РЫБОВ НЕ ПРОДАЁМ|рыбов продаёте
old|goose|side|Я ВАС НЕ ЗВАЛ|вы кто такие
old|goose|wow|А ЧТО, ТАК МОЖНО БЫЛО?|так можно было
old|bear|side|ЖДУ|ждун жду
old|elephant|flat|СИЖУ, ЖДУ|ждун
old|owl|angry|АСТРОЛОГИ ОБЪЯВИЛИ НЕДЕЛЮ|астрологи герои неделя
old|capy|laugh|НЕ БЛАГОДАРИ|пожалуйста
old|frog|sleep|ЖИЗНЬ ЕСТЬ БОЛЬ|боль грусть
old|frog|ok|ПО СРЕДАМ, ЧУВАКИ|среда жаба
old|kettle|flat|Я СДЕЛЯЛЬ|сделал
old|robot|wow|ЭТО НЕ БАГ, А ФИЧА|баг фича программист
old|robot|ok|ТЫЖПРОГРАММИСТ|программист почини
old|pigeon|wow|ЭТО БАБОЧКА?|это голубь аниме
old|pigeon|sleep|КАК-ТО ТАК|вот так
old|penguin|cry|НЕ ФАРТАНУЛО|к успеху шёл
old|penguin|wink|К УСПЕХУ ШЁЛ|успех
old|berry|side|НОРМАЛЬНО ЖЕ ОБЩАЛИСЬ|общались обида
old|berry|wow|ВОТ ЭТО ПОВОРОТ!|поворот неожиданно
old|banana|side|А ТЫ ТОЧНО ПРОДЮСЕР?|продюсер
old|banana|angry|ТЫ ВТИРАЕШЬ МНЕ ДИЧЬ|дичь врёшь
old|cake|wink|БАБУШКА СКАЗАЛА, Я КРАСИВЫЙ|красивый бабушка
old|cactus|wink|СЛОЖНА, НЕПОНЯТНА|сложно непонятно
old|bulb|love|ДЕРЖИ В КУРСЕ|в курсе
old|alien|wow|БЕДЫ С БАШКОЙ|голова
old|brick|side|НЕЛЬЗЯ ПРОСТО ТАК ВЗЯТЬ|нельзя просто взять боромир
old|slipper|side|А ГОЛОВУ ТЫ НЕ ЗАБЫЛ?|мама
old|tv|cry|КИНА НЕ БУДЕТ|электричество кончилось
old|tea|laugh|НУ, ЗА ВСТРЕЧУ|тост
old|clock|laugh|ПЯТЬ МИНУТ, ПОЛЁТ НОРМАЛЬНЫЙ|полёт нормальный
old|ghost|flat|И ТИШИНА|тишина
old|list|sleep|ДАВАЙ ПО НОВОЙ, МИША|миша по новой
old|phone|flat|АБОНЕНТ НЕ АБОНЕНТ|абонент недоступен
old|jacket|side|ЖАРИТ НЕ ПО-ДЕТСКИ|жарко
old|snow|side|ПЕРЕВЕРНИ КАЛЕНДАРЬ|сентябрь календарь
old|bus|flat|ОСТАНОВИТЕ, Я СОЙДУ|земля остановите
old|mandarin|sleep|ПУ-ПУ-ПУ|пупупу
old|pelmen|side|Я У МАМЫ ИНЖЕНЕР|инженер
old|pelmen|wink|ТОЛЬКО ДЛЯ СВОИХ|свои
old|fridge|cool|ДЕД ИНСАЙД|1000-7 гуль
old|airfryer|wow|ГОРИ ОНО ВСЁ|огонь горит
old|rub|laugh|ШАХ И МАТ|шах мат победа
old|window|laugh|ВСЁ ФИГНЯ, ДАВАЙ ЗАНОВО|заново
old|stamp|wow|СЛЕДСТВИЕ УСТАНОВИЛО|следствие
old|popper|side|ВАНГУЮ|прогноз будущее
old|ikra|angry|ДЕНЬГИ ДАЙ|деньги
mem|bear|wow|ВАЙБ|вайб настроение
mem|bear|love|КРАШ|краш нравится
mem|capy|wink|СКУФИДОН ЗАВЁЛСЯ|скуф
mem|berry|cool|АЛЬТУШКА С ГОСУСЛУГ|альтушка скуф госуслуги
mem|frog|cool|СИГМА|сигма
mem|robot|side|БРЕЙНРОТ|брейнрот нейрослоп
mem|goose|cool|ГЕРОЙ ЭДИТА|эдит
mem|dog|love|ПИББЛ НА СЁРФЕ|пиббл бульдог
mem|cat|ok|КОТОСТЬ|котость
mem|elephant|laugh|ЭВЕРЕСТ НА ФОНЕ МЕНЯ|эверест фон
mem|tea|laugh|ДАТТЕБАЁШЕЧКИ|охаёшечки
mem|fridge|flat|ПРАЙМ ПРОШЁЛ|прайм
pol|tv|wow|МЫ ВАМ ВСЁ ОБЪЯСНИМ|телевизор эксперт
pol|bear|angry|КРАСНЫЕ ЛИНИИ КОНЧИЛИСЬ|красная линия
pol|printer|wow|ШТРАФ ЗА ПОИСК|штраф гуглить
pol|router|flat|СУВЕРЕННО НЕ РАБОТАЕТ|суверенный интернет
pol|elephant|side|ИНИЦИАТИВА ДЕПУТАТА|депутат
pol|goose|sleep|ЕДИНЫЙ ДЕНЬ ГОЛОСОВАНИЯ|выборы
pol|ficus|cool|САМЫЙ ЧЕСТНЫЙ ДЕПУТАТ|депутат фикус
pol|rub|angry|КЛЮЧЕВАЯ, ОПУСТИСЬ!|ставка цб
pol|slipper|flat|ЗАТЯНИТЕ ПОЯСА|экономия
pol|fridge|laugh|РАУНД ЗА МНОЙ|холодильник телевизор
otv|goose|love|ПРИВЕТ!|здравствуйте хай здарова
otv|dog|laugh|ЗДАРОВА, БРАТ|привет брат
otv|snow|wink|ВСЕМ КУ|привет ку
otv|capy|sleep|С ДОБРЫМ УТРОМ|утро привет
otv|owl|sleep|СПОКОЙНОЙ НОЧИ|ночь пока спать
otv|penguin|side|ПОКА|до свидания ушёл
otv|bus|laugh|ВСЁ, Я ПОЕХАЛ|пока ухожу
otv|bear|laugh|ДА!|да согласен
otv|cat|flat|НЕТ|нет отказ
otv|goose|angry|НЕТ!!!|нет категорически
otv|tea|side|50 НА 50|так себе сомнительно
otv|frog|flat|НЕ ЗНАЮ|незнаю хз
otv|kettle|wink|МОЖЕТ БЫТЬ|наверное возможно
otv|berry|love|ДАВАЙ!|давай согласен погнали
otv|cactus|angry|НЕ ДАВАЙ|против
otv|brick|cool|БАЗА|согласен база точно
otv|fish|cry|ИСПАНСКИЙ СТЫД|стыд кринж
otv|pigeon|cool|РЕСПЕКТ|уважение респект
otv|elephant|laugh|СОГЛАСЕН|да за
otv|mayo|angry|НЕ СОГЛАСЕН|против нет
otv|clock|side|ПОТОМ|позже не сейчас
otv|clock|angry|ПРЯМО СЕЙЧАС|срочно сейчас
otv|robot|ok|ПРИНЯТО|окей понял
otv|robot|flat|НЕ ПОНЯЛ|что непонятно
otv|capy|ok|ОКЕЙ|ок ладно
otv|slipper|angry|ХВАТИТ|стоп перестань
otv|cake|love|СПАСИБО!|благодарю
otv|pelmen|love|ПОЖАЛУЙСТА|пожалуйста прошу
otv|cat|cry|ПРОСТИ|извини сорри
otv|dog|ok|ПРОЩАЮ|мир извинение
otv|popper|laugh|ПОЗДРАВЛЯЮ!|праздник поздравление
otv|berry|cool|КРАСАВА|молодец красавчик
otv|banana|laugh|АХАХАХА|смешно ахаха ору
otv|ghost|laugh|Я УМЕР ОТ СМЕХА|смешно ору ахаха
otv|ghost|cry|НЕ СМЕШНО|не смешно
otv|bear|love|ОБНЯЛ|обнимаю поддержка
otv|battery|love|ДЕРЖИСЬ|поддержка
otv|tree|wink|ВСЁ БУДЕТ ХОРОШО|поддержка надежда
otv|cactus|flat|И ЧТО ДАЛЬШЕ?|и что ну
otv|fridge|side|А ДОКАЖИ|пруф докажи
otv|list|side|ПРУФЫ БУДУТ?|доказательства пруф
otv|bulb|wow|ТОЧНО!|идея понял эврика
otv|alien|side|СОМНЕВАЮСЬ|сомнение
otv|stamp|ok|ПОДТВЕРЖДАЮ|да подпись
otv|stamp|angry|МИМО КАССЫ|нет отказ
otv|goose|laugh|ЭТО К ТЕБЕ|ты
otv|penguin|cry|ОБИДНО|обида
otv|tv|laugh|ПОВТОРИ НА БИС|ещё раз
otv|bear|sleep|СКУЧНО|скучно
otv|pigeon|angry|ТЫ СЕРЬЁЗНО?|серьёзно
otv|phone|side|НАПИШИ В ЛИЧКУ|личка
otv|ticket|laugh|ЗАНИМАЙТЕ ОЧЕРЕДЬ|очередь
slo|goose|flat|Я|я слово
slo|goose|side|ТЫ|ты слово
slo|pelmen|laugh|МЫ|мы слово
slo|pigeon|side|ОНИ|они слово
slo|bear|ok|МОЙ БРАТ|брат друг
slo|cat|ok|МОЙ КОТ|кот слово
slo|slipper|ok|МОЯ МАМА|мама слово
slo|kettle|angry|МОЙ НАЧАЛЬНИК|босс работа
slo|phone|cry|МОЯ БЫВШАЯ|бывшая
slo|jacket|flat|МОЙ БЫВШИЙ|бывший
slo|window|side|СОСЕД|сосед
slo|tv|flat|ГОСУДАРСТВО|власть
slo|brick|flat|НЕ|не частица
slo|brick|ok|И|и союз
slo|tea|ok|ИЛИ|или союз
slo|fish|side|НО|но союз
slo|robot|side|ЕСЛИ|если союз
slo|bulb|ok|ПОТОМУ ЧТО|потому причина
slo|clock|ok|ПОКА ЧТО|пока время
slo|owl|side|КТО?|кто вопрос
slo|fish|wow|ЧТО?|что вопрос
slo|bus|side|КУДА?|куда вопрос
slo|omsk|side|ГДЕ?|где вопрос
slo|frog|wow|КАК?|как вопрос
slo|cat|wow|ПОЧЕМУ?|почему вопрос
slo|kettle|flat|ЗАЧЕМ?|зачем вопрос
slo|rub|side|СКОЛЬКО?|сколько вопрос цена
slo|list|wow|С КЕМ?|с кем вопрос
slo|dog|love|ХОЧУ|хочу желание
slo|dog|side|НЕ ХОЧУ|не хочу лень
slo|capy|flat|НЕ БУДУ|не буду отказ
slo|bear|angry|НАДО|надо нужно
slo|popper|wow|МОГУ|могу
slo|penguin|ok|ИДУ|иду
slo|clock|flat|ЖДУ ОТВЕТА|жду ответ
slo|berry|love|ЛЮБЛЮ|люблю любовь
slo|mayo|side|НЕ ЛЮБЛЮ|не люблю
slo|snow|love|СКУЧАЮ|скучаю
slo|robot|laugh|РАБОТАЮ|работаю
slo|fridge|sleep|ОТДЫХАЮ|отдых
slo|pelmen|ok|ЕМ|ем еда
slo|canister|laugh|ПЬЮ|пью
slo|battery|sleep|УСТАЛ|устал
slo|plane|love|В ОТПУСК|отпуск куда
slo|omsk|love|В ОМСК|омск куда
slo|window|flat|В МФЦ|мфц куда
slo|fridge|ok|ДОМОЙ|дом куда
slo|brick|wink|К СТЕНЕ|стена куда
slo|rub|cry|ДЕНЕГ НЕТ|деньги нет
slo|rub|laugh|ДЕНЬГИ ЕСТЬ|деньги есть
slo|clock|wow|ЗАВТРА|завтра время
slo|clock|sleep|ВЧЕРА|вчера время
slo|tree|laugh|НА НОВЫЙ ГОД|новый год время
slo|alien|flat|НИКОГДА|никогда время
slo|alien|laugh|ВСЕГДА|всегда время
slo|elephant|wow|ОЧЕНЬ|очень сильно
slo|cactus|ok|ЧУТЬ-ЧУТЬ|немного мало
slo|berry|ok|ХОРОШО|хорошо
slo|fish|cry|ПЛОХО|плохо
slo|cake|laugh|ВКУСНО|вкусно еда
slo|rub|angry|ДОРОГО|дорого цена
slo|ghost|ok|БЕСПЛАТНО|даром бесплатно
slo|frog|love|КРАСИВО|красиво
slo|frog|angry|СТРАННО|странно
slo|champ|laugh|ВЕСЕЛО|весело праздник
slo|bear|cry|СТРАШНО|страшно
slo|printer|flat|ЗАПРЕЩЕНО|нельзя запрет
slo|printer|laugh|РАЗРЕШЕНО|можно
slo|phone|laugh|ПОЗВОНИ|звонок
slo|list|ok|ЗАПИШИ МЕНЯ|запись список
mat|goose|cool|ТЕБЯ ЭТО ЕБАТЬ НЕ ДОЛЖНО|ебать не должно мат
mat|cat|flat|ПОХУЙ|пофиг мат
mat|cat|wow|ОХУЕТЬ|офигеть мат
mat|bear|wow|ПИЗДЕЦ|капец мат
mat|berry|laugh|ЗАЕБИСЬ|отлично мат
mat|pelmen|cry|БЛЯТЬ|блин мат
mat|dog|wow|НИХУЯ СЕБЕ|ничего себе мат
mat|penguin|flat|НАХУЙ НАДО|не надо мат
mat|penguin|angry|ИДИ НАХУЙ|послать мат
mat|robot|angry|НИХУЯ НЕ РАБОТАЕТ|сломалось мат
mat|battery|cry|Я ЗАЕБАЛСЯ|устал мат
mat|frog|side|НЕ ПИЗДИ|не ври мат
mat|pigeon|laugh|ПИЗДАТО|круто мат
mat|kettle|angry|ХУЛИ НАДО?|чего надо мат
mat|owl|flat|ХУЙ ЕГО ЗНАЕТ|не знаю мат
mat|rub|cry|ДЕНЕГ НИХУЯ|денег нет мат
mat|clock|angry|СКОЛЬКО, БЛЯТЬ, ЖДАТЬ?|очередь мат
mat|goose|angry|КОГДА, БЛЯТЬ?|когда мат
mat|elephant|cool|ЕБАТЬ Я КРАСАВЧИК|красавчик мат
mat|bus|cry|ЕБАНЫЙ АВТОБУС|маршрутка мат
mat|router|angry|ЕБУЧИЙ ВАЙФАЙ|интернет мат
mat|ghost|side|НУ И ХУЙ С НИМ|забей мат
mat|capy|sleep|ЗАЕБАЛИ ВСЕ|устал от всех мат
mat|fish|flat|ХУЙНЯ КАКАЯ-ТО|ерунда мат
mat|cactus|angry|НЕ БЕСИ, БЛЯТЬ|злой мат
mat|slipper|wow|ЁБ ТВОЮ МАТЬ|мат
mat|tv|flat|ОПЯТЬ ПИЗДЯТ|врут телевизор мат
mat|cake|cool|ВСЁ ПО КАЙФУ, БЛЯ|кайф мат
mat|brick|laugh|ВСЕМ К СТЕНЕ, БЛЯТЬ!|стена мат
mat|tea|flat|СИЖУ, ОХУЕВАЮ|офигеваю мат
mat|phone|angry|ХВАТИТ ЗВОНИТЬ, БЛЯТЬ|спам звонки мат
mat|jacket|wow|ДУБАК ПИЗДЕЦ|холод мат
mem|champ|laugh|БОГДАН, ПОШУТИ!|богдан лисевский квн комик стендап юмор
mem|tv|love|БОГДАН, ВЫ СНИМАЕТЕ?|богдан лисевский блогер видео
mem|bulb|laugh|ШУТКА ЗАШЛА|юмор квн комик стендап лисевский
mem|cactus|side|ЗАЛ МОЛЧИТ|шутка не зашла квн стендап лисевский
mem|goose|side|ЭТО БЫЛА ШУТКА?|юмор квн стендап лисевский
mem|popper|love|ДАЙТЕ ПЯТЁРКУ|квн жюри оценка пять
mem|owl|flat|ЖЮРИ НЕ ПОНЯЛО|квн жюри оценка
ras|goose|cool|ЧЁ, ПЕРВЫЙ РАЗ?|первый раз расстрел стена спокойно
ras|penguin|wow|ПЕРВЫЙ. А ВЫ?|первый раз расстрел стена
ras|capy|flat|ДА Я ТУТ ПОСТОЯННО|первый раз расстрел стена каждый год
ras|goose|side|КТО ПОСЛЕДНИЙ?|очередь расстрел стена
ras|bear|ok|ВЫ ЗА МНОЙ|очередь расстрел стена
ras|pigeon|side|МНЕ ТОЛЬКО ПОСТОЯТЬ|очередь расстрел стена
ras|window|sleep|ПЕРЕРЫВ 15 МИНУТ|окно очередь расстрел
ras|list|side|А СПРАВКУ ВЗЯЛИ?|справка документы расстрел
ras|ticket|cry|ТАЛОН ПРОСРОЧЕН|талон очередь расстрел
ras|window|angry|ПРИХОДИТЕ ЗАВТРА|окно очередь расстрел
ras|cat|side|ПОСЛЕДНЕЕ СЛОВО МОЖНО СТИКЕРОМ?|последнее слово расстрел
ras|cactus|cool|ЖИЛ БЕЗ СТРАХА, СТОЮ БЕЗ ТАЛОНА|без страха расстрел талон
ras|slipper|side|ШАПКУ ХОТЬ НАДЕНЬ|мама расстрел холодно
ras|tea|ok|ВАМ С САХАРОМ?|чай последнее желание расстрел
ras|brick|cool|СПИНУ РОВНЕЕ, ФОТО НА ТАЛОН|стена фото расстрел
ras|dog|laugh|МЫ КОМПАНИЕЙ, ВТРОЁМ|группа расстрел друзья
ras|owl|flat|ГРУППАМИ ДЕШЕВЛЕ|группа скидка расстрел
ras|frog|ok|Я ВООБЩЕ-ТО ЗА БАХИЛАМИ|бахилы случайно расстрел
ras|snow|side|ДО ВЕСНЫ ПОДОЖДЁТЕ?|весна растаю расстрел
ras|clock|side|ОПОЗДАВШИХ НЕ РАССТРЕЛИВАЕМ|опоздал время расстрел
otv|owl|wow|ЧТО ЭТО, ТАК И НЕ ПОНЯЛ|не понял что это самоирония непонятно вопрос сова
`;
/* гифка: тема|персонажи|выражения|движение|фон|эффект|ПОДПИСЬ|слова */
var G=`
hit|goose|angry|zoom|brick||КОГДА? КОГДА? КОГДА?|когда гусь
hit|brick|wow|land|brick|bang|ВСЕМ К СТЕНЕ!|стена
hit|penguin|flat|walk|mount|snow|УШЁЛ ИСКАТЬ ИНТЕРНЕТ|пингвин горы
hit|airfryer|laugh|dance|disco||ПОКА ЖАРЯТСЯ КРЫЛЫШКИ|аэрогриль танец
mem|jacket|wow|inflate|water|rain|ПОПАЛ ПОД ДОЖДЬ|самонадутие куртка
pol|printer|angry|shake|tribune|paper|НОВЫЙ ЗАКОН КАЖДЫЕ 5 МИНУТ|принтер дума
net|router|cry|breathe|dump|load|ОТКРЫВАЮ КАРТИНКУ. ДЕНЬ ТРЕТИЙ|интернет замедление
pol|omsk|laugh|drive|road||СТОЛИЦА ПОЕХАЛА|омск столица
mem|capy|cool|nod|sun||ВСЕХ МОГНУЛА|могнул капибара
nas|plane|side|pace|snowy||ВЫЛЕТ ЧЕРЕЗ 5 МИНУТ|самолёт рейс
din|canister|cool|bounce|gas|money|УТРОМ 95, ВЕЧЕРОМ 100|бензин цена
mem|berry+banana|cry+cool|part|pink|rain|СЕРИЯ 40. ОН УХОДИТ|нейрофрукты
pol|tea+kettle|flat+flat|nod|office||РАУНД ПРОШЁЛ КОНСТРУКТИВНО|переговоры
ng|popper|laugh|shake|night|conf|1 ЯНВАРЯ, 00:01|хлопушка расстрел
mem|cake|flat|flip|kitchen||ТОРТИК. В РАЗРЕЗЕ. ТОРТИК|тортик
pol|cat|angry|pace|kitchen||МОИ 18 КВАДРАТНЫХ МЕТРОВ|кот норма
net|list|side|zoom|office|load|ИЩЕМ ВАС В БЕЛОМ СПИСКЕ…|белый список
ng|snow|cry|melt|water||ЯНВАРЬ. ПЛЮС ПЯТЬ|снеговик погода
din|frog|wow|zoom|kitchen|money|УВИДЕЛ ЦЕНУ НА ИКРУ|жаба дорого
pol|mayo|cry|shake|tribune|stampx|МАЙОНЕЗ, ПРОЩАЙ|майонез запрет
mem|robot|laugh|spin|road|snow|ПУХОСОС НА СМЕНЕ|пухосос
och|cat+goose+pelmen|flat+angry+sleep|queue|office||ОЧЕРЕДЬ ДВИЖЕТСЯ|очередь
nas|brick|flat|land|dump||ОБСТАНОВКА СТАБИЛЬНАЯ|кирпич
din|owl|sleep|sway|night|zzz|ЖДУ, КОГДА СНИЗЯТ СТАВКУ|ставка цб
mem|phone+berry|angry+cry|shake|pink||ВОЗЬМИ ТЕЛЕФОН, ДЕТКА|телефон
pol|tv+fridge|laugh+cry|bounce|kitchen||ТЕЛЕВИЗОР ПРОТИВ ХОЛОДИЛЬНИКА|телевизор холодильник
pol|stamp|angry|stomp|tribune|stampx|ЗАПРЕТИТЬ ЗАПРЕЩАТЬ|запрет дума
pol|stamp|laugh|stomp|tribune|oks|В ПЕРВОМ, ВТОРОМ И ТРЕТЬЕМ|закон чтение дума
pol|bear|cool|nod|tribune||ВСЁ ИДЁТ ПО ПЛАНУ|план
pol|bear+rub|cool+cry|part|tribune||РУБЛЬ, ТЫ КУДА?|рубль курс
pol|elephant|cool|walk|sun||НАШ СЛОН ПРИШЁЛ|наш слон
pol|pigeon+pigeon+pigeon|angry+cool+laugh|bounce|road||НАС 25 ТЫСЯЧ|голуби
pol|list|cool|sway|office||ЩАС ПОКАЖУ, ОТКУДА ГОТОВИЛОСЬ|карта
pol|phone|laugh|bounce|gas||ДАЖЕ НА ПАРКОВКЕ ЛОВИТ|мессенджер макс max
pol|phone|cool|land|office|bang|УСТАНОВИЛСЯ САМ|мессенджер макс max
pol|window|sleep|breathe|office|zzz|ВАШ ЗВОНОК ОЧЕНЬ ВАЖЕН|прямая линия
pol|omsk+bear|love+wow|sway|road|conf|ОМСК, ТЕПЕРЬ ТЫ СТОЛИЦА|омск
pol|cactus|cool|nod|tribune||АНАЛОГОВ НЕТ|импортозамещение
pol|rub|wow|flip|tribune|money|ОТРИЦАТЕЛЬНЫЙ РОСТ|экономика рубль
pol|snow+list|cry+angry|shake|office||ПОПАЛ В РЕЕСТР ЖЕНАТЫХ|реестр
pol|slipper|laugh|walk|road|money|50 РУБЛЕЙ ЗА КИЛОМЕТР|ходьба выплаты
pol|ghost|cool|fade|tribune||НУ ВСЁ, ПОЛНОМОЧИЯ ВСЁ|полномочия
pol|fish|wow|sway|office|quest|НА ПРЯМОЙ ЛИНИИ ПРО РЫБУ|прямая линия
pol|champ|cry|shake|tribune|stampx|ДЕТСКОЕ ШАМПАНСКОЕ ВНЕ ЗАКОНА|шампанское запрет
pol|goose|cool|nod|office||ДИВАННЫЙ ЭКСПЕРТ|политолог
pol|ticket|laugh|flip|tribune|conf|ВАШ ГОЛОС ОЧЕНЬ УЧТЁН|выборы
pol|pelmen|side|breathe|dump||Я ВНЕ ПОЛИТИКИ|политика
pol|alien|wow|zoom|night|quest|ЧИТАЕТ НАШИ НОВОСТИ|новости инопланетянин
pol|robot+printer|cool+laugh|bounce|office|paper|НЕЙРОСЕТЬ ПИШЕТ ЗАКОНЫ|нейросеть закон
pol|bulb|cry|blink|tribune||НАЛОГ НА СВЕТ. И НА ТЬМУ|налог
mem|alien+penguin+goose|laugh+cool+laugh|dance|disco||ФИЛЯЙ, ФИЛЯЙ!|рейв танец
mem|fish|laugh|dance|gas||КИЛЬКА НА ЗАПРАВКЕ|килька танец
mem|bus|laugh|drive|road||ОСТАНОВКА «СИКС-СЕВЕН»|67 маршрутка
mem|robot|laugh|sway|disco||СИКС-СЕВЕН. СИКС-СЕВЕН|67
mem|cat|cool|nod|road||ШОПИНГ, МОДНЫЙ ЛУК|котёнок наушники
mem|pelmen+cat|wow+side|zoom|water|quest|МУСЯ, ЭТО ТЫ?|муся
mem|dog|flat|breathe|water||ВОТ ТАКИЕ ДЕЛА, СОБАЧКА|собачка
mem|ghost|cry|pace|sun||БЭКРУМС, УРОВЕНЬ 0|backrooms
mem|cactus|cool|sway|pink||СЛИШКОМ НИШЕВО ДЛЯ ВАС|нишевость
mem|ghost|wow|inflate|sun||ВОЗДУХАН ОБЕЩАЛ|воздухан
mem|kettle|side|nod|office||МОЖНО. А ЗАЧЕМ?|зачем
mem|owl|love|sway|disco||2016-Й, Я СКУЧАЮ|ностальгия
mem|cat|side|zoom|pink||ОЧЕНЬ НЕОБЫЧНО, ЗАЙКА|зайка
mem|slipper|cool|spin|dump|bang|ТАКИМ В БОЮ ВЫ МЕНЯ НЕ ВИДЕЛИ|бой
old|cat|wow|land|kitchen|bang|МЫ ВСЁ УРОНИЛИ|наташа
old|cat+cat+cat|wow+wow+cry|bounce|kitchen||НАТАША, ВСТАВАЙ|наташа коты
old|goose|laugh|drive|dump||РАБОТЯГИ ЗАПУСТИЛИ ГУСЯ|гусь
old|bear|laugh|zoom|water||ПРЕВЕД!|медвед
old|pelmen|cry|melt|kitchen|rain|ПОТРАЧЕНО|потрачено
old|frog|cool|nod|sun||ЭТО БАЗА|база
old|mandarin|laugh|shake|sun|bang|ОРУ С ЭТОГО|смешно ахаха
old|berry|laugh|spin|pink|bang|ОР ВЫШЕ ГОР|смешно ахаха
old|elephant|wow|land|kitchen||А СЛОНА-ТО НЕ ЗАМЕТИЛИ|слон
old|penguin|side|pace|office||МЫ ВАМ ПЕРЕЗВОНИМ|перезвоним
old|dog|wow|sway|sun|quest|ШТО ПРОИСХОДИТ?|что
old|tv|sleep|blink|dump||НЕ ПЕРЕКЛЮЧАЙТЕСЬ|реклама
och|goose|angry|shake|office|quest|КТО КРАЙНИЙ?!|крайний
och|cat|side|peek|office||Я ТОЛЬКО СПРОСИТЬ|спросить
och|window|side|blink|office||ОБЕД С 13:00 ДО МАРТА|обед
och|capy|sleep|breathe|office|zzz|ПЕРЕДО МНОЙ 146 МИЛЛИОНОВ|очередь
och|ticket|wow|bounce|office|bang|МОЙ НОМЕР ВЫЗВАЛИ!|талон
och|printer|flat|shake|office|paper|СПРАВКА О ТОМ, ЧТО НУЖНА СПРАВКА|справка
och|pigeon+goose|angry+angry|shake|office||ВАС ТУТ НЕ СТОЯЛО!|ругань
och|stamp|flat|stomp|office||ОТКАЗАНО. СЛЕДУЮЩИЙ!|отказ
din|rub|sleep|melt|dump||ПАДАЮ, НО КРАСИВО|рубль
din|rub|wow|bounce|mount||КУРС ПОШЁЛ ГУЛЯТЬ|курс
din|ikra|cool|sway|pink|money|ИКРА ПОШТУЧНО, В РАССРОЧКУ|икра
din|canister+rub|cool+cry|part|gas||ДО ПОЛНОГО БАКА НЕ ХВАТИЛО|бензин
din|frog|cry|shake|dump|money|ЖАБА ДУШИТ|жадность
din|fridge|cry|blink|kitchen||ДО ЗАРПЛАТЫ ЕЩЁ НЕДЕЛЯ|зарплата
din|elephant|cry|zoom|kitchen|paper|ПРИШЛА КВИТАНЦИЯ|жкх
din|penguin|flat|walk|snowy|snow|ИПОТЕКА. ШАГ 1 ИЗ 348|ипотека
net|router|laugh|bounce|disco|conf|ИНТЕРНЕТ ДАЛИ!|интернет
net|phone|sleep|blink|dump||ОДИН ПРОЦЕНТ ЗАРЯДА|телефон
net|owl|wow|zoom|night||03:47. ЕЩЁ ОДИН РИЛС|рилс ночь
net|penguin+router|angry+cry|shake|mount||VPN, ТЫ ГДЕ?|впн
net|pigeon|cool|fly|mount||ГОЛУБИНАЯ ПОЧТА БЫСТРЕЕ|связь
net|robot|cry|shake|office|quest|НАЙДИТЕ ВСЕ СВЕТОФОРЫ|капча
net|list|cry|melt|dump||СПИСОК ОПЯТЬ ОБНОВИЛИ|белый список
net|ghost|side|peek|dump||ПРОЧИТАЛ И ПРОПАЛ|игнор
ng|tree+cat|wow+cool|part|snowy|snow|КОТ УЖЕ БЛИЗКО|ёлка кот
ng|tree|laugh|dance|disco|conf|Я СТОЮ ДО МАЯ|ёлка
ng|mandarin|laugh|bounce|snowy|snow|С НАСТУПАЮЩИМ!|новый год
ng|mandarin+mandarin+mandarin|cry+wow+cry|queue|kitchen||ТРЕТИЙ КИЛОГРАММ ЗА ВЕЧЕР|мандарины
ng|champ|laugh|shake|night|conf|С НОВЫМ ГОДОМ!|шампанское
ng|clock|wow|shake|night|snow|КУРАНТЫ БЬЮТ|полночь
ng|fridge|angry|shake|kitchen||ЭТО НА НОВЫЙ ГОД! НЕ ТРОГАЙ|холодильник
ng|pelmen|sleep|breathe|snowy|zzz|1 ЯНВАРЯ, 16:00|спать
ng|goose|wow|walk|kitchen||УХОЖУ, ПОКА НЕ НА СТОЛЕ|гусь
ng|snow+battery|love+love|part|snowy||ЗАПРЕТНАЯ ЛЮБОВЬ|снеговик батарея
ng|mayo|laugh|spin|kitchen|conf|ОЛИВЬЕ, ЧАС ПРОБИЛ|салат
nas|kettle|angry|shake|kitchen|fire|ЗАКИПАЮ|злость
nas|capy|flat|breathe|water|rain|МНЕ НОРМ|норм
nas|dog|flat|breathe|kitchen|fire|ВСЁ В ПОРЯДКЕ|пожар
nas|bear|angry|zoom|dump|bang|НЕ БУДИ|злость
nas|owl|sleep|sway|night|zzz|ЕЩЁ ПЯТЬ МИНУТ|спать
nas|bulb|laugh|blink|night|bang|ДОШЛО!|идея
nas|bulb|sleep|blink|dump||ПЕРЕГОРЕЛ|выгорание
nas|goose|love|bounce|pink|heart|СПАСИБО!|спасибо
nas|cactus|angry|sway|sun||НЕ ОБНИМАТЬ|злой
nas|alien|cry|peek|night||ЗАБЕРИТЕ МЕНЯ ОТСЮДА|домой
nas|elephant|cry|melt|water|rain|СЕГОДНЯ НЕ МОЙ ДЕНЬ|грусть
nas|mandarin|cool|spin|sun||НА СТИЛЕ|круто
eda|pelmen|wow|peek|water||НЕ ДОСТАВАЙ МЕНЯ|пельмень
eda|cake|love|sway|pink|heart|ДИЕТА С ПОНЕДЕЛЬНИКА|диета
eda|fridge|wow|zoom|night||ОПЯТЬ ТЫ? ДВА ЧАСА НОЧИ|дожор
eda|tea|love|breathe|kitchen|heart|ПО ЧАЙКУ?|чай
eda|dog+cake|love+wow|part|kitchen||ТЫ ЭТО БУДЕШЬ?|еда
eda|mayo|love|bounce|kitchen|heart|В ЛЮБОЙ НЕПОНЯТНОЙ СИТУАЦИИ|майонез
rab|clock|laugh|dance|office|conf|18:00. МЕНЯ НЕТ|домой
rab|clock|cry|melt|office||А ЕЩЁ ТОЛЬКО ВТОРНИК|неделя
rab|robot+goose|flat+cry|nod|office||СОЗВОН, ЧТОБЫ ОБСУДИТЬ СОЗВОН|созвон
rab|cat|cool|sway|kitchen||РАБОТАЮ ИЗ ДОМА. ЧЕСТНО|удалёнка
rab|list|wow|zoom|dump|paper|ЕЩЁ 47 ПРАВОК|правки
rab|bus|cry|shake|road|rain|БУДУ ЧЕРЕЗ ПЯТЬ МИНУТ|опоздание
rab|penguin|laugh|walk|sun|conf|УВОЛИЛСЯ|увольнение
lov|berry|love|bounce|pink|heart|ТЫ МОЯ ЯГОДКА|любовь
lov|penguin+penguin|love+love|nod|snowy|heart|ПРИНЁС ТЕБЕ КАМЕШЕК|любовь
lov|robot|love|shake|pink|heart|СЕРДЦЕ ПЕРЕГРЕЛОСЬ|любовь
lov|frog|love|zoom|pink|heart|ЦЕЛУЙ, НЕ БОЙСЯ|любовь
lov|cactus+jacket|love+cry|part|pink||ТОЛЬКО НЕ ОБНИМАЙ|любовь
lov|phone|love|bounce|pink|heart|НАПИСАЛА ПЕРВОЙ|сообщение
dom|slipper|angry|fly|kitchen|bang|МАМА, Я В ШАПКЕ!|тапок
dom|battery|cry|shake|snowy|snow|ОТОПИТЕЛЬНЫЙ СЕЗОН НАЧАЛСЯ|холодно
dom|clock|angry|shake|kitchen|bang|СОСЕД С ПЕРФОРАТОРОМ, 07:01|соседи
dom|tv+elephant|laugh+sleep|nod|kitchen||ТИХИЙ СЕМЕЙНЫЙ ВЕЧЕР|вечер
dom|ficus|cry|sway|office||ПОЛЕЙТЕ КТО-НИБУДЬ|фикус
dom|snow|angry|stomp|snowy|snow|ДВОРНИКА НЕ БУДЕТ|снег
gor|omsk|wow|zoom|night||НЕ ПЫТАЙТЕСЬ ПОКИНУТЬ ОМСК|омск
gor|bus|angry|pace|road||МОСКВА. ПРОБКА 10 БАЛЛОВ|москва
gor|pigeon|sleep|breathe|water|rain|ПИТЕР. ЛЕТО|питер дождь
gor|snow|laugh|dance|snowy|snow|НОРИЛЬСК. ТЕПЛО, МИНУС 30|норильск
gor|plane|cry|pace|mount||РЕЛОКАЦИЯ. ПОПЫТКА ТРЕТЬЯ|релокация
gor|capy+bulb|cool+laugh|bounce|mount||АЛМАТЫ И БИШКЕК НА СВЯЗИ|алматы бишкек
ras|popper|laugh|shake|brick|conf|РАССТРЕЛ СОСТОЯЛСЯ|расстрел конфетти
ras|goose|flat|breathe|brick||СТОЮ. ЖДУ РАССТРЕЛА|расстрел жду
ras|cat+goose+penguin|wow+angry+flat|queue|brick||ОЧЕРЕДЬ НА РАССТРЕЛ|расстрел очередь
ras|stamp|angry|stomp|brick|bang|К РАССТРЕЛУ!|расстрел приговор
ras|stamp|love|stomp|pink|heart|ПОМИЛОВАН!|помилование
ras|popper|cry|melt|brick||ОСЕЧКА. ПРИХОДИТЕ ЗАВТРА|осечка расстрел
ras|window|sleep|breathe|brick|zzz|ПАЛАЧ УШЁЛ НА ОБЕД|расстрел обед
ras|pelmen|love|sway|brick|heart|ПОСЛЕДНЕЕ ЖЕЛАНИЕ: СО СМЕТАНОЙ|желание расстрел
ras|popper+bear|cool+laugh|shake|brick|conf|РАССТРЕЛЯЛИ КОНФЕТТИ В УПОР|расстрел конфетти
ras|ticket|laugh|flip|brick|conf|ТАЛОН НА РАССТРЕЛ ПОЛУЧЕН|талон расстрел
ras|owl|side|zoom|brick||А МОЖНО В 2028-М?|расстрел отсрочка
ras|ghost|laugh|fly|brick||РАССТРЕЛЯН. ВСЁ ПОНРАВИЛОСЬ|отзыв расстрел
ras|snow+dog|wow+laugh|part|snowy|snow|РАССТРЕЛ СНЕЖКАМИ|снежки расстрел
ras|mandarin+mandarin+brick|angry+angry+wow|shake|brick||МАНДАРИНАМИ ПО СТЕНЕ|мандарины расстрел
ras|bus|laugh|drive|road||ДО СТЕНЫ БЕЗ ПЕРЕСАДОК|маршрутка расстрел
ras|clock|wow|shake|brick|bang|00:01. НАЧИНАЕМ|расстрел время
ras|brick|love|breathe|brick|heart|ВСТАНЬТЕ КО МНЕ ПОБЛИЖЕ|стена
ras|list|flat|nod|brick|paper|ФАМИЛИЯ? ВСТАВАЙТЕ К СТЕНЕ|список расстрел
old|cat+fish|side+cool|nod|water||РЫБОВ ПРОДАЁТЕ? НЕТ, ПОКАЗЫВАЕМ|рыбов красивое
old|cat|love|peek|pink||У МЕНЯ ЖЕ ЛАПКИ|лапки кот
old|cat|side|breathe|dump||ОКАК|окак кот
old|dog|laugh|sway|sun||МНОГО ВАУ. ОЧЕНЬ МЕМ|доге doge
old|dog|ok|peek|kitchen||ДРАТУТИ|дратути привет
old|elephant|flat|breathe|office||СИЖУ. ЖДУ|ждун жду
old|capy+berry+cake|side+angry+love|nod|road||СМОТРИТ НА ДРУГУЮ|неверный парень distracted
old|pigeon|wow|zoom|sun|quest|ЭТО БАБОЧКА?|это голубь аниме
old|robot|wow|shake|dump||КАКУЮ КНОПКУ НАЖАТЬ?|две кнопки выбор
old|mayo+tea|angry+love|nod|sun||ЭТО НЕТ. А ВОТ ЭТО ДА|дрейк да нет
old|goose|angry|walk|brick||ВЫ КТО ТАКИЕ? Я ВАС НЕ ЗВАЛ|не звал
old|owl|cool|zoom|night||АСТРОЛОГИ ОБЪЯВИЛИ НЕДЕЛЮ ОЧЕРЕДЕЙ|астрологи герои
old|frog|flat|breathe|mount||СЕГОДНЯ СРЕДА, МОИ ЧУВАКИ|среда жаба
old|berry|wow|zoom|disco|bang|ВОТ ЭТО ПОВОРОТ!|поворот
old|banana|side|zoom|office||А ТЫ ТОЧНО ПРОДЮСЕР?|продюсер
old|banana|angry|shake|dump||ТЫ ВТИРАЕШЬ МНЕ КАКУЮ-ТО ДИЧЬ|дичь врёшь
old|penguin|cry|walk|dump|rain|К УСПЕХУ ШЁЛ. НЕ ФАРТАНУЛО|успех
old|penguin|flat|breathe|snowy|snow|СИЖУ ОДИН НА ЛАВОЧКЕ|грустный киану
old|robot|cool|nod|office||ЭТО НЕ БАГ, ЭТО ФИЧА|программист
old|brick|side|nod|mount||НЕЛЬЗЯ ПРОСТО ТАК ВЗЯТЬ И ВСТАТЬ|боромир нельзя
old|kettle|side|nod|pink||НУ ДАВАЙ, РАССКАЖИ МНЕ|вонка расскажи
old|pelmen|cry|melt|kitchen||ВСЁ, Я УСТАЛ|устал
old|bulb|side|blink|night||СЛОЖНО. НЕПОНЯТНО|сложна непонятна
old|alien|wow|shake|night|quest|ВСЁ СХОДИТСЯ!|теория заговора доска
old|bear|wink|sway|pink|heart|БАБУШКА СКАЗАЛА, Я КРАСИВЫЙ|красивый
old|tea|flat|breathe|office||И ТИШИНА|тишина
old|mandarin|cool|spin|disco|conf|ПОТРЯСАЮЩЕ. ПРОСТО ПОТРЯСАЮЩЕ|класс аплодисменты
old|elephant|laugh|bounce|sun|conf|АПЛОДИСМЕНТЫ|хлопает браво
old|cat|laugh|spin|disco||КОТ КРУТИТСЯ, ВСЁ НОРМ|кот крутится oiia
old|dog+cat|angry+flat|shake|kitchen||ОНА НА НЕГО КРИЧИТ, ОН ЕСТ|женщина кричит на кота
old|capy|cool|walk|dump|fire|КРУТЫЕ НЕ СМОТРЯТ НА ВЗРЫВЫ|взрыв круто
old|ghost|side|fade|night||Я ПОШЁЛ, ЭТО БЕЗ МЕНЯ|гомер кусты ушёл
old|tree|side|peek|snowy||НИКОГО НЕТ, ЭТО КУСТЫ|гомер кусты
old|fridge|cool|sway|night||1000 МИНУС 7|дед инсайд
old|clock|sleep|nod|dump||ПРОШЛО ТРИ ЧАСА|спустя time card
old|plane|laugh|fly|mount|conf|СЕМЬ БЕД, ОДИН ОТПУСК|отпуск
old|jacket+snow|cool+wow|bounce|snowy|snow|ЗИМОЙ И ЛЕТОМ ОДНИМ ЦВЕТОМ|зима
old|tv|laugh|bounce|kitchen|conf|ПРИЗ! ПРИЗ В СТУДИЮ|приз поле
mem|elephant|cool|zoom|mount||ГОРА ЭВЕРЕСТ НА ФОНЕ МЕНЯ|эверест
mem|dog|cool|sway|water||КАТАЮСЬ, ПОКА ВСЁ РУШИТСЯ|пиббл сёрф бульдог
mem|snow+penguin|cool+cool|dance|disco||ВАЙБ ПОЙМАЛИ|вайб
mem|capy+berry|love+cool|nod|office|oks|АЛЬТУШКА ЧЕРЕЗ ГОСУСЛУГИ|скуф альтушка
mem|fish+goose|wow+wow|shake|office|quest|ЧЕРЕМША СУЩЕСТВУЕТ?|черемша
mem|robot|wow|melt|disco||НЕЙРОСЕТЬ ПЕРЕГРЕЛАСЬ|нейрослоп брейнрот
mem|cat|cry|walk|dump|rain|ОН ВСЕГДА БЫЛ НИШЕВЫМ|нишевость
mem|cactus|angry|fly|sun|bang|Я ТЕБЯ МОГНУ|могать
mem|tv|cry|shake|dump|stampx|ПЕСНЮ ЗАПИКАЛИ|цензура трек
mem|bus|cry|breathe|gas||ОЧЕРЕДЬ ЗА БЕНЗИНОМ. ДЕНЬ ВТОРОЙ|бензин
pol|router|flat|breathe|tribune|load|СУВЕРЕННО НЕ РАБОТАЕТ|суверенный интернет
pol|ficus|cool|nod|tribune||САМЫЙ ПОЛЕЗНЫЙ ДЕПУТАТ|депутат фикус
pol|tv|cool|zoom|kitchen||СЕЙЧАС МЫ ВАМ ВСЁ ОБЪЯСНИМ|телевизор эксперт
pol|goose+bear|angry+sleep|shake|tribune|quest|КОГДА НОРМАЛЬНО ЗАЖИВЁМ?|когда вопрос
pol|clock|flat|nod|tribune||ОСТАЛОСЬ ПОТЕРПЕТЬ 2 ГОДА|терпеть
pol|owl|wow|zoom|office|paper|ЧИТАЕТ НОВЫЙ СПИСОК ЗАПРЕТОВ|запрет
pol|phone+router|laugh+cry|part|dump||МЕССЕНДЖЕР ЕСТЬ, СВЯЗИ НЕТ|мессенджер макс max
pol|penguin|cool|walk|mount||УШЁЛ ОТ НАЛОГОВ. В ГОРЫ|налог
pol|elephant+pelmen|laugh+cry|part|kitchen||ВВП ВЫРОС. А Я НЕТ|экономика ввп
pol|snow|laugh|melt|tribune||СТАБИЛЬНОСТЬ ТАЕТ, НО ДЕРЖИТСЯ|стабильность
otv|goose|love|walk|sun||ПРИВЕТ, СТЕНА!|привет
otv|penguin|side|walk|snowy|snow|ВСЁ, Я ПОШЁЛ|пока ухожу
otv|bear|laugh|nod|sun||ДА-ДА-ДА|да согласен
otv|cat|flat|sway|dump||НЕТ. И ЕЩЁ РАЗ НЕТ|нет отказ
otv|elephant+goose|laugh+laugh|nod|office||МЫ С ГУСЕМ СОГЛАСНЫ|согласен да
otv|frog|flat|breathe|night|quest|Я НЕ ЗНАЮ|незнаю хз
otv|banana|laugh|shake|disco||ОРУ КАК БАНАН|смешно ору ахаха
otv|ghost|laugh|fly|sun||УМЕР ОТ СМЕХА|смешно ору
otv|bear+pelmen|love+love|bounce|pink|heart|ОБНЯЛ, БРАТ|обнимаю поддержка
otv|cake|love|sway|pink|heart|СПАСИБО!|благодарю
otv|cat|cry|melt|dump|rain|ПРОСТИ МЕНЯ|извини
otv|dog|wow|zoom|sun|bang|ЧТО-О-О?|что вопрос
otv|owl|side|zoom|office||СОМНЕВАЮСЬ|сомнение
otv|popper|laugh|shake|disco|conf|ПОЗДРАВЛЯЮ!|праздник
otv|capy|ok|breathe|mount||ДА НОРМ ВСЁ|нормально ок
otv|cactus|cry|breathe|dump|rain|МНЕ ГРУСТНО|грусть
otv|tree|wink|sway|snowy|snow|ВСЁ БУДЕТ ХОРОШО|поддержка
otv|clock|angry|shake|office||ДАВАЙ БЫСТРЕЕ|срочно
slo|bus|laugh|drive|road||ЕДУ К ТЕБЕ|еду
slo|pelmen|sleep|breathe|night|zzz|Я СПАТЬ|сон спать
slo|rub|cry|fade|dump||ДЕНЕГ НЕТ|деньги
slo|rub|laugh|bounce|sun|money|ДЕНЬГИ ПРИШЛИ|деньги зарплата
slo|robot|flat|nod|office|paper|Я РАБОТАЮ|работа
slo|berry+bear|love+love|sway|pink|heart|ЛЮБЛЮ|любовь
slo|kettle|angry|shake|kitchen||Я ЗОЛ|злость
slo|goose+cat+dog|wow+side+laugh|bounce|brick||МЫ ВСЕ ТУТ|мы компания
mat|goose|cool|walk|brick||ТЕБЯ ЭТО ЕБАТЬ НЕ ДОЛЖНО|ебать не должно мат
mat|cat|wow|zoom|disco|bang|ОХУЕТЬ|офигеть мат
mat|bear|wow|shake|dump|fire|ЭТО ПИЗДЕЦ|капец мат
mat|penguin|flat|walk|mount||ДА ПОШЛО ОНО НАХУЙ|ухожу мат
mat|berry|laugh|dance|disco|conf|ЗАЕБИСЬ!|отлично мат
mat|capy|flat|breathe|water||МНЕ ПОХУЙ|пофиг мат
mat|battery|cry|melt|office||Я ЗАЕБАЛСЯ|устал мат
mat|goose+penguin+bear|angry+angry+angry|queue|office||КОГДА, БЛЯТЬ?|когда очередь мат
mat|dog|wow|zoom|sun|quest|НИХУЯ СЕБЕ|ничего себе мат
mat|brick|laugh|stomp|brick|bang|К СТЕНЕ, БЛЯТЬ!|стена мат
mem|champ+goose|laugh+flat|nod|disco||БОГДАН ШУТИТ. ГУСЬ НЕ СМЕЁТСЯ|богдан лисевский квн стендап
mem|bulb|laugh|bounce|disco|conf|ШУТКА ЗАШЛА|юмор квн лисевский стендап
mem|cactus+cactus+cactus|flat+flat+flat|breathe|tribune||ЗАЛ МОЛЧИТ|шутка не зашла стендап квн лисевский
ras|goose+penguin|cool+wow|nod|brick||ЧЁ, ПЕРВЫЙ РАЗ?|первый раз расстрел стена спокойно
ras|penguin+goose|cry+side|nod|brick||ПЕРВЫЙ. А ЭТО НАДОЛГО?|первый раз расстрел стена
ras|capy+cat+pelmen|cool+wow+cry|breathe|brick||ДА Я ТУТ КАЖДЫЙ ГОД|первый раз расстрел стена постоянно
ras|cat+goose+bear|side+flat+ok|queue|brick||КТО ПОСЛЕДНИЙ К СТЕНЕ?|очередь расстрел стена
ras|pigeon+list|side+angry|nod|brick||МНЕ ТОЛЬКО СПРОСИТЬ|очередь расстрел стена
ras|window+goose+penguin|sleep+angry+cry|breathe|brick|zzz|ПЕРЕРЫВ 15 МИНУТ. СТОЙТЕ ТАК|окно очередь расстрел
ras|list+frog|side+wow|nod|brick|paper|А СПРАВКУ ДЛЯ СТЕНЫ ВЗЯЛИ?|справка документы расстрел
ras|ticket|cry|shake|brick|stampx|ТАЛОН ПРОСРОЧЕН|талон очередь расстрел
ras|window+dog|flat+cry|part|brick||ПРИХОДИТЕ ЗАВТРА|окно очередь расстрел
ras|cat|side|zoom|brick||ПОСЛЕДНЕЕ СЛОВО МОЖНО СТИКЕРОМ?|последнее слово расстрел
ras|slipper+capy|angry+flat|nod|brick||ШАПКУ НАДЕНЬ, У СТЕНЫ ДУЕТ|мама расстрел холодно
ras|tea+goose|love+cool|nod|brick|heart|ЧАЙ, ПЕЧЕНЬЕ, ПОСЛЕДНЕЕ СЛОВО?|чай последнее желание расстрел
ras|snow+brick|side+flat|breathe|brick|snow|А ДО ВЕСНЫ ПОДОЖДАТЬ МОЖНО?|весна отсрочка расстрел
ras|pelmen+pelmen+pelmen|laugh+wow+love|bounce|brick||МЫ ГРУППОЙ, НАМ СКИДКА|группа скидка расстрел друзья
ras|frog+goose|wow+cool|nod|brick||Я ДУМАЛ, ЭТО ОЧЕРЕДЬ В МФЦ|мфц случайно расстрел
ras|popper+goose+penguin|sleep+side+side|breathe|brick||УСНУЛ. НУ МЫ ПОШЛИ|палач уснул расстрел
`;
var W=root.GRWall;
function rows(t){return t.trim().split('\n').map(function(l){return l.split('|');});}
W.THEMES=TH;W.STICKERS=rows(S).map(function(r,i){var s={id:'s'+(i+1),th:r[0],ch:r[1],ex:r[2],text:r[3],tag:r[4]||'',santa:r[0]==='ng'&&/^(mandarin|cat|bear|clock|goose|mayo|bus|ikra)$/.test(r[1])&&r[2]!=='cry',q:r[3]==='ЧТО ЭТО, ТАК И НЕ ПОНЯЛ'};W.ST[s.id]=s;return s;});
/* «Хиты»: то, что показываем первым */
var HOT='КОГДА?|ЧЁ, ПЕРВЫЙ РАЗ?|К СТЕНЕ!|ОН РЭПЕР|ТЕБЯ ЭТО ЕБАТЬ НЕ ДОЛЖНО|ПРИВЕТ!|ВСЕХ МОГНУЛА|МОЖНО. А ЗАЧЕМ?|К РАССТРЕЛУ!|СТОЛИЦУ В ОМСК!|ВАС НЕТ В СПИСКЕ|АХАХАХА|БАЗА|ПОМИЛОВАН|ОКАК|ЧТО ЭТО, ТАК И НЕ ПОНЯЛ|ЗАПРЕТИТЬ!|ДА!|НЕТ|КОНСТРУКТИВНО|СИКС-СЕВЕН|ЗАМЕДЛИЛИ|ОХУЕТЬ|У МЕНЯ ЛАПКИ|УШЁЛ В ГОРЫ|ПОХУЙ|ТОРТИК. В РАЗРЕЗЕ|ДЕРЖИ В КУРСЕ|ЗАЕБИСЬ|ТЫ ВТИРАЕШЬ МНЕ ДИЧЬ|РАССТРЕЛЯЙТЕ МОЙ ПОНЕДЕЛЬНИК|КОГДА, БЛЯТЬ?|СТОЮ. ЖДУ РАССТРЕЛА|КОГДА? КОГДА? КОГДА?|КОТ КРУТИТСЯ, ВСЁ НОРМ|ОНА НА НЕГО КРИЧИТ, ОН ЕСТ|РАССТРЕЛЯЛИ КОНФЕТТИ В УПОР|РЫБОВ ПРОДАЁТЕ? НЕТ, ПОКАЗЫВАЕМ|ЭТО ПИЗДЕЦ|К СТЕНЕ, БЛЯТЬ!|ОЧЕРЕДЬ НА РАССТРЕЛ|ВВП ВЫРОС. А Я НЕТ|СТАБИЛЬНОСТЬ ТАЕТ, НО ДЕРЖИТСЯ'.split('|');
W.GIFS=rows(G).map(function(r,i){var g={id:'g'+(i+1),th:r[0],ch:r[1],ex:r[2],an:r[3],bg:r[4],fx:r[5],text:r[6],tag:r[7]||''};W.GF[g.id]=g;return g;});
W.HOT=[];HOT.forEach(function(t){W.STICKERS.concat(W.GIFS).forEach(function(x){if(x.text===t&&!x.hot){x.hot=1;W.HOT.push(x);}});});
})(typeof window!=='undefined'?window:globalThis);
