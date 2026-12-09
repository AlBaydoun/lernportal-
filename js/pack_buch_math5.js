/* pack: his real maths book – Schnittpunkt Mathematik 5, Differenzierende Ausgabe Nordrhein-Westfalen (Klett, ab 2020)
   1. the book's chapters mapped to lesson keys (addBook)
   2. new lessons for book sections that had no lesson yet (keys sp…, test ids sp5-…), each with tests, coach steps and a video
   Only the chapter titles come from the book. All texts, examples and exercises are our own. */
(function(){
/* ---------- small helpers (local to this file) ---------- */
const Q=(t,h,de,ru,en,x)=>Object.assign({t,q:de,tr:{ru,en},h,pts:1},x||{});
const N=(h,de,ru,en,a,unit,x)=>{ const o=Q('num',h,de,ru,en,{a}); if(unit) o.unit=unit; return Object.assign(o,x||{}); };
const TF=(h,de,ru,en,a)=>Q('tf',h,de,ru,en,{a});
function MC(h,de,ru,en,good,wrongs,x){          // de-duplicated options, the good one is tracked
  good=String(good); const o=[good];
  for(const w of wrongs.map(String)){ if(o.length<4 && !o.includes(w)) o.push(w); }
  const s=shuf(o);
  return Q('mc',h,de,ru,en,Object.assign({opts:s,a:s.indexOf(good),noshuffle:true},x||{}));
}
const samp=(a,n)=>shuf(a).slice(0,n);
const D=(de,ru)=>({de,ru});                      // hint / why / line in two languages
const kom=x=>String(x).replace('.',',');         // 0.75 -> "0,75"
const SV=(w,h,body,W)=>`<svg viewBox="0 0 ${w} ${h}" width="${W||w}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const BL='#4834d4', RD='#eb3b5a', GN='#20bf6b', DK='#2d3436', FI='#dfe6ff', OR='#f39c12';

/* ================= The book ================= */
addBook({
  id:'schnittpunkt5', subject:'math', grade:5,
  title:'Schnittpunkt Mathematik 5', pub:'Klett', ed:'Differenzierende Ausgabe NRW',
  color:['#0b6fb8','#f39a1f'],
  unitWord:'chapter',
  src:'https://bridge.klett.de/DUA-W8GLMT631P/',
  chapters:[
    {n:1, title:{de:'Daten', ru:'Данные'},
      lessons:['spStrichliste','diagram','spDiagrammZeichnen']},
    {n:2, title:{de:'Natürliche Zahlen', ru:'Натуральные числа'},
      lessons:['mxZahlenstrahl','mxGrosseZahlen','mxRunden','mxRoemisch']},
    {n:3, title:{de:'Addieren und Subtrahieren', ru:'Сложение и вычитание'},
      lessons:['mxSchriftlichPM','mxTerme','mxRechengesetze']},
    {n:4, title:{de:'Multiplizieren und Dividieren', ru:'Умножение и деление'},
      lessons:['mxSchriftlichMal','mxPotenzen','mxSchriftlichGeteilt','orderOps','divisibility','mxPrim','mxGgtKgv']},
    {n:5, title:{de:'Geometrie. Vierecke', ru:'Геометрия. Четырёхугольники'},
      lessons:['mxGeoGrund','coords','mxSymmetrie','mxVierecke','mxKoerper']},
    {n:6, title:{de:'Größen und Maßstab', ru:'Величины и масштаб'},
      lessons:['mxGeldKomma','mxZeit','mxGewichte','mxLaengen','mxMassstab','mxSachaufgaben']},
    {n:7, title:{de:'Umfang und Flächeninhalt', ru:'Периметр и площадь'},
      lessons:['mxFlaechenEinh','periArea','spZusammengesetzt','mxVolumen']},
    {n:8, title:{de:'Brüche', ru:'Дроби'},
      lessons:['mxBruchteile','spDezimal']},
  ],
});

/* ================= 1. Daten erfassen: Strichliste & Häufigkeitstabelle (chapter 1) ================= */
Object.assign(HELP, {
  spStrichliste:{
    de:`📋 Daten erfassen: Strichliste und Häufigkeitstabelle
Daten sind Informationen, die man sammelt – durch eine Umfrage, eine Zählung oder eine Messung.

So gehst du bei einer Umfrage (Datenerhebung) vor:
1. FRAGE: Überlege eine klare Frage mit festen Antworten. „Welches Haustier magst du am liebsten: Hund, Katze, Vogel oder Fisch?"
2. STRICHLISTE: Für jede Antwort machst du einen Strich. Jeder FÜNFTE Strich geht quer durch die vier anderen – so entsteht ein Fünferbündel.
3. HÄUFIGKEITSTABELLE: Zähle die Striche und schreibe die Zahl auf. Diese Zahl heißt Häufigkeit (wie oft etwas vorkommt).
4. AUSWERTEN: Was kommt am häufigsten vor, was am seltensten? Schreibe einen Satz dazu.

Bündel zählst du in Fünferschritten:
3 Bündel und 2 einzelne Striche → 5, 10, 15 und 2 dazu = 17.
Umgekehrt: 23 = 4 Bündel (20) und 3 einzelne Striche.

Beispiel (24 Kinder): Hund 9 · Katze 7 · Vogel 3 · Fisch 5
Probe: 9 + 7 + 3 + 5 = 24 ✓ Wenn jedes Kind genau EINE Antwort gibt, ist die Summe aller Häufigkeiten die Anzahl der befragten Kinder.

Wörter, die du kennen musst:
• Urliste – die ungeordneten Daten, so wie sie gesammelt wurden
• Häufigkeit – wie oft ein Ergebnis vorkommt
• Rangliste – die Ergebnisse nach der Häufigkeit geordnet

⚠️ Typische Fehler: sechs statt fünf Striche in ein Bündel packen; eine Antwort doppelt oder gar nicht zählen.
💡 Tipp: Hake in der Urliste jede Angabe ab, sobald du den Strich gemacht hast. Am Ende: Summe prüfen!`,
    ru:`📋 Сбор данных: список с чёрточками (Strichliste) и таблица частот (Häufigkeitstabelle)
Данные (Daten) – это сведения, которые собирают: с помощью опроса (Umfrage), подсчёта или измерения.

Как провести опрос (Datenerhebung):
1. ВОПРОС: придумай понятный вопрос с готовыми ответами. «Какое животное тебе нравится больше: собака, кошка, птица или рыбка?»
2. STRICHLISTE: за каждый ответ ставишь одну чёрточку. Каждая ПЯТАЯ чёрточка перечёркивает четыре предыдущие – получается пучок из пяти (Fünferbündel).
3. HÄUFIGKEITSTABELLE: сосчитай чёрточки и запиши число. Это число называется частотой (Häufigkeit) – сколько раз встретился ответ.
4. ВЫВОД: что встречается чаще всего, что реже всего? Запиши это одним предложением.

Пучки считают пятёрками:
3 пучка и 2 отдельные чёрточки → 5, 10, 15 и ещё 2 = 17.
Наоборот: 23 = 4 пучка (20) и 3 отдельные чёрточки.

Пример (24 ребёнка): собака 9 · кошка 7 · птица 3 · рыбка 5
Проверка: 9 + 7 + 3 + 5 = 24 ✓ Если каждый ребёнок даёт ровно ОДИН ответ, сумма всех частот равна числу опрошенных.

Слова, которые нужно знать:
• Urliste – исходный список: данные в том порядке, как их собрали
• Häufigkeit – частота: сколько раз встречается результат
• Rangliste – рейтинг: результаты, упорядоченные по частоте

⚠️ Типичные ошибки: в пучке шесть чёрточек вместо пяти; один ответ посчитан дважды или пропущен.
💡 Совет: отмечай галочкой каждую запись в Urliste, как только поставил чёрточку. В конце проверь сумму!`,
    en:`📋 Collecting data: tally chart (Strichliste) and frequency table (Häufigkeitstabelle)
Data (Daten) is information you collect – with a survey (Umfrage), by counting or by measuring.

How to run a survey (Datenerhebung):
1. QUESTION: think of a clear question with fixed answers. "Which pet do you like best: dog, cat, bird or fish?"
2. TALLY CHART: make one stroke for every answer. Every FIFTH stroke goes across the four before it – that makes a bundle of five.
3. FREQUENCY TABLE: count the strokes and write down the number. This number is called the frequency (Häufigkeit) – how often something occurs.
4. CONCLUSION: what is most common, what is least common? Write one sentence about it.

Count bundles in fives:
3 bundles and 2 single strokes → 5, 10, 15 and 2 more = 17.
The other way round: 23 = 4 bundles (20) and 3 single strokes.

Example (24 children): dog 9 · cat 7 · bird 3 · fish 5
Check: 9 + 7 + 3 + 5 = 24 ✓ If every child gives exactly ONE answer, the sum of all frequencies is the number of children asked.

Words you need:
• Urliste – the raw list: the data just as it was collected
• Häufigkeit – frequency: how often a result occurs
• Rangliste – ranking: the results ordered by frequency

⚠️ Typical mistakes: six strokes in a bundle instead of five; counting an answer twice or not at all.
💡 Tip: tick off every entry of the raw list as soon as you have made its stroke. At the end: check the sum!`},
});
addLessons([
  ['spStrichliste',5,'math','Daten erfassen: Strichliste & Häufigkeitstabelle','Сбор данных: Strichliste и таблица частот','Collecting data: tally chart & frequency table'],
]);

/* tally marks as a small figure: rows = [[label, n], …], n up to 28 */
function tallyPath(n,x,y){
  let d='', cx=x;
  for(let g=0; g<Math.floor(n/5); g++){ d+=`M${cx} ${y}v18M${cx+6} ${y}v18M${cx+12} ${y}v18M${cx+18} ${y}v18M${cx-4} ${y+15}L${cx+22} ${y+3}`; cx+=34; }
  for(let i=0; i<n%5; i++) d+=`M${cx+i*6} ${y}v18`;
  return d;
}
function svgTally(rows){
  const w=300, rh=30; let b='';
  rows.forEach((r,i)=>{ const y=8+i*rh;
    if(i) b+=`<line x1="0" y1="${y-6}" x2="${w}" y2="${y-6}" stroke="#ccc"/>`;
    b+=`<text x="6" y="${y+15}" font-size="14" font-weight="bold" fill="${DK}">${r[0]}</text><path d="${tallyPath(r[1],100,y)}" stroke="${BL}" stroke-width="2.4" stroke-linecap="round" fill="none"/>`; });
  return SV(w, rows.length*rh+8, b, 300);
}
/* survey themes: [question de, ru, en, [[label de, ru, en], …]] */
const SURVEYS=[
  ['Lieblingssport','Любимый вид спорта','Favourite sport',[['Fußball','футбол','football'],['Schwimmen','плавание','swimming'],['Tanzen','танцы','dancing'],['Handball','гандбол','handball']]],
  ['Lieblingsobst','Любимый фрукт','Favourite fruit',[['Apfel','яблоко','apple'],['Banane','банан','banana'],['Erdbeere','клубника','strawberry'],['Traube','виноград','grape']]],
  ['Weg zur Schule','Дорога в школу','Way to school',[['Bus','автобус','bus'],['Fahrrad','велосипед','bike'],['zu Fuß','пешком','on foot'],['Auto','машина','car']]],
  ['Lieblingsfarbe','Любимый цвет','Favourite colour',[['Blau','синий','blue'],['Rot','красный','red'],['Grün','зелёный','green'],['Gelb','жёлтый','yellow']]],
  ['Lieblingsfach','Любимый предмет','Favourite subject',[['Sport','физкультура','PE'],['Mathe','математика','maths'],['Kunst','рисование','art'],['Englisch','английский','English']]],
];
function distinctNums(k,lo,hi){ const s=new Set(); while(s.size<k) s.add(ri(lo,hi)); return [...s]; }
function gStrich(){
  const h='spStrichliste';
  const zaehl=()=>{ const n=ri(7,27);
    return N(h,'Wie viele Striche sind das? Zähle die Bündel in Fünferschritten.','Сколько здесь чёрточек? Считай пучки пятёрками.','How many strokes are there? Count the bundles in fives.',n,null,{svg:svgTally([['Anzahl',n]])}); };
  const tab=kind=>{ const sv=pick(SURVEYS), v=distinctNums(4,2,14), rows=sv[3].map((l,i)=>[l[0],v[i]]), svg=svgTally(rows);
    const tot=v.reduce((a,b)=>a+b,0), mi=v.indexOf(Math.max(...v)), ni=v.indexOf(Math.min(...v));
    if(kind===0) return N(h,`Umfrage „${sv[0]}": Jedes Kind hat einen Strich gemacht. Wie viele Kinder wurden befragt?`,`Опрос «${sv[1]}»: каждый ребёнок поставил одну чёрточку. Сколько детей опросили?`,`Survey "${sv[2]}": every child made one stroke. How many children were asked?`,tot,null,{svg});
    if(kind===1) return N(h,`Umfrage „${sv[0]}": Wie viele Stimmen hat „${sv[3][mi][0]}" mehr als „${sv[3][ni][0]}"?`,`Опрос «${sv[1]}»: на сколько голосов у «${sv[3][mi][0]}» (${sv[3][mi][1]}) больше, чем у «${sv[3][ni][0]}» (${sv[3][ni][1]})?`,`Survey "${sv[2]}": how many more votes has "${sv[3][mi][0]}" (${sv[3][mi][2]}) than "${sv[3][ni][0]}" (${sv[3][ni][2]})?`,v[mi]-v[ni],null,{svg});
    return MC(h,`Umfrage „${sv[0]}": Was wurde am häufigsten gewählt?`,`Опрос «${sv[1]}»: что выбирали чаще всего?`,`Survey "${sv[2]}": what was chosen most often?`,sv[3][mi][0],sv[3].filter((_,i)=>i!==mi).map(l=>l[0]),{svg}); };
  const buendel=()=>{ const b=ri(2,5), e=ri(1,4), n=b*5+e;
    return MC(h,`Du willst ${n} als Strichliste schreiben. Was brauchst du?`,`Нужно записать ${n} чёрточками. Что понадобится?`,`You want to write ${n} as tally marks. What do you need?`,
      `${b} Bündel und ${e} einzelne Striche`,[`${b+1} Bündel und ${e} einzelne Striche`,`${b-1} Bündel und ${e} einzelne Striche`,`${e} Bündel und ${b} einzelne Striche`,`${b} Bündel und ${e+1} einzelne Striche`]); };
  const fehlt=()=>{ const sv=pick(SURVEYS), v=distinctNums(4,3,11), tot=v.reduce((a,b)=>a+b,0), L=sv[3];
    return N(h,`${tot} Kinder wurden befragt (${sv[0]}), jedes gab eine Antwort. ${L[0][0]}: ${v[0]}, ${L[1][0]}: ${v[1]}, ${L[2][0]}: ${v[2]}. Wie viele Kinder wählten „${L[3][0]}"?`,
      `Опросили ${tot} детей (${sv[1]}), каждый дал один ответ. ${L[0][1]}: ${v[0]}, ${L[1][1]}: ${v[1]}, ${L[2][1]}: ${v[2]}. Сколько детей выбрали «${L[3][1]}»?`,
      `${tot} children were asked (${sv[2]}), each gave one answer. ${L[0][2]}: ${v[0]}, ${L[1][2]}: ${v[1]}, ${L[2][2]}: ${v[2]}. How many children chose "${L[3][2]}"?`,v[3]); };
  const urliste=()=>{ const z=ri(1,6), k=ri(3,6); let arr=[]; for(let i=0;i<k;i++) arr.push(z);
    while(arr.length<14){ const x=ri(1,6); if(x!==z) arr.push(x); } arr=shuf(arr);
    return N(h,`Urliste von 14 Würfen: ${arr.join(', ')}. Wie oft wurde die ${z} gewürfelt?`,`Исходный список 14 бросков кубика: ${arr.join(', ')}. Сколько раз выпало ${z}?`,`Raw list of 14 dice throws: ${arr.join(', ')}. How often was a ${z} thrown?`,k); };
  const tfs=[
    ['In einer Häufigkeitstabelle stehen Zahlen statt Striche.','В таблице частот вместо чёрточек стоят числа.','A frequency table shows numbers instead of strokes.',true],
    ['Ein Bündel in der Strichliste besteht aus sechs Strichen.','Пучок в Strichliste состоит из шести чёрточек.','A bundle in a tally chart consists of six strokes.',false],
    ['Die Häufigkeit sagt, wie oft ein Ergebnis vorkommt.','Частота показывает, сколько раз встречается результат.','The frequency tells how often a result occurs.',true],
    ['Vier Bündel in der Strichliste bedeuten 20.','Четыре пучка в Strichliste означают 20.','Four bundles in a tally chart mean 20.',true],
    ['Die Urliste ist schon nach der Häufigkeit geordnet.','Исходный список (Urliste) уже упорядочен по частоте.','The raw list is already ordered by frequency.',false]];
  const tf=()=>{ const r=pick(tfs); return TF(h,r[0],r[1],r[2],r[3]); };
  return [zaehl(),buendel(),tab(0),urliste(),tab(1),fehlt(),tab(2),zaehl(),tf()];
}
addTests([
  { id:'sp5-strichliste', grade:5, subject:'math', icon:'📋',
    title:{de:'Strichliste & Häufigkeitstabelle',ru:'Strichliste и таблица частот',en:'Tally chart & frequency table'},
    desc:{de:'Daten sammeln, Bündel zählen, Tabellen lesen und prüfen',ru:'Собираем данные, считаем пучки, читаем и проверяем таблицы',en:'Collect data, count bundles, read and check tables'},
    qs:[
      MC('spStrichliste','Wozu benutzt man eine Strichliste?','Для чего нужна Strichliste?','What is a tally chart used for?','um Antworten beim Zählen schnell mitzuschreiben',['um Zahlen zu runden','um Längen zu messen','um Brüche zu kürzen']),
      N('spStrichliste','In einer Strichliste stehen 4 Bündel und 3 einzelne Striche. Welche Zahl ist das?','В Strichliste стоят 4 пучка и 3 отдельные чёрточки. Какое это число?','A tally chart shows 4 bundles and 3 single strokes. Which number is that?',23),
      MC('spStrichliste','Wie schreibt man 18 als Strichliste?','Как записать 18 чёрточками?','How do you write 18 as tally marks?','3 Bündel und 3 einzelne Striche',['4 Bündel und 3 einzelne Striche','3 Bündel und 8 einzelne Striche','1 Bündel und 8 einzelne Striche']),
      TF('spStrichliste','Der fünfte Strich wird quer durch die vier Striche davor gezogen.','Пятая чёрточка проводится поперёк четырёх предыдущих.','The fifth stroke is drawn across the four strokes before it.',true),
      N('spStrichliste','Häufigkeitstabelle „Hobby": Lesen 11, Zocken 6, Malen 4, Reiten 3. Jedes Kind gab eine Antwort. Wie viele Kinder wurden befragt?','Таблица частот «Хобби»: чтение 11, игры 6, рисование 4, верховая езда 3. Каждый дал один ответ. Сколько детей опросили?','Frequency table "hobby": reading 11, gaming 6, painting 4, riding 3. Each child gave one answer. How many children were asked?',24),
      N('spStrichliste','Gleiche Tabelle: Lesen 11, Zocken 6, Malen 4, Reiten 3. Wie viele Kinder wählten „Lesen" mehr als „Malen"?','Та же таблица: чтение 11, игры 6, рисование 4, верховая езда 3. На сколько больше детей выбрали чтение, чем рисование?','Same table: reading 11, gaming 6, painting 4, riding 3. How many more children chose reading than painting?',7),
      Q('order','spStrichliste','Bringe die Schritte einer Umfrage in die richtige Reihenfolge.','Расставь шаги опроса в правильном порядке.','Put the steps of a survey into the right order.',{items:['eine klare Frage überlegen','Antworten mit einer Strichliste sammeln','Striche zählen und in die Häufigkeitstabelle schreiben','das Ergebnis in einem Satz aufschreiben'],pts:2}),
      Q('match','spStrichliste','Was bedeutet das Wort?','Что означает слово?','What does the word mean?',{pairs:[['Urliste','ungeordnete, gesammelte Daten'],['Häufigkeit','wie oft etwas vorkommt'],['Rangliste','nach der Häufigkeit geordnet'],['Umfrage','viele Personen dasselbe fragen']],pts:4}),
      N('spStrichliste','Urliste: rot, blau, rot, grün, blau, rot, gelb, rot, blau, rot. Wie oft kommt „rot" vor?','Исходный список: rot, blau, rot, grün, blau, rot, gelb, rot, blau, rot. Сколько раз встречается «rot» (красный)?','Raw list: rot, blau, rot, grün, blau, rot, gelb, rot, blau, rot. How often does "rot" (red) occur?',5),
      N('spStrichliste','28 Kinder wurden gefragt, wie sie zur Schule kommen. Bus: 12, Fahrrad: 9. Alle anderen gehen zu Fuß. Wie viele gehen zu Fuß?','28 детей спросили, как они добираются до школы. Автобус: 12, велосипед: 9. Остальные идут пешком. Сколько детей идут пешком?','28 children were asked how they get to school. Bus: 12, bike: 9. All others walk. How many walk?',7),
      TF('spStrichliste','In einer Häufigkeitstabelle stehen Striche statt Zahlen.','В таблице частот вместо чисел стоят чёрточки.','A frequency table shows strokes instead of numbers.',false),
    ] },
  { id:'sp5-strichliste-gen', grade:5, subject:'math', icon:'🎲', genTest:true,
    title:{de:'Strichlisten-Training (immer neu)',ru:'Тренировка: Strichliste (каждый раз новая)',en:'Tally chart training (new every time)'},
    desc:{de:'Striche zählen, Umfragen auswerten, fehlende Werte finden',ru:'Считаем чёрточки, разбираем опросы, находим пропущенные значения',en:'Count strokes, evaluate surveys, find missing values'},
    gen:gStrich },
]);
Object.assign(COACH, {
  spStrichliste:[
    {t:'say', ico:'📋', de:`Du lernst, Antworten schnell mitzuzählen: mit einer Strichliste. Danach machst du daraus eine Tabelle mit Zahlen.`,
      ru:`Ты научишься быстро подсчитывать ответы с помощью списка с чёрточками (Strichliste). Потом превратишь его в таблицу с числами.`,
      ex:D('Jede Antwort = 1 Strich. Der 5. Strich geht quer: Das ist ein Fünferbündel.','Каждый ответ = 1 чёрточка. Пятая чёрточка идёт поперёк: это пучок из пяти (Fünferbündel).')},
    {t:'reveal', title:D('Von der Urliste zur Tabelle','От исходного списка (Urliste) к таблице'), lines:[
      D('Urliste (so wurde geantwortet): Hund, Katze, Hund, Hund, Fisch, Katze, Hund, Hund, Hund.','Urliste (так отвечали): Hund, Katze, Hund, Hund, Fisch, Katze, Hund, Hund, Hund.'),
      D('Strichliste: Für jedes Wort ein Strich in der passenden Zeile. Hake das Wort ab.','Strichliste: за каждое слово – чёрточка в нужной строке. Слово отмечай галочкой.'),
      D('Hund hat 6 Striche: ein Fünferbündel und 1 einzelner Strich.','У «Hund» 6 чёрточек: один пучок из пяти и 1 отдельная.'),
      D('Häufigkeitstabelle: Hund 6, Katze 2, Fisch 1.','Таблица частот (Häufigkeitstabelle): Hund 6, Katze 2, Fisch 1.'),
      D('Probe: 6 + 2 + 1 = 9. In der Urliste stehen 9 Wörter. ✓','Проверка: 6 + 2 + 1 = 9. В Urliste 9 слов. ✓')]},
    () => { const n=ri(11,24);
      return {t:'num', q:'Wie viele Striche sind das?', tr:{ru:'Сколько здесь чёрточек?'}, a:n, svg:svgTally([['Anzahl',n]]),
        hint:D('Zähle erst die Bündel in Fünferschritten, dann die einzelnen Striche dazu.','Сначала считай пучки пятёрками, потом прибавь отдельные чёрточки.'),
        why:D(`${Math.floor(n/5)} Bündel sind ${Math.floor(n/5)*5}. Dazu ${n%5} einzelne Striche: ${n}.`,`${Math.floor(n/5)} пучка(ов) – это ${Math.floor(n/5)*5}. Плюс ${n%5} отдельных: ${n}.`)}; },
    {t:'mc', q:'Wie schreibst du 13 als Strichliste?', tr:{ru:'Как записать 13 чёрточками?'}, opts:['2 Bündel und 3 einzelne Striche','3 Bündel und 2 einzelne Striche','1 Bündel und 3 einzelne Striche','13 Bündel'], a:0,
      hint:D('Wie oft passt die 5 in die 13?','Сколько раз 5 помещается в 13?'),
      why:D('2 Bündel sind 10. Es fehlen noch 3 einzelne Striche: 10 + 3 = 13.','2 пучка – это 10. Не хватает ещё 3 отдельных чёрточек: 10 + 3 = 13.')},
    {t:'gap', s:'Jeder {fünfte} Strich wird {quer} gezeichnet. So entsteht ein {Bündel}.', extra:['zehnte','doppelt'],
      why:D('Vier Striche stehen gerade, der fünfte liegt quer darüber. So kannst du schnell in Fünferschritten zählen.','Четыре чёрточки стоят прямо, пятая лежит поперёк. Так можно быстро считать пятёрками.')},
    () => { const names=['Mia','Ben','Ali','Lea'], z=pick(names), k=ri(3,5); let arr=[]; for(let i=0;i<k;i++) arr.push(z);
      while(arr.length<11){ const x=pick(names); if(x!==z) arr.push(x); } arr=shuf(arr);
      return {t:'num', q:`Wahl zum Klassensprecher. Urliste der Stimmzettel: ${arr.join(', ')}. Wie viele Stimmen hat ${z}?`, tr:{ru:`Выборы старосты класса. Исходный список бюллетеней: ${arr.join(', ')}. Сколько голосов у ${z}?`}, a:k,
        hint:D('Gehe die Liste langsam durch und zähle nur diesen einen Namen.','Медленно пройди по списку и считай только это одно имя.'),
        why:D(`${z} steht ${k}-mal in der Urliste. Mit einer Strichliste verzählst du dich nicht.`,`${z} встречается в списке ${k} раз(а). Со Strichliste не собьёшься.`)}; },
    {t:'order', q:'Du machst eine Umfrage. Ordne die Schritte.', tr:{ru:'Ты проводишь опрос. Расставь шаги по порядку.'},
      items:['Frage mit festen Antworten überlegen','Kinder befragen und Striche machen','Striche zählen: Häufigkeitstabelle','Ergebnis in einem Satz sagen']},
    () => { const sv=pick(SURVEYS), v=distinctNums(4,3,12), tot=v.reduce((a,b)=>a+b,0);
      return {t:'num', q:`Umfrage „${sv[0]}": Jedes Kind hat einen Strich gemacht. Wie viele Kinder waren es?`, tr:{ru:`Опрос «${sv[1]}»: каждый ребёнок поставил одну чёрточку. Сколько было детей?`}, a:tot, svg:svgTally(sv[3].map((l,i)=>[l[0],v[i]])),
        hint:D('Schreibe zu jeder Zeile die Zahl auf und addiere alle vier Zahlen.','Запиши число для каждой строки и сложи все четыре числа.'),
        why:D(`${v.join(' + ')} = ${tot}. Die Summe aller Häufigkeiten ist die Anzahl der Kinder.`,`${v.join(' + ')} = ${tot}. Сумма всех частот равна числу детей.`)}; },
    {t:'match', q:'Verbinde das Wort mit seiner Bedeutung.', tr:{ru:'Соедини слово с его значением.'},
      pairs:[['Urliste','Daten, wie sie gesammelt wurden'],['Strichliste','Mitzählen mit Bündeln'],['Häufigkeit','wie oft etwas vorkommt'],['Rangliste','vom Häufigsten zum Seltensten']]},
    {t:'tf', q:'In der Häufigkeitstabelle stehen Zahlen. Sie sagen, wie viele Striche es waren.', tr:{ru:'В таблице частот стоят числа. Они показывают, сколько было чёрточек.'}, a:true,
      why:D('Die Tabelle ist die „fertige" Strichliste: Jede Zeile bekommt ihre Zahl, die Häufigkeit.','Таблица – это «готовая» Strichliste: в каждой строке стоит её число – частота.')},
    () => { const tot=ri(24,29), a=ri(8,11), b=ri(5,7), c=ri(3,5), d=tot-a-b-c;
      return {t:'num', q:`In der Klasse sind ${tot} Kinder. Jedes nennt sein Lieblingstier. Hund: ${a}, Katze: ${b}, Pferd: ${c}. Der Rest sagt „Hase". Wie viele sind das?`, tr:{ru:`В классе ${tot} детей. Каждый называет любимое животное. Собака: ${a}, кошка: ${b}, лошадь: ${c}. Остальные говорят «заяц». Сколько их?`}, a:d,
        hint:D('Addiere zuerst die drei bekannten Zahlen. Wie viele Kinder fehlen bis zur ganzen Klasse?','Сначала сложи три известных числа. Скольких детей не хватает до всего класса?'),
        why:D(`${a} + ${b} + ${c} = ${a+b+c}. Bis ${tot} fehlen ${d}. Alle Häufigkeiten zusammen ergeben die ganze Klasse.`,`${a} + ${b} + ${c} = ${a+b+c}. До ${tot} не хватает ${d}. Все частоты вместе дают весь класс.`)}; },
    {t:'mc', q:'Tom zählt Autos: Rot 7, Blau 4, Schwarz 12, Weiß 9. Welche Rangliste stimmt (häufigste Farbe zuerst)?', tr:{ru:'Том считает машины: Rot 7, Blau 4, Schwarz 12, Weiß 9. Какой рейтинг верный (сначала самый частый цвет)?'},
      opts:['Schwarz, Weiß, Rot, Blau','Rot, Blau, Schwarz, Weiß','Blau, Rot, Weiß, Schwarz','Schwarz, Rot, Weiß, Blau'], a:0,
      hint:D('Ordne die Zahlen von groß nach klein: 12, …','Расположи числа от большего к меньшему: 12, …'),
      why:D('12 > 9 > 7 > 4, also Schwarz, Weiß, Rot, Blau. Eine Rangliste beginnt mit dem Häufigsten.','12 > 9 > 7 > 4, значит Schwarz, Weiß, Rot, Blau. Рейтинг начинается с самого частого.')},
  ],
});

