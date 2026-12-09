/* pack: Erdkunde Klasse 5 – passend zum Schulbuch „Terra Erdkunde 1 – Differenzierende Ausgabe“ (Klett, NRW, Klasse 5/6,
   ISBN 978-3-12-105301-8).
   Kapitelliste: Stoffverteilungsplan des Verlags für die Realschule in NRW
   https://assets.klett.de/assets/3e7d6665/SVP_105301_RS.pdf
   Nur die Kapitelüberschriften stammen aus dem Buch. Alle Texte, Aufgaben und Skizzen sind eigene Arbeit.
   Inhalt: addBook · Coach-Schritte für die 11 vorhandenen Erdkunde-Lektionen · 4 neue Lektionen (te…) für die Kapitel 1, 5, 6, 8
   mit HELP-Text, je 2 Tests, Coach und geprüften Videos. */

addBook({
  id:'terra1', subject:'geo', grade:5,
  title:'Terra Erdkunde 1', pub:'Klett', ed:'Differenzierende Ausgabe NRW · Klasse 5/6',
  color:['#2f8f4e','#1b7fb5'],
  unitWord:'chapter',
  src:'https://assets.klett.de/assets/3e7d6665/SVP_105301_RS.pdf',
  chapters:[
    {n:1, title:{de:'Erdkunde – dein neues Fach', ru:'География – твой новый предмет'}, lessons:['teFach']},
    {n:2, title:{de:'Sich orientieren', ru:'Учимся ориентироваться'}, lessons:['nxErde','nxGradnetz','geoWorld','geoMapSkills','nxAtlas']},
    {n:3, title:{de:'Leben auf dem Land, Leben in der Stadt', ru:'Жизнь в деревне, жизнь в городе'}, lessons:['nxStadtLand']},
    {n:4, title:{de:'Deutschland im Überblick', ru:'Германия: общий обзор'}, lessons:['nxLandschaften','geoGermany','geoEurope']},
    {n:5, title:{de:'Der Natur auf der Spur', ru:'По следам природы'}, lessons:['teWetter']},
    {n:6, title:{de:'Landwirte versorgen uns', ru:'Фермеры нас кормят'}, lessons:['teLandwirtschaft']},
    {n:7, title:{de:'Wohin in Ferien und Freizeit?', ru:'Куда поехать на каникулах и в свободное время?'}, lessons:['nxKueste','nxAlpen']},
    {n:8, title:{de:'Industrie und Dienstleistungen', ru:'Промышленность и сфера услуг'}, lessons:['teWirtschaft']},
  ],
});

/* =====================================================================================================
   COACH – Kapitel 2: Sich orientieren
   ===================================================================================================== */
Object.assign(COACH, {
  nxErde: [
    {t:'say', ico:'🌍', de:`Die Erde macht zwei Bewegungen: Sie dreht sich um sich selbst und sie wandert um die Sonne. Gleich kannst du erklären, warum es Tag und Nacht gibt und warum wir Sommer und Winter haben.`,
      ru:`Земля совершает два движения: вращается вокруг себя и обходит Солнце. Сейчас ты сможешь объяснить, почему бывают день и ночь и почему у нас есть лето и зима.`},
    {t:'flash', q:'Diese Wörter brauchst du. Dreh jede Karte um.', tr:{ru:'Эти слова тебе понадобятся. Переверни каждую карточку.'}, cards:[
      ['Erdachse','gedachte Linie vom Nordpol zum Südpol · воображаемая линия от Северного полюса к Южному (земная ось)'],
      ['Rotation','Drehung der Erde um ihre Achse · вращение Земли вокруг оси'],
      ['Umlauf','der Weg der Erde einmal um die Sonne · путь Земли вокруг Солнца'],
      ['Schaltjahr','Jahr mit 366 Tagen (29. Februar) · високосный год'],
      ['Nordhalbkugel','die obere Hälfte der Erde, hier liegt Deutschland · Северное полушарие']]},
    {t:'mc', q:'Die Sonne beleuchtet immer nur eine Hälfte der Erdkugel. Was ist auf dieser Hälfte?', tr:{ru:'Солнце всегда освещает только половину земного шара. Что на этой половине?'},
      opts:['Tag','Nacht','Winter','Sommer'], a:0,
      hint:{de:'Denk an eine Taschenlampe und einen Ball: Eine Seite ist hell.', ru:'Представь фонарик и мяч: одна сторона светлая.'},
      why:{de:'Die Seite, die zur Sonne zeigt, hat Tag. Die andere Seite liegt im Schatten: Dort ist Nacht.', ru:'На стороне, повёрнутой к Солнцу, день. Другая сторона в тени: там ночь.'}},
    {t:'gap', q:'Setze die Himmelsrichtungen ein.', tr:{ru:'Вставь стороны света.'}, s:'Die Erde dreht sich von {West} nach {Ost}. Darum geht die Sonne im {Osten} auf.', extra:['Norden','Süden'],
      why:{de:'Die Erde dreht sich nach Osten. Darum sehen wir die Sonne zuerst im Osten und abends im Westen.', ru:'Земля вращается на восток. Поэтому мы видим Солнце сначала на востоке, а вечером на западе.'}},
    {t:'sort', q:'Zu welcher Bewegung der Erde gehört das?', tr:{ru:'К какому движению Земли это относится?'},
      cats:['Drehung um die Achse','Umlauf um die Sonne'],
      items:[['dauert 24 Stunden',0],['dauert etwa 365 Tage',1],['Tag und Nacht wechseln',0],['ein Jahr vergeht',1],['die Sonne geht auf und unter',0],['die Jahreszeiten wechseln',1]]},
    {t:'reveal', title:{de:'Warum ist im Juni Sommer?', ru:'Почему в июне лето?'}, lines:[
      {de:'Die Erdachse steht schief. Sie zeigt immer in dieselbe Richtung.', ru:'Земная ось наклонена. Она всегда направлена в одну сторону.'},
      {de:'Im Juni ist die Nordhalbkugel zur Sonne geneigt.', ru:'В июне Северное полушарие наклонено к Солнцу.'},
      {de:'Die Sonne steht bei uns hoch am Himmel, die Tage sind lang → Sommer.', ru:'Солнце у нас стоит высоко, дни длинные → лето.'},
      {de:'Ein halbes Jahr später ist die Nordhalbkugel von der Sonne weg geneigt → Winter.', ru:'Через полгода Северное полушарие отклонено от Солнца → зима.'},
      {de:'Der Abstand zur Sonne ist NICHT der Grund!', ru:'Расстояние до Солнца — НЕ причина!'}]},
    {t:'mc', q:'Schau auf die Skizze: Die Nordhalbkugel (N) ist zur Sonne geneigt. Welche Jahreszeit ist jetzt in Deutschland?', tr:{ru:'Посмотри на рисунок: Северное полушарие (N) наклонено к Солнцу. Какое сейчас время года в Германии?'},
      svg:'<svg viewBox="0 0 260 120" xmlns="http://www.w3.org/2000/svg"><circle cx="38" cy="60" r="24" fill="#f7c531"/><text x="38" y="64" font-size="11" text-anchor="middle" fill="#7a5200">Sonne</text><g stroke="#f7c531" stroke-width="2"><line x1="70" y1="60" x2="150" y2="60"/><line x1="68" y1="48" x2="150" y2="40"/><line x1="68" y1="72" x2="150" y2="80"/></g><g transform="rotate(-23 195 60)"><circle cx="195" cy="60" r="34" fill="#4a9be0"/><line x1="195" y1="12" x2="195" y2="108" stroke="#222" stroke-width="2"/><line x1="161" y1="60" x2="229" y2="60" stroke="#fff" stroke-width="1.5" stroke-dasharray="4 3"/><text x="189" y="44" font-size="12" fill="#fff">N</text><text x="189" y="86" font-size="12" fill="#fff">S</text></g></svg>',
      opts:['Sommer','Winter','Frühling','Herbst'], a:0,
      hint:{de:'Deutschland liegt auf der Nordhalbkugel. Zeigt sie zur Sonne hin oder von ihr weg?', ru:'Германия в Северном полушарии. Оно наклонено к Солнцу или от него?'},
      why:{de:'Die Nordhalbkugel ist zur Sonne geneigt. Die Sonne steht hoch, die Tage sind lang: Sommer.', ru:'Северное полушарие наклонено к Солнцу. Солнце высоко, дни длинные: лето.'}},
    {t:'match', q:'Verbinde das Datum mit dem, was dann passiert.', tr:{ru:'Соедини дату с тем, что тогда происходит.'},
      pairs:[['21. Juni','längster Tag bei uns'],['21. Dezember','kürzester Tag bei uns'],['um den 20. März','Tag und Nacht gleich lang'],['29. Februar','gibt es nur im Schaltjahr']]},
    {t:'num', q:'Ein Jahr hat 365 Tage. Die Erde braucht für ihren Umlauf aber etwa 6 Stunden länger. Nach wie vielen Jahren werden daraus 24 Stunden, also ein ganzer Tag?', tr:{ru:'В году 365 дней. Но Земле на оборот вокруг Солнца нужно примерно на 6 часов больше. Через сколько лет из этого получится 24 часа, то есть целый день?'}, a:4, unit:'Jahre',
      hint:{de:'Rechne: Wie oft passt 6 in 24?', ru:'Посчитай: сколько раз 6 помещается в 24?'},
      why:{de:'4 · 6 Stunden = 24 Stunden. Darum gibt es alle 4 Jahre ein Schaltjahr mit dem 29. Februar.', ru:'4 · 6 часов = 24 часа. Поэтому каждые 4 года бывает високосный год с 29 февраля.'}},
    {t:'order', q:'Ordne den Lauf der Sonne an einem Tag. Beginne am Morgen.', tr:{ru:'Расставь путь Солнца за один день. Начни с утра.'},
      items:['Sonnenaufgang im Osten','mittags steht die Sonne im Süden am höchsten','Sonnenuntergang im Westen','Nacht: die Sonne ist nicht zu sehen']},
    {t:'tf', q:'Im Winter ist es kalt, weil die Erde dann viel weiter von der Sonne entfernt ist.', tr:{ru:'Зимой холодно, потому что Земля тогда гораздо дальше от Солнца.'}, a:false,
      why:{de:'Der Grund ist die schiefe Erdachse: Im Winter steht die Sonne bei uns tief und die Tage sind kurz.', ru:'Причина — наклон земной оси: зимой Солнце у нас стоит низко, а дни короткие.'}},
    {t:'mc', q:'Mila wohnt in Australien auf der Südhalbkugel. In welcher Jahreszeit feiert sie Weihnachten (Dezember)?', tr:{ru:'Мила живёт в Австралии, в Южном полушарии. В какое время года она празднует Рождество (декабрь)?'},
      opts:['im Sommer','im Winter','im Herbst'], a:0,
      hint:{de:'Auf der Südhalbkugel ist alles umgekehrt wie bei uns.', ru:'В Южном полушарии всё наоборот, чем у нас.'},
      why:{de:'Im Dezember ist die Südhalbkugel zur Sonne geneigt. Bei uns ist Winter, in Australien Sommer.', ru:'В декабре к Солнцу наклонено Южное полушарие. У нас зима, а в Австралии лето.'}},
  ],

  nxGradnetz: [
    {t:'say', ico:'🌐', de:`Über die Erdkugel ist ein gedachtes Netz aus Linien gelegt: das Gradnetz. Damit kannst du jeden Ort der Erde genau angeben, so wie ein Feld beim Schiffe versenken.`,
      ru:`На земной шар наложена воображаемая сетка линий: градусная сетка (Gradnetz). С ней можно точно назвать любое место на Земле — как клетку в «Морском бое».`},
    {t:'flash', q:'Fünf Wörter für das Gradnetz.', tr:{ru:'Пять слов для градусной сетки.'}, cards:[
      ['Breitenkreis','Linie von West nach Ost, parallel zum Äquator · параллель'],
      ['Längenkreis (Meridian)','Linie vom Nordpol zum Südpol · меридиан'],
      ['Äquator','der längste Breitenkreis, 0° · экватор'],
      ['Nullmeridian','Längenkreis 0°, geht durch Greenwich in London · нулевой меридиан'],
      ['Pol','Nordpol und Südpol: Hier treffen sich alle Längenkreise · полюс']]},
    {t:'sort', q:'Breitenkreis oder Längenkreis?', tr:{ru:'Параллель (Breitenkreis) или меридиан (Längenkreis)?'},
      cats:['Breitenkreis','Längenkreis'],
      items:[['verläuft von West nach Ost',0],['verläuft von Pol zu Pol',1],['Äquator',0],['Nullmeridian',1],['wird zu den Polen hin immer kürzer',0],['man zählt bis 180°',1],['man zählt bis 90°',0]]},
    {t:'gap', q:'Welche Hälften sind das?', tr:{ru:'Какие это половины?'}, s:'Der Äquator teilt die Erde in die {Nordhalbkugel} und die {Südhalbkugel}.', extra:['Osthalbkugel','Westhalbkugel'],
      why:{de:'Der Äquator läuft wie ein Gürtel um die Mitte: oben Norden, unten Süden. Ost und West trennt der Nullmeridian.', ru:'Экватор идёт как пояс посередине: сверху север, снизу юг. Восток и запад разделяет нулевой меридиан.'}},
    {t:'reveal', title:{de:'So gibst du die Lage von Paderborn an', ru:'Как назвать положение Падерборна'}, lines:[
      {de:'Zuerst die Breite: Paderborn liegt nördlich vom Äquator, etwa beim 52. Breitenkreis → 52° N.', ru:'Сначала широта: Падерборн севернее экватора, примерно на 52-й параллели → 52° N.'},
      {de:'Dann die Länge: Paderborn liegt östlich vom Nullmeridian, etwa beim 9. Längenkreis → 9° O.', ru:'Потом долгота: Падерборн восточнее нулевого меридиана, примерно на 9-м меридиане → 9° O.'},
      {de:'Zusammen: 52° N / 9° O.', ru:'Вместе: 52° N / 9° O.'},
      {de:'Merke: erst Breite, dann Länge. O heißt Osten.', ru:'Запомни: сначала широта, потом долгота. O значит Osten (восток).'}]},
    {t:'line', q:'Tippe auf die nördliche Breite von Paderborn. Links ist der Äquator (0°), rechts der Nordpol (90°).', tr:{ru:'Нажми на северную широту Падерборна. Слева экватор (0°), справа Северный полюс (90°).'}, min:0, max:90, tick:10, a:52, tol:3,
      why:{de:'Paderborn liegt bei etwa 52° N, also etwas näher am Nordpol als am Äquator.', ru:'Падерборн находится примерно на 52° N, то есть чуть ближе к Северному полюсу, чем к экватору.'}},
    {t:'mc', q:'Wo liegt der rote Punkt?', tr:{ru:'Где находится красная точка?'},
      svg:'<svg viewBox="0 0 240 170" xmlns="http://www.w3.org/2000/svg"><rect x="50" y="20" width="160" height="120" fill="#eaf4fb"/><g stroke="#3a6ea5" stroke-width="1.5"><line x1="50" y1="20" x2="210" y2="20"/><line x1="50" y1="80" x2="210" y2="80"/><line x1="50" y1="140" x2="210" y2="140"/><line x1="50" y1="20" x2="50" y2="140"/><line x1="130" y1="20" x2="130" y2="140"/><line x1="210" y1="20" x2="210" y2="140"/></g><g font-size="12" fill="#1c2b3a"><text x="8" y="24">60° N</text><text x="8" y="84">50° N</text><text x="8" y="144">40° N</text><text x="44" y="158">0°</text><text x="114" y="158">10° O</text><text x="192" y="158">20° O</text></g><circle cx="130" cy="80" r="6" fill="#e0352b"/></svg>',
      opts:['50° N / 10° O','10° N / 50° O','60° N / 20° O','40° N / 0°'], a:0,
      hint:{de:'Folge der waagerechten Linie zum linken Rand, dann der senkrechten Linie nach unten.', ru:'Проследи горизонтальную линию к левому краю, потом вертикальную вниз.'},
      why:{de:'Der Punkt liegt auf dem Breitenkreis 50° N und auf dem Längenkreis 10° O. Erst die Breite, dann die Länge.', ru:'Точка лежит на параллели 50° N и на меридиане 10° O. Сначала широта, потом долгота.'}},
    {t:'order', q:'Du suchst einen Ort mit dem Gradnetz. Bringe die Schritte in die richtige Reihenfolge.', tr:{ru:'Ты ищешь место по градусной сетке. Расставь шаги по порядку.'},
      items:['Breitenkreis am linken oder rechten Kartenrand suchen','Längenkreis am oberen oder unteren Kartenrand suchen','beiden Linien folgen, bis sie sich kreuzen','am Schnittpunkt liegt der Ort']},
    {t:'tf', q:'Vom Äquator bis zum Nordpol zählt man 180 Breitengrade.', tr:{ru:'От экватора до Северного полюса считают 180 градусов широты.'}, a:false,
      why:{de:'Es sind nur 90: vom Äquator (0°) bis zum Pol (90°). 180° zählt man bei den Längenkreisen nach Osten und nach Westen.', ru:'Их только 90: от экватора (0°) до полюса (90°). 180° считают у меридианов — на восток и на запад.'}},
    {t:'mc', q:'Ein Ort liegt bei 30° S / 60° W. Auf welchen Halbkugeln liegt er?', tr:{ru:'Место находится на 30° S / 60° W. В каких полушариях оно лежит?'},
      opts:['Südhalbkugel und Westhalbkugel','Nordhalbkugel und Westhalbkugel','Südhalbkugel und Osthalbkugel','Nordhalbkugel und Osthalbkugel'], a:0,
      hint:{de:'S steht für Süden, W für Westen.', ru:'S значит юг (Süden), W — запад (Westen).'},
      why:{de:'S = südlich vom Äquator, W = westlich vom Nullmeridian. So ein Ort liegt zum Beispiel in Südamerika.', ru:'S = южнее экватора, W = западнее нулевого меридиана. Такое место находится, например, в Южной Америке.'}},
    {t:'mc', q:'Paderborn liegt bei 52° N / 9° O, Berlin bei 52° N / 13° O. Was stimmt?', tr:{ru:'Падерборн: 52° N / 9° O, Берлин: 52° N / 13° O. Что верно?'},
      opts:['Berlin liegt weiter östlich, aber gleich weit im Norden.','Berlin liegt weiter nördlich, aber gleich weit im Osten.','Paderborn liegt weiter östlich als Berlin.'], a:0,
      hint:{de:'Vergleiche zuerst die Zahlen vor dem N, dann die Zahlen vor dem O.', ru:'Сравни сначала числа перед N, потом числа перед O.'},
      why:{de:'Beide haben 52° N: gleiche Breite. Bei der Länge hat Berlin die größere Zahl (13° O), liegt also weiter im Osten.', ru:'У обоих 52° N: широта одинаковая. По долготе у Берлина число больше (13° O), значит он восточнее.'}},
  ],

  geoWorld: [
    {t:'say', ico:'🌍', de:`Vom Weltall aus sieht die Erde blau aus: Etwa 71 von 100 Teilen der Oberfläche sind Wasser. Dazwischen liegen 7 Kontinente. Gleich kennst du alle Kontinente und Ozeane und weißt, wo sie liegen.`,
      ru:`Из космоса Земля голубая: примерно 71 часть из 100 на её поверхности — вода. Между водой лежат 7 континентов. Сейчас ты запомнишь все континенты и океаны и где они находятся.`},
    {t:'flash', q:'Kontinente und Ozeane: Was ist das Besondere?', tr:{ru:'Континенты и океаны: что в них особенного?'}, cards:[
      ['Asien','größter Kontinent · самый большой континент'],
      ['Australien / Ozeanien','kleinster Kontinent · самый маленький континент'],
      ['Antarktis','Kontinent am Südpol, fast ganz unter Eis · континент у Южного полюса, почти весь подо льдом'],
      ['Arktis','Gebiet um den Nordpol: gefrorenes Meer, KEIN Kontinent · область у Северного полюса: замёрзшее море, НЕ континент'],
      ['Pazifik','größter Ozean, zwischen Asien und Amerika · самый большой океан'],
      ['Eurasien','Europa und Asien zusammen · Европа и Азия вместе']]},
    {t:'sort', q:'Kontinent oder Ozean?', tr:{ru:'Континент или океан?'}, cats:['Kontinent','Ozean'],
      items:[['Afrika',0],['Atlantik',1],['Südamerika',0],['Pazifik',1],['Antarktis',0],['Indischer Ozean',1],['Nordamerika',0],['Arktischer Ozean',1]]},
    {t:'say', ico:'📏', de:`Die Kontinente nach der Größe: Asien – Afrika – Nordamerika – Südamerika – Antarktis – Europa – Australien/Ozeanien. Europa ist also der zweitkleinste Kontinent.`,
      ru:`Континенты по величине: Азия – Африка – Северная Америка – Южная Америка – Антарктида – Европа – Австралия/Океания. Значит, Европа — второй с конца по размеру.`},
    {t:'order', q:'Ordne nach der Größe. Beginne mit dem größten Kontinent.', tr:{ru:'Расставь по величине. Начни с самого большого континента.'},
      items:['Asien','Afrika','Nordamerika','Europa','Australien / Ozeanien']},
    {t:'match', q:'Auf welchem Kontinent liegt das Land?', tr:{ru:'На каком континенте находится страна?'},
      pairs:[['Brasilien','Südamerika'],['Ägypten','Afrika'],['China','Asien'],['Kanada','Nordamerika'],['Frankreich','Europa']]},
    {t:'gap', q:'Welcher Ozean liegt dazwischen?', tr:{ru:'Какой океан лежит между ними?'}, s:'Zwischen Afrika und Australien liegt der {Indische Ozean}. Zwischen Asien und Amerika liegt der {Pazifik}.', extra:['Atlantik','Arktische Ozean'],
      why:{de:'Der Indische Ozean liegt südlich von Asien zwischen Afrika und Australien. Der Pazifik ist das riesige Meer zwischen Asien und Amerika.', ru:'Индийский океан лежит южнее Азии, между Африкой и Австралией. Тихий океан — огромное море между Азией и Америкой.'}},
    {t:'tf', q:'Die Arktis am Nordpol ist ein Kontinent.', tr:{ru:'Арктика у Северного полюса — это континент.'}, a:false,
      why:{de:'Unter dem Eis am Nordpol ist kein Land, sondern Meer. Ein Kontinent ist nur die Antarktis am Südpol.', ru:'Подо льдом у Северного полюса не суша, а море. Континент — только Антарктида у Южного полюса.'}},
    {t:'mark', q:'Tippe alle Ozeane an.', tr:{ru:'Нажми на все океаны.'}, s:'[Afrika] [*Atlantik] [Europa] [*Pazifik] [Antarktis] [*Indischer Ozean] [Asien]',
      why:{de:'Atlantik, Pazifik und Indischer Ozean sind die drei großen Ozeane. Afrika, Europa, Antarktis und Asien sind Kontinente.', ru:'Атлантический, Тихий и Индийский — три больших океана. Африка, Европа, Антарктида и Азия — континенты.'}},
    {t:'mc', q:'Wovon gibt es auf der Erdoberfläche mehr?', tr:{ru:'Чего на поверхности Земли больше?'},
      opts:['Wasser – mehr als zwei Drittel','Land – mehr als zwei Drittel','Wasser und Land sind genau gleich groß'], a:0,
      why:{de:'Etwa 71 % der Erdoberfläche sind Wasser, nur etwa 29 % sind Land. Darum heißt die Erde „Blauer Planet“.', ru:'Около 71 % поверхности Земли — вода, и только около 29 % — суша. Поэтому Землю называют «голубой планетой».'}},
    {t:'mc', q:'Der Äquator läuft mitten durch Afrika und Südamerika. Welcher Kontinent liegt GANZ auf der Südhalbkugel?', tr:{ru:'Экватор проходит через середину Африки и Южной Америки. Какой континент ЦЕЛИКОМ лежит в Южном полушарии?'},
      opts:['Australien','Afrika','Asien','Europa'], a:0,
      hint:{de:'Europa und Asien liegen bei uns im Norden. Durch Afrika läuft der Äquator.', ru:'Европа и Азия лежат на севере. Через Африку проходит экватор.'},
      why:{de:'Australien liegt ganz südlich vom Äquator. Afrika liegt auf beiden Halbkugeln, Europa ganz und Asien fast ganz im Norden.', ru:'Австралия целиком южнее экватора. Африка — в обоих полушариях, Европа полностью, а Азия почти полностью на севере.'}},
  ],
});

