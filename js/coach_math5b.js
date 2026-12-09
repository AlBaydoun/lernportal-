/* coach: Mathe Klasse 5, Teil b – Größen (Längen, Gewichte, Zeit, Geld, Maßstab), Geometrie, Flächen, Volumen, Brüche, Sachaufgaben */
(function(){
/* helpers – local to this file */
const dz = (n,k) => (n/Math.pow(10,k)).toLocaleString('de-DE',{maximumFractionDigits:3,useGrouping:false});   // dz(345,2) -> "3,45"
const H = (de,ru) => ({de, ru});
const SV = (w,h,body,W) => `<svg viewBox="0 0 ${w} ${h}" width="${W||w}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const BL = '#3b3bd6', RD = '#e03050', DK = '#2d3436', FI = '#dfe6ff', OR = '#f7b731', GR = '#c4c9d4';
const p2 = n => String(n).padStart(2,'0');

Object.assign(COACH, {
  /* ---------- Längeneinheiten ---------- */
  mxLaengen: [
    {t:'say', ico:'📐', de:`Längen misst du in mm, cm, dm, m und km. Hier lernst du, eine Länge von einer Einheit in eine andere umzurechnen – auch mit Komma.`,
      ru:`Длину измеряют в mm, cm, dm, m и km. Здесь ты научишься переводить длину из одной единицы в другую – в том числе с запятой.`,
      ex:{de:'Leiter der Längen: mm → cm → dm → m → km\nVon Stufe zu Stufe · 10, nur von m zu km · 1.000.', ru:'Лесенка длин: mm → cm → dm → m → km\nОт ступеньки к ступеньке · 10, только от m к km · 1.000.'}},
    {t:'sort', q:'Welche Einheit passt am besten?', tr:{ru:'Какая единица подходит лучше всего?'}, cats:['mm','cm','m','km'],
      items:[['Dicke eines Geldstücks',0],['Länge einer Ameise',0],['Länge eines Bleistifts',1],['Breite eines Heftes',1],['Höhe einer Tür',2],['Länge eines Schwimmbeckens',2],['Weg von Köln nach Berlin',3],['Länge einer Radtour',3]]},
    {t:'reveal', title:{de:'Umrechnen: malnehmen oder teilen?', ru:'Перевод: умножать или делить?'}, lines:[
      {de:'In eine KLEINERE Einheit: Die Zahl wird größer → malnehmen.', ru:'В МЕНЬШУЮ единицу: число становится больше → умножаем.'},
      {de:'7 m in cm: 1 m = 100 cm, also 7 · 100 = 700 cm.', ru:'7 m в cm: 1 m = 100 cm, значит 7 · 100 = 700 cm.'},
      {de:'In eine GRÖSSERE Einheit: Die Zahl wird kleiner → teilen.', ru:'В БОЛЬШУЮ единицу: число становится меньше → делим.'},
      {de:'6.000 m in km: 1 km = 1.000 m, also 6.000 : 1.000 = 6 km.', ru:'6.000 m в km: 1 km = 1.000 m, значит 6.000 : 1.000 = 6 km.'},
      {de:'Zwei Stufen? Zweimal rechnen: 4 dm = 40 cm = 400 mm.', ru:'Две ступеньки? Считаем два раза: 4 dm = 40 cm = 400 mm.'}]},
    () => { const u = pick([['km','m',1000],['m','cm',100],['m','dm',10],['dm','cm',10],['cm','mm',10],['dm','mm',100]]), n = ri(2,25);
      return {t:'num', q:`Wie viele ${u[1]} sind ${n} ${u[0]}?`, tr:{ru:`Сколько ${u[1]} в ${n} ${u[0]}?`}, a:n*u[2], unit:u[1],
        hint:H(`${u[1]} ist die kleinere Einheit – die Zahl muss größer werden. Wie viele ${u[1]} hat 1 ${u[0]}?`, `${u[1]} – меньшая единица, число должно стать больше. Сколько ${u[1]} в 1 ${u[0]}?`),
        why:H(`1 ${u[0]} = ${fmt(u[2])} ${u[1]}, also ${n} · ${fmt(u[2])} = ${fmt(n*u[2])} ${u[1]}.`, `1 ${u[0]} = ${fmt(u[2])} ${u[1]}, значит ${n} · ${fmt(u[2])} = ${fmt(n*u[2])} ${u[1]}.`)}; },
    () => { const u = pick([['m','km',1000],['cm','m',100],['mm','cm',10],['cm','dm',10],['dm','m',10]]), n = ri(2,30), big = n*u[2];
      return {t:'num', q:`Eine Strecke ist ${fmt(big)} ${u[0]} lang. Wie viele ${u[1]} sind das?`, tr:{ru:`Отрезок длиной ${fmt(big)} ${u[0]}. Сколько это ${u[1]}?`}, a:n, unit:u[1],
        hint:H(`${u[1]} ist die größere Einheit – die Zahl muss kleiner werden. Durch welche Zahl teilst du?`, `${u[1]} – бóльшая единица, число должно стать меньше. На какое число делишь?`),
        why:H(`${fmt(u[2])} ${u[0]} = 1 ${u[1]}, also ${fmt(big)} : ${fmt(u[2])} = ${n} ${u[1]}.`, `${fmt(u[2])} ${u[0]} = 1 ${u[1]}, значит ${fmt(big)} : ${fmt(u[2])} = ${n} ${u[1]}.`)}; },
    {t:'order', q:'Ordne von kurz nach lang.', tr:{ru:'Расположи от короткого к длинному.'}, items:['9 mm','2 cm','1 dm','50 cm','1 m','1 km'],
      hint:H('Rechne alles in mm um: 2 cm = 20 mm, 1 dm = 100 mm …', 'Переведи всё в mm: 2 cm = 20 mm, 1 dm = 100 mm …')},
    {t:'reveal', title:{de:'Längen mit Komma', ru:'Длины с запятой'}, lines:[
      {de:'3,45 m: Vor dem Komma stehen die ganzen Meter → 3 m.', ru:'3,45 m: перед запятой – целые метры → 3 m.'},
      {de:'Nach dem Komma stehen ZWEI Stellen für die cm (weil 1 m = 100 cm) → 45 cm.', ru:'После запятой ДВА знака для cm (потому что 1 m = 100 cm) → 45 cm.'},
      {de:'Also: 3,45 m = 3 m 45 cm = 345 cm.', ru:'Итак: 3,45 m = 3 m 45 cm = 345 cm.'},
      {de:'Umgekehrt: 6 m 3 cm = 6,03 m. Die 3 cm brauchen eine Null davor!', ru:'Наоборот: 6 m 3 cm = 6,03 m. Перед 3 cm нужен ноль!'},
      {de:'Bei km sind es DREI Stellen: 2,5 km = 2,500 km = 2.500 m.', ru:'У km ТРИ знака: 2,5 km = 2,500 km = 2.500 m.'}]},
    () => { const a = ri(1,9), c = pick([ri(1,9), ri(1,9), ri(11,95)]), v = a*100+c;
      return {t:'num', q:`Ein Schrank ist ${a} m ${c} cm hoch. Schreibe die Höhe in Metern mit Komma.`, tr:{ru:`Шкаф высотой ${a} m ${c} cm. Запиши высоту в метрах с запятой.`}, a:v/100, unit:'m',
        hint:H('Die cm stehen in ZWEI Stellen nach dem Komma. Brauchst du eine Null?', 'Сантиметры занимают ДВА знака после запятой. Нужен ли ноль?'),
        why:H(`${a} m ${c} cm = ${v} cm = ${dz(v,2)} m.`, `${a} m ${c} cm = ${v} cm = ${dz(v,2)} m.`)}; },
    () => { const a = ri(1,9), b = ri(1,9);
      return {t:'mc', q:`Ein Wanderweg ist ${a},${b} km lang. Wie viele Meter sind das?`, tr:{ru:`Тропа длиной ${a},${b} km. Сколько это метров?`},
        opts:[`${fmt(a*1000+b*100)} m`, `${a*100+b*10} m`, `${fmt(a*1000+b)} m`, `${fmt(a*1000+b*10)} m`], a:0,
        hint:H(`Fülle auf drei Stellen nach dem Komma auf: ${a},${b}00 km.`, `Дополни до трёх знаков после запятой: ${a},${b}00 km.`),
        why:H(`${a},${b} km = ${a},${b}00 km = ${a} km ${b*100} m = ${fmt(a*1000+b*100)} m.`, `${a},${b} km = ${a},${b}00 km = ${a} km ${b*100} m = ${fmt(a*1000+b*100)} m.`)}; },
    {t:'gap', s:'In eine kleinere Einheit rechnest du {mal}, in eine größere Einheit {geteilt}. Zwischen m und km ist die Umrechnungszahl {1.000}.', extra:['100','plus'],
      why:H('Kleine Einheit → große Zahl (mal). Große Einheit → kleine Zahl (geteilt). 1 km = 1.000 m.', 'Маленькая единица → большое число (умножаем). Большая единица → маленькое число (делим). 1 km = 1.000 m.')},
    {t:'match', q:'Was ist gleich lang?', tr:{ru:'Что одинаковой длины?'}, pairs:[['5 cm','50 mm'],['5 dm','500 mm'],['5 m','500 cm'],['5 km','5.000 m']],
      hint:H('1 cm = 10 mm · 1 dm = 100 mm · 1 m = 100 cm · 1 km = 1.000 m', '1 cm = 10 mm · 1 dm = 100 mm · 1 m = 100 cm · 1 km = 1.000 m')},
    () => { const mm = ri(1,9)*10+5;
      return {t:'line', q:`Das Lineal zeigt Zentimeter. Tippe auf die Stelle für ${mm} mm.`, tr:{ru:`Линейка показывает сантиметры. Нажми на место, где ${mm} mm.`}, min:0, max:10, tick:1, minor:0.5, a:mm/10, tol:0.2,
        hint:H('10 mm sind 1 cm. Teile die Zahl durch 10.', '10 mm – это 1 cm. Раздели число на 10.'),
        why:H(`${mm} mm = ${dz(mm,1)} cm – genau in der Mitte zwischen ${(mm-5)/10} cm und ${(mm+5)/10} cm.`, `${mm} mm = ${dz(mm,1)} cm – ровно посередине между ${(mm-5)/10} cm и ${(mm+5)/10} cm.`)}; },
    () => { const a = ri(12,29), b = ri(3,9)*10, r = a*10-b;
      return {t:'num', q:`Eine Holzlatte ist ${dz(a,1)} m lang. Timur sägt ${b} cm ab. Wie viele cm ist die Latte jetzt noch lang?`, tr:{ru:`Деревянная рейка длиной ${dz(a,1)} m. Тимур отпиливает ${b} cm. Сколько cm осталось?`}, a:r, unit:'cm',
        hint:H('Erst beide Längen in dieselbe Einheit (cm) bringen, dann abziehen.', 'Сначала переведи обе длины в одну единицу (cm), потом вычитай.'),
        why:H(`${dz(a,1)} m = ${a*10} cm. ${a*10} cm − ${b} cm = ${r} cm.`, `${dz(a,1)} m = ${a*10} cm. ${a*10} cm − ${b} cm = ${r} cm.`)}; },
  ],

  /* ---------- Gewichte ---------- */
  mxGewichte: [
    {t:'say', ico:'⚖️', de:`Gewichte (Massen) misst du in mg, g, kg und t. Die Umrechnungszahl ist hier IMMER 1.000. Das „Kilo“ in Kilogramm bedeutet „tausend“.`,
      ru:`Массу (вес) измеряют в mg, g, kg и t. Здесь число перевода ВСЕГДА 1.000. «Кило» в слове Kilogramm значит «тысяча».`,
      ex:{de:'mg → g → kg → t\n1 g = 1.000 mg · 1 kg = 1.000 g · 1 t = 1.000 kg', ru:'mg → g → kg → t\n1 g = 1.000 mg · 1 kg = 1.000 g · 1 t = 1.000 kg'}},
    {t:'sort', q:'In welcher Einheit wiegt man das?', tr:{ru:'В каких единицах это взвешивают?'}, cats:['g','kg','t'],
      items:[['Büroklammer',0],['Brief',0],['Apfel',0],['Schulranzen',1],['Hund',1],['Fahrrad',1],['Elefant',2],['Lastwagen',2]]},
    {t:'reveal', title:{de:'Umrechnen mit 1.000', ru:'Перевод с числом 1.000'}, lines:[
      {de:'In die kleinere Einheit: · 1.000. Beispiel: 6 kg = 6 · 1.000 g = 6.000 g.', ru:'В меньшую единицу: · 1.000. Пример: 6 kg = 6 · 1.000 g = 6.000 g.'},
      {de:'Trick: einfach drei Nullen anhängen.', ru:'Приём: просто припиши три нуля.'},
      {de:'In die größere Einheit: : 1.000. Beispiel: 9.000 kg = 9 t.', ru:'В бóльшую единицу: : 1.000. Пример: 9.000 kg = 9 t.'},
      {de:'Trick: drei Nullen streichen.', ru:'Приём: зачеркни три нуля.'}]},
    () => { const u = pick([['t','kg'],['kg','g'],['g','mg']]), n = ri(2,40);
      return {t:'num', q:`Wie viele ${u[1]} sind ${n} ${u[0]}?`, tr:{ru:`Сколько ${u[1]} в ${n} ${u[0]}?`}, a:n*1000, unit:u[1],
        hint:H('Kleinere Einheit → die Zahl wird größer. Wie heißt die Umrechnungszahl bei Gewichten?', 'Меньшая единица → число становится больше. Какое число перевода у массы?'),
        why:H(`1 ${u[0]} = 1.000 ${u[1]}, also ${n} · 1.000 = ${fmt(n*1000)} ${u[1]}.`, `1 ${u[0]} = 1.000 ${u[1]}, значит ${n} · 1.000 = ${fmt(n*1000)} ${u[1]}.`)}; },
    () => { const u = pick([['kg','t'],['g','kg'],['mg','g']]), n = ri(2,40);
      return {t:'num', q:`Auf der Waage stehen ${fmt(n*1000)} ${u[0]}. Wie viele ${u[1]} sind das?`, tr:{ru:`Весы показывают ${fmt(n*1000)} ${u[0]}. Сколько это ${u[1]}?`}, a:n, unit:u[1],
        hint:H('Größere Einheit → die Zahl wird kleiner. Streiche drei Nullen.', 'Бóльшая единица → число становится меньше. Зачеркни три нуля.'),
        why:H(`${fmt(n*1000)} : 1.000 = ${n}. Also ${fmt(n*1000)} ${u[0]} = ${n} ${u[1]}.`, `${fmt(n*1000)} : 1.000 = ${n}. Значит ${fmt(n*1000)} ${u[0]} = ${n} ${u[1]}.`)}; },
    {t:'reveal', title:{de:'Gewichte mit Komma', ru:'Масса с запятой'}, lines:[
      {de:'Nach dem Komma gehören DREI Stellen dazu, weil 1 kg = 1.000 g.', ru:'После запятой нужны ТРИ знака, потому что 1 kg = 1.000 g.'},
      {de:'1,8 kg = 1,800 kg = 1 kg 800 g = 1.800 g. Fülle mit Nullen auf!', ru:'1,8 kg = 1,800 kg = 1 kg 800 g = 1.800 g. Дополняй нулями!'},
      {de:'0,25 t = 0,250 t = 250 kg.', ru:'0,25 t = 0,250 t = 250 kg.'},
      {de:'Umgekehrt: 4 kg 70 g = 4,070 kg. Die 70 g brauchen eine Null davor.', ru:'Наоборот: 4 kg 70 g = 4,070 kg. Перед 70 g нужен ноль.'},
      {de:'Und 4 kg 7 g = 4,007 kg – hier sind es zwei Nullen.', ru:'А 4 kg 7 g = 4,007 kg – здесь два нуля.'}]},
    () => { const v = ri(1,4)*10+ri(1,9), w = pick([['Ein Kürbis wiegt','Тыква весит'],['Eine Melone wiegt','Арбуз весит'],['Ein Sack Kartoffeln wiegt','Мешок картошки весит'],['Eine Katze wiegt','Кошка весит']]);
      return {t:'num', q:`${w[0]} ${dz(v,1)} kg. Wie viele Gramm sind das?`, tr:{ru:`${w[1]} ${dz(v,1)} kg. Сколько это граммов?`}, a:v*100, unit:'g',
        hint:H(`Schreibe drei Stellen nach dem Komma: ${dz(v,1)}00 kg. Lies dann die Zahl ohne Komma.`, `Запиши три знака после запятой: ${dz(v,1)}00 kg. Потом прочитай число без запятой.`),
        why:H(`${dz(v,1)} kg · 1.000 = ${fmt(v*100)} g.`, `${dz(v,1)} kg · 1.000 = ${fmt(v*100)} g.`)}; },
    () => { const a = ri(1,9), d = ri(1,9);
      return {t:'mc', q:`Wie schreibt man ${a} kg ${d}0 g mit Komma?`, tr:{ru:`Как записать ${a} kg ${d}0 g с запятой?`},
        opts:[`${a},0${d}0 kg`, `${a},${d}00 kg`, `${a},00${d} kg`, `${a}${d} kg`], a:0,
        hint:H('Die Gramm brauchen drei Stellen: Hunderter, Zehner, Einer. Wie viele Hunderter Gramm gibt es hier?', 'Граммам нужны три знака: сотни, десятки, единицы. Сколько здесь сотен граммов?'),
        why:H(`${d}0 g sind 0 Hunderter, ${d} Zehner, 0 Einer → ${a},0${d}0 kg. (${a},${d}00 kg wären ${a} kg ${d}00 g.)`, `${d}0 g – это 0 сотен, ${d} десятков, 0 единиц → ${a},0${d}0 kg. (${a},${d}00 kg было бы ${a} kg ${d}00 g.)`)}; },
    {t:'match', q:'Was gehört zusammen?', tr:{ru:'Что с чем связано?'}, pairs:[['ein halbes Kilo','500 g'],['ein Viertelkilo','250 g'],['eine Tonne','1.000 kg'],['ein Gramm','1.000 mg']],
      hint:H('1 kg = 1.000 g. Wie viel ist die Hälfte davon? Und ein Viertel?', '1 kg = 1.000 g. Сколько будет половина? А четверть?')},
    {t:'order', q:'Ordne von leicht nach schwer.', tr:{ru:'Расположи от лёгкого к тяжёлому.'}, items:['900 mg','5 g','0,5 kg','2.000 g','1 t'],
      hint:H('Rechne alles in Gramm um: 900 mg sind weniger als 1 g, 0,5 kg = 500 g.', 'Переведи всё в граммы: 900 mg меньше 1 g, 0,5 kg = 500 g.')},
    {t:'gap', s:'Bei Gewichten ist die Umrechnungszahl immer {1.000}. Eine Tonne hat 1.000 {kg} und ein Kilogramm hat 1.000 {g}.', extra:['100','mg'],
      why:H('mg → g → kg → t: Jede Stufe ist das 1.000-Fache der Stufe davor.', 'mg → g → kg → t: каждая ступенька в 1.000 раз больше предыдущей.')},
    {t:'tf', q:'5 kg 20 g sind 5,2 kg.', tr:{ru:'5 kg 20 g – это 5,2 kg.'}, a:false,
      hint:H('Wie viele Gramm sind 5,2 kg? Fülle auf drei Stellen auf.', 'Сколько граммов в 5,2 kg? Дополни до трёх знаков.'),
      why:H('5,2 kg = 5,200 kg = 5.200 g. Aber 5 kg 20 g = 5.020 g = 5,020 kg.', '5,2 kg = 5,200 kg = 5.200 g. А 5 kg 20 g = 5.020 g = 5,020 kg.')},
    () => { const n = ri(3,12), w = pick([250,500]), g = n*w;
      return {t:'num', q:`In einer Kiste liegen ${n} Dosen. Jede Dose wiegt ${w} g. Wie viele kg wiegen alle Dosen zusammen?`, tr:{ru:`В ящике ${n} банок. Каждая весит ${w} g. Сколько kg весят все банки вместе?`}, a:g/1000, unit:'kg',
        hint:H('Rechne zuerst in Gramm: Anzahl mal Gewicht. Wandle dann in kg um.', 'Сначала посчитай в граммах: количество умножить на вес. Потом переведи в kg.'),
        why:H(`${n} · ${w} g = ${fmt(g)} g. ${fmt(g)} g : 1.000 = ${dz(g,3)} kg.`, `${n} · ${w} g = ${fmt(g)} g. ${fmt(g)} g : 1.000 = ${dz(g,3)} kg.`)}; },
  ],
});

const eu = c => (c/100).toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:false});   // cents -> "3,05"
const clock = m => `${Math.floor(m/60)}:${p2(m%60)}`;                                                                 // minutes -> "9:05"

Object.assign(COACH, {
  /* ---------- Zeit ---------- */
  mxZeit: [
    {t:'say', ico:'⏱️', de:`Bei der Zeit ist die Umrechnungszahl 60 (oder 24) – NICHT 10 oder 100! Du lernst, Zeiten umzurechnen und auszurechnen, wie lange etwas dauert.`,
      ru:`У времени число перевода – 60 (или 24), а НЕ 10 или 100! Ты научишься переводить единицы времени и считать, сколько что-то длится.`,
      ex:{de:'1 min = 60 s · 1 h = 60 min · 1 Tag = 24 h', ru:'1 min = 60 s · 1 h = 60 min · 1 день (Tag) = 24 h'}},
    {t:'match', q:'Was gehört zusammen?', tr:{ru:'Что с чем связано?'}, pairs:[['1 Minute','60 Sekunden'],['1 Stunde','60 Minuten'],['1 Tag','24 Stunden'],['1 Woche','7 Tage'],['1 Jahr','12 Monate']]},
    {t:'reveal', title:{de:'Umrechnen mit 60', ru:'Перевод с числом 60'}, lines:[
      {de:'3 h 10 min in Minuten: 3 · 60 min = 180 min.', ru:'3 h 10 min в минуты: 3 · 60 min = 180 min.'},
      {de:'Dazu die 10 min: 180 min + 10 min = 190 min.', ru:'Прибавляем 10 min: 180 min + 10 min = 190 min.'},
      {de:'Umgekehrt: 140 min in Stunden. Wie oft passt 60 in 140? 2-mal (das sind 120).', ru:'Наоборот: 140 min в часы. Сколько раз 60 помещается в 140? 2 раза (это 120).'},
      {de:'140 − 120 = 20 bleiben übrig. Also: 140 min = 2 h 20 min.', ru:'140 − 120 = 20 остаётся. Значит: 140 min = 2 h 20 min.'}]},
    () => { const h = ri(1,5), m = ri(1,11)*5, w = pick([['Die Zugfahrt dauert','Поездка на поезде длится'],['Der Ausflug dauert','Экскурсия длится'],['Das Turnier dauert','Турнир длится']]);
      return {t:'num', q:`${w[0]} ${h} h ${m} min. Wie viele Minuten sind das?`, tr:{ru:`${w[1]} ${h} h ${m} min. Сколько это минут?`}, a:h*60+m, unit:'min',
        hint:H('Rechne zuerst die Stunden in Minuten um (· 60), dann die restlichen Minuten dazu.', 'Сначала переведи часы в минуты (· 60), потом прибавь оставшиеся минуты.'),
        why:H(`${h} · 60 min = ${h*60} min. ${h*60} min + ${m} min = ${h*60+m} min.`, `${h} · 60 min = ${h*60} min. ${h*60} min + ${m} min = ${h*60+m} min.`)}; },
    () => { const h = ri(1,4), r = ri(1,11)*5, m = h*60+r;
      return {t:'div', q:`Wandle ${m} min um. Wie viele ganze Stunden sind das (Ergebnis) und wie viele Minuten bleiben übrig (Rest)?`, tr:{ru:`Переведи ${m} min. Сколько это целых часов (результат) и сколько минут остаётся (остаток)?`}, a:{q:h, r},
        hint:H(`Wie oft passt 60 in ${m}? Ziehe dann die vollen Stunden ab.`, `Сколько раз 60 помещается в ${m}? Потом вычти полные часы.`),
        why:H(`${h} · 60 = ${h*60}. ${m} − ${h*60} = ${r}. Also ${m} min = ${h} h ${r} min.`, `${h} · 60 = ${h*60}. ${m} − ${h*60} = ${r}. Значит ${m} min = ${h} h ${r} min.`)}; },
    {t:'sort', q:'Zeitpunkt oder Zeitspanne? Ein Zeitpunkt sagt WANN, eine Zeitspanne sagt WIE LANGE.', tr:{ru:'Момент времени или промежуток? Момент (Zeitpunkt) говорит КОГДА, промежуток (Zeitspanne) – КАК ДОЛГО.'}, cats:['Zeitpunkt (wann?)','Zeitspanne (wie lange?)'],
      items:[['7:45 Uhr',0],['35 Minuten',1],['Mitternacht',0],['2 Stunden',1],['15:30 Uhr',0],['eine Woche',1],['eine Viertelstunde',1],['12 Uhr mittags',0]]},
    () => { const x = pick([['eine Viertelstunde','четверть часа',15,'60 : 4 = 15'],['eine halbe Stunde','полчаса',30,'60 : 2 = 30'],['eine Dreiviertelstunde','три четверти часа',45,'60 : 4 = 15, 15 · 3 = 45'],['anderthalb Stunden','полтора часа',90,'60 + 30 = 90'],['zweieinhalb Stunden','два с половиной часа',150,'2 · 60 + 30 = 150']]);
      return {t:'num', q:`Wie viele Minuten sind ${x[0]}?`, tr:{ru:`Сколько минут в выражении «${x[0]}» (${x[1]})?`}, a:x[2], unit:'min',
        hint:H('Eine Stunde hat 60 Minuten – nicht 100! Ein Viertel davon ist 60 : 4, die Hälfte 60 : 2.', 'В часе 60 минут – не 100! Четверть – это 60 : 4, половина – 60 : 2.'),
        why:H(`${x[3]}. Also sind es ${x[2]} min.`, `${x[3]}. Значит, это ${x[2]} min.`)}; },
    {t:'reveal', title:{de:'Zeitspanne in Etappen: von 9:40 Uhr bis 12:15 Uhr', ru:'Промежуток по этапам: с 9:40 до 12:15'}, lines:[
      {de:'Erste Etappe bis zur vollen Stunde: 9:40 → 10:00 = 20 min.', ru:'Первый этап до полного часа: 9:40 → 10:00 = 20 min.'},
      {de:'Volle Stunden: 10:00 → 12:00 = 2 h.', ru:'Полные часы: 10:00 → 12:00 = 2 h.'},
      {de:'Der Rest: 12:00 → 12:15 = 15 min.', ru:'Остаток: 12:00 → 12:15 = 15 min.'},
      {de:'Zusammen: 2 h + 20 min + 15 min = 2 h 35 min = 155 min.', ru:'Вместе: 2 h + 20 min + 15 min = 2 h 35 min = 155 min.'}]},
    () => { const h1 = ri(7,10), m1 = pick([35,40,45,50,55]), h2 = h1+ri(2,4), m2 = pick([5,10,15,20,25,30]), tot = (h2*60+m2)-(h1*60+m1), full = h2-h1-1;
      const w = pick([['Die Wanderung beginnt','endet','Поход начинается','заканчивается'],['Das Schulfest beginnt','endet','Школьный праздник начинается','заканчивается'],['Die Busfahrt beginnt','endet','Поездка на автобусе начинается','заканчивается']]);
      return {t:'num', q:`${w[0]} um ${h1}:${m1} Uhr und ${w[1]} um ${h2}:${p2(m2)} Uhr. Wie viele Minuten dauert das?`, tr:{ru:`${w[2]} в ${h1}:${m1} и ${w[3]} в ${h2}:${p2(m2)}. Сколько минут это длится?`}, a:tot, unit:'min',
        hint:H(`Rechne in Etappen: erst bis ${h1+1}:00 Uhr, dann die vollen Stunden, dann die restlichen Minuten.`, `Считай по этапам: сначала до ${h1+1}:00, потом полные часы, потом оставшиеся минуты.`),
        why:H(`${h1}:${m1} → ${h1+1}:00 = ${60-m1} min · ${h1+1}:00 → ${h2}:00 = ${full} h = ${full*60} min · ${h2}:00 → ${h2}:${p2(m2)} = ${m2} min. Zusammen: ${60-m1} + ${full*60} + ${m2} = ${tot} min.`,
               `${h1}:${m1} → ${h1+1}:00 = ${60-m1} min · ${h1+1}:00 → ${h2}:00 = ${full} h = ${full*60} min · ${h2}:00 → ${h2}:${p2(m2)} = ${m2} min. Вместе: ${60-m1} + ${full*60} + ${m2} = ${tot} min.`)}; },
    () => { const hh = ri(8,17), off = ri(0,1), qu = pick([15,45]), h = hh+off;
      return {t:'line', q:`Tippe auf dem Zeitstrahl auf ${h}:${qu} Uhr.`, tr:{ru:`Нажми на шкале времени на ${h}:${qu}.`}, min:hh, max:hh+2, tick:0.5, minor:0.25,
        labels:[`${hh}:00`,`${hh}:30`,`${hh+1}:00`,`${hh+1}:30`,`${hh+2}:00`], a:h+qu/60, tol:0.07,
        hint:H('30 min liegen genau in der Mitte einer Stunde. Wo liegen dann 15 min und 45 min?', '30 min – ровно середина часа. Где тогда 15 min и 45 min?'),
        why:H(qu===15 ? `15 min sind eine Viertelstunde: Die Stelle liegt genau in der Mitte zwischen ${h}:00 und ${h}:30 Uhr.` : `45 min sind eine Dreiviertelstunde: Die Stelle liegt genau in der Mitte zwischen ${h}:30 und ${h+1}:00 Uhr.`,
               qu===15 ? `15 min – это четверть часа: место ровно посередине между ${h}:00 и ${h}:30.` : `45 min – это три четверти часа: место ровно посередине между ${h}:30 и ${h+1}:00.`)}; },
    () => { const h = ri(14,19), m = pick([35,40,45,50]), d = pick([30,35,40,50]), end = h*60+m+d, rest = d-(60-m);
      return {t:'mc', q:`Der Kuchen kommt um ${h}:${m} Uhr in den Ofen und muss ${d} Minuten backen. Wann ist er fertig?`, tr:{ru:`Пирог ставят в духовку в ${h}:${m}, печь нужно ${d} минут. Когда он будет готов?`},
        opts:[`${clock(end)} Uhr`, `${clock(end+60)} Uhr`, `${clock(end-10)} Uhr`, `${clock(end+10)} Uhr`], a:0,
        hint:H(`Rechne erst bis zur vollen Stunde (${h+1}:00 Uhr). Wie viele Minuten Backzeit bleiben dann noch?`, `Сначала досчитай до полного часа (${h+1}:00). Сколько минут выпечки тогда ещё остаётся?`),
        why:H(`${h}:${m} Uhr + ${60-m} min = ${h+1}:00 Uhr. Es bleiben ${d} − ${60-m} = ${rest} min. ${h+1}:00 Uhr + ${rest} min = ${clock(end)} Uhr.`,
               `${h}:${m} + ${60-m} min = ${h+1}:00. Остаётся ${d} − ${60-m} = ${rest} min. ${h+1}:00 + ${rest} min = ${clock(end)}.`)}; },
    {t:'gap', s:'Über Mitternacht rechnest du erst bis {24:00} Uhr und dann von {0:00} Uhr weiter.', extra:['12:00','60:00'],
      hint:H('Wann endet ein Tag? Und bei welcher Uhrzeit beginnt der neue Tag?', 'Когда заканчивается день? И с какого времени начинается новый?'),
      why:H('Ein Tag endet um 24:00 Uhr. Das ist derselbe Moment wie 0:00 Uhr am neuen Tag.', 'День заканчивается в 24:00. Это тот же момент, что 0:00 нового дня.')},
    () => { const hs = pick([21,22]), ms = pick([15,30,45]), hw = pick([6,7]), mw = pick([0,15,30,45]), x = 24*60-(hs*60+ms), y = hw*60+mw;
      return {t:'num', q:`Timur schläft um ${hs}:${ms} Uhr ein und wacht um ${hw}:${p2(mw)} Uhr auf. Wie viele Minuten hat er geschlafen?`, tr:{ru:`Тимур засыпает в ${hs}:${ms} и просыпается в ${hw}:${p2(mw)}. Сколько минут он спал?`}, a:x+y, unit:'min',
        hint:H('Zwei Etappen: erst bis 24:00 Uhr, dann von 0:00 Uhr bis zum Aufwachen. Rechne beide in Minuten um.', 'Два этапа: сначала до 24:00, потом с 0:00 до пробуждения. Переведи оба в минуты.'),
        why:H(`${hs}:${ms} → 24:00 = ${Math.floor(x/60)} h ${x%60} min = ${x} min. 0:00 → ${hw}:${p2(mw)} = ${y} min. Zusammen: ${x} + ${y} = ${x+y} min.`,
               `${hs}:${ms} → 24:00 = ${Math.floor(x/60)} h ${x%60} min = ${x} min. 0:00 → ${hw}:${p2(mw)} = ${y} min. Вместе: ${x} + ${y} = ${x+y} min.`)}; },
  ],

  /* ---------- Geld & Komma ---------- */
  mxGeldKomma: [
    {t:'say', ico:'💶', de:`1 € sind 100 ct. Das Komma trennt Euro und Cent. Nach dem Komma stehen beim Geld IMMER zwei Stellen.`,
      ru:`1 € – это 100 ct. Запятая отделяет евро от центов. После запятой у денег ВСЕГДА два знака.`,
      ex:{de:'12,73 € = 12 € 73 ct\n1. Stelle nach dem Komma: Zehner-Cent · 2. Stelle: einzelne Cent', ru:'12,73 € = 12 € 73 ct\n1-й знак после запятой: десятки центов · 2-й знак: отдельные центы'}},
    {t:'reveal', title:{de:'Euro und Cent mit Komma schreiben', ru:'Записываем евро и центы с запятой'}, lines:[
      {de:'7 € 8 ct: Die Cent brauchen zwei Stellen → 08.', ru:'7 € 8 ct: центам нужны два знака → 08.'},
      {de:'Also 7 € 8 ct = 7,08 €. (7,80 € wären 7 € 80 ct!)', ru:'Значит 7 € 8 ct = 7,08 €. (7,80 € было бы 7 € 80 ct!)'},
      {de:'Cent in Euro: 309 ct = 3 € 9 ct = 3,09 €.', ru:'Центы в евро: 309 ct = 3 € 9 ct = 3,09 €.'},
      {de:'Weniger als 1 €: 40 ct = 0,40 €.', ru:'Меньше 1 €: 40 ct = 0,40 €.'}]},
    () => { const e = ri(1,9), c = pick([ri(1,9), ri(10,95)]);
      return {t:'num', q:`Im Sparschwein liegen ${e} € und ${c} ct. Wie viele Cent sind das zusammen?`, tr:{ru:`В копилке ${e} € и ${c} ct. Сколько это всего центов?`}, a:e*100+c, unit:'ct',
        hint:H('1 € = 100 ct. Rechne die Euro in Cent um und zähle die Cent dazu.', '1 € = 100 ct. Переведи евро в центы и прибавь центы.'),
        why:H(`${e} € = ${e*100} ct. ${e*100} ct + ${c} ct = ${e*100+c} ct.`, `${e} € = ${e*100} ct. ${e*100} ct + ${c} ct = ${e*100+c} ct.`)}; },
    () => { const e = ri(2,9), c = ri(1,9);
      return {t:'mc', q:`Auf dem Preisschild steht ${e},0${c} €. Wie viel Geld ist das?`, tr:{ru:`На ценнике написано ${e},0${c} €. Сколько это денег?`},
        opts:[`${e} € und ${c} ct`, `${e} € und ${c}0 ct`, `${e}${c} ct`, `${e}0 € und ${c} ct`], a:0,
        hint:H('Vor dem Komma stehen die Euro. Lies die zwei Stellen nach dem Komma als eine Zahl.', 'Перед запятой – евро. Прочитай два знака после запятой как одно число.'),
        why:H(`Nach dem Komma steht 0${c} – das sind ${c} ct. ${e} € und ${c}0 ct wären ${e},${c}0 €.`, `После запятой стоит 0${c} – это ${c} ct. ${e} € и ${c}0 ct было бы ${e},${c}0 €.`)}; },
    {t:'sort', q:'Weniger als 1 €, genau 1 € oder mehr als 1 €?', tr:{ru:'Меньше 1 €, ровно 1 € или больше 1 €?'}, cats:['weniger als 1 €','genau 1 €','mehr als 1 €'],
      items:[['95 ct',0],['0,09 €',0],['0,90 €',0],['100 ct',1],['1,00 €',1],['1,10 €',2],['109 ct',2],['250 ct',2]]},
    {t:'reveal', title:{de:'Rechnen mit Geld', ru:'Считаем деньги'}, lines:[
      {de:'Addieren: alles in Cent umwandeln. 4,65 € + 2,80 € → 465 ct + 280 ct = 745 ct = 7,45 €.', ru:'Сложение: переводим всё в центы. 4,65 € + 2,80 € → 465 ct + 280 ct = 745 ct = 7,45 €.'},
      {de:'Malnehmen: 4 · 0,65 € → 4 · 65 ct = 260 ct = 2,60 €.', ru:'Умножение: 4 · 0,65 € → 4 · 65 ct = 260 ct = 2,60 €.'},
      {de:'Rückgeld = gegebenes Geld − Preis. Trick: ergänzen! Preis 6,35 €, gegeben 10 €.', ru:'Сдача (Rückgeld) = данные деньги − цена. Приём: дополняем! Цена 6,35 €, дали 10 €.'},
      {de:'6,35 → 6,40 (5 ct) → 7,00 (60 ct) → 10,00 (3 €).', ru:'6,35 → 6,40 (5 ct) → 7,00 (60 ct) → 10,00 (3 €).'},
      {de:'Rückgeld: 3 € + 60 ct + 5 ct = 3,65 €.', ru:'Сдача: 3 € + 60 ct + 5 ct = 3,65 €.'}]},
    () => { const p = pick([120,130,140,150,160,170,180]), n = ri(2,6);
      return {t:'num', q:`Eine Kugel Eis kostet ${eu(p)} €. Wie viel Euro kosten ${n} Kugeln?`, tr:{ru:`Один шарик мороженого стоит ${eu(p)} €. Сколько евро стоят ${n} шариков?`}, a:n*p/100, unit:'€',
        hint:H(`Rechne in Cent: ${n} · ${p} ct. Wandle das Ergebnis dann in Euro um.`, `Считай в центах: ${n} · ${p} ct. Потом переведи результат в евро.`),
        why:H(`${n} · ${p} ct = ${n*p} ct = ${eu(n*p)} €.`, `${n} · ${p} ct = ${n*p} ct = ${eu(n*p)} €.`)}; },
    () => { const paid = pick([5,10,20]), ch = ri(3,paid*20-25)*5+pick([0,1,2,3,4]), p = paid*100-ch;
      return {t:'num', q:`Timur bezahlt am Kiosk mit einem ${paid}-€-Schein und bekommt ${eu(ch)} € zurück. Wie viel Euro hat sein Einkauf gekostet?`, tr:{ru:`Тимур платит в киоске купюрой ${paid} € и получает ${eu(ch)} € сдачи. Сколько евро стоила покупка?`}, a:p/100, unit:'€',
        hint:H('Preis = gegebenes Geld − Rückgeld. Rechne in Cent oder ergänze vom Rückgeld bis zum Schein.', 'Цена = данные деньги − сдача. Считай в центах или дополняй от сдачи до купюры.'),
        why:H(`${paid},00 € − ${eu(ch)} € = ${eu(p)} €. Probe: ${eu(p)} € + ${eu(ch)} € = ${paid},00 €.`, `${paid},00 € − ${eu(ch)} € = ${eu(p)} €. Проверка: ${eu(p)} € + ${eu(ch)} € = ${paid},00 €.`)}; },
    {t:'order', q:'Ordne von wenig Geld nach viel Geld.', tr:{ru:'Расположи от меньшей суммы к большей.'}, items:['8 ct','0,80 €','8,08 €','8,80 €','88 €'],
      hint:H('Rechne alles in Cent um: 0,80 € = 80 ct, 8,08 € = 808 ct …', 'Переведи всё в центы: 0,80 € = 80 ct, 8,08 € = 808 ct …')},
    {t:'match', q:'Welche Beträge sind gleich?', tr:{ru:'Какие суммы равны?'}, pairs:[['405 ct','4,05 €'],['45 ct','0,45 €'],['450 ct','4,50 €'],['4.500 ct','45,00 €']],
      hint:H('Die letzten zwei Ziffern sind immer die Cent nach dem Komma.', 'Последние две цифры – это всегда центы после запятой.')},
    () => { const c = pick([25,75,125,175]);
      return {t:'line', q:`Tippe auf dem Geldstrahl auf die Stelle für ${c} ct.`, tr:{ru:`Нажми на шкале денег на место, где ${c} ct.`}, min:0, max:2, tick:0.5, minor:0.25, labels:['0 €','0,50 €','1 €','1,50 €','2 €'], a:c/100, tol:0.06,
        hint:H('Wandle zuerst in Euro um: 100 ct = 1 €.', 'Сначала переведи в евро: 100 ct = 1 €.'),
        why:H(`${c} ct = ${eu(c)} €. Das liegt genau in der Mitte zwischen ${eu(c-25)} € und ${eu(c+25)} €.`, `${c} ct = ${eu(c)} €. Это ровно посередине между ${eu(c-25)} € и ${eu(c+25)} €.`)}; },
    {t:'gap', s:'Das Komma gibt es auch bei anderen Größen: 3,4 kg = 3 kg {400} g · 2,35 m = 2 m {35} cm · 1,5 km = 1 km {500} m.', extra:['4','5'],
      hint:H('Achte auf die Umrechnungszahl: Bei kg → g und km → m ist sie 1.000 (drei Stellen), bei m → cm ist sie 100 (zwei Stellen).', 'Смотри на число перевода: у kg → g и km → m оно 1.000 (три знака), у m → cm – 100 (два знака).'),
      why:H('3,4 kg = 3,400 kg → 400 g. 2,35 m → 35 cm. 1,5 km = 1,500 km → 500 m. Fülle immer mit Nullen auf!', '3,4 kg = 3,400 kg → 400 g. 2,35 m → 35 cm. 1,5 km = 1,500 km → 500 m. Всегда дополняй нулями!')},
    () => { const n = ri(2,4), x = pick([85,95,110,120,125]), y = pick([149,199,250,275]), tot = n*x+y;
      return {t:'num', q:`Timur kauft ${n} Hefte zu je ${eu(x)} € und einen Füller für ${eu(y)} €. Er bezahlt mit 10 €. Wie viel Euro bekommt er zurück?`, tr:{ru:`Тимур покупает ${n} тетради по ${eu(x)} € и ручку за ${eu(y)} €. Он платит 10 €. Сколько евро сдачи он получит?`}, a:(1000-tot)/100, unit:'€',
        hint:H('Drei Schritte: Preis der Hefte ausrechnen, den Füller dazuzählen, dann von 10 € abziehen.', 'Три шага: найди цену тетрадей, прибавь ручку, потом вычти из 10 €.'),
        why:H(`${n} · ${eu(x)} € = ${eu(n*x)} €. ${eu(n*x)} € + ${eu(y)} € = ${eu(tot)} €. 10,00 € − ${eu(tot)} € = ${eu(1000-tot)} €.`,
               `${n} · ${eu(x)} € = ${eu(n*x)} €. ${eu(n*x)} € + ${eu(y)} € = ${eu(tot)} €. 10,00 € − ${eu(tot)} € = ${eu(1000-tot)} €.`)}; },
  ],
});

const svgRectLab = (a,b,u) => { const h = Math.max(36, Math.round(160*b/a));          // rectangle with side labels, a = long side
  return SV(250, h+44, `<rect x="24" y="8" width="160" height="${h}" fill="${FI}" stroke="${BL}" stroke-width="3"/><text x="104" y="${h+30}" text-anchor="middle" font-size="15" fill="${DK}">${a} ${u}</text><text x="192" y="${13+h/2}" font-size="15" fill="${DK}">${b} ${u}</text>`); };
const svgCells = (a,b) => { const c = 22, W = (a+2)*c, Hh = (b+2)*c; let d = '';        // a x b coloured cells on squared paper
  for(let x=0;x<=a+2;x++) d += `M${x*c} 0V${Hh}`;
  for(let y=0;y<=b+2;y++) d += `M0 ${y*c}H${W}`;
  return SV(W+2, Hh+2, `<g transform="translate(1 1)"><rect x="${c}" y="${c}" width="${a*c}" height="${b*c}" fill="${OR}"/><path d="${d}" stroke="${GR}" fill="none"/><rect x="${c}" y="${c}" width="${a*c}" height="${b*c}" fill="none" stroke="${BL}" stroke-width="3"/></g>`); };
const FU = ['mm²','cm²','dm²','m²','a','ha','km²'];

Object.assign(COACH, {
  /* ---------- Umfang & Flächeninhalt ---------- */
  periArea: [
    {t:'say', ico:'📦', de:`Der UMFANG ist der Weg einmal außen um eine Figur herum. Der FLÄCHENINHALT sagt, wie viele Quadrate in die Figur hineinpassen. Du lernst beides beim Rechteck und beim Quadrat.`,
      ru:`ПЕРИМЕТР (Umfang) – это путь один раз вокруг фигуры. ПЛОЩАДЬ (Flächeninhalt) показывает, сколько квадратиков помещается внутри. Ты научишься считать оба у прямоугольника и квадрата.`,
      ex:{de:'Umfang → Einheit cm, m\nFlächeninhalt → Einheit cm², m²', ru:'Периметр → единицы cm, m\nПлощадь → единицы cm², m²'}},
    {t:'sort', q:'Was brauchst du: den Umfang oder den Flächeninhalt?', tr:{ru:'Что нужно: периметр или площадь?'}, cats:['Umfang','Flächeninhalt'],
      items:[['Zaun um einen Garten',0],['Rasen säen',1],['Leiste um ein Bild',0],['Teppich für ein Zimmer',1],['Wand streichen',1],['Band um eine Tischdecke nähen',0],['Boden mit Fliesen belegen',1],['einmal um den Sportplatz laufen',0]]},
    {t:'reveal', title:{de:'Umfang: Rechteck mit a = 7 cm und b = 3 cm', ru:'Периметр: прямоугольник a = 7 cm, b = 3 cm'}, lines:[
      {de:'Einmal außen herum: 7 cm + 3 cm + 7 cm + 3 cm.', ru:'Один раз вокруг: 7 cm + 3 cm + 7 cm + 3 cm.'},
      {de:'Kürzer: U = 2 · (a + b) = 2 · (7 + 3).', ru:'Короче: U = 2 · (a + b) = 2 · (7 + 3).'},
      {de:'Erst die Klammer: 7 + 3 = 10. Dann 2 · 10 = 20.', ru:'Сначала скобка: 7 + 3 = 10. Потом 2 · 10 = 20.'},
      {de:'U = 20 cm. Beim Quadrat sind alle Seiten gleich: U = 4 · a.', ru:'U = 20 cm. У квадрата все стороны равны: U = 4 · a.'}]},
    () => { const b = ri(2,6), a = b+ri(2,9), u = 2*(a+b);
      return {t:'num', q:`Ein Beet ist ${a} m lang und ${b} m breit. Timur läuft einmal außen herum. Wie viele Meter läuft er?`, tr:{ru:`Грядка длиной ${a} m и шириной ${b} m. Тимур обходит её один раз. Сколько метров он проходит?`}, a:u, unit:'m', svg:svgRectLab(a,b,'m'),
        hint:H('Außen herum heißt Umfang: alle vier Seiten addieren – oder 2 · (a + b).', 'Вокруг – значит периметр: сложи все четыре стороны – или 2 · (a + b).'),
        why:H(`U = 2 · (${a} + ${b}) = 2 · ${a+b} = ${u} m.`, `U = 2 · (${a} + ${b}) = 2 · ${a+b} = ${u} m.`)}; },
    {t:'reveal', title:{de:'Flächeninhalt: Rechteck mit a = 7 cm und b = 3 cm', ru:'Площадь: прямоугольник a = 7 cm, b = 3 cm'}, lines:[
      {de:'Lege das Rechteck mit Quadraten aus, die 1 cm lang und 1 cm breit sind (1 cm²).', ru:'Выложи прямоугольник квадратиками 1 cm на 1 cm (1 cm²).'},
      {de:'In eine Reihe passen 7 Quadrate. Es gibt 3 Reihen.', ru:'В один ряд помещается 7 квадратиков. Рядов 3.'},
      {de:'A = a · b = 7 · 3 = 21.', ru:'A = a · b = 7 · 3 = 21.'},
      {de:'A = 21 cm². Beim Quadrat: A = a · a.', ru:'A = 21 cm². У квадрата: A = a · a.'}]},
    () => { const b = ri(2,5), a = b+ri(1,3);
      return {t:'num', q:'Jedes Kästchen ist 1 cm² groß. Wie groß ist der Flächeninhalt des gefärbten Rechtecks?', tr:{ru:'Каждая клетка – 1 cm². Чему равна площадь закрашенного прямоугольника?'}, a:a*b, unit:'cm²', svg:svgCells(a,b),
        hint:H('Zähle die Kästchen in einer Reihe und die Anzahl der Reihen. Dann malnehmen.', 'Посчитай клетки в одном ряду и количество рядов. Потом умножь.'),
        why:H(`${b} Reihen mit je ${a} Kästchen: A = ${a} · ${b} = ${a*b} cm².`, `Рядов: ${b}, в каждом по ${a} клеток: A = ${a} · ${b} = ${a*b} cm².`)}; },
    () => { const a = pick([3,5,6,7,8,9]);
      return {t:'mc', q:`Ein Quadrat hat die Seitenlänge ${a} cm. Was stimmt?`, tr:{ru:`Сторона квадрата ${a} cm. Что верно?`},
        opts:[`U = ${4*a} cm und A = ${a*a} cm²`, `U = ${a*a} cm und A = ${4*a} cm²`, `U = ${2*a} cm und A = ${a*a} cm²`, `U = ${4*a} cm und A = ${2*a} cm²`], a:0,
        hint:H('Umfang: vier gleiche Seiten addieren. Flächeninhalt: Seite mal Seite.', 'Периметр: сложи четыре равные стороны. Площадь: сторона на сторону.'),
        why:H(`U = 4 · ${a} = ${4*a} cm. A = ${a} · ${a} = ${a*a} cm².`, `U = 4 · ${a} = ${4*a} cm. A = ${a} · ${a} = ${a*a} cm².`)}; },
    {t:'gap', s:'Beim Umfang werden die Seitenlängen {addiert}, die Einheit ist zum Beispiel {cm}. Beim Flächeninhalt werden sie {multipliziert}, die Einheit ist zum Beispiel {cm²}.', extra:['halbiert','kg'],
      hint:H('Umfang ist eine Länge. Der Flächeninhalt wird mit Quadraten gemessen.', 'Периметр – это длина. Площадь измеряют квадратиками.'),
      why:H('Umfang = außen herum = addieren (cm). Flächeninhalt = Reihen mal Quadrate pro Reihe = multiplizieren (cm²).', 'Периметр = вокруг = сложение (cm). Площадь = ряды на квадратики в ряду = умножение (cm²).')},
    () => { const s = ri(2,9);
      return {t:'line', q:`Ein Quadrat hat den Flächeninhalt ${s*s} cm². Wie lang ist eine Seite? Tippe auf das Lineal (in cm).`, tr:{ru:`Площадь квадрата ${s*s} cm². Какова длина стороны? Нажми на линейке (в cm).`}, min:0, max:10, tick:1, a:s, tol:0.3,
        hint:H(`Beim Quadrat gilt A = a · a. Welche Zahl mal sich selbst ergibt ${s*s}?`, `У квадрата A = a · a. Какое число, умноженное само на себя, даёт ${s*s}?`),
        why:H(`${s} · ${s} = ${s*s}. Also ist jede Seite ${s} cm lang.`, `${s} · ${s} = ${s*s}. Значит, каждая сторона равна ${s} cm.`)}; },
    () => { const a = ri(3,6), b = ri(2,5), p = pick([8,9,10,12,15]);
      return {t:'num', q:`Timurs Zimmer ist ${a} m lang und ${b} m breit. Ein Quadratmeter Teppich kostet ${p} €. Wie viel Euro kostet der Teppich für das ganze Zimmer?`, tr:{ru:`Комната Тимура длиной ${a} m и шириной ${b} m. Квадратный метр ковра стоит ${p} €. Сколько евро стоит ковёр на всю комнату?`}, a:a*b*p, unit:'€',
        hint:H('Ein Teppich bedeckt den Boden – das ist der Flächeninhalt. Rechne erst die m² aus, dann den Preis.', 'Ковёр покрывает пол – это площадь. Сначала найди m², потом цену.'),
        why:H(`A = ${a} · ${b} = ${a*b} m². Preis: ${a*b} · ${p} € = ${a*b*p} €.`, `A = ${a} · ${b} = ${a*b} m². Цена: ${a*b} · ${p} € = ${a*b*p} €.`)}; },
  ],

  /* ---------- Flächeneinheiten ---------- */
  mxFlaechenEinh: [
    {t:'say', ico:'🟩', de:`Flächen misst du mit Quadraten: 1 cm² ist ein Quadrat mit 1 cm Seitenlänge. Bei den Flächeneinheiten ist die Umrechnungszahl IMMER 100.`,
      ru:`Площадь измеряют квадратами: 1 cm² – это квадрат со стороной 1 cm. У единиц площади число перевода ВСЕГДА 100.`,
      ex:{de:'mm² → cm² → dm² → m² → a → ha → km²\n1 a (Ar) = 100 m² · 1 ha (Hektar) = 100 a', ru:'mm² → cm² → dm² → m² → a → ha → km²\n1 a (ар) = 100 m² · 1 ha (гектар) = 100 a'}},
    {t:'reveal', title:{de:'Warum 100? Und wie rechnet man um?', ru:'Почему 100? И как переводить?'}, lines:[
      {de:'1 dm = 10 cm. In 1 dm² passen 10 Reihen mit je 10 kleinen cm²-Quadraten: 10 · 10 = 100.', ru:'1 dm = 10 cm. В 1 dm² помещается 10 рядов по 10 маленьких квадратиков cm²: 10 · 10 = 100.'},
      {de:'In die kleinere Einheit: · 100 (zwei Nullen anhängen). 5 m² = 500 dm².', ru:'В меньшую единицу: · 100 (приписать два нуля). 5 m² = 500 dm².'},
      {de:'In die größere Einheit: : 100 (zwei Nullen streichen). 700 mm² = 7 cm².', ru:'В бóльшую единицу: : 100 (зачеркнуть два нуля). 700 mm² = 7 cm².'},
      {de:'Zwei Stufen: zweimal · 100. 3 dm² = 300 cm² = 30.000 mm².', ru:'Две ступеньки: два раза · 100. 3 dm² = 300 cm² = 30.000 mm².'},
      {de:'Mit Komma bekommt jede Einheit ZWEI Stellen: 6 m² 4 dm² = 6,04 m².', ru:'С запятой каждой единице – ДВА знака: 6 m² 4 dm² = 6,04 m².'}]},
    {t:'order', q:'Ordne die Flächeneinheiten von klein nach groß.', tr:{ru:'Расположи единицы площади от маленькой к большой.'}, items:FU.slice(),
      hint:H('Nach m² kommen Ar (a) und Hektar (ha), ganz am Ende km².', 'После m² идут ар (a) и гектар (ha), в самом конце km².')},
    {t:'sort', q:'Welche Einheit passt am besten?', tr:{ru:'Какая единица подходит лучше всего?'}, cats:['cm²','m²','ha','km²'],
      items:[['Handy-Display',0],['Spielkarte',0],['Kinderzimmer',1],['Tischtennisplatte',1],['Maisfeld',2],['Stadtpark',2],['Bodensee',3],['Insel Mallorca',3]]},
    () => { const i = ri(1,6), n = ri(2,30);
      return {t:'num', q:`Wie viele ${FU[i-1]} sind ${n} ${FU[i]}?`, tr:{ru:`Сколько ${FU[i-1]} в ${n} ${FU[i]}?`}, a:n*100, unit:FU[i-1],
        hint:H('Kleinere Einheit → die Zahl wird größer. Bei Flächen ist die Umrechnungszahl 100, nicht 10!', 'Меньшая единица → число больше. У площадей число перевода 100, а не 10!'),
        why:H(`1 ${FU[i]} = 100 ${FU[i-1]}, also ${n} · 100 = ${fmt(n*100)} ${FU[i-1]}.`, `1 ${FU[i]} = 100 ${FU[i-1]}, значит ${n} · 100 = ${fmt(n*100)} ${FU[i-1]}.`)}; },
    () => { const i = ri(1,6), n = ri(2,30);
      return {t:'num', q:`Eine Fläche ist ${fmt(n*100)} ${FU[i-1]} groß. Wie viele ${FU[i]} sind das?`, tr:{ru:`Площадь равна ${fmt(n*100)} ${FU[i-1]}. Сколько это ${FU[i]}?`}, a:n, unit:FU[i],
        hint:H('Größere Einheit → die Zahl wird kleiner. Streiche zwei Nullen.', 'Бóльшая единица → число меньше. Зачеркни два нуля.'),
        why:H(`${fmt(n*100)} : 100 = ${n}. Also ${fmt(n*100)} ${FU[i-1]} = ${n} ${FU[i]}.`, `${fmt(n*100)} : 100 = ${n}. Значит ${fmt(n*100)} ${FU[i-1]} = ${n} ${FU[i]}.`)}; },
    () => { const a = ri(2,9), c = ri(1,9);
      return {t:'mc', q:`Wie schreibt man ${a} m² ${c} dm² mit Komma?`, tr:{ru:`Как записать ${a} m² ${c} dm² с запятой?`},
        opts:[`${a},0${c} m²`, `${a},${c} m²`, `${a}${c} m²`, `${a},00${c} m²`], a:0,
        hint:H('Die dm² brauchen ZWEI Stellen nach dem Komma. Was kommt vor die einzelne Ziffer?', 'Для dm² нужны ДВА знака после запятой. Что ставится перед одной цифрой?'),
        why:H(`${c} dm² → zwei Stellen → 0${c}. Also ${a},0${c} m². (${a},${c} m² wären ${a} m² ${c}0 dm².)`, `${c} dm² → два знака → 0${c}. Значит ${a},0${c} m². (${a},${c} m² было бы ${a} m² ${c}0 dm².)`)}; },
    {t:'match', q:'Was ist gleich groß?', tr:{ru:'Что одинаково по размеру?'}, pairs:[['1 cm²','100 mm²'],['1 m²','100 dm²'],['1 a','100 m²'],['1 ha','10.000 m²'],['1 km²','100 ha']],
      hint:H('Jede Stufe ist · 100. Von ha zu m² sind es zwei Stufen: 100 · 100.', 'Каждая ступенька – это · 100. От ha до m² две ступеньки: 100 · 100.')},
    {t:'gap', s:'Die Umrechnungszahl ist bei Längen {10}, bei Flächen {100} und bei Rauminhalten {1.000}.', extra:['60','24'],
      hint:H('Länge: 1 dm = ? cm. Fläche: 10 Reihen mit je 10 Quadraten.', 'Длина: 1 dm = ? cm. Площадь: 10 рядов по 10 квадратиков.'),
      why:H('Längen 10 – Flächen 10 · 10 = 100 – Rauminhalte 10 · 10 · 10 = 1.000.', 'Длины 10 – площади 10 · 10 = 100 – объёмы 10 · 10 · 10 = 1.000.')},
    () => { const n = ri(1,5), g = pick([20,30,40,50]);
      return {t:'num', q:`Ein Garten ist ${n} a groß. Für 1 m² Rasen braucht man ${g} g Samen. Wie viele kg Samen braucht man für den ganzen Garten?`, tr:{ru:`Сад площадью ${n} a. На 1 m² газона нужно ${g} g семян. Сколько kg семян нужно на весь сад?`}, a:n*g/10, unit:'kg',
        hint:H('Wandle zuerst a in m² um (· 100). Rechne dann die Gramm aus und wandle in kg um.', 'Сначала переведи a в m² (· 100). Потом посчитай граммы и переведи в kg.'),
        why:H(`${n} a = ${n*100} m². ${n*100} · ${g} g = ${fmt(n*100*g)} g = ${n*g/10} kg.`, `${n} a = ${n*100} m². ${n*100} · ${g} g = ${fmt(n*100*g)} g = ${n*g/10} kg.`)}; },
  ],
});

const r1 = x => Math.round(x*10)/10;
const GN = '#12a150';
const gridPath = (cols,rows,c) => { let d = '';
  for(let x=0;x<=cols;x++) d += `M${x*c} 0V${rows*c}`;
  for(let y=0;y<=rows;y++) d += `M0 ${y*c}H${cols*c}`;
  return `<path d="${d}" stroke="${GR}" fill="none"/>`; };
const svgPizza = (n,k) => { let o = '';                                                     // n equal slices, the first k coloured
  const pt = i => { const a = (-90+i*360/n)*Math.PI/180; return `${r1(60+50*Math.cos(a))} ${r1(60+50*Math.sin(a))}`; };
  for(let i=0;i<n;i++) o += `<path d="M60 60L${pt(i)}A50 50 0 0 1 ${pt(i+1)}Z" fill="${i<k?OR:'#fff'}" stroke="${DK}" stroke-width="2"/>`;
  return SV(120,120,o,150); };
const svgLin = k => SV(240,70, `<line x1="${k===2?0:40}" y1="38" x2="${k===0?200:240}" y2="38" stroke="${BL}" stroke-width="4"/>`+
  (k<2 ? `<circle cx="40" cy="38" r="6" fill="${RD}"/>` : '')+(k===0 ? `<circle cx="200" cy="38" r="6" fill="${RD}"/>` : ''));
const svgLn = (px,py,deg,col,nm) => { const a = deg*Math.PI/180, c = Math.cos(a), s = Math.sin(a);
  return `<line x1="${r1(px-140*c)}" y1="${r1(py+140*s)}" x2="${r1(px+140*c)}" y2="${r1(py-140*s)}" stroke="${col}" stroke-width="3"/>`+
    `<text x="${r1(px+62*c+10*s)}" y="${r1(py-62*s+10*c+10)}" font-size="17" font-weight="bold" fill="${col}">${nm}</text>`; };
const svgThree = (deg,nm) => SV(220,170, svgLn(110-30*Math.sin(deg*Math.PI/180), 85-30*Math.cos(deg*Math.PI/180), deg, BL, nm[0])+   // nm[0] ∥ nm[1], nm[2] ⊥ both
  svgLn(110+30*Math.sin(deg*Math.PI/180), 85+30*Math.cos(deg*Math.PI/180), deg, RD, nm[1])+svgLn(110, 85, deg+90, GN, nm[2]));
const svgFeet = j => { const X = [50,130,210], px = X[j]; let o = `<line x1="6" y1="125" x2="254" y2="125" stroke="${BL}" stroke-width="3"/><text x="240" y="145" font-size="16" font-weight="bold" fill="${BL}">g</text>`;
  X.forEach((x,i)=>{ o += `<line x1="${px}" y1="28" x2="${x}" y2="125" stroke="${RD}" stroke-width="2.5"/><text x="${x-4}" y="146" font-size="16" font-weight="bold" fill="${RD}">${'abc'[i]}</text>`; });
  return SV(260,152, o+`<circle cx="${px}" cy="28" r="5" fill="${DK}"/><text x="${px+9}" y="24" font-size="16" font-weight="bold" fill="${DK}">P</text>`); };
const svgPar = (hz,p,q) => { const c = 24, L = (v,nm,col) => hz                               // two parallel grid lines at p and q
    ? `<line x1="0" y1="${v*c}" x2="${9*c}" y2="${v*c}" stroke="${col}" stroke-width="3"/><text x="${9*c-14}" y="${v*c-5}" font-size="15" font-weight="bold" fill="${col}">${nm}</text>`
    : `<line x1="${v*c}" y1="0" x2="${v*c}" y2="${7*c}" stroke="${col}" stroke-width="3"/><text x="${v*c+5}" y="15" font-size="15" font-weight="bold" fill="${col}">${nm}</text>`;
  return SV(9*c+2, 7*c+2, `<g transform="translate(1 1)">${gridPath(9,7,c)}${L(p,'g',BL)}${L(q,'h',RD)}</g>`); };
const svgPQ = (dp,rp,dq,rq) => { const c = 24, dot = (x,y,nm) => `<circle cx="${x*c}" cy="${y*c}" r="5" fill="${RD}"/><text x="${x*c+7}" y="${y*c-6}" font-size="15" font-weight="bold" fill="${RD}">${nm}</text>`;
  return SV(9*c+2, 7*c+2, `<g transform="translate(1 1)">${gridPath(9,7,c)}<line x1="${c}" y1="0" x2="${c}" y2="${7*c}" stroke="${BL}" stroke-width="3"/><text x="${c+5}" y="15" font-size="15" font-weight="bold" fill="${BL}">g</text>${dot(1+dp,rp,'P')}${dot(1+dq,rq,'Q')}</g>`); };

Object.assign(COACH, {
  /* ---------- Bruchteile, Erweitern, Kürzen ---------- */
  mxBruchteile: [
    {t:'say', ico:'🍕', de:`Ein Bruch beschreibt einen Teil eines Ganzen. Der NENNER (unten) sagt, in wie viele gleich große Teile das Ganze geteilt ist. Der ZÄHLER (oben) sagt, wie viele Teile davon gemeint sind.`,
      ru:`Дробь (Bruch) описывает часть целого. ЗНАМЕНАТЕЛЬ (Nenner, внизу) говорит, на сколько равных частей разделено целое. ЧИСЛИТЕЛЬ (Zähler, вверху) говорит, сколько таких частей взято.`,
      ex:{de:'3/4 → 4 gleiche Teile, 3 davon sind gemeint.\nMerke: Nenner nennt die Teile, Zähler zählt sie.', ru:'3/4 → 4 равные части, взяты 3 из них.\nЗапомни: Nenner называет части, Zähler их считает.'}},
    () => { const n = pick([4,5,6,8]), k = pick([1,2,3,4,5,6,7].filter(x=>x<n && 2*x!==n));
      return {t:'mc', q:'Die Pizza ist in gleich große Stücke geteilt. Welcher Bruchteil ist NICHT gefärbt (weiß)?', tr:{ru:'Пицца разделена на равные куски. Какая часть НЕ закрашена (белая)?'}, svg:svgPizza(n,k),
        opts:[`${n-k}/${n}`, `${k}/${n}`, `${n}/${n-k}`, `${n-k}/${n+1}`], a:0,
        hint:H('Zähle zuerst ALLE Stücke – das ist der Nenner. Zähle dann nur die weißen – das ist der Zähler.', 'Сначала посчитай ВСЕ куски – это знаменатель. Потом только белые – это числитель.'),
        why:H(`Es gibt ${n} Stücke, ${n-k} davon sind weiß: ${n-k}/${n}. (Gefärbt sind ${k}/${n}.)`, `Всего ${n} кусков, из них белых ${n-k}: ${n-k}/${n}. (Закрашено ${k}/${n}.)`)}; },
    {t:'gap', s:'Der {Nenner} steht unten und nennt die Teile. Der {Zähler} steht oben und zählt sie. Der Bruchstrich bedeutet „{geteilt} durch“.', extra:['Teiler','mal'],
      hint:H('Die Wörter klingen wie ihre Aufgabe: nennen und zählen.', 'Слова звучат как их задача: nennen (называть) и zählen (считать).'),
      why:H('Nenner unten = Anzahl aller gleichen Teile. Zähler oben = Anzahl der gemeinten Teile.', 'Nenner внизу = сколько всего равных частей. Zähler вверху = сколько частей взято.')},
    () => { const k = pick([1,3,5,7]);
      return {t:'line', q:`Die Strecke von 0 bis 1 ist in 8 gleiche Teile geteilt. Tippe auf ${k}/8.`, tr:{ru:`Отрезок от 0 до 1 разделён на 8 равных частей. Нажми на ${k}/8.`}, min:0, max:1, tick:0.125, labels:['0','','','','1/2','','','','1'], a:k/8, tol:0.03,
        hint:H('Jeder Strich ist ein Achtel weiter. Zähle von der 0 aus.', 'Каждое деление – ещё одна восьмая. Считай от 0.'),
        why:H(`${k}/8 liegt beim ${k}. Strich nach der 0. Zum Vergleich: 1/2 = 4/8 liegt beim 4. Strich.`, `${k}/8 – это ${k}-е деление после 0. Для сравнения: 1/2 = 4/8 – на 4-м делении.`)}; },
    {t:'reveal', title:{de:'Bruchteil einer Größe: 2/5 von 30 €', ru:'Часть от величины: 2/5 от 30 €'}, lines:[
      {de:'Erst durch den Nenner teilen: 30 € : 5 = 6 €. Das ist EIN Fünftel.', ru:'Сначала делим на знаменатель: 30 € : 5 = 6 €. Это ОДНА пятая.'},
      {de:'Dann mit dem Zähler malnehmen: 6 € · 2 = 12 €.', ru:'Потом умножаем на числитель: 6 € · 2 = 12 €.'},
      {de:'2/5 von 30 € sind 12 €.', ru:'2/5 от 30 € – это 12 €.'},
      {de:'Genauso mit Zeit: 2/3 h → 60 min : 3 = 20 min, 20 min · 2 = 40 min.', ru:'Так же со временем: 2/3 h → 60 min : 3 = 20 min, 20 min · 2 = 40 min.'}]},
    () => { const n = pick([3,4,5,6,8]), k = ri(2,n-1), one = ri(3,9), X = n*one;
      return {t:'num', q:`Timur hat ${X} Sammelkarten. ${k}/${n} davon sind Fußballkarten. Wie viele Fußballkarten hat er?`, tr:{ru:`У Тимура ${X} коллекционных карточек. ${k}/${n} из них – футбольные. Сколько у него футбольных карточек?`}, a:one*k,
        hint:H(`Teile zuerst durch den Nenner (${n}). Nimm das Ergebnis dann mal den Zähler (${k}).`, `Сначала раздели на знаменатель (${n}). Потом умножь результат на числитель (${k}).`),
        why:H(`${X} : ${n} = ${one} (ein Teil). ${one} · ${k} = ${one*k} Karten.`, `${X} : ${n} = ${one} (одна часть). ${one} · ${k} = ${one*k} карточек.`)}; },
    {t:'reveal', title:{de:'Erweitern und Kürzen', ru:'Расширение и сокращение'}, lines:[
      {de:'Erweitern: Zähler UND Nenner mit derselben Zahl malnehmen. 3/5 erweitert mit 2 → 6/10.', ru:'Расширение (Erweitern): числитель И знаменатель умножаем на одно число. 3/5 расширяем на 2 → 6/10.'},
      {de:'Der Wert bleibt gleich – die Teile werden nur feiner, wie bei einer Pizza, die man kleiner schneidet.', ru:'Значение не меняется – части просто мельче, как пицца, которую нарезали мельче.'},
      {de:'Kürzen: Zähler UND Nenner durch dieselbe Zahl teilen. 15/20 gekürzt mit 5 → 3/4.', ru:'Сокращение (Kürzen): числитель И знаменатель делим на одно число. 15/20 сокращаем на 5 → 3/4.'},
      {de:'Vollständig gekürzt: Es gibt keine Zahl außer 1 mehr, durch die man beide teilen kann.', ru:'Полностью сокращена: больше нет числа, кроме 1, на которое делятся оба.'},
      {de:'So entstehen gleiche Brüche: 1/2 = 2/4 = 3/6 = 5/10.', ru:'Так получаются равные дроби: 1/2 = 2/4 = 3/6 = 5/10.'}]},
    () => { const f = pick([[1,3],[2,3],[1,4],[3,4],[2,5],[3,5],[1,5],[4,5],[5,6]]), p = f[0], q = f[1], k = ri(2,6);
      return {t:'mc', q:`Kürze ${p*k}/${q*k} vollständig.`, tr:{ru:`Сократи ${p*k}/${q*k} полностью.`}, opts:[`${p}/${q}`, `${p+1}/${q}`, `${p}/${q+1}`, `${q}/${p}`], a:0,
        hint:H(`Suche die größte Zahl, durch die du ${p*k} UND ${q*k} teilen kannst.`, `Найди самое большое число, на которое делятся и ${p*k}, и ${q*k}.`),
        why:H(`Beide durch ${k} teilen: ${p*k} : ${k} = ${p} und ${q*k} : ${k} = ${q} → ${p}/${q}.`, `Делим оба на ${k}: ${p*k} : ${k} = ${p} и ${q*k} : ${k} = ${q} → ${p}/${q}.`)}; },
    {t:'sort', q:'Hat der Bruch denselben Wert wie 1/2? Erweitere 1/2 im Kopf oder kürze.', tr:{ru:'Равна ли дробь 1/2? Расширь 1/2 в уме или сократи.'}, cats:['gleich 1/2','nicht 1/2'],
      items:[['2/4',0],['5/10',0],['3/6',0],['4/8',0],['2/5',1],['3/4',1],['5/8',1],['1/3',1]]},
    () => { const n = pick([3,4,5,6]), one = pick([4,5,6]), N = n*one, k = ri(1,n-1);
      return {t:'num', q:`In Timurs Klasse sind ${N} Kinder. ${k}/${n} der Kinder kommen mit dem Bus. Wie viele Kinder kommen NICHT mit dem Bus?`, tr:{ru:`В классе Тимура ${N} детей. ${k}/${n} детей приезжают на автобусе. Сколько детей приезжают НЕ на автобусе?`}, a:N-one*k,
        hint:H('Zwei Schritte: erst den Bruchteil ausrechnen (Bus-Kinder), dann von allen Kindern abziehen.', 'Два шага: сначала найди часть (дети на автобусе), потом вычти из всех детей.'),
        why:H(`${N} : ${n} = ${one}, ${one} · ${k} = ${one*k} Kinder fahren Bus. ${N} − ${one*k} = ${N-one*k} Kinder nicht.`, `${N} : ${n} = ${one}, ${one} · ${k} = ${one*k} детей едут на автобусе. ${N} − ${one*k} = ${N-one*k} – нет.`)}; },
  ],

  /* ---------- Strecke, Strahl, Gerade, parallel, senkrecht, Abstand ---------- */
  mxGeoGrund: [
    {t:'say', ico:'📏', de:`Es gibt drei Arten gerader Linien. Eine STRECKE hat Anfang und Ende – man kann sie messen. Ein STRAHL hat einen Anfang, aber kein Ende. Eine GERADE hat weder Anfang noch Ende.`,
      ru:`Есть три вида прямых линий. ОТРЕЗОК (Strecke) имеет начало и конец – его можно измерить. ЛУЧ (Strahl) имеет начало, но не имеет конца. ПРЯМАЯ (Gerade) не имеет ни начала, ни конца.`,
      ex:{de:'Punkte heißen A, B, P (große Buchstaben).\nGeraden heißen g, h, k (kleine Buchstaben).', ru:'Точки называют A, B, P (большие буквы).\nПрямые называют g, h, k (маленькие буквы).'}},
    {t:'sort', q:'Strecke, Strahl oder Gerade?', tr:{ru:'Отрезок (Strecke), луч (Strahl) или прямая (Gerade)?'}, cats:['Strecke','Strahl','Gerade'],
      items:[['hat Anfang und Ende',0],['kann man mit dem Lineal messen',0],['Kante eines Buches',0],['hat einen Anfang, aber kein Ende',1],['Licht einer Taschenlampe',1],['hat keinen Anfang und kein Ende',2],['geht in beide Richtungen immer weiter',2]]},
    () => { const k = ri(0,2);
      return {t:'mc', q:'Was ist hier gezeichnet? Ein roter Punkt ist ein Endpunkt. Wo kein Punkt ist, geht die Linie immer weiter.', tr:{ru:'Что здесь нарисовано? Красная точка – это конец. Где точки нет, линия продолжается бесконечно.'}, svg:svgLin(k),
        opts:['Strecke','Strahl','Gerade'], a:k, noshuffle:true,
        hint:H('Zähle die roten Endpunkte: zwei, einer oder keiner?', 'Посчитай красные концы: два, один или ни одного?'),
        why:H(['Zwei Endpunkte → Anfang und Ende → Strecke.','Nur ein Endpunkt → Anfang, aber kein Ende → Strahl.','Kein Endpunkt → weder Anfang noch Ende → Gerade.'][k], ['Два конца → начало и конец → отрезок (Strecke).','Только один конец → начало без конца → луч (Strahl).','Нет концов → ни начала, ни конца → прямая (Gerade).'][k])}; },
    {t:'say', ico:'✏️', de:`Zwei Geraden können PARALLEL sein (g ∥ h): Sie haben überall den gleichen Abstand und treffen sich nie. Oder SENKRECHT (g ⊥ h): Sie schneiden sich im rechten Winkel (90°). Sonst schneiden sie sich schräg in einem Schnittpunkt.`,
      ru:`Две прямые могут быть ПАРАЛЛЕЛЬНЫ (parallel, g ∥ h): расстояние между ними везде одинаковое, они не пересекаются. Или ПЕРПЕНДИКУЛЯРНЫ (senkrecht, g ⊥ h): пересекаются под прямым углом (90°). Иначе они просто пересекаются наискось в одной точке (Schnittpunkt).`,
      ex:{de:'Im Zeichen ∥ stecken zwei parallele Striche, im Zeichen ⊥ ein rechter Winkel.', ru:'В знаке ∥ – две параллельные чёрточки, в знаке ⊥ – прямой угол.'}},
    () => { const nm = shuf(['g','h','k']), pr = [nm[0],nm[1]].sort().join(' und '), all = ['g und h','g und k','h und k'];
      return {t:'mc', q:'Welche zwei Geraden sind parallel zueinander?', tr:{ru:'Какие две прямые параллельны друг другу?'}, svg:svgThree(pick([0,20,-25,35]), nm),
        opts:all, a:all.indexOf(pr), noshuffle:true,
        hint:H('Parallele Geraden laufen in dieselbe Richtung und schneiden sich nie.', 'Параллельные прямые идут в одном направлении и никогда не пересекаются.'),
        why:H(`${nm[0]} und ${nm[1]} haben überall den gleichen Abstand: ${nm[0]} ∥ ${nm[1]}. Die Gerade ${nm[2]} schneidet beide im rechten Winkel: ${nm[2]} ⊥ ${nm[0]}.`, `У ${nm[0]} и ${nm[1]} расстояние везде одинаковое: ${nm[0]} ∥ ${nm[1]}. Прямая ${nm[2]} пересекает обе под прямым углом: ${nm[2]} ⊥ ${nm[0]}.`)}; },
    {t:'match', q:'Was gehört zusammen?', tr:{ru:'Что с чем связано?'}, pairs:[['∥','parallel'],['⊥','senkrecht'],['90°','rechter Winkel'],['A, B, P','Namen für Punkte'],['g, h, k','Namen für Geraden']],
      hint:H('Schau dir die Zeichen genau an: zwei Striche nebeneinander oder ein Strich, der auf einem anderen steht?', 'Посмотри на знаки: две чёрточки рядом или одна стоит на другой?')},
    {t:'reveal', title:{de:'Der Abstand eines Punktes von einer Geraden', ru:'Расстояние (Abstand) от точки до прямой'}, lines:[
      {de:'Von einem Punkt P gibt es viele Wege zur Geraden g – viele schräge und genau einen senkrechten.', ru:'От точки P к прямой g много путей – много наклонных и ровно один перпендикулярный.'},
      {de:'Der kürzeste Weg ist die Strecke, die SENKRECHT auf g trifft.', ru:'Самый короткий путь – отрезок, который падает на g ПЕРПЕНДИКУЛЯРНО (senkrecht).'},
      {de:'Die Länge dieser senkrechten Strecke heißt Abstand.', ru:'Длина этого перпендикулярного отрезка называется расстоянием (Abstand).'},
      {de:'Auf Kästchenpapier: Zähle die Kästchen senkrecht von P bis g.', ru:'На бумаге в клетку: посчитай клетки от P до g под прямым углом.'},
      {de:'Parallele Geraden haben überall den gleichen Abstand.', ru:'У параллельных прямых расстояние везде одинаковое.'}]},
    () => { const j = ri(0,2);
      return {t:'mc', q:'Welche rote Strecke zeigt den Abstand des Punktes P von der Geraden g?', tr:{ru:'Какой красный отрезок показывает расстояние от точки P до прямой g?'}, svg:svgFeet(j),
        opts:['a','b','c'], a:j, noshuffle:true,
        hint:H('Der Abstand ist der kürzeste Weg. Welche Strecke trifft senkrecht auf g?', 'Расстояние – это самый короткий путь. Какой отрезок падает на g под прямым углом?'),
        why:H(`Die Strecke ${'abc'[j]} steht senkrecht auf g – sie ist die kürzeste. Die beiden anderen laufen schräg und sind länger.`, `Отрезок ${'abc'[j]} перпендикулярен g – он самый короткий. Два других идут наискось и длиннее.`)}; },
    () => { const hz = ri(0,1)===1, d = ri(2,4), p = ri(1,(hz?6:8)-d);
      return {t:'num', q:'Die Geraden g und h sind parallel. Wie groß ist ihr Abstand? Zähle in Kästchenlängen.', tr:{ru:'Прямые g и h параллельны. Чему равно расстояние между ними? Считай в клетках.'}, a:d, svg:svgPar(hz,p,p+d),
        hint:H('Zähle die Kästchen auf dem kürzesten Weg von g nach h – also senkrecht zu den Geraden.', 'Посчитай клетки по самому короткому пути от g до h – под прямым углом к прямым.'),
        why:H(`Senkrecht von g nach h sind es ${d} Kästchen. Überall gleich – deshalb sind die Geraden parallel.`, `Перпендикулярно от g до h – клеток: ${d}. Везде одинаково – поэтому прямые параллельны.`)}; },
    () => { const dp = ri(1,6), dq = pick([1,2,3,4,5,6,7].filter(x=>x!==dp)), rp = ri(1,3), rq = ri(4,6);
      return {t:'tf', q:'Der Punkt Q hat einen größeren Abstand von der Geraden g als der Punkt P.', tr:{ru:'Точка Q находится дальше от прямой g, чем точка P.'}, a:dq>dp, svg:svgPQ(dp,rp,dq,rq),
        hint:H('Miss für jeden Punkt senkrecht zu g: Zähle die Kästchen waagerecht bis zur Geraden.', 'Для каждой точки измерь перпендикулярно g: посчитай клетки по горизонтали до прямой.'),
        why:H(`P ist ${dp} Kästchen von g entfernt, Q ist ${dq} Kästchen entfernt. Ob ein Punkt weiter oben oder unten liegt, ist für den Abstand egal.`, `P находится в ${dp} клетках от g, Q – в ${dq} клетках. Выше точка или ниже – для расстояния неважно.`)}; },
  ],
});

const svgPoly = (pts,w,h,extra) => SV(w||200, h||120, `<polygon points="${pts}" fill="${FI}" stroke="${BL}" stroke-width="3"/>${extra||''}`);
const QD = {Rechteck:'25,30 175,30 175,95 25,95', Raute:'100,8 170,60 100,112 30,60', Trapez:'70,25 125,25 180,100 20,100', Drachenviereck:'100,6 150,45 100,114 50,45'};
const SYMFIG = [   // [polygon, number of axes, why de, why ru]
  ['15,50 95,50 95,25 145,60 95,95 95,70 15,70', 1, 'Der Pfeil lässt sich nur an der waagerechten Mittellinie falten.', 'Стрелку можно сложить только по горизонтальной средней линии.'],
  ['60,10 100,10 100,40 130,40 130,80 100,80 100,110 60,110 60,80 30,80 30,40 60,40', 4, 'Das Kreuz hat eine senkrechte, eine waagerechte und zwei schräge Achsen.', 'У креста одна вертикальная, одна горизонтальная и две наклонные оси.'],
  ['40,110 40,55 80,15 120,55 120,110', 1, 'Das Haus lässt sich nur an der senkrechten Mittellinie falten.', 'Домик можно сложить только по вертикальной средней линии.'],
  ['40,10 80,10 80,75 130,75 130,110 40,110', 0, 'Beim L passen die Hälften bei keiner Faltlinie aufeinander.', 'У буквы L половинки не совпадают ни при каком сгибе.'],
  ['10,60 45,30 45,48 115,48 115,30 150,60 115,90 115,72 45,72 45,90', 2, 'Der Doppelpfeil hat eine waagerechte und eine senkrechte Achse.', 'У двойной стрелки одна горизонтальная и одна вертикальная ось.'],
  ['30,20 100,20 100,60 130,60 130,100 60,100 60,60 30,60', 0, 'Die Stufenfigur kann man drehen, aber bei keiner Faltlinie passen die Hälften aufeinander.', 'Ступеньку можно повернуть, но ни при каком сгибе половинки не совпадают.']];
const svgRectAxes = lab => { const T = (x,y,s) => `<text x="${x}" y="${y}" font-size="17" font-weight="bold" fill="${RD}">${s}</text>`, L = (x1,y1,x2,y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${RD}" stroke-width="2.5" stroke-dasharray="7 4"/>`;
  return SV(230,140, `<rect x="30" y="25" width="160" height="90" fill="${FI}" stroke="${BL}" stroke-width="3"/>`+L(110,8,110,132)+L(12,70,208,70)+L(18,18.2,202,121.8)+T(115,20,lab[0])+T(210,66,lab[1])+T(205,136,lab[2])); };

Object.assign(COACH, {
  /* ---------- Vierecke ---------- */
  mxVierecke: [
    {t:'say', ico:'🔷', de:`Jedes Viereck hat 4 Ecken, 4 Seiten und 2 Diagonalen. Es gibt sechs wichtige Vierecke. Du erkennst sie an drei Fragen: Gibt es parallele Seiten? Sind Seiten gleich lang? Gibt es rechte Winkel?`,
      ru:`У каждого четырёхугольника (Viereck) 4 вершины, 4 стороны и 2 диагонали. Есть шесть важных четырёхугольников. Их узнают по трём вопросам: есть ли параллельные стороны? есть ли равные стороны? есть ли прямые углы?`},
    {t:'flash', q:'Sechs Vierecke und ihre Eigenschaften. Drehe jede Karte um und präge sie dir ein.', tr:{ru:'Шесть четырёхугольников и их свойства. Переверни каждую карточку и запомни.'}, cards:[
      ['Quadrat (квадрат)','4 gleich lange Seiten · 4 rechte Winkel · 4 Symmetrieachsen'],
      ['Rechteck (прямоугольник)','4 rechte Winkel · gegenüberliegende Seiten gleich lang und parallel · 2 Symmetrieachsen'],
      ['Raute (ромб)','4 gleich lange Seiten · gegenüberliegende Seiten parallel · 2 Symmetrieachsen'],
      ['Parallelogramm (параллелограмм)','gegenüberliegende Seiten parallel und gleich lang · meist keine Symmetrieachse'],
      ['Trapez (трапеция)','mindestens ein Paar paralleler Seiten'],
      ['Drachenviereck (дельтоид)','zwei Paare gleich langer Nachbarseiten · 1 Symmetrieachse']]},
    () => { const x = pick([['Rechteck','ein Rechteck','прямоугольник',2,'Oben ∥ unten und links ∥ rechts: 2 Paare.','Верх ∥ низ и левая ∥ правая: 2 пары.'],['Raute','eine Raute','ромб',2,'Je zwei gegenüberliegende Seiten sind parallel: 2 Paare.','Противоположные стороны попарно параллельны: 2 пары.'],
        ['Trapez','ein Trapez','трапеция',1,'Nur die obere und die untere Seite sind parallel: 1 Paar.','Параллельны только верхняя и нижняя стороны: 1 пара.'],['Drachenviereck','ein Drachenviereck','дельтоид',0,'Keine zwei Seiten laufen in dieselbe Richtung: 0 Paare.','Никакие две стороны не идут в одном направлении: 0 пар.']]);
      return {t:'num', q:`Das ist ${x[1]}. Wie viele Paare paralleler Seiten hat diese Figur?`, tr:{ru:`Это ${x[2]} (${x[0]}). Сколько пар параллельных сторон у этой фигуры?`}, a:x[3], svg:svgPoly(QD[x[0]]),
        hint:H('Vergleiche immer zwei gegenüberliegende Seiten: Laufen sie in dieselbe Richtung, ohne sich je zu treffen?', 'Сравнивай по две противоположные стороны: идут ли они в одном направлении и никогда не встречаются?'),
        why:H(x[4], x[5])}; },
    {t:'sort', q:'Hat dieses Viereck IMMER vier rechte Winkel?', tr:{ru:'У этого четырёхугольника ВСЕГДА четыре прямых угла?'}, cats:['immer 4 rechte Winkel','nicht immer'],
      items:[['Quadrat',0],['Rechteck',0],['Raute',1],['Parallelogramm',1],['Trapez',1],['Drachenviereck',1]]},
    {t:'match', q:'Welche Beschreibung passt zu welchem Viereck?', tr:{ru:'Какое описание подходит к какому четырёхугольнику?'}, pairs:[['4 gleich lange Seiten und 4 rechte Winkel','Quadrat'],['4 rechte Winkel, Seiten verschieden lang','Rechteck'],['4 gleich lange Seiten, schiefe Winkel','Raute'],['nur ein Paar paralleler Seiten','Trapez'],['zwei Paare gleich langer Nachbarseiten','Drachenviereck']],
      hint:H('Nachbarseiten sind Seiten, die an einer Ecke zusammenstoßen.', 'Nachbarseiten – это соседние стороны, которые сходятся в одной вершине.')},
    {t:'say', ico:'🏠', de:`Das „Haus der Vierecke“: Ein Quadrat kann alles. Es ist auch ein Rechteck (4 rechte Winkel) UND eine Raute (4 gleich lange Seiten). Jedes Rechteck und jede Raute ist auch ein Parallelogramm. Umgekehrt gilt das nicht: Nicht jedes Rechteck ist ein Quadrat.`,
      ru:`«Дом четырёхугольников»: квадрат умеет всё. Он одновременно прямоугольник (4 прямых угла) И ромб (4 равные стороны). Каждый прямоугольник и каждый ромб – это ещё и параллелограмм. Наоборот неверно: не каждый прямоугольник – квадрат.`},
    {t:'mc', q:'Welches Viereck ist gleichzeitig ein Rechteck UND eine Raute?', tr:{ru:'Какой четырёхугольник одновременно и прямоугольник, и ромб?'}, opts:['Quadrat','Parallelogramm','Trapez','Drachenviereck'], a:0,
      hint:H('Rechteck heißt: 4 rechte Winkel. Raute heißt: 4 gleich lange Seiten. Wer hat beides?', 'Rechteck значит: 4 прямых угла. Raute значит: 4 равные стороны. У кого есть и то и другое?'),
      why:H('Nur das Quadrat hat 4 rechte Winkel UND 4 gleich lange Seiten.', 'Только у квадрата 4 прямых угла И 4 равные стороны.')},
    {t:'mc', q:'Dieses Viereck steht auf der Spitze. Es hat 4 gleich lange Seiten und 4 rechte Winkel. Was ist es?', tr:{ru:'Этот четырёхугольник стоит на вершине. У него 4 равные стороны и 4 прямых угла. Что это?'}, svg:svgPoly('100,10 150,60 100,110 50,60'),
      opts:['ein Quadrat – nur gedreht','eine Raute, aber kein Quadrat','ein Drachenviereck, aber kein Quadrat','ein Trapez'], a:0,
      hint:H('Ändern sich die Seiten oder die Winkel, wenn man eine Figur dreht?', 'Меняются ли стороны или углы, если фигуру повернуть?'),
      why:H('Drehen ändert weder Seitenlängen noch Winkel. 4 gleiche Seiten + 4 rechte Winkel = Quadrat. (Jedes Quadrat ist außerdem auch eine Raute.)', 'Поворот не меняет ни длины сторон, ни углы. 4 равные стороны + 4 прямых угла = квадрат. (Каждый квадрат к тому же ещё и ромб.)')},
    {t:'order', q:'Ordne nach der Zahl der Symmetrieachsen: von wenigen zu vielen.', tr:{ru:'Расположи по числу осей симметрии: от меньшего к большему.'}, items:['Parallelogramm','Drachenviereck','Rechteck','Quadrat'],
      hint:H('Auf den Karten stand: meist keine · 1 · 2 · 4.', 'На карточках было: обычно ни одной · 1 · 2 · 4.')},
    {t:'reveal', title:{de:'Umfang von Vierecken', ru:'Периметр четырёхугольников'}, lines:[
      {de:'Umfang = alle vier Seiten addieren.', ru:'Периметр (Umfang) = сложить все четыре стороны.'},
      {de:'Rechteck mit a = 9 cm und b = 5 cm: u = 2 · 9 + 2 · 5 = 18 + 10 = 28 cm.', ru:'Прямоугольник a = 9 cm, b = 5 cm: u = 2 · 9 + 2 · 5 = 18 + 10 = 28 cm.'},
      {de:'Quadrat und Raute haben vier gleiche Seiten: u = 4 · a. Bei a = 6 cm: u = 24 cm.', ru:'У квадрата и ромба четыре равные стороны: u = 4 · a. При a = 6 cm: u = 24 cm.'},
      {de:'Rückwärts: Ein Quadrat mit u = 28 cm hat die Seitenlänge 28 : 4 = 7 cm.', ru:'Обратно: у квадрата с u = 28 cm сторона равна 28 : 4 = 7 cm.'}]},
    () => { const b = ri(2,8), k = ri(1,4), a = b+2*k, u = 2*a+2*b;
      return {t:'num', q:`Ein Rechteck ist ${a} cm lang und ${b} cm breit. Ein Quadrat hat denselben Umfang. Wie lang ist eine Seite des Quadrats?`, tr:{ru:`Прямоугольник длиной ${a} cm и шириной ${b} cm. У квадрата такой же периметр. Какова длина стороны квадрата?`}, a:u/4, unit:'cm',
        hint:H('Zwei Schritte: erst den Umfang des Rechtecks ausrechnen, dann durch 4 teilen.', 'Два шага: сначала найди периметр прямоугольника, потом раздели на 4.'),
        why:H(`Rechteck: u = 2 · ${a} + 2 · ${b} = ${u} cm. Quadrat: ${u} : 4 = ${u/4} cm.`, `Прямоугольник: u = 2 · ${a} + 2 · ${b} = ${u} cm. Квадрат: ${u} : 4 = ${u/4} cm.`)}; },
  ],

  /* ---------- Achsensymmetrie ---------- */
  mxSymmetrie: [
    {t:'say', ico:'🦋', de:`Eine Figur ist achsensymmetrisch, wenn du sie so falten kannst, dass beide Hälften genau aufeinanderpassen. Die Faltlinie heißt Symmetrieachse (oder Spiegelachse).`,
      ru:`Фигура осесимметрична (achsensymmetrisch), если её можно сложить так, что обе половинки точно совпадут. Линия сгиба называется осью симметрии (Symmetrieachse или Spiegelachse).`,
      ex:{de:'Rechteck: 2 Achsen · Quadrat: 4 · gleichseitiges Dreieck: 3 · gleichschenkliges Dreieck: 1 · Parallelogramm: keine', ru:'Прямоугольник: 2 оси · квадрат: 4 · равносторонний треугольник: 3 · равнобедренный треугольник: 1 · параллелограмм: ни одной'}},
    {t:'sort', q:'Wie viele Symmetrieachsen hat der Großbuchstabe? Falte ihn in Gedanken.', tr:{ru:'Сколько осей симметрии у заглавной буквы? Сложи её мысленно.'}, cats:['keine Achse','eine Achse','zwei Achsen'],
      items:[['A',1],['T',1],['E',1],['M',1],['H',2],['X',2],['F',0],['N',0],['Z',0],['R',0]]},
    () => { const f = pick(SYMFIG);
      return {t:'num', q:'Wie viele Symmetrieachsen hat diese Figur?', tr:{ru:'Сколько осей симметрии у этой фигуры?'}, a:f[1], svg:svgPoly(f[0],160,120),
        hint:H('Falte die Figur in Gedanken: waagerecht, senkrecht und schräg. Wann passen beide Hälften genau aufeinander?', 'Сложи фигуру мысленно: по горизонтали, по вертикали и наискось. Когда половинки точно совпадают?'),
        why:H(f[2], f[3])}; },
    () => { const lab = shuf(['a','b','c']);
      return {t:'mc', q:'Welche rote Linie ist KEINE Symmetrieachse des Rechtecks?', tr:{ru:'Какая красная линия НЕ является осью симметрии прямоугольника?'}, svg:svgRectAxes(lab),
        opts:['a','b','c'], a:['a','b','c'].indexOf(lab[2]), noshuffle:true,
        hint:H('Nimm ein Blatt Papier und falte es an der Diagonale. Passen die Ecken aufeinander?', 'Возьми лист бумаги и сложи его по диагонали. Совпадают ли углы?'),
        why:H(`Die Linie ${lab[2]} ist eine Diagonale. Faltet man dort, stehen die Ecken über – die Hälften passen nicht aufeinander. Ein Rechteck hat nur die 2 Mittellinien als Achsen.`, `Линия ${lab[2]} – диагональ. Если сложить по ней, углы торчат – половинки не совпадают. У прямоугольника оси – только 2 средние линии.`)}; },
    {t:'match', q:'Wie viele Symmetrieachsen hat die Figur?', tr:{ru:'Сколько осей симметрии у фигуры?'}, pairs:[['Quadrat','4 Achsen'],['gleichseitiges Dreieck','3 Achsen'],['Rechteck','2 Achsen'],['gleichschenkliges Dreieck','1 Achse'],['Parallelogramm','keine Achse']],
      hint:H('Gleichseitig: alle drei Seiten gleich lang. Gleichschenklig: nur zwei Seiten gleich lang.', 'Gleichseitig: все три стороны равны. Gleichschenklig: равны только две стороны.')},
    {t:'reveal', title:{de:'Einen Punkt an der Achse spiegeln', ru:'Отражаем точку относительно оси'}, lines:[
      {de:'Die Spiegelachse wirkt wie ein Spiegel. Der Punkt P liegt 3 Kästchen links von der Achse.', ru:'Ось работает как зеркало. Точка P лежит на 3 клетки левее оси.'},
      {de:'Gehe senkrecht zur Achse hinüber und auf der anderen Seite genauso weit weiter: 3 Kästchen nach rechts.', ru:'Иди перпендикулярно к оси и на другой стороне столько же: 3 клетки вправо.'},
      {de:'Dort liegt der Bildpunkt P′ (sprich: „P Strich“).', ru:'Там находится образ – точка P′ (читается «P штрих»).'},
      {de:'P und P′ sind gleich weit von der Achse entfernt. Von P bis P′ ist es doppelt so weit: 6 Kästchen.', ru:'P и P′ на одинаковом расстоянии от оси. От P до P′ вдвое больше: 6 клеток.'},
      {de:'Ein Punkt genau auf der Achse bleibt, wo er ist.', ru:'Точка, лежащая точно на оси, остаётся на месте.'}]},
    () => { const m = ri(4,6), d = ri(1,4), sd = pick([-1,1]), p = m+sd*d, a = m-sd*d;
      return {t:'line', q:`Die Spiegelachse liegt bei ${m}. Der Punkt P liegt bei ${p}. Tippe auf den Bildpunkt P′.`, tr:{ru:`Ось отражения находится на ${m}. Точка P – на ${p}. Нажми на образ P′.`}, min:0, max:10, tick:1, a, tol:0.3,
        hint:H('Wie weit ist P von der Achse entfernt? Gehe von der Achse aus genauso weit auf die andere Seite.', 'Как далеко P от оси? Отойди от оси на столько же в другую сторону.'),
        why:H(`P ist ${d} von der Achse entfernt. Auf der anderen Seite: ${m} ${sd>0?'−':'+'} ${d} = ${a}.`, `P на расстоянии ${d} от оси. На другой стороне: ${m} ${sd>0?'−':'+'} ${d} = ${a}.`)}; },
    {t:'gap', s:'P und sein Bildpunkt P′ haben den {gleichen} Abstand zur Achse. Die Strecke von P nach P′ steht {senkrecht} auf der Achse. Original und Bild sind gleich {groß}.', extra:['doppelten','parallel'],
      hint:H('Ein Spiegel verändert die Größe nicht und verschiebt nichts zur Seite.', 'Зеркало не меняет размер и ничего не сдвигает в сторону.'),
      why:H('Spiegeln heißt: gleicher Abstand, senkrecht zur Achse, gleiche Größe und Form – nur seitenverkehrt.', 'Отражение значит: то же расстояние, перпендикулярно оси, тот же размер и форма – только зеркально.')},
    {t:'order', q:'So spiegelst du eine ganze Figur. Ordne die Schritte.', tr:{ru:'Так отражают целую фигуру. Расположи шаги по порядку.'},
      items:['Einen Eckpunkt der Figur auswählen','Die Kästchen senkrecht bis zur Achse zählen','Auf der anderen Seite genauso weit gehen und den Bildpunkt markieren','Das Gleiche mit allen anderen Eckpunkten machen','Alle Bildpunkte verbinden'],
      hint:H('Erst ein Punkt ganz fertig, dann die anderen Punkte – verbunden wird zum Schluss.', 'Сначала полностью одна точка, потом остальные – соединяют в самом конце.')},
    () => { const d = ri(2,9);
      return {t:'num', q:`Timur spiegelt den Punkt A. Der Bildpunkt A′ ist ${2*d} Kästchen von A entfernt. Wie viele Kästchen ist A von der Spiegelachse entfernt?`, tr:{ru:`Тимур отражает точку A. Образ A′ находится в ${2*d} клетках от A. В скольких клетках от оси находится A?`}, a:d,
        hint:H('Die Achse liegt genau in der Mitte zwischen A und A′.', 'Ось лежит ровно посередине между A и A′.'),
        why:H(`A und A′ sind gleich weit von der Achse entfernt. ${2*d} : 2 = ${d} Kästchen.`, `A и A′ на одинаковом расстоянии от оси. ${2*d} : 2 = ${d} клеток.`)}; },
  ],
});

/* ---------- helper: coordinate grid 0..8 × 0..6 with points [x, y, name, colour] ---------- */
const svgCoord = pts => { const c = 24, X = 8, Y = 6; let t = '';
  for(let i=0;i<=X;i++) t += `<text x="${i*c}" y="${Y*c+16}">${i}</text>`;
  for(let j=1;j<=Y;j++) t += `<text x="-10" y="${(Y-j)*c+4}">${j}</text>`;
  const dots = pts.map(([x,y,nm,col])=>`<circle cx="${x*c}" cy="${(Y-y)*c}" r="5" fill="${col||RD}"/><text x="${x*c+6}" y="${(Y-y)*c-6}" font-size="15" font-weight="bold" fill="${col||RD}">${nm}</text>`).join('');
  return SV(X*c+44, Y*c+36, `<g transform="translate(22 14)">${gridPath(X,Y,c)}<path d="M0 0V${Y*c}H${X*c}" stroke="${DK}" stroke-width="2" fill="none"/><g font-size="12" text-anchor="middle" fill="${DK}">${t}<text x="${X*c+12}" y="${Y*c+4}">x</text><text x="0" y="-4">y</text></g>${dots}</g>`, 260); };
const P_ = (x,y) => `(${x} | ${y})`;

Object.assign(COACH, {
  /* ---------- Koordinatensystem ---------- */
  coords: [
    {t:'say', ico:'🗺️', de:`Mit zwei Zahlen kann man jeden Punkt auf einem Gitter genau beschreiben – wie bei einer Schatzkarte. Nach diesem Training liest du Punkte im Koordinatensystem ab, findest sie wieder und rechnest Wege auf einem Plan aus.`,
      ru:`Двумя числами можно точно описать любую точку на сетке – как на карте сокровищ. После этой тренировки ты будешь считывать точки в системе координат (Koordinatensystem), находить их и считать пути по плану.`,
      ex:H('P(5 | 2) heißt:\n5 Kästchen nach rechts, dann 2 Kästchen nach oben.', 'P(5 | 2) значит:\n5 клеток вправо, потом 2 клетки вверх.')},
    {t:'reveal', title:H('So funktioniert das Koordinatensystem', 'Как устроена система координат'), lines:[
      H('Alles startet unten links im Ursprung, dem Punkt (0 | 0).', 'Всё начинается внизу слева, в начале координат (Ursprung) – точке (0 | 0).'),
      H('Die waagerechte Achse heißt x-Achse. Die senkrechte Achse heißt y-Achse.', 'Горизонтальная ось называется осью x (x-Achse). Вертикальная ось – осью y (y-Achse).'),
      H('Die erste Zahl sagt, wie weit du nach RECHTS gehst. Die zweite Zahl sagt, wie weit du nach OBEN gehst.', 'Первое число говорит, на сколько идти ВПРАВО. Второе число – на сколько идти ВВЕРХ.'),
      H('Merksatz: „Erst krabbeln, dann klettern.“ Die Reihenfolge ist wichtig!', 'Правило: «Сначала ползём, потом лезем вверх» (Erst krabbeln, dann klettern). Порядок важен!'),
      H('Man schreibt den Namen des Punktes und dahinter die Zahlen in Klammern mit einem Strich: Q(6 | 3).', 'Пишут название точки, а за ним числа в скобках через черту: Q(6 | 3).')]},
    () => { let x, y; do { x = ri(1,8); y = ri(1,6); } while(x===y);
      return {t:'mc', svg:svgCoord([[x,y,'A']]), q:'Timur hat den roten Punkt A eingezeichnet. Wie schreibt man seine Lage richtig auf?', tr:{ru:'Тимур отметил красную точку A. Как правильно записать её положение?'},
        opts:[`A${P_(x,y)}`, `A${P_(y,x)}`, `A${P_(x, y<6 ? y+1 : y-1)}`, `A${P_(x>1 ? x-1 : x+1, y)}`], a:0,
        hint:H('Zähle zuerst die Kästchen nach rechts (unten an der x-Achse), dann nach oben.', 'Сначала посчитай клетки вправо (внизу по оси x), потом вверх.'),
        why:H(`A liegt ${x} Kästchen rechts und ${y} Kästchen oben: A${P_(x,y)}. ${P_(y,x)} wäre ein ganz anderer Punkt – die Zahlen sind vertauscht.`, `A находится на ${x} клеток вправо и на ${y} клеток вверх: A${P_(x,y)}. ${P_(y,x)} – совсем другая точка: числа переставлены.`)}; },
    {t:'tf', q:'Die Punkte (2 | 5) und (5 | 2) liegen an derselben Stelle.', tr:{ru:'Точки (2 | 5) и (5 | 2) находятся в одном и том же месте.'}, a:false,
      hint:H('Gehe beide Wege in Gedanken: Wie weit nach rechts, wie weit nach oben?', 'Пройди оба пути мысленно: на сколько вправо, на сколько вверх?'),
      why:H('(2 | 5): 2 nach rechts, 5 nach oben. (5 | 2): 5 nach rechts, 2 nach oben. Das sind zwei verschiedene Punkte – vertauschen ist verboten!', '(2 | 5): 2 вправо, 5 вверх. (5 | 2): 5 вправо, 2 вверх. Это две разные точки – переставлять числа нельзя!')},
    () => { let x, y; do { x = ri(1,6); y = ri(1,6); } while(x===y);
      const used = [P_(x,y), P_(y,x)], pts = [[x,y],[y,x]]; let g = 0;
      while(pts.length<4 && g++<200){ const p = [ri(0,8), ri(0,6)], k = P_(p[0],p[1]); if(!used.includes(k)){ used.push(k); pts.push(p); } }
      const nm = shuf(['A','B','C','D']), L = ['A','B','C','D'];
      return {t:'mc', svg:svgCoord(pts.map((p,i)=>[p[0],p[1],nm[i]])), q:`Welcher Punkt liegt bei ${P_(x,y)}?`, tr:{ru:`Какая точка находится в ${P_(x,y)}?`},
        opts:L, a:L.indexOf(nm[0]), noshuffle:true,
        hint:H(`Starte bei (0 | 0). Gehe ${x} nach rechts, dann ${y} nach oben.`, `Начни в (0 | 0). Иди на ${x} вправо, потом на ${y} вверх.`),
        why:H(`${x} nach rechts und ${y} nach oben führt zu Punkt ${nm[0]}. Punkt ${nm[1]} liegt bei ${P_(y,x)} – dort landet man, wenn man die Zahlen vertauscht.`, `${x} вправо и ${y} вверх – это точка ${nm[0]}. Точка ${nm[1]} лежит в ${P_(y,x)} – туда попадёшь, если переставить числа.`)}; },
    {t:'reveal', title:H('Besondere Punkte und Abstände', 'Особые точки и расстояния'), lines:[
      H('Ist die zweite Zahl 0, liegt der Punkt auf der x-Achse: (4 | 0).', 'Если второе число 0, точка лежит на оси x: (4 | 0).'),
      H('Ist die erste Zahl 0, liegt der Punkt auf der y-Achse: (0 | 3).', 'Если первое число 0, точка лежит на оси y: (0 | 3).'),
      H('Punkte mit gleicher zweiter Zahl liegen waagerecht nebeneinander. Von (2 | 3) bis (7 | 3) sind es 7 − 2 = 5 Kästchen.', 'Точки с одинаковым вторым числом лежат рядом по горизонтали. От (2 | 3) до (7 | 3) – 7 − 2 = 5 клеток.'),
      H('Punkte mit gleicher erster Zahl liegen senkrecht übereinander. Von (4 | 1) bis (4 | 6) sind es 6 − 1 = 5 Kästchen.', 'Точки с одинаковым первым числом лежат друг над другом по вертикали. От (4 | 1) до (4 | 6) – 6 − 1 = 5 клеток.')]},
    {t:'sort', q:'Wo liegt der Punkt?', tr:{ru:'Где лежит точка? (auf der x-Achse = на оси x, auf der y-Achse = на оси y, auf keiner Achse = ни на одной оси)'},
      cats:['auf der x-Achse','auf der y-Achse','auf keiner Achse'],
      items:[['(4 | 0)',0],['(7 | 0)',0],['(1 | 0)',0],['(0 | 2)',1],['(0 | 5)',1],['(0 | 6)',1],['(3 | 3)',2],['(2 | 6)',2],['(5 | 1)',2]],
      hint:H('Eine 0 vorne: kein Schritt nach rechts. Eine 0 hinten: kein Schritt nach oben.', 'Ноль впереди: ни шага вправо. Ноль сзади: ни шага вверх.')},
    () => { const hz = Math.random() < 0.5; let p, q, d;
      if(hz){ const y = ri(1,6), a = ri(0,3), b = ri(a+2,8); p = [a,y]; q = [b,y]; d = b-a; }
      else  { const x = ri(1,7), a = ri(0,2), b = ri(a+2,6); p = [x,a]; q = [x,b]; d = b-a; }
      return {t:'num', svg:svgCoord([[p[0],p[1],'P'],[q[0],q[1],'Q',BL]]), q:`P${P_(p[0],p[1])} und Q${P_(q[0],q[1])} liegen auf einer geraden Linie. Wie viele Kästchen ist Q von P entfernt?`,
        tr:{ru:`P${P_(p[0],p[1])} и Q${P_(q[0],q[1])} лежат на одной прямой. На сколько клеток Q удалена от P?`}, a:d, unit:'Kästchen',
        hint:H('Welche Zahl ist bei beiden Punkten gleich? Ziehe die anderen beiden Zahlen voneinander ab.', 'Какое число у обеих точек одинаковое? Вычти друг из друга два других числа.'),
        why: hz ? H(`Beide haben die zweite Zahl ${p[1]} → sie liegen waagerecht nebeneinander. ${q[0]} − ${p[0]} = ${d} Kästchen.`, `У обеих второе число ${p[1]} → они лежат рядом по горизонтали. ${q[0]} − ${p[0]} = ${d} клеток.`)
                : H(`Beide haben die erste Zahl ${p[0]} → sie liegen senkrecht übereinander. ${q[1]} − ${p[1]} = ${d} Kästchen.`, `У обеих первое число ${p[0]} → они лежат друг над другом по вертикали. ${q[1]} − ${p[1]} = ${d} клеток.`)}; },
    {t:'match', q:'Du startest immer bei (0 | 0). Wo kommst du an?', tr:{ru:'Ты всегда начинаешь в (0 | 0). Куда ты придёшь? (nach rechts = вправо, nach oben = вверх)'},
      pairs:[['3 nach rechts, 5 nach oben','(3 | 5)'],['5 nach rechts, 3 nach oben','(5 | 3)'],['0 nach rechts, 4 nach oben','(0 | 4)'],['4 nach rechts, 0 nach oben','(4 | 0)']],
      hint:H('Der Schritt nach rechts kommt immer zuerst in die Klammer.', 'Шаг вправо всегда пишется в скобках первым.')},
    () => { const x = ri(3,8), y = ri(2,6), k = (x-1)+(y-1);
      return {t:'num', svg:svgCoord([[1,1,'E',BL],[x,y,'A']]), q:`Auf dem Zooplan ist jedes Kästchen 10 m lang. Timur geht vom Eingang E${P_(1,1)} erst nach rechts und dann nach oben zum Affenhaus A${P_(x,y)}. Wie viele Meter läuft er?`,
        tr:{ru:`На плане зоопарка каждая клетка – 10 м. Тимур идёт от входа E${P_(1,1)} сначала вправо, потом вверх к обезьяннику A${P_(x,y)}. Сколько метров он пройдёт?`}, a:k*10, unit:'m',
        hint:H('Zähle die Kästchen nach rechts und nach oben getrennt. Dann rechnest du mal 10.', 'Посчитай клетки вправо и вверх по отдельности. Потом умножь на 10.'),
        why:H(`Nach rechts: ${x} − 1 = ${x-1} Kästchen. Nach oben: ${y} − 1 = ${y-1} Kästchen. Zusammen ${k} Kästchen · 10 m = ${k*10} m.`, `Вправо: ${x} − 1 = ${x-1} клеток. Вверх: ${y} − 1 = ${y-1} клеток. Вместе ${k} клеток · 10 м = ${k*10} м.`)}; },
  ],

  /* ---------- Maßstab ---------- */
  mxMassstab: [
    {t:'say', ico:'📏', de:`Eine Karte ist viel kleiner als die Wirklichkeit. Der Maßstab verrät, WIE viel kleiner. Nach diesem Training rechnest du Strecken von der Karte in echte Längen um – und umgekehrt.`,
      ru:`Карта намного меньше реальности. Масштаб (Maßstab) показывает, НАСКОЛЬКО меньше. После этой тренировки ты сможешь пересчитывать расстояния с карты в настоящие длины – и обратно.`,
      ex:H('Maßstab 1 : 200 heißt:\n1 cm auf dem Plan sind 200 cm = 2 m in Wirklichkeit.', 'Масштаб 1 : 200 значит:\n1 см на плане – это 200 см = 2 м в реальности.')},
    {t:'reveal', title:H('Was bedeutet 1 : 50.000?', 'Что значит 1 : 50.000?'), lines:[
      H('Die 1 steht für die Karte, die große Zahl für die Wirklichkeit. Beide sind in derselben Einheit.', '1 – это карта, большое число – реальность. Оба числа в одной и той же единице.'),
      H('1 cm auf der Karte sind also 50.000 cm in Wirklichkeit.', 'Значит, 1 см на карте – это 50.000 см в реальности.'),
      H('Umrechnen: 100 cm = 1 m. Also 50.000 cm = 500 m.', 'Переводим: 100 см = 1 м. Значит, 50.000 см = 500 м.'),
      H('Und 1.000 m = 1 km. So sind 100.000 cm = 1.000 m = 1 km.', 'А 1.000 м = 1 км. Поэтому 100.000 см = 1.000 м = 1 км.'),
      H('Je größer die Zahl hinter dem Doppelpunkt, desto stärker ist alles verkleinert.', 'Чем больше число после двоеточия, тем сильнее всё уменьшено.')]},
    {t:'match', q:'1 cm auf der Karte – wie lang ist das in Wirklichkeit?', tr:{ru:'1 см на карте – сколько это в реальности?'},
      pairs:[['1 : 200','2 m'],['1 : 5.000','50 m'],['1 : 50.000','500 m'],['1 : 200.000','2 km']],
      hint:H('Streiche für Meter zwei Nullen weg (100 cm = 1 m). Für Kilometer streichst du noch drei Nullen weg.', 'Для метров зачеркни два нуля (100 см = 1 м). Для километров зачеркни ещё три нуля.')},
    {t:'reveal', title:H('In beide Richtungen rechnen', 'Считаем в обе стороны'), lines:[
      H('Karte → Wirklichkeit: MAL nehmen. 7 cm auf einer Karte 1 : 20.000 → 7 · 20.000 cm = 140.000 cm = 1.400 m.', 'Карта → реальность: УМНОЖАЕМ. 7 см на карте 1 : 20.000 → 7 · 20.000 см = 140.000 см = 1.400 м.'),
      H('Wirklichkeit → Karte: GETEILT rechnen. 2 km bei 1 : 25.000 → 2 km = 200.000 cm, 200.000 : 25.000 = 8 cm.', 'Реальность → карта: ДЕЛИМ. 2 км при 1 : 25.000 → 2 км = 200.000 см, 200.000 : 25.000 = 8 см.'),
      H('Wichtig: Rechne zuerst alles in cm um. Erst am Ende wandelst du in m oder km um.', 'Важно: сначала переведи всё в сантиметры. Только в конце переводи в м или км.')]},
    () => { const s = pick([10000,20000,25000,50000]), c = ri(2,9), cm = c*s, m = cm/100;
      return {t:'num', q:`Auf Timurs Wanderkarte (Maßstab 1 : ${fmt(s)}) ist der Weg vom Parkplatz zur Hütte ${c} cm lang. Wie viele Meter muss er laufen?`,
        tr:{ru:`На туристической карте Тимура (масштаб 1 : ${fmt(s)}) путь от парковки до домика длиной ${c} см. Сколько метров ему нужно пройти?`}, a:m, unit:'m',
        hint:H(`Karte → Wirklichkeit heißt mal nehmen: ${c} · ${fmt(s)} cm. Dann in Meter umrechnen.`, `Карта → реальность – значит умножаем: ${c} · ${fmt(s)} см. Потом переводим в метры.`),
        why:H(`${c} · ${fmt(s)} cm = ${fmt(cm)} cm. ${fmt(cm)} cm : 100 = ${fmt(m)} m.`, `${c} · ${fmt(s)} см = ${fmt(cm)} см. ${fmt(cm)} см : 100 = ${fmt(m)} м.`)}; },
    () => { const s = pick([10,20,25,50]), L = pick([3,4,5]), mod = L*100/s;
      return {t:'num', q:`Ein Spielzeugauto ist im Maßstab 1 : ${s} gebaut. Das echte Auto ist ${L} m lang. Wie viele Zentimeter ist das Spielzeugauto lang?`,
        tr:{ru:`Игрушечная машинка сделана в масштабе 1 : ${s}. Настоящая машина длиной ${L} м. Сколько сантиметров длина игрушки?`}, a:mod, unit:'cm',
        hint:H(`Wirklichkeit → Modell heißt geteilt rechnen. Wandle ${L} m zuerst in cm um.`, `Реальность → модель – значит делим. Сначала переведи ${L} м в сантиметры.`),
        why:H(`${L} m = ${L*100} cm. ${L*100} cm : ${s} = ${mod} cm.`, `${L} м = ${L*100} см. ${L*100} см : ${s} = ${mod} см.`)}; },
    {t:'reveal', title:H('Den Maßstab selbst finden – und Vergrößerungen', 'Как найти масштаб – и увеличения'), lines:[
      H('Auf einem Plan sind 4 cm in Wirklichkeit 2 km. Erst gleiche Einheiten: 2 km = 200.000 cm.', 'На плане 4 см – это 2 км в реальности. Сначала одинаковые единицы: 2 км = 200.000 см.'),
      H('Wie viel ist 1 cm? 200.000 : 4 = 50.000. Der Maßstab ist 1 : 50.000.', 'Сколько приходится на 1 см? 200.000 : 4 = 50.000. Масштаб 1 : 50.000.'),
      H('Steht die große Zahl VORNE, ist das Bild größer als in echt: 20 : 1 heißt 20-mal vergrößert. Das braucht man für winzige Dinge wie Ameisen.', 'Если большое число стоит ВПЕРЕДИ, рисунок больше настоящего: 20 : 1 значит увеличено в 20 раз. Так рисуют крошечные вещи, например муравьёв.'),
      H('1 : 1 heißt: genauso groß wie in Wirklichkeit.', '1 : 1 значит: точно такого же размера, как в реальности.')]},
    {t:'sort', q:'Wird hier verkleinert, vergrößert oder bleibt alles gleich groß?', tr:{ru:'Здесь уменьшают, увеличивают или всё остаётся того же размера? (Verkleinerung = уменьшение, Vergrößerung = увеличение, Originalgröße = настоящий размер)'},
      cats:['Verkleinerung','Vergrößerung','Originalgröße'],
      items:[['1 : 50',0],['1 : 2.000',0],['1 : 100.000',0],['10 : 1',1],['3 : 1',1],['50 : 1',1],['1 : 1',2]],
      hint:H('Schau, wo die 1 steht: vorne → Verkleinerung, hinten → Vergrößerung.', 'Посмотри, где стоит 1: впереди → уменьшение, сзади → увеличение.')},
    () => { const s = pick([1000,2000,5000,10000]), c = pick([2,3,4,5]), m = c*s/100;
      return {t:'mc', q:`Auf dem Stadtplan ist die Strecke vom Schultor zum Sportplatz ${c} cm lang. In Wirklichkeit sind es ${fmt(m)} m. Welchen Maßstab hat der Stadtplan?`,
        tr:{ru:`На плане города путь от ворот школы до спортплощадки длиной ${c} см. В реальности это ${fmt(m)} м. Какой масштаб у плана?`},
        opts:[`1 : ${fmt(s)}`, `1 : ${fmt(s/10)}`, `1 : ${fmt(s*10)}`, `1 : ${fmt(m)}`], a:0,
        hint:H('Rechne die echte Länge zuerst in cm um. Teile dann durch die cm auf dem Plan.', 'Сначала переведи настоящую длину в сантиметры. Потом раздели на сантиметры на плане.'),
        why:H(`${fmt(m)} m = ${fmt(m*100)} cm. ${fmt(m*100)} : ${c} = ${fmt(s)}. Also 1 : ${fmt(s)}.`, `${fmt(m)} м = ${fmt(m*100)} см. ${fmt(m*100)} : ${c} = ${fmt(s)}. Значит, 1 : ${fmt(s)}.`)}; },
    () => { const c = pick([4,6,8,10,12,14]), one = c*250;
      return {t:'num', q:`Auf der Fahrradkarte (Maßstab 1 : 25.000) ist der Weg zum Badesee ${c} cm lang. Timur fährt hin und wieder zurück. Wie viele Kilometer fährt er insgesamt?`,
        tr:{ru:`На велосипедной карте (масштаб 1 : 25.000) дорога до озера длиной ${c} см. Тимур едет туда и обратно. Сколько километров он проедет всего?`}, a:c/2, unit:'km',
        hint:H('1 cm sind hier 25.000 cm = 250 m. Rechne erst den Hinweg aus und denk an den Rückweg!', '1 см здесь – это 25.000 см = 250 м. Сначала посчитай путь туда и не забудь про обратный путь!'),
        why:H(`Hinweg: ${c} · 250 m = ${fmt(one)} m. Hin und zurück: 2 · ${fmt(one)} m = ${fmt(2*one)} m = ${c/2} km.`, `Туда: ${c} · 250 м = ${fmt(one)} м. Туда и обратно: 2 · ${fmt(one)} м = ${fmt(2*one)} м = ${c/2} км.`)}; },
  ],
});

/* ---------- helpers: cube nets (checked by a folding simulation) and a cuboid in oblique view ---------- */
const svgNet = cells => { const c = 26, w = Math.max(...cells.map(p=>p[0]))+1, h = Math.max(...cells.map(p=>p[1]))+1;
  return SV(w*c+4, h*c+4, `<g transform="translate(2 2)" fill="${FI}" stroke="${BL}" stroke-width="2">${cells.map(([x,y])=>`<rect x="${x*c}" y="${y*c}" width="${c}" height="${c}"/>`).join('')}</g>`, Math.min(220, Math.round((w*c+4)*1.4))); };
const NET_RING = H('Sechs Quadrate in einer Reihe: Vier bilden den Ring, die anderen zwei liegen doppelt. Deckel und Boden fehlen.', 'Шесть квадратов в ряд: четыре образуют кольцо, а два других ложатся повторно. Крышки и дна нет.');
const NET_FIVE = H('Fünf Quadrate in einer Reihe sind zu viele: Das fünfte landet wieder auf dem ersten.', 'Пять квадратов в ряд – слишком много: пятый ложится снова на первый.');
const NET_BLOCK = H('Hier stoßen vier Quadrate an einem Punkt zusammen (2 × 2-Block). An einer Würfelecke treffen sich aber nur drei Flächen – zwei Quadrate würden übereinanderliegen.', 'Здесь четыре квадрата сходятся в одной точке (блок 2 × 2). Но в вершине куба сходятся только три грани – два квадрата легли бы друг на друга.');
const NET_DOUBLE = H('Beim Falten landen zwei Quadrate auf derselben Würfelseite, und eine andere Seite bleibt offen.', 'При складывании два квадрата попадают на одну и ту же грань куба, а другая грань остаётся открытой.');
const NETS = [
  [[[1,0],[0,1],[1,1],[2,1],[3,1],[1,2]], true], [[[0,0],[0,1],[1,1],[2,1],[3,1],[3,2]], true], [[[2,0],[0,1],[1,1],[2,1],[3,1],[0,2]], true],
  [[[0,0],[1,0],[1,1],[2,1],[2,2],[3,2]], true], [[[0,0],[1,0],[2,0],[2,1],[3,1],[4,1]], true], [[[0,0],[0,1],[1,1],[2,1],[2,2],[3,2]], true],
  [[[0,0],[1,0],[2,0],[3,0],[4,0],[5,0]], false, NET_RING], [[[0,1],[1,1],[2,1],[3,1],[4,1],[2,0]], false, NET_FIVE],
  [[[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]], false, NET_BLOCK], [[[0,0],[1,0],[0,1],[1,1],[2,1],[3,1]], false, NET_BLOCK],
  [[[1,0],[2,0],[0,1],[1,1],[2,1],[3,1]], false, NET_BLOCK], [[[0,0],[0,1],[0,2],[1,2],[2,2],[3,2]], false, NET_DOUBLE]];
const SCHRAEG = SV(124, 80, `<g fill="none" stroke="${DK}" stroke-width="2"><path d="M10 30H90V70H10Z M10 30L30 10H110L90 30 M110 10V50L90 70"/><path d="M30 10V50H110 M30 50L10 70" stroke="${RD}" stroke-dasharray="5 4"/></g>`, 200);

Object.assign(COACH, {
  /* ---------- Geometrische Körper ---------- */
  mxKoerper: [
    {t:'say', ico:'🧊', de:`Körper sind Dinge, die man anfassen kann: Würfel, Quader, Kugel und viele mehr. Nach diesem Training erkennst du Körper, zählst ihre Ecken, Kanten und Flächen, prüfst Würfelnetze und weißt, wie man ein Schrägbild zeichnet.`,
      ru:`Тела (Körper) – это то, что можно потрогать: куб, параллелепипед, шар и многое другое. После этой тренировки ты будешь узнавать тела, считать их вершины, рёбра и грани, проверять развёртки куба и знать, как рисовать наклонный рисунок (Schrägbild).`,
      ex:H('Ecke = Punkt · Kante = Linie · Fläche = Seite\nEin Schuhkarton ist ein Quader.', 'Ecke = вершина (точка) · Kante = ребро (линия) · Fläche = грань (сторона)\nОбувная коробка – это прямоугольный параллелепипед (Quader).')},
    {t:'reveal', title:H('Ecken, Kanten, Flächen', 'Вершины, рёбра, грани'), lines:[
      H('An einer Kante stoßen zwei Flächen zusammen. An einer Ecke stoßen mehrere Kanten zusammen.', 'На ребре (Kante) сходятся две грани. В вершине (Ecke) сходятся несколько рёбер.'),
      H('Quader: 6 Rechtecke als Flächen, gegenüberliegende sind gleich groß. 8 Ecken, 12 Kanten.', 'Параллелепипед (Quader): 6 граней-прямоугольников, противоположные грани равны. 8 вершин, 12 рёбер.'),
      H('Der Würfel ist ein besonderer Quader: Alle 6 Flächen sind gleich große Quadrate.', 'Куб (Würfel) – особый параллелепипед: все 6 граней – одинаковые квадраты.'),
      H('Quadratische Pyramide: 5 Ecken (4 unten und die Spitze), 8 Kanten, 5 Flächen.', 'Четырёхугольная пирамида (Pyramide): 5 вершин (4 внизу и верхушка), 8 рёбер, 5 граней.'),
      H('Dreiecksprisma (wie ein Zelt): 6 Ecken, 9 Kanten, 5 Flächen.', 'Треугольная призма (Dreiecksprisma, как палатка): 6 вершин, 9 рёбер, 5 граней.'),
      H('Runde Körper: Zylinder (2 Kreise und eine gebogene Fläche), Kegel (1 Kreis und eine Spitze), Kugel (keine Ecken, keine Kanten).', 'Круглые тела: цилиндр (Zylinder: 2 круга и изогнутая поверхность), конус (Kegel: 1 круг и верхушка), шар (Kugel: ни вершин, ни рёбер).')]},
    {t:'match', q:'Welcher Körper steckt in dem Gegenstand?', tr:{ru:'Какое тело спрятано в этом предмете? (Dose = консервная банка, Eistüte = рожок для мороженого, Spielwürfel = игральный кубик, Schuhkarton = обувная коробка)'},
      pairs:[['Dose','Zylinder'],['Eistüte','Kegel'],['Fußball','Kugel'],['Spielwürfel','Würfel'],['Schuhkarton','Quader']],
      hint:H('Stell dir den Gegenstand vor: Ist er rund? Hat er eine Spitze? Sind alle Seiten gleich?', 'Представь предмет: он круглый? У него есть верхушка? Все стороны одинаковые?')},
    () => { const B = pick([['einen Würfel','куба',8,12],['einen Quader','параллелепипеда',8,12],['eine quadratische Pyramide','четырёхугольной пирамиды',5,8],['ein Dreiecksprisma','треугольной призмы',6,9]]), st = Math.random() < 0.5;
      return {t:'num', q:`Timur baut aus Holzstäbchen und Knetkugeln ein Kantenmodell: Jede Kante ist ein Stäbchen, jede Ecke eine Knetkugel. Wie viele ${st ? 'Stäbchen' : 'Knetkugeln'} braucht er für ${B[0]}?`,
        tr:{ru:`Тимур строит каркасную модель из палочек и пластилиновых шариков: каждое ребро – палочка, каждая вершина – шарик. Сколько ${st ? 'палочек' : 'шариков'} ему нужно для ${B[1]}?`}, a: st ? B[3] : B[2],
        hint:H(st ? 'Stäbchen = Kanten. Zähle unten, oben und an den Seiten.' : 'Knetkugeln = Ecken. Zähle unten und oben.', st ? 'Палочки = рёбра. Посчитай внизу, вверху и по бокам.' : 'Шарики = вершины. Посчитай внизу и вверху.'),
        why:H(`${B[0].replace(/^\S+ /,'')}: ${B[2]} Ecken und ${B[3]} Kanten. Er braucht ${st ? B[3]+' Stäbchen' : B[2]+' Knetkugeln'}.`, `У ${B[1]}: ${B[2]} вершин и ${B[3]} рёбер. Ему нужно ${st ? B[3]+' палочек' : B[2]+' шариков'}.`)}; },
    {t:'mc', q:'Welcher Körper hat genauso viele Ecken wie Flächen?', tr:{ru:'У какого тела столько же вершин, сколько граней?'},
      opts:['quadratische Pyramide','Würfel','Dreiecksprisma','Quader'], a:0,
      hint:H('Zähle bei jedem Körper Ecken und Flächen und vergleiche.', 'Посчитай у каждого тела вершины и грани и сравни.'),
      why:H('Pyramide: 5 Ecken und 5 Flächen. Würfel und Quader: 8 Ecken, aber 6 Flächen. Dreiecksprisma: 6 Ecken, aber 5 Flächen.', 'Пирамида: 5 вершин и 5 граней. Куб и параллелепипед: 8 вершин, но 6 граней. Треугольная призма: 6 вершин, но 5 граней.')},
    {t:'reveal', title:H('Würfelnetze', 'Развёртки куба'), lines:[
      H('Schneidet man einen Würfel an einigen Kanten auf und klappt ihn flach, entsteht ein Netz.', 'Если разрезать куб по некоторым рёбрам и разложить плоско, получится развёртка (Netz).'),
      H('Ein Würfelnetz hat immer 6 gleich große Quadrate. Es gibt genau 11 verschiedene Würfelnetze.', 'В развёртке куба всегда 6 одинаковых квадратов. Существует ровно 11 разных развёрток куба.'),
      H('Oft liegen 4 Quadrate in einer Reihe – sie werden der Ring rundherum. Je eins oben und unten wird Deckel und Boden.', 'Часто 4 квадрата лежат в ряд – они станут кольцом вокруг. По одному сверху и снизу – крышка и дно.'),
      H('Nie mehr als 4 in einer Reihe! Und nie 4 Quadrate, die an einem Punkt zusammenstoßen (2 × 2-Block).', 'Никогда не больше 4 в ряд! И никогда 4 квадрата, сходящихся в одной точке (блок 2 × 2).'),
      H('Test im Kopf: Ein Quadrat ist der Boden. Klappe die anderen hoch. Nichts darf doppelt liegen.', 'Проверка в уме: один квадрат – дно. Подними остальные. Ничего не должно лечь дважды.')]},
    () => { const N = pick(NETS);
      return {t:'tf', svg:svgNet(N[0]), q:'Timur schneidet diese Form aus und faltet sie an den Linien. Entsteht ein geschlossener Würfel?', tr:{ru:'Тимур вырезает эту фигуру и складывает её по линиям. Получится закрытый куб?'}, a:N[1],
        hint:H('Wähle ein Quadrat als Boden und klappe die Nachbarn in Gedanken hoch. Liegen irgendwo zwei Quadrate übereinander?', 'Выбери один квадрат дном и мысленно подними соседние. Не ложатся ли где-то два квадрата друг на друга?'),
        why: N[1] ? H('Ja! Beim Falten bekommt jede der 6 Würfelseiten genau ein Quadrat – nichts liegt doppelt.', 'Да! При складывании каждая из 6 граней куба получает ровно один квадрат – ничего не ложится дважды.') : N[2]}; },
    {t:'reveal', title:H('Das Schrägbild', 'Наклонный рисунок (Schrägbild)'), lines:[
      H('Ein Schrägbild zeigt einen Körper räumlich auf Kästchenpapier.', 'Наклонный рисунок (Schrägbild) показывает тело объёмным на бумаге в клетку.'),
      H('Die Vorderfläche zeichnest du in echter Größe – beim Quader ist das ein Rechteck.', 'Переднюю грань рисуешь в настоящую величину – у параллелепипеда это прямоугольник.'),
      H('Die Kanten nach hinten zeichnest du schräg, diagonal durch die Kästchen, und nur HALB so lang.', 'Рёбра, уходящие назад, рисуешь наискосок, по диагонали клеточек, и только В ПОЛОВИНУ длины.'),
      H('Kanten, die man von vorne nicht sehen kann, zeichnest du gestrichelt.', 'Рёбра, которые спереди не видны, рисуешь пунктиром.')]},
    {t:'gap', svg:SCHRAEG, s:'Die Vorderfläche zeichnet man in {echter} Größe. Die Kanten nach hinten werden nur {halb} so lang gezeichnet. Die verdeckten Kanten zeichnet man {gestrichelt}.', extra:['doppelt','dicker'],
      q:'Fülle die Regeln für das Schrägbild aus. Die roten Linien im Bild sind die verdeckten Kanten.', tr:{ru:'Заполни правила для наклонного рисунка. Красные линии на рисунке – невидимые рёбра. (echter Größe = в настоящую величину, halb = вполовину, gestrichelt = пунктиром, doppelt = вдвое, dicker = толще)'},
      hint:H('Vorne bleibt alles, wie es ist. Nach hinten wird verkürzt. Unsichtbares wird nur angedeutet.', 'Спереди всё остаётся как есть. Назад – укорачиваем. Невидимое только намечаем.'),
      why:H('Vorderfläche in echter Größe, Kanten nach hinten schräg und halb so lang, verdeckte Kanten gestrichelt – so wirkt das Bild räumlich.', 'Передняя грань в настоящую величину, рёбра назад наискосок и вполовину короче, невидимые рёбра пунктиром – так рисунок выглядит объёмным.')},
    () => { const a = ri(20,40), b = ri(10,30), h = ri(5,15), L = 4*(a+b+h);
      return {t:'num', q:`Ein Geschenkkarton ist ${a} cm lang, ${b} cm breit und ${h} cm hoch. Timur klebt auf JEDE Kante ein Goldband. Wie viele Zentimeter Goldband braucht er?`,
        tr:{ru:`Подарочная коробка длиной ${a} см, шириной ${b} см и высотой ${h} см. Тимур наклеивает золотую ленту на КАЖДОЕ ребро. Сколько сантиметров ленты ему нужно?`}, a:L, unit:'cm',
        hint:H('Ein Quader hat 12 Kanten: je 4 gleich lange für Länge, Breite und Höhe.', 'У параллелепипеда 12 рёбер: по 4 одинаковых для длины, ширины и высоты.'),
        why:H(`4 · ${a} + 4 · ${b} + 4 · ${h} = ${4*a} + ${4*b} + ${4*h} = ${L} cm. Kürzer: 4 · (${a} + ${b} + ${h}) = 4 · ${a+b+h} = ${L} cm.`, `4 · ${a} + 4 · ${b} + 4 · ${h} = ${4*a} + ${4*b} + ${4*h} = ${L} см. Короче: 4 · (${a} + ${b} + ${h}) = 4 · ${a+b+h} = ${L} см.`)}; },
  ],

  /* ---------- Volumen ---------- */
  mxVolumen: [
    {t:'say', ico:'📦', de:`Das Volumen sagt, wie viel Platz ein Körper einnimmt – oder wie viel in ihn hineinpasst. Nach diesem Training berechnest du das Volumen von Quadern und Würfeln, rechnest Volumeneinheiten um und weißt, wie Liter und cm³ zusammenhängen.`,
      ru:`Объём (Volumen) показывает, сколько места занимает тело – или сколько в него помещается. После этой тренировки ты сможешь вычислять объём параллелепипедов и кубов, переводить единицы объёма и поймёшь, как связаны литры и см³.`,
      ex:H('Ein Würfelchen mit 1 cm Kantenlänge hat das Volumen 1 cm³ (sprich: „Kubikzentimeter“).', 'Кубик с ребром 1 см имеет объём 1 см³ (по-немецки: «Kubikzentimeter» – кубический сантиметр).')},
    {t:'reveal', title:H('Schicht für Schicht: Volumen eines Quaders', 'Слой за слоем: объём параллелепипеда'), lines:[
      H('Eine Schachtel ist 5 cm lang, 3 cm breit und 4 cm hoch. Wir füllen sie mit 1-cm-Würfelchen.', 'Коробка длиной 5 см, шириной 3 см и высотой 4 см. Заполняем её кубиками по 1 см.'),
      H('Die unterste Schicht: 5 · 3 = 15 Würfelchen.', 'Нижний слой: 5 · 3 = 15 кубиков.'),
      H('4 cm hoch heißt 4 Schichten: 15 · 4 = 60 Würfelchen. Das Volumen ist 60 cm³.', 'Высота 4 см – это 4 слоя: 15 · 4 = 60 кубиков. Объём равен 60 см³.'),
      H('Formel für den Quader: V = Länge · Breite · Höhe = a · b · c.', 'Формула для параллелепипеда: V = длина · ширина · высота = a · b · c.'),
      H('Beim Würfel sind alle Kanten gleich: V = a · a · a. Alle Längen müssen in derselben Einheit sein!', 'У куба все рёбра равны: V = a · a · a. Все длины должны быть в одной единице!')]},
    () => { const a = ri(3,9), b = ri(2,6), c = ri(2,5);
      return {t:'num', q:`Wie viele 1-cm-Würfelchen passen genau in eine Schachtel, die ${a} cm lang, ${b} cm breit und ${c} cm hoch ist?`,
        tr:{ru:`Сколько кубиков по 1 см ровно поместится в коробку длиной ${a} см, шириной ${b} см и высотой ${c} см?`}, a:a*b*c,
        hint:H('Rechne erst die unterste Schicht aus. Dann: Wie viele Schichten passen übereinander?', 'Сначала посчитай нижний слой. Потом: сколько слоёв поместится друг над другом?'),
        why:H(`Unterste Schicht: ${a} · ${b} = ${a*b}. ${c} Schichten: ${a*b} · ${c} = ${a*b*c} Würfelchen. Das Volumen ist ${a*b*c} cm³.`, `Нижний слой: ${a} · ${b} = ${a*b}. ${c} слоёв: ${a*b} · ${c} = ${a*b*c} кубиков. Объём равен ${a*b*c} см³.`)}; },
    {t:'sort', q:'Misst diese Einheit eine Länge, eine Fläche oder ein Volumen?', tr:{ru:'Эта единица измеряет длину, площадь или объём? (Länge = длина, Fläche = площадь, Volumen = объём)'},
      cats:['Länge','Fläche','Volumen'], items:[['km',0],['mm',0],['cm²',1],['m²',1],['ha',1],['cm³',2],['m³',2],['ml',2],['l',2]],
      hint:H('Kleine 2 oben: Fläche. Kleine 3 oben: Volumen. Liter und Milliliter messen, wie viel hineinpasst.', 'Маленькая 2 сверху: площадь. Маленькая 3 сверху: объём. Литры и миллилитры измеряют, сколько помещается.')},
    {t:'reveal', title:H('Volumeneinheiten umrechnen', 'Перевод единиц объёма'), lines:[
      H('Die Einheiten: mm³ → cm³ → dm³ → m³. Bei jedem Schritt ist die Umrechnungszahl 1.000.', 'Единицы: mm³ → cm³ → dm³ → m³. На каждом шаге переводное число 1.000.'),
      H('Warum 1.000? In einen 1-dm-Würfel passen 10 · 10 · 10 = 1.000 Würfel von 1 cm.', 'Почему 1.000? В куб с ребром 1 дм помещается 10 · 10 · 10 = 1.000 кубиков по 1 см.'),
      H('Für Flüssigkeiten: 1 l = 1 dm³ und 1 ml = 1 cm³.', 'Для жидкостей: 1 l = 1 dm³ и 1 ml = 1 cm³.'),
      H('Also passt in einen 1-m³-Würfel 1.000 l Wasser – das sind etwa 7 volle Badewannen.', 'Значит, в куб объёмом 1 м³ помещается 1.000 л воды – это примерно 7 полных ванн.')]},
    {t:'match', q:'Was ist gleich groß?', tr:{ru:'Что равно по величине?'},
      pairs:[['1 m³','1.000 dm³'],['1 dm³','1.000 cm³'],['1 cm³','1.000 mm³'],['5 l','5.000 ml']],
      hint:H('Zwischen zwei benachbarten Volumeneinheiten steht immer 1.000.', 'Между двумя соседними единицами объёма всегда 1.000.')},
    () => { const k = ri(2,9), m = pick([0,1,2]);
      const v = m===0 ? [`Ein Planschbecken fasst ${k} m³ Wasser. Wie viele Liter sind das?`, `Детский бассейн вмещает ${k} м³ воды. Сколько это литров?`, 'l', [k*1000, k*100, k*10, k*10000], `1 m³ = 1.000 dm³ = 1.000 l. ${k} · 1.000 = ${fmt(k*1000)} l.`, `1 м³ = 1.000 дм³ = 1.000 л. ${k} · 1.000 = ${fmt(k*1000)} л.`]
              : m===1 ? [`Ein Kanister fasst ${k} l. Wie viele Milliliter sind das?`, `Канистра вмещает ${k} л. Сколько это миллилитров?`, 'ml', [k*1000, k*100, k*10, k*10000], `1 l = 1.000 ml. ${k} · 1.000 = ${fmt(k*1000)} ml.`, `1 л = 1.000 мл. ${k} · 1.000 = ${fmt(k*1000)} мл.`]
              :         [`Ein Karton hat ein Volumen von ${fmt(k*1000)} cm³. Wie viele Liter passen hinein?`, `Объём коробки ${fmt(k*1000)} см³. Сколько литров в неё поместится?`, 'l', [k, k*10, k*100, k*1000], `1.000 cm³ = 1 dm³ = 1 l. ${fmt(k*1000)} : 1.000 = ${k} l.`, `1.000 см³ = 1 дм³ = 1 л. ${fmt(k*1000)} : 1.000 = ${k} л.`];
      return {t:'mc', q:v[0], tr:{ru:v[1]}, opts:v[3].map(n=>`${fmt(n)} ${v[2]}`), a:0,
        hint:H('Die Umrechnungszahl ist 1.000. Wird die Einheit kleiner, wird die Zahl größer.', 'Переводное число – 1.000. Когда единица становится меньше, число становится больше.'),
        why:H(v[4], v[5])}; },
    {t:'reveal', title:H('Eine fehlende Kante finden', 'Как найти неизвестное ребро'), lines:[
      H('Ein Quader hat das Volumen 90 cm³. Er ist 5 cm lang und 3 cm breit. Wie hoch ist er?', 'Объём параллелепипеда 90 см³. Его длина 5 см, ширина 3 см. Какая у него высота?'),
      H('Die unterste Schicht hat 5 · 3 = 15 Würfelchen.', 'В нижнем слое 5 · 3 = 15 кубиков.'),
      H('Wie viele Schichten ergeben 90? 90 : 15 = 6. Der Quader ist 6 cm hoch.', 'Сколько слоёв дают 90? 90 : 15 = 6. Высота параллелепипеда 6 см.'),
      H('Probe: 5 · 3 · 6 = 90 cm³. Stimmt!', 'Проверка: 5 · 3 · 6 = 90 см³. Верно!')]},
    () => { const a = pick([5,6,8,10]), h = ri(10,25), V = a*a*h;
      return {t:'num', q:`Ein Saftkarton hat eine quadratische Grundfläche mit ${a} cm Seitenlänge. Er fasst genau ${fmt(V)} ml Saft. Wie hoch ist der Karton?`,
        tr:{ru:`Пакет сока имеет квадратное основание со стороной ${a} см. В него входит ровно ${fmt(V)} мл сока. Какой высоты пакет?`}, a:h, unit:'cm',
        hint:H('1 ml = 1 cm³. Wie viele Würfelchen passen in die unterste Schicht?', '1 ml = 1 cm³. Сколько кубиков помещается в нижний слой?'),
        why:H(`${fmt(V)} ml = ${fmt(V)} cm³. Grundfläche: ${a} · ${a} = ${a*a}. Höhe: ${fmt(V)} : ${a*a} = ${h} cm. Probe: ${a} · ${a} · ${h} = ${fmt(V)}.`, `${fmt(V)} мл = ${fmt(V)} см³. Основание: ${a} · ${a} = ${a*a}. Высота: ${fmt(V)} : ${a*a} = ${h} см. Проверка: ${a} · ${a} · ${h} = ${fmt(V)}.`)}; },
    () => { const [L,B,T] = pick([[80,20,15],[100,20,15],[60,20,25],[80,25,20],[100,15,20],[60,25,20]]), cm = L*B*T, l = cm/1000, s = pick([10,20]), n = Math.ceil(l/s);
      return {t:'num', q:`Timur füllt einen Blumenkasten mit Erde. Der Kasten ist innen ${L} cm lang, ${B} cm breit und ${T} cm tief. Ein Sack enthält ${s} l Erde. Wie viele Säcke muss er mindestens kaufen?`,
        tr:{ru:`Тимур наполняет цветочный ящик землёй. Внутри ящик длиной ${L} см, шириной ${B} см и глубиной ${T} см. В одном мешке ${s} л земли. Сколько мешков ему нужно купить как минимум?`}, a:n, unit:'Säcke',
        hint:H('Berechne das Volumen in cm³ und wandle es in Liter um (1.000 cm³ = 1 l). Reicht ein angebrochener Sack?', 'Вычисли объём в см³ и переведи его в литры (1.000 см³ = 1 л). Хватит ли неполного мешка?'),
        why:H(`${L} · ${B} · ${T} = ${fmt(cm)} cm³ = ${l} l. ${l} : ${s} ${l%s ? `= ${Math.floor(l/s)} Rest ${l%s} – für den Rest braucht er noch einen Sack, also ${n} Säcke.` : `= ${n} – genau ${n} Säcke.`}`,
                `${L} · ${B} · ${T} = ${fmt(cm)} см³ = ${l} л. ${l} : ${s} ${l%s ? `= ${Math.floor(l/s)}, остаток ${l%s} – на остаток нужен ещё один мешок, значит, ${n} мешка(-ов).` : `= ${n} – ровно ${n} мешка(-ов).`}`)}; },
  ],
});

Object.assign(COACH, {
  /* ---------- Sachaufgaben ---------- */
  mxSachaufgaben: [
    {t:'say', ico:'🕵️', de:`In einer Sachaufgabe steckt die Mathe in einer Geschichte. Nach diesem Training löst du Sachaufgaben wie ein Detektiv: Frage finden, wichtige Zahlen sammeln, die richtige Rechnung wählen und einen Antwortsatz schreiben.`,
      ru:`В текстовой задаче (Sachaufgabe) математика спрятана в истории. После этой тренировки ты будешь решать такие задачи как детектив: находить вопрос, собирать нужные числа, выбирать правильное действие и писать ответ полным предложением.`,
      ex:H('Kurz gemerkt: F – R – A\nFrage → Rechnung → Antwort', 'Коротко: F – R – A\nFrage (вопрос) → Rechnung (вычисление) → Antwort (ответ)')},
    {t:'reveal', title:H('Der Detektiv-Plan in 6 Schritten', 'План детектива из 6 шагов'), lines:[
      H('1. Lesen: Lies die Aufgabe zweimal in Ruhe. Stell dir die Geschichte wie einen Film vor.', '1. Читай: прочитай задачу спокойно два раза. Представь историю как фильм.'),
      H('2. Frage: Was genau ist gesucht? Unterstreiche die Frage.', '2. Вопрос: что именно нужно найти? Подчеркни вопрос.'),
      H('3. Angaben: Welche Zahlen brauchst du? Manche Zahlen sind nur zur Ablenkung da.', '3. Данные: какие числа тебе нужны? Некоторые числа даны только для того, чтобы запутать.'),
      H('4. Plan: Welche Rechenarten brauchst du – und in welcher Reihenfolge?', '4. План: какие действия нужны – и в каком порядке?'),
      H('5. Rechnen: Erst grob überschlagen, dann genau rechnen.', '5. Вычисление: сначала прикинь примерно, потом посчитай точно.'),
      H('6. Antwort: Schreibe einen ganzen Satz mit Einheit, der zur Frage passt.', '6. Ответ: напиши полное предложение с единицей измерения, которое подходит к вопросу.')]},
    () => { const n = ri(22,30), p = pick([5,6,10,11,12]), t = pick([7,8,9]);
      return {t:'mark', q:'Tippe nur die Zahlen an, die du für die Rechnung brauchst.', tr:{ru:'Нажми только на те числа, которые нужны для вычисления. (Kletterpark = верёвочный парк, Eintritt = входной билет, pro Kind = за каждого ребёнка)'},
        s:`Timurs Klasse hat [*${n}] Kinder. Sie fährt in den Kletterpark. Der Bus fährt um ${t} Uhr los. Der Eintritt kostet [*${p}] € pro Kind. Wie viel Eintritt zahlt die Klasse insgesamt?`,
        hint:H('Lies zuerst die Frage. Es geht um den Eintritt – welche Zahlen haben damit zu tun?', 'Сначала прочитай вопрос. Речь о входных билетах – какие числа с этим связаны?'),
        why:H(`Gebraucht werden ${n} Kinder und ${p} € pro Kind: ${n} · ${p} = ${n*p} €. Die Uhrzeit ${t} Uhr ist für diese Frage unwichtig.`, `Нужны ${n} детей и ${p} € за ребёнка: ${n} · ${p} = ${n*p} €. Время ${t} часов для этого вопроса не важно.`)}; },
    {t:'reveal', title:H('Signalwörter zeigen die Rechenart', 'Слова-подсказки показывают действие'), lines:[
      H('„zusammen“, „insgesamt“ → meistens plus.', '«zusammen» (вместе), «insgesamt» (всего) → чаще всего сложение.'),
      H('„Unterschied“, „wie viel mehr“, „übrig“, „zurück“ → minus.', '«Unterschied» (разница), «wie viel mehr» (на сколько больше), «übrig» (осталось), «zurück» (сдача) → вычитание.'),
      H('„je“, „pro“, „jeder“ → oft mal: 4 Hefte je 3 € kosten 4 · 3 = 12 €.', '«je», «pro», «jeder» (каждый, за штуку) → часто умножение: 4 тетради по 3 € стоят 4 · 3 = 12 €.'),
      H('„verteilen“, „aufteilen“, „wie oft passt“ → geteilt.', '«verteilen», «aufteilen» (раздать, разделить), «wie oft passt» (сколько раз помещается) → деление.'),
      H('Aber Vorsicht: Signalwörter sind nur Hinweise. Denk immer mit, was in der Geschichte passiert!', 'Но осторожно: слова-подсказки – только намёки. Всегда думай, что происходит в истории!')]},
    {t:'sort', q:'Welche Rechenart brauchst du?', tr:{ru:'Какое действие тебе нужно? (plus = сложение, minus = вычитание, mal = умножение, geteilt = деление)'},
      cats:['plus (+)','minus (−)','mal (·)','geteilt (:)'],
      items:[['Was kosten alle Sachen zusammen?',0],['Drei Gruppen: 7, 8 und 9 Kinder. Wie viele insgesamt?',0],
        ['Wie viel Rückgeld bekommt Ole?',1],['Um wie viel ist Ben größer als Lea?',1],
        ['6 Hefte zu je 2 €: Was kostet das?',2],['Er spart 3 Wochen lang je 5 €. Wie viel hat er?',2],
        ['24 Kekse werden an 4 Kinder verteilt.',3],['Wie oft passen 5 € in 40 €?',3]],
      hint:H('Achte auf die Signalwörter und stell dir die Situation vor.', 'Обрати внимание на слова-подсказки и представь ситуацию.')},
    () => { let a, k, u; do { a = ri(4,8); k = ri(3,6); u = ri(2,9); } while(a===k || a===u || k===u);
      return {t:'mc', q:`Eine Packung enthält ${a} Saftflaschen. Frau Yilmaz kauft ${k} Packungen für das Sportfest. Die Kinder trinken ${u} Flaschen. Mit welcher Rechnung findest du heraus, wie viele Flaschen übrig sind?`,
        tr:{ru:`В одной упаковке ${a} бутылок сока. Госпожа Йылмаз покупает ${k} упаковок для спортивного праздника. Дети выпивают ${u} бутылок. Каким вычислением узнать, сколько бутылок осталось?`},
        opts:[`${a} · ${k} − ${u}`, `${a} + ${k} − ${u}`, `${a} · ${k} + ${u}`, `${a} · ${u} − ${k}`], a:0,
        hint:H('Zwei Schritte: Wie viele Flaschen sind es am Anfang? Was passiert dann mit ihnen?', 'Два шага: сколько бутылок было сначала? Что с ними происходит потом?'),
        why:H(`Erst alle Flaschen: ${k} Packungen je ${a} → ${a} · ${k} = ${a*k}. Dann die getrunkenen abziehen: ${a*k} − ${u} = ${a*k-u} Flaschen sind übrig.`, `Сначала все бутылки: ${k} упаковок по ${a} → ${a} · ${k} = ${a*k}. Потом вычитаем выпитые: ${a*k} − ${u} = ${a*k-u} бутылок осталось.`)}; },
    {t:'reveal', title:H('Achtung, Rest! Auf- oder abrunden?', 'Внимание, остаток! Округлять вверх или вниз?'), lines:[
      H('Geht eine Geteiltaufgabe nicht auf, überlege, was der Rest in der Geschichte bedeutet.', 'Если деление не получается без остатка, подумай, что значит остаток в истории.'),
      H('31 Kinder, an jeden Tisch passen 4: 31 : 4 = 7 Rest 3. Die 3 Kinder brauchen auch einen Platz → 8 Tische.', '31 ребёнок, за каждый стол садятся 4: 31 : 4 = 7, остаток 3. Этим 3 детям тоже нужно место → 8 столов.'),
      H('31 Muffins, in jede Schachtel kommen 4: 7 Schachteln werden voll, 3 Muffins bleiben übrig → 7 volle Schachteln.', '31 маффин, в каждую коробку кладут 4: 7 коробок будут полными, 3 маффина останутся → 7 полных коробок.'),
      H('Gleiche Rechnung – andere Antwort! Die Frage entscheidet.', 'Одно и то же вычисление – разные ответы! Решает вопрос.')]},
    () => { if(Math.random() < 0.5){ let n; do { n = ri(21,35); } while(n%4===0); const q = Math.floor(n/4), r = n%4;
        return {t:'num', q:`Zum Klassenfest kommen ${n} Kinder. An jeden Tisch passen 4 Kinder. Wie viele Tische braucht man mindestens, damit alle sitzen können?`,
          tr:{ru:`На классный праздник приходят ${n} детей. За каждый стол помещаются 4 ребёнка. Сколько столов нужно как минимум, чтобы все могли сесть?`}, a:q+1, unit:'Tische',
          hint:H('Rechne mit Rest. Was ist mit den Kindern, die übrig bleiben?', 'Раздели с остатком. А что с детьми, которые остались?'),
          why:H(`${n} : 4 = ${q} Rest ${r}. ${q} Tische sind voll, die ${r} übrigen Kinder brauchen noch einen Tisch: ${q+1} Tische.`, `${n} : 4 = ${q}, остаток ${r}. ${q} столов заняты полностью, оставшимся ${r} детям нужен ещё один стол: ${q+1} столов.`)}; }
      let n; do { n = ri(40,75); } while(n%6===0); const q = Math.floor(n/6), r = n%6;
      return {t:'num', q:`Ein Bauer hat ${n} Eier. Er packt sie in Schachteln mit je 6 Plätzen. Wie viele Schachteln werden ganz voll?`,
        tr:{ru:`У фермера ${n} яиц. Он раскладывает их в коробки по 6 мест. Сколько коробок будут полностью заполнены?`}, a:q, unit:'Schachteln',
        hint:H('Rechne mit Rest. Gefragt sind nur die VOLLEN Schachteln.', 'Раздели с остатком. Спрашивают только о ПОЛНЫХ коробках.'),
        why:H(`${n} : 6 = ${q} Rest ${r}. ${q} Schachteln werden voll, ${r} Eier bleiben übrig – damit wird keine weitere Schachtel voll.`, `${n} : 6 = ${q}, остаток ${r}. ${q} коробок будут полными, ${r} яиц останутся – ещё одну коробку ими не заполнить.`)}; },
    {t:'gap', s:'Frage: Wie lange braucht Lea für ihren Schulweg? Sie geht um 7:35 Uhr los und kommt um 7:52 Uhr an. Rechnung: 52 − 35 = 17. Antwort: Lea braucht {17} {Minuten} für ihren Schulweg.', extra:['87','Uhr'],
      q:'Vervollständige den Antwortsatz.', tr:{ru:'Дополни ответ. (Schulweg = дорога в школу, Minuten = минуты, Uhr = часы/время)'},
      hint:H('Der Antwortsatz braucht das Ergebnis der Rechnung UND die passende Einheit.', 'В ответе нужен результат вычисления И подходящая единица измерения.'),
      why:H('Von 7:35 bis 7:52 Uhr vergehen 17 Minuten. Die Einheit ist „Minuten“ – „Uhr“ steht nur bei einer Uhrzeit, nicht bei einer Dauer.', 'С 7:35 до 7:52 проходит 17 минут. Единица – «Minuten» (минуты). «Uhr» пишут только при указании времени на часах, а не для продолжительности.')},
    () => { const w = pick([1,2]), x = ri(20,45), y = ri(20,45), z = ri(15,30), s = w*(x+y);
      return {t:'num', q:`Für die Klassenkasse backt die 5b Waffeln und verkauft jede für ${w} €. Am Montag werden ${x} Waffeln verkauft, am Dienstag ${y}. Die Zutaten haben ${z} € gekostet. Wie viel Geld bleibt für die Klassenkasse übrig?`,
        tr:{ru:`Для классной кассы 5b печёт вафли и продаёт каждую за ${w} €. В понедельник продали ${x} вафель, во вторник – ${y}. Продукты стоили ${z} €. Сколько денег останется в классной кассе?`}, a:s-z, unit:'€',
        hint:H('Drei Schritte: Wie viele Waffeln insgesamt? Wie viel Geld bringen sie? Was geht für die Zutaten ab?', 'Три шага: сколько всего вафель? Сколько денег они принесли? Сколько уходит на продукты?'),
        why:H(`Waffeln: ${x} + ${y} = ${x+y}. Einnahmen: ${x+y} · ${w} € = ${s} €. Übrig: ${s} € − ${z} € = ${s-z} €. Antwort: Für die Klassenkasse bleiben ${s-z} € übrig.`, `Вафли: ${x} + ${y} = ${x+y}. Выручка: ${x+y} · ${w} € = ${s} €. Остаток: ${s} € − ${z} € = ${s-z} €. Ответ: в классной кассе останется ${s-z} €.`)}; },
  ],
});
/*__NEXT__*/
})();