/* ================= 2. Daten in Diagrammen darstellen (chapter 1) ================= */
Object.assign(HELP, {
  spDiagrammZeichnen:{
    de:`📊 Daten in Diagrammen darstellen
Ein Diagramm zeigt Zahlen als Bild – man sieht auf einen Blick, was viel und was wenig ist.

Drei Arten:
• Säulendiagramm: Rechtecke stehen SENKRECHT (wie Säulen). Je höher, desto mehr.
• Balkendiagramm: Rechtecke liegen WAAGERECHT (wie Balken). Je länger, desto mehr.
• Bilddiagramm: kleine Bilder. Ein Bild steht für eine feste Anzahl, z. B. 1 ⚽ = 10 Kinder. Ein halbes Bild ist die Hälfte, also 5.

So zeichnest du ein Säulendiagramm:
1. Suche den GRÖSSTEN Wert in der Tabelle.
2. Wähle eine Einteilung, die auf dein Blatt passt: 1 Kästchen = 1, 2, 5, 10, 20 … Die Schritte müssen immer GLEICH groß sein.
3. Zeichne die zwei Achsen und beschrifte sie: unten die Namen (Mo, Di, Mi …), links die Zahlen ab 0.
4. Zeichne die Säulen: Höhe = Wert : Einteilung. Alle Säulen sind gleich breit.
5. Schreibe eine Überschrift darüber und prüfe jede Säule mit der Tabelle.

Beispiel: Werte 15, 40 und 25. Platz: 10 Kästchen.
1 Kästchen = 5 → Die Säulen werden 3, 8 und 5 Kästchen hoch. Passt!
(1 Kästchen = 1 wäre zu hoch: 40 Kästchen.)

Liegt ein Wert zwischen zwei Linien? 35 bei „1 Kästchen = 10" → 3 ganze Kästchen und ein halbes.

⚠️ Typische Fehler: ungleiche Schritte an der Zahlen-Achse (0, 5, 10, 20 …); nicht bei 0 anfangen; Überschrift oder Beschriftung vergessen.
💡 Merke: Säulen STEHEN, Balken LIEGEN.`,
    ru:`📊 Как изобразить данные на диаграмме
Диаграмма показывает числа в виде картинки – сразу видно, чего много, а чего мало.

Три вида:
• Столбчатая диаграмма (Säulendiagramm): прямоугольники СТОЯТ вертикально, как колонны. Чем выше, тем больше.
• Полосчатая диаграмма (Balkendiagramm): прямоугольники ЛЕЖАТ горизонтально, как балки. Чем длиннее, тем больше.
• Диаграмма с картинками (Bilddiagramm): один значок означает определённое количество, например 1 ⚽ = 10 детей. Половинка значка – половина, то есть 5.

Как начертить Säulendiagramm:
1. Найди в таблице САМОЕ БОЛЬШОЕ значение.
2. Выбери деление (Einteilung), которое поместится на листе: 1 клетка = 1, 2, 5, 10, 20 … Шаги всегда ОДИНАКОВЫЕ.
3. Начерти две оси (Achsen) и подпиши их: внизу названия (Mo, Di, Mi …), слева числа, начиная с 0.
4. Начерти столбики: высота = значение : деление. Все столбики одной ширины.
5. Напиши сверху заголовок (Überschrift) и сверь каждый столбик с таблицей.

Пример: значения 15, 40 и 25. Места – 10 клеток.
1 клетка = 5 → столбики высотой 3, 8 и 5 клеток. Подходит!
(1 клетка = 1 – слишком высоко: 40 клеток.)

Значение между двумя линиями? 35 при «1 клетка = 10» → 3 целые клетки и половинка.

⚠️ Типичные ошибки: неодинаковые шаги на числовой оси (0, 5, 10, 20 …); ось начинается не с 0; забыты заголовок или подписи.
💡 Запомни: Säulen стоят, Balken лежат.`,
    en:`📊 Showing data in charts
A chart shows numbers as a picture – you see at a glance what is a lot and what is little.

Three kinds:
• Column chart (Säulendiagramm): rectangles STAND upright like columns. The higher, the more.
• Bar chart (Balkendiagramm): rectangles LIE flat like beams. The longer, the more.
• Pictogram (Bilddiagramm): small pictures. One picture stands for a fixed number, e.g. 1 ⚽ = 10 children. Half a picture is half of that, so 5.

How to draw a column chart:
1. Find the LARGEST value in the table.
2. Choose a scale (Einteilung) that fits on your page: 1 square = 1, 2, 5, 10, 20 … The steps must always be EQUAL.
3. Draw the two axes (Achsen) and label them: names at the bottom (Mo, Di, Mi …), numbers on the left starting at 0.
4. Draw the columns: height = value : scale. All columns have the same width.
5. Write a title (Überschrift) above it and check every column against the table.

Example: values 15, 40 and 25. Space: 10 squares.
1 square = 5 → the columns are 3, 8 and 5 squares high. That fits!
(1 square = 1 would be too high: 40 squares.)

A value between two lines? 35 with "1 square = 10" → 3 full squares and a half.

⚠️ Typical mistakes: unequal steps on the number axis (0, 5, 10, 20 …); not starting at 0; forgetting the title or the labels.
💡 Remember: columns STAND, bars LIE.`},
});
addLessons([
  ['spDiagrammZeichnen',5,'math','Daten in Diagrammen darstellen (Säulen-, Balken- & Bilddiagramm)','Данные на диаграммах (столбчатая, полосчатая и с картинками)','Showing data in charts (column chart, bar chart & pictogram)'],
]);