Object.assign(COACH, {
  geoMapSkills: [
    {t:'say', ico:'🧭', de:`Eine Karte zeigt die Welt von oben und stark verkleinert. Gleich kannst du die Himmelsrichtungen bestimmen und mit dem Maßstab ausrechnen, wie weit ein Weg in Wirklichkeit ist.`,
      ru:`Карта показывает мир сверху и сильно уменьшенным. Сейчас ты научишься определять стороны света и по масштабу (Maßstab) считать, какой длины путь на самом деле.`},
    {t:'mc', q:'Das ist eine Windrose. Welche Himmelsrichtung fehlt beim Fragezeichen?', tr:{ru:'Это роза ветров. Какой стороны света не хватает у знака вопроса?'},
      svg:'<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><circle cx="100" cy="100" r="62" fill="#f4f8fc" stroke="#345" stroke-width="2"/><polygon points="100,42 110,100 100,158 90,100" fill="#c9d6e2"/><polygon points="42,100 100,90 158,100 100,110" fill="#c9d6e2"/><polygon points="100,42 110,100 90,100" fill="#e0352b"/><g font-size="20" font-weight="bold" text-anchor="middle" fill="#1c2b3a"><text x="100" y="30">N</text><text x="180" y="107">O</text><text x="100" y="188">S</text><text x="20" y="107" fill="#e0352b">?</text></g></svg>',
      opts:['Westen','Osten','Süden','Nordosten'], a:0,
      hint:{de:'Merksatz im Uhrzeigersinn: Nie Ohne Seife Waschen.', ru:'Запоминалка по часовой стрелке: Nie Ohne Seife Waschen (N–O–S–W).'},
      why:{de:'Oben ist Norden, rechts Osten, unten Süden. Links bleibt nur Westen.', ru:'Сверху север, справа восток, снизу юг. Слева остаётся запад (Westen).'}},
    {t:'order', q:'Ordne die Himmelsrichtungen im Uhrzeigersinn. Beginne oben auf der Karte.', tr:{ru:'Расставь стороны света по часовой стрелке. Начни с верха карты.'},
      items:['Norden','Osten','Süden','Westen']},
    {t:'match', q:'Welche Richtung liegt dazwischen?', tr:{ru:'Какое направление лежит между ними?'},
      pairs:[['zwischen Norden und Westen','Nordwesten'],['zwischen Süden und Osten','Südosten'],['zwischen Süden und Westen','Südwesten']]},
    {t:'reveal', title:{de:'Maßstab 1:50 000 – was heißt das?', ru:'Масштаб 1:50 000 — что это значит?'}, lines:[
      {de:'1 cm auf der Karte sind 50 000 cm in Wirklichkeit.', ru:'1 см на карте — это 50 000 см в действительности.'},
      {de:'Zwei Nullen streichen: 50 000 cm = 500 m.', ru:'Убираем два нуля: 50 000 см = 500 м.'},
      {de:'Also: 1 cm = 500 m und 2 cm = 1 km.', ru:'Значит: 1 см = 500 м, а 2 см = 1 км.'},
      {de:'Ein Weg von 4 cm auf der Karte ist 4 · 500 m = 2 000 m = 2 km lang.', ru:'Путь в 4 см на карте — это 4 · 500 м = 2 000 м = 2 км.'}]},
    {t:'mc', q:'Maßstab 1:25 000. Wie weit ist 1 cm auf der Karte in Wirklichkeit?', tr:{ru:'Масштаб 1:25 000. Чему равен 1 см на карте в действительности?'},
      opts:['250 m','25 m','2,5 km','25 km'], a:0,
      hint:{de:'1 cm = 25 000 cm. Streiche zwei Nullen, dann hast du Meter.', ru:'1 см = 25 000 см. Убери два нуля — получатся метры.'},
      why:{de:'25 000 cm = 250 m. Zwei Nullen weg macht aus Zentimetern Meter.', ru:'25 000 см = 250 м. Убрав два нуля, из сантиметров получаем метры.'}},
    {t:'line', q:'Maßstab 1:100 000 (1 cm = 1 km). Auf der Karte misst du 7 cm. Tippe auf die echte Entfernung in km.', tr:{ru:'Масштаб 1:100 000 (1 см = 1 км). На карте ты измерил 7 см. Нажми на настоящее расстояние в км.'}, min:0, max:10, tick:1, a:7, tol:0.3,
      why:{de:'Bei 1:100 000 ist 1 cm genau 1 km. 7 cm sind also 7 km.', ru:'При 1:100 000 один сантиметр — ровно 1 км. Значит, 7 см — это 7 км.'}},
    {t:'say', ico:'🔍', de:`Großer Maßstab (z. B. 1:10 000): kleines Gebiet, viele Einzelheiten – wie beim Stadtplan. Kleiner Maßstab (z. B. 1:50 000 000): riesiges Gebiet, wenige Einzelheiten – wie bei der Weltkarte.`,
      ru:`Крупный масштаб (например, 1:10 000): маленькая территория, много подробностей — как на плане города. Мелкий масштаб (например, 1:50 000 000): огромная территория, мало подробностей — как на карте мира.`},
    {t:'sort', q:'Zeigt die Karte ein kleines Gebiet mit vielen Einzelheiten oder ein großes Gebiet mit wenigen?', tr:{ru:'Карта показывает маленькую территорию с подробностями или большую без подробностей?'},
      cats:['kleines Gebiet, viele Details','großes Gebiet, wenige Details'],
      items:[['Stadtplan 1:10 000',0],['Weltkarte 1:80 000 000',1],['Wanderkarte 1:25 000',0],['Europakarte 1:15 000 000',1],['Plan vom Schulhof 1:500',0],['Deutschlandkarte 1:3 000 000',1]]},
    {t:'gap', q:'Drei Dinge, die zu jeder Karte gehören.', tr:{ru:'Три вещи, которые есть у каждой карты.'}, s:'Die {Legende} erklärt die Kartenzeichen. Der {Maßstab} sagt, wie stark verkleinert wurde. {Norden} ist auf Karten fast immer oben.', extra:['Kompass','Süden'],
      why:{de:'Legende = Zeichenerklärung, Maßstab = Verkleinerung, Norden = oben. Diese drei Dinge prüfst du immer zuerst.', ru:'Легенда = объяснение знаков, масштаб = уменьшение, север = сверху. Эти три вещи всегда проверяй первыми.'}},
    {t:'tf', q:'Die farbige Spitze der Kompassnadel zeigt nach Süden.', tr:{ru:'Цветной конец стрелки компаса показывает на юг.'}, a:false,
      why:{de:'Die Kompassnadel zeigt nach Norden. Wenn du Norden kennst, findest du alle anderen Richtungen.', ru:'Стрелка компаса показывает на север. Зная север, найдёшь все остальные направления.'}},
    {t:'mc', q:'Früh am Morgen schaust du genau zur aufgehenden Sonne. Welche Himmelsrichtung liegt in deinem Rücken?', tr:{ru:'Рано утром ты смотришь прямо на восходящее солнце. Какая сторона света у тебя за спиной?'},
      opts:['Westen','Osten','Norden','Süden'], a:0,
      hint:{de:'Wo geht die Sonne auf? Hinter dir liegt genau die Gegenrichtung.', ru:'Где встаёт солнце? За спиной — ровно противоположная сторона.'},
      why:{de:'Die Sonne geht im Osten auf. Du schaust nach Osten, also liegt hinter dir Westen.', ru:'Солнце встаёт на востоке. Ты смотришь на восток, значит за спиной запад.'}},
    () => { const sc = pick([{m:'1:50 000', k:0.5, de:'1 cm = 500 m', ru:'1 см = 500 м'}, {m:'1:200 000', k:2, de:'1 cm = 2 km', ru:'1 см = 2 км'}, {m:'1:1 000 000', k:10, de:'1 cm = 10 km', ru:'1 см = 10 км'}]);
      const cm = pick([2,4,6,8]), a = cm*sc.k;
      return {t:'num', q:`Auf einer Karte im Maßstab ${sc.m} ist eine Strecke ${cm} cm lang. Wie viele Kilometer sind das in Wirklichkeit?`, tr:{ru:`На карте масштаба ${sc.m} отрезок равен ${cm} см. Сколько это километров на самом деле?`}, a, unit:'km',
        hint:{de:`Überlege zuerst, wie viel 1 cm in Wirklichkeit ist. Streiche bei der Maßstabszahl zwei Nullen: Das sind Meter.`, ru:`Сначала подумай, чему равен 1 см в действительности. Убери два нуля у числа масштаба — это метры.`},
        why:{de:`Bei ${sc.m} gilt: ${sc.de}. ${cm} cm sind also ${String(a).replace('.',',')} km.`, ru:`При ${sc.m}: ${sc.ru}. Значит, ${cm} см — это ${String(a).replace('.',',')} км.`}}; },
  ],

  nxAtlas: [
    {t:'say', ico:'🗺️', de:`Der Atlas ist dein Werkzeug in Erdkunde. Gleich findest du jeden Ort in wenigen Sekunden, erkennst die drei Kartenarten und kannst an Höhenlinien ablesen, wo ein Berg steil ist.`,
      ru:`Атлас — твой главный инструмент по географии. Сейчас ты научишься за пару секунд находить любое место, различать три вида карт и по горизонталям (Höhenlinien) видеть, где гора крутая.`},
    {t:'flash', q:'Wo steht was im Atlas?', tr:{ru:'Что где находится в атласе?'}, cards:[
      ['Inhaltsverzeichnis','vorn: alle Karten nach Gebieten geordnet · оглавление'],
      ['Register','hinten: alle Namen nach dem ABC mit Seite und Planquadrat · указатель названий'],
      ['Legende','Zeichenerklärung einer Karte · условные обозначения'],
      ['Planquadrat','Feld auf der Karte, z. B. C3 (Buchstabe + Zahl) · квадрат на карте'],
      ['Höhenlinie','verbindet Punkte gleicher Höhe · горизонталь']]},
    {t:'order', q:'Du suchst die Stadt Kassel im Atlas. Ordne die Schritte.', tr:{ru:'Ты ищешь в атласе город Кассель. Расставь шаги.'},
      items:['hinten im Register unter K nachschlagen','Seite und Planquadrat ablesen','die Seite aufschlagen','Buchstabe und Zahl am Kartenrand suchen','im Planquadrat den Ort finden']},
    {t:'mc', q:'In welchem Planquadrat liegt der rote Punkt?', tr:{ru:'В каком квадрате находится красная точка?'},
      svg:'<svg viewBox="0 0 210 190" xmlns="http://www.w3.org/2000/svg"><rect x="30" y="30" width="165" height="150" fill="#eef6ea" stroke="#345" stroke-width="2"/><g stroke="#345" stroke-width="1"><line x1="85" y1="30" x2="85" y2="180"/><line x1="140" y1="30" x2="140" y2="180"/><line x1="30" y1="80" x2="195" y2="80"/><line x1="30" y1="130" x2="195" y2="130"/></g><g font-size="15" font-weight="bold" fill="#1c2b3a" text-anchor="middle"><text x="57" y="22">A</text><text x="112" y="22">B</text><text x="167" y="22">C</text><text x="15" y="60">1</text><text x="15" y="110">2</text><text x="15" y="160">3</text></g><circle cx="120" cy="100" r="7" fill="#e0352b"/></svg>',
      opts:['B2','A2','C1','B3'], a:0,
      hint:{de:'Geh vom Punkt nach oben zum Buchstaben und nach links zur Zahl.', ru:'От точки поднимись вверх к букве и сдвинься влево к цифре.'},
      why:{de:'Der Punkt liegt in der Spalte B und in der Zeile 2. Man nennt zuerst den Buchstaben, dann die Zahl: B2.', ru:'Точка в столбце B и в строке 2. Сначала называют букву, потом цифру: B2.'}},
    {t:'sort', q:'Zu welcher Kartenart passt die Beschreibung?', tr:{ru:'К какому виду карт подходит описание?'},
      cats:['physische Karte','politische Karte','thematische Karte'],
      items:[['Farben zeigen, wie hoch das Land liegt',0],['jedes Bundesland hat eine eigene Farbe',1],['zeigt, wo viel Regen fällt',2],['Gebirge sind braun eingezeichnet',0],['Grenzen und Hauptstädte sind am wichtigsten',1],['zeigt, wo Weizen angebaut wird',2]]},
    {t:'gap', q:'Die Farben der physischen Karte.', tr:{ru:'Цвета физической карты.'}, s:'Auf der physischen Karte ist Tiefland {grün}, Hügelland {gelb} und Gebirge {braun}.', extra:['blau','rot'],
      why:{de:'Die Farben zeigen die Höhe: von Grün (tief) über Gelb bis Braun (hoch). Blau ist Wasser.', ru:'Цвета показывают высоту: от зелёного (низко) через жёлтый к коричневому (высоко). Синий — вода.'}},
    {t:'mc', q:'Die Skizze zeigt einen Berg von oben mit Höhenlinien. Auf welcher Seite ist der Hang steiler?', tr:{ru:'На рисунке гора сверху с горизонталями. С какой стороны склон круче?'},
      svg:'<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#8a5a2b" stroke-width="2"><ellipse cx="140" cy="75" rx="112" ry="62"/><ellipse cx="112" cy="75" rx="80" ry="46"/><ellipse cx="88" cy="75" rx="52" ry="32"/><ellipse cx="68" cy="75" rx="28" ry="18"/></g><circle cx="62" cy="75" r="3" fill="#333"/><g font-size="11" fill="#333"><text x="46" y="68">Gipfel</text><text x="2" y="142">links</text><text x="226" y="142">rechts</text></g></svg>',
      opts:['links – dort liegen die Linien eng beieinander','rechts – dort liegen die Linien weit auseinander','beide Seiten sind gleich steil'], a:0,
      hint:{de:'Enge Linien bedeuten: Auf kurzer Strecke geht es viele Meter nach oben.', ru:'Тесные линии значат: на коротком пути подъём на много метров.'},
      why:{de:'Links liegen die Höhenlinien eng: Der Hang ist steil. Rechts sind sie weit auseinander: Dort steigt das Gelände sanft an.', ru:'Слева горизонтали идут тесно: склон крутой. Справа они далеко друг от друга: там подъём пологий.'}},
    {t:'line', q:'Die Zugspitze ist 2962 m hoch. Tippe auf diese Höhe. Links ist der Meeresspiegel (0 m).', tr:{ru:'Высота Цугшпитце — 2962 м. Нажми на эту высоту. Слева уровень моря (0 м).'}, min:0, max:3000, tick:500, a:2962, tol:90,
      why:{de:'2962 m liegt ganz knapp unter 3000 m. Höhen misst man immer vom Meeresspiegel aus.', ru:'2962 м — совсем чуть ниже 3000 м. Высоту всегда отсчитывают от уровня моря.'}},
    {t:'tf', q:'Im Inhaltsverzeichnis des Atlas stehen alle Städte nach dem ABC geordnet.', tr:{ru:'В оглавлении атласа все города стоят по алфавиту.'}, a:false,
      why:{de:'Nach dem ABC geordnet ist das Register hinten. Das Inhaltsverzeichnis vorn ordnet die Karten nach Gebieten.', ru:'По алфавиту устроен указатель (Register) в конце. Оглавление в начале перечисляет карты по территориям.'}},
    {t:'mc', q:'Du möchtest wissen, welche Staaten an Polen grenzen. Welche Karte nimmst du?', tr:{ru:'Ты хочешь узнать, какие государства граничат с Польшей. Какую карту возьмёшь?'},
      opts:['eine politische Karte von Europa','eine physische Karte von Europa','eine thematische Karte zum Klima'], a:0,
      hint:{de:'Welche Karte zeigt jedes Land in einer eigenen Farbe?', ru:'На какой карте каждая страна закрашена своим цветом?'},
      why:{de:'Die politische Karte zeigt Staaten als Farbflächen mit ihren Grenzen. Dort siehst du die Nachbarn sofort.', ru:'Политическая карта показывает государства цветными пятнами с границами. Соседей видно сразу.'}},
    {t:'text', q:'Wie heißt die Zeichenerklärung am Rand einer Karte? Schreibe das Wort.', tr:{ru:'Как называется объяснение знаков на краю карты? Напиши слово.'}, a:['Legende','die Legende'],
      hint:{de:'Das Wort beginnt mit L.', ru:'Слово начинается на L.'},
      why:{de:'Die Legende erklärt alle Farben und Zeichen. Lies sie immer zuerst.', ru:'Легенда (Legende) объясняет все цвета и знаки. Всегда читай её первой.'}},
    {t:'mc', q:'Im Register steht: „Münster 28 B4“. Auf der Seite 28 suchst du nun …', tr:{ru:'В указателе написано: «Münster 28 B4». На странице 28 ты теперь ищешь …'},
      opts:['oben den Buchstaben B und am Rand die Zahl 4','die Höhenlinie mit 28 m','das vierte Bundesland'], a:0,
      why:{de:'28 ist die Seite, B4 das Planquadrat: Spalte B, Zeile 4. Dort liegt Münster.', ru:'28 — страница, B4 — квадрат: столбец B, строка 4. Там и находится Мюнстер.'}},
  ],
});

/* =====================================================================================================
   COACH – Kapitel 3: Leben auf dem Land, Leben in der Stadt
   ===================================================================================================== */
Object.assign(COACH, {
  nxStadtLand: [
    {t:'say', ico:'🏙️', de:`Manche Menschen leben in der Stadt, andere im Dorf. Beides hat Vorteile und Nachteile. Gleich kannst du Stadt und Land vergleichen und erklären, woher unser Essen kommt.`,
      ru:`Одни люди живут в городе, другие в деревне. У того и другого есть плюсы и минусы. Сейчас ты сможешь сравнить город и деревню и объяснить, откуда берётся наша еда.`},
    {t:'sort', q:'Was ist typisch für die Stadt, was für das Dorf?', tr:{ru:'Что типично для города, а что для деревни?'}, cats:['Stadt','Dorf'],
      items:[['Fußgängerzone',0],['Bauernhof am Ortsrand',1],['Straßenbahn und U-Bahn',0],['Felder gleich hinter dem Haus',1],['Krankenhaus und Universität',0],['der Bus fährt nur selten',1],['Hochhäuser',0],['viel Ruhe und Natur',1]]},
    {t:'say', ico:'🔢', de:`Städte ordnet man nach Einwohnern: Kleinstadt 5 000 bis 20 000, Mittelstadt 20 000 bis 100 000, Großstadt ab 100 000. Ab 1 Million sagt man Millionenstadt.`,
      ru:`Города делят по числу жителей: малый город (Kleinstadt) 5 000–20 000, средний (Mittelstadt) 20 000–100 000, большой (Großstadt) от 100 000. От 1 миллиона — город-миллионер (Millionenstadt).`},
    {t:'sort', q:'Welche Stadtgröße ist das?', tr:{ru:'Какой это размер города?'}, cats:['Kleinstadt','Mittelstadt','Großstadt'],
      items:[['8 000 Einwohner',0],['45 000 Einwohner',1],['150 000 Einwohner',2],['15 000 Einwohner',0],['90 000 Einwohner',1],['600 000 Einwohner',2]]},
    {t:'match', q:'Was findest du in welchem Teil der Stadt?', tr:{ru:'Что находится в какой части города?'},
      pairs:[['Innenstadt (City)','Kaufhäuser, Rathaus, Fußgängerzone'],['Wohngebiet','Wohnhäuser, Spielplatz, Grundschule'],['Gewerbegebiet','Werkstätten, Lagerhallen, Baumarkt'],['Erholungsgebiet','Park, Stadtwald, See']]},
    {t:'mc', q:'Herr Schmidt wohnt in einem Dorf. Jeden Morgen fährt er 25 km zur Arbeit in die Stadt und abends zurück. Wie nennt man ihn?', tr:{ru:'Господин Шмидт живёт в деревне. Каждое утро он едет 25 км на работу в город, а вечером обратно. Как его называют?'},
      opts:['Pendler','Tourist','Landwirt','Einwohner der Stadt'], a:0,
      hint:{de:'Ein Pendel schwingt hin und her – so wie er zwischen zwei Orten.', ru:'Маятник (Pendel) качается туда-сюда — как он между двумя местами.'},
      why:{de:'Pendler fahren regelmäßig zwischen Wohnort und Arbeitsort hin und her. Auf dem Land gibt es weniger Arbeitsplätze.', ru:'Pendler регулярно ездят между домом и работой. В деревне рабочих мест меньше.'}},
    {t:'say', ico:'🚜', de:`Die Landwirtschaft hat drei Bereiche: Ackerbau (Pflanzen auf dem Feld), Viehhaltung (Tiere) und Sonderkulturen. Sonderkulturen sind Pflanzen, die viel Pflege und Handarbeit brauchen, zum Beispiel Wein, Obst, Gemüse und Hopfen.`,
      ru:`В сельском хозяйстве три направления: земледелие (Ackerbau — растения на поле), животноводство (Viehhaltung) и особые культуры (Sonderkulturen). Особые культуры требуют много ухода и ручного труда: виноград, фрукты, овощи, хмель.`},
    {t:'sort', q:'Zu welchem Bereich der Landwirtschaft gehört das?', tr:{ru:'К какому направлению сельского хозяйства это относится?'}, cats:['Ackerbau','Viehhaltung','Sonderkultur'],
      items:[['Weizen',0],['Milchkühe',1],['Weinreben',2],['Zuckerrüben',0],['Schweine',1],['Hopfen',2],['Kartoffeln',0],['Legehennen',1],['Apfelbäume',2]]},
    {t:'sort', q:'Konventionell oder ökologisch (Bio)?', tr:{ru:'Обычное (konventionell) или экологическое (Bio) хозяйство?'}, cats:['konventionell','ökologisch (Bio)'],
      items:[['Mineraldünger (Kunstdünger)',0],['Dünger aus Mist und Kompost',1],['chemische Spritzmittel gegen Unkraut',0],['Tiere haben Auslauf ins Freie',1],['besonders hohe Erträge',0],['Bio-Siegel auf der Packung',1]]},
    {t:'gap', q:'Ein wichtiger Trick der Bauern.', tr:{ru:'Важный приём фермеров.'}, s:'Bei der {Fruchtfolge} wächst jedes Jahr eine andere Pflanze auf dem Feld. Das hält den {Boden} gesund.', extra:['Viehhaltung','Stall'],
      why:{de:'Jede Pflanze braucht andere Nährstoffe. Wechselt man ab, wird der Boden nicht einseitig ausgelaugt.', ru:'Каждому растению нужны разные питательные вещества. Если их чередовать (севооборот), почва не истощается.'}},
    {t:'tf', q:'Wiesen und Weiden nennt man zusammen Grünland.', tr:{ru:'Луга и пастбища вместе называют Grünland.'}, a:true,
      why:{de:'Auf Grünland wächst Gras für Kühe und Schafe. Es liegt oft dort, wo es für Ackerbau zu nass oder zu steil ist.', ru:'На Grünland растёт трава для коров и овец. Он обычно там, где для пашни слишком сыро или круто.'}},
    {t:'mc', q:'Familie Aydın zieht aus der Großstadt in ein kleines Dorf. Mit welchem Nachteil muss sie rechnen?', tr:{ru:'Семья Айдын переезжает из большого города в маленькую деревню. С каким минусом ей придётся считаться?'},
      opts:['weite Wege zu Ärzten, Geschäften und Schulen','mehr Lärm und Abgase','höhere Mieten als in der Stadt'], a:0,
      hint:{de:'Lärm und hohe Mieten sind typische Nachteile der Stadt.', ru:'Шум и высокая аренда — типичные минусы города.'},
      why:{de:'Im Dorf gibt es wenige Geschäfte, Ärzte und Schulen. Dafür ist es ruhiger, grüner und das Wohnen meist günstiger.', ru:'В деревне мало магазинов, врачей и школ. Зато тише, зеленее, а жильё обычно дешевле.'}},
    {t:'mc', q:'In der Soester Börde in NRW ist der Boden besonders fruchtbar (Löss). Was sieht man dort deshalb vor allem?', tr:{ru:'В Зостской бёрде (Soester Börde) в NRW очень плодородная почва (лёсс). Что там поэтому видно прежде всего?'},
      opts:['große Felder mit Weizen und Zuckerrüben','fast nur Wald','fast nur Wiesen mit Schafen'], a:0,
      hint:{de:'Was macht ein Bauer mit seinem allerbesten Boden?', ru:'Что фермер делает на своей самой лучшей земле?'},
      why:{de:'Auf den besten Böden lohnt sich Ackerbau am meisten. Wiesen und Wald liegen eher dort, wo der Boden schlechter ist.', ru:'На лучших почвах выгоднее всего земледелие. Луга и лес — там, где почва хуже.'}},
  ],
});

