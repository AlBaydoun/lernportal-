/* coach: Mathe Klasse 5, Teil A – große Zahlen, Zahlenstrahl, Runden, römische Zahlen, Diagramme,
   schriftliches Rechnen, Rechengesetze, Punkt vor Strich, Potenzen, Terme, Teilbarkeit, Primzahlen, ggT/kgV */
(function(){
const P10 = n => Math.pow(10, n);
const rnd = (n, p) => Math.floor((n + p/2) / p) * p;          // round n to the place p (10, 100, 1000 …)
const pad3 = n => String(n).padStart(3, '0');
const FS = ' ';                                            // figure space: as wide as a digit, is not collapsed

Object.assign(COACH, {
  /* ---------- 1 Große Zahlen ---------- */
  mxGrosseZahlen: [
    {t:'say', ico:'🏛️',
      de:`Nach diesem Training kannst du Zahlen bis zur Milliarde lesen und schreiben. Der Trick: Teile die Zahl von RECHTS in Dreierpäckchen. Jede Stelle ist 10-mal so viel wert wie die Stelle rechts daneben.`,
      ru:`После этой тренировки ты сможешь читать и записывать числа до миллиарда. Секрет: раздели число СПРАВА на группы по три цифры. Каждый разряд в 10 раз больше соседнего справа.`,
      ex:{de:`Stellenwerttafel, von rechts gelesen:\nE = Einer · Z = Zehner · H = Hunderter\nT = Tausender · ZT = Zehntausender · HT = Hunderttausender\nM = Millionen · Md = Milliarden`,
          ru:`Таблица разрядов (Stellenwerttafel), справа налево:\nE = единицы · Z = десятки · H = сотни\nT = тысячи · ZT = десятки тысяч · HT = сотни тысяч\nM = миллионы · Md = миллиарды`}},
    {t:'reveal', title:{de:'So liest du 63058204', ru:'Как прочитать 63058204'}, lines:[
      {de:'Teile von RECHTS in Dreierpäckchen: 63.058.204', ru:'Раздели СПРАВА на группы по три цифры: 63.058.204'},
      {de:'Rechts stehen die Einer (204), in der Mitte die Tausender (058), links die Millionen (63).', ru:'Справа — единицы (204), посередине — тысячи (058), слева — миллионы (63).'},
      {de:'Lies von links jedes Päckchen mit seinem Namen: 63 Millionen 58 Tausend 204.', ru:'Читай слева каждую группу с её названием: 63 Millionen 58 Tausend 204 (63 миллиона 58 тысяч 204).'},
      {de:'Die 0 in 058 hält den Platz frei. Ohne sie würde die Zahl ganz anders heißen.', ru:'Ноль в 058 «держит место». Без него получилось бы совсем другое число.'}]},
    {t:'order', q:'Ordne die Stellen von der kleinsten zur größten.', tr:{ru:'Расположи разряды от самого маленького к самому большому.'},
      items:['Einer','Zehner','Hunderter','Tausender','Zehntausender','Hunderttausender','Millionen'],
      hint:{de:'Fang rechts in der Zahl an: Dort stehen die Einer.', ru:'Начни с правого края числа: там стоят единицы (Einer).'},
      why:{de:'Von rechts nach links wird jede Stelle 10-mal so groß: E, Z, H, T, ZT, HT, M.', ru:'Справа налево каждый разряд в 10 раз больше: E, Z, H, T, ZT, HT, M.'}},
    {t:'match', q:'Was bedeutet die Abkürzung in der Stellenwerttafel?', tr:{ru:'Что означает сокращение в таблице разрядов?'},
      pairs:[['E','Einer'],['H','Hunderter'],['ZT','Zehntausender'],['HT','Hunderttausender'],['Md','Milliarden']]},
    () => { const len = ri(6,8), ds = [ri(1,9)]; for(let i=1;i<len;i++) ds.push(ri(0,9));
      const p = ri(3,len-1), idx = len-1-p, n = Number(ds.join(''));
      const nm = [0,0,0,['Tausenderstelle','тысяч'],['Zehntausenderstelle','десятков тысяч'],['Hunderttausenderstelle','сотен тысяч'],['Millionenstelle','миллионов'],['Zehnmillionenstelle','десятков миллионов']][p];
      return {t:'mark', q:`Die Zahl heißt ${fmt(n)}.\nTippe die Ziffer an, die an der ${nm[0]} steht.`,
        tr:{ru:`Число: ${fmt(n)}. Нажми на цифру, которая стоит в разряде ${nm[1]} (${nm[0]}).`},
        s: ds.map((d,i)=> i===idx ? `[*${d}]` : String(d)).join(' '),
        hint:{de:'Zähle die Stellen von RECHTS: Einer, Zehner, Hunderter, Tausender …', ru:'Считай разряды СПРАВА: единицы, десятки, сотни, тысячи …'},
        why:{de:`Von rechts gezählt: E, Z, H, T, ZT, HT, M, ZM. An der ${nm[0]} steht die ${ds[idx]}.`, ru:`Считаем справа: E, Z, H, T, ZT, HT, M, ZM. В разряде ${nm[1]} стоит ${ds[idx]}.`}}; },
    () => { const m = ri(2,9);
      if(ri(0,1)){ const e = ri(2,9)*10, a = m*1e6 + e;
        return {t:'mc', q:`Wie schreibt man „${m} Millionen ${e}“ als Zahl?`, tr:{ru:`Как записать цифрами «${m} Millionen ${e}» (${m} миллионов и ещё ${e})?`},
          opts:[fmt(a), String(m*100+e), fmt(m*1e6+e*1000), fmt(m*1e6+e*10000)], a:0,
          hint:{de:'Jedes Päckchen braucht drei Ziffern. Welche Päckchen sind hier leer?', ru:'В каждой группе должно быть три цифры. Какие группы здесь пустые?'},
          why:{de:`${m} Millionen | keine Tausender → 000 | ${e} wird dreistellig: 0${e}. Zusammen: ${fmt(a)}.`, ru:`${m} миллионов | тысяч нет → 000 | ${e} записываем тремя цифрами: 0${e}. Вместе: ${fmt(a)}.`}}; }
      const t = ri(2,9), a = m*1e6 + t*1e3;
      return {t:'mc', q:`Wie schreibt man „${m} Millionen ${t} Tausend“ als Zahl?`, tr:{ru:`Как записать цифрами «${m} Millionen ${t} Tausend» (${m} миллионов ${t} тысяч)?`},
        opts:[fmt(a), fmt(m*1e6+t*1e5), fmt(m*1e6+t*1e4), fmt(m*1000+t)], a:0,
        hint:{de:'Jedes Päckchen braucht drei Ziffern. Wie sieht das Tausender-Päckchen aus?', ru:'В каждой группе должно быть три цифры. Как выглядит группа тысяч?'},
        why:{de:`${m} Millionen | ${t} Tausend wird dreistellig: 00${t} | keine Einer → 000. Zusammen: ${fmt(a)}.`, ru:`${m} миллионов | ${t} тысяч записываем тремя цифрами: 00${t} | единиц нет → 000. Вместе: ${fmt(a)}.`}}; },
    {t:'reveal', title:{de:'Was ist eine Ziffer wert? Beispiel 2.860.415', ru:'Сколько «стоит» цифра? Пример 2.860.415'}, lines:[
      {de:'Die 8 steht an der sechsten Stelle von rechts. Das ist die Hunderttausenderstelle.', ru:'Цифра 8 стоит на шестом месте справа. Это разряд сотен тысяч (Hunderttausender).'},
      {de:'Ihr Wert ist also 8 · 100.000 = 800.000.', ru:'Значит, её значение: 8 · 100.000 = 800.000.'},
      {de:'Schneller Trick: Schreibe die Ziffer hin und mache aus allen Ziffern rechts von ihr Nullen: 8 60.415 → 800.000.', ru:'Быстрый способ: запиши цифру, а все цифры справа от неё замени нулями: 8 60.415 → 800.000.'},
      {de:'Die 6 daneben steht bei den Zehntausendern. Sie ist nur 60.000 wert.', ru:'Соседняя 6 стоит в десятках тысяч. Её значение всего 60.000.'}]},
    () => { const len = ri(6,7), ds = shuf([1,2,3,4,5,6,7,8,9]).slice(0,len), i = ri(0,len-3), k = len-1-i, n = Number(ds.join('')), v = ds[i]*P10(k);
      return {t:'num', q:`In der Zahl ${fmt(n)} kommt die Ziffer ${ds[i]} vor. Wie viel ist sie an ihrer Stelle wert?`,
        tr:{ru:`В числе ${fmt(n)} есть цифра ${ds[i]}. Какое значение она имеет на своём месте? Напиши число целиком.`}, a:v,
        hint:{de:'Schreibe die Ziffer hin und ersetze alle Ziffern rechts von ihr durch Nullen.', ru:'Запиши цифру и замени все цифры справа от неё нулями.'},
        why:{de:`Rechts von der ${ds[i]} stehen noch ${k} Ziffern. Also: ${ds[i]} mit ${k} Nullen = ${fmt(v)}.`, ru:`Цифр справа от ${ds[i]}: ${k}. Значит, пишем ${ds[i]} и столько же нулей (${k}) → ${fmt(v)}.`}}; },
    () => { const k = pick([3,5,7,9,11,13,15,17]), a = k*500000, lo = (k-1)/2;
      return {t:'line', q:`Wo liegt ${fmt(a)}? Tippe auf den Zahlenstrahl.`, tr:{ru:`Где находится ${fmt(a)}? Нажми на числовой луч. (Mio = миллион)`},
        min:0, max:10000000, tick:1000000, labels:['0','','2 Mio','','4 Mio','','6 Mio','','8 Mio','','10 Mio'], a, tol:250000,
        hint:{de:'Jeder Strich ist 1 Million weiter. Zwischen welchen zwei Millionen liegt die Zahl?', ru:'Каждое деление — это ещё 1 миллион. Между какими двумя миллионами лежит число?'},
        why:{de:`${fmt(a)} sind ${lo} Millionen und noch eine halbe Million. Die Stelle liegt genau in der Mitte zwischen ${lo} Mio und ${lo+1} Mio.`, ru:`${fmt(a)} — это ${lo} млн и ещё полмиллиона. Место находится ровно посередине между ${lo} и ${lo+1} миллионами.`}}; },
    {t:'gap', s:'Eine Million hat {6} Nullen, eine Milliarde hat {9} Nullen. 1.000 Millionen sind eine {Milliarde}.', extra:['3','12','Billion'],
      q:'Setze die passenden Chips ein.', tr:{ru:'Вставь подходящие слова и числа. (Million = миллион, Milliarde = миллиард)'},
      hint:{de:'Schreibe dir 1.000.000 auf und zähle die Nullen. Die Milliarde hat ein Dreierpäckchen mehr.', ru:'Запиши 1.000.000 и посчитай нули. У миллиарда на одну тройку нулей больше.'},
      why:{de:'1.000.000 hat 6 Nullen, 1.000.000.000 hat 9 Nullen. Tausend Millionen ergeben eine Milliarde.', ru:'В 1.000.000 шесть нулей, в 1.000.000.000 — девять. Тысяча миллионов — это один миллиард (Milliarde).'}},
    () => { const k = ri(2,9), p = ri(4,6), n = k*P10(p) - 1;
      return {t:'mc', q:`Der Nachfolger ist die Zahl, die direkt danach kommt (+ 1).\nWie heißt der Nachfolger von ${fmt(n)}?`,
        tr:{ru:`Последующее число (Nachfolger) — то, что идёт сразу после (+ 1). Какое число следует за ${fmt(n)}?`},
        opts:[fmt(n+1), fmt(n+10), fmt(n-1), fmt((n+1)/10)], a:0,
        hint:{de:'Rechne + 1. Aus lauter Neunen werden Nullen, und die Stelle davor wird um 1 größer.', ru:'Прибавь 1. Все девятки превращаются в нули, а разряд перед ними увеличивается на 1.'},
        why:{de:`${fmt(n)} + 1: Alle Neunen springen auf 0, davor wird es eins mehr → ${fmt(n+1)}.`, ru:`${fmt(n)} + 1: все девятки становятся нулями, а слева прибавляется единица → ${fmt(n+1)}.`}}; },
    {t:'sort', q:'Ist die Zahl kleiner als 1 Million oder nicht? Zähle die Stellen.', tr:{ru:'Число меньше миллиона или нет? Посчитай количество цифр.'},
      cats:['kleiner als 1 Million','1 Million oder mehr'],
      items:[['999.999',0],['1.000.000',1],['87.300',0],['2.050.000',1],['100.000',0],['10.000.000',1],['650.400',0],['1.000.001',1]]},
    () => { const m = ri(2,48), t = ri(3,95), e = ri(2,90), a = m*1e6 + t*1e3 + e;
      return {t:'num', q:`Ein Lied wurde ${m} Millionen ${t} Tausend ${e} Mal angehört. Schreibe diese Zahl mit Ziffern.`,
        tr:{ru:`Песню прослушали ${m} Millionen ${t} Tausend ${e} раз (Millionen = миллионы, Tausend = тысячи). Запиши это число цифрами.`}, a,
        hint:{de:'Drei Päckchen: Millionen | Tausender | Einer. Jedes Päckchen hinter dem ersten braucht genau drei Ziffern – fülle mit Nullen auf.', ru:'Три группы: миллионы | тысячи | единицы. В каждой группе после первой ровно три цифры — дополни нулями.'},
        why:{de:`${m} Millionen | ${t} Tausend → ${pad3(t)} | ${e} → ${pad3(e)}. Zusammen: ${fmt(a)}.`, ru:`${m} миллионов | ${t} тысяч → ${pad3(t)} | ${e} → ${pad3(e)}. Вместе: ${fmt(a)}.`}}; },
  ],

  /* ---------- 2 Zahlenstrahl, Vergleichen, Ordnen ---------- */
  mxZahlenstrahl: [
    {t:'say', ico:'📏',
      de:`Auf dem Zahlenstrahl stehen die Zahlen der Größe nach: Je weiter RECHTS, desto GRÖSSER. Gleich kannst du Zahlen ablesen, vergleichen und ordnen.`,
      ru:`На числовом луче (Zahlenstrahl) числа стоят по величине: чем ПРАВЕЕ, тем БОЛЬШЕ. Сейчас ты научишься считывать числа, сравнивать их и расставлять по порядку.`},
    {t:'reveal', title:{de:'Schrittweite finden: zwischen 4.000 und 5.000', ru:'Находим шаг деления: между 4.000 и 5.000'}, lines:[
      {de:'Suche zwei beschriftete Striche: 4.000 und 5.000. Der Unterschied ist 1.000.', ru:'Найди два подписанных деления: 4.000 и 5.000. Разница — 1.000.'},
      {de:'Zähle die ABSCHNITTE dazwischen (die Lücken, nicht die Striche!). Hier sind es 5.', ru:'Посчитай ОТРЕЗКИ между ними (промежутки, а не чёрточки!). Здесь их 5.'},
      {de:'Schrittweite = Unterschied : Abschnitte = 1.000 : 5 = 200.', ru:'Шаг (Schrittweite) = разница : число отрезков = 1.000 : 5 = 200.'},
      {de:'Zähle vom beschrifteten Strich aus weiter: 4.200, 4.400, 4.600 … Der dritte Strich nach 4.000 ist 4.600.', ru:'Считай дальше от подписанного деления: 4.200, 4.400, 4.600 … Третье деление после 4.000 — это 4.600.'}]},
    () => { const T = pick([100,1000,10000]), parts = pick([5,10]), mi = T/parts, base = T*ri(1,8);
      let j = ri(1,2*parts-1); if(j===parts) j++;
      const a = base + j*mi, near = j<parts ? base : base+T, st = j<parts ? j : j-parts;
      return {t:'line', read:true, q:'Welche Zahl ist markiert? Finde zuerst die Schrittweite heraus.', tr:{ru:'Какое число отмечено? Сначала найди шаг деления (Schrittweite).'},
        min:base, max:base+2*T, tick:T, minor:mi, a, tol:0,
        hint:{de:'Zähle die Abschnitte zwischen zwei beschrifteten Strichen. Unterschied : Abschnitte = Schrittweite.', ru:'Посчитай отрезки между двумя подписанными делениями. Разница : число отрезков = шаг.'},
        why:{de:`Zwischen ${fmt(base)} und ${fmt(base+T)} liegen ${parts} Abschnitte → Schrittweite ${fmt(T)} : ${parts} = ${fmt(mi)}. Der Pfeil steht ${st} ${st===1?'Schritt':'Schritte'} rechts von ${fmt(near)}: ${fmt(a)}.`,
             ru:`Между ${fmt(base)} и ${fmt(base+T)} — ${parts} отрезков → шаг ${fmt(T)} : ${parts} = ${fmt(mi)}. Стрелка стоит на ${st}-м делении правее ${fmt(near)}: ${fmt(a)}.`}}; },
    () => { const base = ri(1,9)*1000, a = base + pick([100,300,500,700,900]);
      return {t:'line', q:`Tippe auf die Stelle, an der ${fmt(a)} liegt.`, tr:{ru:`Нажми на то место, где находится ${fmt(a)}.`},
        min:base, max:base+1000, tick:200, minor:100, a, tol:40,
        hint:{de:'Die Zahlen stehen an jedem zweiten Strich. Wie groß ist also ein kleiner Schritt?', ru:'Числа подписаны у каждого второго деления. Чему тогда равен один маленький шаг?'},
        why:{de:`Die beschrifteten Striche gehen in 200er-Schritten, die kleinen Striche in 100er-Schritten. ${fmt(a)} liegt genau in der Mitte zwischen ${fmt(a-100)} und ${fmt(a+100)}.`,
             ru:`Подписанные деления идут через 200, маленькие — через 100. ${fmt(a)} лежит ровно посередине между ${fmt(a-100)} и ${fmt(a+100)}.`}}; },
    {t:'gap', s:'Auf dem Zahlenstrahl gilt: Je weiter {rechts}, desto {größer} ist die Zahl. Für die Schrittweite zähle ich die {Abschnitte}, nicht die Striche.', extra:['links','kleiner','Ziffern'],
      q:'Setze die passenden Wörter ein.', tr:{ru:'Вставь подходящие слова. (rechts = справа, links = слева, Abschnitte = отрезки, Striche = чёрточки)'},
      hint:{de:'Denk an 3 und 8 auf einem Lineal: Welche Zahl steht weiter rechts?', ru:'Вспомни 3 и 8 на линейке: какое число стоит правее?'},
      why:{de:'Rechts stehen die größeren Zahlen. Wer Striche statt Abschnitte zählt, bekommt eine falsche Schrittweite.', ru:'Справа стоят большие числа. Кто считает чёрточки вместо отрезков, получает неверный шаг.'}},
    {t:'reveal', title:{de:'Zahlen vergleichen', ru:'Сравниваем числа'}, lines:[
      {de:'Regel 1: Mehr Stellen = größere Zahl. 12.300 hat fünf Stellen, 9.850 nur vier → 12.300 > 9.850.', ru:'Правило 1: больше цифр — больше число. В 12.300 пять цифр, в 9.850 только четыре → 12.300 > 9.850.'},
      {de:'Regel 2: Gleich viele Stellen? Vergleiche von LINKS Ziffer für Ziffer: 72.918 und 72.981.', ru:'Правило 2: цифр поровну? Сравнивай СЛЕВА цифру за цифрой: 72.918 и 72.981.'},
      {de:'7 = 7, 2 = 2, 9 = 9 … erst die Zehner sind verschieden: 1 ist kleiner als 8.', ru:'7 = 7, 2 = 2, 9 = 9 … отличаются только десятки: 1 меньше 8.'},
      {de:'Die erste verschiedene Stelle entscheidet: 72.918 < 72.981.', ru:'Решает первый разряд, который отличается: 72.918 < 72.981.'},
      {de:'Das Zeichen ist wie ein Schnabel: Er ist immer zur größeren Zahl hin offen.', ru:'Знак похож на клюв: он всегда раскрыт в сторону большего числа.'}]},
    () => { const items = [], seen = new Set(); let g = 0;
      while(items.length<6 && g++<200){ const a = ri(1200,999000), b = a + (items.length%2 ? 1 : -1)*pick([9,10,90,99,900,1000]), lab = `${fmt(a)} ▢ ${fmt(b)}`;
        if(b<1000 || seen.has(lab)) continue; seen.add(lab); items.push([lab, a<b ? 0 : 1]); }
      return {t:'sort', q:'Welches Zeichen gehört in das Kästchen: < (kleiner als) oder > (größer als)?', tr:{ru:'Какой знак нужно поставить в квадратик: < (меньше) или > (больше)?'},
        cats:['<','>'], items}; },
    () => { const x = ri(11,98)*1000 + ri(100,899), z = ri(101,998)*1000 + ri(100,899);
      const v = [ri(1000,9999), x, x+pick([-90,-9,9,90]), z, z+pick([-900,-90,90,900])].sort((a,b)=>b-a).map(fmt);
      return {t:'order', q:'Ordne die Zahlen von der GRÖSSTEN zur kleinsten.', tr:{ru:'Расположи числа от САМОГО БОЛЬШОГО к самому маленькому.'}, items:v,
        hint:{de:'Sortiere zuerst nach der Anzahl der Stellen. Vergleiche dann in jeder Gruppe von links.', ru:'Сначала раздели числа по количеству цифр. Потом в каждой группе сравнивай слева.'},
        why:{de:`Erst die sechsstelligen, dann die fünfstelligen, dann die vierstellige Zahl: ${v.join(' > ')}.`, ru:`Сначала шестизначные, потом пятизначные, потом четырёхзначное число: ${v.join(' > ')}.`}}; },
    {t:'reveal', title:{de:'Die Mitte zwischen 2.000 und 2.600', ru:'Середина между 2.000 и 2.600'}, lines:[
      {de:'Addiere beide Zahlen: 2.000 + 2.600 = 4.600.', ru:'Сложи оба числа: 2.000 + 2.600 = 4.600.'},
      {de:'Teile die Summe durch 2: 4.600 : 2 = 2.300.', ru:'Раздели сумму на 2: 4.600 : 2 = 2.300.'},
      {de:'Probe: Von 2.000 bis 2.300 sind es 300, von 2.300 bis 2.600 auch 300. Passt!', ru:'Проверка: от 2.000 до 2.300 — 300, от 2.300 до 2.600 — тоже 300. Сходится!'}]},
    () => { const A = ri(2,40)*100, d = pick([30,50,70,150,250,350]), B = A+2*d;
      return {t:'num', q:`Welche Zahl liegt genau in der Mitte zwischen ${fmt(A)} und ${fmt(B)}?`, tr:{ru:`Какое число находится ровно посередине между ${fmt(A)} и ${fmt(B)}?`}, a:A+d,
        hint:{de:'Addiere beide Zahlen und teile die Summe durch 2.', ru:'Сложи оба числа и раздели сумму на 2.'},
        why:{de:`(${fmt(A)} + ${fmt(B)}) : 2 = ${fmt(A+B)} : 2 = ${fmt(A+d)}. Der Abstand zu beiden Zahlen ist ${d}.`, ru:`(${fmt(A)} + ${fmt(B)}) : 2 = ${fmt(A+B)} : 2 = ${fmt(A+d)}. Расстояние до обоих чисел — ${d}.`}}; },
    {t:'mc', q:'Welche Zahl liegt zwischen 49.900 und 50.100?', tr:{ru:'Какое число находится между 49.900 и 50.100?'},
      opts:['50.010','49.090','50.110','49.890'], a:0,
      hint:{de:'Die Zahl muss größer als 49.900 UND kleiner als 50.100 sein. Prüfe beides.', ru:'Число должно быть больше 49.900 И меньше 50.100. Проверь оба условия.'},
      why:{de:'49.900 < 50.010 < 50.100. Die anderen liegen außerhalb: 49.090 und 49.890 sind zu klein, 50.110 ist zu groß.', ru:'49.900 < 50.010 < 50.100. Остальные не подходят: 49.090 и 49.890 слишком малы, 50.110 слишком велико.'}},
    {t:'tf', q:'Eine natürliche Zahl mit 6 Stellen ist immer größer als eine Zahl mit 5 Stellen.', tr:{ru:'Натуральное число из 6 цифр всегда больше числа из 5 цифр.'}, a:true,
      why:{de:'Die kleinste sechsstellige Zahl ist 100.000. Die größte fünfstellige ist 99.999 – also kleiner.', ru:'Самое маленькое шестизначное число — 100.000. Самое большое пятизначное — 99.999, оно меньше.'}},
    {t:'mc', q:'Vier Kinder vergleichen ihre Punkte im Spiel:\nMila 48.250 · Jonas 48.520 · Emre 9.990 · Lena 48.205\nWer hat die meisten Punkte?',
      tr:{ru:'Четверо детей сравнивают очки в игре: Mila 48.250 · Jonas 48.520 · Emre 9.990 · Lena 48.205. У кого больше всего очков?'},
      opts:['Jonas','Mila','Emre','Lena'], a:0,
      hint:{de:'Emre hat nur vier Stellen. Bei den anderen: Vergleiche von links, bis eine Ziffer verschieden ist.', ru:'У Эмре всего четыре цифры. Остальных сравнивай слева, пока цифра не отличится.'},
      why:{de:'Alle drei beginnen mit 48. Bei den Hundertern steht 2, 5 und 2 – die 5 ist am größten. Jonas gewinnt mit 48.520.', ru:'Все три числа начинаются с 48. В сотнях стоят 2, 5 и 2 — пятёрка самая большая. Побеждает Jonas с 48.520.'}},
  ],
});

/* ---------- helpers: Roman numerals ---------- */
const ROMT = [[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
const rom = n => { let s = ''; for(const [v,r] of ROMT){ while(n>=v){ s += r; n -= v; } } return s; };
const romParts = n => { const out = []; [1000,100,10,1].forEach(p=>{ const d = Math.floor(n/p)%10; if(d) out.push(`${rom(d*p)} = ${fmt(d*p)}`); }); return out.join(' · '); };

Object.assign(COACH, {
  /* ---------- 3 Runden & Überschlagen ---------- */
  mxRunden: [
    {t:'say', ico:'🎯',
      de:`Gerundete Zahlen kann man sich leichter merken, und mit ihnen rechnet man schnell im Kopf. Das Zeichen ≈ heißt „ungefähr gleich“. Das Wichtigste: Beim Runden entscheidet nur EINE Ziffer.`,
      ru:`Округлённые числа легче запомнить, и с ними быстро считать в уме. Знак ≈ значит «примерно равно». Самое важное: при округлении (Runden) всё решает только ОДНА цифра.`},
    {t:'reveal', title:{de:'26.471 auf Tausender runden', ru:'Округляем 26.471 до тысяч'}, lines:[
      {de:'Markiere die Rundungsstelle: Tausender → das ist die 6.', ru:'Отметь разряд округления (Rundungsstelle): тысячи → это 6.'},
      {de:'Schau NUR auf die Ziffer direkt rechts daneben: die 4.', ru:'Смотри ТОЛЬКО на цифру сразу справа: это 4.'},
      {de:'0, 1, 2, 3, 4 → abrunden: Die 6 bleibt. (Bei 5, 6, 7, 8, 9 würde sie um 1 größer.)', ru:'0, 1, 2, 3, 4 → округляем вниз (abrunden): 6 остаётся. (При 5, 6, 7, 8, 9 она стала бы на 1 больше.)'},
      {de:'Alle Ziffern rechts von der Rundungsstelle werden zu Nullen: 26.471 ≈ 26.000.', ru:'Все цифры справа от разряда округления становятся нулями: 26.471 ≈ 26.000.'}]},
    {t:'sort', q:'Diese Ziffer steht rechts neben der Rundungsstelle. Wird abgerundet oder aufgerundet?', tr:{ru:'Эта цифра стоит справа от разряда округления. Округляем вниз (abrunden) или вверх (aufrunden)?'},
      cats:['abrunden','aufrunden'], items:[['0',0],['2',0],['3',0],['4',0],['5',1],['6',1],['8',1],['9',1]]},
    () => { const B = ri(2,8)*1000, n = B + pick([100,200,300,400,600,700,800,900]), up = n-B>500, r = up ? B+1000 : B;
      return {t:'line', q:`Tippe auf ${fmt(n)}. Schau dabei: Liegt die Zahl näher an ${fmt(B)} oder an ${fmt(B+1000)}?`,
        tr:{ru:`Нажми на ${fmt(n)}. Заодно посмотри: число ближе к ${fmt(B)} или к ${fmt(B+1000)}?`},
        min:B, max:B+1000, tick:100, labels:Array.from({length:11}, (_,i)=> i%2 ? '' : fmt(B+i*100)), a:n, tol:40,
        hint:{de:'Jeder Strich ist 100 weiter. Zähle vom linken Rand aus.', ru:'Каждое деление — ещё 100. Считай от левого края.'},
        why:{de:`Von ${fmt(n)} bis ${fmt(B)} sind es ${n-B}, bis ${fmt(B+1000)} sind es ${B+1000-n}. Die Zahl liegt näher an ${fmt(r)} – darum gilt auf Tausender gerundet: ${fmt(n)} ≈ ${fmt(r)}.`,
             ru:`От ${fmt(n)} до ${fmt(B)} — ${n-B}, до ${fmt(B+1000)} — ${B+1000-n}. Число ближе к ${fmt(r)}, поэтому при округлении до тысяч: ${fmt(n)} ≈ ${fmt(r)}.`}}; },
    () => { const pl = pick([['Zehner',10,'десятков','Einerziffer','единиц'],['Hunderter',100,'сотен','Zehnerziffer','десятков'],['Tausender',1000,'тысяч','Hunderterziffer','сотен']]);
      let n, g = 0; do { n = ri(1200,98999); } while(Math.floor(n/pl[1])%10===9 && g++<50);
      const d = Math.floor(n/(pl[1]/10))%10, a = rnd(n, pl[1]);
      return {t:'num', q:`Runde ${fmt(n)} auf ${pl[0]}.`, tr:{ru:`Округли ${fmt(n)} до ${pl[2]} (${pl[0]}).`}, a,
        hint:{de:`Die ${pl[3]} entscheidet. Ist sie 5 oder größer?`, ru:`Решает цифра ${pl[4]} (${pl[3]}). Она 5 или больше?`},
        why:{de:`Rechts neben der Rundungsstelle steht die ${d} → ${d>=5?'aufrunden':'abrunden'}. Alles dahinter wird 0: ${fmt(a)}.`, ru:`Справа от разряда округления стоит ${d} → округляем ${d>=5?'вверх':'вниз'}. Всё дальше — нули: ${fmt(a)}.`}}; },
    {t:'reveal', title:{de:'Sonderfall mit Übertrag: 7.982 auf Hunderter', ru:'Особый случай с переносом: 7.982 до сотен'}, lines:[
      {de:'Rundungsstelle: Hunderter → die 9. Rechts daneben steht die 8 → aufrunden.', ru:'Разряд округления: сотни → 9. Справа стоит 8 → округляем вверх.'},
      {de:'Aus der 9 müsste eine 10 werden. Das passt nicht in eine Stelle!', ru:'Из 9 должно получиться 10. В один разряд это не помещается!'},
      {de:'Also Übertrag: Die Hunderter werden 0, und die Tausender werden um 1 größer (aus 7 wird 8).', ru:'Значит, перенос (Übertrag): в сотнях пишем 0, а тысяч становится на 1 больше (из 7 получается 8).'},
      {de:'Ergebnis: 7.982 ≈ 8.000. Denk so: 79 Hunderter + 1 Hunderter = 80 Hunderter.', ru:'Ответ: 7.982 ≈ 8.000. Думай так: 79 сотен + 1 сотня = 80 сотен.'}]},
    () => { const k = ri(2,8), n = k*1000 + 900 + ri(50,94), a = (k+1)*1000;
      return {t:'mc', q:`Runde ${fmt(n)} auf Hunderter. Achtung: Hier gibt es einen Übertrag!`, tr:{ru:`Округли ${fmt(n)} до сотен. Внимание: здесь есть перенос!`},
        opts:[fmt(a), fmt(k*1000+900), fmt(rnd(n,10)), fmt(k*1000)], a:0,
        hint:{de:'Die Hunderterziffer ist 9 und es wird aufgerundet. Was passiert mit den Tausendern?', ru:'Цифра сотен — 9, и мы округляем вверх. Что происходит с тысячами?'},
        why:{de:`Die Zehnerziffer ist ${Math.floor(n/10)%10} → aufrunden. ${k*10+9} Hunderter + 1 = ${(k+1)*10} Hunderter, also ${fmt(a)}.`, ru:`Цифра десятков — ${Math.floor(n/10)%10} → вверх. ${k*10+9} сотен + 1 = ${(k+1)*10} сотен, то есть ${fmt(a)}.`}}; },
    {t:'gap', s:'Ich schaue nur auf die Ziffer direkt {rechts} neben der Rundungsstelle. Alle Ziffern dahinter werden zu {Nullen}. Das Zeichen ≈ bedeutet „{ungefähr} gleich“.', extra:['links','Neunen','genau'],
      q:'Setze die passenden Wörter ein.', tr:{ru:'Вставь подходящие слова. (rechts = справа, links = слева, ungefähr = примерно, genau = точно)'},
      hint:{de:'Denk an 26.471 auf Tausender: Welche Ziffer hast du angeschaut – die 2 oder die 4?', ru:'Вспомни 26.471 до тысяч: на какую цифру ты смотрел — на 2 или на 4?'},
      why:{de:'Nur der rechte Nachbar entscheidet. Danach kommen Nullen, und ≈ zeigt, dass die Zahl nicht mehr ganz genau ist.', ru:'Решает только правый сосед. Дальше идут нули, а ≈ показывает, что число уже не совсем точное.'}},
    {t:'reveal', title:{de:'Überschlag: 6.842 + 2.175', ru:'Прикидка (Überschlag): 6.842 + 2.175'}, lines:[
      {de:'Runde zuerst jede Zahl, hier auf Tausender: 6.842 ≈ 7.000 und 2.175 ≈ 2.000.', ru:'Сначала округли каждое число, здесь до тысяч: 6.842 ≈ 7.000 и 2.175 ≈ 2.000.'},
      {de:'Rechne dann im Kopf: 7.000 + 2.000 = 9.000.', ru:'Потом посчитай в уме: 7.000 + 2.000 = 9.000.'},
      {de:'Das genaue Ergebnis ist 9.017. Es liegt nah bei 9.000 – der Überschlag passt.', ru:'Точный ответ — 9.017. Он близок к 9.000 — прикидка сходится.'},
      {de:'So merkst du sofort, wenn du dich verrechnet hast: 90.170 oder 7.017 könnten nicht stimmen.', ru:'Так ты сразу заметишь ошибку в расчёте: 90.170 или 7.017 никак не могут быть верными.'}]},
    () => { const mk = () => ri(2,5)*1000 + pick([ri(60,440), ri(560,940)]), a = mk(), b = mk(), s = a+b, ra = rnd(a,1000), rb = rnd(b,1000);
      return {t:'mc', q:`Nur EIN Ergebnis kann stimmen. Finde es mit einem Überschlag, ohne genau zu rechnen:\n${fmt(a)} + ${fmt(b)} = ?`,
        tr:{ru:`Только ОДИН ответ может быть верным. Найди его прикидкой, не считая точно: ${fmt(a)} + ${fmt(b)} = ?`},
        opts:[fmt(s), fmt(s+2000), fmt(s-2000), fmt(s*10)], a:0,
        hint:{de:'Runde beide Zahlen auf Tausender und addiere sie im Kopf. Welches Ergebnis liegt am nächsten?', ru:'Округли оба числа до тысяч и сложи в уме. Какой ответ ближе всего?'},
        why:{de:`Überschlag: ${fmt(ra)} + ${fmt(rb)} = ${fmt(ra+rb)}. Nur ${fmt(s)} liegt in der Nähe davon.`, ru:`Прикидка: ${fmt(ra)} + ${fmt(rb)} = ${fmt(ra+rb)}. Рядом с этим числом только ${fmt(s)}.`}}; },
    {t:'mark', q:'Tippe alle Zahlen an, die auf Hunderter gerundet 6.200 ergeben.', tr:{ru:'Нажми на все числа, которые при округлении до сотен дают 6.200.'},
      s:'[*6.150] 6.149 [*6.249] 6.250 [*6.201] 6.300 [*6.180] 6.099',
      hint:{de:'Prüfe jede Zahl einzeln: Schau auf die Zehnerziffer und runde.', ru:'Проверь каждое число отдельно: посмотри на цифру десятков и округли.'},
      why:{de:'Alle Zahlen von 6.150 bis 6.249 werden zu 6.200. 6.149 wird zu 6.100, 6.250 wird schon zu 6.300.', ru:'Все числа от 6.150 до 6.249 дают 6.200. 6.149 превращается в 6.100, а 6.250 — уже в 6.300.'}},
    {t:'tf', q:'Wenn ich auf Hunderter runden soll, runde ich zuerst auf Zehner und danach auf Hunderter.', tr:{ru:'Если нужно округлить до сотен, я сначала округляю до десятков, а потом до сотен.'}, a:false,
      why:{de:'Es zählt nur EINE Ziffer. Beispiel 2.449: Zehnerziffer 4 → 2.400. Wer erst auf Zehner rundet (2.450), landet falsch bei 2.500.', ru:'Решает только ОДНА цифра. Пример 2.449: цифра десятков 4 → 2.400. Кто сначала округлит до десятков (2.450), ошибочно получит 2.500.'}},
    () => { const p1 = ri(210,480), p2 = ri(31,69), p3 = ri(12,29), r1 = rnd(p1,10), r2 = rnd(p2,10), r3 = rnd(p3,10);
      return {t:'num', q:`Timur wünscht sich ein Fahrrad für ${p1} €, einen Helm für ${p2} € und ein Schloss für ${p3} €. Mache einen Überschlag: Runde jeden Preis auf Zehner und addiere.`,
        tr:{ru:`Тимур хочет велосипед за ${p1} €, шлем за ${p2} € и замок за ${p3} €. Сделай прикидку: округли каждую цену до десятков и сложи.`}, a:r1+r2+r3, unit:'€',
        hint:{de:'Runde zuerst alle drei Preise einzeln. Bei jedem entscheidet die Einerziffer.', ru:'Сначала округли все три цены по отдельности. В каждой решает цифра единиц.'},
        why:{de:`${p1} ≈ ${r1}, ${p2} ≈ ${r2}, ${p3} ≈ ${r3}. Zusammen: ${r1} + ${r2} + ${r3} = ${r1+r2+r3} €.`, ru:`${p1} ≈ ${r1}, ${p2} ≈ ${r2}, ${p3} ≈ ${r3}. Вместе: ${r1} + ${r2} + ${r3} = ${r1+r2+r3} €.`}}; },
  ],

  /* ---------- 4 Römische Zahlen ---------- */
  mxRoemisch: [
    {t:'say', ico:'🏛️',
      de:`Die Römer schrieben Zahlen mit sieben Buchstaben. Nach diesem Training kannst du römische Zahlen lesen und selbst schreiben – zum Beispiel Jahreszahlen an alten Häusern. Eine Null gibt es dabei nicht!`,
      ru:`Римляне записывали числа семью буквами. После этой тренировки ты сможешь читать и сам писать римские числа — например, годы на старых домах. Нуля у римлян нет!`,
      ex:{de:`I = 1 · V = 5 · X = 10 · L = 50\nC = 100 · D = 500 · M = 1.000`, ru:`I = 1 · V = 5 · X = 10 · L = 50\nC = 100 · D = 500 · M = 1.000`}},
    {t:'flash', q:'Lerne die sieben Zeichen: Sag den Wert, bevor du die Karte umdrehst.', tr:{ru:'Выучи семь знаков: назови значение до того, как перевернёшь карточку.'},
      cards:[['I','1'],['V','5'],['X','10'],['L','50'],['C','100'],['D','500'],['M','1.000']]},
    {t:'reveal', title:{de:'Addieren: Was bedeutet LXVII?', ru:'Сложение: что значит LXVII?'}, lines:[
      {de:'Lies die Zeichen von links nach rechts: L, X, V, I, I.', ru:'Читай знаки слева направо: L, X, V, I, I.'},
      {de:'Sie werden kleiner oder bleiben gleich. Dann wird einfach ADDIERT.', ru:'Они уменьшаются или остаются такими же. Тогда их просто СКЛАДЫВАЮТ.'},
      {de:'50 + 10 + 5 + 1 + 1 = 67.', ru:'50 + 10 + 5 + 1 + 1 = 67.'},
      {de:'Also: LXVII = 67.', ru:'Значит: LXVII = 67.'}]},
    () => { const d = [1,2,3,5,6,7,8], n = pick([0,0,1,2,3])*100 + pick(d)*10 + pick(d);
      return {t:'num', q:`Welche Zahl ist ${rom(n)}? Hier wird nur addiert.`, tr:{ru:`Какое это число: ${rom(n)}? Здесь нужно только складывать.`}, a:n,
        hint:{de:'Schreibe unter jedes Zeichen seinen Wert und addiere alles.', ru:'Подпиши под каждым знаком его значение и всё сложи.'},
        why:{de:`${romParts(n)} → zusammen ${n}.`, ru:`${romParts(n)} → вместе ${n}.`}}; },
    {t:'reveal', title:{de:'Abziehen: kleines Zeichen VOR großem', ru:'Вычитание: маленький знак ПЕРЕД большим'}, lines:[
      {de:'Steht ein kleineres Zeichen LINKS vor einem größeren, wird es abgezogen: IV = 5 − 1 = 4.', ru:'Если меньший знак стоит СЛЕВА перед большим, его вычитают: IV = 5 − 1 = 4.'},
      {de:'Genauso: IX = 10 − 1 = 9 · XL = 50 − 10 = 40 · XC = 100 − 10 = 90.', ru:'Точно так же: IX = 10 − 1 = 9 · XL = 50 − 10 = 40 · XC = 100 − 10 = 90.'},
      {de:'Und bei den Hundertern: CD = 500 − 100 = 400 · CM = 1.000 − 100 = 900.', ru:'И с сотнями: CD = 500 − 100 = 400 · CM = 1.000 − 100 = 900.'},
      {de:'Beispiel XLIV: XL = 40 und IV = 4 → 40 + 4 = 44.', ru:'Пример XLIV: XL = 40 и IV = 4 → 40 + 4 = 44.'},
      {de:'Vergleiche: VI = 6 (klein steht rechts → addieren), IV = 4 (klein steht links → abziehen).', ru:'Сравни: VI = 6 (маленький справа → складываем), IV = 4 (маленький слева → вычитаем).'}]},
    {t:'match', q:'Hier wird abgezogen. Welche Zahl gehört zu welchem Zeichenpaar?', tr:{ru:'Здесь нужно вычитать. Какое число соответствует какой паре знаков?'},
      pairs:[['IV','4'],['IX','9'],['XL','40'],['XC','90'],['CM','900']]},
    {t:'say', ico:'📜',
      de:`Drei Schreibregeln:\n1) I, X, C und M stehen höchstens 3-mal hintereinander (III ja, IIII nein).\n2) V, L und D stehen immer nur einmal.\n3) Abziehen darf man nur I vor V und X, X vor L und C, C vor D und M.`,
      ru:`Три правила записи:\n1) I, X, C и M стоят подряд не больше 3 раз (III — да, IIII — нет).\n2) V, L и D пишутся только один раз.\n3) Вычитать можно только I перед V и X, X перед L и C, C перед D и M.`},
    {t:'sort', q:'Ist die römische Zahl richtig geschrieben oder falsch?', tr:{ru:'Римское число записано правильно (richtig) или неправильно (falsch)?'},
      cats:['richtig','falsch'], items:[['XIV',0],['IIII',1],['VV',1],['XL',0],['IC',1],['MCM',0],['XXXX',1],['LX',0]]},
    {t:'reveal', title:{de:'Umwandeln: 1.648 römisch schreiben', ru:'Переводим: 1.648 римскими цифрами'}, lines:[
      {de:'Zerlege in Tausender, Hunderter, Zehner und Einer: 1.648 = 1.000 + 600 + 40 + 8.', ru:'Разложи на тысячи, сотни, десятки и единицы: 1.648 = 1.000 + 600 + 40 + 8.'},
      {de:'Schreibe jeden Teil einzeln: 1.000 = M · 600 = DC · 40 = XL · 8 = VIII.', ru:'Запиши каждую часть отдельно: 1.000 = M · 600 = DC · 40 = XL · 8 = VIII.'},
      {de:'Setze die Teile von links nach rechts zusammen: MDCXLVIII.', ru:'Соедини части слева направо: MDCXLVIII.'},
      {de:'Probe rückwärts: 1.000 + 600 + 40 + 8 = 1.648. Stimmt!', ru:'Проверка в обратную сторону: 1.000 + 600 + 40 + 8 = 1.648. Верно!'}]},
    {t:'gap', s:'387 = 300 + 80 + 7 = {CCC} + {LXXX} + {VII}', extra:['CCCC','LXX','VIII'],
      q:'Baue 387 aus drei Teilen zusammen.', tr:{ru:'Собери число 387 из трёх частей.'},
      hint:{de:'300 sind drei Hunderter. 80 = 50 + 10 + 10 + 10. 7 = 5 + 1 + 1.', ru:'300 — это три сотни. 80 = 50 + 10 + 10 + 10. 7 = 5 + 1 + 1.'},
      why:{de:'300 = CCC, 80 = LXXX (50 + 30), 7 = VII (5 + 2). Zusammen: CCCLXXXVII.', ru:'300 = CCC, 80 = LXXX (50 + 30), 7 = VII (5 + 2). Вместе: CCCLXXXVII.'}},
    () => { let n, g = 0; do { n = ri(12,399); } while((rom(n).length<3 || rom(n).length>8) && g++<200);
      return {t:'spell', w:rom(n), clue:{de:`Baue die Zahl ${n} als römische Zahl.`, ru:`Собери число ${n} римскими цифрами.`},
        hint:{de:'Zerlege zuerst in Hunderter, Zehner und Einer. Schreibe dann jeden Teil einzeln.', ru:'Сначала разложи на сотни, десятки и единицы. Потом запиши каждую часть отдельно.'},
        why:{de:`${romParts(n)} → ${rom(n)}.`, ru:`${romParts(n)} → ${rom(n)}.`}}; },
    {t:'tf', q:'XI und IX bestehen aus den gleichen Zeichen, bedeuten aber verschiedene Zahlen.', tr:{ru:'XI и IX состоят из одинаковых знаков, но означают разные числа.'}, a:true,
      why:{de:'XI = 10 + 1 = 11 (klein steht rechts → addieren). IX = 10 − 1 = 9 (klein steht links → abziehen).', ru:'XI = 10 + 1 = 11 (маленький справа → складываем). IX = 10 − 1 = 9 (маленький слева → вычитаем).'}},
    () => { const y = ri(1105,2024);
      return {t:'num', q:`Über der Tür eines alten Hauses steht die Jahreszahl ${rom(y)}. In welchem Jahr wurde das Haus gebaut?`,
        tr:{ru:`Над дверью старого дома написан год ${rom(y)}. В каком году построили дом?`}, a:y,
        hint:{de:'Teile die Zahl in Stücke: erst die M, dann die Hunderter, die Zehner und die Einer. Achte auf Paare wie CM, XC oder IV.', ru:'Раздели число на части: сначала M, потом сотни, десятки и единицы. Следи за парами вроде CM, XC или IV.'},
        why:{de:`${romParts(y)} → zusammen ${y}.`, ru:`${romParts(y)} → вместе ${y}.`}}; },
  ],
});

/* ---------- helpers: written methods, column by column (4-digit numbers) ---------- */
const PLd = ['Einer','Zehner','Hunderter','Tausender'], PLr = ['Единицы','Десятки','Сотни','Тысячи'];
function addWalk(a, b, ru){ let c = 0; const out = [];
  for(let i=0;i<4;i++){ const x = a%10, y = b%10, s = x+y+c;
    out.push(`${(ru?PLr:PLd)[i]}: ${x} + ${y}${c?' + 1':''} = ${s}` + (s>=10 ? (ru ? ` → пишем ${s%10}, 1 в уме` : ` → schreibe ${s%10}, merke 1`) : ''));
    c = s>=10 ? 1 : 0; a = Math.floor(a/10); b = Math.floor(b/10); }
  return out.join('\n'); }
function subWalk(a, b, ru){ let c = 0; const out = [];
  for(let i=0;i<4;i++){ const x = a%10, y = b%10 + c, pre = c ? `${b%10} + 1 = ${y}; ` : '', nm = (ru?PLr:PLd)[i];
    if(y<=x){ out.push(ru ? `${nm}: ${pre}от ${y} до ${x} — это ${x-y}` : `${nm}: ${pre}von ${y} bis ${x} = ${x-y}`); c = 0; }
    else { out.push(ru ? `${nm}: ${pre}от ${y} до ${x+10} — это ${x+10-y}, 1 в уме` : `${nm}: ${pre}von ${y} bis ${x+10} = ${x+10-y}, merke 1`); c = 1; }
    a = Math.floor(a/10); b = Math.floor(b/10); }
  return out.join('\n'); }
function mulWalk(a, d, ru){ let c = 0; const ds = String(a).split('').map(Number).reverse();
  return ds.map((x,i)=>{ const p = d*x, q = p+c, t = Math.floor(q/10), last = i===ds.length-1; c = t;
    return `${d} · ${x} = ${p}${q>p ? ` + ${q-p} = ${q}` : ''}` + (last ? '' : t ? (ru ? ` → пишем ${q%10}, ${t} в уме` : ` → schreibe ${q%10}, merke ${t}`) : (ru ? ` → пишем ${q}` : ` → schreibe ${q}`)); }).join('\n'); }

Object.assign(COACH, {
  /* ---------- 5 Schriftlich addieren & subtrahieren ---------- */
  mxSchriftlichPM: [
    {t:'say', ico:'➕',
      de:`Große Zahlen rechnest du schriftlich: stellengerecht untereinander, Spalte für Spalte von RECHTS nach links. Wird eine Spalte 10 oder mehr, merkst du dir einen Übertrag.`,
      ru:`Большие числа считают в столбик (schriftlich): разряд под разрядом, столбец за столбцом СПРАВА налево. Если в столбце получилось 10 или больше, запоминаем перенос (Übertrag).`},
    {t:'reveal', title:{de:'Addieren: 3.658 + 2.794', ru:'Сложение: 3.658 + 2.794'}, lines:[
      {de:`Schreibe stellengerecht untereinander: Einer unter Einer, Zehner unter Zehner.\n${FS}${FS}3658\n+${FS}2794\n——————`, ru:`Запиши разряд под разрядом: единицы под единицами, десятки под десятками.\n${FS}${FS}3658\n+${FS}2794\n——————`},
      {de:'Einer: 8 + 4 = 12. Schreibe 2, merke 1 (Übertrag).', ru:'Единицы: 8 + 4 = 12. Пишем 2, 1 в уме (Übertrag).'},
      {de:'Zehner: 5 + 9 + 1 = 15. Schreibe 5, merke 1.', ru:'Десятки: 5 + 9 + 1 = 15. Пишем 5, 1 в уме.'},
      {de:'Hunderter: 6 + 7 + 1 = 14. Schreibe 4, merke 1.', ru:'Сотни: 6 + 7 + 1 = 14. Пишем 4, 1 в уме.'},
      {de:`Tausender: 3 + 2 + 1 = 6. Fertig!\n${FS}${FS}3658\n+${FS}2794\n——————\n${FS}${FS}6452`, ru:`Тысячи: 3 + 2 + 1 = 6. Готово!\n${FS}${FS}3658\n+${FS}2794\n——————\n${FS}${FS}6452`}]},
    {t:'sort', q:'Du addierst eine Spalte. Entsteht ein Übertrag (Summe 10 oder mehr)?', tr:{ru:'Ты складываешь один столбец. Появится ли перенос (сумма 10 или больше)?'},
      cats:['Übertrag','kein Übertrag'], items:[['7 + 5',0],['3 + 4',1],['8 + 2',0],['6 + 3',1],['9 + 9',0],['4 + 5',1],['5 + 5',0],['2 + 6',1]]},
    () => { let a, b, g = 0; do { a = ri(1200,4900); b = ri(1200,4900); } while(a%10 + b%10 < 10 && g++<50);
      return {t:'num', q:`Rechne schriftlich auf Papier:\n${fmt(a)} + ${fmt(b)}`, tr:{ru:`Посчитай в столбик на бумаге: ${fmt(a)} + ${fmt(b)}`}, a:a+b,
        hint:{de:'Fang bei den Einern an. Vergiss den Übertrag in der nächsten Spalte nicht!', ru:'Начни с единиц. Не забудь перенос в следующем столбце!'},
        why:{de:`${addWalk(a,b)}\nErgebnis: ${fmt(a+b)}`, ru:`${addWalk(a,b,1)}\nОтвет: ${fmt(a+b)}`}}; },
    {t:'mc', q:'Du rechnest 4.305 + 87 schriftlich. Unter welche Ziffer von 4.305 schreibst du die 8?', tr:{ru:'Ты считаешь в столбик 4.305 + 87. Под какой цифрой числа 4.305 нужно записать 8?'},
      opts:['unter die 0 (Zehner)','unter die 4 (Tausender)','unter die 3 (Hunderter)','unter die 5 (Einer)'], a:0,
      hint:{de:'Welchen Stellenwert hat die 8 in der Zahl 87?', ru:'В каком разряде стоит 8 в числе 87?'},
      why:{de:'Die 8 von 87 ist ein Zehner. Sie gehört unter den Zehner von 4.305, also unter die 0. Die Zahlen stehen rechtsbündig!', ru:'8 в числе 87 — это десятки. Её пишут под десятками числа 4.305, то есть под 0. Числа выравнивают по правому краю!'}},
    {t:'reveal', title:{de:'Subtrahieren durch Ergänzen: 7.043 − 2.586', ru:'Вычитание дополнением: 7.043 − 2.586'}, lines:[
      {de:`Die größere Zahl steht oben. Du ERGÄNZT von unten nach oben.\n${FS}${FS}7043\n−${FS}2586\n——————`, ru:`Большее число стоит сверху. Ты ДОПОЛНЯЕШЬ снизу вверх.\n${FS}${FS}7043\n−${FS}2586\n——————`},
      {de:'Einer: Von 6 bis 3 geht nicht. Also bis 13: Das sind 7. Schreibe 7, merke 1.', ru:'Единицы: от 6 до 3 не дойти. Тогда до 13: это 7. Пишем 7, 1 в уме.'},
      {de:'Zehner: 8 + 1 (gemerkt) = 9. Von 9 bis 4 geht nicht, also bis 14: 5. Schreibe 5, merke 1.', ru:'Десятки: 8 + 1 (в уме) = 9. От 9 до 4 не дойти, значит до 14: 5. Пишем 5, 1 в уме.'},
      {de:'Hunderter: 5 + 1 = 6. Von 6 bis 0 geht nicht, also bis 10: 4. Schreibe 4, merke 1.', ru:'Сотни: 5 + 1 = 6. От 6 до 0 не дойти, значит до 10: 4. Пишем 4, 1 в уме.'},
      {de:'Tausender: 2 + 1 = 3. Von 3 bis 7 sind es 4. Ergebnis: 4.457.', ru:'Тысячи: 2 + 1 = 3. От 3 до 7 — это 4. Ответ: 4.457.'},
      {de:'Probe mit der Umkehraufgabe: 4.457 + 2.586 = 7.043 ✔', ru:'Проверка обратным действием: 4.457 + 2.586 = 7.043 ✔'}]},
    {t:'gap', s:'Beim Subtrahieren ergänze ich von der {unteren} Ziffer bis zur {oberen}. Ist die obere Ziffer zu klein, ergänze ich bis zur Zahl mit {10} mehr und merke {1}.', extra:['5','linken'],
      q:'Setze die passenden Chips ein.', tr:{ru:'Вставь подходящие слова и числа. (untere = нижняя, obere = верхняя, linke = левая)'},
      hint:{de:'Denk an „von 6 bis 13“: Welche Zahl stand unten, welche oben?', ru:'Вспомни «от 6 до 13»: какое число стояло снизу, а какое сверху?'},
      why:{de:'Man ergänzt von unten nach oben. Reicht die obere Ziffer nicht, nimmt man 10 dazu und merkt 1 für die nächste Stelle.', ru:'Дополняют снизу вверх. Если верхней цифры не хватает, к ней прибавляют 10 и запоминают 1 для следующего разряда.'}},
    () => { const a = ri(5000,9800), b = ri(1200,4800);
      return {t:'num', q:`Rechne schriftlich auf Papier:\n${fmt(a)} − ${fmt(b)}`, tr:{ru:`Посчитай в столбик на бумаге: ${fmt(a)} − ${fmt(b)}`}, a:a-b,
        hint:{de:'Ergänze in jeder Spalte von unten nach oben. Wenn du 1 gemerkt hast, zähle sie zur unteren Ziffer der nächsten Spalte.', ru:'В каждом столбце дополняй снизу вверх. Если запомнил 1, прибавь её к нижней цифре следующего столбца.'},
        why:{de:`${subWalk(a,b)}\nErgebnis: ${fmt(a-b)}`, ru:`${subWalk(a,b,1)}\nОтвет: ${fmt(a-b)}`}}; },
    {t:'tf', q:'Die Probe für 6.452 − 2.794 = 3.658 lautet: 3.658 + 2.794 = 6.452.', tr:{ru:'Проверка для 6.452 − 2.794 = 3.658 выглядит так: 3.658 + 2.794 = 6.452.'}, a:true,
      why:{de:'Die Umkehraufgabe: Ergebnis + abgezogene Zahl muss wieder die obere Zahl ergeben. 3.658 + 2.794 = 6.452 ✔', ru:'Обратное действие: ответ + вычитаемое должны снова дать верхнее число. 3.658 + 2.794 = 6.452 ✔'}},
    () => { const b = ri(1200,3900), c = ri(450,990), r = ri(800,4000), a = b+c+r;
      return {t:'num', q:`Timur hat in einem Spiel ${fmt(a)} Punkte gesammelt. Für ein Schwert gibt er ${fmt(b)} Punkte aus, für einen Schild ${c} Punkte. Wie viele Punkte hat er noch?`,
        tr:{ru:`Тимур набрал в игре ${fmt(a)} очков. На меч он тратит ${fmt(b)} очков, на щит — ${c} очков. Сколько очков у него осталось?`}, a:r,
        hint:{de:'Zwei Zahlen werden abgezogen. Addiere sie zuerst und ziehe dann die Summe ab.', ru:'Вычитаются два числа. Сначала сложи их, а потом вычти сумму.'},
        why:{de:`Erst addieren: ${fmt(b)} + ${c} = ${fmt(b+c)}. Dann abziehen: ${fmt(a)} − ${fmt(b+c)} = ${fmt(r)}.`, ru:`Сначала складываем: ${fmt(b)} + ${c} = ${fmt(b+c)}. Потом вычитаем: ${fmt(a)} − ${fmt(b+c)} = ${fmt(r)}.`}}; },
  ],

  /* ---------- 6 Schriftlich multiplizieren ---------- */
  mxSchriftlichMal: [
    {t:'say', ico:'✖️',
      de:`Eine große Malaufgabe zerlegst du in kleine Einmaleins-Aufgaben: Ziffer für Ziffer, von rechts. Die Merkzahl nimmst du immer in den nächsten Schritt mit.`,
      ru:`Большое умножение разбивают на маленькие примеры из таблицы умножения: цифра за цифрой, справа. Число «в уме» (Merkzahl) всегда переносят в следующий шаг.`},
    {t:'reveal', title:{de:'Einstelliger Faktor: 638 · 4', ru:'Однозначный множитель: 638 · 4'}, lines:[
      {de:'Beginne rechts bei den Einern: 4 · 8 = 32. Schreibe 2, merke 3.', ru:'Начни справа с единиц: 4 · 8 = 32. Пишем 2, 3 в уме.'},
      {de:'Zehner: 4 · 3 = 12, dazu die gemerkte 3 → 15. Schreibe 5, merke 1.', ru:'Десятки: 4 · 3 = 12, плюс 3 из ума → 15. Пишем 5, 1 в уме.'},
      {de:'Hunderter: 4 · 6 = 24, dazu die gemerkte 1 → 25. Schreibe 25.', ru:'Сотни: 4 · 6 = 24, плюс 1 из ума → 25. Пишем 25.'},
      {de:'Ergebnis: 638 · 4 = 2.552. Überschlag zur Kontrolle: 600 · 4 = 2.400 – passt.', ru:'Ответ: 638 · 4 = 2.552. Прикидка для проверки: 600 · 4 = 2.400 — сходится.'}]},
    () => { let x, y, c, q, u, t, opts, g = 0;
      do { x = ri(3,9); y = ri(3,9); c = ri(1,6); q = x*y+c; u = q%10; t = Math.floor(q/10);
        opts = [`schreibe ${u}, merke ${t}`, `schreibe ${t}, merke ${u}`, `schreibe ${(x*y)%10}, merke ${Math.floor(x*y/10)}`, `schreibe ${u}, merke 0`];
      } while(new Set(opts).size<4 && g++<100);
      return {t:'mc', q:`Mitten in einer Malzeile: Du rechnest ${x} · ${y} und hast vorher ${c} gemerkt. Was machst du?`,
        tr:{ru:`В середине строки умножения: ты считаешь ${x} · ${y}, а в уме у тебя ${c}. Что делаешь? (schreibe = пиши, merke = запомни)`}, opts, a:0,
        hint:{de:'Erst malnehmen, dann die Merkzahl addieren. Vom Ergebnis schreibst du den Einer hin.', ru:'Сначала умножь, потом прибавь число из ума. От результата записываешь единицы.'},
        why:{de:`${x} · ${y} = ${x*y}, plus ${c} = ${q}. Der Einer ${u} wird geschrieben, der Zehner ${t} wird gemerkt.`, ru:`${x} · ${y} = ${x*y}, плюс ${c} = ${q}. Единицы (${u}) записываем, десятки (${t}) запоминаем.`}}; },
    () => { const a = ri(123,989), d = ri(3,9);
      return {t:'num', q:`Rechne schriftlich auf Papier:\n${a} · ${d}`, tr:{ru:`Посчитай в столбик на бумаге: ${a} · ${d}`}, a:a*d,
        hint:{de:'Beginne bei den Einern und nimm jede Merkzahl in den nächsten Schritt mit.', ru:'Начни с единиц и переноси каждое число из ума в следующий шаг.'},
        why:{de:`${mulWalk(a,d)}\nErgebnis: ${fmt(a*d)}`, ru:`${mulWalk(a,d,1)}\nОтвет: ${fmt(a*d)}`}}; },
    {t:'reveal', title:{de:'Zweistelliger Faktor: 426 · 37', ru:'Двузначный множитель: 426 · 37'}, lines:[
      {de:'Schreibe die Aufgabe in eine Zeile und ziehe einen Strich. Überschlag: 400 · 40 = 16.000.', ru:'Запиши пример в одну строку и проведи черту. Прикидка: 400 · 40 = 16.000.'},
      {de:'Zuerst mit der LINKEN Ziffer des zweiten Faktors, der 3: 426 · 3 = 1.278.', ru:'Сначала умножь на ЛЕВУЮ цифру второго множителя — на 3: 426 · 3 = 1.278.'},
      {de:'Dann mit der nächsten Ziffer, der 7: 426 · 7 = 2.982. Diese Zeile steht EINE Stelle weiter rechts.', ru:'Потом на следующую цифру — на 7: 426 · 7 = 2.982. Эту строку пишут на ОДИН разряд правее.'},
      {de:`Addiere die beiden Zeilen stellengerecht:\n426 · 37\n————————\n${FS}${FS}${FS}1278\n${FS}${FS}${FS}${FS}2982\n————————\n${FS}${FS}${FS}15762`, ru:`Сложи обе строки разряд под разрядом:\n426 · 37\n————————\n${FS}${FS}${FS}1278\n${FS}${FS}${FS}${FS}2982\n————————\n${FS}${FS}${FS}15762`},
      {de:'Ergebnis: 15.762. Das liegt nah am Überschlag 16.000 – gut!', ru:'Ответ: 15.762. Это близко к прикидке 16.000 — хорошо!'}]},
    {t:'gap', s:'52 · 34: Zuerst rechne ich 52 · {3} = {156}. Dann rechne ich 52 · {4} = {208} und schreibe diese Zeile eine Stelle weiter {rechts}.', extra:['links','30','204'],
      q:'Fülle die Lücken für die Aufgabe 52 · 34.', tr:{ru:'Заполни пропуски для примера 52 · 34. (rechts = правее, links = левее)'},
      hint:{de:'Man beginnt mit der linken Ziffer von 34. Rechne die beiden kleinen Malaufgaben im Kopf.', ru:'Начинают с левой цифры числа 34. Посчитай оба маленьких умножения в уме.'},
      why:{de:'52 · 3 = 156 und 52 · 4 = 208. Eingerückt addiert: 1.560 + 208 = 1.768.', ru:'52 · 3 = 156 и 52 · 4 = 208. Со сдвигом складываем: 1.560 + 208 = 1.768.'}},
    () => { let a, b, g = 0; do { a = ri(23,89); b = ri(23,89); } while(b%10===0 && g++<20);
      const b1 = Math.floor(b/10), b0 = b%10 || 3; if(b%10===0) b += 3;
      return {t:'num', q:`Rechne schriftlich auf Papier:\n${a} · ${b}`, tr:{ru:`Посчитай в столбик на бумаге: ${a} · ${b}`}, a:a*b,
        hint:{de:'Zwei Zeilen: erst mal die linke Ziffer, dann mal die rechte Ziffer (eine Stelle weiter rechts). Danach addieren.', ru:'Две строки: сначала умножь на левую цифру, потом на правую (на разряд правее). Затем сложи.'},
        why:{de:`${a} · ${b1} = ${a*b1} (steht eine Stelle weiter links, zählt also ${fmt(a*b1*10)})\n${a} · ${b0} = ${a*b0}\n${fmt(a*b1*10)} + ${a*b0} = ${fmt(a*b)}`,
             ru:`${a} · ${b1} = ${a*b1} (стоит на разряд левее, значит это ${fmt(a*b1*10)})\n${a} · ${b0} = ${a*b0}\n${fmt(a*b1*10)} + ${a*b0} = ${fmt(a*b)}`}}; },
    {t:'reveal', title:{de:'Trick mit Nullen: 70 · 300', ru:'Приём с нулями: 70 · 300'}, lines:[
      {de:'Lass die Nullen am Ende erst einmal weg: 7 · 3 = 21.', ru:'Сначала отбрось нули на конце: 7 · 3 = 21.'},
      {de:'Zähle die weggelassenen Nullen: eine bei 70, zwei bei 300 → zusammen 3.', ru:'Посчитай отброшенные нули: один у 70, два у 300 → всего 3.'},
      {de:'Hänge sie an: 21.000. Also 70 · 300 = 21.000.', ru:'Припиши их к ответу: 21.000. Значит, 70 · 300 = 21.000.'}]},
    () => { let x, g = 0; do { x = ri(12,45); } while(x%10===0 && g++<20); if(x%10===0) x++;
      const y = ri(2,9), p = x*y;
      return {t:'mc', q:`Rechne mit dem Nullen-Trick:\n${x*10} · ${y*100}`, tr:{ru:`Посчитай с помощью приёма с нулями: ${x*10} · ${y*100}`},
        opts:[fmt(p*1000), fmt(p*100), fmt(p*10000), fmt(p*10)], a:0,
        hint:{de:'Rechne ohne die Endnullen. Wie viele Nullen hast du insgesamt weggelassen?', ru:'Посчитай без нулей на конце. Сколько всего нулей ты отбросил?'},
        why:{de:`${x} · ${y} = ${p}. Weggelassen: 1 Null + 2 Nullen = 3 Nullen. Angehängt: ${fmt(p*1000)}.`, ru:`${x} · ${y} = ${p}. Отброшено: 1 ноль + 2 нуля = 3 нуля. Приписываем: ${fmt(p*1000)}.`}}; },
    () => { const a = ri(112,989), b = ri(12,98), ex = a*b, ok = ri(0,1)===1, cl = ok ? ex : pick([ex*10, Math.floor(ex/10)]), ra = rnd(a,100), rb = rnd(b,10);
      return {t:'tf', q:`Kann das stimmen? Prüfe mit einem Überschlag:\n${a} · ${b} = ${fmt(cl)}`, tr:{ru:`Может ли это быть верно? Проверь прикидкой: ${a} · ${b} = ${fmt(cl)}`}, a:ok,
        hint:{de:'Runde den ersten Faktor auf Hunderter und den zweiten auf Zehner. Vergleiche die Größe.', ru:'Округли первый множитель до сотен, а второй до десятков. Сравни величину.'},
        why:{de:`Überschlag: ${fmt(ra)} · ${rb} = ${fmt(ra*rb)}. Das genaue Ergebnis ist ${fmt(ex)}${ok ? ' – es passt zum Überschlag.' : `. ${fmt(cl)} hat eine Stelle zu ${cl>ex?'viel':'wenig'}.`}`,
             ru:`Прикидка: ${fmt(ra)} · ${rb} = ${fmt(ra*rb)}. Точный ответ: ${fmt(ex)}${ok ? ' — он сходится с прикидкой.' : `. В числе ${fmt(cl)} на одну цифру ${cl>ex?'больше':'меньше'}, чем нужно.`}`}}; },
    () => { const r = ri(12,24), s = ri(14,28), p = pick([6,7,8,9]), n = r*s;
      return {t:'num', q:`Ein Kinosaal hat ${r} Reihen mit je ${s} Plätzen. Eine Karte kostet ${p} €. Wie viel Geld nimmt das Kino ein, wenn alle Plätze besetzt sind?`,
        tr:{ru:`В кинозале ${r} рядов по ${s} мест. Билет стоит ${p} €. Сколько денег получит кинотеатр, если все места заняты?`}, a:n*p, unit:'€',
        hint:{de:'Zwei Schritte: Rechne zuerst aus, wie viele Plätze es gibt. Dann mal den Preis.', ru:'Два шага: сначала узнай, сколько всего мест. Потом умножь на цену.'},
        why:{de:`Plätze: ${r} · ${s} = ${n}. Einnahmen: ${n} · ${p} = ${fmt(n*p)} €.`, ru:`Мест: ${r} · ${s} = ${n}. Выручка: ${n} · ${p} = ${fmt(n*p)} €.`}}; },
  ],
});

/* ---------- helper: long division step by step ---------- */
function divWalk(D, d, ru){ const out = []; let cur = 0, on = false;
  String(D).split('').forEach(ch=>{ cur = cur*10 + Number(ch); if(!on && cur<d) return; on = true;
    const k = Math.floor(cur/d), r = cur - k*d; out.push(`${cur} : ${d} = ${k}, ${ru?'остаток':'Rest'} ${r}`); cur = r; });
  return out.join('\n'); }

Object.assign(COACH, {
  /* ---------- 7 Schriftlich dividieren ---------- */
  mxSchriftlichGeteilt: [
    {t:'say', ico:'➗',
      de:`Beim schriftlichen Dividieren wiederholen sich immer vier Schritte: TEILEN – MALNEHMEN – ABZIEHEN – nächste Ziffer HERUNTERHOLEN. Du beginnst ganz LINKS in der Zahl.`,
      ru:`При делении в столбик всё время повторяются четыре шага: ДЕЛИМ – УМНОЖАЕМ – ВЫЧИТАЕМ – СНОСИМ следующую цифру. Начинают с ЛЕВОГО края числа.`},
    {t:'reveal', title:{de:'Schritt für Schritt: 7.635 : 5', ru:'Шаг за шагом: 7.635 : 5'}, lines:[
      {de:'7 : 5 = 1, denn 1 · 5 = 5. Abziehen: 7 − 5 = 2. Hole die 6 herunter → 26.', ru:'7 : 5 = 1, потому что 1 · 5 = 5. Вычитаем: 7 − 5 = 2. Сносим 6 → 26.'},
      {de:'26 : 5 = 5, denn 5 · 5 = 25. Rest 1. Hole die 3 herunter → 13.', ru:'26 : 5 = 5, потому что 5 · 5 = 25. Остаток 1. Сносим 3 → 13.'},
      {de:'13 : 5 = 2, denn 2 · 5 = 10. Rest 3. Hole die 5 herunter → 35.', ru:'13 : 5 = 2, потому что 2 · 5 = 10. Остаток 3. Сносим 5 → 35.'},
      {de:'35 : 5 = 7, Rest 0. Keine Ziffer mehr da → fertig: 7.635 : 5 = 1.527.', ru:'35 : 5 = 7, остаток 0. Цифр больше нет → готово: 7.635 : 5 = 1.527.'},
      {de:`So sieht es auf dem Papier aus:\n7635 : 5 = 1527\n5\n26\n25\n${FS}13\n${FS}10\n${FS}${FS}35\n${FS}${FS}35\n${FS}${FS}${FS}0`, ru:`Так это выглядит на бумаге:\n7635 : 5 = 1527\n5\n26\n25\n${FS}13\n${FS}10\n${FS}${FS}35\n${FS}${FS}35\n${FS}${FS}${FS}0`},
      {de:'Überschlag zur Kontrolle: 7.500 : 5 = 1.500. Das Ergebnis 1.527 passt dazu.', ru:'Прикидка для проверки: 7.500 : 5 = 1.500. Ответ 1.527 с ней сходится.'}]},
    {t:'order', q:'Bringe die vier Schritte in die richtige Reihenfolge.', tr:{ru:'Расставь четыре шага в правильном порядке.'},
      items:['Teilen','Malnehmen','Abziehen','Nächste Ziffer herunterholen'],
      why:{de:'Teilen – Malnehmen – Abziehen – Herunterholen. Danach beginnt die Runde von vorn.', ru:'Делим – умножаем – вычитаем – сносим. Потом круг начинается заново.'}},
    () => { const d = ri(3,9), k = ri(2,9), r = ri(1,d-1), n = d*k + r;
      return {t:'div', q:`Ein Zwischenschritt: ${n} : ${d}\nWie oft passt ${d} hinein, und was bleibt als Rest?`, tr:{ru:`Промежуточный шаг: ${n} : ${d}. Сколько раз помещается ${d} и какой остаток (Rest)?`}, a:{q:k, r},
        hint:{de:`Gehe die ${d}er-Reihe durch. Welches Ergebnis ist gerade noch nicht größer als ${n}?`, ru:`Пройди по таблице умножения на ${d}. Какой результат ещё не больше ${n}?`},
        why:{de:`${k} · ${d} = ${k*d}. Abziehen: ${n} − ${k*d} = ${r}. Also ${k} Rest ${r}.`, ru:`${k} · ${d} = ${k*d}. Вычитаем: ${n} − ${k*d} = ${r}. Значит, ${k} и остаток ${r}.`}}; },
    () => { let d, k, g = 0; do { d = ri(2,6); k = Number([ri(1,d>4?1:d>2?2:4), ri(1,9), ri(1,9), ri(1,9)].join('')); } while(d*k>9999 && g++<200);
      if(d*k>9999){ d = 3; k = 2147; } const D = d*k;
      return {t:'num', q:`Rechne schriftlich auf Papier:\n${fmt(D)} : ${d}`, tr:{ru:`Раздели в столбик на бумаге: ${fmt(D)} : ${d}`}, a:k,
        hint:{de:'Beginne mit der ersten Ziffer links. Nach jedem Abziehen holst du genau EINE Ziffer herunter.', ru:'Начни с первой цифры слева. После каждого вычитания сноси ровно ОДНУ цифру.'},
        why:{de:`${divWalk(D,d)}\nErgebnis: ${fmt(k)}`, ru:`${divWalk(D,d,1)}\nОтвет: ${fmt(k)}`}}; },
    {t:'reveal', title:{de:'Zwei Fallen: 3.624 : 6', ru:'Две ловушки: 3.624 : 6'}, lines:[
      {de:'Die erste Ziffer 3 ist kleiner als 6. Nimm gleich ZWEI Ziffern: 36 : 6 = 6, Rest 0.', ru:'Первая цифра 3 меньше 6. Бери сразу ДВЕ цифры: 36 : 6 = 6, остаток 0.'},
      {de:'Hole die 2 herunter → 2. Die 6 passt nicht hinein: 2 : 6 = 0. Schreibe die 0 ins Ergebnis!', ru:'Сносим 2 → 2. Шестёрка не помещается: 2 : 6 = 0. Обязательно пиши 0 в ответ!'},
      {de:'Hole die 4 herunter → 24. 24 : 6 = 4, Rest 0.', ru:'Сносим 4 → 24. 24 : 6 = 4, остаток 0.'},
      {de:'Ergebnis: 604. Ohne die 0 käme 64 heraus – viel zu wenig, denn 3.600 : 6 ist schon 600.', ru:'Ответ: 604. Без нуля получилось бы 64 — слишком мало, ведь 3.600 : 6 уже 600.'}]},
    () => { const d = ri(3,8), h = ri(1,9), e = ri(1,9), k = h*100 + e, D = d*k;
      return {t:'mc', q:`Achte auf die Null im Ergebnis:\n${fmt(D)} : ${d} = ?`, tr:{ru:`Следи за нулём в ответе: ${fmt(D)} : ${d} = ?`},
        opts:[String(k), String(h*10+e), String(h*100+e*10), fmt(h*1000+e)], a:0,
        hint:{de:'Passt der Teiler nach dem Herunterholen nicht hinein, schreibst du eine 0 und holst die nächste Ziffer.', ru:'Если после сноса делитель не помещается, пишешь 0 и сносишь следующую цифру.'},
        why:{de:`${divWalk(D,d)}\nErgebnis: ${k}. Die 0 in der Mitte darf nicht fehlen.`, ru:`${divWalk(D,d,1)}\nОтвет: ${k}. Ноль в середине пропускать нельзя.`}}; },
    {t:'reveal', title:{de:'Mit Rest, Probe und zweistelliger Teiler', ru:'С остатком, проверка и двузначный делитель'}, lines:[
      {de:'59 : 7 = 8 Rest 3, denn 8 · 7 = 56 und 59 − 56 = 3.', ru:'59 : 7 = 8, остаток 3, потому что 8 · 7 = 56 и 59 − 56 = 3.'},
      {de:'Der Rest ist IMMER kleiner als der Teiler. Sonst würde der Teiler noch einmal hineinpassen.', ru:'Остаток ВСЕГДА меньше делителя. Иначе делитель поместился бы ещё раз.'},
      {de:'Probe: Ergebnis · Teiler + Rest = 8 · 7 + 3 = 59 ✔', ru:'Проверка: ответ · делитель + остаток = 8 · 7 + 3 = 59 ✔'},
      {de:'Zweistelliger Teiler, z. B. 890 : 12 – schreibe dir zuerst die Reihe auf: 12, 24, 36, 48, 60, 72, 84, 96, 108.', ru:'Двузначный делитель, например 890 : 12 — сначала выпиши ряд: 12, 24, 36, 48, 60, 72, 84, 96, 108.'},
      {de:'89 : 12 = 7 (84), Rest 5. Hole die 0 herunter → 50 : 12 = 4 (48), Rest 2. Ergebnis: 74 Rest 2.', ru:'89 : 12 = 7 (84), остаток 5. Сносим 0 → 50 : 12 = 4 (48), остаток 2. Ответ: 74, остаток 2.'}]},
    () => { const d = ri(4,9), r = pick([d-1, d, d+2, ri(1,d-2)]), ok = r<d;
      return {t:'tf', q:`Bei einer Division durch ${d} kann am Ende der Rest ${r} übrig bleiben.`, tr:{ru:`При делении на ${d} в конце может остаться остаток ${r}.`}, a:ok,
        why:{de:`Der Rest muss kleiner als der Teiler ${d} sein. ${ok ? `${r} ist kleiner – das ist möglich.` : `${r} ist nicht kleiner – die ${d} würde noch einmal hineinpassen.`}`,
             ru:`Остаток должен быть меньше делителя ${d}. ${ok ? `${r} меньше — так бывает.` : `${r} не меньше — ${d} поместилось бы ещё раз.`}`}}; },
    () => { const d = ri(3,9), k = ri(34,250), r = ri(1,d-1), D = d*k + r;
      return {t:'div', q:`Rechne schriftlich auf Papier:\n${fmt(D)} : ${d}\nSchreibe Ergebnis und Rest auf.`, tr:{ru:`Раздели в столбик на бумаге: ${fmt(D)} : ${d}. Запиши ответ и остаток (Rest).`}, a:{q:k, r},
        hint:{de:'Rechne wie immer. Was nach der letzten Ziffer übrig bleibt, ist der Rest. Mach am Ende die Probe.', ru:'Считай как обычно. То, что останется после последней цифры, — это остаток. В конце сделай проверку.'},
        why:{de:`${divWalk(D,d)}\nProbe: ${k} · ${d} + ${r} = ${fmt(D)} ✔`, ru:`${divWalk(D,d,1)}\nПроверка: ${k} · ${d} + ${r} = ${fmt(D)} ✔`}}; },
    () => { const k = ri(11,38), r = ri(1,11), D = 12*k + r;
      return {t:'div', q:`Ein Buch hat ${D} Seiten. Timur liest jeden Tag 12 Seiten.\nWie viele Tage liest er volle 12 Seiten (Ergebnis), und wie viele Seiten bleiben für den letzten Tag übrig (Rest)?`,
        tr:{ru:`В книге ${D} страниц. Тимур читает по 12 страниц в день. Сколько дней он читает по полных 12 страниц (ответ) и сколько страниц останется на последний день (остаток)?`}, a:{q:k, r},
        hint:{de:'Rechne die Seiten geteilt durch 12. Die 12er-Reihe hilft: 12, 24, 36, 48, 60, 72, 84, 96, 108.', ru:'Раздели страницы на 12. Поможет ряд: 12, 24, 36, 48, 60, 72, 84, 96, 108.'},
        why:{de:`${divWalk(D,12)}\nAlso ${k} volle Tage und ${r} Seiten Rest. Probe: ${k} · 12 + ${r} = ${D} ✔`, ru:`${divWalk(D,12,1)}\nЗначит, ${k} полных дней и ${r} стр. в остатке. Проверка: ${k} · 12 + ${r} = ${D} ✔`}}; },
  ],

  /* ---------- 8 Punkt vor Strich ---------- */
  orderOps: [
    {t:'say', ico:'🧮',
      de:`Stehen in einer Aufgabe mehrere Rechenzeichen, gibt es eine feste Reihenfolge. Punktrechnung (· und :) kommt VOR Strichrechnung (+ und −). Merkwort: KLA-PO-PU-STRI – KLAmmer, POtenz, PUnkt, STRIch.`,
      ru:`Если в примере несколько знаков, действует строгий порядок. Умножение и деление (Punktrechnung: · и :) выполняют РАНЬШЕ сложения и вычитания (Strichrechnung: + и −). Слово-подсказка: KLA-PO-PU-STRI — скобки, степень, «точка», «чёрточка».`},
    {t:'reveal', title:{de:'Punkt vor Strich: 6 + 4 · 5', ru:'Сначала умножение: 6 + 4 · 5'}, lines:[
      {de:'Suche zuerst die Punktrechnung: Das ist 4 · 5.', ru:'Сначала найди умножение или деление: это 4 · 5.'},
      {de:'Rechne sie aus: 4 · 5 = 20. Die 6 wartet so lange.', ru:'Вычисли его: 4 · 5 = 20. Шестёрка пока ждёт.'},
      {de:'Jetzt die Strichrechnung: 6 + 20 = 26.', ru:'Теперь сложение: 6 + 20 = 26.'},
      {de:'Falsch wäre es, einfach von links zu rechnen: 6 + 4 = 10 und 10 · 5 = 50.', ru:'Ошибкой было бы считать просто слева направо: 6 + 4 = 10 и 10 · 5 = 50.'}]},
    () => { const a = ri(11,40), b = ri(2,9), c = ri(2,9), d = ri(2,9), k = ri(0,3);
      const v = [[`${a} + [*${b} · ${c}]`, `${b} · ${c}`], [`[*${b} · ${c}] + ${d}`, `${b} · ${c}`], [`${a+9} − [*${b*c} : ${c}] + ${d}`, `${b*c} : ${c}`], [`${a} + ${d} + [*${b} · ${c}]`, `${b} · ${c}`]][k];
      return {t:'mark', q:'Tippe den Teil an, den du ZUERST ausrechnest.', tr:{ru:'Нажми на ту часть, которую нужно вычислить ПЕРВОЙ.'}, s:v[0],
        hint:{de:'Suche das Malzeichen · oder das Geteiltzeichen : – das ist die Punktrechnung.', ru:'Найди знак умножения · или деления : — это и есть Punktrechnung.'},
        why:{de:`Punkt vor Strich: Zuerst wird ${v[1]} gerechnet, erst danach Plus und Minus.`, ru:`Сначала умножение и деление: первым считаем ${v[1]}, и только потом плюс и минус.`}}; },
    () => { const a = ri(3,20), b = ri(2,9), c = ri(2,9), k = ri(0,2);
      const v = k===0 ? [`${a} + ${b} · ${c}`, a+b*c, `${b} · ${c} = ${b*c}`, `${a} + ${b*c} = ${a+b*c}`]
            : k===1 ? [`${b*c+a} − ${b} · ${c}`, a, `${b} · ${c} = ${b*c}`, `${b*c+a} − ${b*c} = ${a}`]
            :         [`${a} + ${b*c} : ${c}`, a+b, `${b*c} : ${c} = ${b}`, `${a} + ${b} = ${a+b}`];
      return {t:'num', q:`Rechne:\n${v[0]}`, tr:{ru:`Вычисли: ${v[0]}`}, a:v[1],
        hint:{de:'Welcher Teil ist die Punktrechnung? Rechne ihn zuerst aus und schreibe das Zwischenergebnis auf.', ru:'Какая часть — умножение или деление? Сначала вычисли её и запиши промежуточный результат.'},
        why:{de:`Zuerst ${v[2]}, dann ${v[3]}.`, ru:`Сначала ${v[2]}, потом ${v[3]}.`}}; },
    {t:'reveal', title:{de:'Klammern zuerst – und sonst von links', ru:'Сначала скобки — а иначе слева направо'}, lines:[
      {de:'(6 + 4) · 5: Eine Klammer wird immer ZUERST ausgerechnet: 6 + 4 = 10.', ru:'(6 + 4) · 5: скобку всегда вычисляют ПЕРВОЙ: 6 + 4 = 10.'},
      {de:'Dann 10 · 5 = 50. Ohne Klammer wäre es 26 – ein ganz anderes Ergebnis!', ru:'Потом 10 · 5 = 50. Без скобок было бы 26 — совсем другой ответ!'},
      {de:'Alles zusammen: 30 − (8 + 2) · 2 = 30 − 10 · 2 = 30 − 20 = 10.', ru:'Всё вместе: 30 − (8 + 2) · 2 = 30 − 10 · 2 = 30 − 20 = 10.'},
      {de:'Nur Plus und Minus (oder nur Mal und Geteilt)? Dann von LINKS nach RECHTS: 20 − 8 + 3 = 12 + 3 = 15.', ru:'Только плюс и минус (или только умножение и деление)? Тогда СЛЕВА НАПРАВО: 20 − 8 + 3 = 12 + 3 = 15.'}]},
    () => { let a, b, c, opts, g = 0;
      do { a = ri(2,9); b = ri(2,9); c = ri(2,6); opts = [String((a+b)*c), String(a+b*c), String(a*c+b), String(a+b+c)]; } while(new Set(opts).size<4 && g++<100);
      return {t:'mc', q:`Rechne:\n(${a} + ${b}) · ${c}`, tr:{ru:`Вычисли: (${a} + ${b}) · ${c}`}, opts, a:0,
        hint:{de:'Was steht in der Klammer? Rechne das zuerst aus.', ru:'Что стоит в скобках? Сначала вычисли это.'},
        why:{de:`Klammer zuerst: ${a} + ${b} = ${a+b}. Dann ${a+b} · ${c} = ${(a+b)*c}.`, ru:`Сначала скобка: ${a} + ${b} = ${a+b}. Потом ${a+b} · ${c} = ${(a+b)*c}.`}}; },
    {t:'order', q:'KLA-PO-PU-STRI: Was wird zuerst gerechnet, was zuletzt?', tr:{ru:'KLA-PO-PU-STRI: что вычисляют первым, а что последним?'},
      items:['Klammern','Potenzen (Hochzahlen)','Punktrechnung: · und :','Strichrechnung: + und −'],
      why:{de:'KLAmmer – POtenz – PUnkt – STRIch. Die Strichrechnung kommt immer zum Schluss.', ru:'Скобки – степень – умножение/деление – сложение/вычитание. Плюс и минус всегда в самом конце.'}},
    () => { const k = ri(0,1), a = ri(20,60), b = ri(5,19), c = ri(3,19), m = ri(2,9), n = ri(2,9), p = ri(2,6);
      const v = k ? [`${a} − ${b} + ${c}`, a-b+c, `${a} − ${b} = ${a-b}`, `${a-b} + ${c} = ${a-b+c}`] : [`${m*n} : ${m} · ${p}`, n*p, `${m*n} : ${m} = ${n}`, `${n} · ${p} = ${n*p}`];
      return {t:'num', q:`Rechne:\n${v[0]}`, tr:{ru:`Вычисли: ${v[0]}`}, a:v[1],
        hint:{de:'Hier gibt es nur eine Sorte Rechnung. In welcher Richtung rechnest du dann?', ru:'Здесь действия только одного вида. В каком направлении тогда считают?'},
        why:{de:`Nur ${k?'Strichrechnung':'Punktrechnung'} → von links nach rechts: ${v[2]}, dann ${v[3]}.`, ru:`Действия одной ступени → слева направо: ${v[2]}, потом ${v[3]}.`}}; },
    {t:'gap', s:'7 + 3 · (10 − 4) = 7 + 3 · {6} = 7 + {18} = {25}', extra:['60','21','30'],
      q:'Rechne Schritt für Schritt: erst die Klammer, dann Punkt vor Strich.', tr:{ru:'Считай по шагам: сначала скобка, потом умножение, потом сложение.'},
      hint:{de:'Erster Schritt: 10 − 4. Zweiter Schritt: 3 mal dieses Ergebnis. Erst ganz am Ende kommt + 7.', ru:'Первый шаг: 10 − 4. Второй шаг: 3 умножить на этот результат. И только в конце + 7.'},
      why:{de:'Klammer: 10 − 4 = 6. Punkt: 3 · 6 = 18. Strich: 7 + 18 = 25.', ru:'Скобка: 10 − 4 = 6. Умножение: 3 · 6 = 18. Сложение: 7 + 18 = 25.'}},
    () => { const f = ri(6,15), n = ri(3,8), p = ri(2,4);
      return {t:'num', q:`Timur kauft einen Füller für ${f} € und ${n} Hefte zu je ${p} €. Wie viel bezahlt er insgesamt?`, tr:{ru:`Тимур покупает ручку за ${f} € и ${n} тетрадей по ${p} € каждая. Сколько он заплатит всего?`}, a:f+n*p, unit:'€',
        hint:{de:`Schreibe einen Term auf: ${f} + ${n} · ${p}. Was rechnest du zuerst?`, ru:`Запиши выражение: ${f} + ${n} · ${p}. Что считают первым?`},
        why:{de:`Term: ${f} + ${n} · ${p}. Punkt vor Strich: ${n} · ${p} = ${n*p}, dann ${f} + ${n*p} = ${f+n*p} €.`, ru:`Выражение: ${f} + ${n} · ${p}. Сначала умножение: ${n} · ${p} = ${n*p}, потом ${f} + ${n*p} = ${f+n*p} €.`}}; },
  ],
});

Object.assign(COACH, {
  /* ---------- 9 Rechengesetze ---------- */
  mxRechengesetze: [
    {t:'say', ico:'🧠',
      de:`Mit drei Rechengesetzen machst du aus schweren Aufgaben leichte. Die wichtigste Regel dabei: Erst schauen, dann rechnen! Gibt es Zahlen, die gut zusammenpassen?`,
      ru:`С помощью трёх законов вычислений трудные примеры становятся лёгкими. Главное правило: сначала посмотри, потом считай! Есть ли числа, которые хорошо подходят друг к другу?`,
      ex:{de:`Vertauschungsgesetz: 3 + 9 = 9 + 3\nVerbindungsgesetz: (2 + 8) + 5 = 2 + (8 + 5)\nVerteilungsgesetz: 4 · (10 + 2) = 4 · 10 + 4 · 2`,
          ru:`Переместительный закон (Vertauschungsgesetz): 3 + 9 = 9 + 3\nСочетательный закон (Verbindungsgesetz): (2 + 8) + 5 = 2 + (8 + 5)\nРаспределительный закон (Verteilungsgesetz): 4 · (10 + 2) = 4 · 10 + 4 · 2`}},
    {t:'reveal', title:{de:'Vertauschen und verbinden: Partner suchen', ru:'Переставляем и группируем: ищем пары'}, lines:[
      {de:'Bei + und · darfst du die Zahlen vertauschen und Klammern setzen, wie du willst. Nutze das, um Partner zu finden!', ru:'При + и · числа можно переставлять и ставить скобки как угодно. Используй это, чтобы находить удобные пары!'},
      {de:'26 + 59 + 74: Die Partner 26 und 74 ergeben 100. Also (26 + 74) + 59 = 100 + 59 = 159.', ru:'26 + 59 + 74: пара 26 и 74 даёт 100. Значит, (26 + 74) + 59 = 100 + 59 = 159.'},
      {de:'Auch beim Malnehmen gibt es Partner: 2 · 5 = 10, 4 · 25 = 100, 8 · 125 = 1.000.', ru:'При умножении тоже есть пары: 2 · 5 = 10, 4 · 25 = 100, 8 · 125 = 1.000.'},
      {de:'25 · 19 · 4: Tausche die Plätze → (25 · 4) · 19 = 100 · 19 = 1.900.', ru:'25 · 19 · 4: меняем местами → (25 · 4) · 19 = 100 · 19 = 1.900.'},
      {de:'Achtung: Bei − und : gilt das NICHT. 20 : 4 = 5, aber 4 : 20 ist etwas ganz anderes.', ru:'Внимание: для − и : это НЕ работает. 20 : 4 = 5, а 4 : 20 — совсем другое.'}]},
    {t:'sort', q:'Sind das Partnerzahlen, die zusammen genau 100 ergeben?', tr:{ru:'Это числа-партнёры, которые вместе дают ровно 100?'},
      cats:['ergibt 100','ergibt nicht 100'], items:[['37 + 63',0],['45 + 55',0],['28 + 62',1],['81 + 19',0],['64 + 46',1],['12 + 88',0],['73 + 37',1],['56 + 44',0]]},
    () => { const T = pick([100,100,200,1000]); let x = ri(11,T-11); if(x%10===0) x += 3; const z = ri(23,97);
      return {t:'num', q:`Rechne geschickt im Kopf:\n${x} + ${z} + ${T-x}`, tr:{ru:`Посчитай в уме удобным способом: ${x} + ${z} + ${T-x}`}, a:T+z,
        hint:{de:'Zwei der drei Zahlen sind Partner und ergeben eine glatte Zahl. Welche?', ru:'Два из трёх чисел — пара и дают круглое число. Какие?'},
        why:{de:`Partner: ${x} + ${T-x} = ${fmt(T)}. Dann ${fmt(T)} + ${z} = ${fmt(T+z)}.`, ru:`Пара: ${x} + ${T-x} = ${fmt(T)}. Потом ${fmt(T)} + ${z} = ${fmt(T+z)}.`}}; },
    () => { const p = pick([[2,5],[4,25],[5,20],[8,125],[2,50]]), m = ri(13,49), t = p[0]*p[1];
      return {t:'num', q:`Rechne geschickt im Kopf:\n${p[0]} · ${m} · ${p[1]}`, tr:{ru:`Посчитай в уме удобным способом: ${p[0]} · ${m} · ${p[1]}`}, a:t*m,
        hint:{de:'Welche zwei Faktoren ergeben zusammen 10, 100 oder 1.000? Rechne die zuerst.', ru:'Какие два множителя вместе дают 10, 100 или 1.000? Сначала перемножь их.'},
        why:{de:`Partner: ${p[0]} · ${p[1]} = ${fmt(t)}. Dann ${fmt(t)} · ${m} = ${fmt(t*m)}.`, ru:`Пара: ${p[0]} · ${p[1]} = ${fmt(t)}. Потом ${fmt(t)} · ${m} = ${fmt(t*m)}.`}}; },
    {t:'mark', q:'Bei welchen Rechenzeichen darfst du die Zahlen vertauschen? Tippe sie an.', tr:{ru:'При каких знаках действий числа можно менять местами? Нажми на них.'},
      s:'[*+] [−] [*·] [:]',
      hint:{de:'Probiere es mit 8 und 2 aus: Ist 8 + 2 dasselbe wie 2 + 8? Und 8 − 2 dasselbe wie 2 − 8?', ru:'Проверь на 8 и 2: 8 + 2 — то же самое, что 2 + 8? А 8 − 2 — то же, что 2 − 8?'},
      why:{de:'Nur bei + und · ändert sich das Ergebnis nicht: 8 + 2 = 2 + 8 und 8 · 2 = 2 · 8. Bei − und : schon.', ru:'Только при + и · результат не меняется: 8 + 2 = 2 + 8 и 8 · 2 = 2 · 8. При − и : он меняется.'}},
    {t:'reveal', title:{de:'Verteilungsgesetz: zerlegen und ausklammern', ru:'Распределительный закон: раскладываем и выносим за скобки'}, lines:[
      {de:'Eine Klammer mit + oder − löst du auf, indem du JEDES Glied einzeln malnimmst.', ru:'Скобку с + или − раскрывают, умножая КАЖДОЕ слагаемое отдельно.'},
      {de:'8 · 103 = 8 · (100 + 3) = 8 · 100 + 8 · 3 = 800 + 24 = 824.', ru:'8 · 103 = 8 · (100 + 3) = 8 · 100 + 8 · 3 = 800 + 24 = 824.'},
      {de:'Mit Minus geht es genauso: 6 · 99 = 6 · (100 − 1) = 600 − 6 = 594.', ru:'С минусом точно так же: 6 · 99 = 6 · (100 − 1) = 600 − 6 = 594.'},
      {de:'Rückwärts heißt das Ausklammern: In 23 · 7 + 23 · 3 kommt die 23 in beiden Teilen vor.', ru:'В обратную сторону это называется вынесением за скобки (Ausklammern): в 23 · 7 + 23 · 3 число 23 есть в обеих частях.'},
      {de:'Also 23 · (7 + 3) = 23 · 10 = 230. Viel leichter als zwei Malaufgaben!', ru:'Значит, 23 · (7 + 3) = 23 · 10 = 230. Гораздо легче, чем два умножения!'}]},
    {t:'gap', s:'9 · 104 = 9 · {100} + 9 · {4} = {900} + 36 = {936}', extra:['10','940','90'],
      q:'Zerlege die 104 und rechne Schritt für Schritt.', tr:{ru:'Разложи 104 и считай по шагам.'},
      hint:{de:'104 = 100 + 4. Die 9 wird mit BEIDEN Teilen malgenommen.', ru:'104 = 100 + 4. Девятку умножают на ОБЕ части.'},
      why:{de:'9 · 104 = 9 · 100 + 9 · 4 = 900 + 36 = 936.', ru:'9 · 104 = 9 · 100 + 9 · 4 = 900 + 36 = 936.'}},
    () => { const k = ri(3,9), e = ri(1,4), up = ri(0,1)===1, n = up ? 100+e : 100-e, sg = up ? '+' : '−';
      return {t:'num', q:`Rechne geschickt im Kopf:\n${k} · ${n}`, tr:{ru:`Посчитай в уме удобным способом: ${k} · ${n}`}, a:k*n,
        hint:{de:`Zerlege ${n} in 100 ${sg} ${e}. Nimm beide Teile mal ${k}.`, ru:`Разложи ${n} на 100 ${sg} ${e}. Обе части умножь на ${k}.`},
        why:{de:`${k} · ${n} = ${k} · 100 ${sg} ${k} · ${e} = ${k*100} ${sg} ${k*e} = ${k*n}.`, ru:`${k} · ${n} = ${k} · 100 ${sg} ${k} · ${e} = ${k*100} ${sg} ${k*e} = ${k*n}.`}}; },
    () => { const m = ri(13,29), x = ri(2,8), y = 10-x;
      return {t:'num', q:`Für das Klassenfest bringt jedes der ${m} Kinder ${x} Brötchen und ${y} Brezeln mit. Wie viele Gebäckstücke sind das zusammen? Rechne geschickt.`,
        tr:{ru:`На праздник класса каждый из ${m} детей приносит ${x} булочек и ${y} кренделей. Сколько всего штук выпечки? Посчитай удобным способом.`}, a:m*10,
        hint:{de:'Wie viele Stücke bringt EIN Kind mit? Klammere die Anzahl der Kinder aus.', ru:'Сколько штук приносит ОДИН ребёнок? Вынеси число детей за скобки.'},
        why:{de:`${m} · ${x} + ${m} · ${y} = ${m} · (${x} + ${y}) = ${m} · 10 = ${m*10}.`, ru:`${m} · ${x} + ${m} · ${y} = ${m} · (${x} + ${y}) = ${m} · 10 = ${m*10}.`}}; },
  ],

  /* ---------- 10 Terme, Klammern & Variablen ---------- */
  mxTerme: [
    {t:'say', ico:'🔤',
      de:`Ein Term ist ein Rechenausdruck, zum Beispiel 4 · (3 + 5) oder 3 · x + 2. Jedes Ergebnis hat einen Namen – diese vier Fachwörter brauchst du ständig.`,
      ru:`Терм (Term) — это математическое выражение, например 4 · (3 + 5) или 3 · x + 2. У каждого результата есть название — эти четыре термина нужны постоянно.`,
      ex:{de:`Addition (+) → Summe\nSubtraktion (−) → Differenz\nMultiplikation (·) → Produkt\nDivision (:) → Quotient`,
          ru:`Сложение (+) → Summe (сумма)\nВычитание (−) → Differenz (разность)\nУмножение (·) → Produkt (произведение)\nДеление (:) → Quotient (частное)`}},
    {t:'sort', q:'Wie heißt dieser Term?', tr:{ru:'Как называется это выражение?'},
      cats:['Summe','Differenz','Produkt','Quotient'], items:[['14 + 9',0],['30 − 12',1],['6 · 7',2],['48 : 8',3],['100 − 1',1],['5 + 5',0],['9 · 9',2],['72 : 9',3]]},
    {t:'reveal', title:{de:'Reihenfolge und Name: 80 − (3 + 5) · 6', ru:'Порядок и название: 80 − (3 + 5) · 6'}, lines:[
      {de:'Zuerst die Klammer: 3 + 5 = 8. Jetzt steht da: 80 − 8 · 6.', ru:'Сначала скобка: 3 + 5 = 8. Теперь получилось: 80 − 8 · 6.'},
      {de:'Dann Punkt vor Strich: 8 · 6 = 48.', ru:'Потом умножение раньше вычитания: 8 · 6 = 48.'},
      {de:'Zum Schluss: 80 − 48 = 32. Merkwort KLAPS: KLammer, Potenz, Punkt, Strich.', ru:'В конце: 80 − 48 = 32. Слово-подсказка KLAPS: скобка, степень, «точка», «чёрточка».'},
      {de:'Wie heißt der Term? Die Rechnung, die du ZULETZT ausführst, entscheidet. Hier war es Minus → Differenz.', ru:'Как называется выражение? Решает действие, которое выполняют ПОСЛЕДНИМ. Здесь это минус → Differenz.'},
      {de:'Noch ein Beispiel: 5 · (2 + 7) → zuletzt wird malgenommen → Produkt.', ru:'Ещё пример: 5 · (2 + 7) → последним идёт умножение → Produkt.'}]},
    () => { const a = ri(2,9), b = ri(2,9), c = ri(2,9), d = ri(2,7), e = ri(5,40), k = ri(0,2);
      const v = k===0 ? [`${(a+b)*c+e} − (${a} + ${b}) · ${c}`, e, `${a} + ${b} = ${a+b}`, `${a+b} · ${c} = ${(a+b)*c}`, `${(a+b)*c+e} − ${(a+b)*c} = ${e}`]
            : k===1 ? [`(${a} + ${b}) · ${c} − ${d}`, (a+b)*c-d, `${a} + ${b} = ${a+b}`, `${a+b} · ${c} = ${(a+b)*c}`, `${(a+b)*c} − ${d} = ${(a+b)*c-d}`]
            :         [`${a} · (${b+c} − ${c}) + ${d}`, a*b+d, `${b+c} − ${c} = ${b}`, `${a} · ${b} = ${a*b}`, `${a*b} + ${d} = ${a*b+d}`];
      return {t:'num', q:`Rechne:\n${v[0]}`, tr:{ru:`Вычисли: ${v[0]}`}, a:v[1],
        hint:{de:'KLAPS: erst die Klammer, dann die Punktrechnung, zuletzt die Strichrechnung.', ru:'KLAPS: сначала скобка, потом умножение/деление, в конце сложение/вычитание.'},
        why:{de:`Klammer: ${v[2]}. Punkt: ${v[3]}. Strich: ${v[4]}.`, ru:`Скобка: ${v[2]}. Умножение: ${v[3]}. Сложение/вычитание: ${v[4]}.`}}; },
    () => { const a = ri(2,9), b = ri(2,9), c = ri(2,9), k = ri(0,3);
      const v = [[`${a} + ${b} · ${c}`, 'addiert', 'eine Summe', 'сложение'], [`${a*b+c} − ${a} · ${b}`, 'subtrahiert', 'eine Differenz', 'вычитание'],
                 [`(${a} + ${b}) · ${c}`, 'multipliziert', 'ein Produkt', 'умножение'], [`(${a*c} + ${b*c}) : ${c}`, 'dividiert', 'ein Quotient', 'деление']][k];
      return {t:'mc', q:`Wie heißt dieser Term? Überlege, was du ZULETZT rechnest.\n${v[0]}`, tr:{ru:`Как называется это выражение? Подумай, какое действие выполняют ПОСЛЕДНИМ: ${v[0]}`},
        opts:['Summe','Differenz','Produkt','Quotient'], a:k,
        hint:{de:'Rechne in Gedanken nach KLAPS. Welches Rechenzeichen bleibt bis ganz zum Schluss übrig?', ru:'Мысленно посчитай по правилу KLAPS. Какой знак остаётся на самый конец?'},
        why:{de:`Zuletzt wird ${v[1]}. Darum ist der Term ${v[2]}.`, ru:`Последнее действие — ${v[3]}. Поэтому это ${v[2].split(' ')[1]}.`}}; },
    {t:'reveal', title:{de:'Variablen: einsetzen und Texte übersetzen', ru:'Переменные: подставляем и переводим текст'}, lines:[
      {de:'Ein Buchstabe wie x ist ein Platzhalter für eine Zahl. Man nennt ihn Variable.', ru:'Буква вроде x заменяет какое-то число. Её называют переменной (Variable).'},
      {de:'4 · x + 3 für x = 6: Setze 6 ein → 4 · 6 + 3 = 24 + 3 = 27.', ru:'4 · x + 3 при x = 6: подставляем 6 → 4 · 6 + 3 = 24 + 3 = 27.'},
      {de:'Texte übersetzen: „das Doppelte von x“ → 2 · x · „x um 5 vermehrt“ → x + 5.', ru:'Переводим текст: «das Doppelte von x» (удвоенное x) → 2 · x · «x um 5 vermehrt» (x, увеличенное на 5) → x + 5.'},
      {de:'„x um 5 vermindert“ → x − 5 · „die Hälfte von x“ → x : 2.', ru:'«x um 5 vermindert» (x, уменьшенное на 5) → x − 5 · «die Hälfte von x» (половина x) → x : 2.'},
      {de:'Soll eine Summe malgenommen werden, braucht sie eine Klammer: „Multipliziere die Summe aus x und 2 mit 6“ → (x + 2) · 6.', ru:'Если умножить нужно сумму, ей нужны скобки: «Multipliziere die Summe aus x und 2 mit 6» → (x + 2) · 6.'}]},
    () => { const k = ri(2,9), m = ri(1,12), x = ri(2,9), w = ri(0,2);
      const v = w===0 ? [`${k} · x + ${m}`, k*x+m, `${k} · ${x} + ${m} = ${k*x} + ${m}`] : w===1 ? [`${k} · (x + ${m})`, k*(x+m), `${k} · (${x} + ${m}) = ${k} · ${x+m}`] : [`(x − 1) · ${k}`, (x-1)*k, `(${x} − 1) · ${k} = ${x-1} · ${k}`];
      return {t:'num', q:`Berechne den Term für x = ${x}:\n${v[0]}`, tr:{ru:`Найди значение выражения при x = ${x}: ${v[0]}`}, a:v[1],
        hint:{de:`Schreibe den Term noch einmal auf, aber mit ${x} statt x. Dann rechne nach KLAPS.`, ru:`Перепиши выражение, но вместо x поставь ${x}. Потом считай по правилу KLAPS.`},
        why:{de:`Einsetzen: ${v[2]} = ${v[1]}.`, ru:`Подставляем: ${v[2]} = ${v[1]}.`}}; },
    {t:'match', q:'Welcher Term passt zu welchem Text?', tr:{ru:'Какое выражение подходит к какому тексту? (Doppelte = удвоенное, vermehrt = увеличено, vermindert = уменьшено, Hälfte = половина, Dreifache = утроенное)'},
      pairs:[['das Doppelte von x','2 · x'],['x um 5 vermehrt','x + 5'],['x um 5 vermindert','x − 5'],['die Hälfte von x','x : 2'],['das Dreifache von x','3 · x']]},
    {t:'gap', s:'„Subtrahiere 2 von x und multipliziere das Ergebnis mit 5.“ → ( {x} {−} 2 ) {·} 5', extra:['+',':'],
      q:'Baue den Term zum Text.', tr:{ru:'Собери выражение по тексту: «Вычти 2 из x и умножь результат на 5».'},
      hint:{de:'Was zuerst gerechnet werden soll, kommt in die Klammer. „Subtrahiere 2 von x“ heißt: x steht vorne.', ru:'То, что нужно посчитать сначала, пишут в скобках. «Subtrahiere 2 von x» значит: x стоит первым.'},
      why:{de:'Erst die Differenz x − 2 (in der Klammer), dann mal 5: (x − 2) · 5. Ohne Klammer würde nur die 2 malgenommen.', ru:'Сначала разность x − 2 (в скобках), потом умножаем на 5: (x − 2) · 5. Без скобок умножилась бы только двойка.'}},
    {t:'reveal', title:{de:'Einfache Gleichungen: die Umkehraufgabe', ru:'Простые уравнения: обратное действие'}, lines:[
      {de:'x + 28 = 71: Welche Zahl plus 28 ergibt 71? Rechne rückwärts: x = 71 − 28 = 43.', ru:'x + 28 = 71: какое число плюс 28 даёт 71? Считаем в обратную сторону: x = 71 − 28 = 43.'},
      {de:'Probe: 43 + 28 = 71 ✔', ru:'Проверка: 43 + 28 = 71 ✔'},
      {de:'Bei Mal hilft Geteilt: 6 · x = 54 → x = 54 : 6 = 9.', ru:'Для умножения помогает деление: 6 · x = 54 → x = 54 : 6 = 9.'},
      {de:'Merke: Plus ↔ Minus und Mal ↔ Geteilt sind Umkehraufgaben.', ru:'Запомни: плюс ↔ минус и умножение ↔ деление — взаимно обратные действия.'}]},
    () => { const x = ri(6,40), k = ri(3,9), a = ri(12,59), w = ri(0,2);
      const v = w===0 ? [`Er multipliziert sie mit ${k} und erhält ${k*x}.`, `Он умножает его на ${k} и получает ${k*x}.`, `${k} · x = ${k*x}`, `x = ${k*x} : ${k} = ${x}`]
            : w===1 ? [`Er addiert ${a} und erhält ${x+a}.`, `Он прибавляет ${a} и получает ${x+a}.`, `x + ${a} = ${x+a}`, `x = ${x+a} − ${a} = ${x}`]
            :         [`Er subtrahiert ${a} und erhält ${x}.`, `Он вычитает ${a} и получает ${x}.`, `x − ${a} = ${x}`, `x = ${x} + ${a} = ${x+a}`];
      return {t:'num', q:`Timur denkt sich eine Zahl x. ${v[0]} Wie heißt seine Zahl?`, tr:{ru:`Тимур задумал число x. ${v[1]} Какое число он задумал?`}, a:w===2 ? x+a : x,
        hint:{de:'Schreibe zuerst eine Gleichung mit x auf. Löse sie dann mit der Umkehraufgabe.', ru:'Сначала запиши уравнение с x. Потом реши его обратным действием.'},
        why:{de:`Gleichung: ${v[2]}. Umkehraufgabe: ${v[3]}.`, ru:`Уравнение: ${v[2]}. Обратное действие: ${v[3]}.`}}; },
  ],
});

/* ---------- helpers: powers, digit sums, divisors, prime factors ---------- */
const sup = n => String(n).split('').map(d=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+d]).join('');            // sup(3) -> "³"
const qsum = n => String(n).split('').reduce((s,d)=>s + Number(d), 0);               // digit sum (Quersumme)
const divsOf = n => { const d = []; for(let i=1;i<=n;i++) if(n%i===0) d.push(i); return d; };
const gcdOf = (a,b) => b ? gcdOf(b, a%b) : a;
const pfOf = n => { const f = []; let p = 2; while(n>1){ if(n%p===0){ f.push(p); n /= p; } else p++; } return f; };

Object.assign(COACH, {
  /* ---------- 11 Potenzen & Quadratzahlen ---------- */
  mxPotenzen: [
    {t:'say', ico:'⚡',
      de:`Eine Potenz ist eine Abkürzung für eine Malkette mit lauter GLEICHEN Zahlen. Nach diesem Training kannst du Potenzen ausrechnen, kennst die Quadratzahlen und rechnest blitzschnell mit Zehnerpotenzen.`,
      ru:`Степень (Potenz) – это короткая запись цепочки умножения ОДИНАКОВЫХ чисел. После этой тренировки ты сможешь вычислять степени, будешь знать квадраты чисел и быстро считать со степенями десяти.`,
      ex:{de:`6 · 6 · 6 = 6³ (sprich: „6 hoch 3“)\n6 = Basis (Grundzahl) · 3 = Exponent (Hochzahl)\nDas Ergebnis 216 heißt Potenzwert.`,
          ru:`6 · 6 · 6 = 6³ (по-немецки: «6 hoch 3»)\n6 = основание (Basis) · 3 = показатель (Exponent)\nРезультат 216 – значение степени (Potenzwert).`}},
    {t:'reveal', title:{de:'So rechnest du 3⁴ aus', ru:'Как вычислить 3⁴'}, lines:[
      {de:'Die Hochzahl 4 sagt: Die Basis 3 steht 4-mal in der Malkette.', ru:'Показатель 4 говорит: основание 3 стоит в цепочке умножения 4 раза.'},
      {de:'Schreibe die Kette auf: 3⁴ = 3 · 3 · 3 · 3.', ru:'Запиши цепочку: 3⁴ = 3 · 3 · 3 · 3.'},
      {de:'Rechne Schritt für Schritt von links: 3 · 3 = 9, 9 · 3 = 27, 27 · 3 = 81.', ru:'Считай шаг за шагом слева: 3 · 3 = 9, 9 · 3 = 27, 27 · 3 = 81.'},
      {de:'Also 3⁴ = 81. Vorsicht, das ist der häufigste Fehler: 3⁴ ist NICHT 3 · 4 = 12!', ru:'Значит, 3⁴ = 81. Осторожно, это самая частая ошибка: 3⁴ – это НЕ 3 · 4 = 12!'}]},
    {t:'match', q:'Welche Malkette gehört zu welcher Potenz? Achte genau auf Basis und Hochzahl.', tr:{ru:'Какая цепочка умножения соответствует какой степени? Внимательно смотри на основание и показатель.'},
      pairs:[['2³','2 · 2 · 2'],['3²','3 · 3'],['5⁴','5 · 5 · 5 · 5'],['4⁵','4 · 4 · 4 · 4 · 4']],
      hint:{de:'Die große Zahl unten schreibst du hin. Die kleine Zahl oben zählt, wie oft.', ru:'Большое число внизу записываешь. Маленькое число сверху считает, сколько раз.'},
      why:{de:'Die Basis wird so oft hingeschrieben, wie die Hochzahl sagt. Darum ist 2³ = 8, aber 3² = 9 – vertauschen ändert das Ergebnis.', ru:'Основание записывают столько раз, сколько говорит показатель. Поэтому 2³ = 8, а 3² = 9 – если поменять местами, результат меняется.'}},
    () => { const [b,e] = pick([[2,5],[2,6],[3,3],[4,3],[5,3],[6,3],[3,5],[2,7]]), chain = Array(e).fill(b).join(' · '), st = [b];
      for(let i=1;i<e;i++) st.push(st[i-1]*b);
      return {t:'num', q:`Wie viel ist ${b}${sup(e)}? Schreibe zuerst die Malkette auf.`, tr:{ru:`Сколько будет ${b}${sup(e)}? Сначала запиши цепочку умножения.`}, a:st[e-1],
        hint:{de:`Schreibe die ${b} genau ${e}-mal hin und rechne von links nach rechts.`, ru:`Запиши ${b} ровно ${e} раз и считай слева направо.`},
        why:{de:`${b}${sup(e)} = ${chain}. Schritt für Schritt: ${st.join(' → ')}. Ergebnis: ${st[e-1]}.`, ru:`${b}${sup(e)} = ${chain}. Шаг за шагом: ${st.join(' → ')}. Ответ: ${st[e-1]}.`}}; },
    {t:'reveal', title:{de:'Quadratzahlen und Zehnerpotenzen', ru:'Квадраты чисел и степени десяти'}, lines:[
      {de:'Hoch 2 heißt auch „zum Quadrat“: 7² = 7 · 7 = 49. So viele Kästchen hat ein Quadrat mit 7 Kästchen Seitenlänge.', ru:'Степень 2 называют ещё «в квадрате» (zum Quadrat): 7² = 7 · 7 = 49. Столько клеточек в квадрате со стороной 7 клеточек.'},
      {de:'Die Quadratzahlen bis 12²: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144. Lerne sie auswendig!', ru:'Квадраты чисел до 12²: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144. Выучи их наизусть!'},
      {de:'Zehnerpotenzen sind ganz leicht: Die Hochzahl zählt die Nullen. 10⁴ = 10.000 – eine 1 mit 4 Nullen.', ru:'Степени десяти – это совсем просто: показатель считает нули. 10⁴ = 10.000 – единица и 4 нуля.'},
      {de:'Zwei Sonderfälle: 1 hoch irgendetwas bleibt 1 (1⁶ = 1). Jede Zahl hoch 1 ist sie selbst (8¹ = 8).', ru:'Два особых случая: 1 в любой степени остаётся 1 (1⁶ = 1). Любое число в степени 1 – это оно само (8¹ = 8).'}]},
    {t:'sort', q:'Ist das eine Quadratzahl, also eine Zahl mal sich selbst?', tr:{ru:'Это квадрат числа (Quadratzahl), то есть число, умноженное само на себя?'},
      cats:['Quadratzahl','keine Quadratzahl'], items:[['16',0],['49',0],['81',0],['144',0],['8',1],['27',1],['50',1],['12',1]]},
    () => { const e = ri(3,7), v = P10(e);
      return {t:'mc', q:`Welche Zahl ist 10${sup(e)}?`, tr:{ru:`Какое число равно 10${sup(e)}?`},
        opts:[fmt(v), fmt(v/10), fmt(v*10), String(10*e)], a:0,
        hint:{de:'Die Hochzahl verrät, wie viele Nullen hinter der 1 stehen.', ru:'Показатель подсказывает, сколько нулей стоит после единицы.'},
        why:{de:`10${sup(e)} ist eine 1 mit ${e} Nullen: ${fmt(v)}. (10 · ${e} = ${10*e} wäre der typische Fehler.)`, ru:`10${sup(e)} – это единица и ${e} нулей: ${fmt(v)}. (10 · ${e} = ${10*e} – типичная ошибка.)`}}; },
    {t:'reveal', title:{de:'Potenzen in Rechenaufgaben: 4 + 3 · 2³', ru:'Степени в примерах: 4 + 3 · 2³'}, lines:[
      {de:'Potenzen kommen gleich nach den Klammern dran – noch VOR Punkt und Strich.', ru:'Степени вычисляют сразу после скобок – ещё ДО умножения и сложения.'},
      {de:'Zuerst die Potenz: 2³ = 8. Jetzt steht da: 4 + 3 · 8.', ru:'Сначала степень: 2³ = 8. Теперь получилось: 4 + 3 · 8.'},
      {de:'Dann Punkt vor Strich: 3 · 8 = 24 und 4 + 24 = 28.', ru:'Потом умножение раньше сложения: 3 · 8 = 24 и 4 + 24 = 28.'},
      {de:'Die Hochzahl gehört nur zu der Zahl direkt darunter: In 3 · 2³ wird nur die 2 hoch 3 genommen, nicht die 3.', ru:'Показатель относится только к числу прямо под ним: в 3 · 2³ в степень 3 возводится только 2, а не 3.'},
      {de:'Steht eine Klammer davor, rechnest du sie zuerst: (1 + 2)² = 3² = 9.', ru:'Если есть скобка, сначала считай её: (1 + 2)² = 3² = 9.'}]},
    () => { const k = ri(0,2), b = ri(3,9), c = ri(2,b-1), d = ri(2,4), m = ri(2,9), a = ri(2,6), s = a+c;
      const v = k===0 ? [`${d} · ${b}² − ${m}`, d*b*b-m, `Potenz: ${b}² = ${b*b}. Punkt: ${d} · ${b*b} = ${d*b*b}. Strich: ${d*b*b} − ${m} = ${d*b*b-m}.`, `Степень: ${b}² = ${b*b}. Умножение: ${d} · ${b*b} = ${d*b*b}. Вычитание: ${d*b*b} − ${m} = ${d*b*b-m}.`]
              : k===1 ? [`${b}² − ${c}²`, b*b-c*c, `Erst beide Potenzen: ${b}² = ${b*b} und ${c}² = ${c*c}. Dann ${b*b} − ${c*c} = ${b*b-c*c}.`, `Сначала обе степени: ${b}² = ${b*b} и ${c}² = ${c*c}. Потом ${b*b} − ${c*c} = ${b*b-c*c}.`]
              :         [`(${a} + ${c})²`, s*s, `Klammer zuerst: ${a} + ${c} = ${s}. Dann die Potenz: ${s}² = ${s} · ${s} = ${s*s}.`, `Сначала скобка: ${a} + ${c} = ${s}. Потом степень: ${s}² = ${s} · ${s} = ${s*s}.`];
      return {t:'num', q:`Rechne:\n${v[0]}`, tr:{ru:`Вычисли: ${v[0]}`}, a:v[1],
        hint:{de:'Reihenfolge: Klammer – Potenz – Punkt – Strich. Was kommt hier zuerst dran?', ru:'Порядок: скобки – степень – умножение и деление – сложение и вычитание. Что здесь идёт первым?'},
        why:{de:v[2], ru:v[3]}}; },
    () => { const [b,d] = pick([[2,5],[2,6],[3,3],[3,4],[4,3],[5,3]]), st = [b]; for(let i=1;i<d;i++) st.push(st[i-1]*b);
      return {t:'num', q:`Am 1. Tag schickt Timur ein lustiges Foto an ${b} Freunde. Am 2. Tag schickt jeder von ihnen das Foto an ${b} neue Kinder weiter. So geht es jeden Tag weiter. Wie viele Kinder bekommen das Foto am ${d}. Tag neu?`,
        tr:{ru:`В 1-й день Тимур отправляет смешное фото ${b} друзьям. Во 2-й день каждый из них пересылает фото ${b} новым детям. И так каждый день. Сколько детей впервые получат фото в ${d}-й день?`}, a:st[d-1],
        hint:{de:`Tag 1: ${b} Kinder. Tag 2: Jedes davon schickt es an ${b} weiter → ${b} · ${b}. Wie geht es weiter? Welche Potenz ist das?`, ru:`День 1: ${b} детей. День 2: каждый пересылает ${b} детям → ${b} · ${b}. Что дальше? Какая это степень?`},
        why:{de:`Jeden Tag wird mal ${b} gerechnet: ${st.map((x,i)=>`Tag ${i+1}: ${x}`).join(' · ')}. Das ist ${b}${sup(d)} = ${st[d-1]}.`, ru:`Каждый день умножаем на ${b}: ${st.map((x,i)=>`день ${i+1}: ${x}`).join(' · ')}. Это ${b}${sup(d)} = ${st[d-1]}.`}}; },
  ],

  /* ---------- 12 Teilbarkeitsregeln ---------- */
  divisibility: [
    {t:'say', ico:'🔍',
      de:`„Teilbar“ heißt: Die Division geht ohne Rest auf. Mit ein paar Regeln siehst du einer Zahl sofort an, ob sie durch 2, 5, 10, 3 oder 9 teilbar ist – ganz ohne zu dividieren.`,
      ru:`«Делится» (teilbar) значит: деление выполняется без остатка. С помощью нескольких правил ты сразу увидишь, делится ли число на 2, 5, 10, 3 или 9 – совсем без деления.`,
      ex:{de:`42 : 6 = 7 → 42 ist durch 6 teilbar.\n43 : 6 = 7 Rest 1 → 43 ist nicht durch 6 teilbar.`, ru:`42 : 6 = 7 → 42 делится на 6.\n43 : 6 = 7, остаток 1 → 43 не делится на 6.`}},
    {t:'reveal', title:{de:'Die letzte Ziffer verrät es: 2, 5 und 10', ru:'Всё видно по последней цифре: 2, 5 и 10'}, lines:[
      {de:'Durch 10: Die letzte Ziffer ist eine 0. Beispiel: 6.370.', ru:'На 10: последняя цифра – 0. Пример: 6.370.'},
      {de:'Durch 5: Die letzte Ziffer ist 0 oder 5. Beispiele: 6.370 und 845.', ru:'На 5: последняя цифра 0 или 5. Примеры: 6.370 и 845.'},
      {de:'Durch 2: Die letzte Ziffer ist gerade, also 0, 2, 4, 6 oder 8. Beispiel: 5.918.', ru:'На 2: последняя цифра чётная, то есть 0, 2, 4, 6 или 8. Пример: 5.918.'},
      {de:'Warum reicht die letzte Ziffer? Zehner, Hunderter und Tausender sind immer durch 2, 5 und 10 teilbar. Es kommt nur auf die Einer an.', ru:'Почему достаточно последней цифры? Десятки, сотни и тысячи всегда делятся на 2, 5 и 10. Всё зависит только от единиц.'}]},
    {t:'sort', q:'Schau nur auf die letzte Ziffer. In welchen Korb gehört die Zahl?', tr:{ru:'Смотри только на последнюю цифру. В какую корзину попадает число? (durch 10 teilbar = делится на 10, aber nicht = но не, nicht durch 5 teilbar = не делится на 5)'},
      cats:['durch 10 teilbar','durch 5, aber nicht durch 10','nicht durch 5 teilbar'],
      items:[['470',0],['1.200',0],['6.080',0],['905',1],['75',1],['3.335',1],['512',2],['1.051',2],['78',2]]},
    {t:'reveal', title:{de:'Die Quersumme: Regeln für 3 und 9', ru:'Сумма цифр: правила для 3 и 9'}, lines:[
      {de:'Die Quersumme ist die Summe aller Ziffern. Quersumme von 5.274: 5 + 2 + 7 + 4 = 18.', ru:'Сумма цифр (Quersumme) – это сумма всех цифр числа. Сумма цифр 5.274: 5 + 2 + 7 + 4 = 18.'},
      {de:'Durch 3: Die Quersumme ist durch 3 teilbar. 18 ist durch 3 teilbar → 5.274 auch.', ru:'На 3: сумма цифр делится на 3. 18 делится на 3 → значит, 5.274 тоже.'},
      {de:'Durch 9: Die Quersumme ist durch 9 teilbar. 18 ist durch 9 teilbar → 5.274 auch (5.274 : 9 = 586).', ru:'На 9: сумма цифр делится на 9. 18 делится на 9 → значит, 5.274 тоже (5.274 : 9 = 586).'},
      {de:'Gegenbeispiel 2.461: 2 + 4 + 6 + 1 = 13. 13 ist nicht durch 3 teilbar → 2.461 auch nicht.', ru:'Обратный пример 2.461: 2 + 4 + 6 + 1 = 13. 13 не делится на 3 → значит, 2.461 тоже не делится.'},
      {de:'Achtung: Bei 3 und 9 hilft die letzte Ziffer NICHT. 24 und 27 enden verschieden und sind trotzdem beide durch 3 teilbar.', ru:'Внимание: для 3 и 9 последняя цифра НЕ помогает. 24 и 27 оканчиваются по-разному, но оба делятся на 3.'}]},
    () => { const n = ri(1000,99999), ds = String(n).split('');
      return {t:'num', q:`Berechne die Quersumme von ${fmt(n)}.`, tr:{ru:`Найди сумму цифр (Quersumme) числа ${fmt(n)}.`}, a:qsum(n),
        hint:{de:'Addiere alle Ziffern einzeln. Der Punkt zwischen den Ziffern zählt nicht mit.', ru:'Сложи все цифры по отдельности. Точка между цифрами не считается.'},
        why:{de:`${ds.join(' + ')} = ${qsum(n)}.`, ru:`${ds.join(' + ')} = ${qsum(n)}.`}}; },
    () => { const yes = new Set(), no = new Set(); let g = 0;
      while((yes.size<4 || no.size<4) && g++<500){ const n = ri(100,999); if(n%3===0){ if(yes.size<4) yes.add(n); } else if(no.size<4) no.add(n); }
      const all = shuf([...yes, ...no]), hit = all.filter(n=>n%3===0);
      return {t:'mark', q:'Tippe alle Zahlen an, die durch 3 teilbar sind. Bilde dazu im Kopf die Quersumme.', tr:{ru:'Нажми на все числа, которые делятся на 3. Для этого посчитай в уме сумму цифр.'},
        s: all.map(n=> n%3===0 ? `[*${n}]` : String(n)).join(' '),
        hint:{de:'Bilde bei jeder Zahl die Quersumme. Liegt sie in der 3er-Reihe (3, 6, 9, 12, 15 …)?', ru:'Посчитай у каждого числа сумму цифр. Есть ли она в ряду 3 (3, 6, 9, 12, 15 …)?'},
        why:{de:`Durch 3 teilbar: ${hit.map(n=>`${n} (Quersumme ${qsum(n)})`).join(', ')}. Bei den anderen ist die Quersumme nicht durch 3 teilbar.`, ru:`Делятся на 3: ${hit.map(n=>`${n} (сумма цифр ${qsum(n)})`).join(', ')}. У остальных сумма цифр на 3 не делится.`}}; },
    {t:'gap', s:'Durch 2 teilbar: Die letzte Ziffer ist {gerade}. Durch 5 teilbar: Die letzte Ziffer ist 0 oder {5}. Durch 3 und durch 9: Ich prüfe die {Quersumme}.', extra:['ungerade','2','erste Ziffer'],
      q:'Fülle den Merkzettel aus.', tr:{ru:'Заполни памятку. (gerade = чётная, ungerade = нечётная, Quersumme = сумма цифр, erste Ziffer = первая цифра)'},
      hint:{de:'Für 2, 5 und 10 schaust du auf das Ende der Zahl. Für 3 und 9 brauchst du alle Ziffern.', ru:'Для 2, 5 и 10 смотришь на конец числа. Для 3 и 9 нужны все цифры.'},
      why:{de:'Gerade Endziffer → durch 2. Endziffer 0 oder 5 → durch 5. Quersumme durch 3 (oder 9) teilbar → die Zahl auch.', ru:'Чётная последняя цифра → делится на 2. Последняя цифра 0 или 5 → делится на 5. Сумма цифр делится на 3 (или 9) → число тоже.'}},
    {t:'tf', q:'Jede Zahl, die durch 9 teilbar ist, ist auch durch 3 teilbar.', tr:{ru:'Каждое число, которое делится на 9, делится и на 3.'}, a:true,
      hint:{de:'Probiere es mit 9, 18, 27 und 36 aus. Was ist 9 : 3?', ru:'Проверь на 9, 18, 27 и 36. Сколько будет 9 : 3?'},
      why:{de:'9 = 3 · 3. Passt die 9 in eine Zahl, dann passt auch die 3 hinein. Umgekehrt stimmt es nicht: 12 ist durch 3 teilbar, aber nicht durch 9.', ru:'9 = 3 · 3. Если число делится на 9, оно делится и на 3. Наоборот – неверно: 12 делится на 3, но не на 9.'}},
    () => { let a, b, c, d, g = 0; do { a = ri(1,9); b = ri(0,9); c = ri(0,9); d = (9 - (a+b+c)%9) % 9; } while(d===0 && g++<50);
      if(d===0){ a = 4; b = 3; c = 8; d = 3; }
      const s = a+b+c, tr3 = [d-6,d-3,d+3,d+6].filter(x=>x>=0 && x<=9), rest = shuf([0,1,2,3,4,5,6,7,8,9].filter(x=>x!==d && !tr3.includes(x)));
      const opts = [d].concat(shuf(tr3).slice(0,2), rest).slice(0,4).map(String);
      return {t:'mc', q:`Auf Timurs Heft ist ein Tintenklecks über einer Ziffer: ${a}.▢${b}${c}\nDie Zahl ist durch 9 teilbar. Welche Ziffer steht unter dem Klecks?`,
        tr:{ru:`В тетради Тимура клякса закрыла одну цифру: ${a}.▢${b}${c}. Число делится на 9. Какая цифра под кляксой?`}, opts, a:0,
        hint:{de:'Bilde die Quersumme der sichtbaren Ziffern. Wie viel fehlt bis zur nächsten Zahl der 9er-Reihe?', ru:'Посчитай сумму видимых цифр. Сколько не хватает до следующего числа из ряда 9?'},
        why:{de:`${a} + ${b} + ${c} = ${s}. Die nächste Zahl der 9er-Reihe ist ${s+d}, es fehlt also ${d}. Probe: ${a}.${d}${b}${c} hat die Quersumme ${s+d}.`, ru:`${a} + ${b} + ${c} = ${s}. Следующее число из ряда 9 – это ${s+d}, значит, не хватает ${d}. Проверка: у ${a}.${d}${b}${c} сумма цифр ${s+d}.`}}; },
    () => { let n, g = 0; do { n = ri(34,333)*3; } while((n%2===0 || n%5===0) && g++<100); if(n%2===0 || n%5===0) n = 471;
      return {t:'mc', q:`Timur hat ${n} Bonbons. Er will sie in gleich volle Tüten packen, und kein Bonbon soll übrig bleiben. Wie viele Tüten kann er dafür nehmen?`,
        tr:{ru:`У Тимура ${n} конфет. Он хочет разложить их по одинаково полным пакетам так, чтобы не осталось ни одной лишней конфеты. Сколько пакетов он может для этого взять?`},
        opts:['3 Tüten','2 Tüten','5 Tüten','10 Tüten'], a:0,
        hint:{de:'Prüfe jede Möglichkeit mit einer Regel: letzte Ziffer für 2, 5 und 10, Quersumme für 3.', ru:'Проверь каждый вариант по правилу: последняя цифра для 2, 5 и 10, сумма цифр для 3.'},
        why:{de:`Quersumme von ${n}: ${String(n).split('').join(' + ')} = ${qsum(n)} → durch 3 teilbar, in jede Tüte kommen ${n/3} Bonbons. Die letzte Ziffer ${n%10} ist ungerade und weder 0 noch 5 → nicht durch 2, 5 oder 10 teilbar.`, ru:`Сумма цифр ${n}: ${String(n).split('').join(' + ')} = ${qsum(n)} → делится на 3, в каждый пакет попадёт ${n/3} конфет. Последняя цифра ${n%10} нечётная и не 0 и не 5 → на 2, 5 и 10 не делится.`}}; },
  ],
});

Object.assign(COACH, {
  /* ---------- 13 Teiler, Vielfache, Primzahlen ---------- */
  mxPrim: [
    {t:'say', ico:'🧱',
      de:`Primzahlen sind die Bausteine aller Zahlen. Nach diesem Training findest du alle Teiler einer Zahl, erkennst Primzahlen und zerlegst Zahlen in Primfaktoren.`,
      ru:`Простые числа (Primzahlen) – это «кирпичики» всех чисел. После этой тренировки ты сможешь находить все делители числа, узнавать простые числа и раскладывать числа на простые множители.`,
      ex:{de:`Teiler von 18: 1, 2, 3, 6, 9, 18\nVielfache von 18: 18, 36, 54, 72 …`, ru:`Делители (Teiler) 18: 1, 2, 3, 6, 9, 18\nКратные (Vielfache) 18: 18, 36, 54, 72 …`}},
    {t:'reveal', title:{de:'Teiler und Vielfache', ru:'Делители и кратные'}, lines:[
      {de:'Ein Teiler passt ohne Rest in die Zahl. Teiler findest du in Paaren: 18 = 1 · 18 = 2 · 9 = 3 · 6.', ru:'Делитель (Teiler) укладывается в число без остатка. Делители удобно искать парами: 18 = 1 · 18 = 2 · 9 = 3 · 6.'},
      {de:'Also hat 18 die Teiler 1, 2, 3, 6, 9 und 18. Wenn sich die Paare treffen, bist du fertig.', ru:'Значит, у 18 делители 1, 2, 3, 6, 9 и 18. Когда пары «встретились», можно остановиться.'},
      {de:'Vielfache bekommst du mit der Einmaleins-Reihe: 9, 18, 27, 36 … Das 4. Vielfache von 9 ist 4 · 9 = 36.', ru:'Кратные (Vielfache) получаешь по таблице умножения: 9, 18, 27, 36 … Четвёртое кратное 9 – это 4 · 9 = 36.'},
      {de:'Jede Zahl hat nur wenige Teiler, aber unendlich viele Vielfache.', ru:'У каждого числа немного делителей, но бесконечно много кратных.'}]},
    () => { const n = pick([24,30,36,40,48,60]), ds = divsOf(n), pairs = ds.filter(d=>d*d<=n).map(d=>`${d} · ${n/d}`);
      return {t:'mark', q:`Tippe alle Zahlen an, die Teiler von ${n} sind.`, tr:{ru:`Нажми на все числа, которые являются делителями ${n}.`},
        s: Array.from({length:12}, (_,i)=>i+1).map(k=> n%k===0 ? `[*${k}]` : String(k)).join(' '),
        hint:{de:`Suche Malaufgaben mit dem Ergebnis ${n}. Vergiss die 1 nicht!`, ru:`Ищи примеры на умножение с результатом ${n}. Не забудь про 1!`},
        why:{de:`${n} = ${pairs.join(' = ')}. Teiler bis 12: ${ds.filter(d=>d<=12).join(', ')}.`, ru:`${n} = ${pairs.join(' = ')}. Делители до 12: ${ds.filter(d=>d<=12).join(', ')}.`}}; },
    {t:'reveal', title:{de:'Was ist eine Primzahl?', ru:'Что такое простое число?'}, lines:[
      {de:'Eine Primzahl hat GENAU zwei Teiler: die 1 und sich selbst. 13 ist eine Primzahl, denn 13 = 1 · 13 und sonst nichts.', ru:'У простого числа (Primzahl) РОВНО два делителя: 1 и само число. 13 – простое, потому что 13 = 1 · 13 и больше никак.'},
      {de:'15 ist keine Primzahl: 15 = 3 · 5. Sie hat vier Teiler.', ru:'15 – не простое число: 15 = 3 · 5. У него четыре делителя.'},
      {de:'Die 1 ist keine Primzahl, denn sie hat nur einen Teiler. Die 2 ist die einzige gerade Primzahl.', ru:'1 – не простое число, потому что у неё только один делитель. 2 – единственное чётное простое число.'},
      {de:'Die Primzahlen bis 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.', ru:'Простые числа до 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.'},
      {de:'Test bei Zahlen bis 100: Prüfe nur 2, 3, 5 und 7. Passt keine davon, ist die Zahl eine Primzahl. Beispiel: 77 = 7 · 11 → keine Primzahl.', ru:'Проверка для чисел до 100: проверь только 2, 3, 5 и 7. Если ни одно не подходит, число простое. Пример: 77 = 7 · 11 → не простое.'}]},
    {t:'sort', q:'Primzahl oder nicht? Prüfe mit 2, 3, 5 und 7.', tr:{ru:'Простое число или нет? Проверь делением на 2, 3, 5 и 7. (Primzahl = простое число, keine Primzahl = не простое число)'},
      cats:['Primzahl','keine Primzahl'], items:[['2',0],['17',0],['29',0],['41',0],['1',1],['21',1],['27',1],['39',1],['49',1]]},
    {t:'mc', q:'Lina sagt: „57 ist eine Primzahl.“ Hat sie recht?', tr:{ru:'Лина говорит: «57 – простое число». Она права?'},
      opts:['Nein, denn 57 = 3 · 19.','Ja, denn 57 ist ungerade.','Ja, denn 57 ist nicht durch 2 und nicht durch 5 teilbar.','Nein, denn 57 = 7 · 8.'], a:0,
      hint:{de:'Denk an die Quersummen-Regel für 3.', ru:'Вспомни правило суммы цифр для деления на 3.'},
      why:{de:'Quersumme 5 + 7 = 12 → 57 ist durch 3 teilbar: 57 : 3 = 19. Also hat 57 die Teiler 1, 3, 19 und 57 – mehr als zwei. Ungerade allein reicht nicht! (Und 7 · 8 = 56.)', ru:'Сумма цифр 5 + 7 = 12 → 57 делится на 3: 57 : 3 = 19. Значит, у 57 делители 1, 3, 19 и 57 – больше двух. Одной нечётности мало! (А 7 · 8 = 56.)'}},
    {t:'reveal', title:{de:'Primfaktorzerlegung von 84', ru:'Разложение 84 на простые множители'}, lines:[
      {de:'Ziel: Die Zahl als Malkette schreiben, in der NUR Primzahlen stehen.', ru:'Цель: записать число в виде произведения, в котором стоят ТОЛЬКО простые числа.'},
      {de:'Teile immer durch die kleinste Primzahl, die passt: 84 : 2 = 42 und 42 : 2 = 21.', ru:'Всегда дели на наименьшее подходящее простое число: 84 : 2 = 42 и 42 : 2 = 21.'},
      {de:'21 ist ungerade, also weiter mit 3: 21 : 3 = 7. Die 7 ist eine Primzahl – fertig.', ru:'21 нечётное, значит, дальше пробуем 3: 21 : 3 = 7. 7 – простое число, готово.'},
      {de:'Ergebnis: 84 = 2 · 2 · 3 · 7. Probe: 4 · 21 = 84.', ru:'Результат: 84 = 2 · 2 · 3 · 7. Проверка: 4 · 21 = 84.'},
      {de:'84 = 4 · 21 ist KEINE Primfaktorzerlegung, denn 4 und 21 sind keine Primzahlen.', ru:'84 = 4 · 21 – это НЕ разложение на простые множители, потому что 4 и 21 не простые.'}]},
    () => { const base = pick([[2,2,3],[2,3,3],[2,2,5],[2,3,5],[2,2,2,3],[3,5],[2,5,5],[3,3,5]]), big = Math.max(...base),
          last = pick([5,7,11].filter(p=>p>=big)), n = base.reduce((m,f)=>m*f, 1) * last, st = [n];
      base.forEach(f=>st.push(st[st.length-1]/f));
      return {t:'num', q:`Timur zerlegt ${n} in Primfaktoren. Ein Faktor ist verwischt:\n${n} = ${base.join(' · ')} · ▢\nWelche Primzahl fehlt?`,
        tr:{ru:`Тимур раскладывает ${n} на простые множители. Один множитель стёрся: ${n} = ${base.join(' · ')} · ▢. Какое простое число пропущено?`}, a:last,
        hint:{de:`Teile ${n} nacheinander durch die Faktoren, die du siehst.`, ru:`Дели ${n} по очереди на множители, которые видишь.`},
        why:{de:`${base.map((f,i)=>`${st[i]} : ${f} = ${st[i+1]}`).join(', ')}. Es fehlt die Primzahl ${last}.`, ru:`${base.map((f,i)=>`${st[i]} : ${f} = ${st[i+1]}`).join(', ')}. Пропущено простое число ${last}.`}}; },
    {t:'order', q:'Bringe die Primfaktorzerlegung von 90 in die richtige Reihenfolge.', tr:{ru:'Расставь шаги разложения 90 на простые множители в правильном порядке.'},
      items:['90 : 2 = 45','45 : 3 = 15','15 : 3 = 5','5 ist eine Primzahl – fertig!','90 = 2 · 3 · 3 · 5'],
      hint:{de:'Beginne mit der kleinsten Primzahl, die in 90 passt. Das Ergebnis schreibst du ganz am Ende auf.', ru:'Начни с наименьшего простого числа, на которое делится 90. Результат записываешь в самом конце.'}},
    () => { const n = pick([23,29,31,37,41,43,47,53]);
      return {t:'mc', q:`Für das Schulfest sollen ${n} Stühle in gleich langen Reihen stehen: mindestens 2 Reihen und in jeder Reihe mindestens 2 Stühle. Was stimmt?`,
        tr:{ru:`К школьному празднику ${n} стульев нужно расставить рядами одинаковой длины: минимум 2 ряда и минимум 2 стула в каждом ряду. Что верно?`},
        opts:[`Das geht nicht, denn ${n} ist eine Primzahl.`, 'Das geht mit 2 Reihen.', 'Das geht mit 3 Reihen.', 'Das geht mit 5 Reihen.'], a:0,
        hint:{de:`Die Anzahl der Reihen muss ein Teiler von ${n} sein. Welche Teiler hat ${n}?`, ru:`Число рядов должно быть делителем ${n}. Какие делители у ${n}?`},
        why:{de:`${n} hat nur die Teiler 1 und ${n}. Es geht also nur 1 Reihe mit ${n} Stühlen oder ${n} Reihen mit je 1 Stuhl. Mit einem Stuhl mehr ginge es: ${n+1} = 2 · ${(n+1)/2}.`, ru:`У ${n} только делители 1 и ${n}. Значит, можно только 1 ряд из ${n} стульев или ${n} рядов по 1 стулу. С одним стулом больше получилось бы: ${n+1} = 2 · ${(n+1)/2}.`}}; },
  ],

  /* ---------- 14 ggT und kgV ---------- */
  mxGgtKgv: [
    {t:'say', ico:'🤝',
      de:`Zwei Zahlen haben gemeinsame Teiler und gemeinsame Vielfache. Nach diesem Training findest du den größten gemeinsamen Teiler (ggT) und das kleinste gemeinsame Vielfache (kgV) – und weißt, welches von beiden eine Sachaufgabe braucht.`,
      ru:`У двух чисел есть общие делители и общие кратные. После этой тренировки ты сможешь находить наибольший общий делитель (ggT = НОД) и наименьшее общее кратное (kgV = НОК) – и поймёшь, что из них нужно в текстовой задаче.`,
      ex:{de:`Teiler von 12: 1, 2, 3, 4, 6, 12\nTeiler von 18: 1, 2, 3, 6, 9, 18\nGemeinsam: 1, 2, 3, 6 → ggT(12, 18) = 6`, ru:`Делители 12: 1, 2, 3, 4, 6, 12\nДелители 18: 1, 2, 3, 6, 9, 18\nОбщие: 1, 2, 3, 6 → ggT(12, 18) = 6`}},
    {t:'reveal', title:{de:'Den ggT finden: ggT(20, 30)', ru:'Как найти НОД: ggT(20, 30)'}, lines:[
      {de:'Schreibe alle Teiler der ersten Zahl auf: 20 → 1, 2, 4, 5, 10, 20.', ru:'Выпиши все делители первого числа: 20 → 1, 2, 4, 5, 10, 20.'},
      {de:'Dann alle Teiler der zweiten Zahl: 30 → 1, 2, 3, 5, 6, 10, 15, 30.', ru:'Потом все делители второго числа: 30 → 1, 2, 3, 5, 6, 10, 15, 30.'},
      {de:'Kreise die Teiler ein, die in beiden Listen stehen: 1, 2, 5, 10.', ru:'Обведи делители, которые есть в обоих списках: 1, 2, 5, 10.'},
      {de:'Der größte davon ist der ggT: ggT(20, 30) = 10.', ru:'Самый большой из них – это НОД: ggT(20, 30) = 10.'}]},
    () => { const [a,b] = pick([[12,16],[18,24],[20,35],[24,40],[27,36],[30,45],[16,40],[28,42],[36,48],[42,56]]), g = gcdOf(a,b),
          da = divsOf(a), db = divsOf(b), com = da.filter(d=>b%d===0);
      return {t:'num', q:`Welche Zahl ist die größte, die sowohl ${a} als auch ${b} ohne Rest teilt?`, tr:{ru:`Какое самое большое число делит без остатка и ${a}, и ${b}?`}, a:g,
        hint:{de:'Schreibe beide Teilerlisten auf und suche die größte Zahl, die in beiden steht.', ru:'Выпиши оба списка делителей и найди самое большое число, которое есть в обоих.'},
        why:{de:`Teiler von ${a}: ${da.join(', ')}. Teiler von ${b}: ${db.join(', ')}. Gemeinsam: ${com.join(', ')}. Also ggT(${a}, ${b}) = ${g}.`, ru:`Делители ${a}: ${da.join(', ')}. Делители ${b}: ${db.join(', ')}. Общие: ${com.join(', ')}. Значит, ggT(${a}, ${b}) = ${g}.`}}; },
    {t:'reveal', title:{de:'Das kgV finden: kgV(6, 10)', ru:'Как найти НОК: kgV(6, 10)'}, lines:[
      {de:'Nimm die größere Zahl und gehe ihre Reihe entlang: 10, 20, 30, 40 …', ru:'Возьми большее число и иди по его ряду: 10, 20, 30, 40 …'},
      {de:'Prüfe bei jeder Zahl: Passt die kleinere Zahl 6 hinein? 10 nein, 20 nein, 30 ja!', ru:'Проверяй каждое число: делится ли оно на меньшее число 6? 10 – нет, 20 – нет, 30 – да!'},
      {de:'Die erste Zahl, die in beiden Reihen steht, ist das kgV: kgV(6, 10) = 30.', ru:'Первое число, которое есть в обоих рядах, – это НОК: kgV(6, 10) = 30.'},
      {de:'So sparst du Arbeit: Mit der größeren Zahl kommst du schneller voran.', ru:'Так ты экономишь силы: с большим числом продвигаешься быстрее.'}]},
    () => { const [a,b] = pick([[4,6],[6,9],[8,12],[6,10],[9,12],[10,15],[12,18],[8,10],[6,14],[4,10]]), l = a*b/gcdOf(a,b), row = [];
      for(let m=b; m<=l; m+=b) row.push(m);
      return {t:'num', q:`Gehe die ${b}er-Reihe entlang. Welche Zahl ist die erste, die auch in der ${a}er-Reihe steht?`, tr:{ru:`Иди по ряду кратных ${b}. Какое первое число встречается и в ряду кратных ${a}?`}, a:l,
        hint:{de:`${b}, ${2*b}, ${3*b} … Prüfe jedes Mal: Ist die Zahl durch ${a} teilbar?`, ru:`${b}, ${2*b}, ${3*b} … Каждый раз проверяй: делится ли число на ${a}?`},
        why:{de:`${b}er-Reihe: ${row.join(', ')}. ${l} ist als erste auch durch ${a} teilbar (${l} : ${a} = ${l/a}). Also kgV(${a}, ${b}) = ${l}.`, ru:`Ряд ${b}: ${row.join(', ')}. ${l} – первое число, которое делится и на ${a} (${l} : ${a} = ${l/a}). Значит, kgV(${a}, ${b}) = ${l}.`}}; },
    {t:'match', q:'Ordne jedem Ausdruck sein Ergebnis zu. Achte auf ggT oder kgV!', tr:{ru:'Сопоставь каждому выражению его результат. Обрати внимание: ggT (НОД) или kgV (НОК)!'},
      pairs:[['ggT(8, 12)','4'],['kgV(8, 12)','24'],['ggT(9, 15)','3'],['kgV(9, 15)','45']],
      hint:{de:'Der ggT ist höchstens so groß wie die kleinere Zahl, das kgV mindestens so groß wie die größere.', ru:'НОД не больше меньшего числа, НОК не меньше большего.'}},
    {t:'reveal', title:{de:'Abkürzungen und Sachaufgaben', ru:'Быстрые случаи и текстовые задачи'}, lines:[
      {de:'Ist eine Zahl Teiler der anderen (7 und 21), dann ist der ggT die kleinere (7) und das kgV die größere Zahl (21).', ru:'Если одно число – делитель другого (7 и 21), то НОД – меньшее число (7), а НОК – большее (21).'},
      {de:'Haben zwei Zahlen nur den gemeinsamen Teiler 1 (5 und 8), heißen sie teilerfremd. Dann ist das kgV ihr Produkt: 5 · 8 = 40.', ru:'Если у двух чисел общий делитель только 1 (5 и 8), их называют взаимно простыми (teilerfremd). Тогда НОК – их произведение: 5 · 8 = 40.'},
      {de:'ggT in Sachaufgaben: etwas ohne Rest in möglichst GROSSE gleiche Teile zerlegen.', ru:'НОД в задачах: разделить что-то без остатка на как можно БОЛЬШИЕ равные части.'},
      {de:'kgV in Sachaufgaben: Wann passiert etwas zum ersten Mal wieder GLEICHZEITIG?', ru:'НОК в задачах: когда что-то в первый раз снова произойдёт ОДНОВРЕМЕННО?'}]},
    {t:'sort', q:'Braucht man für diese Frage den ggT oder das kgV?', tr:{ru:'Что нужно для этого вопроса – НОД (ggT) или НОК (kgV)?'},
      cats:['ggT','kgV'], items:[
        ['Gleich lange Stücke, so lang wie möglich',0],['Möglichst große gleiche Gruppen bilden',0],['Größte Fliesen, die genau passen',0],
        ['Wann blinken zwei Lampen wieder zusammen?',1],['Wann sind zwei Läufer wieder gleichzeitig am Start?',1],['An welchem Tag haben beide wieder zusammen Training?',1]]},
    {t:'mc', q:'Timur hat ein Stück Pappe, 24 cm lang und 18 cm breit. Er will es ohne Rest in gleich große Quadrate schneiden – so groß wie möglich. Wie lang ist eine Quadratseite?',
      tr:{ru:'У Тимура кусок картона длиной 24 см и шириной 18 см. Он хочет без остатка разрезать его на одинаковые квадраты – как можно большие. Какой длины сторона квадрата?'},
      opts:['6 cm','3 cm','12 cm','72 cm'], a:0,
      hint:{de:'Die Seite muss in 24 UND in 18 ohne Rest passen. Und sie soll möglichst groß sein.', ru:'Сторона должна укладываться без остатка и в 24, И в 18. И быть как можно больше.'},
      why:{de:'Gesucht ist der ggT(24, 18). Gemeinsame Teiler: 1, 2, 3, 6 → 6 cm. Es entstehen 4 · 3 = 12 Quadrate. 12 cm passt nicht in 18 cm, und 72 wäre das kgV.', ru:'Нужен НОД(24, 18). Общие делители: 1, 2, 3, 6 → 6 см. Получится 4 · 3 = 12 квадратов. 12 см не укладывается в 18 см, а 72 – это НОК.'}},
    () => { const [a,b] = pick([[4,6],[6,8],[4,10],[6,9],[5,6],[3,8]]), l = a*b/gcdOf(a,b), row = [];
      for(let m=b; m<=l; m+=b) row.push(m);
      return {t:'num', q:`Timur geht jeden ${a}. Tag schwimmen, seine Cousine Sara jeden ${b}. Tag. Heute waren beide im Schwimmbad. In wie vielen Tagen treffen sie sich dort zum ersten Mal wieder?`,
        tr:{ru:`Тимур ходит в бассейн каждый ${a}-й день, его двоюродная сестра Сара – каждый ${b}-й день. Сегодня оба были в бассейне. Через сколько дней они впервые снова встретятся там?`}, a:l, unit:'Tage',
        hint:{de:'„Zum ersten Mal wieder gleichzeitig“ – ist das ein Fall für den ggT oder das kgV?', ru:'«Впервые снова одновременно» – это задача на НОД или на НОК?'},
        why:{de:`Gesucht ist kgV(${a}, ${b}). Saras Tage: ${row.join(', ')}. ${l} ist auch durch ${a} teilbar. Sie treffen sich nach ${l} Tagen wieder.`, ru:`Нужен НОК(${a}, ${b}). Дни Сары: ${row.join(', ')}. ${l} делится и на ${a}. Они встретятся снова через ${l} дней.`}}; },
  ],
});

/* ---------- helper: bar chart (title, labels, values, grid step, axis max) ---------- */
const svgBars = (title, labs, vals, step, max) => {
  const X0 = 30, Y0 = 172, n = labs.length, bw = Math.round(260/n), w = Math.round(bw*0.6), k = 140/max, xe = X0 + bw*n;
  let d = '', t = '', r = '', l = '';
  for(let v=0; v<=max; v+=step){ const y = Math.round(Y0 - v*k); d += `M${X0} ${y}H${xe}`; t += `<text x="26" y="${y+4}">${v}</text>`; }
  labs.forEach((lab,i)=>{ const x = X0 + i*bw + Math.round(bw*0.2), h = Math.round(vals[i]*k);
    r += `<rect x="${x}" y="${Y0-h}" width="${w}" height="${h}"/>`; l += `<text x="${x + w/2}" y="187">${lab}</text>`; });
  return `<svg viewBox="0 0 300 196" width="300" xmlns="http://www.w3.org/2000/svg" font-size="12" fill="#2d3436"><text x="150" y="16" text-anchor="middle" font-weight="bold">${title}</text><path d="${d}" stroke="#c4c9d4"/><g text-anchor="end">${t}</g><g fill="#3b3bd6">${r}</g><g text-anchor="middle">${l}</g><path d="M${X0} 26V${Y0}H${xe}" stroke="#2d3436" fill="none" stroke-width="2"/></svg>`;
};
const SPORT = svgBars('Lieblingssport der Klasse 5b', ['Fußball','Tanzen','Judo','Tennis','Turnen'], [9,6,5,3,4], 2, 10);
const RAIN  = svgBars('Regentage pro Monat', ['Jan','Feb','Mär','Apr','Mai'], [14,11,9,12,8], 2, 16);

Object.assign(COACH, {
  /* ---------- 15 Diagramme lesen ---------- */
  diagram: [
    {t:'say', ico:'📊',
      de:`Ein Säulendiagramm zeigt Zahlen als Bild: Je höher die Säule, desto mehr. Nach diesem Training liest du Werte genau ab, vergleichst Säulen und rechnest mit den Zahlen aus dem Diagramm.`,
      ru:`Столбчатая диаграмма (Säulendiagramm) показывает числа в виде картинки: чем выше столбик, тем больше. После этой тренировки ты будешь точно считывать значения, сравнивать столбики и считать с числами из диаграммы.`,
      ex:{de:`Lesen in 3 Schritten:\n1. Überschrift – worum geht es?\n2. Achsen – was wird gezählt, in welchen Schritten?\n3. Säulen – genau ablesen.`, ru:`Чтение в 3 шага:\n1. Заголовок – о чём диаграмма?\n2. Оси – что считают и с каким шагом?\n3. Столбики – точно считать значения.`}},
    {t:'reveal', title:{de:'So liest du eine Säule ab', ru:'Как считать значение столбика'}, lines:[
      {de:'Lies zuerst die Überschrift. Sie sagt dir, was gezählt wurde.', ru:'Сначала прочитай заголовок. Он говорит, что считали.'},
      {de:'Unten stehen die Gruppen (zum Beispiel Sportarten). Links an der Achse stehen die Anzahlen.', ru:'Внизу стоят группы (например, виды спорта). Слева на оси стоят количества.'},
      {de:'Prüfe die Schritte an der Achse! Oft geht es nicht in 1er-Schritten, sondern zum Beispiel 0, 2, 4, 6 …', ru:'Проверь шаг на оси! Часто это не шаги по 1, а, например, 0, 2, 4, 6 …'},
      {de:'Gehe von der Oberkante der Säule waagerecht nach links bis zur Achse. Dort liest du den Wert ab.', ru:'Иди от верхнего края столбика горизонтально влево до оси. Там считываешь значение.'},
      {de:'Endet die Säule genau in der Mitte zwischen 8 und 10, dann ist der Wert 9.', ru:'Если столбик заканчивается ровно посередине между 8 и 10, значение равно 9.'}]},
    {t:'mc', svg:SPORT, q:'Welche Sportart wurde am seltensten gewählt?', tr:{ru:'Какой вид спорта выбирали реже всего? (Fußball = футбол, Tanzen = танцы, Judo = дзюдо, Tennis = теннис, Turnen = гимнастика)'},
      opts:['Tennis','Turnen','Judo','Fußball'], a:0,
      hint:{de:'„Am seltensten“ heißt: die niedrigste Säule.', ru:'«Реже всего» значит: самый низкий столбик.'},
      why:{de:'Die Säule von Tennis ist die niedrigste: nur 3 Kinder. Turnen ist knapp darüber mit 4 Kindern.', ru:'Столбик тенниса самый низкий: всего 3 ребёнка. Гимнастика чуть выше – 4 ребёнка.'}},
    () => { const labs = ['Brezel','Apfel','Riegel','Saft','Wasser'], ru = ['крендель','яблоко','батончик','сок','вода'], vals = labs.map(()=>ri(1,19)), i = ri(0,4), v = vals[i];
      return {t:'num', svg:svgBars('Kioskverkauf am Montag', labs, vals, 2, 20), q:`Wie oft wurde am Montag „${labs[i]}“ verkauft? Achte auf die Schritte an der Achse.`,
        tr:{ru:`Сколько раз в понедельник продали «${labs[i]}» (${ru[i]})? Обрати внимание на шаг на оси.`}, a:v,
        hint:{de:'Die Linien gehen in 2er-Schritten. Endet die Säule zwischen zwei Linien, liegt der Wert genau in der Mitte.', ru:'Линии идут с шагом 2. Если столбик заканчивается между двумя линиями, значение ровно посередине.'},
        why: v%2 ? {de:`Die Säule endet genau zwischen den Linien ${v-1} und ${v+1}. Die Mitte ist ${v}.`, ru:`Столбик заканчивается ровно между линиями ${v-1} и ${v+1}. Середина – это ${v}.`}
                 : {de:`Die Säule endet genau auf der Linie bei ${v}.`, ru:`Столбик заканчивается ровно на линии ${v}.`}}; },
    {t:'reveal', title:{de:'Mit Diagrammen rechnen', ru:'Считаем с диаграммами'}, lines:[
      {de:'„Wie viele mehr?“ oder „Wie viele weniger?“ → Subtrahiere. Fußball 9, Judo 5: 9 − 5 = 4 Kinder mehr.', ru:'«На сколько больше?» или «На сколько меньше?» → вычитай. Футбол 9, дзюдо 5: 9 − 5 = на 4 ребёнка больше.'},
      {de:'„Zusammen“ oder „insgesamt“ → Addiere. Tanzen und Turnen: 6 + 4 = 10 Kinder.', ru:'«Вместе» или «всего» → складывай. Танцы и гимнастика: 6 + 4 = 10 детей.'},
      {de:'„Wie viele wurden befragt?“ → Addiere ALLE Säulen: 9 + 6 + 5 + 3 + 4 = 27 Kinder.', ru:'«Сколько всего опросили?» → сложи ВСЕ столбики: 9 + 6 + 5 + 3 + 4 = 27 детей.'},
      {de:'„Doppelt so viele“ heißt mal 2, „dreimal so viele“ heißt mal 3.', ru:'«Вдвое больше» (doppelt so viele) значит умножить на 2, «втрое больше» (dreimal so viele) – умножить на 3.'}]},
    () => { const labs = ['5a','5b','5c','5d','5e'], vals = shuf([10,15,20,25,30,35,40,45,50]).slice(0,5);
      let i = ri(0,4), j = (i + ri(1,4)) % 5; if(vals[i] < vals[j]) [i,j] = [j,i];
      return {t:'num', svg:svgBars('Gesammelte Pfandflaschen', labs, vals, 10, 50), q:`Wie viele Flaschen hat die ${labs[i]} mehr gesammelt als die ${labs[j]}?`,
        tr:{ru:`На сколько бутылок больше собрал ${labs[i]} класс, чем ${labs[j]}? (Pfandflaschen = бутылки с залогом)`}, a:vals[i]-vals[j],
        hint:{de:'Lies beide Säulen ab. Die Linien gehen in 10er-Schritten. Dann ziehst du ab.', ru:'Считай значения обоих столбиков. Линии идут с шагом 10. Потом вычитай.'},
        why:{de:`${labs[i]}: ${vals[i]} Flaschen, ${labs[j]}: ${vals[j]} Flaschen. ${vals[i]} − ${vals[j]} = ${vals[i]-vals[j]}.`, ru:`${labs[i]}: ${vals[i]} бутылок, ${labs[j]}: ${vals[j]} бутылок. ${vals[i]} − ${vals[j]} = ${vals[i]-vals[j]}.`}}; },
    {t:'tf', svg:SPORT, q:'Fußball wurde doppelt so oft gewählt wie Tennis.', tr:{ru:'Футбол выбирали вдвое чаще, чем теннис.'}, a:false,
      hint:{de:'Lies beide Werte ab. Was ist das Doppelte von Tennis?', ru:'Считай оба значения. Сколько будет удвоенное значение тенниса?'},
      why:{de:'Fußball: 9 Kinder, Tennis: 3 Kinder. Das Doppelte von 3 wäre 6. Aber 9 = 3 · 3 – Fußball wurde sogar dreimal so oft gewählt.', ru:'Футбол: 9 детей, теннис: 3 ребёнка. Удвоенное 3 – это 6. Но 9 = 3 · 3 – футбол выбирали даже в три раза чаще.'}},
    {t:'match', svg:RAIN, q:'Lies ab: Wie viele Regentage hatte jeder Monat?', tr:{ru:'Считай с диаграммы: сколько дождливых дней было в каждом месяце? (Regentage = дождливые дни)'},
      pairs:[['Januar','14'],['Februar','11'],['März','9'],['April','12']],
      hint:{de:'Die Linien gehen in 2er-Schritten. Achte auf die Säulen, die zwischen zwei Linien enden.', ru:'Линии идут с шагом 2. Обрати внимание на столбики, которые заканчиваются между двумя линиями.'}},
    {t:'order', svg:RAIN, q:'Ordne die Monate: von den meisten Regentagen zu den wenigsten.', tr:{ru:'Расставь месяцы: от самого большого числа дождливых дней к самому маленькому.'},
      items:['Januar','April','Februar','März','Mai'],
      hint:{de:'Beginne mit der höchsten Säule. Die Werte von April (12) und Februar (11) liegen nah beieinander.', ru:'Начни с самого высокого столбика. Значения апреля (12) и февраля (11) близки друг к другу.'}},
    () => { const labs = ['Jan','Feb','Mär','Apr'], vals = labs.map(()=>pick([5,10,15,20,25,30])), sum = vals.reduce((s,v)=>s+v, 0), miss = pick([5,10,15,20]), price = sum + miss;
      return {t:'num', svg:svgBars('Timurs Sparschwein (in €)', labs, vals, 10, 30), unit:'€',
        q:`Timur spart für Kopfhörer, die ${price} € kosten. Das Diagramm zeigt, wie viel Geld er in jedem Monat gespart hat. Wie viele Euro fehlen ihm noch?`,
        tr:{ru:`Тимур копит на наушники, которые стоят ${price} €. Диаграмма показывает, сколько денег он откладывал каждый месяц. Сколько евро ему ещё не хватает?`}, a:miss,
        hint:{de:'Zwei Schritte: Erst alle Säulen addieren (insgesamt gespart). Dann vom Preis abziehen.', ru:'Два шага: сначала сложи все столбики (сколько всего накоплено). Потом вычти из цены.'},
        why:{de:`Gespart: ${vals.join(' + ')} = ${sum} €. Es fehlen: ${price} − ${sum} = ${miss} €.`, ru:`Накоплено: ${vals.join(' + ')} = ${sum} €. Не хватает: ${price} − ${sum} = ${miss} €.`}}; },
  ],
});

})();   /* end coach_math5a */