/* a column chart: one grid line = step, `units` grid lines high */
function svgCols(labels, vals, step, units){
  const ox=38, oy=150, uh=Math.floor(120/units), bw=36, gap=18, cols=[BL,RD,GN,OR]; let b='';
  for(let u=0;u<=units;u++){ const y=oy-u*uh;
    b+=`<line x1="${ox}" y1="${y}" x2="290" y2="${y}" stroke="#ddd"/>`+((units<=6||u%2===0)?`<text x="${ox-6}" y="${y+4}" font-size="11" text-anchor="end" fill="${DK}">${u*step}</text>`:''); }
  labels.forEach((l,i)=>{ const x=ox+14+i*(bw+gap), hg=vals[i]/step*uh;
    b+=`<rect x="${x}" y="${oy-hg}" width="${bw}" height="${hg}" fill="${cols[i%4]}" rx="3"/><text x="${x+bw/2}" y="${oy+16}" font-size="12" font-weight="bold" text-anchor="middle" fill="${DK}">${l}</text>`; });
  b+=`<line x1="${ox}" y1="${oy}" x2="290" y2="${oy}" stroke="${DK}" stroke-width="2"/><line x1="${ox}" y1="${oy}" x2="${ox}" y2="${oy-units*uh-8}" stroke="${DK}" stroke-width="2"/>`;
  return SV(300,172,b,300);
}
/* a table with four values and a chart in which exactly one column is wrong */
function wrongColumn(){
  const labels=pick([['5a','5b','5c','5d'],['Mo','Di','Mi','Do']]), step=pick([2,5,10]), units=8;
  const u=[ri(2,7),ri(2,7),ri(2,7),ri(2,7)], bad=ri(0,3), drawn=u.slice();
  drawn[bad]=u[bad]+(u[bad]>=6?-2:u[bad]<=3?2:pick([-2,2]));
  return {labels, bad, step, table:labels.map((l,i)=>`${l}: ${u[i]*step}`).join(', '), right:u[bad]*step, shown:drawn[bad]*step,
    svg:svgCols(labels, drawn.map(x=>x*step), step, units)};
}
function gDiaZ(){
  const h='spDiagrammZeichnen';
  const hoehe=()=>{ const k=pick([2,5,10,20,50]), n=ri(3,9), v=k*n;
    return N(h,`Säulendiagramm: 1 Kästchen steht für ${k}. Wie viele Kästchen hoch wird die Säule für den Wert ${v}?`,`Столбчатая диаграмма: 1 клетка означает ${k}. Сколько клеток в высоту будет столбик для значения ${v}?`,`Column chart: 1 square stands for ${k}. How many squares high is the column for the value ${v}?`,n); };
  const wert=()=>{ const k=pick([2,5,10,20,25]), n=ri(3,9);
    return N(h,`Balkendiagramm: 1 cm steht für ${k} Punkte. Ein Balken ist ${n} cm lang. Für wie viele Punkte steht er?`,`Полосчатая диаграмма: 1 cm означает ${k} очков. Полоса длиной ${n} cm. Сколько очков она показывает?`,`Bar chart: 1 cm stands for ${k} points. A bar is ${n} cm long. How many points does it show?`,k*n); };
  const halb=()=>{ const k=pick([10,20,4,6]), n=ri(2,6), v=k*n+k/2;
    return N(h,`1 Kästchen steht für ${k}. Wie viele Kästchen hoch ist die Säule für ${v}? (Halbe Kästchen sind erlaubt, z. B. 2,5.)`,`1 клетка означает ${k}. Сколько клеток в высоту столбик для ${v}? (Можно половинки, например 2,5.)`,`1 square stands for ${k}. How many squares high is the column for ${v}? (Half squares are allowed, e.g. 2.5.)`,n+0.5); };
  const bild=()=>{ const k=pick([2,4,5,10,20]), n=ri(3,8), sym=pick(['⚽','📚','🚲','🍎']);
    return ri(0,1) ? N(h,`Bilddiagramm: 1 ${sym} steht für ${k} Stück. Wie viele Stück zeigen ${n} ${sym}?`,`Диаграмма с картинками: 1 ${sym} означает ${k} штук. Сколько штук показывают ${n} ${sym}?`,`Pictogram: 1 ${sym} stands for ${k} items. How many items do ${n} ${sym} show?`,k*n)
      : N(h,`Bilddiagramm: 1 ${sym} steht für ${k} Stück. Wie viele ${sym} zeichnest du für ${k*n} Stück?`,`Диаграмма с картинками: 1 ${sym} означает ${k} штук. Сколько ${sym} нужно нарисовать для ${k*n} штук?`,`Pictogram: 1 ${sym} stands for ${k} items. How many ${sym} do you draw for ${k*n} items?`,n); };
  const teil=()=>{ const good=pick([10,20,50]), M=good*ri(good===50?5:6,10), smaller=[1,2,5,10,20].filter(x=>x<good).slice(-3);
    return MC(h,`Der größte Wert ist ${M}. Auf dem Blatt ist Platz für 10 Kästchen nach oben. Welche Einteilung passt?`,`Самое большое значение – ${M}. На листе есть место для 10 клеток вверх. Какое деление подходит?`,`The largest value is ${M}. There is room for 10 squares upwards. Which scale fits?`,
      `1 Kästchen = ${good}`,smaller.map(x=>`1 Kästchen = ${x}`)); };
  const falsch=()=>{ const w=wrongColumn();
    return Q('mc',h,`Tabelle: ${w.table}. Eine Säule im Diagramm ist FALSCH gezeichnet. Welche?`,`Таблица: ${w.table}. Один столбик на диаграмме начерчен НЕВЕРНО. Какой?`,`Table: ${w.table}. One column in the chart is drawn WRONGLY. Which one?`,{opts:w.labels,a:w.bad,noshuffle:true,svg:w.svg}); };
  const tfs=[
    ['Im Säulendiagramm stehen die Rechtecke senkrecht.','На Säulendiagramm прямоугольники стоят вертикально.','In a column chart the rectangles stand upright.',true],
    ['Die Schritte an der Zahlen-Achse dürfen unterschiedlich groß sein, zum Beispiel 0, 5, 10, 20, 50.','Шаги на числовой оси могут быть разными, например 0, 5, 10, 20, 50.','The steps on the number axis may differ, for example 0, 5, 10, 20, 50.',false],
    ['Alle Säulen in einem Diagramm sollen gleich breit sein.','Все столбики на диаграмме должны быть одинаковой ширины.','All columns in a chart should have the same width.',true],
    ['Im Bilddiagramm kann ein halbes Bild für die Hälfte der Anzahl stehen.','На Bilddiagramm половинка значка может означать половину количества.','In a pictogram half a picture can stand for half the number.',true],
    ['Ein Diagramm braucht keine Überschrift.','Диаграмме не нужен заголовок.','A chart does not need a title.',false]];
  const tf=()=>{ const r=pick(tfs); return TF(h,r[0],r[1],r[2],r[3]); };
  return [hoehe(),wert(),teil(),bild(),falsch(),halb(),hoehe(),bild(),tf()];
}
addTests([
  { id:'sp5-diagramm-zeichnen', grade:5, subject:'math', icon:'📊',
    title:{de:'Diagramme zeichnen',ru:'Чертим диаграммы',en:'Drawing charts'},
    desc:{de:'Diagrammarten, Einteilung wählen, Säulenhöhe berechnen',ru:'Виды диаграмм, выбор деления, высота столбиков',en:'Kinds of charts, choosing the scale, column heights'},
    qs:[
      Q('match','spDiagrammZeichnen','Welche Beschreibung passt zu welchem Diagramm?','Какое описание подходит к какой диаграмме?','Which description fits which chart?',{pairs:[['Säulendiagramm','Rechtecke stehen senkrecht'],['Balkendiagramm','Rechtecke liegen waagerecht'],['Bilddiagramm','kleine Bilder stehen für eine Anzahl']],pts:3}),
      N('spDiagrammZeichnen','1 Kästchen steht für 5 Kinder. Wie viele Kästchen hoch wird die Säule für 35 Kinder?','1 клетка означает 5 детей. Сколько клеток в высоту будет столбик для 35 детей?','1 square stands for 5 children. How many squares high is the column for 35 children?',7),
      N('spDiagrammZeichnen','Balkendiagramm: 1 cm steht für 20 Punkte. Wie lang wird der Balken für 140 Punkte?','Полосчатая диаграмма: 1 cm означает 20 очков. Какой длины будет полоса для 140 очков?','Bar chart: 1 cm stands for 20 points. How long is the bar for 140 points?',7,'cm'),
      N('spDiagrammZeichnen','Bilddiagramm: 1 📚 steht für 4 Bücher. Wie viele Bücher zeigen 6 📚?','Диаграмма с картинками: 1 📚 означает 4 книги. Сколько книг показывают 6 📚?','Pictogram: 1 📚 stands for 4 books. How many books do 6 📚 show?',24),
      N('spDiagrammZeichnen','1 Kästchen steht für 10. Wie viele Kästchen hoch ist die Säule für 45? (Halbe Kästchen sind erlaubt.)','1 клетка означает 10. Сколько клеток в высоту столбик для 45? (Можно половинки.)','1 square stands for 10. How many squares high is the column for 45? (Half squares are allowed.)',4.5),
      MC('spDiagrammZeichnen','Der größte Wert ist 90. Du hast Platz für 10 Kästchen nach oben. Welche Einteilung passt?','Самое большое значение – 90. Есть место для 10 клеток вверх. Какое деление подходит?','The largest value is 90. You have room for 10 squares upwards. Which scale fits?','1 Kästchen = 10',['1 Kästchen = 1','1 Kästchen = 2','1 Kästchen = 5']),
      Q('order','spDiagrammZeichnen','Ordne die Schritte beim Zeichnen eines Säulendiagramms.','Расставь шаги построения столбчатой диаграммы.','Order the steps for drawing a column chart.',{items:['größten Wert suchen und Einteilung wählen','Achsen zeichnen und beschriften','Säulen in der richtigen Höhe zeichnen','Überschrift schreiben und alles mit der Tabelle prüfen'],pts:2}),
      TF('spDiagrammZeichnen','Alle Säulen sollen gleich breit sein.','Все столбики должны быть одинаковой ширины.','All columns should have the same width.',true),
      TF('spDiagrammZeichnen','An der Zahlen-Achse darf man die Schritte 0, 5, 10, 20, 50 nehmen.','На числовой оси можно взять шаги 0, 5, 10, 20, 50.','On the number axis you may use the steps 0, 5, 10, 20, 50.',false),
      MC('spDiagrammZeichnen','Was darf bei keinem Diagramm fehlen?','Чего не должно не хватать ни на одной диаграмме?','What must never be missing in a chart?','Überschrift und Beschriftung der Achsen',['mindestens zehn Säulen','ein Foto zum Thema','ein Rahmen aus Sternen']),
      Q('mc','spDiagrammZeichnen','Tabelle: 5a: 6, 5b: 10, 5c: 4, 5d: 8. Eine Säule ist FALSCH gezeichnet. Welche?','Таблица: 5a: 6, 5b: 10, 5c: 4, 5d: 8. Один столбик начерчен НЕВЕРНО. Какой?','Table: 5a: 6, 5b: 10, 5c: 4, 5d: 8. One column is drawn WRONGLY. Which one?',{opts:['5a','5b','5c','5d'],a:2,noshuffle:true,svg:svgCols(['5a','5b','5c','5d'],[6,10,8,8],2,6)}),
    ] },
  { id:'sp5-diagramm-zeichnen-gen', grade:5, subject:'math', icon:'🎲', genTest:true,
    title:{de:'Diagramm-Werkstatt (immer neu)',ru:'Мастерская диаграмм (каждый раз новая)',en:'Chart workshop (new every time)'},
    desc:{de:'Säulenhöhen, Balkenlängen, Bilddiagramme und Fehlersuche',ru:'Высота столбиков, длина полос, диаграммы с картинками и поиск ошибок',en:'Column heights, bar lengths, pictograms and spotting mistakes'},
    gen:gDiaZ },
]);
Object.assign(COACH, {
  spDiagrammZeichnen:[
    {t:'say', ico:'📊', de:`Du lernst, aus einer Tabelle selbst ein Diagramm zu machen. Das Wichtigste ist die Einteilung: Wie viel ist ein Kästchen wert?`,
      ru:`Ты научишься сам делать диаграмму из таблицы. Самое важное – деление (Einteilung): сколько «стоит» одна клетка?`},
    {t:'sort', q:'Zu welchem Diagramm passt der Satz?', tr:{ru:'К какой диаграмме подходит фраза?'}, cats:['Säulendiagramm','Balkendiagramm','Bilddiagramm'],
      items:[['Die Rechtecke stehen senkrecht.',0],['Die Rechtecke liegen waagerecht.',1],['1 🚲 steht für 10 Fahrräder.',2],['Je höher, desto mehr.',0],['Je länger nach rechts, desto mehr.',1],['Ein halbes Symbol ist die Hälfte.',2]]},
    {t:'reveal', title:D('Tabelle: Mo 20, Di 60, Mi 45, Do 80 – Platz für 10 Kästchen','Таблица: Mo 20, Di 60, Mi 45, Do 80 – место для 10 клеток'), lines:[
      D('Größter Wert: 80.','Самое большое значение: 80.'),
      D('1 Kästchen = 5? Dann wäre die Säule 80 : 5 = 16 Kästchen hoch. Zu hoch!','1 клетка = 5? Тогда столбик был бы 80 : 5 = 16 клеток. Слишком высоко!'),
      D('1 Kästchen = 10? 80 : 10 = 8 Kästchen. Passt.','1 клетка = 10? 80 : 10 = 8 клеток. Подходит.'),
      D('Höhen: Mo 2, Di 6, Do 8 Kästchen.','Высоты: Mo 2, Di 6, Do 8 клеток.'),
      D('Mi: 45 liegt zwischen 40 und 50 → 4 ganze Kästchen und ein halbes.','Mi: 45 лежит между 40 и 50 → 4 целые клетки и половинка.')]},
    () => { const k=pick([2,5,10,20]), n=ri(3,9);
      return {t:'num', q:`1 Kästchen steht für ${k}. Wie viele Kästchen hoch wird die Säule für ${k*n}?`, tr:{ru:`1 клетка означает ${k}. Сколько клеток в высоту будет столбик для ${k*n}?`}, a:n,
        hint:D('Höhe = Wert : Einteilung.','Высота = значение : деление.'),
        why:D(`${k*n} : ${k} = ${n}. Die Säule ist ${n} Kästchen hoch.`,`${k*n} : ${k} = ${n}. Столбик высотой ${n} клеток.`)}; },
    () => { const k=pick([5,10,20,25]), n=ri(3,8);
      return {t:'num', q:`Rückwärts: 1 Kästchen steht für ${k}. Eine Säule ist ${n} Kästchen hoch. Welchen Wert zeigt sie?`, tr:{ru:`Наоборот: 1 клетка означает ${k}. Столбик высотой ${n} клеток. Какое значение он показывает?`}, a:k*n,
        hint:D('Jetzt musst du malnehmen: Kästchen · Einteilung.','Теперь нужно умножить: клетки · деление.'),
        why:D(`${n} · ${k} = ${k*n}.`,`${n} · ${k} = ${k*n}.`)}; },
    () => { const good=pick([10,20]), M=good*ri(6,10), opts=good===10?['1 Kästchen = 10','1 Kästchen = 5','1 Kästchen = 2','1 Kästchen = 1']:['1 Kästchen = 20','1 Kästchen = 10','1 Kästchen = 5','1 Kästchen = 2'];
      return {t:'mc', q:`Größter Wert: ${M}. Platz: 10 Kästchen nach oben. Welche Einteilung passt?`, tr:{ru:`Самое большое значение: ${M}. Место: 10 клеток вверх. Какое деление подходит?`}, opts, a:0,
        hint:D('Teile den größten Wert durch die Einteilung. Das Ergebnis darf höchstens 10 sein.','Раздели самое большое значение на деление. Результат должен быть не больше 10.'),
        why:D(`${M} : ${good} = ${M/good} Kästchen – das passt. Mit kleineren Schritten wird die Säule höher als 10 Kästchen.`,`${M} : ${good} = ${M/good} клеток – подходит. С меньшим шагом столбик выше 10 клеток.`)}; },
    {t:'gap', s:'Alle Säulen sind gleich {breit}. Die Schritte an der Zahlen-Achse sind immer {gleich}. Über dem Diagramm steht eine {Überschrift}.', extra:['schräg','bunt'],
      why:D('Nur so kann man die Säulen fair vergleichen und versteht, worum es geht.','Только так столбики можно честно сравнить и понять, о чём диаграмма.')},
    () => { const k=pick([10,20,4]), n=ri(2,5), v=k*n+k/2, sym=pick(['⚽','📚','🍎']);
      return {t:'num', q:`Bilddiagramm: 1 ${sym} steht für ${k}. Im Diagramm sind ${n} ganze ${sym} und ein halbes. Welche Zahl ist das?`, tr:{ru:`Диаграмма с картинками: 1 ${sym} означает ${k}. На диаграмме ${n} целых ${sym} и половинка. Какое это число?`}, a:v,
        hint:D(`Ein halbes Bild ist die Hälfte von ${k}.`,`Половинка значка – это половина от ${k}.`),
        why:D(`${n} · ${k} = ${k*n}. Das halbe Bild sind ${k/2}. Zusammen: ${v}.`,`${n} · ${k} = ${k*n}. Половинка – это ${k/2}. Вместе: ${v}.`)}; },
    () => { const w=wrongColumn();
      return {t:'mc', q:`Tabelle: ${w.table}. Eine Säule ist falsch gezeichnet. Welche?`, tr:{ru:`Таблица: ${w.table}. Один столбик начерчен неверно. Какой?`}, opts:w.labels, a:w.bad, noshuffle:true, svg:w.svg,
        hint:D('Lies jede Säule an der Zahlen-Achse ab und vergleiche mit der Tabelle.','Прочитай высоту каждого столбика по числовой оси и сравни с таблицей.'),
        why:D(`Die Säule ${w.labels[w.bad]} zeigt ${w.shown}, in der Tabelle steht aber ${w.right}.`,`Столбик ${w.labels[w.bad]} показывает ${w.shown}, а в таблице стоит ${w.right}.`)}; },
    {t:'tf', q:'An der Zahlen-Achse darf man so beschriften: 0, 5, 10, 20, 50.', tr:{ru:'Числовую ось можно подписать так: 0, 5, 10, 20, 50.'}, a:false,
      why:D('Die Schritte müssen gleich sein: 0, 5, 10, 15, 20 … Sonst sehen die Säulen falsch aus.','Шаги должны быть одинаковыми: 0, 5, 10, 15, 20 … Иначе столбики выглядят неправильно.')},
    {t:'order', q:'Ordne die Schritte beim Zeichnen.', tr:{ru:'Расставь шаги построения по порядку.'},
      items:['größten Wert suchen','Einteilung wählen','Achsen zeichnen und beschriften','Säulen zeichnen','Überschrift schreiben und prüfen']},
    {t:'num', q:'Bücherei: Mo 30, Di 45, Mi 60, Do 15 Bücher. 1 Kästchen steht für 15 Bücher. Wie viele Kästchen brauchst du für alle vier Säulen zusammen?', tr:{ru:'Библиотека: Mo 30, Di 45, Mi 60, Do 15 книг. 1 клетка означает 15 книг. Сколько клеток нужно на все четыре столбика вместе?'}, a:10,
      hint:D('Rechne jede Säule einzeln: Wert : 15. Dann addiere die vier Höhen.','Посчитай каждый столбик отдельно: значение : 15. Потом сложи четыре высоты.'),
      why:D('30 : 15 = 2, 45 : 15 = 3, 60 : 15 = 4, 15 : 15 = 1. Zusammen 2 + 3 + 4 + 1 = 10 Kästchen.','30 : 15 = 2, 45 : 15 = 3, 60 : 15 = 4, 15 : 15 = 1. Вместе 2 + 3 + 4 + 1 = 10 клеток.')},
  ],
});