/* =====================================================================================================
   COACH – Kapitel 4: Deutschland im Überblick
   ===================================================================================================== */
Object.assign(COACH, {
  nxLandschaften: [
    {t:'say', ico:'🏞️', de:`Deutschland ist im Norden flach und wird nach Süden immer höher. Man teilt es in vier Großlandschaften. Gleich kennst du alle vier und kannst sagen, in welcher Paderborn liegt.`,
      ru:`Германия на севере плоская, а к югу становится всё выше. Её делят на четыре крупных ландшафта (Großlandschaften). Сейчас ты узнаешь все четыре и сможешь сказать, в каком находится Падерборн.`},
    {t:'flash', q:'Die vier Großlandschaften von Nord nach Süd.', tr:{ru:'Четыре крупных ландшафта с севера на юг.'}, cards:[
      ['1 · Norddeutsches Tiefland','flach, meist unter 200 m, mit den Küsten · низменность, плоско, побережья'],
      ['2 · Mittelgebirge','runde, bewaldete Berge bis etwa 1500 m · средневысотные горы, округлые, лесистые'],
      ['3 · Alpenvorland','hügelig, viele Seen, zwischen Donau und Alpen · предгорья Альп, холмы и озёра'],
      ['4 · Alpen','Hochgebirge mit Fels und Schnee, über 2000 m · высокие горы, скалы и снег']]},
    {t:'mc', q:'Die Skizze zeigt einen Schnitt durch Deutschland von Norden (links) nach Süden (rechts). Welche Großlandschaft hat die Nummer 2?', tr:{ru:'На рисунке разрез Германии с севера (слева) на юг (справа). Какой ландшафт под номером 2?'},
      svg:'<svg viewBox="0 0 300 135" xmlns="http://www.w3.org/2000/svg"><polygon points="10,112 10,100 82,98 96,80 114,88 134,70 158,84 172,90 222,84 240,52 254,30 268,46 290,18 290,112" fill="#b9d7a8" stroke="#4d6b45" stroke-width="1.5"/><g stroke="#888" stroke-dasharray="3 3"><line x1="84" y1="20" x2="84" y2="112"/><line x1="172" y1="20" x2="172" y2="112"/><line x1="226" y1="20" x2="226" y2="112"/></g><g font-size="15" font-weight="bold" fill="#1c2b3a" text-anchor="middle"><text x="46" y="60">1</text><text x="128" y="52">2</text><text x="199" y="60">3</text><text x="246" y="20">4</text></g><g font-size="11" fill="#333"><text x="10" y="128">Norden</text><text x="258" y="128">Süden</text></g></svg>',
      opts:['Mittelgebirge','Norddeutsches Tiefland','Alpenvorland','Alpen'], a:0,
      hint:{de:'Zähle von links: Nummer 1 ist das flache Land im Norden.', ru:'Считай слева: номер 1 — плоская земля на севере.'},
      why:{de:'Nach dem flachen Tiefland (1) folgen die runden Berge der Mittelgebirge (2), dann das Alpenvorland (3) und die Alpen (4).', ru:'За плоской низменностью (1) идут округлые горы Mittelgebirge (2), потом предгорья Альп (3) и Альпы (4).'}},
    {t:'sort', q:'Zu welcher Großlandschaft gehört das?', tr:{ru:'К какому ландшафту это относится?'}, cats:['Norddeutsches Tiefland','Mittelgebirge','Alpen'],
      items:[['flaches Land, meist unter 200 m',0],['runde, bewaldete Kuppen',1],['schroffe Felsgipfel über 2000 m',2],['Küsten von Nordsee und Ostsee',0],['Harz und Sauerland',1],['Zugspitze',2],['Lüneburger Heide',0],['Schwarzwald',1]]},
    {t:'mark', q:'Tippe alle Mittelgebirge an.', tr:{ru:'Нажми на все средневысотные горы (Mittelgebirge).'}, s:'[*Harz] [Zugspitze] [*Eifel] [Bodensee] [*Sauerland] [Nordsee] [*Schwarzwald]',
      why:{de:'Harz, Eifel, Sauerland und Schwarzwald sind Mittelgebirge. Die Zugspitze ist ein Berg der Alpen, der Bodensee ein See, die Nordsee ein Meer.', ru:'Гарц, Айфель, Зауэрланд и Шварцвальд — Mittelgebirge. Цугшпитце — гора в Альпах, Боденское озеро — озеро, Северное море — море.'}},
    {t:'line', q:'Der Brocken im Harz ist 1141 m hoch. Tippe auf diese Höhe.', tr:{ru:'Гора Броккен в Гарце высотой 1141 м. Нажми на эту высоту.'}, min:0, max:3000, tick:500, a:1141, tol:90,
      why:{de:'1141 m liegt knapp über 1000 m. Mittelgebirge reichen bis etwa 1500 m, die Alpen sind fast doppelt so hoch.', ru:'1141 м — чуть выше 1000 м. Mittelgebirge достигают примерно 1500 м, а Альпы почти вдвое выше.'}},
    {t:'match', q:'Was ist typisch für welche Landschaft?', tr:{ru:'Что типично для какого ландшафта?'},
      pairs:[['Norddeutsches Tiefland','große Häfen und weite, flache Felder'],['Mittelgebirge','Wälder und runde Bergkuppen'],['Alpenvorland','Hügel, Wiesen und viele Seen'],['Alpen','Felsgipfel, Schnee und Gletscher']]},
    {t:'mc', q:'Die Weser fließt von Süden nach Norden bis in die Nordsee. Wasser fließt immer bergab. Was sagt dir das über Deutschland?', tr:{ru:'Везер течёт с юга на север до Северного моря. Вода всегда течёт вниз. Что это говорит о Германии?'},
      opts:['Das Land liegt im Norden tiefer als im Süden.','Das Land liegt im Norden höher als im Süden.','Das Land ist überall gleich hoch.'], a:0,
      hint:{de:'Wo ein Fluss ankommt, liegt das Land am tiefsten.', ru:'Там, куда река приходит, земля ниже всего.'},
      why:{de:'Ein Fluss fließt vom hohen zum tiefen Land. Die Weser endet im Norden am Meer, also ist der Norden tiefer.', ru:'Река течёт с высокого места в низкое. Везер заканчивается на севере у моря — значит, север ниже.'}},
    {t:'reveal', title:{de:'Wo liegt Paderborn?', ru:'Где находится Падерборн?'}, lines:[
      {de:'Paderborn liegt am Rand der Westfälischen Bucht. Sie ist flach und gehört zum Tiefland.', ru:'Падерборн лежит на краю Вестфальской низменности (Westfälische Bucht). Она плоская и относится к Tiefland.'},
      {de:'Gleich östlich beginnen Berge: das Eggegebirge und der Teutoburger Wald.', ru:'Сразу на востоке начинаются горы: Эггегебирге и Тевтобургский лес.'},
      {de:'Diese Berge sind rund und bewaldet: Sie gehören zu den Mittelgebirgen.', ru:'Эти горы округлые и лесистые: они относятся к Mittelgebirge.'},
      {de:'Paderborn liegt also genau an der Grenze zwischen zwei Großlandschaften.', ru:'Значит, Падерборн лежит прямо на границе двух ландшафтов.'}]},
    {t:'order', q:'Ordne nach der Höhe. Beginne mit dem tiefsten Ort.', tr:{ru:'Расставь по высоте. Начни с самого низкого места.'},
      items:['Hamburg an der Elbe (fast 0 m)','Brocken im Harz (1141 m)','Feldberg im Schwarzwald (1493 m)','Zugspitze in den Alpen (2962 m)']},
    {t:'tf', q:'Das Alpenvorland liegt südlich der Alpen.', tr:{ru:'Предгорья Альп (Alpenvorland) лежат южнее Альп.'}, a:false,
      why:{de:'Von Deutschland aus liegt es VOR den Alpen, also nördlich davon – zwischen Donau und Alpen.', ru:'Если смотреть из Германии, оно лежит ПЕРЕД Альпами, то есть севернее — между Дунаем и Альпами.'}},
    {t:'mc', q:'Lena plant eine lange Radtour ganz ohne Berge, mit Wind und Blick auf Deiche. Welche Großlandschaft passt?', tr:{ru:'Лена планирует долгую велопоездку совсем без гор, с ветром и видом на дамбы. Какой ландшафт подходит?'},
      opts:['Norddeutsches Tiefland','Mittelgebirge','Alpenvorland','Alpen'], a:0,
      why:{de:'Nur das Norddeutsche Tiefland ist wirklich flach. Deiche stehen an der Küste, und die gehört zum Tiefland.', ru:'По-настоящему плоская только Северогерманская низменность. Дамбы стоят на побережье, а оно относится к низменности.'}},
  ],

  geoGermany: [
    {t:'say', ico:'🇩🇪', de:`Deutschland liegt mitten in Europa. Es hat 16 Bundesländer und die Hauptstadt Berlin. Gleich kennst du alle 9 Nachbarländer und findest dich in deinem Bundesland NRW zurecht.`,
      ru:`Германия лежит в центре Европы. В ней 16 федеральных земель (Bundesländer) и столица Берлин. Сейчас ты запомнишь всех 9 соседей и разберёшься в своей земле NRW.`},
    {t:'say', ico:'🧭', de:`Die 9 Nachbarn im Uhrzeigersinn, oben angefangen: Dänemark – Polen – Tschechien – Österreich – Schweiz – Frankreich – Luxemburg – Belgien – Niederlande.`,
      ru:`9 соседей по часовой стрелке, начиная сверху: Дания – Польша – Чехия – Австрия – Швейцария – Франция – Люксембург – Бельгия – Нидерланды.`},
    {t:'sort', q:'Grenzt das Land an Deutschland?', tr:{ru:'Граничит ли эта страна с Германией?'}, cats:['Nachbarland','kein Nachbarland'],
      items:[['Dänemark',0],['Italien',1],['Tschechien',0],['Schweden',1],['Luxemburg',0],['Ungarn',1],['Belgien',0],['Schweiz',0]]},
    {t:'match', q:'In welcher Himmelsrichtung liegt der Nachbar?', tr:{ru:'В какой стороне света находится сосед?'},
      pairs:[['Dänemark','im Norden'],['Polen','im Osten'],['Schweiz','im Süden'],['Niederlande','im Westen']]},
    {t:'say', ico:'📍', de:`NRW liegt im Westen. Hier leben rund 18 Millionen Menschen – mehr als in jedem anderen Bundesland. Regionen: Rheinland (Köln, Düsseldorf), Ruhrgebiet (Essen, Dortmund), Münsterland, Sauerland (Berge, Winterberg) und Ostwestfalen-Lippe (Bielefeld, Paderborn).`,
      ru:`NRW находится на западе. Здесь живёт около 18 миллионов человек — больше, чем в любой другой земле. Регионы: Рейнланд (Кёльн, Дюссельдорф), Рурская область (Эссен, Дортмунд), Мюнстерланд, Зауэрланд (горы, Винтерберг) и Восточная Вестфалия-Липпе (Билефельд, Падерборн).`},
    {t:'match', q:'Zu welcher Region von NRW gehört die Stadt?', tr:{ru:'К какому региону NRW относится город?'},
      pairs:[['Düsseldorf','Rheinland'],['Essen','Ruhrgebiet'],['Bielefeld','Ostwestfalen-Lippe'],['Winterberg','Sauerland']]},
    {t:'mc', q:'Welche zwei Nachbarländer grenzen direkt an NRW?', tr:{ru:'Какие две соседние страны граничат прямо с NRW?'},
      opts:['Niederlande und Belgien','Frankreich und Schweiz','Dänemark und Polen','Österreich und Tschechien'], a:0,
      hint:{de:'NRW liegt im Westen von Deutschland. Welche Nachbarn liegen im Westen?', ru:'NRW лежит на западе Германии. Какие соседи находятся на западе?'},
      why:{de:'NRW liegt ganz im Westen. Dort grenzt es an die Niederlande und an Belgien.', ru:'NRW лежит на самом западе. Там она граничит с Нидерландами и Бельгией.'}},
    {t:'sort', q:'Bundesland oder Stadt?', tr:{ru:'Федеральная земля или город?'}, cats:['Bundesland','Stadt'],
      items:[['Bayern',0],['Köln',1],['Hessen',0],['Düsseldorf',1],['Sachsen',0],['Paderborn',1],['Niedersachsen',0],['Dortmund',1]]},
    {t:'gap', q:'Drei Städte, drei Aufgaben.', tr:{ru:'Три города, три роли.'}, s:'Die Hauptstadt von Deutschland ist {Berlin}. Die Landeshauptstadt von NRW ist {Düsseldorf}. Die größte Stadt von NRW ist {Köln}.', extra:['Bonn','Paderborn'],
      why:{de:'Berlin regiert ganz Deutschland, in Düsseldorf sitzt die Regierung von NRW. Köln ist größer, aber keine Hauptstadt.', ru:'Берлин — столица всей Германии, в Дюссельдорфе находится правительство NRW. Кёльн больше, но он не столица.'}},
    {t:'reveal', title:{de:'Der Weg des Wassers aus Paderborn', ru:'Путь воды из Падерборна'}, lines:[
      {de:'Mitten in Paderborn entspringt die Pader aus über 200 Quellen.', ru:'Прямо в центре Падерборна из более чем 200 источников рождается Падер.'},
      {de:'Nach nur etwa 4 km mündet sie in die Lippe.', ru:'Всего примерно через 4 км она впадает в Липпе.'},
      {de:'Die Lippe fließt nach Westen und mündet bei Wesel in den Rhein.', ru:'Липпе течёт на запад и у города Везель впадает в Рейн.'},
      {de:'Der Rhein fließt durch die Niederlande in die Nordsee.', ru:'Рейн течёт через Нидерланды в Северное море.'}]},
    {t:'order', q:'Ein Tropfen Wasser startet an der Paderquelle. Ordne seinen Weg.', tr:{ru:'Капля воды стартует у истока Падера. Расставь её путь.'},
      items:['Pader','Lippe','Rhein','Nordsee']},
    {t:'tf', q:'In NRW leben mehr Menschen als in jedem anderen Bundesland.', tr:{ru:'В NRW живёт больше людей, чем в любой другой федеральной земле.'}, a:true,
      why:{de:'Mit rund 18 Millionen Einwohnern liegt NRW auf Platz 1. Bayern ist zwar größer in der Fläche, hat aber weniger Einwohner.', ru:'С примерно 18 миллионами жителей NRW на первом месте. Бавария больше по площади, но жителей там меньше.'}},
    {t:'mc', q:'Du fährst von Paderborn immer genau nach Norden, bis Deutschland zu Ende ist. In welches Nachbarland kommst du?', tr:{ru:'Ты едешь из Падерборна всё время точно на север, пока Германия не закончится. В какую соседнюю страну ты попадёшь?'},
      opts:['Dänemark','Polen','Niederlande','Österreich'], a:0,
      hint:{de:'Nur ein Nachbarland liegt im Norden.', ru:'Только одна соседняя страна лежит на севере.'},
      why:{de:'Im Norden hat Deutschland nur einen Nachbarn: Dänemark. Links und rechts davon liegen Nordsee und Ostsee.', ru:'На севере у Германии только один сосед: Дания. Слева и справа от неё — Северное и Балтийское моря.'}},
  ],

  geoEurope: [
    {t:'say', ico:'🇪🇺', de:`Europa ist ein kleiner Kontinent mit vielen Ländern: über 40. Gleich kennst du wichtige Länder und Hauptstädte, die Grenzen Europas und weißt, wo man mit dem Euro bezahlt.`,
      ru:`Европа — небольшой континент, но стран в ней много: больше 40. Сейчас ты запомнишь важные страны и столицы, границы Европы и узнаешь, где платят евро.`},
    {t:'flash', q:'Land und Hauptstadt. Dreh die Karte um.', tr:{ru:'Страна и столица. Переверни карточку.'}, cards:[
      ['Niederlande','Amsterdam'],['Belgien','Brüssel'],['Großbritannien','London'],['Griechenland','Athen'],
      ['Portugal','Lissabon'],['Schweden','Stockholm'],['Dänemark','Kopenhagen'],['Ukraine','Kiew (Kyjiw)']]},
    {t:'match', q:'Verbinde Land und Hauptstadt.', tr:{ru:'Соедини страну и столицу.'},
      pairs:[['Niederlande','Amsterdam'],['Belgien','Brüssel'],['Griechenland','Athen'],['Portugal','Lissabon'],['Schweden','Stockholm']]},
    {t:'say', ico:'🧭', de:`Europa teilt man grob nach Himmelsrichtungen: Nordeuropa (Norwegen, Schweden, Finnland), Westeuropa (Frankreich, Niederlande, Großbritannien), Südeuropa (Spanien, Italien, Griechenland), Osteuropa (Polen, Ukraine). Deutschland liegt in Mitteleuropa.`,
      ru:`Европу грубо делят по сторонам света: Северная (Норвегия, Швеция, Финляндия), Западная (Франция, Нидерланды, Великобритания), Южная (Испания, Италия, Греция), Восточная (Польша, Украина). Германия находится в Центральной Европе (Mitteleuropa).`},
    {t:'sort', q:'In welchem Teil Europas liegt das Land?', tr:{ru:'В какой части Европы находится страна?'}, cats:['Nordeuropa','Westeuropa','Südeuropa','Osteuropa'],
      items:[['Norwegen',0],['Frankreich',1],['Italien',2],['Polen',3],['Finnland',0],['Niederlande',1],['Spanien',2],['Ukraine',3]]},
    {t:'say', ico:'🌊', de:`Die Grenzen Europas: im Norden das Nordpolarmeer, im Westen der Atlantik, im Süden das Mittelmeer. Im Osten gibt es kein Meer: Dort trennt das Uralgebirge Europa von Asien.`,
      ru:`Границы Европы: на севере Северный Ледовитый океан, на западе Атлантика, на юге Средиземное море. На востоке моря нет: там Европу от Азии отделяют Уральские горы (Uralgebirge).`},
    {t:'gap', q:'Die Grenzen Europas.', tr:{ru:'Границы Европы.'}, s:'Im Westen liegt der {Atlantik}, im Süden das {Mittelmeer}. Im Osten trennt das {Uralgebirge} Europa von Asien.', extra:['Pazifik','Alpen'],
      why:{de:'Der Pazifik liegt weit weg zwischen Asien und Amerika. Die Alpen liegen mitten in Europa, nicht am Rand.', ru:'Тихий океан далеко — между Азией и Америкой. Альпы лежат в середине Европы, а не на краю.'}},
    {t:'mc', q:'Welches dieser Länder ist eine Insel im Atlantik?', tr:{ru:'Какая из этих стран — остров в Атлантике?'},
      opts:['Island','Polen','Österreich','Schweiz'], a:0,
      hint:{de:'Drei dieser Länder haben gar keine Küste am Atlantik.', ru:'У трёх из этих стран вообще нет берега Атлантики.'},
      why:{de:'Island ist eine Insel weit im Nordwesten. Österreich und die Schweiz haben gar kein Meer, Polen liegt an der Ostsee.', ru:'Исландия — остров далеко на северо-западе. У Австрии и Швейцарии моря нет вовсе, Польша лежит у Балтийского моря.'}},
    {t:'say', ico:'💶', de:`Viele Länder der Europäischen Union (EU) bezahlen mit dem Euro, zum Beispiel Deutschland, Frankreich, Italien, Spanien, Österreich und die Niederlande. Eigenes Geld haben zum Beispiel die Schweiz (Franken), Polen (Złoty), Großbritannien (Pfund) und Dänemark (Krone).`,
      ru:`Многие страны Европейского союза (EU) платят евро, например Германия, Франция, Италия, Испания, Австрия и Нидерланды. Свои деньги есть, например, у Швейцарии (франк), Польши (злотый), Великобритании (фунт) и Дании (крона).`},
    {t:'sort', q:'Womit bezahlt man in diesem Land?', tr:{ru:'Чем платят в этой стране?'}, cats:['Euro','eigenes Geld'],
      items:[['Frankreich',0],['Schweiz',1],['Italien',0],['Polen',1],['Österreich',0],['Großbritannien',1],['Spanien',0],['Dänemark',1]]},
    {t:'tf', q:'Alle Länder Europas gehören zur Europäischen Union.', tr:{ru:'Все страны Европы входят в Европейский союз.'}, a:false,
      why:{de:'Zur EU gehören nur 27 Länder. Die Schweiz, Norwegen und Großbritannien sind zum Beispiel nicht dabei.', ru:'В ЕС входят только 27 стран. Швейцария, Норвегия и Великобритания, например, в него не входят.'}},
    {t:'order', q:'Ordne die Länder von Norden nach Süden.', tr:{ru:'Расставь страны с севера на юг.'},
      items:['Norwegen','Dänemark','Deutschland','Österreich','Italien']},
    {t:'mc', q:'Du fährst mit dem Auto auf dem kürzesten Weg von Paderborn nach Paris. Durch welches Land kommst du dabei?', tr:{ru:'Ты едешь на машине кратчайшим путём из Падерборна в Париж. Через какую страну ты проедешь?'},
      opts:['Belgien','Polen','Dänemark','Österreich'], a:0,
      hint:{de:'Paris liegt in Frankreich, also im Westen. Welcher Nachbar von NRW liegt auf dem Weg?', ru:'Париж во Франции, то есть на западе. Какой сосед NRW лежит по пути?'},
      why:{de:'Frankreich liegt südwestlich von NRW. Der kürzeste Weg führt über Köln und Aachen durch Belgien.', ru:'Франция лежит к юго-западу от NRW. Кратчайший путь идёт через Кёльн и Ахен по Бельгии.'}},
  ],
});

/* =====================================================================================================
   COACH – Kapitel 7: Wohin in Ferien und Freizeit?
   ===================================================================================================== */
Object.assign(COACH, {
  nxKueste: [
    {t:'say', ico:'🌊', de:`An der Nordsee ist das Meer zweimal am Tag „weg“ und kommt wieder. Gleich kannst du Ebbe und Flut erklären, kennst das Watt und weißt, warum die Menschen dort Deiche bauen.`,
      ru:`На Северном море вода дважды в день «уходит» и возвращается. Сейчас ты сможешь объяснить отлив и прилив, узнаешь, что такое ватты (Watt), и поймёшь, зачем там строят дамбы (Deiche).`},
    {t:'flash', q:'Küstenwörter. Dreh jede Karte um.', tr:{ru:'Слова о побережье. Переверни каждую карточку.'}, cards:[
      ['Gezeiten','das regelmäßige Steigen und Fallen des Meeres · приливы и отливы'],
      ['Flut','das Wasser steigt · прилив: вода поднимается'],
      ['Ebbe','das Wasser fällt · отлив: вода уходит'],
      ['Hochwasser','höchster Wasserstand · самый высокий уровень воды'],
      ['Niedrigwasser','niedrigster Wasserstand · самый низкий уровень воды'],
      ['Tidenhub','Höhenunterschied zwischen Hoch- und Niedrigwasser · разница уровней'],
      ['Priel','Wasserrinne im Watt · промоина (ручей) в ваттах'],
      ['Marsch','fruchtbares Land hinter dem Deich · плодородная земля за дамбой']]},
    {t:'sort', q:'Ist das eine Bewegung des Wassers oder ein Wasserstand?', tr:{ru:'Это движение воды или уровень воды?'}, cats:['Bewegung','Wasserstand'],
      items:[['Ebbe',0],['Hochwasser',1],['Flut',0],['Niedrigwasser',1],['das Wasser läuft ab',0],['der höchste Punkt ist erreicht',1]]},
    {t:'line', q:'Um 6 Uhr morgens ist Hochwasser. Die Ebbe dauert etwa 6 Stunden. Tippe auf die Uhrzeit, zu der ungefähr Niedrigwasser ist.', tr:{ru:'В 6 утра высокая вода (Hochwasser). Отлив длится около 6 часов. Нажми на время, когда примерно будет низкая вода (Niedrigwasser).'}, min:0, max:24, tick:3, a:12, tol:0.7,
      why:{de:'6 Uhr + etwa 6 Stunden Ebbe = etwa 12 Uhr. Danach steigt das Wasser wieder rund 6 Stunden lang.', ru:'6 часов + примерно 6 часов отлива = около 12 часов. Потом вода снова поднимается около 6 часов.'}},
    {t:'num', q:'Am Pegel steht das Wasser bei Hochwasser 3,5 m hoch, bei Niedrigwasser nur 0,5 m. Wie groß ist der Tidenhub in Metern?', tr:{ru:'На водомерной рейке вода при Hochwasser стоит на 3,5 м, а при Niedrigwasser — только на 0,5 м. Чему равен Tidenhub в метрах?'}, a:3, unit:'m',
      hint:{de:'Tidenhub = Hochwasser minus Niedrigwasser.', ru:'Tidenhub = высокая вода минус низкая вода.'},
      why:{de:'3,5 m − 0,5 m = 3 m. Um so viel steigt und fällt das Wasser.', ru:'3,5 м − 0,5 м = 3 м. На столько вода поднимается и опускается.'}},
    {t:'gap', q:'Was man bei Niedrigwasser sieht.', tr:{ru:'Что видно при низкой воде.'}, s:'Bei Niedrigwasser fällt der Meeresboden trocken: Das ist das {Watt}. Die Wasserrinnen darin heißen {Priele}.', extra:['Deiche','Dünen'],
      why:{de:'Das Watt ist Meeresboden, über den man bei Niedrigwasser laufen kann. In den Prielen bleibt Wasser stehen oder fließt.', ru:'Ватт — это морское дно, по которому при низкой воде можно ходить. В прилях (Priele) вода остаётся или течёт.'}},
    {t:'mc', q:'Die Skizze zeigt die Küste von der Seite. A ist der Deich. Wie heißt das flache, fruchtbare Land B dahinter?', tr:{ru:'На рисунке побережье сбоку. A — дамба (Deich). Как называется плоская плодородная земля B за ней?'},
      svg:'<svg viewBox="0 0 300 125" xmlns="http://www.w3.org/2000/svg"><polygon points="0,72 112,72 112,76 0,94" fill="#6db3e8"/><polygon points="0,112 0,94 112,75 170,75 192,38 212,38 234,75 300,75 300,112" fill="#c9b182" stroke="#7a6642" stroke-width="1.5"/><rect x="256" y="60" width="18" height="15" fill="#b5523b"/><polygon points="253,60 265,50 277,60" fill="#6b3a2b"/><g font-size="12" fill="#1c2b3a"><text x="18" y="64">Meer</text><text x="122" y="68">Watt</text></g><g font-size="16" font-weight="bold" fill="#e0352b" text-anchor="middle"><text x="202" y="30">A</text><text x="246" y="98">B</text></g></svg>',
      opts:['Marsch','Watt','Priel','Düne'], a:0,
      hint:{de:'Das Watt liegt vor dem Deich im Meer. Gesucht ist das Land dahinter.', ru:'Ватт лежит перед дамбой, в море. Нужно назвать землю за ней.'},
      why:{de:'Hinter dem Deich liegt die Marsch. Der Boden ist sehr fruchtbar, aber ohne Deich würde ihn das Meer bei Sturm überfluten.', ru:'За дамбой лежит марш (Marsch). Почва очень плодородная, но без дамбы море затопило бы её в шторм.'}},
    {t:'sort', q:'Nordsee oder Ostsee?', tr:{ru:'Северное море или Балтийское?'}, cats:['Nordsee','Ostsee'],
      items:[['starke Gezeiten',0],['fast keine Gezeiten',1],['Wattenmeer',0],['Insel Rügen',1],['Inseln Sylt und Borkum',0],['das Wasser bleibt den ganzen Tag am Strand',1]]},
    {t:'mc', q:'Warum ist das Wattenmeer ein Nationalpark?', tr:{ru:'Почему Ваттовое море — национальный парк?'},
      opts:['Weil dort viele besondere Tiere leben und Millionen Zugvögel Rast machen.','Weil man dort besonders gut Häfen bauen kann.','Weil das Wasser dort sehr tief ist.'], a:0,
      why:{de:'Im Watt leben Würmer, Muscheln, Krebse und Seehunde. Zugvögel fressen sich hier satt. Ein Nationalpark schützt diese Natur.', ru:'В ваттах живут черви, моллюски, крабы и тюлени. Перелётные птицы здесь кормятся. Национальный парк защищает эту природу.'}},
    {t:'tf', q:'Eine Wattwanderung macht man am besten allein und ohne auf die Uhr zu schauen.', tr:{ru:'В поход по ваттам лучше всего идти одному и не смотреть на часы.'}, a:false,
      why:{de:'Das Wasser kommt schnell zurück und füllt zuerst die Priele. Darum geht man nur mit einem Wattführer und achtet auf die Zeit.', ru:'Вода возвращается быстро и сначала заполняет при́ли. Поэтому идут только с проводником (Wattführer) и следят за временем.'}},
    {t:'tf', q:'Ohne Deiche würde das Meer bei einer Sturmflut große Teile der Marsch überschwemmen.', tr:{ru:'Без дамб море во время штормового нагона затопило бы большую часть маршей.'}, a:true,
      why:{de:'Die Marsch liegt sehr tief, manchmal kaum höher als das Meer. Deiche halten das Wasser bei Sturmfluten zurück.', ru:'Марши лежат очень низко, иногда едва выше моря. Дамбы удерживают воду при штормовых нагонах.'}},
    {t:'mc', q:'Niedrigwasser ist um 14 Uhr. Familie Kaya wandert im Watt. Der Wattführer sagt: „Spätestens um 15:30 Uhr sind wir zurück am Strand.“ Warum?', tr:{ru:'Низкая вода в 14 часов. Семья Кая гуляет по ваттам. Проводник говорит: «Не позже 15:30 мы должны вернуться на берег». Почему?'},
      opts:['Nach dem Niedrigwasser beginnt die Flut: Das Wasser steigt wieder.','Nach dem Niedrigwasser beginnt die Ebbe: Das Wasser fällt weiter.','Um 15:30 Uhr wird der Deich geschlossen.'], a:0,
      hint:{de:'Was folgt auf den niedrigsten Wasserstand: Steigen oder Fallen?', ru:'Что идёт после самого низкого уровня: подъём или спад?'},
      why:{de:'Nach dem Niedrigwasser kommt die Flut. Das Wasser läuft zuerst in die Priele und schneidet den Rückweg ab.', ru:'После низкой воды начинается прилив. Вода сначала заполняет при́ли и отрезает путь назад.'}},
  ],

  nxAlpen: [
    {t:'say', ico:'🏔️', de:`Die Alpen sind das höchste Gebirge Europas. Der höchste Gipfel ist der Mont Blanc mit rund 4800 m. Gleich kannst du erklären, warum oben keine Bäume wachsen und was der Tourismus den Bergdörfern bringt.`,
      ru:`Альпы — самые высокие горы Европы. Самая высокая вершина — Монблан, около 4800 м. Сейчас ты сможешь объяснить, почему наверху не растут деревья и что туризм приносит горным деревням.`},
    {t:'line', q:'Tippe auf die Höhe des Mont Blanc (rund 4800 m).', tr:{ru:'Нажми на высоту Монблана (около 4800 м).'}, min:0, max:5000, tick:1000, a:4800, tol:150,
      why:{de:'4800 m liegt kurz vor 5000 m. Die Zugspitze, Deutschlands höchster Berg, ist mit 2962 m viel niedriger.', ru:'4800 м — почти 5000 м. Цугшпитце, самая высокая гора Германии, намного ниже: 2962 м.'}},
    {t:'reveal', title:{de:'Je höher, desto kälter', ru:'Чем выше, тем холоднее'}, lines:[
      {de:'Regel: Pro 1000 m Höhe wird es etwa 6 °C kälter.', ru:'Правило: на каждые 1000 м высоты становится примерно на 6 °C холоднее.'},
      {de:'Im Tal sind es 20 °C.', ru:'В долине 20 °C.'},
      {de:'1000 m höher: 20 °C − 6 °C = 14 °C.', ru:'На 1000 м выше: 20 °C − 6 °C = 14 °C.'},
      {de:'2000 m höher: 20 °C − 12 °C = 8 °C.', ru:'На 2000 м выше: 20 °C − 12 °C = 8 °C.'},
      {de:'Darum liegt oben auch im Sommer Schnee.', ru:'Поэтому наверху снег лежит даже летом.'}]},
    () => { const t0 = pick([20,21,24,27]), k = pick([1,2,3]), a = t0 - 6*k;
      return {t:'num', q:`Im Tal sind es ${t0} °C. Pro 1000 m wird es 6 °C kälter. Wie viel Grad sind es ${k*1000} m höher?`, tr:{ru:`В долине ${t0} °C. На каждые 1000 м становится на 6 °C холоднее. Сколько градусов на ${k*1000} м выше?`}, a, unit:'°C',
        hint:{de:`Rechne zuerst ${k} · 6 und ziehe das Ergebnis ab.`, ru:`Сначала посчитай ${k} · 6, потом вычти результат.`},
        why:{de:`${k} · 6 °C = ${6*k} °C. ${t0} °C − ${6*k} °C = ${a} °C.`, ru:`${k} · 6 °C = ${6*k} °C. ${t0} °C − ${6*k} °C = ${a} °C.`}}; },
    {t:'say', ico:'🌲', de:`Weil es nach oben kälter wird, wachsen in jeder Höhe andere Pflanzen. Das sind die Höhenstufen, von unten nach oben: Tal mit Laubwald und Äckern – Nadelwald – Matten (Bergwiesen) – Fels – Schnee und Eis.`,
      ru:`Раз наверху холоднее, на каждой высоте растут свои растения. Это высотные пояса (Höhenstufen), снизу вверх: долина с лиственным лесом и полями – хвойный лес – Matten (горные луга) – скалы – снег и лёд.`},
    {t:'mc', q:'Der Berg ist in fünf Höhenstufen eingeteilt. Welche Stufe hat die Nummer 3?', tr:{ru:'Гора разделена на пять высотных поясов. Какой пояс под номером 3?'},
      svg:'<svg viewBox="0 0 300 180" xmlns="http://www.w3.org/2000/svg"><polygon points="44,140 256,140 280,170 20,170" fill="#a9d18e"/><polygon points="73,105 227,105 256,140 44,140" fill="#3f7d4b"/><polygon points="101,70 199,70 227,105 73,105" fill="#d7e08a"/><polygon points="126,40 174,40 199,70 101,70" fill="#a7a7a7"/><polygon points="150,10 126,40 174,40" fill="#f2f7fb" stroke="#9ab" stroke-width="1"/><g font-size="15" font-weight="bold" text-anchor="middle" fill="#1c2b3a"><text x="150" y="161">1</text><text x="150" y="128" fill="#fff">2</text><text x="150" y="93">3</text><text x="150" y="61">4</text><text x="150" y="36">5</text></g></svg>',
      opts:['Matten (Bergwiesen)','Nadelwald','Fels und Schutt','Laubwald und Äcker'], a:0,
      hint:{de:'Zähle von unten: 1 ist das Tal, 2 der Nadelwald.', ru:'Считай снизу: 1 — долина, 2 — хвойный лес.'},
      why:{de:'Über dem Nadelwald (2) kommen die Matten (3): Wiesen ohne Bäume. Hier liegen die Almen. Darüber folgen Fels (4) und Eis (5).', ru:'Над хвойным лесом (2) идут Matten (3): луга без деревьев. Здесь расположены альпийские пастбища. Выше — скалы (4) и лёд (5).'}},
    {t:'sort', q:'In welcher Höhenstufe findest du das?', tr:{ru:'В каком высотном поясе это встречается?'}, cats:['Tal','Matten','Schnee und Eis'],
      items:[['Obstbäume',0],['Kühe auf der Alm im Sommer',1],['Gletscher',2],['Dorf mit Äckern',0],['Bergwiesen und Zwergsträucher',1],['Schnee, der nie ganz taut',2]]},
    {t:'gap', q:'Zwei wichtige Grenzen am Berg.', tr:{ru:'Две важные границы на горе.'}, s:'Oberhalb der {Waldgrenze} wachsen keine Bäume mehr. Oberhalb der {Schneegrenze} bleibt der Schnee das ganze Jahr liegen.', extra:['Staatsgrenze','Talstation'],
      why:{de:'Für Bäume ist es ab etwa 1800 bis 2000 m zu kalt. Noch höher taut der Schnee auch im Sommer nicht mehr weg.', ru:'Деревьям выше примерно 1800–2000 м слишком холодно. Ещё выше снег не тает даже летом.'}},
    {t:'order', q:'Das Jahr einer Almbäuerin. Ordne. Beginne im Winter.', tr:{ru:'Год альпийской фермерши. Расставь по порядку. Начни с зимы.'},
      items:['Winter: Die Kühe stehen im Stall im Tal.','Frühsommer: Almauftrieb – die Kühe ziehen hinauf.','Sommer: Die Kühe weiden auf der Alm.','Herbst: Almabtrieb – die Kühe kommen zurück ins Tal.']},
    {t:'sort', q:'Tourismus in den Alpen: Vorteil oder Nachteil?', tr:{ru:'Туризм в Альпах: плюс или минус?'}, cats:['Vorteil','Nachteil'],
      items:[['Arbeitsplätze in Hotels und an Skiliften',0],['Wald wird für Pisten gerodet',1],['Geld für die Bergdörfer',0],['Staus und Abgase in den Tälern',1],['junge Leute finden Arbeit im Dorf',0],['mehr Lawinen und Erdrutsche',1]]},
    {t:'mc', q:'Was schützt ein Bergdorf am besten vor Lawinen?', tr:{ru:'Что лучше всего защищает горную деревню от лавин?'},
      opts:['ein dichter Wald am Hang über dem Dorf (Bannwald)','eine breite Skipiste über dem Dorf','ein großer Parkplatz am Ortsrand'], a:0,
      hint:{de:'Was hält den Schnee am Hang fest?', ru:'Что удерживает снег на склоне?'},
      why:{de:'Die Bäume halten den Schnee fest und bremsen Lawinen. Darum darf ein Bannwald nicht gefällt werden.', ru:'Деревья удерживают снег и тормозят лавины. Поэтому защитный лес (Bannwald) нельзя вырубать.'}},
    {t:'mark', q:'Tippe alles an, was zum sanften Tourismus passt.', tr:{ru:'Нажми на всё, что подходит к «мягкому» туризму (sanfter Tourismus).'}, s:'[*mit der Bahn anreisen] [neue Skipisten bauen] [*auf den Wanderwegen bleiben] [mit dem Hubschrauber zum Gipfel fliegen] [*im kleinen Gasthof wohnen] [Müll liegen lassen]',
      why:{de:'Sanfter Tourismus schont die Natur: Bahn statt Auto, Wege statt Wiesen, kleine Gasthöfe statt riesiger Hotels.', ru:'«Мягкий» туризм бережёт природу: поезд вместо машины, тропы вместо лугов, маленькие гостиницы вместо огромных отелей.'}},
    {t:'mc', q:'Auf einer Wanderung kommst du aus dem Nadelwald heraus. Vor dir liegen nur noch Wiesen, eine Hütte und Kühe. Wo bist du?', tr:{ru:'В походе ты выходишь из хвойного леса. Впереди только луга, хижина и коровы. Где ты?'},
      opts:['oberhalb der Waldgrenze auf den Matten','unten im Tal','oberhalb der Schneegrenze'], a:0,
      hint:{de:'Welche Höhenstufe folgt direkt auf den Nadelwald?', ru:'Какой пояс идёт сразу после хвойного леса?'},
      why:{de:'Wo der Wald endet, ist die Waldgrenze. Darüber liegen die Matten mit den Almen. Schnee und Eis kommen erst viel weiter oben.', ru:'Там, где кончается лес, проходит Waldgrenze. Выше — Matten с альпийскими пастбищами. Снег и лёд гораздо выше.'}},
  ],
});

/* =====================================================================================================
   NEUE LEKTION – Kapitel 1: Erdkunde – dein neues Fach  (teFach)
   ===================================================================================================== */