/* ================= 3. Umfang von Vielecken & zusammengesetzte Flächen (chapter 7) ================= */
Object.assign(HELP, {
  spZusammengesetzt:{
    de:`🧩 Umfang von Vielecken und zusammengesetzte Flächen
Ein Vieleck hat nur gerade Seiten: Dreieck, Viereck, Fünfeck, Sechseck …

UMFANG eines Vielecks: Laufe einmal außen herum und addiere ALLE Seitenlängen.
Dreieck mit 4 cm, 5 cm und 6 cm: u = 4 + 5 + 6 = 15 cm.
Sind alle Seiten gleich lang (regelmäßiges Vieleck), geht es schneller: u = Anzahl der Seiten · Seitenlänge. Sechseck mit 3 cm: u = 6 · 3 = 18 cm.

FLÄCHENINHALT einer zusammengesetzten Figur (zum Beispiel ein „L"):
Weg 1 – Zerlegen:
1. Zerlege die Figur mit einer Linie in Rechtecke.
2. Berechne fehlende Seitenlängen (ganze Seite minus bekanntes Stück).
3. Berechne jedes Rechteck: A = a · b.
4. Addiere die Teilflächen.
Weg 2 – Ergänzen: Denke dir das große Rechteck drumherum und ZIEHE die fehlende Ecke AB.

Beispiel: L-Figur – unten 8 m, links 6 m, oben 3 m, rechts 2 m.
Zerlegen: linkes Rechteck 3 m · 6 m = 18 m². Rechtes Rechteck: Breite 8 − 3 = 5 m, Höhe 2 m → 10 m². Zusammen 28 m².
Ergänzen: 8 · 6 = 48 m². Fehlende Ecke: 5 m · 4 m = 20 m² → 48 − 20 = 28 m² ✓
Umfang: alle SECHS Seiten! 8 + 2 + 5 + 4 + 3 + 6 = 28 m.

⚠️ Typische Fehler: beim Umfang die Hilfslinie im Inneren mitzählen (sie gehört NICHT zum Rand); eine Seite vergessen; m und m² verwechseln.
💡 Tipp: Schreibe an JEDE Seite ihre Länge, bevor du rechnest. Beide Wege müssen dasselbe Ergebnis liefern.`,
    ru:`🧩 Периметр многоугольников и составные фигуры
У многоугольника (Vieleck) только прямые стороны: треугольник, четырёхугольник, пятиугольник, шестиугольник …

ПЕРИМЕТР (Umfang) многоугольника: обойди фигуру один раз снаружи и сложи ВСЕ длины сторон.
Треугольник со сторонами 4 cm, 5 cm и 6 cm: u = 4 + 5 + 6 = 15 cm.
Если все стороны равны (правильный многоугольник – regelmäßiges Vieleck), можно быстрее: u = число сторон · длина стороны. Шестиугольник со стороной 3 cm: u = 6 · 3 = 18 cm.

ПЛОЩАДЬ (Flächeninhalt) составной фигуры (например, в форме буквы «L»):
Способ 1 – разбить (Zerlegen):
1. Раздели фигуру одной линией на прямоугольники.
2. Найди неизвестные стороны (вся сторона минус известная часть).
3. Вычисли каждый прямоугольник: A = a · b.
4. Сложи площади частей.
Способ 2 – дополнить (Ergänzen): представь большой прямоугольник вокруг фигуры и ВЫЧТИ недостающий угол.

Пример: фигура «L» – внизу 8 m, слева 6 m, сверху 3 m, справа 2 m.
Разбиваем: левый прямоугольник 3 m · 6 m = 18 m². Правый: ширина 8 − 3 = 5 m, высота 2 m → 10 m². Вместе 28 m².
Дополняем: 8 · 6 = 48 m². Недостающий угол: 5 m · 4 m = 20 m² → 48 − 20 = 28 m² ✓
Периметр: все ШЕСТЬ сторон! 8 + 2 + 5 + 4 + 3 + 6 = 28 m.

⚠️ Типичные ошибки: в периметр включают вспомогательную линию внутри (она НЕ является границей); забывают одну сторону; путают m и m².
💡 Совет: подпиши длину у КАЖДОЙ стороны, прежде чем считать. Оба способа должны дать один и тот же ответ.`,
    en:`🧩 Perimeter of polygons and composite shapes
A polygon (Vieleck) has only straight sides: triangle, quadrilateral, pentagon, hexagon …

PERIMETER (Umfang) of a polygon: walk around the outside once and add ALL the side lengths.
Triangle with 4 cm, 5 cm and 6 cm: u = 4 + 5 + 6 = 15 cm.
If all sides have the same length (regular polygon), it is quicker: u = number of sides · side length. Hexagon with 3 cm: u = 6 · 3 = 18 cm.

AREA (Flächeninhalt) of a composite shape (for example an "L"):
Way 1 – split it (Zerlegen):
1. Split the shape into rectangles with one line.
2. Work out missing side lengths (whole side minus the known part).
3. Calculate each rectangle: A = a · b.
4. Add the part areas.
Way 2 – complete it (Ergänzen): imagine the big rectangle around the shape and SUBTRACT the missing corner.

Example: L-shape – bottom 8 m, left 6 m, top 3 m, right 2 m.
Split: left rectangle 3 m · 6 m = 18 m². Right rectangle: width 8 − 3 = 5 m, height 2 m → 10 m². Together 28 m².
Complete: 8 · 6 = 48 m². Missing corner: 5 m · 4 m = 20 m² → 48 − 20 = 28 m² ✓
Perimeter: all SIX sides! 8 + 2 + 5 + 4 + 3 + 6 = 28 m.

⚠️ Typical mistakes: counting the helper line inside as part of the perimeter (it is NOT on the edge); forgetting a side; mixing up m and m².
💡 Tip: write the length on EVERY side before you calculate. Both ways must give the same result.`},
});
addLessons([
  ['spZusammengesetzt',5,'math','Umfang von Vielecken & zusammengesetzte Flächen','Периметр многоугольников и составные фигуры','Perimeter of polygons & composite shapes'],
]);

/* an L-shape: bottom W, left H, top a, right b (the top right corner is missing) */
function svgL(W,H,a,b,unit){
  const s=Math.min(190/W,120/H), ox=52, oy=24, X=v=>(ox+v*s).toFixed(1), Y=v=>(oy+v*s).toFixed(1), T='font-size="13" font-weight="bold" fill="'+DK+'"';
  return SV(300,oy+H*s+30,
    `<polygon points="${X(0)},${Y(0)} ${X(a)},${Y(0)} ${X(a)},${Y(H-b)} ${X(W)},${Y(H-b)} ${X(W)},${Y(H)} ${X(0)},${Y(H)}" fill="${FI}" stroke="${BL}" stroke-width="3" stroke-linejoin="round"/>`+
    `<text x="${X(a/2)}" y="${oy-8}" text-anchor="middle" ${T}>${a} ${unit}</text><text x="${ox-8}" y="${Y(H/2)}" text-anchor="end" ${T}>${H} ${unit}</text>`+
    `<text x="${X(W/2)}" y="${(oy+H*s+18).toFixed(1)}" text-anchor="middle" ${T}>${W} ${unit}</text><text x="${(ox+W*s+6).toFixed(1)}" y="${Y(H-b/2)}" ${T}>${b} ${unit}</text>`,300);
}
const mkL=()=>{ const W=ri(6,12), H=ri(5,9), a=ri(2,W-2), b=ri(2,H-2), unit=pick(['m','cm']);
  return {W,H,a,b,unit,A:a*H+(W-a)*b,U:2*(W+H),svg:svgL(W,H,a,b,unit)}; };