Object.assign(HELP, {
teFach:{
de:`🌍 Erdkunde – dein neues Fach: Themen und Arbeitsmittel

Erdkunde (Geografie) ist das Fach von der Erde und von den Menschen, die auf ihr leben. Es stellt immer wieder drei Fragen:
WO liegt etwas? – WIE sieht es dort aus? – WARUM ist es so?

1️⃣ Zwei große Themenbereiche
• NATUR: Gebirge, Flüsse, Meere, Boden, Wetter und Klima.
• MENSCH: wie Menschen wohnen (Stadt, Dorf), arbeiten (Landwirtschaft, Industrie, Dienstleistungen), reisen und die Natur nutzen.
Erdkunde verbindet beides. Beispiel: Warum wächst in der Soester Börde so viel Weizen? → Weil der Boden dort besonders fruchtbar ist.

2️⃣ Deine Arbeitsmittel
• GLOBUS: Modell der Erde als Kugel. Er zeigt Formen und Größen richtig, aber du siehst immer nur eine Hälfte.
• KARTE: ein Gebiet von oben und verkleinert. Wichtig sind die Legende (Zeichenerklärung) und der Maßstab. Eine Weltkarte ist immer etwas verzerrt, weil man eine Kugel nicht glatt auf Papier legen kann.
• ATLAS: ein Buch mit vielen Karten.
• FOTOS und LUFTBILDER: zeigen, wie es wirklich aussieht.
• TABELLEN und DIAGRAMME: zeigen Zahlen, z. B. Einwohner oder Regenmengen.
• Texte, Satellitenbilder und digitale Karten auf Tablet oder Handy.

3️⃣ Ein Foto auswerten – in 4 Schritten
1. Überblick: Was zeigt das Foto? Wo wurde es aufgenommen?
2. Beschreiben: Was sehe ich vorn, in der Mitte, hinten?
3. Erklären: Warum sieht es dort so aus?
4. Bewerten: Was finde ich gut oder schlecht? Was möchte ich noch wissen?

4️⃣ Nachhaltig handeln
Erdkunde fragt auch: Wie gehen wir mit der Erde um? Nachhaltig heißt: so leben und wirtschaften, dass auch die Menschen in Zukunft noch gut leben können.

⚠️ Typischer Fehler: Beim Foto gleich mit der eigenen Meinung anfangen. Erst genau beschreiben, dann erklären, erst zum Schluss bewerten.
💡 Merke: Erdkunde fragt Wo? – Wie? – Warum?`,
ru:`🌍 География (Erdkunde) – твой новый предмет: темы и рабочие инструменты

Erdkunde (география) – это предмет о Земле и о людях, которые на ней живут. Он снова и снова задаёт три вопроса:
ГДЕ (Wo?) это находится? – КАК (Wie?) там всё выглядит? – ПОЧЕМУ (Warum?) это так?

1️⃣ Две большие области
• ПРИРОДА (Natur): горы, реки, моря, почва, погода и климат.
• ЧЕЛОВЕК (Mensch): как люди живут (город, деревня), работают (сельское хозяйство, промышленность, услуги), путешествуют и используют природу.
География соединяет одно с другим. Пример: почему в Зостской бёрде (Soester Börde) растёт так много пшеницы? → Потому что почва там особенно плодородная.

2️⃣ Твои рабочие инструменты (Arbeitsmittel)
• ГЛОБУС (Globus): модель Земли в виде шара. Он правильно показывает формы и размеры, но ты всегда видишь только одну половину.
• КАРТА (Karte): местность сверху в уменьшенном виде. Важны легенда (Legende – объяснение знаков) и масштаб (Maßstab). Карта мира всегда немного искажена: шар нельзя ровно разложить на бумаге.
• АТЛАС (Atlas): книга со множеством карт.
• ФОТО и АЭРОСНИМКИ (Luftbilder): показывают, как всё выглядит на самом деле.
• ТАБЛИЦЫ и ДИАГРАММЫ (Tabellen, Diagramme): показывают числа, например число жителей или количество осадков.
• Тексты, спутниковые снимки и цифровые карты на планшете или телефоне.

3️⃣ Анализ фотографии – 4 шага
1. Обзор (Überblick): что на фото? Где оно снято?
2. Описание (Beschreiben): что я вижу впереди, в середине, сзади?
3. Объяснение (Erklären): почему там всё так выглядит?
4. Оценка (Bewerten): что хорошо, что плохо? Что я ещё хочу узнать?

4️⃣ Действовать устойчиво (nachhaltig)
География спрашивает и о том, как мы обращаемся с Землёй. Nachhaltig значит: жить и хозяйствовать так, чтобы и люди в будущем могли хорошо жить.

⚠️ Частая ошибка: начинать анализ фото сразу со своего мнения. Сначала точно опиши, потом объясни и только в конце оцени.
💡 Запомни: география спрашивает Wo? – Wie? – Warum?`,
en:`🌍 Geography (Erdkunde) – your new subject: topics and tools

Erdkunde (geography) is the subject about the Earth and the people who live on it. It keeps asking three questions:
WHERE is something? – WHAT is it like there? – WHY is it like that?

1️⃣ Two big areas
• NATURE: mountains, rivers, seas, soil, weather and climate.
• PEOPLE: how people live (town, village), work (farming, industry, services), travel and use nature.
Geography links the two. Example: why does so much wheat grow in the Soester Börde? → Because the soil there is especially fertile.

2️⃣ Your tools (Arbeitsmittel)
• GLOBE (Globus): a model of the Earth as a ball. It shows shapes and sizes correctly, but you can only ever see one half.
• MAP (Karte): an area seen from above and made smaller. The key (Legende) and the scale (Maßstab) are important. A world map is always a little distorted, because you cannot lay a ball flat on paper.
• ATLAS: a book full of maps.
• PHOTOS and AERIAL PHOTOS (Luftbilder): show what a place really looks like.
• TABLES and CHARTS (Diagramme): show numbers, e.g. inhabitants or rainfall.
• Texts, satellite images and digital maps on a tablet or phone.

3️⃣ Analysing a photo – 4 steps
1. Overview: what does the photo show? Where was it taken?
2. Describe: what do I see at the front, in the middle, at the back?
3. Explain: why does it look like that there?
4. Judge: what is good or bad? What else would I like to know?

4️⃣ Acting sustainably (nachhaltig)
Geography also asks how we treat the Earth. Sustainable means living and working in a way that lets people in the future live well too.

⚠️ Typical mistake: starting a photo analysis with your own opinion. First describe exactly, then explain, and only judge at the end.
💡 Remember: geography asks Where? – What is it like? – Why?`},
});

addLessons([
  // [key, grade, subject, title de, title ru, title en]
  ['teFach',5,'geo','Erdkunde: Themen & Arbeitsmittel','География: темы и рабочие инструменты','Geography: topics & tools'],
]);