const VIELECK=[[3,'Dreieck','треугольник','triangle'],[5,'Fünfeck','пятиугольник','pentagon'],[6,'Sechseck','шестиугольник','hexagon'],[8,'Achteck','восьмиугольник','octagon']];
function gZus(){
  const h='spZusammengesetzt';
  const summe=()=>{ const n=pick([3,4,5]), s=[]; for(let i=0;i<n;i++) s.push(ri(3,12)); const nm={3:['Dreieck','треугольника','triangle'],4:['Viereck','четырёхугольника','quadrilateral'],5:['Fünfeck','пятиугольника','pentagon']}[n];
    return N(h,`Ein ${nm[0]} hat die Seitenlängen ${s.map(x=>x+' cm').join(', ')}. Wie groß ist der Umfang?`,`Стороны ${nm[1]}: ${s.map(x=>x+' cm').join(', ')}. Чему равен периметр?`,`A ${nm[2]} has the side lengths ${s.map(x=>x+' cm').join(', ')}. What is the perimeter?`,s.reduce((x,y)=>x+y,0),'cm'); };
  const regel=()=>{ const v=pick(VIELECK), a=ri(3,12);
    return N(h,`Ein regelmäßiges ${v[1]} hat ${v[0]} gleich lange Seiten von je ${a} cm. Wie groß ist der Umfang?`,`У правильного многоугольника (${v[2]}) ${v[0]} равных сторон по ${a} cm. Чему равен периметр?`,`A regular ${v[3]} has ${v[0]} equal sides of ${a} cm each. What is the perimeter?`,v[0]*a,'cm'); };
  const rueck=()=>{ const v=pick(VIELECK), a=ri(4,11);
    return N(h,`Ein regelmäßiges ${v[1]} (${v[0]} gleich lange Seiten) hat den Umfang ${v[0]*a} cm. Wie lang ist eine Seite?`,`Периметр правильного многоугольника (${v[2]}, ${v[0]} равных сторон) равен ${v[0]*a} cm. Какова длина одной стороны?`,`A regular ${v[3]} (${v[0]} equal sides) has the perimeter ${v[0]*a} cm. How long is one side?`,a,'cm'); };
  const lA=()=>{ const L=mkL();
    return N(h,'Berechne den Flächeninhalt der Figur. (Zerlege sie in zwei Rechtecke.)','Вычисли площадь фигуры. (Разбей её на два прямоугольника.)','Calculate the area of the shape. (Split it into two rectangles.)',L.A,L.unit+'²',{svg:L.svg,pts:2}); };
  const lU=()=>{ const L=mkL();
    return N(h,'Berechne den Umfang der Figur. (Bestimme zuerst die zwei fehlenden Seitenlängen.)','Вычисли периметр фигуры. (Сначала найди две неизвестные стороны.)','Calculate the perimeter of the shape. (First find the two missing side lengths.)',L.U,L.unit,{svg:L.svg,pts:2}); };
  const lS=()=>{ const L=mkL();
    return N(h,'Wie lang ist die waagerechte Seite in der Mitte der Figur (die Stufe)?','Какова длина горизонтальной стороны в середине фигуры (ступеньки)?','How long is the horizontal side in the middle of the shape (the step)?',L.W-L.a,L.unit,{svg:L.svg}); };
  const plus=()=>{ const a=ri(5,9), b=ri(3,6), q=ri(2,4);
    return N(h,`Ein Beet besteht aus einem Rechteck (${a} m lang, ${b} m breit) und einem Quadrat mit ${q} m Seitenlänge. Wie groß ist die ganze Fläche?`,`Грядка состоит из прямоугольника (${a} m в длину, ${b} m в ширину) и квадрата со стороной ${q} m. Чему равна вся площадь?`,`A flower bed consists of a rectangle (${a} m long, ${b} m wide) and a square with sides of ${q} m. What is the total area?`,a*b+q*q,'m²'); };
  const minus=()=>{ const a=ri(8,12), b=ri(5,7), q=ri(2,4);
    return N(h,`Aus einer Platte (${a} cm lang, ${b} cm breit) wird an einer Ecke ein Quadrat mit ${q} cm Seitenlänge herausgeschnitten. Wie groß ist die Restfläche?`,`Из пластины (${a} cm в длину, ${b} cm в ширину) в углу вырезают квадрат со стороной ${q} cm. Какова площадь остатка?`,`From a board (${a} cm long, ${b} cm wide) a square with sides of ${q} cm is cut out at one corner. What is the remaining area?`,a*b-q*q,'cm²'); };
  const tfs=[
    ['Beim Umfang zählt eine Hilfslinie im Inneren der Figur nicht mit.','Вспомогательная линия внутри фигуры в периметр не входит.','A helper line inside the shape does not count for the perimeter.',true],
    ['Den Flächeninhalt einer L-Figur findet man, indem man alle Seiten addiert.','Площадь фигуры «L» находят, складывая все стороны.','You find the area of an L-shape by adding all sides.',false],
    ['Ein regelmäßiges Fünfeck mit 4 cm Seitenlänge hat 20 cm Umfang.','Правильный пятиугольник со стороной 4 cm имеет периметр 20 cm.','A regular pentagon with sides of 4 cm has a perimeter of 20 cm.',true],
    ['Flächeninhalte gibt man in m an, Umfänge in m².','Площадь записывают в m, а периметр – в m².','Areas are given in m, perimeters in m².',false]];
  const tf=()=>{ const r=pick(tfs); return TF(h,r[0],r[1],r[2],r[3]); };
  return [summe(),regel(),lS(),lA(),plus(),lU(),minus(),rueck(),tf()];
}
addTests([
  { id:'sp5-zusammengesetzt', grade:5, subject:'math', icon:'🧩',
    title:{de:'Vielecke & zusammengesetzte Flächen',ru:'Многоугольники и составные фигуры',en:'Polygons & composite shapes'},
    desc:{de:'Umfang von Vielecken, Flächen zerlegen und ergänzen',ru:'Периметр многоугольников, разбиение и дополнение фигур',en:'Perimeter of polygons, splitting and completing shapes'},
    qs:[
      N('spZusammengesetzt','Ein Dreieck hat die Seitenlängen 7 cm, 9 cm und 12 cm. Wie groß ist der Umfang?','Стороны треугольника: 7 cm, 9 cm и 12 cm. Чему равен периметр?','A triangle has the side lengths 7 cm, 9 cm and 12 cm. What is the perimeter?',28,'cm'),
      N('spZusammengesetzt','Ein regelmäßiges Sechseck hat Seiten von je 8 cm. Wie groß ist der Umfang?','У правильного шестиугольника стороны по 8 cm. Чему равен периметр?','A regular hexagon has sides of 8 cm each. What is the perimeter?',48,'cm'),
      N('spZusammengesetzt','Ein regelmäßiges Fünfeck hat den Umfang 45 cm. Wie lang ist eine Seite?','Периметр правильного пятиугольника равен 45 cm. Какова длина одной стороны?','A regular pentagon has the perimeter 45 cm. How long is one side?',9,'cm'),
      N('spZusammengesetzt','Wie lang ist die waagerechte Seite in der Mitte der Figur (die Stufe)?','Какова длина горизонтальной стороны в середине фигуры (ступеньки)?','How long is the horizontal side in the middle of the shape (the step)?',6,'m',{svg:svgL(10,7,4,3,'m')}),
      N('spZusammengesetzt','Berechne den Flächeninhalt der Figur.','Вычисли площадь фигуры.','Calculate the area of the shape.',46,'m²',{svg:svgL(10,7,4,3,'m'),pts:2}),
      N('spZusammengesetzt','Berechne den Umfang der Figur.','Вычисли периметр фигуры.','Calculate the perimeter of the shape.',34,'m',{svg:svgL(10,7,4,3,'m'),pts:2}),
      MC('spZusammengesetzt','Aus einem Blatt (12 cm lang, 8 cm breit) wird ein Quadrat mit 3 cm Seitenlänge herausgeschnitten. Welche Rechnung gibt die Restfläche?','Из листа (12 cm на 8 cm) вырезают квадрат со стороной 3 cm. Какое вычисление даёт площадь остатка?','From a sheet (12 cm long, 8 cm wide) a square with sides of 3 cm is cut out. Which calculation gives the remaining area?','12 · 8 − 3 · 3',['12 · 8 + 3 · 3','12 + 8 − 3','(12 − 3) · (8 − 3)']),
      N('spZusammengesetzt','Eine Terrasse besteht aus einem Rechteck (6 m lang, 4 m breit) und einem Quadrat mit 3 m Seitenlänge. Wie groß ist die ganze Fläche?','Терраса состоит из прямоугольника (6 m на 4 m) и квадрата со стороной 3 m. Чему равна вся площадь?','A terrace consists of a rectangle (6 m long, 4 m wide) and a square with sides of 3 m. What is the total area?',33,'m²'),
      Q('order','spZusammengesetzt','Ordne die Schritte für den Flächeninhalt einer zusammengesetzten Figur.','Расставь шаги вычисления площади составной фигуры.','Order the steps for the area of a composite shape.',{items:['Figur in Rechtecke zerlegen','fehlende Seitenlängen berechnen','Flächeninhalt jedes Rechtecks berechnen','Teilflächen addieren'],pts:2}),
      TF('spZusammengesetzt','Beim Umfang einer L-Figur zählt man die Hilfslinie im Inneren mit.','В периметр фигуры «L» входит вспомогательная линия внутри.','For the perimeter of an L-shape you count the helper line inside.',false),
      TF('spZusammengesetzt','Zerlegen und Ergänzen führen zum selben Flächeninhalt.','Разбиение и дополнение дают одну и ту же площадь.','Splitting and completing lead to the same area.',true),
    ] },
  { id:'sp5-zusammengesetzt-gen', grade:5, subject:'math', icon:'🎲', genTest:true,
    title:{de:'Vielecke & L-Figuren (immer neu)',ru:'Многоугольники и фигуры «L» (каждый раз новые)',en:'Polygons & L-shapes (new every time)'},
    desc:{de:'Umfang und Flächeninhalt mit immer neuen Zahlen',ru:'Периметр и площадь с новыми числами',en:'Perimeter and area with new numbers every time'},
    gen:gZus },
]);
Object.assign(COACH, {
  spZusammengesetzt:[
    {t:'say', ico:'🧩', de:`Du lernst zwei Dinge: den Umfang von jedem Vieleck und den Flächeninhalt von Figuren, die aus Rechtecken zusammengesetzt sind.`,
      ru:`Ты научишься двум вещам: находить периметр любого многоугольника (Vieleck) и площадь фигур, составленных из прямоугольников.`,
      ex:D('Umfang = einmal außen herum = alle Seiten addieren.','Периметр (Umfang) = один раз вокруг = сложить все стороны.')},
    () => { const s=[ri(3,9),ri(3,9),ri(3,9),ri(3,9),ri(3,9)], u=s.reduce((x,y)=>x+y,0);
      return {t:'num', q:`Ein Fünfeck hat die Seiten ${s.map(x=>x+' cm').join(', ')}. Wie groß ist der Umfang?`, tr:{ru:`Стороны пятиугольника: ${s.map(x=>x+' cm').join(', ')}. Чему равен периметр?`}, a:u, unit:'cm',
        hint:D('Addiere alle fünf Seitenlängen.','Сложи все пять длин сторон.'),
        why:D(`${s.join(' + ')} = ${u} cm.`,`${s.join(' + ')} = ${u} cm.`)}; },
    () => { const v=pick(VIELECK), a=ri(4,9);
      return {t:'num', q:`Ein regelmäßiges ${v[1]} hat ${v[0]} gleich lange Seiten. Jede ist ${a} cm lang. Umfang?`, tr:{ru:`У правильного многоугольника (${v[2]}) ${v[0]} равных сторон. Каждая длиной ${a} cm. Периметр?`}, a:v[0]*a, unit:'cm',
        hint:D('Gleiche Seiten: Du darfst malnehmen statt addieren.','Стороны равны: можно умножить вместо сложения.'),
        why:D(`${v[0]} · ${a} cm = ${v[0]*a} cm.`,`${v[0]} · ${a} cm = ${v[0]*a} cm.`)}; },
    {t:'say', ico:'✂️', de:`Für ein Rechteck kennst du A = a · b. Eine L-Figur ist kein Rechteck. Trick: Zerlege sie mit einer Linie in zwei Rechtecke und addiere die beiden Flächen.`,
      ru:`Для прямоугольника ты знаешь A = a · b. Фигура «L» – не прямоугольник. Приём: раздели её одной линией на два прямоугольника и сложи две площади.`},
    {t:'reveal', title:D('L-Figur: unten 9 m, links 5 m, oben 4 m, rechts 2 m','Фигура «L»: внизу 9 m, слева 5 m, сверху 4 m, справа 2 m'), lines:[
      D('Zerlege senkrecht: links ein Rechteck 4 m breit und 5 m hoch.','Делим вертикально: слева прямоугольник шириной 4 m и высотой 5 m.'),
      D('Linkes Rechteck: 4 · 5 = 20 m².','Левый прямоугольник: 4 · 5 = 20 m².'),
      D('Rechtes Rechteck: Breite fehlt! 9 − 4 = 5 m. Höhe 2 m.','Правый прямоугольник: ширина неизвестна! 9 − 4 = 5 m. Высота 2 m.'),
      D('Rechtes Rechteck: 5 · 2 = 10 m².','Правый прямоугольник: 5 · 2 = 10 m².'),
      D('Zusammen: 20 + 10 = 30 m².','Вместе: 20 + 10 = 30 m².')]},
    () => { const L=mkL();
      return {t:'num', q:'Wie lang ist die waagerechte Seite in der Mitte (die Stufe)?', tr:{ru:'Какова длина горизонтальной стороны в середине (ступеньки)?'}, a:L.W-L.a, unit:L.unit, svg:L.svg,
        hint:D('Ganze untere Seite minus obere Seite.','Вся нижняя сторона минус верхняя сторона.'),
        why:D(`${L.W} − ${L.a} = ${L.W-L.a} ${L.unit}. Oben und Stufe zusammen sind so lang wie unten.`,`${L.W} − ${L.a} = ${L.W-L.a} ${L.unit}. Верх и ступенька вместе равны нижней стороне.`)}; },
    () => { const L=mkL();
      return {t:'num', q:'Berechne den Flächeninhalt der Figur.', tr:{ru:'Вычисли площадь фигуры.'}, a:L.A, unit:L.unit+'²', svg:L.svg,
        hint:D(`Linkes Rechteck: ${L.a} breit, ${L.H} hoch. Rechtes Rechteck: Breite ${L.W} − ${L.a}, Höhe ${L.b}.`,`Левый прямоугольник: ширина ${L.a}, высота ${L.H}. Правый: ширина ${L.W} − ${L.a}, высота ${L.b}.`),
        why:D(`${L.a} · ${L.H} = ${L.a*L.H} und ${L.W-L.a} · ${L.b} = ${(L.W-L.a)*L.b}. Zusammen ${L.A} ${L.unit}².`,`${L.a} · ${L.H} = ${L.a*L.H} и ${L.W-L.a} · ${L.b} = ${(L.W-L.a)*L.b}. Вместе ${L.A} ${L.unit}².`)}; },
    {t:'order', q:'Ordne die Schritte für den Flächeninhalt.', tr:{ru:'Расставь шаги вычисления площади.'},
      items:['in Rechtecke zerlegen','fehlende Seiten berechnen','jedes Rechteck: a · b','Teilflächen addieren']},
    {t:'mc', q:'Zweiter Weg (Ergänzen): Aus einem Rechteck mit 10 cm und 6 cm fehlt an der Ecke ein Quadrat mit 2 cm. Welche Rechnung passt?', tr:{ru:'Второй способ (Ergänzen): у прямоугольника 10 cm на 6 cm в углу не хватает квадрата со стороной 2 cm. Какое вычисление подходит?'},
      opts:['10 · 6 − 2 · 2','10 · 6 + 2 · 2','10 + 6 − 2','(10 − 2) · (6 − 2)'], a:0,
      hint:D('Erst das ganze Rechteck berechnen. Was passiert mit dem fehlenden Stück?','Сначала вычисли весь прямоугольник. Что делать с недостающим куском?'),
      why:D('Ganzes Rechteck 60 cm², das fehlende Quadrat 4 cm². Man zieht es ab: 56 cm².','Весь прямоугольник 60 cm², недостающий квадрат 4 cm². Его вычитают: 56 cm².')},
    () => { const L=mkL(), s=L.W-L.a, v=L.H-L.b;
      return {t:'num', q:'Berechne den Umfang der Figur. Achtung: Sie hat sechs Seiten.', tr:{ru:'Вычисли периметр фигуры. Внимание: у неё шесть сторон.'}, a:L.U, unit:L.unit, svg:L.svg,
        hint:D('Zwei Seiten sind nicht beschriftet. Berechne sie zuerst: unten − oben und links − rechts.','Две стороны не подписаны. Сначала найди их: низ − верх и левая − правая.'),
        why:D(`Fehlende Seiten: ${s} und ${v}. ${L.W} + ${L.b} + ${s} + ${v} + ${L.a} + ${L.H} = ${L.U} ${L.unit}.`,`Неизвестные стороны: ${s} и ${v}. ${L.W} + ${L.b} + ${s} + ${v} + ${L.a} + ${L.H} = ${L.U} ${L.unit}.`)}; },
    {t:'gap', s:'Beim Umfang werden alle Seiten {addiert}. Beim Flächeninhalt eines Rechtecks werden Länge und Breite {multipliziert}. Eine Fläche misst man zum Beispiel in {m²}.', extra:['halbiert','m'],
      why:D('Umfang ist eine Länge (m, cm). Flächeninhalt ist eine Fläche (m², cm²).','Периметр – это длина (m, cm). Площадь измеряют в квадратных единицах (m², cm²).')},
    {t:'tf', q:'Die Hilfslinie, mit der du die Figur zerlegst, gehört zum Umfang.', tr:{ru:'Вспомогательная линия, которой ты делишь фигуру, входит в периметр.'}, a:false,
      why:D('Zum Umfang gehört nur der Rand außen. Die Hilfslinie liegt innen.','В периметр входит только внешняя граница. Вспомогательная линия лежит внутри.')},
    () => { const a=ri(4,6), b=ri(3,4), c=ri(2,3), p=pick([10,20]), A=a*b+c*c;
      return {t:'num', q:`Ein Zimmer besteht aus einem Rechteck (${a} m lang, ${b} m breit) und einer Nische: ein Quadrat mit ${c} m Seitenlänge. 1 m² Teppich kostet ${p} €. Was kostet der Teppich für das ganze Zimmer?`, tr:{ru:`Комната состоит из прямоугольника (${a} m на ${b} m) и ниши – квадрата со стороной ${c} m. 1 m² ковра стоит ${p} €. Сколько стоит ковёр на всю комнату?`}, a:A*p, unit:'€',
        hint:D('Erst die ganze Fläche in m² berechnen, dann mit dem Preis malnehmen.','Сначала найди всю площадь в m², потом умножь на цену.'),
        why:D(`${a} · ${b} = ${a*b} m² und ${c} · ${c} = ${c*c} m². Zusammen ${A} m². ${A} · ${p} € = ${A*p} €.`,`${a} · ${b} = ${a*b} m² и ${c} · ${c} = ${c*c} m². Вместе ${A} m². ${A} · ${p} € = ${A*p} €.`)}; },
  ],
});