addTests([
{ id:'te5-fach', grade:5, subject:'geo', icon:'🌍',
  title:{de:'Erdkunde – dein neues Fach',ru:'География – твой новый предмет',en:'Geography – your new subject'},
  desc:{de:'Themen, die drei W-Fragen und ein Foto auswerten',ru:'Темы, три главных вопроса и анализ фото',en:'Topics, the three W-questions and analysing a photo'},
  qs:[
    {t:'mc', q:'Womit beschäftigt sich das Fach Erdkunde?', tr:{ru:'Чем занимается предмет география?',en:'What does the subject geography deal with?'},
      opts:['mit der Erde und den Menschen, die auf ihr leben','nur mit Tieren und Pflanzen','nur mit Zahlen und Formen','nur mit Königen und Rittern früherer Zeiten'], a:0, h:'teFach', pts:1},
    {t:'mc', q:'Welches Thema gehört NICHT in den Erdkundeunterricht?', tr:{ru:'Какая тема НЕ относится к урокам географии?',en:'Which topic does NOT belong in geography lessons?'},
      opts:['das Einmaleins','Flüsse und Gebirge','Leben in der Stadt','Wetter und Klima'], a:0, h:'teFach', pts:1},
    {t:'mc', q:'Welche drei Fragen stellt die Erdkunde immer wieder?', tr:{ru:'Какие три вопроса география задаёт снова и снова?',en:'Which three questions does geography keep asking?'},
      opts:['Wo? – Wie? – Warum?','Wer? – Wann? – Wie teuer?','Was kostet es? – Wer kauft es? – Wann?'], a:0, h:'teFach', pts:1},
    {t:'mc', q:'Was gehört zum Themenbereich MENSCH?', tr:{ru:'Что относится к области ЧЕЛОВЕК?',en:'What belongs to the area PEOPLE?'},
      opts:['ein Dorf mit Bauernhöfen','ein Vulkan','ein Gebirgsbach','ein Gewitter'], a:0, h:'teFach', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Erdkunde beschäftigt sich nur mit fernen Ländern.“', tr:{ru:'Верно или неверно: «География занимается только далёкими странами».',en:'True or false: "Geography only deals with faraway countries."'}, a:false, h:'teFach', pts:1},
    {t:'mc', q:'Warum wächst in der Soester Börde so viel Weizen?', tr:{ru:'Почему в Зостской бёрде растёт так много пшеницы?',en:'Why does so much wheat grow in the Soester Börde?'},
      opts:['Der Boden ist dort besonders fruchtbar.','Dort gibt es hohe Berge.','Dort liegt das ganze Jahr Schnee.'], a:0, h:'teFach', pts:1},
    {t:'order', q:'Du wertest ein Foto aus. Bringe die Schritte in die richtige Reihenfolge.', tr:{ru:'Ты анализируешь фотографию. Расставь шаги в правильном порядке.',en:'You are analysing a photo. Put the steps in the right order.'},
      items:['Überblick: Was zeigt das Foto, wo wurde es aufgenommen?','Beschreiben: Was sehe ich vorn, in der Mitte und hinten?','Erklären: Warum sieht es dort so aus?','Bewerten: Was finde ich gut, was möchte ich noch wissen?'], h:'teFach', pts:2},
    {t:'mc', q:'Was bedeutet „nachhaltig handeln“?', tr:{ru:'Что значит «действовать устойчиво» (nachhaltig)?',en:'What does "acting sustainably" mean?'},
      opts:['so leben, dass auch die Menschen in Zukunft noch gut leben können','möglichst viel auf einmal kaufen','nur an heute denken','alles sofort wegwerfen, was alt ist'], a:0, h:'teFach', pts:1},
  ]},
{ id:'te5-fach-2', grade:5, subject:'geo', icon:'🧰',
  title:{de:'Arbeitsmittel in Erdkunde',ru:'Рабочие инструменты географии',en:'Geography tools'},
  desc:{de:'Globus, Karte, Atlas, Luftbild und Diagramm',ru:'Глобус, карта, атлас, аэроснимок и диаграмма',en:'Globe, map, atlas, aerial photo and chart'},
  qs:[
    {t:'match', q:'Verbinde das Arbeitsmittel mit dem, was es ist:', tr:{ru:'Соедини инструмент с тем, что он собой представляет:',en:'Match the tool with what it is:'},
      pairs:[['Globus','Modell der Erde als Kugel'],['Atlas','Buch mit vielen Karten'],['Luftbild','Foto von oben, z. B. aus dem Flugzeug'],['Diagramm','Zahlen als Bild, z. B. mit Säulen']], h:'teFach', pts:4},
    {t:'tf', q:'Richtig oder falsch?\n„Der Globus zeigt die Formen und Größen der Länder richtig.“', tr:{ru:'Верно или неверно: «Глобус правильно показывает формы и размеры стран».',en:'True or false: "The globe shows the shapes and sizes of countries correctly."'}, a:true, h:'teFach', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Auf einem Globus kannst du alle Kontinente gleichzeitig sehen.“', tr:{ru:'Верно или неверно: «На глобусе можно увидеть все континенты одновременно».',en:'True or false: "On a globe you can see all the continents at the same time."'}, a:false, h:'teFach', pts:1},
    {t:'mc', q:'Was erklärt die Zeichen und Farben einer Karte?', tr:{ru:'Что объясняет знаки и цвета карты?',en:'What explains the symbols and colours of a map?'},
      opts:['die Legende','der Maßstab','der Globus','das Luftbild'], a:0, h:'teFach', pts:1},
    {t:'text', q:'Wie heißt das kugelförmige Modell der Erde? Schreibe das Wort.', tr:{ru:'Как называется модель Земли в форме шара? Напиши слово по-немецки.',en:'What is the ball-shaped model of the Earth called? Write the German word.'},
      a:['Globus','der Globus','Erdglobus','der Erdglobus'], h:'teFach', pts:1},
    {t:'mc', q:'Du willst die Einwohnerzahlen von fünf Städten vergleichen. Was hilft dir am meisten?', tr:{ru:'Ты хочешь сравнить число жителей пяти городов. Что поможет больше всего?',en:'You want to compare the populations of five towns. What helps you most?'},
      opts:['ein Säulendiagramm','ein Globus','ein Kompass','ein Foto vom Marktplatz'], a:0, h:'teFach', pts:1},
    {t:'mc', q:'Warum ist eine Weltkarte immer ein bisschen verzerrt?', tr:{ru:'Почему карта мира всегда немного искажена?',en:'Why is a world map always a little distorted?'},
      opts:['Weil man eine Kugel nicht glatt auf Papier legen kann.','Weil die Karte zu klein gedruckt ist.','Weil sich die Kontinente jedes Jahr stark bewegen.'], a:0, h:'teFach', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Eine Karte zeigt ein Gebiet von oben und verkleinert.“', tr:{ru:'Верно или неверно: «Карта показывает местность сверху и в уменьшенном виде».',en:'True or false: "A map shows an area from above and made smaller."'}, a:true, h:'teFach', pts:1},
  ]},
]);

Object.assign(COACH, {
  teFach: [
    {t:'say', ico:'🌍', de:`Erdkunde ist das Fach von der Erde und den Menschen darauf. Gleich weißt du, welche Themen dich erwarten, welche Werkzeuge du brauchst und wie du ein Foto auswertest.`,
      ru:`География – это предмет о Земле и людях на ней. Сейчас ты узнаешь, какие темы тебя ждут, какие инструменты нужны и как анализировать фотографию.`},
    {t:'flash', q:'Deine Werkzeuge in Erdkunde. Dreh jede Karte um.', tr:{ru:'Твои инструменты по географии. Переверни каждую карточку.'}, cards:[
      ['Globus','Modell der Erde als Kugel, ohne Verzerrung · глобус: модель Земли в виде шара, без искажений'],
      ['Karte','ein Gebiet von oben, verkleinert · карта: местность сверху, в уменьшенном виде'],
      ['Legende','Zeichenerklärung einer Karte · легенда: объяснение знаков карты'],
      ['Luftbild','Foto von oben, aus Flugzeug oder Drohne · аэроснимок: фото сверху'],
      ['Diagramm','Zahlen als Bild, z. B. Säulen · диаграмма: числа в виде рисунка'],
      ['nachhaltig','so handeln, dass auch später noch alle gut leben können · устойчиво: чтобы и потом все могли хорошо жить']]},
    {t:'sort', q:'Gehört das zum Themenbereich Natur oder Mensch?', tr:{ru:'Это относится к области «Природа» или «Человек»?'}, cats:['Natur','Mensch'],
      items:[['Gebirge',0],['Fabrik',1],['Fluss',0],['Autobahn',1],['Gewitter',0],['Fußgängerzone',1],['Boden',0],['Bauernhof',1]]},
    {t:'mc', q:'Du willst wissen, wie der Marktplatz von Paderborn wirklich aussieht – mit Dächern, Bäumen und Menschen. Was nimmst du?', tr:{ru:'Ты хочешь узнать, как на самом деле выглядит рыночная площадь Падерборна – с крышами, деревьями и людьми. Что ты возьмёшь?'},
      opts:['ein Foto','eine Karte der Stadt','ein Säulendiagramm','einen Globus'], a:0,
      hint:{de:'Welches Werkzeug zeigt, wie es WIRKLICH aussieht, und nicht nur Zeichen?', ru:'Какой инструмент показывает, как всё выглядит НА САМОМ ДЕЛЕ, а не только знаки?'},
      why:{de:'Ein Foto zeigt alles so, wie es ist. Eine Karte zeigt nur Zeichen, ein Diagramm nur Zahlen.', ru:'Фото показывает всё как есть. Карта показывает только знаки, диаграмма – только числа.'}},
    {t:'match', q:'Welches Werkzeug beantwortet die Frage?', tr:{ru:'Какой инструмент отвечает на вопрос?'},
      pairs:[['Wie viel Regen fällt in jedem Monat?','Diagramm'],['Wo liegt Australien auf der Erdkugel?','Globus'],['Was bedeutet das blaue Zeichen auf der Karte?','Legende'],['Wie sieht das Dorf von oben aus?','Luftbild']]},
    {t:'tf', q:'Eine flache Weltkarte zeigt die Erde ganz ohne Verzerrung.', tr:{ru:'Плоская карта мира показывает Землю совсем без искажений.'}, a:false,
      why:{de:'Eine Kugel kann man nicht glatt auf Papier legen – wie eine Orangenschale muss man sie dehnen oder zerschneiden. Ohne Verzerrung ist nur der Globus.', ru:'Шар нельзя ровно разложить на бумаге – как кожуру апельсина, его приходится растягивать или разрезать. Без искажений только глобус.'}},
    {t:'reveal', title:{de:'Ein Foto auswerten: ein Hafen', ru:'Анализ фото: порт'}, lines:[
      {de:'Überblick: Das Foto zeigt einen Hafen an einem Fluss, aufgenommen von einer Brücke.', ru:'Обзор: на фото речной порт, снято с моста.'},
      {de:'Beschreiben: Vorn liegen Schiffe mit Containern, in der Mitte stehen große Kräne, hinten Lagerhallen.', ru:'Описание: впереди корабли с контейнерами, в середине большие краны, сзади склады.'},
      {de:'Erklären: Schiffe transportieren schwere Waren billig. Darum werden hier Waren umgeladen.', ru:'Объяснение: корабли дёшево перевозят тяжёлые грузы. Поэтому здесь перегружают товары.'},
      {de:'Bewerten: Der Hafen schafft Arbeitsplätze. Ich möchte noch wissen: Woher kommen die Container?', ru:'Оценка: порт даёт рабочие места. Я ещё хочу узнать: откуда приходят контейнеры?'}]},
    {t:'gap', q:'Die richtige Reihenfolge beim Foto.', tr:{ru:'Правильный порядок при анализе фото.'}, s:'Zuerst {beschreibe} ich genau, was ich sehe. Dann {erkläre} ich, warum es so ist. Erst zum Schluss {bewerte} ich.', extra:['vergesse','rate'],
      why:{de:'Wer zuerst genau hinschaut, kann besser erklären. Die eigene Meinung kommt am Ende.', ru:'Кто сначала внимательно смотрит, тот лучше объясняет. Своё мнение – в конце.'}},
    {t:'mark', q:'Tippe alle Arbeitsmittel der Erdkunde an.', tr:{ru:'Нажми на все рабочие инструменты географии.'}, s:'[*Atlas] [Blockflöte] [*Globus] [Turnschuh] [*Luftbild] [Fußball] [*Klimadiagramm]',
      why:{de:'Atlas, Globus, Luftbild und Klimadiagramm zeigen dir Orte, Landschaften und Zahlen. Flöte, Turnschuh und Ball brauchst du in Musik und Sport.', ru:'Атлас, глобус, аэроснимок и климатическая диаграмма показывают места, ландшафты и числа. Флейта, кроссовок и мяч нужны на музыке и физкультуре.'}},
    {t:'mc', q:'Welche Frage ist eine typische WARUM-Frage der Erdkunde?', tr:{ru:'Какой вопрос – типичный вопрос «ПОЧЕМУ» в географии?'},
      opts:['Warum gibt es an der Nordsee Deiche?','Warum mag mein Freund Pizza?','Warum ist Blau meine Lieblingsfarbe?'], a:0,
      hint:{de:'Erdkunde fragt nach einem ORT und nach Natur oder Menschen dort.', ru:'География спрашивает о МЕСТЕ и о природе или людях там.'},
      why:{de:'Die Frage verbindet einen Ort mit Natur und Mensch: Deiche schützen das tief liegende Land vor dem Meer.', ru:'Вопрос связывает место с природой и человеком: дамбы защищают низкую землю от моря.'}},
  ],
});

Object.assign(VIDEOS, {
  teFach:{ de:[['Was ist Geographie/Erdkunde? (TeacherToby)','https://www.youtube.com/watch?v=QqMPBR-fQlg'],
               ['Warum es verschiedene Weltkarten gibt – einfach erklärt (SRF Kids)','https://www.youtube.com/watch?v=3pc5yzr39j4']]},
});

/* =====================================================================================================
   NEUE LEKTION – Kapitel 5: Der Natur auf der Spur  (teWetter)
   Laut Stoffverteilungsplan enthält das Kapitel: Bach erkunden, Boden untersuchen, Im Internet recherchieren,
   Wetter beobachten und messen: Niederschlag / Temperatur, Ein Klimadiagramm beschreiben, Wetterrekorde,
   Die Natur schützen. Kern-Thema hier: Temperatur und Niederschlag messen und ein Klimadiagramm lesen.
   ===================================================================================================== */
(function(){
/* kleines Klimadiagramm (ausgedachte Werte): 10 °C entsprechen 20 mm, wie üblich */
function klimaSvg(T, N){
  let s = '<svg viewBox="0 0 300 205" xmlns="http://www.w3.org/2000/svg"><rect x="40" y="20" width="216" height="160" fill="#f7fbff" stroke="#9ab"/>'
    + '<g stroke="#dde3ea">' + [60,100,140].map(y=>`<line x1="40" y1="${y}" x2="256" y2="${y}"/>`).join('') + '</g>'
    + '<g fill="#3d8bd9">' + N.map((n,i)=>`<rect x="${43+18*i}" y="${180-2*n}" width="12" height="${2*n}"/>`).join('') + '</g>'
    + `<polyline fill="none" stroke="#e0352b" stroke-width="2.5" points="${T.map((t,i)=>(49+18*i)+','+(180-4*t)).join(' ')}"/>`
    + '<g font-size="10" text-anchor="middle" fill="#333">' + [...'JFMAMJJASOND'].map((m,i)=>`<text x="${49+18*i}" y="194">${m}</text>`).join('') + '</g>'
    + '<g font-size="10" fill="#c0392b" text-anchor="end">' + [0,10,20,30,40].map(v=>`<text x="35" y="${184-4*v}">${v}</text>`).join('') + '<text x="35" y="12">°C</text></g>'
    + '<g font-size="10" fill="#2a6fb5">' + [0,20,40,60,80].map(v=>`<text x="261" y="${184-2*v}">${v}</text>`).join('') + '<text x="261" y="12">mm</text></g>';
  return s + '</svg>';
}
/* Test-Diagramm: Jahresmittel 10 °C, Jahressumme 750 mm; wärmster Monat Juli, kältester Januar, trockenster April */
const SVG_TEST = klimaSvg([2,3,6,9,13,16,19,18,15,10,6,3], [60,50,55,45,60,70,80,70,60,60,65,75]);
/* Coach-Diagramm: anderer ausgedachter Ort, meister Niederschlag im August */
const SVG_COACH = klimaSvg([1,2,5,9,14,17,19,18,14,10,5,2], [40,35,40,45,55,65,70,80,55,45,45,45]);

Object.assign(HELP, {
teWetter:{
de:`🌦️ Wetter beobachten und messen – Temperatur, Niederschlag, Klimadiagramm

Forscher arbeiten so: beobachten → messen → aufschreiben (Messprotokoll) → auswerten. Das kannst du auch, zum Beispiel beim Wetter.
WETTER ist der Zustand der Luft an einem Ort zu einer bestimmten Zeit. Zwei Wetterelemente kannst du leicht selbst messen:

1️⃣ TEMPERATUR – mit dem THERMOMETER, in Grad Celsius (°C)
• Richtig messen: im SCHATTEN, etwa 2 m über dem Boden, nicht direkt an einer Hauswand. Wetterstationen haben dafür eine weiße, luftige Wetterhütte.
• Man misst mehrmals am Tag, immer zu denselben Uhrzeiten.
• MITTELWERT (Durchschnitt): alle Werte addieren und durch die Anzahl der Werte teilen.
Beispiel: 6 °C, 10 °C, 14 °C, 10 °C → 6 + 10 + 14 + 10 = 40 → 40 : 4 = 10 °C.

2️⃣ NIEDERSCHLAG – Regen, Schnee und Hagel
• Messgerät: NIEDERSCHLAGSMESSER (Regenmesser), frei aufgestellt, nicht unter einem Baum.
• Einheit: Millimeter (mm). 1 mm Niederschlag = 1 Liter Wasser auf 1 Quadratmeter.
• Die Niederschläge eines Monats werden ADDIERT (Monatssumme).

3️⃣ KLIMA und KLIMADIAGRAMM
KLIMA ist das durchschnittliche Wetter eines Ortes über viele Jahre (mindestens 30). Ein Klimadiagramm zeigt es auf einen Blick:
• rote LINIE = Temperatur (Monatsmittel, Skala links in °C)
• blaue SÄULEN = Niederschlag (Monatssumme, Skala rechts in mm)
• unten die 12 Monate: J F M A M J J A S O N D
• oft stehen oben der Ort, die Jahresmitteltemperatur und der Jahresniederschlag.

So beschreibst du ein Klimadiagramm:
1. Ort und Lage nennen.
2. Temperatur: wärmster und kältester Monat, Jahresmittel.
3. Niederschlag: feuchtester und trockenster Monat, Jahressumme.
4. Zusammenfassen, z. B.: „warme Sommer, kühle Winter, Niederschlag in allen Monaten“.

⚠️ Typischer Fehler: Temperaturen werden gemittelt, Niederschläge addiert! Und: Wetter ist heute, Klima ist der Durchschnitt aus vielen Jahren.
💡 Rot = warm = Temperatur. Blau = Wasser = Niederschlag.`,
ru:`🌦️ Наблюдаем и измеряем погоду – температура, осадки, климатическая диаграмма

Исследователи работают так: наблюдать → измерять → записывать (протокол измерений, Messprotokoll) → анализировать. Так можешь и ты, например с погодой.
ПОГОДА (Wetter) – это состояние воздуха в каком-то месте в определённое время. Два элемента погоды легко измерить самому:

1️⃣ ТЕМПЕРАТУРА (Temperatur) – ТЕРМОМЕТРОМ (Thermometer), в градусах Цельсия (°C)
• Правильно измерять: в ТЕНИ, примерно на 2 м над землёй, не прямо у стены дома. На метеостанциях для этого есть белая продуваемая будка (Wetterhütte).
• Измеряют несколько раз в день, всегда в одно и то же время.
• СРЕДНЕЕ ЗНАЧЕНИЕ (Mittelwert): сложить все значения и разделить на их количество.
Пример: 6 °C, 10 °C, 14 °C, 10 °C → 6 + 10 + 14 + 10 = 40 → 40 : 4 = 10 °C.

2️⃣ ОСАДКИ (Niederschlag) – дождь, снег и град
• Прибор: ОСАДКОМЕР (Niederschlagsmesser, Regenmesser), стоит на открытом месте, не под деревом.
• Единица: миллиметр (мм). 1 мм осадков = 1 литр воды на 1 квадратный метр.
• Осадки за месяц СКЛАДЫВАЮТ (месячная сумма, Monatssumme).

3️⃣ КЛИМАТ и КЛИМАТИЧЕСКАЯ ДИАГРАММА (Klimadiagramm)
КЛИМАТ (Klima) – это средняя погода в каком-то месте за много лет (не меньше 30). Климатическая диаграмма показывает его с первого взгляда:
• красная ЛИНИЯ = температура (среднее за месяц, шкала слева в °C)
• синие СТОЛБИКИ = осадки (сумма за месяц, шкала справа в мм)
• внизу 12 месяцев: J F M A M J J A S O N D
• сверху часто указаны место, среднегодовая температура и годовая сумма осадков.

Как описать климатическую диаграмму:
1. Назвать место и его положение.
2. Температура: самый тёплый и самый холодный месяц, среднее за год.
3. Осадки: самый влажный и самый сухой месяц, сумма за год.
4. Подвести итог, например: «тёплое лето, прохладная зима, осадки во все месяцы».

⚠️ Частая ошибка: температуру усредняют, а осадки складывают! И ещё: погода – это сегодня, климат – среднее за много лет.
💡 Красный = тепло = температура. Синий = вода = осадки.`,
en:`🌦️ Observing and measuring the weather – temperature, precipitation, climate graph

Scientists work like this: observe → measure → write it down (record sheet, Messprotokoll) → evaluate. You can do that too, for example with the weather.
WEATHER (Wetter) is the state of the air in one place at a certain time. Two weather elements are easy to measure yourself:

1️⃣ TEMPERATURE – with a THERMOMETER, in degrees Celsius (°C)
• Measure correctly: in the SHADE, about 2 m above the ground, not right next to a house wall. Weather stations use a white, airy weather hut (Wetterhütte).
• You measure several times a day, always at the same times.
• MEAN (average, Mittelwert): add up all the values and divide by how many there are.
Example: 6 °C, 10 °C, 14 °C, 10 °C → 6 + 10 + 14 + 10 = 40 → 40 : 4 = 10 °C.

2️⃣ PRECIPITATION (Niederschlag) – rain, snow and hail
• Instrument: RAIN GAUGE (Niederschlagsmesser), set up in the open, not under a tree.
• Unit: millimetres (mm). 1 mm of precipitation = 1 litre of water on 1 square metre.
• The precipitation of a month is ADDED UP (monthly total).

3️⃣ CLIMATE and CLIMATE GRAPH (Klimadiagramm)
CLIMATE is the average weather of a place over many years (at least 30). A climate graph shows it at a glance:
• red LINE = temperature (monthly mean, scale on the left in °C)
• blue BARS = precipitation (monthly total, scale on the right in mm)
• at the bottom the 12 months: J F M A M J J A S O N D
• the place, the mean annual temperature and the annual precipitation are often written at the top.

How to describe a climate graph:
1. Name the place and where it is.
2. Temperature: warmest and coldest month, annual mean.
3. Precipitation: wettest and driest month, annual total.
4. Sum up, e.g. "warm summers, cool winters, precipitation in every month".

⚠️ Typical mistake: temperatures are averaged, precipitation is added up! And: weather is today, climate is the average over many years.
💡 Red = warm = temperature. Blue = water = precipitation.`},
});

addLessons([
  ['teWetter',5,'geo','Wetter messen & Klimadiagramm','Измеряем погоду и климатическая диаграмма','Measuring weather & climate graphs'],
]);

addTests([
{ id:'te5-wetter', grade:5, subject:'geo', icon:'🌡️',
  title:{de:'Wetter messen',ru:'Измеряем погоду',en:'Measuring the weather'},
  desc:{de:'Thermometer, Regenmesser, Mittelwert und Summe',ru:'Термометр, осадкомер, среднее значение и сумма',en:'Thermometer, rain gauge, mean and total'},
  qs:[
    {t:'mc', q:'Womit misst man die Lufttemperatur?', tr:{ru:'Чем измеряют температуру воздуха?',en:'What do you measure the air temperature with?'},
      opts:['mit dem Thermometer','mit dem Niederschlagsmesser','mit der Windfahne','mit dem Kompass'], a:0, h:'teWetter', pts:1},
    {t:'mc', q:'Wo misst man die Lufttemperatur richtig?', tr:{ru:'Где правильно измерять температуру воздуха?',en:'Where do you measure the air temperature correctly?'},
      opts:['im Schatten, etwa 2 m über dem Boden','in der prallen Sonne an einer Hauswand','direkt auf dem Boden im Gras'], a:0, h:'teWetter', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„1 mm Niederschlag bedeutet: 1 Liter Wasser fiel auf 1 Quadratmeter.“', tr:{ru:'Верно или неверно: «1 мм осадков значит: на 1 квадратный метр выпал 1 литр воды».',en:'True or false: "1 mm of precipitation means 1 litre of water fell on 1 square metre."'}, a:true, h:'teWetter', pts:1},
    {t:'mc', q:'Was zählt NICHT zum Niederschlag?', tr:{ru:'Что НЕ относится к осадкам?',en:'What does NOT count as precipitation?'},
      opts:['Wind','Regen','Schnee','Hagel'], a:0, h:'teWetter', pts:1},
    {t:'num', q:'Gemessen wurden 4 °C, 8 °C, 12 °C und 8 °C. Wie hoch ist der Mittelwert?', tr:{ru:'Измерили 4 °C, 8 °C, 12 °C и 8 °C. Чему равно среднее значение?',en:'The readings were 4 °C, 8 °C, 12 °C and 8 °C. What is the mean?'}, a:8, unit:'°C', h:'teWetter', pts:1},
    {t:'num', q:'Regenmesser: Montag 3 mm, Dienstag 0 mm, Mittwoch 5 mm, Donnerstag 2 mm. Wie viel Niederschlag fiel zusammen?', tr:{ru:'Осадкомер: понедельник 3 мм, вторник 0 мм, среда 5 мм, четверг 2 мм. Сколько осадков выпало всего?',en:'Rain gauge: Monday 3 mm, Tuesday 0 mm, Wednesday 5 mm, Thursday 2 mm. How much precipitation fell altogether?'}, a:10, unit:'mm', h:'teWetter', pts:1},
    {t:'match', q:'Was zeigt was im Klimadiagramm?', tr:{ru:'Что что показывает на климатической диаграмме?',en:'What shows what in a climate graph?'},
      pairs:[['rote Linie','Temperatur'],['blaue Säulen','Niederschlag'],['J F M A M J …','die zwölf Monate'],['°C','Grad Celsius']], h:'teWetter', pts:4},
    {t:'tf', q:'Richtig oder falsch?\n„Klima ist das Wetter von heute.“', tr:{ru:'Верно или неверно: «Климат – это сегодняшняя погода».',en:'True or false: "Climate is today\'s weather."'}, a:false, h:'teWetter', pts:1},
  ]},
{ id:'te5-klimadiagramm', grade:5, subject:'geo', icon:'📊',
  title:{de:'Ein Klimadiagramm lesen',ru:'Читаем климатическую диаграмму',en:'Reading a climate graph'},
  desc:{de:'Temperaturkurve, Niederschlagssäulen und Beschreibung',ru:'Кривая температуры, столбики осадков и описание',en:'Temperature line, precipitation bars and description'},
  qs:[
    {t:'mc', q:'Schau dir das Klimadiagramm an. Welcher Monat ist am wärmsten?', tr:{ru:'Посмотри на климатическую диаграмму. Какой месяц самый тёплый?',en:'Look at the climate graph. Which month is the warmest?'}, svg:SVG_TEST,
      opts:['Juli','Januar','April','Oktober'], a:0, h:'teWetter', pts:1},
    {t:'mc', q:'Schau dir das Klimadiagramm an. Welcher Monat ist am kältesten?', tr:{ru:'Посмотри на климатическую диаграмму. Какой месяц самый холодный?',en:'Look at the climate graph. Which month is the coldest?'}, svg:SVG_TEST,
      opts:['Januar','Juli','Mai','September'], a:0, h:'teWetter', pts:1},
    {t:'mc', q:'Schau dir das Klimadiagramm an. In welchem Monat fällt am wenigsten Niederschlag?', tr:{ru:'Посмотри на климатическую диаграмму. В каком месяце выпадает меньше всего осадков?',en:'Look at the climate graph. In which month is there the least precipitation?'}, svg:SVG_TEST,
      opts:['April','Juli','Dezember','Januar'], a:0, h:'teWetter', pts:1},
    {t:'tf', q:'Schau dir das Klimadiagramm an. Richtig oder falsch?\n„An diesem Ort fällt in jedem Monat Niederschlag.“', tr:{ru:'Посмотри на климатическую диаграмму. Верно или неверно: «В этом месте осадки выпадают каждый месяц».',en:'Look at the climate graph. True or false: "In this place there is precipitation in every month."'}, svg:SVG_TEST, a:true, h:'teWetter', pts:1},
    {t:'num', q:'Die zwölf Monatsmittel der Temperatur ergeben zusammen 120 °C. Wie hoch ist die Jahresmitteltemperatur?', tr:{ru:'Двенадцать средних месячных температур вместе дают 120 °C. Чему равна среднегодовая температура?',en:'The twelve monthly mean temperatures add up to 120 °C. What is the mean annual temperature?'}, a:10, unit:'°C', h:'teWetter', pts:1},
    {t:'num', q:'Im Juli fielen 80 mm Niederschlag. Wie viele Liter Wasser sind auf 1 m² gefallen?', tr:{ru:'В июле выпало 80 мм осадков. Сколько литров воды выпало на 1 м²?',en:'In July 80 mm of precipitation fell. How many litres of water fell on 1 m²?'}, a:80, unit:'Liter', h:'teWetter', pts:1},
    {t:'order', q:'So beschreibst du ein Klimadiagramm. Ordne die Schritte.', tr:{ru:'Так описывают климатическую диаграмму. Расставь шаги по порядку.',en:'This is how you describe a climate graph. Put the steps in order.'},
      items:['Ort und Lage nennen','Temperatur beschreiben: wärmster und kältester Monat','Niederschlag beschreiben: feuchtester und trockenster Monat','Zusammenfassen: Wie ist das Klima dort?'], h:'teWetter', pts:2},
    {t:'mc', q:'Welcher Satz beschreibt das KLIMA und nicht das Wetter?', tr:{ru:'Какое предложение описывает КЛИМАТ, а не погоду?',en:'Which sentence describes the CLIMATE and not the weather?'},
      opts:['In Deutschland ist es im Durchschnitt vieler Jahre im Januar kälter als im Juli.','Heute regnet es in Paderborn.','Morgen soll es ein Gewitter geben.'], a:0, h:'teWetter', pts:1},
  ]},
]);

Object.assign(COACH, {
  teWetter: [
    {t:'say', ico:'🌦️', de:`Forscher beobachten, messen und schreiben alles auf. Gleich misst du wie ein Wetterforscher Temperatur und Niederschlag und liest ein Klimadiagramm.`,
      ru:`Исследователи наблюдают, измеряют и всё записывают. Сейчас ты, как настоящий метеоролог, измеришь температуру и осадки и прочитаешь климатическую диаграмму.`},
    {t:'flash', q:'Wörter für Wetterforscher. Dreh jede Karte um.', tr:{ru:'Слова для метеорологов. Переверни каждую карточку.'}, cards:[
      ['Thermometer','misst die Temperatur in °C · термометр'],
      ['Niederschlagsmesser','misst Regen, Schnee und Hagel in mm · осадкомер'],
      ['1 mm Niederschlag','1 Liter Wasser auf 1 m² · 1 литр воды на 1 м²'],
      ['Mittelwert','alle Werte addieren, durch die Anzahl teilen · среднее значение'],
      ['Wetter','Zustand der Luft jetzt, an einem Ort · погода'],
      ['Klima','Durchschnitt des Wetters aus mindestens 30 Jahren · климат']]},
    {t:'sort', q:'Gehört das zur Temperatur oder zum Niederschlag?', tr:{ru:'Это относится к температуре или к осадкам?'}, cats:['Temperatur','Niederschlag'],
      items:[['Thermometer',0],['Regenmesser',1],['°C',0],['mm',1],['Hagel',1],['Hitze',0],['Schnee',1],['Frost',0]]},
    {t:'tf', q:'Ben legt das Thermometer mittags in die Sonne auf den Asphalt. So misst er die Lufttemperatur richtig.', tr:{ru:'Бен кладёт термометр в полдень на солнце на асфальт. Так он правильно измеряет температуру воздуха.'}, a:false,
      why:{de:'Sonne und heißer Boden erwärmen das Thermometer selbst. Die Lufttemperatur misst man im Schatten, etwa 2 m über dem Boden.', ru:'Солнце и горячий асфальт нагревают сам термометр. Температуру воздуха измеряют в тени, примерно на 2 м над землёй.'}},
    {t:'reveal', title:{de:'Den Mittelwert berechnen', ru:'Считаем среднее значение'}, lines:[
      {de:'Lea misst um 7, 11, 15 und 19 Uhr: 5 °C, 13 °C, 11 °C und 7 °C.', ru:'Лея измеряет в 7, 11, 15 и 19 часов: 5 °C, 13 °C, 11 °C и 7 °C.'},
      {de:'Schritt 1 – addieren: 5 + 13 + 11 + 7 = 36.', ru:'Шаг 1 – сложить: 5 + 13 + 11 + 7 = 36.'},
      {de:'Schritt 2 – durch die Anzahl der Werte teilen: 4 Werte → 36 : 4 = 9.', ru:'Шаг 2 – разделить на количество значений: 4 значения → 36 : 4 = 9.'},
      {de:'Der Mittelwert des Tages ist 9 °C.', ru:'Среднее значение за день – 9 °C.'}]},
    () => { const m = ri(6,16), d1 = ri(1,4), d2 = ri(2,5), v = [m-d2, m+d2, m+d1, m-d1];
      return {t:'num', q:`Leas Messwerte an einem Tag: ${v.join(' °C, ')} °C. Wie hoch ist der Mittelwert?`, tr:{ru:`Измерения Леи за день: ${v.join(' °C, ')} °C. Чему равно среднее значение?`}, a:m, unit:'°C',
        hint:{de:'Erst alle vier Werte addieren, dann durch 4 teilen.', ru:'Сначала сложи все четыре значения, потом раздели на 4.'},
        why:{de:`${v.join(' + ')} = ${4*m}. ${4*m} : 4 = ${m} °C.`, ru:`${v.join(' + ')} = ${4*m}. ${4*m} : 4 = ${m} °C.`}}; },
    () => { const f = ri(2,6), mm = ri(3,9);
      return {t:'num', q:`In der Nacht hat es ${mm} mm geregnet. Wie viele Liter Wasser sind auf ein Beet von ${f} m² gefallen?`, tr:{ru:`Ночью выпало ${mm} мм дождя. Сколько литров воды выпало на грядку площадью ${f} м²?`}, a:f*mm, unit:'Liter',
        hint:{de:'1 mm Niederschlag sind 1 Liter auf 1 m². Wie viele Liter sind es dann auf einem m²? Und auf allen?', ru:'1 мм осадков – это 1 литр на 1 м². Сколько литров тогда на одном м²? А на всех?'},
        why:{de:`${mm} mm = ${mm} Liter auf jeden m². ${f} · ${mm} = ${f*mm} Liter.`, ru:`${mm} мм = ${mm} литров на каждый м². ${f} · ${mm} = ${f*mm} литров.`}}; },
    {t:'say', ico:'📊', de:`Ein Klimadiagramm zeigt das Klima eines Ortes. Die rote Linie ist die Temperatur (Skala links), die blauen Säulen sind der Niederschlag (Skala rechts). Unten stehen die 12 Monate: J F M A M J J A S O N D.`,
      ru:`Климатическая диаграмма показывает климат места. Красная линия – температура (шкала слева), синие столбики – осадки (шкала справа). Внизу 12 месяцев: J F M A M J J A S O N D.`},
    {t:'mc', q:'Schau auf die blauen Säulen. In welchem Monat fällt an diesem Ort am meisten Niederschlag?', tr:{ru:'Посмотри на синие столбики. В каком месяце в этом месте выпадает больше всего осадков?'}, svg:SVG_COACH,
      opts:['August','Januar','Februar','Dezember'], a:0,
      hint:{de:'Suche die höchste blaue Säule. Zähle dann die Buchstaben von links: J = Januar, F = Februar …', ru:'Найди самый высокий синий столбик. Потом посчитай буквы слева: J = январь, F = февраль …'},
      why:{de:'Die höchste Säule steht beim 8. Buchstaben, dem zweiten A: August mit 80 mm.', ru:'Самый высокий столбик у 8-й буквы, второй A: август, 80 мм.'}},
    {t:'gap', q:'Die wichtigste Regel beim Auswerten.', tr:{ru:'Самое важное правило при обработке данных.'}, s:'Bei der Temperatur bildet man den {Mittelwert}. Den Niederschlag eines Monats {addiert} man.', extra:['Höchstwert','teilt'],
      why:{de:'Eine Temperatur kann man nicht sammeln, darum der Durchschnitt. Regenwasser sammelt sich im Messer, darum zählt man alles zusammen.', ru:'Температуру нельзя накопить, поэтому берут среднее. Дождевая вода собирается в осадкомере, поэтому всё складывают.'}},
  ],
});

Object.assign(VIDEOS, {
  teWetter:{ de:[['Wie lässt sich Wetter messen? einfach erklärt (sofatutor)','https://www.youtube.com/watch?v=zBIPyTLzm14'],
                 ['Was sind Klimadiagramme? – Klima & Wetter Grundlagen 2 (simpleclub)','https://www.youtube.com/watch?v=WS80Bl5uQj4']]},
});
})();

/* =====================================================================================================
   NEUE LEKTION – Kapitel 6: Landwirte versorgen uns  (teLandwirtschaft)
   Ergänzt nxStadtLand (Kapitel 3): hier Standortfaktoren, der Weg vom Feld in den Supermarkt,
   Wandel der Landwirtschaft, Bio und regional/saisonal einkaufen.
   ===================================================================================================== */
Object.assign(HELP, {
teLandwirtschaft:{
de:`🚜 Landwirte versorgen uns – vom Feld in den Supermarkt

Rund die Hälfte der Fläche Deutschlands wird landwirtschaftlich genutzt. Landwirtinnen und Landwirte erzeugen unser Essen: Getreide, Gemüse, Obst, Milch, Fleisch und Eier.

1️⃣ Drei Bereiche
• ACKERBAU: Pflanzen auf dem Feld – Weizen, Gerste, Mais, Kartoffeln, Zuckerrüben, Raps.
• VIEHHALTUNG: Tiere – Milchkühe, Rinder, Schweine, Hühner.
• SONDERKULTUREN: Pflanzen mit viel Pflege und Handarbeit – Wein, Obst, Gemüse, Hopfen.

2️⃣ Warum wächst wo was? – die STANDORTFAKTOREN
• BODEN: Sehr fruchtbarer Lössboden in den Börden (z. B. Soester Börde) → Weizen und Zuckerrüben.
• KLIMA: Viel Regen und hügeliges Land (z. B. Allgäu) → Gras wächst gut → Wiesen, Weiden und Milchkühe. Viel Sonne und Wärme (z. B. an der Mosel) → Wein.
• RELIEF: Auf flachem Land fahren große Maschinen leicht. Steile Hänge werden Wiese oder Wald – oder Weinberg, wenn sie sonnig sind.
• WASSER: Pflanzen brauchen genug Regen oder Bewässerung.
Noch ein Beispiel: Im Alten Land bei Hamburg wachsen sehr viele Äpfel.

3️⃣ Vom Feld in den Supermarkt
BROT: Der Landwirt sät Weizen → der Weizen reift → der Mähdrescher erntet (er schneidet das Getreide und trennt die Körner vom Stroh) → die Mühle mahlt Mehl → die Bäckerei backt Brot → der Laden verkauft es.
MILCH: Die Kuh wird gemolken → die Milch wird im Tank gekühlt → ein Milchsammelwagen holt sie ab → die Molkerei erhitzt und füllt ab und macht auch Joghurt, Butter und Käse → Supermarkt.

4️⃣ Die Landwirtschaft verändert sich
Es gibt immer weniger, aber größere Höfe. Viele SPEZIALISIEREN sich: Sie halten z. B. nur noch Milchkühe. Technik hilft: Traktoren mit GPS, Melkroboter (die Kühe gehen von selbst hinein und werden gemolken), Computer teilen das Futter ein. So arbeiten heute viel weniger Menschen in der Landwirtschaft als früher.

5️⃣ Konventionell oder Bio?
• KONVENTIONELL: Mineraldünger und chemische Pflanzenschutzmittel → hohe Erträge, günstige Preise.
• ÖKOLOGISCH (Bio): keine chemisch-synthetischen Spritzmittel, kein Kunstdünger, dafür Mist und Fruchtfolge; mehr Platz und Auslauf für die Tiere → weniger Ertrag, höhere Preise. Erkennbar am Bio-Siegel.
NACHHALTIG einkaufen: REGIONAL (aus der Nähe) und SAISONAL (wenn es bei uns gerade geerntet wird) – das spart lange Transportwege.

⚠️ Typischer Fehler: Denken, das Essen „kommt aus dem Supermarkt“. Vorher arbeiten Hof, Mühle oder Molkerei und Transport.
💡 Boden + Klima + Relief entscheiden, was ein Hof erzeugen kann.`,
ru:`🚜 Фермеры нас кормят – с поля в супермаркет

Около половины площади Германии используется в сельском хозяйстве. Фермеры (Landwirte) производят нашу еду: зерно, овощи, фрукты, молоко, мясо и яйца.

1️⃣ Три направления
• ЗЕМЛЕДЕЛИЕ (Ackerbau): растения на поле – пшеница, ячмень, кукуруза, картофель, сахарная свёкла, рапс.
• ЖИВОТНОВОДСТВО (Viehhaltung): животные – молочные коровы, быки, свиньи, куры.
• ОСОБЫЕ КУЛЬТУРЫ (Sonderkulturen): растения, которым нужно много ухода и ручного труда, – виноград, фрукты, овощи, хмель.

2️⃣ Почему что где растёт? – ФАКТОРЫ МЕСТА (Standortfaktoren)
• ПОЧВА (Boden): очень плодородная лёссовая почва в бёрдах (Börden, например Soester Börde) → пшеница и сахарная свёкла.
• КЛИМАТ (Klima): много дождей и холмы (например, Альгой, Allgäu) → хорошо растёт трава → луга, пастбища и молочные коровы. Много солнца и тепла (например, на Мозеле) → виноград.
• РЕЛЬЕФ (Relief): на ровной земле большим машинам легко ездить. Крутые склоны становятся лугом или лесом – или виноградником, если они солнечные.
• ВОДА (Wasser): растениям нужно достаточно дождя или полив.
Ещё пример: в Альтес-Ланд (Altes Land) под Гамбургом растёт очень много яблок.

3️⃣ С поля в супермаркет
ХЛЕБ: фермер сеет пшеницу → пшеница созревает → комбайн (Mähdrescher) убирает урожай (срезает колосья и отделяет зёрна от соломы) → мельница (Mühle) мелет муку → пекарня (Bäckerei) печёт хлеб → магазин его продаёт.
МОЛОКО: корову доят → молоко охлаждают в танке → молоковоз (Milchsammelwagen) его забирает → молочный завод (Molkerei) нагревает и разливает молоко, а ещё делает йогурт, масло и сыр → супермаркет.

4️⃣ Сельское хозяйство меняется
Ферм становится всё меньше, но они крупнее. Многие СПЕЦИАЛИЗИРУЮТСЯ (spezialisieren sich): держат, например, только молочных коров. Помогает техника: тракторы с GPS, доильные роботы (Melkroboter – коровы сами заходят, и их доят), компьютеры распределяют корм. Поэтому сегодня в сельском хозяйстве работает гораздо меньше людей, чем раньше.

5️⃣ Обычное или био?
• ОБЫЧНОЕ (konventionell): минеральные удобрения и химические средства защиты растений → высокие урожаи, низкие цены.
• ЭКОЛОГИЧЕСКОЕ (Bio): без химико-синтетических ядохимикатов и искусственных удобрений, вместо них навоз и севооборот (Fruchtfolge); больше места и выгула для животных → урожаи меньше, цены выше. Узнаётся по знаку Bio-Siegel.
ПОКУПАТЬ С УМОМ (nachhaltig): РЕГИОНАЛЬНОЕ (regional – из окрестностей) и СЕЗОННОЕ (saisonal – то, что у нас сейчас собирают): так не нужно везти продукты издалека.

⚠️ Частая ошибка: думать, что еда «берётся из супермаркета». До этого трудятся ферма, мельница или молочный завод и транспорт.
💡 Почва + климат + рельеф решают, что может производить ферма.`,
en:`🚜 Farmers feed us – from the field to the supermarket

About half of Germany's land is used for farming. Farmers (Landwirte) produce our food: grain, vegetables, fruit, milk, meat and eggs.

1️⃣ Three branches
• ARABLE FARMING (Ackerbau): crops in the field – wheat, barley, maize, potatoes, sugar beet, rapeseed.
• LIVESTOCK (Viehhaltung): animals – dairy cows, cattle, pigs, chickens.
• SPECIAL CROPS (Sonderkulturen): plants that need a lot of care and handwork – grapes, fruit, vegetables, hops.

2️⃣ Why does what grow where? – LOCATION FACTORS (Standortfaktoren)
• SOIL: very fertile loess soil in the Börden (e.g. Soester Börde) → wheat and sugar beet.
• CLIMATE: lots of rain and hilly land (e.g. the Allgäu) → grass grows well → meadows, pastures and dairy cows. Lots of sun and warmth (e.g. along the Moselle) → grapes for wine.
• RELIEF: big machines can drive easily on flat land. Steep slopes become meadow or forest – or vineyards if they are sunny.
• WATER: plants need enough rain or irrigation.
One more example: in the Altes Land near Hamburg a great many apples grow.

3️⃣ From the field to the supermarket
BREAD: the farmer sows wheat → the wheat ripens → the combine harvester (Mähdrescher) harvests it (it cuts the crop and separates the grains from the straw) → the mill grinds flour → the bakery bakes bread → the shop sells it.
MILK: the cow is milked → the milk is cooled in a tank → a milk tanker collects it → the dairy (Molkerei) heats and bottles it and also makes yoghurt, butter and cheese → supermarket.

4️⃣ Farming is changing
There are fewer and fewer farms, but they are bigger. Many SPECIALISE: they keep only dairy cows, for example. Technology helps: tractors with GPS, milking robots (the cows walk in by themselves and are milked), computers share out the feed. So far fewer people work in farming today than in the past.

5️⃣ Conventional or organic?
• CONVENTIONAL: mineral fertiliser and chemical pesticides → high yields, low prices.
• ORGANIC (Bio): no synthetic chemical sprays, no artificial fertiliser, manure and crop rotation instead; more space and outdoor runs for the animals → lower yields, higher prices. Look for the Bio-Siegel label.
SHOPPING SUSTAINABLY: REGIONAL (from nearby) and SEASONAL (what is being harvested here right now) – this saves long transport routes.

⚠️ Typical mistake: thinking food "comes from the supermarket". Before that, the farm, the mill or dairy and transport all do their work.
💡 Soil + climate + relief decide what a farm can produce.`},
});

addLessons([
  ['teLandwirtschaft',5,'geo','Landwirtschaft: vom Feld in den Supermarkt','Сельское хозяйство: с поля в супермаркет','Farming: from the field to the supermarket'],
]);

addTests([
{ id:'te5-landwirtschaft', grade:5, subject:'geo', icon:'🚜',
  title:{de:'Landwirtschaft in Deutschland',ru:'Сельское хозяйство в Германии',en:'Farming in Germany'},
  desc:{de:'Standortfaktoren, Regionen und Wandel',ru:'Факторы места, регионы и перемены',en:'Location factors, regions and change'},
  qs:[
    {t:'mc', q:'Welcher Standortfaktor macht die Soester Börde so gut für Weizen und Zuckerrüben?', tr:{ru:'Какой фактор места делает Зостскую бёрде такой подходящей для пшеницы и сахарной свёклы?',en:'Which location factor makes the Soester Börde so good for wheat and sugar beet?'},
      opts:['sehr fruchtbarer Lössboden','hohe, steile Berge','viel Schnee im Sommer','salziges Meerwasser'], a:0, h:'teLandwirtschaft', pts:1},
    {t:'mc', q:'Im Allgäu regnet es viel und das Land ist hügelig. Was findet man dort vor allem?', tr:{ru:'В Альгое много дождей и холмистая местность. Что там встречается прежде всего?',en:'In the Allgäu it rains a lot and the land is hilly. What do you mainly find there?'},
      opts:['Wiesen und Weiden mit Milchkühen','riesige Weizenfelder','Zuckerrübenfelder','Reisfelder'], a:0, h:'teLandwirtschaft', pts:1},
    {t:'match', q:'Welches Gebiet ist wofür bekannt?', tr:{ru:'Чем известен каждый регион?',en:'What is each area known for?'},
      pairs:[['Soester Börde','Weizen und Zuckerrüben'],['Allgäu','Milch und Käse'],['Altes Land bei Hamburg','Äpfel'],['Mosel','Wein']], h:'teLandwirtschaft', pts:4},
    {t:'tf', q:'Richtig oder falsch?\n„Rund die Hälfte der Fläche Deutschlands wird landwirtschaftlich genutzt.“', tr:{ru:'Верно или неверно: «Около половины площади Германии используется в сельском хозяйстве».',en:'True or false: "About half of Germany\'s land is used for farming."'}, a:true, h:'teLandwirtschaft', pts:1},
    {t:'mc', q:'Was macht ein Mähdrescher?', tr:{ru:'Что делает комбайн (Mähdrescher)?',en:'What does a combine harvester do?'},
      opts:['Er schneidet das Getreide und trennt die Körner vom Stroh.','Er melkt die Kühe.','Er mahlt die Körner zu Mehl.','Er backt Brot.'], a:0, h:'teLandwirtschaft', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Heute gibt es in Deutschland mehr Bauernhöfe als vor 50 Jahren.“', tr:{ru:'Верно или неверно: «Сегодня в Германии больше ферм, чем 50 лет назад».',en:'True or false: "Today there are more farms in Germany than 50 years ago."'}, a:false, h:'teLandwirtschaft', pts:1},
    {t:'mc', q:'Früher hatte ein Hof Kühe, Schweine, Hühner und Felder. Heute hält er nur noch Milchkühe. Wie nennt man das?', tr:{ru:'Раньше на ферме были коровы, свиньи, куры и поля. Сегодня там держат только молочных коров. Как это называется?',en:'A farm used to have cows, pigs, chickens and fields. Today it only keeps dairy cows. What is this called?'},
      opts:['Spezialisierung','Fruchtfolge','Sonderkultur'], a:0, h:'teLandwirtschaft', pts:1},
    {t:'mc', q:'Welche Pflanze ist eine Sonderkultur?', tr:{ru:'Какое растение относится к особым культурам (Sonderkultur)?',en:'Which plant is a special crop (Sonderkultur)?'},
      opts:['Weinreben','Weizen','Gerste','Mais'], a:0, h:'teLandwirtschaft', pts:1},
  ]},
{ id:'te5-feld-supermarkt', grade:5, subject:'geo', icon:'🍞',
  title:{de:'Vom Feld in den Supermarkt',ru:'С поля в супермаркет',en:'From the field to the supermarket'},
  desc:{de:'Brot, Milch, Bio und regional einkaufen',ru:'Хлеб, молоко, био и региональные покупки',en:'Bread, milk, organic and buying local'},
  qs:[
    {t:'order', q:'Vom Korn zum Brot: Bringe die Schritte in die richtige Reihenfolge.', tr:{ru:'От зерна к хлебу: расставь шаги в правильном порядке.',en:'From grain to bread: put the steps in the right order.'},
      items:['Der Landwirt sät Weizen.','Der Weizen wächst und reift.','Der Mähdrescher erntet die Körner.','Die Mühle mahlt die Körner zu Mehl.','Die Bäckerei backt Brot.','Das Brot wird verkauft.'], h:'teLandwirtschaft', pts:2},
    {t:'mc', q:'Wo wird aus Milch Joghurt, Butter und Käse gemacht?', tr:{ru:'Где из молока делают йогурт, масло и сыр?',en:'Where are yoghurt, butter and cheese made from milk?'},
      opts:['in der Molkerei','in der Mühle','in der Bäckerei','im Gewächshaus'], a:0, h:'teLandwirtschaft', pts:1},
    {t:'mc', q:'Was ist ein Melkroboter?', tr:{ru:'Что такое доильный робот (Melkroboter)?',en:'What is a milking robot?'},
      opts:['eine Maschine, die die Kühe melkt, wenn sie von selbst hineingehen','ein Roboter, der Milch zu Käse macht','eine Maschine, die das Getreide erntet'], a:0, h:'teLandwirtschaft', pts:1},
    {t:'mc', q:'Woran erkennst du Bio-Lebensmittel im Supermarkt?', tr:{ru:'Как узнать в супермаркете био-продукты?',en:'How can you recognise organic food in the supermarket?'},
      opts:['am Bio-Siegel auf der Packung','an der grünen Farbe der Packung','am höheren Gewicht'], a:0, h:'teLandwirtschaft', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Bio-Landwirte verwenden keine chemisch-synthetischen Spritzmittel.“', tr:{ru:'Верно или неверно: «Био-фермеры не используют химико-синтетические ядохимикаты».',en:'True or false: "Organic farmers do not use synthetic chemical sprays."'}, a:true, h:'teLandwirtschaft', pts:1},
    {t:'mc', q:'Warum ist Bio-Fleisch meist teurer?', tr:{ru:'Почему био-мясо обычно дороже?',en:'Why is organic meat usually more expensive?'},
      opts:['Die Tiere haben mehr Platz und Auslauf, das kostet mehr Geld.','Bio-Tiere sind immer größer.','Bio-Fleisch kommt immer mit dem Flugzeug.'], a:0, h:'teLandwirtschaft', pts:1},
    {t:'mc', q:'Was bedeutet „regional einkaufen“?', tr:{ru:'Что значит «покупать региональное» (regional einkaufen)?',en:'What does "buying regionally" mean?'},
      opts:['Lebensmittel kaufen, die in deiner Nähe erzeugt wurden','nur im größten Supermarkt einkaufen','nur Lebensmittel aus fernen Ländern kaufen'], a:0, h:'teLandwirtschaft', pts:1},
    {t:'mc', q:'Du kaufst im Dezember frische Erdbeeren. Woher kommen sie meist?', tr:{ru:'Ты покупаешь в декабре свежую клубнику. Откуда она обычно?',en:'You buy fresh strawberries in December. Where do they usually come from?'},
      opts:['aus wärmeren Ländern, weit weg','frisch von einem Feld bei Paderborn','von einer Alm in den Alpen'], a:0, h:'teLandwirtschaft', pts:1},
  ]},
]);

Object.assign(COACH, {
  teLandwirtschaft: [
    {t:'say', ico:'🚜', de:`Brot, Milch, Äpfel – fast alles, was du isst, kommt von einem Bauernhof. Gleich weißt du, warum wo was wächst und welchen Weg dein Essen vom Hof bis in den Supermarkt nimmt.`,
      ru:`Хлеб, молоко, яблоки – почти всё, что ты ешь, приходит с фермы. Сейчас ты узнаешь, почему что где растёт и какой путь проходит еда от фермы до супермаркета.`},
    {t:'flash', q:'Wörter vom Bauernhof. Dreh jede Karte um.', tr:{ru:'Слова с фермы. Переверни каждую карточку.'}, cards:[
      ['Standortfaktoren','Boden, Klima, Relief – sie bestimmen, was wächst. Wein z. B. nur, wo es warm und sonnig ist · факторы места'],
      ['Börde','flaches Land mit sehr fruchtbarem Lössboden → Ackerbau · бёрде: равнина с очень плодородной почвой'],
      ['Grünland','Wiesen und Weiden, wo es nass oder hügelig ist → Kühe · луга и пастбища'],
      ['Mähdrescher','erntet Getreide, trennt Körner vom Stroh · комбайн'],
      ['Molkerei','macht aus Milch Joghurt, Butter, Käse · молочный завод'],
      ['Melkroboter','melkt die Kühe automatisch · доильный робот'],
      ['regional','aus der Nähe · из своего региона'],
      ['saisonal','wird bei uns gerade geerntet · по сезону']]},
    {t:'sort', q:'Was passt am besten zu diesem Standort?', tr:{ru:'Что лучше всего подходит к этому месту?'}, cats:['Ackerbau','Wiesen mit Kühen','Wein'],
      items:[['flaches Land mit sehr fruchtbarem Boden',0],['viel Regen und hügeliges Land',1],['sonniger, warmer Südhang',2],['Börde mit Lössboden',0],['nasse Wiesen am Fluss',1],['warmes Flusstal mit steilen Sonnenhängen',2]]},
    {t:'mc', q:'Familie Becker hat einen Hof im Sauerland: Hügel, viel Regen, eher magerer Boden. Was lohnt sich dort am meisten?', tr:{ru:'У семьи Беккер ферма в Зауэрланде: холмы, много дождей, довольно бедная почва. Что там выгоднее всего?'},
      opts:['Rinder auf Wiesen und Weiden halten','Zuckerrüben anbauen','Wein anbauen'], a:0,
      hint:{de:'Was wächst gut, wenn es viel regnet und der Boden für Ackerbau nicht reicht?', ru:'Что хорошо растёт, когда много дождей, а почвы для пашни не хватает?'},
      why:{de:'Gras wächst bei viel Regen gut, auch auf Hügeln. Darum hält man im Sauerland vor allem Rinder. Zuckerrüben brauchen beste Böden, Wein viel Wärme.', ru:'Трава хорошо растёт при обилии дождей, даже на холмах. Поэтому в Зауэрланде держат в основном скот. Сахарной свёкле нужна лучшая почва, винограду – много тепла.'}},
    {t:'reveal', title:{de:'Vom Korn zum Brot', ru:'От зерна к хлебу'}, lines:[
      {de:'Herbst: Der Landwirt sät Winterweizen. Die Körner keimen noch vor dem Winter.', ru:'Осень: фермер сеет озимую пшеницу. Зёрна прорастают ещё до зимы.'},
      {de:'Sommer (Juli, August): Der Mähdrescher schneidet das Getreide und trennt die Körner vom Stroh.', ru:'Лето (июль, август): комбайн срезает колосья и отделяет зёрна от соломы.'},
      {de:'Mühle: Die Körner werden zu Mehl gemahlen.', ru:'Мельница: зёрна мелют в муку.'},
      {de:'Bäckerei: Aus Mehl, Wasser, Salz und Hefe oder Sauerteig wird Brot.', ru:'Пекарня: из муки, воды, соли и дрожжей или закваски получается хлеб.'},
      {de:'Laden: Du kaufst das Brot.', ru:'Магазин: ты покупаешь хлеб.'}]},
    {t:'order', q:'Und der Weg der Milch? Ordne die Schritte.', tr:{ru:'А путь молока? Расставь шаги по порядку.'},
      items:['Die Kuh wird gemolken.','Die Milch wird auf dem Hof im Tank gekühlt.','Ein Milchsammelwagen holt die Milch ab.','In der Molkerei wird sie erhitzt und abgefüllt.','Die Milch steht im Kühlregal im Supermarkt.']},
    {t:'say', ico:'🤖', de:`Die Landwirtschaft verändert sich: Es gibt weniger, aber größere Höfe. Viele spezialisieren sich auf eine Sache, z. B. nur Milchkühe. Maschinen mit GPS, Melkroboter und Computer erledigen viel Arbeit.`,
      ru:`Сельское хозяйство меняется: ферм становится меньше, но они крупнее. Многие специализируются на одном, например только на молочных коровах. Машины с GPS, доильные роботы и компьютеры делают много работы.`},
    {t:'tf', q:'Weil Maschinen viel Arbeit übernehmen, arbeiten heute weniger Menschen in der Landwirtschaft als früher.', tr:{ru:'Так как машины берут на себя много работы, сегодня в сельском хозяйстве работает меньше людей, чем раньше.'}, a:true,
      why:{de:'Ein Mähdrescher oder ein Melkroboter ersetzt viele Helfer. Darum schaffen heute wenige Menschen die Arbeit auf großen Höfen.', ru:'Комбайн или доильный робот заменяют многих помощников. Поэтому сегодня немногие люди справляются с работой на больших фермах.'}},
    {t:'match', q:'Was bedeutet das Wort?', tr:{ru:'Что значит это слово?'},
      pairs:[['Bio-Siegel','ökologisch erzeugt'],['regional','aus der Nähe'],['saisonal','passt zur Erntezeit bei uns'],['Melkroboter','melkt die Kühe automatisch']]},
    {t:'mc', q:'Es ist Juni. Du möchtest Erdbeeren kaufen und dabei die Umwelt schonen. Was ist die beste Wahl?', tr:{ru:'Сейчас июнь. Ты хочешь купить клубнику и при этом беречь природу. Какой выбор лучший?'},
      opts:['Erdbeeren von einem Hof aus der Nähe','Erdbeeren, die mit dem Flugzeug aus Übersee kamen','Erdbeeren aus einem fernen Land, gekühlt im Lkw gebracht'], a:0,
      hint:{de:'Im Juni werden bei uns Erdbeeren geerntet. Was ist dann regional UND saisonal?', ru:'В июне у нас собирают клубнику. Что тогда и региональное, И сезонное?'},
      why:{de:'Im Juni wachsen Erdbeeren bei uns. Vom Hof in der Nähe sind sie regional und saisonal – kurze Wege sparen Energie.', ru:'В июне клубника растёт у нас. С фермы рядом она и региональная, и сезонная – короткий путь экономит энергию.'}},
  ],
});

Object.assign(VIDEOS, {
  teLandwirtschaft:{ de:[['Was ist Landwirtschaft? (Woozle Goozle)','https://www.youtube.com/watch?v=WQyZgsDW1I0'],
                         ['Wie entsteht Mehl? Vom Weizenkorn bis zur Mühle (Der Elefant, WDR)','https://www.youtube.com/watch?v=PN660RnAElE']]},
});

/* =====================================================================================================
   NEUE LEKTION – Kapitel 8: Industrie und Dienstleistungen  (teWirtschaft)
   ===================================================================================================== */
Object.assign(HELP, {
teWirtschaft:{
de:`🏭 Industrie und Dienstleistungen – die drei Wirtschaftssektoren

Alle Arbeitsplätze kann man in drei große Bereiche einteilen. Man nennt sie WIRTSCHAFTSSEKTOREN.

1️⃣ PRIMÄRER SEKTOR (1. Sektor) – etwas aus der Natur gewinnen
Landwirtschaft, Forstwirtschaft (Wald) und Fischerei. Beispiele: Landwirtin, Förster, Fischer.

2️⃣ SEKUNDÄRER SEKTOR (2. Sektor) – etwas herstellen
Industrie, Handwerk und Bau: Aus Rohstoffen werden Waren. Beispiele: Autowerk, Chemiewerk, Stahlwerk, Schreinerei, Baufirma.

3️⃣ TERTIÄRER SEKTOR (3. Sektor) – DIENSTLEISTUNGEN
Man stellt nichts her, sondern arbeitet für andere: Handel (Supermarkt), Verkehr und Logistik (Bus, Paketdienst), Schule, Krankenhaus, Bank, Friseur, Hotel.

Beispiel Holztisch: Der Förster fällt den Baum (1) → die Schreinerei baut den Tisch (2) → das Möbelhaus verkauft ihn (3).
In Deutschland arbeiten heute etwa 3 von 4 Erwerbstätigen im tertiären Sektor, aber nur etwa 1 von 100 im primären Sektor.

4️⃣ STANDORTFAKTOREN – warum baut eine Firma genau hier?
• Rohstoffe in der Nähe • genug Arbeitskräfte • gute Verkehrswege (Autobahn, Bahn, Fluss mit Hafen, Flughafen) • genug Fläche • Kunden in der Nähe
Ein Stahlwerk braucht sehr viel Erz und Kohle → am besten an einem Fluss mit Hafen, denn Schiffe transportieren schwere Güter günstig. Ein Paketlager braucht vor allem eine Autobahn in der Nähe.

5️⃣ STRUKTURWANDEL im Ruhrgebiet
• Früher: Kohle aus den Zechen und Stahl aus den Stahlwerken. Hunderttausende Menschen arbeiteten dort.
• Ab etwa 1960 waren Kohle aus dem Ausland und Erdöl billiger. Zechen und viele Stahlwerke schlossen, viele Menschen wurden arbeitslos. 2018 schloss die letzte Steinkohlenzeche (in Bottrop).
• Heute: Hochschulen, Krankenhäuser, Handel, Logistik und Kultur – der tertiäre Sektor ist am wichtigsten. Aus alten Zechen wurden Museen, z. B. die Zeche Zollverein in Essen (UNESCO-Welterbe).
Auch die DIGITALISIERUNG verändert die Arbeit: Online-Handel, Computer und Roboter.

⚠️ Typischer Fehler: Denken, der Supermarkt stellt Waren her. Er verkauft sie nur – das ist eine Dienstleistung.
💡 1 = aus der Natur holen · 2 = herstellen · 3 = für andere arbeiten.`,
ru:`🏭 Промышленность и сфера услуг – три сектора экономики (Wirtschaftssektoren)

Все рабочие места можно разделить на три большие области. Их называют СЕКТОРАМИ ЭКОНОМИКИ.

1️⃣ ПЕРВИЧНЫЙ СЕКТОР (primärer Sektor) – получать что-то из природы
Сельское хозяйство, лесное хозяйство (Forstwirtschaft) и рыболовство. Примеры: фермер, лесник (Förster), рыбак.

2️⃣ ВТОРИЧНЫЙ СЕКТОР (sekundärer Sektor) – что-то производить
Промышленность (Industrie), ремесло (Handwerk) и строительство: из сырья делают товары. Примеры: автозавод, химический завод, сталелитейный завод, столярная мастерская (Schreinerei), строительная фирма.

3️⃣ ТРЕТИЧНЫЙ СЕКТОР (tertiärer Sektor) – УСЛУГИ (Dienstleistungen)
Здесь ничего не производят, а работают для других: торговля (супермаркет), транспорт и логистика (автобус, служба доставки посылок), школа, больница, банк, парикмахер, гостиница.

Пример – деревянный стол: лесник валит дерево (1) → столярная мастерская делает стол (2) → мебельный магазин его продаёт (3).
В Германии сегодня примерно 3 из 4 работающих заняты в третичном секторе и только примерно 1 из 100 – в первичном.

4️⃣ ФАКТОРЫ РАЗМЕЩЕНИЯ (Standortfaktoren) – почему фирма строится именно здесь?
• сырьё рядом • достаточно рабочей силы (Arbeitskräfte) • хорошие пути сообщения (автобан, железная дорога, река с портом, аэропорт) • достаточно места (Fläche) • покупатели рядом
Сталелитейному заводу нужно очень много руды и угля → лучше всего на реке с портом: корабли дёшево перевозят тяжёлые грузы. Складу посылок прежде всего нужен автобан поблизости.

5️⃣ СТРУКТУРНЫЕ ИЗМЕНЕНИЯ (Strukturwandel) в Рурской области
• Раньше: уголь из шахт (Zechen) и сталь с заводов. Там работали сотни тысяч людей.
• Примерно с 1960 года уголь из других стран и нефть стали дешевле. Шахты и многие сталелитейные заводы закрылись, многие люди потеряли работу. В 2018 году закрылась последняя шахта каменного угля (в Ботропе).
• Сегодня: вузы, больницы, торговля, логистика и культура – главный теперь третичный сектор. Старые шахты стали музеями, например шахта Цольферайн (Zeche Zollverein) в Эссене – объект Всемирного наследия ЮНЕСКО.
Работу меняет и ЦИФРОВИЗАЦИЯ (Digitalisierung): интернет-торговля, компьютеры и роботы.

⚠️ Частая ошибка: думать, что супермаркет производит товары. Он их только продаёт – это услуга.
💡 1 = взять у природы · 2 = произвести · 3 = работать для других.`,
en:`🏭 Industry and services – the three economic sectors

All jobs can be divided into three big groups. They are called ECONOMIC SECTORS (Wirtschaftssektoren).

1️⃣ PRIMARY SECTOR (1st sector) – getting something from nature
Farming, forestry and fishing. Examples: farmer, forester, fisherman.

2️⃣ SECONDARY SECTOR (2nd sector) – making something
Industry, crafts and construction: raw materials are turned into goods. Examples: car factory, chemical plant, steelworks, joinery (Schreinerei), building firm.

3️⃣ TERTIARY SECTOR (3rd sector) – SERVICES (Dienstleistungen)
Nothing is made; people work for others: trade (supermarket), transport and logistics (bus, parcel service), school, hospital, bank, hairdresser, hotel.

Example – a wooden table: the forester fells the tree (1) → the joinery makes the table (2) → the furniture store sells it (3).
In Germany today about 3 in 4 working people work in the tertiary sector, but only about 1 in 100 in the primary sector.

4️⃣ LOCATION FACTORS (Standortfaktoren) – why does a company build exactly here?
• raw materials nearby • enough workers • good transport links (motorway, railway, river with a port, airport) • enough space • customers nearby
A steelworks needs huge amounts of ore and coal → ideally on a river with a port, because ships carry heavy goods cheaply. A parcel warehouse mainly needs a motorway nearby.

5️⃣ STRUCTURAL CHANGE (Strukturwandel) in the Ruhr area
• In the past: coal from the mines (Zechen) and steel from the steelworks. Hundreds of thousands of people worked there.
• From about 1960, coal from abroad and oil were cheaper. Mines and many steelworks closed, and many people lost their jobs. The last hard-coal mine (in Bottrop) closed in 2018.
• Today: universities, hospitals, trade, logistics and culture – the tertiary sector is the most important. Old mines became museums, e.g. the Zollverein mine in Essen (UNESCO World Heritage).
DIGITALISATION is changing work too: online shopping, computers and robots.

⚠️ Typical mistake: thinking the supermarket makes goods. It only sells them – that is a service.
💡 1 = take from nature · 2 = make · 3 = work for others.`},
});

addLessons([
  ['teWirtschaft',5,'geo','Industrie & Dienstleistungen: die drei Sektoren','Промышленность и услуги: три сектора экономики','Industry & services: the three sectors'],
]);

addTests([
{ id:'te5-sektoren', grade:5, subject:'geo', icon:'🏭',
  title:{de:'Die drei Wirtschaftssektoren',ru:'Три сектора экономики',en:'The three economic sectors'},
  desc:{de:'Natur – Herstellung – Dienstleistung',ru:'Природа – производство – услуги',en:'Nature – production – services'},
  qs:[
    {t:'mc', q:'Zu welchem Sektor gehört eine Försterin, die Bäume pflanzt und fällt?', tr:{ru:'К какому сектору относится женщина-лесник, которая сажает и валит деревья?',en:'Which sector does a forester who plants and fells trees belong to?'},
      opts:['primärer Sektor','sekundärer Sektor','tertiärer Sektor'], a:0, h:'teWirtschaft', pts:1},
    {t:'mc', q:'Zu welchem Sektor gehört ein Autowerk?', tr:{ru:'К какому сектору относится автозавод?',en:'Which sector does a car factory belong to?'},
      opts:['sekundärer Sektor','primärer Sektor','tertiärer Sektor'], a:0, h:'teWirtschaft', pts:1},
    {t:'mc', q:'Eine Busfahrerin bringt jeden Morgen Kinder zur Schule. In welchem Sektor arbeitet sie?', tr:{ru:'Водитель автобуса каждое утро везёт детей в школу. В каком секторе она работает?',en:'A bus driver takes children to school every morning. Which sector does she work in?'},
      opts:['tertiärer Sektor','primärer Sektor','sekundärer Sektor'], a:0, h:'teWirtschaft', pts:1},
    {t:'match', q:'Verbinde den Arbeitsplatz mit seinem Sektor:', tr:{ru:'Соедини рабочее место с его сектором:',en:'Match the workplace with its sector:'},
      pairs:[['Fischkutter auf der Nordsee','primärer Sektor'],['Schreinerei','sekundärer Sektor'],['Krankenhaus','tertiärer Sektor']], h:'teWirtschaft', pts:3},
    {t:'tf', q:'Richtig oder falsch?\n„Ein Supermarkt stellt die Waren, die er verkauft, selbst her.“', tr:{ru:'Верно или неверно: «Супермаркет сам производит товары, которые продаёт».',en:'True or false: "A supermarket makes the goods it sells itself."'}, a:false, h:'teWirtschaft', pts:1},
    {t:'mc', q:'In welchem Sektor arbeiten in Deutschland heute die meisten Menschen?', tr:{ru:'В каком секторе сегодня работает больше всего людей в Германии?',en:'In which sector do most people in Germany work today?'},
      opts:['im tertiären Sektor (Dienstleistungen)','im primären Sektor (Landwirtschaft)','im sekundären Sektor (Industrie)'], a:0, h:'teWirtschaft', pts:1},
    {t:'order', q:'Vom Baum zum Tisch in deinem Zimmer. Bringe die Schritte in die richtige Reihenfolge.', tr:{ru:'От дерева до стола в твоей комнате. Расставь шаги в правильном порядке.',en:'From the tree to the table in your room. Put the steps in the right order.'},
      items:['Der Förster fällt einen Baum.','Ein Sägewerk schneidet Bretter.','Die Schreinerei baut daraus einen Tisch.','Das Möbelhaus verkauft den Tisch.'], h:'teWirtschaft', pts:2},
    {t:'tf', q:'Richtig oder falsch?\n„Nur etwa 1 von 100 Erwerbstätigen in Deutschland arbeitet im primären Sektor.“', tr:{ru:'Верно или неверно: «Только примерно 1 из 100 работающих в Германии занят в первичном секторе».',en:'True or false: "Only about 1 in 100 working people in Germany works in the primary sector."'}, a:true, h:'teWirtschaft', pts:1},
  ]},
{ id:'te5-strukturwandel', grade:5, subject:'geo', icon:'🏗️',
  title:{de:'Standorte und Strukturwandel',ru:'Факторы размещения и структурные изменения',en:'Locations and structural change'},
  desc:{de:'Warum Firmen wo bauen – und wie sich das Ruhrgebiet verändert hat',ru:'Почему фирмы строятся там, где строятся, – и как изменился Рур',en:'Why firms build where they do – and how the Ruhr area changed'},
  qs:[
    {t:'mc', q:'Ein Stahlwerk braucht jeden Tag viele Tonnen Erz und Kohle. Wo baut man es am besten?', tr:{ru:'Сталелитейному заводу каждый день нужны тонны руды и угля. Где его лучше всего строить?',en:'A steelworks needs many tonnes of ore and coal every day. Where is the best place to build it?'},
      opts:['an einem großen Fluss mit Hafen','mitten in einem Naturschutzgebiet','auf einem Berg ohne Straße'], a:0, h:'teWirtschaft', pts:1},
    {t:'mc', q:'Ein Paketdienst sucht einen Platz für ein großes Lager. Was ist für ihn am wichtigsten?', tr:{ru:'Служба доставки посылок ищет место для большого склада. Что для неё важнее всего?',en:'A parcel service is looking for a site for a big warehouse. What matters most to it?'},
      opts:['eine Autobahn in der Nähe','ein schöner Badesee','fruchtbarer Boden'], a:0, h:'teWirtschaft', pts:1},
    {t:'match', q:'Verbinde den Standortfaktor mit dem Beispiel:', tr:{ru:'Соедини фактор размещения с примером:',en:'Match the location factor with the example:'},
      pairs:[['Rohstoffe','Kohle liegt in der Nähe im Boden'],['Arbeitskräfte','viele Menschen in der Stadt suchen Arbeit'],['Verkehr','Autobahn, Bahn und Hafen sind nah'],['Fläche','genug Platz für eine große Halle']], h:'teWirtschaft', pts:4},
    {t:'mc', q:'Womit wurde das Ruhrgebiet früher bekannt?', tr:{ru:'Чем раньше была известна Рурская область?',en:'What was the Ruhr area known for in the past?'},
      opts:['mit Kohle und Stahl','mit Wein und Obst','mit Badeurlaub am Meer','mit Reisanbau'], a:0, h:'teWirtschaft', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Im Ruhrgebiet wird heute noch in vielen Zechen Steinkohle abgebaut.“', tr:{ru:'Верно или неверно: «В Рурской области до сих пор во многих шахтах добывают каменный уголь».',en:'True or false: "Hard coal is still mined in many pits in the Ruhr area today."'}, a:false, h:'teWirtschaft', pts:1},
    {t:'mc', q:'Was bedeutet Strukturwandel?', tr:{ru:'Что означает Strukturwandel (структурные изменения)?',en:'What does structural change (Strukturwandel) mean?'},
      opts:['Die Wirtschaft einer Region verändert sich, z. B. von Kohle und Stahl zu Dienstleistungen.','Eine Stadt baut neue Straßen.','Viele Menschen ziehen ans Meer.'], a:0, h:'teWirtschaft', pts:1},
    {t:'mc', q:'Warum schlossen ab etwa 1960 viele Zechen im Ruhrgebiet?', tr:{ru:'Почему примерно с 1960 года в Рурской области закрывались многие шахты?',en:'Why did many mines in the Ruhr area close from about 1960?'},
      opts:['Kohle aus dem Ausland und Erdöl waren billiger.','Es gab plötzlich keine Arbeiter mehr.','Die Kohle war schon nach wenigen Jahren verbraucht.'], a:0, h:'teWirtschaft', pts:1},
    {t:'mc', q:'Was wurde aus der Zeche Zollverein in Essen?', tr:{ru:'Чем стала шахта Цольферайн в Эссене?',en:'What did the Zollverein mine in Essen become?'},
      opts:['ein Museum und UNESCO-Welterbe','ein neues Kohlebergwerk','ein Flughafen'], a:0, h:'teWirtschaft', pts:1},
  ]},
]);

Object.assign(COACH, {
  teWirtschaft: [
    {t:'say', ico:'🏭', de:`Alle Berufe kann man in drei Gruppen ordnen: etwas aus der Natur holen, etwas herstellen oder für andere arbeiten. Gleich kannst du jeden Arbeitsplatz einordnen und erklären, warum sich das Ruhrgebiet so verändert hat.`,
      ru:`Все профессии можно разделить на три группы: брать что-то у природы, что-то производить или работать для других. Сейчас ты научишься относить любое рабочее место к своей группе и объяснишь, почему так изменилась Рурская область.`},
    {t:'flash', q:'Die wichtigsten Begriffe. Dreh jede Karte um.', tr:{ru:'Самые важные понятия. Переверни каждую карточку.'}, cards:[
      ['primärer Sektor','aus der Natur gewinnen: Landwirtschaft, Wald, Fischerei · первичный сектор'],
      ['sekundärer Sektor','herstellen: Industrie, Handwerk, Bau · вторичный сектор'],
      ['tertiärer Sektor','Dienstleistungen: Handel, Verkehr, Schule, Arzt · третичный сектор (услуги)'],
      ['Standortfaktor','Grund, warum eine Firma an einem Ort baut: Verkehr, Arbeitskräfte, Rohstoffe, Platz · фактор размещения'],
      ['Strukturwandel','die Wirtschaft einer Region verändert sich · структурные изменения'],
      ['Zeche','Bergwerk, in dem Kohle abgebaut wird · угольная шахта']]},
    {t:'gap', q:'Setze die Sektoren ein.', tr:{ru:'Вставь названия секторов.'}, s:'Der {primäre} Sektor holt Rohstoffe aus der Natur. Der {sekundäre} Sektor stellt Waren her. Der {tertiäre} Sektor bietet Dienstleistungen an.', extra:['digitale'],
      why:{de:'Primär = der erste, sekundär = der zweite, tertiär = der dritte Schritt: erst gewinnen, dann herstellen, dann verkaufen und dienen.', ru:'Первичный – первый шаг, вторичный – второй, третичный – третий: сначала добыть, потом произвести, потом продать и обслужить.'}},
    {t:'sort', q:'In welchem Sektor arbeitet diese Person oder Firma?', tr:{ru:'В каком секторе работает этот человек или эта фирма?'}, cats:['primär','sekundär','tertiär'],
      items:[['Landwirtin',0],['Fischer',0],['Autowerk',1],['Chemiewerk',1],['Möbelfabrik',1],['Friseurin',2],['Lehrerin',2],['Paketbote',2]]},
    {t:'mc', q:'Eine Firma will eine große Schokoladenfabrik bauen. Sie braucht viele Arbeitskräfte, und Lkw sollen schnell an- und abfahren. Welcher Ort passt am besten?', tr:{ru:'Фирма хочет построить большую шоколадную фабрику. Ей нужно много работников, а грузовики должны быстро приезжать и уезжать. Какое место подходит лучше всего?'},
      opts:['am Rand einer Großstadt direkt an der Autobahn','auf einer kleinen Insel ohne Brücke','mitten im Wald ohne Straße'], a:0,
      hint:{de:'Wo wohnen viele Menschen, und wo kommen Lkw am schnellsten hin?', ru:'Где живёт много людей и куда грузовики доедут быстрее всего?'},
      why:{de:'In der Großstadt gibt es viele Arbeitskräfte, die Autobahn bringt die Lkw schnell zur Fabrik. Zwei Standortfaktoren passen.', ru:'В большом городе много рабочей силы, а автобан быстро доставит грузовики к фабрике. Подходят два фактора размещения.'}},
    {t:'say', ico:'⛏️', de:`Früher arbeiteten im Ruhrgebiet Hunderttausende in Zechen und Stahlwerken. Ab etwa 1960 war Kohle aus dem Ausland billiger, die Zechen schlossen nach und nach – die letzte 2018. Heute sind Hochschulen, Handel und Logistik wichtig. In ganz Deutschland arbeiten etwa 75 von 100 Menschen in Dienstleistungen.`,
      ru:`Раньше в Рурской области сотни тысяч людей работали на шахтах и сталелитейных заводах. Примерно с 1960 года уголь из-за границы стал дешевле, шахты постепенно закрывались – последняя в 2018 году. Сегодня важны вузы, торговля и логистика. Во всей Германии примерно 75 из 100 человек работают в сфере услуг.`},
    {t:'order', q:'Die Geschichte des Ruhrgebiets. Ordne von früher nach heute.', tr:{ru:'История Рурской области. Расставь от прошлого к настоящему.'},
      items:['Im 19. Jahrhundert entstehen viele Zechen und Stahlwerke.','Ab etwa 1960 ist Kohle aus dem Ausland billiger: Viele Zechen schließen.','2018 schließt die letzte Steinkohlenzeche.','Heute arbeiten die meisten Menschen in Dienstleistungen.']},
    {t:'line', q:'Wie viele von 100 Erwerbstätigen arbeiten in Deutschland im tertiären Sektor? Tippe auf die Zahl.', tr:{ru:'Сколько из 100 работающих в Германии заняты в третичном секторе? Нажми на число.'}, min:0, max:100, tick:10, a:75, tol:5,
      why:{de:'Etwa 75 von 100 – also drei von vier Menschen arbeiten in Dienstleistungen.', ru:'Примерно 75 из 100 – то есть трое из четырёх работают в сфере услуг.'}},
    {t:'tf', q:'In einer alten Zeche sind heute ein Museum und ein Café. Die Menschen, die dort arbeiten, gehören zum tertiären Sektor.', tr:{ru:'В старой шахте сегодня музей и кафе. Люди, которые там работают, относятся к третичному сектору.'}, a:true,
      why:{de:'Im Museum und im Café wird nichts abgebaut und nichts hergestellt. Die Menschen dort arbeiten für Gäste: Dienstleistung.', ru:'В музее и кафе ничего не добывают и не производят. Люди там работают для посетителей: это услуга.'}},
    {t:'mc', q:'In einer Stadt im Ruhrgebiet schließt ein Stahlwerk. Auf der Fläche entstehen ein Logistikzentrum und eine Hochschule. Was passiert hier?', tr:{ru:'В одном городе Рура закрывается сталелитейный завод. На его месте появляются логистический центр и вуз. Что здесь происходит?'},
      opts:['Strukturwandel: weg vom sekundären, hin zum tertiären Sektor','Der primäre Sektor wächst.','Es entstehen neue Zechen.'], a:0,
      hint:{de:'Zu welchem Sektor gehört das Stahlwerk, zu welchem Logistik und Hochschule?', ru:'К какому сектору относится сталелитейный завод, а к какому – логистика и вуз?'},
      why:{de:'Das Stahlwerk stellte etwas her (sekundär). Logistik und Hochschule sind Dienstleistungen (tertiär). Genau das ist Strukturwandel.', ru:'Сталелитейный завод производил (вторичный сектор). Логистика и вуз – это услуги (третичный). Это и есть структурные изменения.'}},
  ],
});

Object.assign(VIDEOS, {
  teWirtschaft:{ de:[['Primärer, Sekundärer und Tertiärer Sektor – Wirtschaftssektoren 2 (simpleclub)','https://www.youtube.com/watch?v=VRh9HlmnnM4'],
                     ['Strukturwandel im Ruhrgebiet (Landeszentrale für politische Bildung NRW)','https://www.youtube.com/watch?v=15RA7EBN0RM']]},
});