/* ================= 4. Dezimalzahlen: Zehntel, Hundertstel & Vergleichen (chapter 8) ================= */
Object.assign(HELP, {
  spDezimal:{
    de:`🔟 Dezimalzahlen lesen, schreiben und vergleichen
Eine Dezimalzahl (Kommazahl) hat ein Komma. Links vom Komma stehen die Ganzen, rechts die Teile eines Ganzen.

Stellenwerttafel:  Z  E , z  h  t
z = Zehntel (1/10) · h = Hundertstel (1/100) · t = Tausendstel (1/1000)
4,37 = 4 Einer + 3 Zehntel + 7 Hundertstel. Sprich: „vier Komma drei sieben" – nicht „Komma siebenunddreißig"!

Bruch → Dezimalzahl:
7/10 = 0,7 · 3/100 = 0,03 · 45/100 = 0,45 · 2 9/10 = 2,9
So viele Nullen der Nenner hat, so viele Stellen stehen hinter dem Komma.
Wichtige Paare: 1/2 = 0,5 · 1/4 = 0,25 · 3/4 = 0,75 · 1/5 = 0,2.

Endnullen ändern nichts: 0,5 = 0,50 = 0,500 (5 Zehntel sind 50 Hundertstel).

Vergleichen:
1. Erst die Ganzen vergleichen: 3,2 > 2,9.
2. Sind sie gleich, vergleiche Stelle für Stelle nach dem Komma: 0,47 und 0,5 → Zehntel: 4 < 5, also 0,47 < 0,5.
Trick: gleich viele Nachkommastellen machen: 0,5 = 0,50 und 0,47 < 0,50.

Am Zahlenstrahl: Von 0 bis 1 sind es 10 Zehntel-Schritte (0,1; 0,2; … 0,9). Zwischen 0,3 und 0,4 liegen wieder 10 Hundertstel-Schritte (0,31; 0,32; …).

Größen mit Komma: 1,5 m = 1 m 50 cm · 0,25 kg = 250 g · 2,05 € = 2 € 5 ct.

⚠️ Typischer Fehler: denken, 0,47 sei größer als 0,5, weil 47 größer als 5 ist. Nicht die LÄNGE entscheidet, sondern die erste Stelle, die verschieden ist!
💡 Merke: Zehntel – Hundertstel – Tausendstel: Jede Stelle ist 10-mal kleiner als die davor.`,
    ru:`🔟 Десятичные дроби (Dezimalzahlen): читаем, пишем и сравниваем
У десятичной дроби есть запятая (Komma). Слева от запятой стоят целые, справа – части целого.

Таблица разрядов:  Z  E , z  h  t
z = десятые (Zehntel, 1/10) · h = сотые (Hundertstel, 1/100) · t = тысячные (Tausendstel, 1/1000)
4,37 = 4 единицы + 3 десятых + 7 сотых. По-немецки читают по цифрам: „vier Komma drei sieben" – а не „Komma siebenunddreißig"!

Обыкновенная дробь → десятичная:
7/10 = 0,7 · 3/100 = 0,03 · 45/100 = 0,45 · 2 9/10 = 2,9
Сколько нулей в знаменателе, столько цифр после запятой.
Важные пары: 1/2 = 0,5 · 1/4 = 0,25 · 3/4 = 0,75 · 1/5 = 0,2.

Нули в конце ничего не меняют: 0,5 = 0,50 = 0,500 (5 десятых – это 50 сотых).

Сравнение:
1. Сначала сравни целые части: 3,2 > 2,9.
2. Если они равны, сравнивай по разрядам после запятой: 0,47 и 0,5 → десятые: 4 < 5, значит 0,47 < 0,5.
Приём: сделай одинаковое число цифр после запятой: 0,5 = 0,50 и 0,47 < 0,50.

На числовом луче (Zahlenstrahl): от 0 до 1 – 10 шагов по одной десятой (0,1; 0,2; … 0,9). Между 0,3 и 0,4 снова 10 шагов по одной сотой (0,31; 0,32; …).

Величины с запятой: 1,5 m = 1 m 50 cm · 0,25 kg = 250 g · 2,05 € = 2 € 5 ct.

⚠️ Типичная ошибка: думать, что 0,47 больше, чем 0,5, потому что 47 больше 5. Решает не ДЛИНА числа, а первый разряд, в котором цифры разные!
💡 Запомни: десятые – сотые – тысячные: каждый разряд в 10 раз меньше предыдущего.`,
    en:`🔟 Decimals (Dezimalzahlen): reading, writing and comparing
A decimal number has a comma (in German) – a decimal point in English. To the left are the wholes, to the right the parts of a whole.

Place value table:  Z  E , z  h  t
z = tenths (Zehntel, 1/10) · h = hundredths (Hundertstel, 1/100) · t = thousandths (Tausendstel, 1/1000)
4,37 = 4 ones + 3 tenths + 7 hundredths. In German you say the digits one by one: „vier Komma drei sieben" – not „Komma siebenunddreißig"!

Fraction → decimal:
7/10 = 0,7 · 3/100 = 0,03 · 45/100 = 0,45 · 2 9/10 = 2,9
As many zeros as the denominator has, that many digits come after the comma.
Important pairs: 1/2 = 0,5 · 1/4 = 0,25 · 3/4 = 0,75 · 1/5 = 0,2.

Zeros at the end change nothing: 0,5 = 0,50 = 0,500 (5 tenths are 50 hundredths).

Comparing:
1. Compare the wholes first: 3,2 > 2,9.
2. If they are equal, compare place by place after the comma: 0,47 and 0,5 → tenths: 4 < 5, so 0,47 < 0,5.
Trick: give both the same number of decimal places: 0,5 = 0,50 and 0,47 < 0,50.

On the number line: from 0 to 1 there are 10 steps of one tenth (0,1; 0,2; … 0,9). Between 0,3 and 0,4 there are again 10 steps of one hundredth (0,31; 0,32; …).

Quantities with a comma: 1,5 m = 1 m 50 cm · 0,25 kg = 250 g · 2,05 € = 2 € 5 ct.

⚠️ Typical mistake: thinking 0,47 is larger than 0,5 because 47 is larger than 5. Not the LENGTH decides but the first place that differs!
💡 Remember: tenths – hundredths – thousandths: each place is 10 times smaller than the one before.`},
});
addLessons([
  ['spDezimal',5,'math','Dezimalzahlen: Zehntel, Hundertstel & Vergleichen','Десятичные дроби: десятые, сотые и сравнение','Decimals: tenths, hundredths & comparing'],
]);

/* a pair of decimals to compare: {A, B, w} – w: 0 = A is larger, 1 = B is larger, 2 = equal; why in de / ru */
function dezPaar(){
  const k=ri(0,3), g=ri(0,3);
  if(k===0){ const x=ri(3,9), y=ri(1,x-1), z=ri(1,9), r={A:`${g},${x}`, B:`${g},${y}${z}`, w:0};      // 0,6 and 0,58
    r.de=`Zehntel: ${x} > ${y}. Mit gleich vielen Stellen: ${g},${x}0 > ${g},${y}${z}.`; r.ru=`Десятые: ${x} > ${y}. С одинаковым числом цифр: ${g},${x}0 > ${g},${y}${z}.`; return ri(0,1)?r:{A:r.B,B:r.A,w:1,de:r.de,ru:r.ru}; }
  if(k===1){ const x=ri(1,9), z=ri(1,9), r={A:`${g},${x}`, B:`${g},${x}${z}`, w:1};                    // 0,4 and 0,45
    r.de=`Die Zehntel sind gleich. Hundertstel: ${g},${x} = ${g},${x}0, und 0 < ${z}.`; r.ru=`Десятые равны. Сотые: ${g},${x} = ${g},${x}0, а 0 < ${z}.`; return ri(0,1)?r:{A:r.B,B:r.A,w:0,de:r.de,ru:r.ru}; }
  if(k===2){ const x=ri(1,9), r={A:`${g},${x}`, B:`${g},${x}0`, w:2};                                 // 0,7 and 0,70
    r.de=`Eine Null am Ende ändert nichts: ${x} Zehntel sind ${x}0 Hundertstel.`; r.ru=`Нуль в конце ничего не меняет: ${x} десятых – это ${x}0 сотых.`; return r; }
  const a=ri(1,8), x=ri(6,9), y=ri(1,4), z=ri(1,9), r={A:`${a},${x}${z}`, B:`${a+1},${y}`, w:1};       // 2,95 and 3,1
  r.de=`Erst die Ganzen vergleichen: ${a} < ${a+1}. Die Stellen nach dem Komma sind dann egal.`; r.ru=`Сначала сравниваем целые: ${a} < ${a+1}. Цифры после запятой уже не важны.`; return ri(0,1)?r:{A:r.B,B:r.A,w:0,de:r.de,ru:r.ru};
}
/* four different decimals between 0 and 1 in ascending order, tenths and hundredths mixed */
function dezReihe(){
  const s=new Set(); s.add(ri(1,9)*10); while(s.size<2) s.add(ri(1,9)*10); while(s.size<4){ const v=ri(1,99); if(v%10) s.add(v); }
  return [...s].sort((a,b)=>a-b).map(v=>kom(v/100));
}
function gDezi(){
  const h='spDezimal';
  const bruch=()=>{ const k=ri(0,2);
    if(k===0){ const n=ri(1,9); return N(h,`Schreibe als Dezimalzahl: ${n}/10`,`Запиши десятичной дробью: ${n}/10`,`Write as a decimal: ${n}/10`,n/10); }
    if(k===1){ const n=pick([ri(1,9),ri(11,99)]); return N(h,`Schreibe als Dezimalzahl: ${n}/100`,`Запиши десятичной дробью: ${n}/100`,`Write as a decimal: ${n}/100`,n/100); }
    const g=ri(1,9), n=ri(1,9); return N(h,`Schreibe als Dezimalzahl: ${g} Ganze und ${n}/10`,`Запиши десятичной дробью: ${g} целых и ${n}/10`,`Write as a decimal: ${g} wholes and ${n}/10`,(g*10+n)/10); };
  const stelle=()=>{ const d=samp([1,2,3,4,5,6,7,8,9],4), i=ri(1,3), nm=[['Zehntelstelle','десятых (Zehntel)','tenths'],['Hundertstelstelle','сотых (Hundertstel)','hundredths'],['Tausendstelstelle','тысячных (Tausendstel)','thousandths']][i-1], z=`${d[0]},${d[1]}${d[2]}${d[3]}`;
    return N(h,`Welche Ziffer steht in ${z} an der ${nm[0]}?`,`Какая цифра стоит в числе ${z} в разряде ${nm[1]}?`,`Which digit is in the ${nm[2]} place of ${z}?`,d[i]); };
  const vergl=()=>{ const p=dezPaar();
    return Q('mc',h,`Welche Zahl ist größer: ${p.A} oder ${p.B}?`,`Какое число больше: ${p.A} или ${p.B}?`,`Which number is larger: ${p.A} or ${p.B}?`,{opts:[p.A,p.B,'beide sind gleich groß'],a:p.w,noshuffle:true}); };
  const ordnen=()=>Q('order',h,'Ordne die Zahlen. Beginne mit der kleinsten.','Расположи числа по порядку. Начни с самого маленького.','Order the numbers. Start with the smallest.',{items:dezReihe(),pts:2});
  const mitte=()=>{ const a=ri(1,8);
    return N(h,`Welche Zahl liegt genau in der Mitte zwischen 0,${a} und 0,${a+1}?`,`Какое число лежит ровно посередине между 0,${a} и 0,${a+1}?`,`Which number lies exactly in the middle between 0,${a} and 0,${a+1}?`,(a*10+5)/100); };
  const groesse=()=>{ const k=ri(0,2);
    if(k===0){ const c=ri(105,995); return N(h,`Wie viele Zentimeter sind ${kom(c/100)} m?`,`Сколько сантиметров в ${kom(c/100)} m?`,`How many centimetres are ${kom(c/100)} m?`,c,'cm'); }
    if(k===1){ const g=50*ri(3,99); return N(h,`Wie viele Gramm sind ${kom(g/1000)} kg?`,`Сколько граммов в ${kom(g/1000)} kg?`,`How many grams are ${kom(g/1000)} kg?`,g,'g'); }
    const c=ri(105,999); return N(h,`Wie viele Cent sind ${(c/100).toFixed(2).replace('.',',')} €?`,`Сколько центов в ${(c/100).toFixed(2).replace('.',',')} €?`,`How many cents are ${(c/100).toFixed(2).replace('.',',')} €?`,c,'ct'); };
  const zehntel=()=>{ if(ri(0,1)){ const n=ri(11,49); return N(h,`Wie viele Zehntel sind ${kom(n/10)}?`,`Сколько десятых в числе ${kom(n/10)}?`,`How many tenths are ${kom(n/10)}?`,n); }
    const x=ri(1,9); return N(h,`Wie viele Hundertstel sind 0,${x}?`,`Сколько сотых в числе 0,${x}?`,`How many hundredths are 0,${x}?`,x*10); };
  const tfs=[
    ['0,5 und 0,50 sind gleich groß.','0,5 и 0,50 равны.','0,5 and 0,50 are equal.',true],
    ['0,47 ist größer als 0,5.','0,47 больше, чем 0,5.','0,47 is larger than 0,5.',false],
    ['3/100 als Dezimalzahl ist 0,3.','3/100 в виде десятичной дроби – это 0,3.','3/100 as a decimal is 0,3.',false],
    ['1/4 als Dezimalzahl ist 0,25.','1/4 в виде десятичной дроби – это 0,25.','1/4 as a decimal is 0,25.',true],
    ['0,09 ist kleiner als 0,1.','0,09 меньше, чем 0,1.','0,09 is smaller than 0,1.',true],
    ['In 2,71 steht die 1 an der Zehntelstelle.','В числе 2,71 цифра 1 стоит в разряде десятых.','In 2,71 the 1 is in the tenths place.',false]];
  const tf=()=>{ const r=pick(tfs); return TF(h,r[0],r[1],r[2],r[3]); };
  return [bruch(),bruch(),stelle(),vergl(),vergl(),ordnen(),mitte(),groesse(),zehntel(),tf()];
}
addTests([
  { id:'sp5-dezimal', grade:5, subject:'math', icon:'🔟',
    title:{de:'Dezimalzahlen verstehen',ru:'Понимаем десятичные дроби',en:'Understanding decimals'},
    desc:{de:'Zehntel und Hundertstel, Brüche als Kommazahl, vergleichen und ordnen',ru:'Десятые и сотые, дроби в виде чисел с запятой, сравнение и порядок',en:'Tenths and hundredths, fractions as decimals, comparing and ordering'},
    qs:[
      N('spDezimal','Schreibe als Dezimalzahl: 7/10','Запиши десятичной дробью: 7/10','Write as a decimal: 7/10',0.7),
      N('spDezimal','Schreibe als Dezimalzahl: 3/100','Запиши десятичной дробью: 3/100','Write as a decimal: 3/100',0.03),
      N('spDezimal','Schreibe als Dezimalzahl: 2 Ganze und 9/10','Запиши десятичной дробью: 2 целых и 9/10','Write as a decimal: 2 wholes and 9/10',2.9),
      MC('spDezimal','Welche Zahl ist am größten?','Какое число самое большое?','Which number is the largest?','0,8',['0,75','0,08','0,709']),
      Q('mc','spDezimal','Welches Zeichen passt?  0,3 ▢ 0,30','Какой знак подходит?  0,3 ▢ 0,30','Which sign fits?  0,3 ▢ 0,30',{opts:['<','>','='],a:2,noshuffle:true}),
      Q('order','spDezimal','Ordne die Zahlen. Beginne mit der kleinsten.','Расположи числа по порядку. Начни с самого маленького.','Order the numbers. Start with the smallest.',{items:['0,09','0,4','0,45','0,5'],pts:2}),
      N('spDezimal','Welche Ziffer steht in 6,284 an der Hundertstelstelle?','Какая цифра стоит в числе 6,284 в разряде сотых (Hundertstel)?','Which digit is in the hundredths place of 6,284?',8),
      Q('match','spDezimal','Welcher Bruch gehört zu welcher Dezimalzahl?','Какая дробь соответствует какой десятичной дроби?','Which fraction belongs to which decimal?',{pairs:[['1/2','0,5'],['1/4','0,25'],['3/4','0,75'],['1/5','0,2']],pts:4}),
      N('spDezimal','Wie viele Zentimeter sind 1,35 m?','Сколько сантиметров в 1,35 m?','How many centimetres are 1,35 m?',135,'cm'),
      TF('spDezimal','0,47 ist größer als 0,5, weil 47 größer als 5 ist.','0,47 больше, чем 0,5, потому что 47 больше 5.','0,47 is larger than 0,5 because 47 is larger than 5.',false),
      N('spDezimal','Welche Zahl liegt genau in der Mitte zwischen 0,6 und 0,7?','Какое число лежит ровно посередине между 0,6 и 0,7?','Which number lies exactly in the middle between 0,6 and 0,7?',0.65),
      N('spDezimal','Wie viele Zehntel sind 1,8?','Сколько десятых в числе 1,8?','How many tenths are 1,8?',18),
    ] },
  { id:'sp5-dezimal-gen', grade:5, subject:'math', icon:'🎲', genTest:true,
    title:{de:'Dezimalzahlen-Training (immer neu)',ru:'Тренировка: десятичные дроби (каждый раз новая)',en:'Decimals training (new every time)'},
    desc:{de:'Brüche umschreiben, Stellenwerte, vergleichen, ordnen, Größen mit Komma',ru:'Переводим дроби, разряды, сравнение, порядок, величины с запятой',en:'Convert fractions, place values, compare, order, quantities with a comma'},
    gen:gDezi },
]);
Object.assign(COACH, {
  spDezimal:[
    {t:'say', ico:'🔟', de:`Du lernst Kommazahlen zu lesen und zu vergleichen. Das Komma trennt die Ganzen von den Teilen. Die erste Stelle nach dem Komma sind die Zehntel.`,
      ru:`Ты научишься читать и сравнивать числа с запятой (Dezimalzahlen). Запятая отделяет целые от частей. Первая цифра после запятой – десятые (Zehntel).`,
      ex:D('0,7 = 7 Zehntel = 7/10','0,7 = 7 десятых = 7/10')},
    () => { const n=ri(2,9);
      return {t:'num', q:`Schreibe ${n}/10 als Dezimalzahl.`, tr:{ru:`Запиши ${n}/10 десятичной дробью.`}, a:n/10,
        hint:D('Zehntel stehen direkt hinter dem Komma. Vor dem Komma steht eine 0.','Десятые стоят сразу после запятой. Перед запятой – 0.'),
        why:D(`${n}/10 sind ${n} Zehntel: 0,${n}.`,`${n}/10 – это ${n} десятых: 0,${n}.`)}; },
    () => { const a=ri(1,9);
      return {t:'line', q:`Tippe auf 0,${a}.`, tr:{ru:`Нажми на 0,${a}.`}, min:0, max:1, tick:0.1, a:a/10, tol:0.03, labels:['0','','','','','0,5','','','','','1'],
        why:D(`Von 0 bis 1 sind es 10 gleiche Schritte. 0,${a} ist der ${a}. Strich nach der 0.`,`От 0 до 1 – 10 одинаковых шагов. 0,${a} – это ${a}-й штрих после 0.`)}; },
    {t:'reveal', title:D('2,58 in der Stellenwerttafel','2,58 в таблице разрядов'), lines:[
      D('Vor dem Komma: 2 Einer (2 Ganze).','Перед запятой: 2 единицы (2 целых).'),
      D('Erste Stelle nach dem Komma: 5 Zehntel = 5/10.','Первая цифра после запятой: 5 десятых (Zehntel) = 5/10.'),
      D('Zweite Stelle: 8 Hundertstel = 8/100.','Вторая цифра: 8 сотых (Hundertstel) = 8/100.'),
      D('Zusammen: 2 + 5/10 + 8/100 = 2 58/100.','Вместе: 2 + 5/10 + 8/100 = 2 58/100.'),
      D('Gesprochen: „zwei Komma fünf acht".','Читается: „zwei Komma fünf acht".')]},
    () => { const n=pick([ri(2,9),ri(11,99)]);
      return {t:'num', q:`Schreibe ${n}/100 als Dezimalzahl.`, tr:{ru:`Запиши ${n}/100 десятичной дробью.`}, a:n/100,
        hint:D('Hundertstel brauchen ZWEI Stellen nach dem Komma. Fehlt eine, schreibst du eine 0.','Сотым нужны ДВЕ цифры после запятой. Если одной не хватает, пиши 0.'),
        why:D(`${n}/100 = ${kom(n/100)}. ${n<10?'Die 0 hält den Platz der Zehntel frei.':'Zwei Nullen im Nenner, zwei Stellen nach dem Komma.'}`,`${n}/100 = ${kom(n/100)}. ${n<10?'Нуль занимает место десятых.':'Два нуля в знаменателе – две цифры после запятой.'}`)}; },
    {t:'sort', q:'An welcher Stelle steht die 5?', tr:{ru:'В каком разряде стоит цифра 5?'}, cats:['Zehntel','Hundertstel','Tausendstel'],
      items:[['0,5',0],['0,05',1],['0,005',2],['3,15',1],['7,52',0],['1,235',2],['4,057',1]]},
    {t:'gap', s:'0,5 = 0,50, denn 5 Zehntel sind {50} Hundertstel. Eine Null am Ende ändert den Wert {nicht}.', extra:['5','immer'],
      why:D('Ein Zehntel sind 10 Hundertstel. Darum sind 5 Zehntel 50 Hundertstel – gleich viel.','Одна десятая – это 10 сотых. Поэтому 5 десятых – это 50 сотых, то есть столько же.')},
    () => { const p=dezPaar();
      return {t:'mc', q:`Welche Zahl ist größer: ${p.A} oder ${p.B}?`, tr:{ru:`Какое число больше: ${p.A} или ${p.B}?`}, opts:[p.A,p.B,'beide sind gleich groß'], a:p.w, noshuffle:true,
        hint:D('Hänge Nullen an, bis beide Zahlen gleich viele Stellen nach dem Komma haben.','Допиши нули, чтобы у обоих чисел было одинаково цифр после запятой.'),
        why:D(p.de,p.ru)}; },
    () => { const a=pick([1,2,3,4,6,7,8,9]), b=ri(2,7);
      return {t:'line', read:true, q:'Welche Zahl ist markiert?', tr:{ru:'Какое число отмечено?'}, min:b/10, max:(b+1)/10, tick:0.01, a:(b*10+a)/100, tol:0.001,
        labels:[`0,${b}`,'','','','',`0,${b}5`,'','','','',`0,${b+1}`],
        why:D(`Zwischen 0,${b} und 0,${b+1} liegen 10 Hundertstel-Schritte. Der ${a}. Strich ist 0,${b}${a}.`,`Между 0,${b} и 0,${b+1} – 10 шагов по одной сотой. ${a}-й штрих – это 0,${b}${a}.`)}; },
    () => ({t:'order', q:'Ordne von klein nach groß.', tr:{ru:'Расположи от меньшего к большему.'}, items:dezReihe()}),
    {t:'match', q:'Welcher Bruch ist welche Dezimalzahl?', tr:{ru:'Какая дробь равна какой десятичной дроби?'},
      pairs:[['1/2','0,5'],['1/4','0,25'],['3/4','0,75'],['1/10','0,1']]},
    () => { const m=ri(2,4), x=ri(3,8), z=ri(1,9), w=ri(0,1), names=pick([['Lena','Tom'],['Ali','Mia'],['Ben','Ida']]);
      const lang=`${m},${x} m`, kurz=`${m},${x-1}${z} m`, A=w?kurz:lang, B=w?lang:kurz;
      return {t:'mc', q:`Weitsprung: ${names[0]} springt ${A}, ${names[1]} springt ${B}. Wer springt weiter?`, tr:{ru:`Прыжок в длину: ${names[0]} прыгает на ${A}, ${names[1]} – на ${B}. Кто прыгнул дальше?`}, opts:[names[0],names[1],'beide gleich weit'], a:w?1:0, noshuffle:true,
        hint:D('Vergleiche zuerst die Meter, dann die Zehntel.','Сначала сравни метры, потом десятые.'),
        why:D(`${m},${x} m = ${m},${x}0 m. Das ist mehr als ${m},${x-1}${z} m, denn ${x} Zehntel > ${x-1} Zehntel.`,`${m},${x} m = ${m},${x}0 m. Это больше, чем ${m},${x-1}${z} m, потому что ${x} десятых > ${x-1} десятых.`)}; },
    () => { const c=ri(11,29)*5;
      return {t:'num', q:`Ein Brett ist ${kom(c/100)} m lang. Wie viele Zentimeter sind das?`, tr:{ru:`Доска длиной ${kom(c/100)} m. Сколько это сантиметров?`}, a:c, unit:'cm',
        hint:D('1 m = 100 cm. Die zwei Stellen nach dem Komma sind die Zentimeter – fülle mit einer 0 auf, wenn nur eine Stelle da ist.','1 m = 100 cm. Две цифры после запятой – это сантиметры; если цифра одна, допиши 0.'),
        why:D(`${kom(c/100)} m = ${(c/100).toFixed(2).replace('.',',')} m = ${c} cm.`,`${kom(c/100)} m = ${(c/100).toFixed(2).replace('.',',')} m = ${c} cm.`)}; },
  ],
});

/* @@END@@ */
})();

/* ---------- Videos for the sp… lessons (outside the closure: VIDEOS is global) ----------
   Every id was found in YouTube's search results and checked with oEmbed (title + channel below are the oEmbed values, shortened). */
Object.assign(VIDEOS, {
  spStrichliste:{ de:[['Urliste, Strichliste und Häufigkeitstabelle (Lehrerschmidt)','https://www.youtube.com/watch?v=notqFpwVAts'],
                      ['Urliste, Strichliste und Häufigkeit: Was ist das? (Duden Learnattack)','https://www.youtube.com/watch?v=03tD-ZSMT7A']]},
  spDiagrammZeichnen:{ de:[['Ein Säulendiagramm zeichnen – Erklärvideo (Cornelsen Verlag)','https://www.youtube.com/watch?v=JM1Q4w_KFGU'],
                           ['Balkendiagramm – einfach erklärt (Lehrerschmidt)','https://www.youtube.com/watch?v=TT4WerY_A4Y']]},
  spZusammengesetzt:{ de:[['Umfang bei Vielecken berechnen: schnell und einfach erklärt (Bewegtes Lernen)','https://www.youtube.com/watch?v=HdCZFpVjxs0'],
                          ['Flächenberechnung – zusammengesetzte Flächen (Lehrerschmidt)','https://www.youtube.com/watch?v=d_nj9BN1MME']]},
  spDezimal:{ de:[['Dezimalzahlen in der Stellenwerttafel – schnell & einfach erklärt (ObachtMathe)','https://www.youtube.com/watch?v=ymXpqdujRcQ'],
                  ['Dezimalzahlen vergleichen und ordnen am Zahlenstrahl (ObachtMathe)','https://www.youtube.com/watch?v=_bMeFj2JNyw']]},
});
