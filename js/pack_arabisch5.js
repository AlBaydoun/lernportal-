/* pack: Arabisch Klasse 5 – von null an: Schrift, alle 28 Buchstaben, Vokalzeichen, erste Wörter,
   Begrüßungen, Zahlen, Familie, erster Wortschatz. Hocharabisch mit Vokalzeichen, libanesische Formen markiert.
   Umschrift: ā ī ū · ʿ = ع · ʾ = ء · th dh kh gh sh · ḥ ṣ ḍ ṭ ẓ · q · j
   Lesson keys: ar…   Test ids: ar5-…                                                              */
Object.assign(HELP, {

/* ================= 1 · SO FUNKTIONIERT DIE SCHRIFT ================= */
arIntro:{
de:`🇱🇧 So funktioniert die arabische Schrift

Du verstehst schon vieles, was Papa sagt – jetzt lernst du Arabisch LESEN und SCHREIBEN.

Die 5 Grundregeln:
1. Man schreibt und liest von RECHTS nach LINKS ←.
2. Es gibt 28 Buchstaben und KEINE Großbuchstaben.
3. Die Buchstaben eines Wortes hängen zusammen wie in Schreibschrift.
4. Die kurzen Vokale a, i, u sind keine Buchstaben, sondern kleine Zeichen über oder unter dem Buchstaben: بَ (ba), بِ (bi), بُ (bu).
5. Nur Zahlen schreibt man von links nach rechts.

Zwei Arten Arabisch:
• Hocharabisch (Standard) steht in Büchern, Schule und Nachrichten. Das lernst du hier.
• Libanesisch spricht Papa zu Hause. Wo es anders klingt, steht „Libanesisch:“ dabei.

Unsere Umschrift (lateinische Buchstaben in Klammern):
• ā ī ū = lange Vokale
• th = englisches th in „think“ · dh = th in „this“
• kh = ch in „Bach“ · gh = Zäpfchen-r · sh = sch · j = dsch
• ḥ ṣ ḍ ṭ ẓ (mit Punkt) = kräftige, dunkle Laute
• q = k tief im Hals · ʿ = Kehllaut ʿayn · ʾ = kurzer Stimmabsatz

Beispiel: بَاب (bāb) = Tür.

❗ Typischer Fehler: links anfangen. Starte immer rechts!
💡 Merke: rechts beginnen, Punkte zählen, kleine Zeichen beachten.`,
ru:`🇱🇧 Как устроено арабское письмо

Ты уже многое понимаешь, когда говорит папа. Теперь ты научишься ЧИТАТЬ и ПИСАТЬ по-арабски.

5 главных правил:
1. Пишут и читают СПРАВА НАЛЕВО ←.
2. В алфавите 28 букв, заглавных букв НЕТ.
3. Буквы в слове соединяются, как в прописях.
4. Краткие гласные a, i, u – это не буквы, а маленькие значки над или под буквой: بَ (ba), بِ (bi), بُ (bu).
5. Только числа пишут слева направо.

Два вида арабского:
• Литературный арабский (Hocharabisch) – язык книг, школы и новостей. Его мы учим здесь.
• Ливанский – так папа говорит дома. Где он звучит иначе, стоит пометка «по-ливански».

Наша транскрипция (латинские буквы в скобках):
• ā ī ū – долгие гласные
• th – английское th в «think» · dh – th в «this»
• kh – русское х · gh – картавое р, как французское r · sh – ш · j – дж
• ḥ ṣ ḍ ṭ ẓ (с точкой) – сильные, «тёмные» звуки
• q – к глубоко в горле · ʿ – гортанный звук ʿayn · ʾ – короткая остановка голоса

Пример: بَاب (bāb) = дверь.

❗ Частая ошибка: начинать слева. Всегда начинай справа!
💡 Запомни: начинай справа, считай точки, смотри на значки.`,
en:`🇱🇧 How Arabic writing works

You already understand a lot of what Dad says – now you will learn to READ and WRITE Arabic.

The 5 basic rules:
1. You write and read from RIGHT to LEFT ←.
2. There are 28 letters and NO capital letters.
3. The letters of a word are joined, like handwriting.
4. The short vowels a, i, u are not letters. They are small marks above or below a letter: بَ (ba), بِ (bi), بُ (bu).
5. Only numbers are written from left to right.

Two kinds of Arabic:
• Standard Arabic is used in books, school and the news. That is what you learn here.
• Lebanese is what Dad speaks at home. Where it sounds different, you will see “Lebanese:”.

Our transliteration (Latin letters in brackets):
• ā ī ū = long vowels
• th = th in “think” · dh = th in “this”
• kh = ch in German “Bach” · gh = a gargled r · sh = sh in “ship” · j = j in “jungle”
• ḥ ṣ ḍ ṭ ẓ (with a dot) = strong, dark sounds
• q = a k deep in the throat · ʿ = the throat sound ʿayn · ʾ = a tiny stop of the voice

Example: بَاب (bāb) = door.

❗ Typical mistake: starting on the left. Always start on the right!
💡 Remember: start right, count the dots, watch the small marks.`},

/* ================= 2 · ا ب ت ث ================= */
arLetters1:{
de:`🔤 Die ersten vier Buchstaben: ا ب ت ث
(Arabische Reihen liest du von rechts – ganz rechts steht alif.)

ا (alif) – ein senkrechter Strich. Er steht für ein langes ā oder trägt am Wortanfang einen kurzen Vokal. Alif verbindet sich NIE nach links.
ب (bāʾ) = b – ein flaches Boot mit EINEM Punkt DARUNTER.
ت (tāʾ) = t – dasselbe Boot mit ZWEI Punkten DARÜBER.
ث (thāʾ) = th – dasselbe Boot mit DREI Punkten DARÜBER. Klingt wie englisches th in „think“ (Zunge zwischen die Zähne). Libanesisch: oft einfach t oder s.

So gehst du vor:
1. Grundform erkennen: Strich oder Boot?
2. Punkte zählen: 1 unten = b · 2 oben = t · 3 oben = th.
3. Beim Schreiben erst die Form (von rechts nach links), dann die Punkte.

Am Wortanfang und in der Mitte schrumpft das Boot zu einem kleinen Zahn, die Punkte bleiben: Anfang بـ, Mitte ـبـ, Ende ـب.

Erste Wörter:
بَاب (bāb) = Tür
بَابَا (bābā) = Papa
ثَابِت (thābit) = fest

❗ Typische Fehler: Punkte vergessen oder oben und unten verwechseln.
💡 Merktrick: B wie Boden – beim bāʾ liegt der Punkt am Boden. Bei tāʾ sitzen zwei Leute im Boot, bei thāʾ drei.`,
ru:`🔤 Первые четыре буквы: ا ب ت ث
(Арабские ряды читай справа – alif стоит справа.)

ا (alif) – вертикальная палочка. Это долгий ā, а в начале слова на нём «сидит» краткая гласная. Alif НИКОГДА не соединяется со следующей буквой слева.
ب (bāʾ) = b (русское б) – плоская лодочка с ОДНОЙ точкой ВНИЗУ.
ت (tāʾ) = t (т) – та же лодочка, ДВЕ точки НАВЕРХУ.
ث (thāʾ) = th – та же лодочка, ТРИ точки НАВЕРХУ. Звучит как английское th в «think» (язык между зубами). По-ливански: часто просто t или s.

Как действовать:
1. Узнай форму: палочка или лодочка?
2. Сосчитай точки: 1 внизу = b · 2 наверху = t · 3 наверху = th.
3. Когда пишешь: сначала форма (справа налево), потом точки.

В начале и в середине слова лодочка сжимается в маленький зубчик, а точки остаются: начало بـ, середина ـبـ, конец ـب.

Первые слова:
بَاب (bāb) = дверь
بَابَا (bābā) = папа
ثَابِت (thābit) = прочный

❗ Частые ошибки: забыть точки или перепутать верх и низ.
💡 Запомни: у bāʾ точка – это мяч под лодкой. У tāʾ в лодке двое, у thāʾ – трое.`,
en:`🔤 The first four letters: ا ب ت ث
(Read Arabic rows from the right – alif is on the far right.)

ا (alif) – a straight vertical line. It stands for a long ā, or it carries a short vowel at the start of a word. Alif NEVER joins to the left.
ب (bāʾ) = b – a flat boat with ONE dot BELOW.
ت (tāʾ) = t – the same boat with TWO dots ABOVE.
ث (thāʾ) = th – the same boat with THREE dots ABOVE. It sounds like th in “think”. Lebanese: often just t or s.

How to do it:
1. Spot the basic shape: line or boat?
2. Count the dots: 1 below = b · 2 above = t · 3 above = th.
3. When you write: first the shape (right to left), then the dots.

At the start and in the middle of a word the boat shrinks to a small tooth, but the dots stay: start بـ, middle ـبـ, end ـب.

First words:
بَاب (bāb) = door
بَابَا (bābā) = dad
ثَابِت (thābit) = firm

❗ Typical mistakes: forgetting the dots, or mixing up above and below.
💡 Trick: B for “below” – bāʾ has its dot below. Tāʾ has two people in the boat, thāʾ has three.`},

/* ================= 3 · ج ح خ ================= */
arLetters2:{
de:`🔤 Drei Geschwister: ج ح خ

Alle drei haben dieselbe Form: ein Haken mit einem großen Bauch nach unten. Nur der Punkt entscheidet!

ج (jīm) = j – Punkt IM Bauch. Klingt wie „dsch“ in „Dschungel“. Libanesisch: weicher, wie das j in „Journal“.
ح (ḥāʾ) = ḥ – KEIN Punkt. Ein kräftig gehauchtes h tief aus dem Hals – so, als würdest du eine Brille anhauchen. Diesen Laut gibt es im Deutschen nicht.
خ (khāʾ) = kh – Punkt OBEN. Wie das deutsche ch in „Bach“ (russisch х).

So gehst du vor:
1. Form erkennen: Haken mit Bauch.
2. Punkt suchen: im Bauch = j · keiner = ḥ · oben = kh.

Alle drei verbinden sich nach beiden Seiten. Am Wortanfang und in der Mitte fällt der Bauch weg: Anfang جـ, Mitte ـجـ, Ende ـج.

Wörter aus Buchstaben, die du schon kennst:
تَاج (tāj) = Krone
حُبّ (ḥubb) = Liebe
تَحْت (taḥt) = unter
أَخ (akh) = Bruder (das kleine Zeichen auf dem Alif heißt hamza – es kommt später)

❗ Typischer Fehler: ḥ und kh verwechseln. Bei ḥ hörst du nur Hauch, kh kratzt.
💡 Merktrick: jīm hat etwas im Bauch, ḥāʾ ist leer, khāʾ trägt einen Hut.`,
ru:`🔤 Три сестры: ج ح خ

У всех трёх одна форма: крючок с большим животиком внизу. Всё решает точка!

ج (jīm) = j – точка В животике. Звучит как «дж» в слове «джунгли». По-ливански мягче – как русское ж.
ح (ḥāʾ) = ḥ – БЕЗ точки. Сильный выдох из глубины горла – будто дышишь на очки, чтобы их протереть. В русском и немецком такого звука нет.
خ (khāʾ) = kh – точка НАВЕРХУ. Как русское х (немецкое ch в «Bach»).

Как действовать:
1. Узнай форму: крючок с животиком.
2. Найди точку: в животике = j · нет точки = ḥ · наверху = kh.

Все три буквы соединяются в обе стороны. В начале и в середине слова животик исчезает: начало جـ, середина ـجـ, конец ـج.

Слова из букв, которые ты уже знаешь:
تَاج (tāj) = корона
حُبّ (ḥubb) = любовь
تَحْت (taḥt) = под
أَخ (akh) = брат (маленький значок на alif называется hamza – о нём позже)

❗ Частая ошибка: путать ḥ и kh. В ḥ слышен только выдох, а kh «царапает», как х.
💡 Запомни: у jīm что-то в животе, ḥāʾ пустая, а khāʾ носит шапочку.`,
en:`🔤 Three sisters: ج ح خ

All three have the same shape: a hook with a big belly below. Only the dot decides!

ج (jīm) = j – dot IN the belly. Sounds like j in “jungle”. Lebanese: softer, like the s in “measure”.
ح (ḥāʾ) = ḥ – NO dot. A strong, breathy h from deep in the throat – as if you were breathing on your glasses to clean them. English and German do not have this sound.
خ (khāʾ) = kh – dot ON TOP. Like ch in German “Bach” or Scottish “loch” (Russian х).

How to do it:
1. Spot the shape: hook with a belly.
2. Look for the dot: in the belly = j · none = ḥ · on top = kh.

All three join on both sides. At the start and in the middle of a word the belly disappears: start جـ, middle ـجـ, end ـج.

Words made of letters you already know:
تَاج (tāj) = crown
حُبّ (ḥubb) = love
تَحْت (taḥt) = under
أَخ (akh) = brother (the small sign on the alif is called hamza – it comes later)

❗ Typical mistake: mixing up ḥ and kh. With ḥ you only hear breath; kh is scratchy.
💡 Trick: jīm has something in its belly, ḥāʾ is empty, khāʾ wears a hat.`},

/* ================= 4 · د ذ ر ز و ================= */
arLetters3:{
de:`🔤 Die Einzelgänger: د ذ ر ز و

Diese fünf Buchstaben (und das alif) verbinden sich NUR nach rechts, nie nach links. Nach ihnen entsteht im Wort eine kleine Lücke – der nächste Buchstabe fängt neu an.

د (dāl) = d – ein kleiner Winkel, der auf der Linie sitzt.
ذ (dhāl) = dh – derselbe Winkel mit einem Punkt. Wie englisches th in „this“ (weich, mit Stimme). Libanesisch: oft d oder z.
ر (rāʾ) = r – ein Bogen, der UNTER die Linie rutscht. Gerolltes Zungen-r wie im Russischen (р).
ز (zāy) = z – derselbe Bogen mit einem Punkt. Stimmhaftes s wie in „Sonne“ (russisch з) – NICHT das deutsche z!
و (wāw) = w oder ū – eine kleine Schleife mit Schwanz unter die Linie. Als Konsonant wie englisches w in „water“, als Vokal ein langes ū.

So unterscheidest du:
• dāl und dhāl sitzen AUF der Linie, kurz und eckig.
• rāʾ und zāy hängen UNTER die Linie, lang und rund.
• Mit Punkt: dhāl und zāy.

Wörter:
دَار (dār) = Haus, Heim
خُبْز (khubz) = Brot
وَرْد (ward) = Rosen
بَرْد (bard) = Kälte

❗ Typischer Fehler: nach einem Einzelgänger einfach weiterverbinden.
💡 Merke die sechs Einzelgänger: alif, dāl, dhāl, rāʾ, zāy, wāw.`,
ru:`🔤 Буквы-одиночки: د ذ ر ز و

Эти пять букв (и ещё alif) соединяются ТОЛЬКО с буквой справа и никогда – с буквой слева. После них в слове маленький разрыв: следующая буква начинается заново.

د (dāl) = d (д) – маленький уголок, сидит на строке.
ذ (dhāl) = dh – тот же уголок с точкой. Как английское th в «this» (звонко, язык между зубами). По-ливански: часто d или z.
ر (rāʾ) = r – дуга, которая уходит ПОД строку. Раскатистое р, как в русском.
ز (zāy) = z – та же дуга с точкой. Как русское з. Внимание: это НЕ немецкое z (ц)!
و (wāw) = w или ū – петелька с хвостиком под строку. Как согласная – английское w в «water», как гласная – долгое ū (у).

Как различать:
• dāl и dhāl сидят НА строке, короткие и угловатые.
• rāʾ и zāy свисают ПОД строку, длинные и круглые.
• С точкой: dhāl и zāy.

Слова:
دَار (dār) = дом
خُبْز (khubz) = хлеб
وَرْد (ward) = розы
بَرْد (bard) = холод

❗ Частая ошибка: после буквы-одиночки продолжать соединять.
💡 Запомни шесть одиночек: alif, dāl, dhāl, rāʾ, zāy, wāw.`,
en:`🔤 The loners: د ذ ر ز و

These five letters (and alif) join ONLY to the right, never to the left. After them there is a small gap in the word – the next letter starts fresh.

د (dāl) = d – a small angle that sits on the line.
ذ (dhāl) = dh – the same angle with a dot. Like th in “this” (soft, with voice). Lebanese: often d or z.
ر (rāʾ) = r – a curve that slides BELOW the line. A rolled r, as in Russian (р).
ز (zāy) = z – the same curve with a dot. Like z in “zoo” – NOT the German z (ts)!
و (wāw) = w or ū – a small loop with a tail below the line. As a consonant like w in “water”, as a vowel a long ū.

How to tell them apart:
• dāl and dhāl sit ON the line, short and angular.
• rāʾ and zāy hang BELOW the line, long and round.
• With a dot: dhāl and zāy.

Words:
دَار (dār) = house, home
خُبْز (khubz) = bread
وَرْد (ward) = roses
بَرْد (bard) = cold

❗ Typical mistake: joining the next letter after a loner.
💡 Remember the six loners: alif, dāl, dhāl, rāʾ, zāy, wāw.`},

/* ================= 5 · س ش ص ض ================= */
arLetters4:{
de:`🔤 Zähne und Schlaufen: س ش ص ض

س (sīn) = s – drei kleine Zähne und ein Bogen. Immer ein scharfes s wie in „Bus“ (russisch с).
ش (shīn) = sh – dieselbe Form mit DREI Punkten oben. Wie „sch“ in „Schule“ (russisch ш).
ص (ṣād) = ṣ – eine liegende Schlaufe, ein kleiner Zahn und der Bogen. Ein dunkles, kräftiges s: Zunge breit machen und nach hinten ziehen.
ض (ḍād) = ḍ – dieselbe Schlaufe mit EINEM Punkt. Ein dunkles, kräftiges d.

Hell und dunkel:
• sīn (s) ist hell, ṣād (ṣ) ist dunkel.
• dāl (d) ist hell, ḍād (ḍ) ist dunkel.
Neben einem dunklen Laut klingt auch das a dunkler, fast wie ein o.

So gehst du vor:
1. Zähne oder Schlaufe?
2. Punkte zählen: Zähne + 3 Punkte = sh · Schlaufe + 1 Punkt = ḍ.

Alle vier verbinden sich nach beiden Seiten. Am Wortanfang und in der Mitte fällt der große Bogen weg: Anfang سـ, Mitte ـسـ.

Wörter:
دَرْس (dars) = Unterrichtsstunde
شَجَر (shajar) = Bäume
صَوْت (ṣawt) = Stimme
أَرْض (arḍ) = Erde

💡 Wusstest du? Arabisch heißt auch „die Sprache des ḍād“, weil es diesen Laut fast nur im Arabischen gibt.`,
ru:`🔤 Зубчики и петли: س ش ص ض

س (sīn) = s – три маленьких зубчика и дуга. Всегда как русское с.
ش (shīn) = sh – та же форма с ТРЕМЯ точками наверху. Как русское ш.
ص (ṣād) = ṣ – лежачая петля, маленький зубчик и дуга. «Тёмное», сильное с: язык широкий и оттянут назад (похоже на твёрдое с в слове «сыр»).
ض (ḍād) = ḍ – та же петля с ОДНОЙ точкой. «Тёмное», сильное д.

Светлые и тёмные:
• sīn (s) – светлый звук, ṣād (ṣ) – тёмный.
• dāl (d) – светлый, ḍād (ḍ) – тёмный.
Рядом с тёмным звуком и гласная a звучит темнее, почти как о.

Как действовать:
1. Зубчики или петля?
2. Сосчитай точки: зубчики + 3 точки = sh · петля + 1 точка = ḍ.

Все четыре буквы соединяются в обе стороны. В начале и в середине слова большая дуга исчезает: начало سـ, середина ـسـ.

Слова:
دَرْس (dars) = урок
شَجَر (shajar) = деревья
صَوْت (ṣawt) = голос
أَرْض (arḍ) = земля

💡 А ты знал? Арабский называют «языком буквы ḍād», потому что такого звука почти нет в других языках.`,
en:`🔤 Teeth and loops: س ش ص ض

س (sīn) = s – three small teeth and a curve. Always a sharp s as in “bus”.
ش (shīn) = sh – the same shape with THREE dots on top. Like sh in “ship”.
ص (ṣād) = ṣ – a flat loop, one small tooth and the curve. A dark, strong s: make your tongue wide and pull it back.
ض (ḍād) = ḍ – the same loop with ONE dot. A dark, strong d.

Light and dark:
• sīn (s) is light, ṣād (ṣ) is dark.
• dāl (d) is light, ḍād (ḍ) is dark.
Next to a dark sound the a also sounds darker, almost like o.

How to do it:
1. Teeth or loop?
2. Count the dots: teeth + 3 dots = sh · loop + 1 dot = ḍ.

All four join on both sides. At the start and in the middle of a word the big curve disappears: start سـ, middle ـسـ.

Words:
دَرْس (dars) = lesson
شَجَر (shajar) = trees
صَوْت (ṣawt) = voice
أَرْض (arḍ) = earth

💡 Did you know? Arabic is also called “the language of the ḍād”, because almost no other language has this sound.`},

/* ================= 6 · ط ظ ع غ ================= */
arLetters5:{
de:`🔤 Dunkle Laute und Kehllaute: ط ظ ع غ

ط (ṭāʾ) = ṭ – eine liegende Schlaufe mit einem langen Strich nach oben. Ein dunkles, kräftiges t.
ظ (ẓāʾ) = ẓ – dieselbe Form mit EINEM Punkt. Ein dunkles dh (wie th in „this“, aber kräftig). Libanesisch: meist ein dunkles z.
ع (ʿayn) = ʿ – sieht allein aus wie eine gespiegelte 3. Ein gepresster Laut tief aus der Kehle. Es gibt ihn weder im Deutschen noch im Russischen – hör bei Papa genau hin!
غ (ghayn) = gh – dieselbe Form mit einem Punkt. Wie das deutsche Zäpfchen-r in „rot“, gegurgelt.

Jetzt kennst du alle vier dunklen Laute und ihre hellen Partner:
s – ṣ · d – ḍ · t – ṭ · dh – ẓ

Formen:
• ṭāʾ und ẓāʾ sehen überall fast gleich aus.
• ʿayn und ghayn verändern sich stark: Anfang عـ, Mitte ـعـ (kleines Dreieck), Ende ـع.
Alle vier verbinden sich nach beiden Seiten.

Wörter:
بَطّ (baṭṭ) = Enten
حَظّ (ḥaẓẓ) = Glück
عَرَب (ʿarab) = Araber
غَرْب (gharb) = Westen

❗ Typischer Fehler: das ʿayn einfach weglassen. Es ist ein richtiger Buchstabe!
💡 Merktrick: ṭāʾ und ẓāʾ haben einen Mast wie ein Schiff. ʿayn ist ohne Punkt, ghayn mit Punkt.`,
ru:`🔤 Тёмные и гортанные звуки: ط ظ ع غ

ط (ṭāʾ) = ṭ – лежачая петля с длинной палочкой вверх. «Тёмное», сильное т.
ظ (ẓāʾ) = ẓ – та же форма с ОДНОЙ точкой. Тёмное dh (как th в «this», но сильнее). По-ливански: обычно тёмное z.
ع (ʿayn) = ʿ – отдельно похожа на перевёрнутую тройку. Сдавленный звук из глубины горла. Его нет ни в русском, ни в немецком – слушай внимательно, как говорит папа!
غ (ghayn) = gh – та же форма с точкой. Как картавое р (немецкое r в «rot», французское r).

Теперь ты знаешь все четыре тёмных звука и их светлые пары:
s – ṣ · d – ḍ · t – ṭ · dh – ẓ

Формы:
• ṭāʾ и ẓāʾ везде выглядят почти одинаково.
• ʿayn и ghayn сильно меняются: начало عـ, середина ـعـ (маленький треугольник), конец ـع.
Все четыре буквы соединяются в обе стороны.

Слова:
بَطّ (baṭṭ) = утки
حَظّ (ḥaẓẓ) = удача
عَرَب (ʿarab) = арабы
غَرْب (gharb) = запад

❗ Частая ошибка: просто пропускать ʿayn. Это настоящая буква!
💡 Запомни: у ṭāʾ и ẓāʾ есть мачта, как у корабля. ʿayn без точки, ghayn с точкой.`,
en:`🔤 Dark sounds and throat sounds: ط ظ ع غ

ط (ṭāʾ) = ṭ – a flat loop with a tall stroke going up. A dark, strong t.
ظ (ẓāʾ) = ẓ – the same shape with ONE dot. A dark dh (like th in “this”, but strong). Lebanese: usually a dark z.
ع (ʿayn) = ʿ – on its own it looks like a mirrored 3. A squeezed sound from deep in the throat. Neither German, Russian nor English has it – listen closely to Dad!
غ (ghayn) = gh – the same shape with a dot. Like the gargled r in German “rot” or French “rue”.

Now you know all four dark sounds and their light partners:
s – ṣ · d – ḍ · t – ṭ · dh – ẓ

Shapes:
• ṭāʾ and ẓāʾ look almost the same everywhere.
• ʿayn and ghayn change a lot: start عـ, middle ـعـ (a small triangle), end ـع.
All four join on both sides.

Words:
بَطّ (baṭṭ) = ducks
حَظّ (ḥaẓẓ) = luck
عَرَب (ʿarab) = Arabs
غَرْب (gharb) = west

❗ Typical mistake: simply leaving out the ʿayn. It is a real letter!
💡 Trick: ṭāʾ and ẓāʾ have a mast like a ship. ʿayn has no dot, ghayn has a dot.`},

/* ================= 7 · ف ق ك ل ================= */
arLetters6:{
de:`🔤 Köpfe und Striche: ف ق ك ل

ف (fāʾ) = f – ein kleiner runder Kopf mit EINEM Punkt, dazu ein flacher Bogen auf der Linie.
ق (qāf) = q – ein Kopf mit ZWEI Punkten, dazu ein tiefer Bogen unter die Linie. Ein k ganz hinten im Hals. Libanesisch: meist nur ein kurzer Stimmabsatz – aus qalb wird ʾalb.
ك (kāf) = k – wie das deutsche k. Allein und am Ende hat es ein kleines Zeichen im Inneren, am Anfang und in der Mitte ein schräges Dach: كـ.
ل (lām) = l – ein langer Strich mit einem Haken nach links. Wie das deutsche l.

So unterscheidest du:
• 1 Punkt = f · 2 Punkte = q.
• lām verbindet sich nach links, alif nie.
• lām + alif schreibt man als eine Figur: لَا (lā) = nein.

Alle vier verbinden sich nach beiden Seiten. Am Anfang und in der Mitte sehen fāʾ und qāf gleich aus – zähle die Punkte: فـ, قـ.

Wörter:
كَلْب (kalb) = Hund
قَلْب (qalb) = Herz
كِتَاب (kitāb) = Buch
فِلْفِل (filfil) = Pfeffer

❗ Typischer Fehler: kalb und qalb verwechseln – sonst wird aus dem Herz ein Hund!
💡 Merktrick: qāf hat zwei Punkte und sitzt tief – im Hals und unter der Linie.`,
ru:`🔤 Головки и палочки: ف ق ك ل

ف (fāʾ) = f (ф) – маленькая круглая головка с ОДНОЙ точкой и плоская дуга на строке.
ق (qāf) = q – головка с ДВУМЯ точками и глубокая дуга под строкой. Это к, но очень глубоко в горле. По-ливански: чаще всего вместо него просто короткая остановка голоса – qalb звучит как ʾalb.
ك (kāf) = k – обычное к. Отдельно и в конце слова внутри есть маленький значок, а в начале и в середине – косая крыша: كـ.
ل (lām) = l – длинная палочка с крючком влево. Мягкое л, как немецкое l.

Как различать:
• 1 точка = f · 2 точки = q.
• lām соединяется с буквой слева, alif – никогда.
• lām + alif пишут одной фигурой: لَا (lā) = нет.

Все четыре буквы соединяются в обе стороны. В начале и в середине слова fāʾ и qāf выглядят одинаково – считай точки: فـ, قـ.

Слова:
كَلْب (kalb) = собака
قَلْب (qalb) = сердце
كِتَاب (kitāb) = книга
فِلْفِل (filfil) = перец

❗ Частая ошибка: путать kalb и qalb – и тогда сердце превращается в собаку!
💡 Запомни: у qāf две точки, и он «сидит глубоко» – и в горле, и под строкой.`,
en:`🔤 Heads and strokes: ف ق ك ل

ف (fāʾ) = f – a small round head with ONE dot, plus a flat curve on the line.
ق (qāf) = q – a head with TWO dots, plus a deep curve below the line. A k from far back in the throat. Lebanese: usually just a tiny stop of the voice – qalb becomes ʾalb.
ك (kāf) = k – like k in “king”. Alone and at the end it has a small sign inside; at the start and in the middle it has a slanted roof: كـ.
ل (lām) = l – a tall stroke with a hook to the left. Like l in “lamp”.

How to tell them apart:
• 1 dot = f · 2 dots = q.
• lām joins to the left, alif never does.
• lām + alif are written as one figure: لَا (lā) = no.

All four join on both sides. At the start and in the middle fāʾ and qāf look the same – count the dots: فـ, قـ.

Words:
كَلْب (kalb) = dog
قَلْب (qalb) = heart
كِتَاب (kitāb) = book
فِلْفِل (filfil) = pepper

❗ Typical mistake: mixing up kalb and qalb – then the heart turns into a dog!
💡 Trick: qāf has two dots and sits deep – in the throat and below the line.`},

/* ================= 8 · م ن ه ي + ء ة ى ================= */
arLetters7:{
de:`🔤 Die letzten Buchstaben: م ن ه ي – und drei Sonderzeichen

م (mīm) = m – ein kleiner runder Knoten; allein und am Ende mit einem Schwanz nach unten.
ن (nūn) = n – eine tiefe Schale mit EINEM Punkt OBEN.
ه (hāʾ) = h – ein normales h wie in „Haus“. Es hat sehr verschiedene Formen: Anfang هـ, Mitte ـهـ, Ende ـه.
ي (yāʾ) = y oder ī – ZWEI Punkte UNTEN. Als Konsonant wie j in „ja“, als Vokal ein langes ī.

Die Zahn-Familie: Am Anfang und in der Mitte sind bāʾ, tāʾ, thāʾ, nūn und yāʾ nur ein kleiner Zahn. Die Punkte verraten sie:
1 unten = b · 2 oben = t · 3 oben = th · 1 oben = n · 2 unten = y

Drei Sonderzeichen:
ء (hamza) = ʾ – ein kurzer Stimmabsatz wie die Pause in „be-achten“. Oft sitzt es auf einem alif: أ
ة (tāʾ marbūṭa) – nur am Wortende, meist bei weiblichen Wörtern, gesprochen -a.
ى (alif maqṣūra) – wie yāʾ ohne Punkte, nur am Wortende, gesprochen ā: عَلَى (ʿalā) = auf.

Wörter:
يَوْم (yawm) = Tag
نَهْر (nahr) = Fluss
مَدِينَة (madīna) = Stadt
مَدْرَسَة (madrasa) = Schule
مَاء (māʾ) = Wasser

💡 Geschafft: Jetzt kennst du alle 28 Buchstaben!`,
ru:`🔤 Последние буквы: م ن ه ي – и три особых знака

م (mīm) = m (м) – маленький круглый узелок; отдельно и в конце слова с хвостиком вниз.
ن (nūn) = n (н) – глубокая чашечка с ОДНОЙ точкой НАВЕРХУ.
ه (hāʾ) = h – лёгкий выдох, как немецкое h в «Haus». У неё очень разные формы: начало هـ, середина ـهـ, конец ـه.
ي (yāʾ) = y или ī – ДВЕ точки ВНИЗУ. Как согласная – русское й, как гласная – долгое ī (и).

Семья зубчиков: в начале и в середине слова bāʾ, tāʾ, thāʾ, nūn и yāʾ – это просто маленький зубчик. Их выдают точки:
1 внизу = b · 2 наверху = t · 3 наверху = th · 1 наверху = n · 2 внизу = y

Три особых знака:
ء (hamza) = ʾ – короткая остановка голоса, как пауза в слове «не-а». Часто сидит на alif: أ
ة (tāʾ marbūṭa) – только в конце слова, обычно в словах женского рода, читается -a.
ى (alif maqṣūra) – как yāʾ без точек, только в конце слова, читается ā: عَلَى (ʿalā) = на.

Слова:
يَوْم (yawm) = день
نَهْر (nahr) = река
مَدِينَة (madīna) = город
مَدْرَسَة (madrasa) = школа
مَاء (māʾ) = вода

💡 Готово: теперь ты знаешь все 28 букв!`,
en:`🔤 The last letters: م ن ه ي – and three special signs

م (mīm) = m – a small round knot; alone and at the end it has a tail going down.
ن (nūn) = n – a deep bowl with ONE dot ABOVE.
ه (hāʾ) = h – a normal h as in “house”. It has very different shapes: start هـ, middle ـهـ, end ـه.
ي (yāʾ) = y or ī – TWO dots BELOW. As a consonant like y in “yes”, as a vowel a long ī.

The tooth family: at the start and in the middle bāʾ, tāʾ, thāʾ, nūn and yāʾ are just a small tooth. The dots give them away:
1 below = b · 2 above = t · 3 above = th · 1 above = n · 2 below = y

Three special signs:
ء (hamza) = ʾ – a tiny stop of the voice, like the break in “uh-oh”. It often sits on an alif: أ
ة (tāʾ marbūṭa) – only at the end of a word, mostly in feminine words, pronounced -a.
ى (alif maqṣūra) – like yāʾ without dots, only at the end of a word, pronounced ā: عَلَى (ʿalā) = on.

Words:
يَوْم (yawm) = day
نَهْر (nahr) = river
مَدِينَة (madīna) = city
مَدْرَسَة (madrasa) = school
مَاء (māʾ) = water

💡 Done: now you know all 28 letters!`},

/* ================= 9 · VOKALZEICHEN ================= */
arVowels:{
de:`🎵 Vokalzeichen: kurz, lang, doppelt

Kurze Vokale sind kleine Zeichen (hier am bāʾ):
بَ (ba) – fatḥa: kleiner Strich ÜBER dem Buchstaben = kurzes a
بِ (bi) – kasra: kleiner Strich UNTER dem Buchstaben = kurzes i
بُ (bu) – ḍamma: kleine Schleife ÜBER dem Buchstaben = kurzes u
بْ (b) – sukūn: kleiner Kreis = KEIN Vokal
بّ (bb) – shadda: kleines w = der Buchstabe wird verdoppelt

Lange Vokale bekommen einen Buchstaben dazu:
بَا (bā) – fatḥa + alif = langes ā
بِي (bī) – kasra + yāʾ = langes ī
بُو (bū) – ḍamma + wāw = langes ū

Arabisch hat nur drei Vokale: a, i, u – kurz oder lang.

So liest du ein Wort (von rechts, Stück für Stück):
دَرْس → da + r + s = dars (Unterrichtsstunde)
كِتَاب → ki + tā + b = kitāb (Buch)
حُبّ → ḥu + bb = ḥubb (Liebe)

❗ Kurz oder lang ändert die Bedeutung:
جَمَل (jamal) = Kamel
جَمَال (jamāl) = Schönheit

Zwei Zwielaute: fatḥa + wāw = aw wie in يَوْم (yawm) = Tag, fatḥa + yāʾ = ay wie in بَيْت (bayt) = Haus.

💡 Merktrick: fatḥa fliegt oben (a), kasra kriecht unten (i), ḍamma sieht aus wie ein kleines wāw (u).`,
ru:`🎵 Значки гласных: краткие, долгие, двойные

Краткие гласные – это маленькие значки (здесь на букве bāʾ):
بَ (ba) – fatḥa: чёрточка НАД буквой = краткое a
بِ (bi) – kasra: чёрточка ПОД буквой = краткое i
بُ (bu) – ḍamma: маленькая петелька НАД буквой = краткое u
بْ (b) – sukūn: кружочек = гласной НЕТ
بّ (bb) – shadda: маленькая w = буква удваивается

Долгим гласным помогает буква:
بَا (bā) – fatḥa + alif = долгое ā
بِي (bī) – kasra + yāʾ = долгое ī
بُو (bū) – ḍamma + wāw = долгое ū

В арабском всего три гласных: a, i, u – краткие или долгие.

Как читать слово (справа, по кусочкам):
دَرْس → da + r + s = dars (урок)
كِتَاب → ki + tā + b = kitāb (книга)
حُبّ → ḥu + bb = ḥubb (любовь)

❗ Краткий или долгий звук меняет смысл:
جَمَل (jamal) = верблюд
جَمَال (jamāl) = красота

Два двойных звука: fatḥa + wāw = aw, как в يَوْم (yawm) = день; fatḥa + yāʾ = ay, как в بَيْت (bayt) = дом.

💡 Запомни: fatḥa летает сверху (a), kasra ползёт снизу (i), ḍamma похожа на маленький wāw (u).`,
en:`🎵 Vowel marks: short, long, double

Short vowels are small marks (shown here on bāʾ):
بَ (ba) – fatḥa: a small stroke ABOVE the letter = short a
بِ (bi) – kasra: a small stroke BELOW the letter = short i
بُ (bu) – ḍamma: a small loop ABOVE the letter = short u
بْ (b) – sukūn: a small circle = NO vowel
بّ (bb) – shadda: a small w = the letter is doubled

Long vowels get a helper letter:
بَا (bā) – fatḥa + alif = long ā
بِي (bī) – kasra + yāʾ = long ī
بُو (bū) – ḍamma + wāw = long ū

Arabic has only three vowels: a, i, u – short or long.

How to read a word (from the right, piece by piece):
دَرْس → da + r + s = dars (lesson)
كِتَاب → ki + tā + b = kitāb (book)
حُبّ → ḥu + bb = ḥubb (love)

❗ Short or long changes the meaning:
جَمَل (jamal) = camel
جَمَال (jamāl) = beauty

Two double sounds: fatḥa + wāw = aw as in يَوْم (yawm) = day, fatḥa + yāʾ = ay as in بَيْت (bayt) = house.

💡 Trick: fatḥa flies above (a), kasra crawls below (i), ḍamma looks like a tiny wāw (u).`},

/* ================= 10 · VIER FORMEN, ERSTE WÖRTER ================= */
arForms:{
de:`🔗 Die vier Formen – und deine ersten Wörter

Ein Buchstabe sieht je nach Platz im Wort anders aus. Es gibt bis zu vier Formen:
bāʾ: allein ب · Anfang بـ · Mitte ـبـ · Ende ـب
ʿayn: allein ع · Anfang عـ · Mitte ـعـ · Ende ـع
hāʾ: allein ه · Anfang هـ · Mitte ـهـ · Ende ـه

Regeln:
1. Der Kern und die PUNKTE bleiben immer gleich.
2. Am Anfang und in der Mitte fällt der lange Bogen weg, weil der Verbindungsstrich weiterläuft.
3. Am Ende und allein kommt der Bogen zurück.
4. Die sechs Einzelgänger alif, dāl, dhāl, rāʾ, zāy, wāw verbinden sich nur nach rechts. Der Buchstabe NACH ihnen fängt neu an.

Wörter Buchstabe für Buchstabe (von rechts!):
بَيْت (bayt) = Haus: bāʾ + yāʾ + tāʾ, alles verbunden
بِنْت (bint) = Mädchen, Tochter: bāʾ + nūn + tāʾ
بَاب (bāb) = Tür: bāʾ + alif, Lücke, bāʾ
وَلَد (walad) = Junge: wāw, Lücke, lām + dāl
كِتَاب (kitāb) = Buch: kāf + tāʾ + alif, Lücke, bāʾ
دَار (dār) = Heim: dāl, alif, rāʾ – nichts verbunden!

❗ Typischer Fehler: nach einem Einzelgänger weiterverbinden.
💡 Merke: Eine Lücke im Wort ist kein neues Wort – oft steht dort nur ein Einzelgänger.`,
ru:`🔗 Четыре формы – и твои первые слова

Буква выглядит по-разному в зависимости от места в слове. Форм может быть до четырёх:
bāʾ: отдельно ب · начало بـ · середина ـبـ · конец ـب
ʿayn: отдельно ع · начало عـ · середина ـعـ · конец ـع
hāʾ: отдельно ه · начало هـ · середина ـهـ · конец ـه

Правила:
1. Основа буквы и ТОЧКИ всегда остаются.
2. В начале и в середине длинная дуга пропадает, потому что линия идёт дальше к следующей букве.
3. В конце слова и отдельно дуга возвращается.
4. Шесть одиночек alif, dāl, dhāl, rāʾ, zāy, wāw соединяются только с буквой справа. Буква ПОСЛЕ них начинается заново.

Слова по буквам (справа!):
بَيْت (bayt) = дом: bāʾ + yāʾ + tāʾ, всё соединено
بِنْت (bint) = девочка, дочь: bāʾ + nūn + tāʾ
بَاب (bāb) = дверь: bāʾ + alif, разрыв, bāʾ
وَلَد (walad) = мальчик: wāw, разрыв, lām + dāl
كِتَاب (kitāb) = книга: kāf + tāʾ + alif, разрыв, bāʾ
دَار (dār) = жилище: dāl, alif, rāʾ – ничего не соединено!

❗ Частая ошибка: соединять букву после одиночки.
💡 Запомни: разрыв внутри слова – это не новое слово, часто там просто стоит буква-одиночка.`,
en:`🔗 The four shapes – and your first words

A letter looks different depending on its place in the word. There are up to four shapes:
bāʾ: alone ب · start بـ · middle ـبـ · end ـب
ʿayn: alone ع · start عـ · middle ـعـ · end ـع
hāʾ: alone ه · start هـ · middle ـهـ · end ـه

Rules:
1. The core and the DOTS always stay the same.
2. At the start and in the middle the long curve is dropped, because the joining line runs on.
3. At the end and alone the curve comes back.
4. The six loners alif, dāl, dhāl, rāʾ, zāy, wāw join only to the right. The letter AFTER them starts fresh.

Words letter by letter (from the right!):
بَيْت (bayt) = house: bāʾ + yāʾ + tāʾ, all joined
بِنْت (bint) = girl, daughter: bāʾ + nūn + tāʾ
بَاب (bāb) = door: bāʾ + alif, gap, bāʾ
وَلَد (walad) = boy: wāw, gap, lām + dāl
كِتَاب (kitāb) = book: kāf + tāʾ + alif, gap, bāʾ
دَار (dār) = home: dāl, alif, rāʾ – nothing is joined!

❗ Typical mistake: joining the letter after a loner.
💡 Remember: a gap inside a word is not a new word – often a loner is simply standing there.`},

/* ================= 11 · BEGRÜSSUNGEN ================= */
arGreet:{
de:`👋 Begrüßen und höflich sein

Hallo und Tschüss:
مَرْحَبًا (marḥaban) = Hallo – Libanesisch: marḥaba
اَلسَّلَامُ عَلَيْكُم (as-salāmu ʿalaykum) = Friede sei mit euch
Antwort: وَعَلَيْكُمُ السَّلَام (wa ʿalaykum as-salām)
أَهْلًا وَسَهْلًا (ahlan wa sahlan) = Herzlich willkommen
مَعَ السَّلَامَة (maʿ as-salāma) = Auf Wiedersehen

Morgens und abends:
صَبَاح الْخَيْر (ṣabāḥ al-khayr) = Guten Morgen
Antwort: صَبَاح النُّور (ṣabāḥ an-nūr)
مَسَاء الْخَيْر (masāʾ al-khayr) = Guten Abend
Antwort: مَسَاء النُّور (masāʾ an-nūr)

Wie geht es dir?
كَيْفَ حَالُكَ؟ (kayfa ḥāluka?) fragt man einen Jungen.
كَيْفَ حَالُكِ؟ (kayfa ḥāluki?) fragt man ein Mädchen.
Libanesisch: kīfak? (Junge) / kīfik? (Mädchen)
Antwort: بِخَيْر (bi-khayr) = gut – Libanesisch: mnīḥ

Höfliche Wörter:
شُكْرًا (shukran) = Danke
عَفْوًا (ʿafwan) = Bitte, gern geschehen
نَعَم (naʿam) = ja – Libanesisch: ē
لَا (lā) = nein – Libanesisch: laʾ
يَلَّا (yalla) = Los! Komm! (Libanesisch, hört man überall)

💡 Die zwei kleinen Striche am Wortende liest man „-an“: shukran, marḥaban, ʿafwan.`,
ru:`👋 Приветствия и вежливые слова

Привет и пока:
مَرْحَبًا (marḥaban) = привет – по-ливански: marḥaba
اَلسَّلَامُ عَلَيْكُم (as-salāmu ʿalaykum) = мир вам
Ответ: وَعَلَيْكُمُ السَّلَام (wa ʿalaykum as-salām)
أَهْلًا وَسَهْلًا (ahlan wa sahlan) = добро пожаловать
مَعَ السَّلَامَة (maʿ as-salāma) = до свидания

Утром и вечером:
صَبَاح الْخَيْر (ṣabāḥ al-khayr) = доброе утро
Ответ: صَبَاح النُّور (ṣabāḥ an-nūr)
مَسَاء الْخَيْر (masāʾ al-khayr) = добрый вечер
Ответ: مَسَاء النُّور (masāʾ an-nūr)

Как дела?
كَيْفَ حَالُكَ؟ (kayfa ḥāluka?) – так спрашивают мальчика.
كَيْفَ حَالُكِ؟ (kayfa ḥāluki?) – так спрашивают девочку.
По-ливански: kīfak? (мальчику) / kīfik? (девочке)
Ответ: بِخَيْر (bi-khayr) = хорошо – по-ливански: mnīḥ

Вежливые слова:
شُكْرًا (shukran) = спасибо
عَفْوًا (ʿafwan) = пожалуйста, не за что
نَعَم (naʿam) = да – по-ливански: ē
لَا (lā) = нет – по-ливански: laʾ
يَلَّا (yalla) = давай! пошли! (по-ливански, это слово слышно везде)

💡 Две маленькие чёрточки в конце слова читаются «-an»: shukran, marḥaban, ʿafwan.`,
en:`👋 Greetings and polite words

Hello and goodbye:
مَرْحَبًا (marḥaban) = hello – Lebanese: marḥaba
اَلسَّلَامُ عَلَيْكُم (as-salāmu ʿalaykum) = peace be upon you
Answer: وَعَلَيْكُمُ السَّلَام (wa ʿalaykum as-salām)
أَهْلًا وَسَهْلًا (ahlan wa sahlan) = welcome
مَعَ السَّلَامَة (maʿ as-salāma) = goodbye

Morning and evening:
صَبَاح الْخَيْر (ṣabāḥ al-khayr) = good morning
Answer: صَبَاح النُّور (ṣabāḥ an-nūr)
مَسَاء الْخَيْر (masāʾ al-khayr) = good evening
Answer: مَسَاء النُّور (masāʾ an-nūr)

How are you?
كَيْفَ حَالُكَ؟ (kayfa ḥāluka?) is what you ask a boy.
كَيْفَ حَالُكِ؟ (kayfa ḥāluki?) is what you ask a girl.
Lebanese: kīfak? (boy) / kīfik? (girl)
Answer: بِخَيْر (bi-khayr) = fine – Lebanese: mnīḥ

Polite words:
شُكْرًا (shukran) = thank you
عَفْوًا (ʿafwan) = you are welcome
نَعَم (naʿam) = yes – Lebanese: ē
لَا (lā) = no – Lebanese: laʾ
يَلَّا (yalla) = come on! let’s go! (Lebanese, you hear it everywhere)

💡 The two small strokes at the end of a word are read “-an”: shukran, marḥaban, ʿafwan.`},

/* ================= 12 · ZAHLEN 0–10 ================= */
arNumbers:{
de:`🔢 Zahlen von 0 bis 10

Viele arabische Länder benutzen eigene Ziffern. Zahlen schreibt man von LINKS nach RECHTS – wie bei uns: ١٢ = 12.

٠ = 0  صِفْر (ṣifr)
١ = 1  وَاحِد (wāḥid)
٢ = 2  اِثْنَان (ithnān)
٣ = 3  ثَلَاثَة (thalātha)
٤ = 4  أَرْبَعَة (arbaʿa)
٥ = 5  خَمْسَة (khamsa)
٦ = 6  سِتَّة (sitta)
٧ = 7  سَبْعَة (sabʿa)
٨ = 8  ثَمَانِيَة (thamāniya)
٩ = 9  تِسْعَة (tisʿa)
١٠ = 10  عَشَرَة (ʿashara)

❗ Achtung, Verwechslungsgefahr:
• ٥ sieht aus wie unsere 0, ist aber die 5. Die arabische Null ist nur ein Punkt: ٠
• ٦ sieht aus wie unsere 7, ist aber die 6.
• ٧ ist wie ein V, ٨ ist das V auf dem Kopf.
• ٢ hat oben einen Haken, ٣ hat zwei.

So liest du eine Zahl: Ziffer für Ziffer von links, wie im Deutschen. ٢٥ = 25, ١٠٠ = 100.

Libanesisch klingt kürzer: tnēn (2), tlēte (3), khamse (5), ʿashra (10).

💡 Wusstest du? Unsere Wörter „Ziffer“ und „zero“ kommen vom arabischen ṣifr. Und ١ und ٩ sehen fast aus wie bei uns!`,
ru:`🔢 Числа от 0 до 10

Во многих арабских странах свои цифры. Числа пишут СЛЕВА НАПРАВО – как у нас: ١٢ = 12.

٠ = 0  صِفْر (ṣifr)
١ = 1  وَاحِد (wāḥid)
٢ = 2  اِثْنَان (ithnān)
٣ = 3  ثَلَاثَة (thalātha)
٤ = 4  أَرْبَعَة (arbaʿa)
٥ = 5  خَمْسَة (khamsa)
٦ = 6  سِتَّة (sitta)
٧ = 7  سَبْعَة (sabʿa)
٨ = 8  ثَمَانِيَة (thamāniya)
٩ = 9  تِسْعَة (tisʿa)
١٠ = 10  عَشَرَة (ʿashara)

❗ Осторожно, легко перепутать:
• ٥ похожа на наш 0, но это 5. Арабский ноль – просто точка: ٠
• ٦ похожа на нашу 7, но это 6.
• ٧ – как буква V, ٨ – перевёрнутая V.
• У ٢ сверху один крючок, у ٣ – два.

Как читать число: цифра за цифрой слева, как в русском и немецком. ٢٥ = 25, ١٠٠ = 100.

По-ливански звучит короче: tnēn (2), tlēte (3), khamse (5), ʿashra (10).

💡 А ты знал? Русское слово «цифра» и немецкое «Ziffer» произошли от арабского ṣifr. А ١ и ٩ выглядят почти как наши!`,
en:`🔢 Numbers from 0 to 10

Many Arab countries use their own digits. Numbers are written from LEFT to RIGHT – just like ours: ١٢ = 12.

٠ = 0  صِفْر (ṣifr)
١ = 1  وَاحِد (wāḥid)
٢ = 2  اِثْنَان (ithnān)
٣ = 3  ثَلَاثَة (thalātha)
٤ = 4  أَرْبَعَة (arbaʿa)
٥ = 5  خَمْسَة (khamsa)
٦ = 6  سِتَّة (sitta)
٧ = 7  سَبْعَة (sabʿa)
٨ = 8  ثَمَانِيَة (thamāniya)
٩ = 9  تِسْعَة (tisʿa)
١٠ = 10  عَشَرَة (ʿashara)

❗ Careful, easy to mix up:
• ٥ looks like our 0, but it is 5. The Arabic zero is just a dot: ٠
• ٦ looks like our 7, but it is 6.
• ٧ is like a V, ٨ is the V upside down.
• ٢ has one hook on top, ٣ has two.

How to read a number: digit by digit from the left, as in English. ٢٥ = 25, ١٠٠ = 100.

Lebanese sounds shorter: tnēn (2), tlēte (3), khamse (5), ʿashra (10).

💡 Did you know? The words “cipher” and “zero” come from Arabic ṣifr. And ١ and ٩ look almost like ours!`},

/* ================= 13 · FAMILIE & PRONOMEN ================= */
arFamily:{
de:`👨‍👩‍👧‍👦 Familie und „ich, du, er, sie“

Familie:
أَب (ab) = Vater
أُمّ (umm) = Mutter
أَخ (akh) = Bruder
أُخْت (ukht) = Schwester
اِبْن (ibn) = Sohn
بِنْت (bint) = Tochter, Mädchen
Libanesisch: bābā = Papa, māmā = Mama.

Pronomen:
أَنَا (anā) = ich
أَنْتَ (anta) = du (zu einem Jungen)
أَنْتِ (anti) = du (zu einem Mädchen)
هُوَ (huwa) = er
هِيَ (hiya) = sie

„Mein“ und „dein“ sind Endungen am Wort:
• -ī = mein: أَبِي (abī) = mein Vater, أُمِّي (ummī) = meine Mutter
• -ak = dein (zu einem Jungen), -ik = dein (zu einem Mädchen): ismak / ismik = dein Name
(Im genauen Hocharabisch: -ka / -ki, zum Beispiel ismuka.)

Sätze – ein Wort für „ist“ braucht man nicht:
اِسْمِي تِيمُور (ismī Tīmūr) = Ich heiße Timur.
هٰذَا أَبِي (hādhā abī) = Das ist mein Vater.
هٰذِهِ أُخْتِي (hādhihi ukhtī) = Das ist meine Schwester.
هُوَ أَخِي (huwa akhī) = Er ist mein Bruder.

Wie heißt du? Libanesisch: shū ismak? (Junge) / shū ismik? (Mädchen)

💡 Merke: -ī gehört MIR, -ak und -ik gehören DIR.`,
ru:`👨‍👩‍👧‍👦 Семья и «я, ты, он, она»

Семья:
أَب (ab) = отец
أُمّ (umm) = мать
أَخ (akh) = брат
أُخْت (ukht) = сестра
اِبْن (ibn) = сын
بِنْت (bint) = дочь, девочка
По-ливански: bābā = папа, māmā = мама.

Местоимения:
أَنَا (anā) = я
أَنْتَ (anta) = ты (мальчику)
أَنْتِ (anti) = ты (девочке)
هُوَ (huwa) = он
هِيَ (hiya) = она

«Мой» и «твой» – это окончания слова:
• -ī = мой: أَبِي (abī) = мой отец, أُمِّي (ummī) = моя мама
• -ak = твой (мальчику), -ik = твой (девочке): ismak / ismik = твоё имя
(В точном литературном языке: -ka / -ki, например ismuka.)

Предложения – слово «есть» не нужно, как и в русском:
اِسْمِي تِيمُور (ismī Tīmūr) = Меня зовут Тимур.
هٰذَا أَبِي (hādhā abī) = Это мой отец.
هٰذِهِ أُخْتِي (hādhihi ukhtī) = Это моя сестра.
هُوَ أَخِي (huwa akhī) = Он мой брат.

Как тебя зовут? По-ливански: shū ismak? (мальчику) / shū ismik? (девочке)

💡 Запомни: -ī – это МОЁ, -ak и -ik – это ТВОЁ.`,
en:`👨‍👩‍👧‍👦 Family and “I, you, he, she”

Family:
أَب (ab) = father
أُمّ (umm) = mother
أَخ (akh) = brother
أُخْت (ukht) = sister
اِبْن (ibn) = son
بِنْت (bint) = daughter, girl
Lebanese: bābā = dad, māmā = mum.

Pronouns:
أَنَا (anā) = I
أَنْتَ (anta) = you (to a boy)
أَنْتِ (anti) = you (to a girl)
هُوَ (huwa) = he
هِيَ (hiya) = she

“My” and “your” are endings on the word:
• -ī = my: أَبِي (abī) = my father, أُمِّي (ummī) = my mother
• -ak = your (to a boy), -ik = your (to a girl): ismak / ismik = your name
(In exact Standard Arabic: -ka / -ki, for example ismuka.)

Sentences – you do not need a word for “is”:
اِسْمِي تِيمُور (ismī Tīmūr) = My name is Timur.
هٰذَا أَبِي (hādhā abī) = This is my father.
هٰذِهِ أُخْتِي (hādhihi ukhtī) = This is my sister.
هُوَ أَخِي (huwa akhī) = He is my brother.

What is your name? Lebanese: shū ismak? (boy) / shū ismik? (girl)

💡 Remember: -ī is MINE, -ak and -ik are YOURS.`},

/* ================= 14 · ERSTE WÖRTER, ARTIKEL al- ================= */
arWords:{
de:`📚 Erste Wörter – und der Artikel al-

Der Artikel اَلْ (al-) heißt „der, die, das“ und wird direkt ans Wort geschrieben:
بَيْت (bayt) = ein Haus
اَلْبَيْت (al-bayt) = das Haus

Mond- und Sonnenbuchstaben:
• Mondbuchstaben: Das l bleibt hörbar. اَلْقَمَر (al-qamar) = der Mond
• Sonnenbuchstaben: Das l verschwindet beim Sprechen, dafür wird der erste Buchstabe doppelt. اَلشَّمْس (ash-shams) = die Sonne
Sonnenbuchstaben sind t, th, d, dh, r, z, s, sh, ṣ, ḍ, ṭ, ẓ, l, n. Geschrieben wird al- immer gleich!

Farben:
أَحْمَر (aḥmar) = rot
أَزْرَق (azraq) = blau
أَخْضَر (akhḍar) = grün
أَصْفَر (aṣfar) = gelb
أَبْيَض (abyaḍ) = weiß
أَسْوَد (aswad) = schwarz

Essen und Trinken:
خُبْز (khubz) = Brot
مَاء (māʾ) = Wasser
حَلِيب (ḥalīb) = Milch
تُفَّاح (tuffāḥ) = Äpfel
سُكَّر (sukkar) = Zucker

Schule:
كِتَاب (kitāb) = Buch
قَلَم (qalam) = Stift
دَفْتَر (daftar) = Heft
مَدْرَسَة (madrasa) = Schule

💡 Merktrick: Sonne = ash-shams (l weg), Mond = al-qamar (l bleibt) – daher haben die Buchstaben ihre Namen!`,
ru:`📚 Первые слова – и артикль al-

Артикль اَلْ (al-) – это как немецкие «der, die, das». Он пишется слитно со словом:
بَيْت (bayt) = (какой-то) дом
اَلْبَيْت (al-bayt) = (этот) дом

Лунные и солнечные буквы:
• Лунные: звук l слышен. اَلْقَمَر (al-qamar) = луна
• Солнечные: l не произносится, зато первая буква слова удваивается. اَلشَّمْس (ash-shams) = солнце
Солнечные буквы: t, th, d, dh, r, z, s, sh, ṣ, ḍ, ṭ, ẓ, l, n. Пишется al- всегда одинаково!

Цвета:
أَحْمَر (aḥmar) = красный
أَزْرَق (azraq) = синий
أَخْضَر (akhḍar) = зелёный
أَصْفَر (aṣfar) = жёлтый
أَبْيَض (abyaḍ) = белый
أَسْوَد (aswad) = чёрный

Еда и напитки:
خُبْز (khubz) = хлеб
مَاء (māʾ) = вода
حَلِيب (ḥalīb) = молоко
تُفَّاح (tuffāḥ) = яблоки
سُكَّر (sukkar) = сахар

Школа:
كِتَاب (kitāb) = книга
قَلَم (qalam) = ручка, карандаш
دَفْتَر (daftar) = тетрадь
مَدْرَسَة (madrasa) = школа

💡 Запомни: солнце = ash-shams (l пропал), луна = al-qamar (l остался) – отсюда и названия букв!`,
en:`📚 First words – and the article al-

The article اَلْ (al-) means “the” and is written directly onto the word:
بَيْت (bayt) = a house
اَلْبَيْت (al-bayt) = the house

Moon letters and sun letters:
• Moon letters: you hear the l. اَلْقَمَر (al-qamar) = the moon
• Sun letters: the l is not spoken; instead the first letter of the word is doubled. اَلشَّمْس (ash-shams) = the sun
Sun letters are t, th, d, dh, r, z, s, sh, ṣ, ḍ, ṭ, ẓ, l, n. In writing, al- always looks the same!

Colours:
أَحْمَر (aḥmar) = red
أَزْرَق (azraq) = blue
أَخْضَر (akhḍar) = green
أَصْفَر (aṣfar) = yellow
أَبْيَض (abyaḍ) = white
أَسْوَد (aswad) = black

Food and drink:
خُبْز (khubz) = bread
مَاء (māʾ) = water
حَلِيب (ḥalīb) = milk
تُفَّاح (tuffāḥ) = apples
سُكَّر (sukkar) = sugar

School:
كِتَاب (kitāb) = book
قَلَم (qalam) = pen
دَفْتَر (daftar) = exercise book
مَدْرَسَة (madrasa) = school

💡 Trick: sun = ash-shams (l gone), moon = al-qamar (l stays) – that is where the letters get their names!`},
});

addLessons([
  // [key, grade, subject, title de, title ru, title en]
  ['arIntro',    5, 'arabisch', 'So funktioniert die arabische Schrift', 'Как устроено арабское письмо', 'How Arabic writing works'],
  ['arLetters1', 5, 'arabisch', 'Buchstaben 1: ا ب ت ث', 'Буквы 1: ا ب ت ث', 'Letters 1: ا ب ت ث'],
  ['arLetters2', 5, 'arabisch', 'Buchstaben 2: ج ح خ', 'Буквы 2: ج ح خ', 'Letters 2: ج ح خ'],
  ['arLetters3', 5, 'arabisch', 'Buchstaben 3: د ذ ر ز و', 'Буквы 3: د ذ ر ز و', 'Letters 3: د ذ ر ز و'],
  ['arLetters4', 5, 'arabisch', 'Buchstaben 4: س ش ص ض', 'Буквы 4: س ش ص ض', 'Letters 4: س ش ص ض'],
  ['arLetters5', 5, 'arabisch', 'Buchstaben 5: ط ظ ع غ', 'Буквы 5: ط ظ ع غ', 'Letters 5: ط ظ ع غ'],
  ['arLetters6', 5, 'arabisch', 'Buchstaben 6: ف ق ك ل', 'Буквы 6: ف ق ك ل', 'Letters 6: ف ق ك ل'],
  ['arLetters7', 5, 'arabisch', 'Buchstaben 7: م ن ه ي und ء ة ى', 'Буквы 7: م ن ه ي и ء ة ى', 'Letters 7: م ن ه ي and ء ة ى'],
  ['arVowels',   5, 'arabisch', 'Vokalzeichen: kurz, lang, doppelt', 'Значки гласных: краткие, долгие, двойные', 'Vowel marks: short, long, double'],
  ['arForms',    5, 'arabisch', 'Die vier Formen & erste Wörter lesen', 'Четыре формы буквы и первые слова', 'The four shapes & reading first words'],
  ['arGreet',    5, 'arabisch', 'Begrüßungen und höfliche Wörter', 'Приветствия и вежливые слова', 'Greetings and polite words'],
  ['arNumbers',  5, 'arabisch', 'Zahlen 0–10 und arabische Ziffern', 'Числа 0–10 и арабские цифры', 'Numbers 0–10 and Arabic digits'],
  ['arFamily',   5, 'arabisch', 'Familie, ich & du, mein & dein', 'Семья, я и ты, мой и твой', 'Family, I & you, my & your'],
  ['arWords',    5, 'arabisch', 'Erste Wörter und der Artikel al-', 'Первые слова и артикль al-', 'First words and the article al-'],
]);

/* Schreibübung: erst einzelne Buchstaben, dann kurze Wörter nur aus schon bekannten Buchstaben */
Object.assign(TRACE, {
  arLetters1:['ا','ب','ت','ث','باب','بابا'],
  arLetters2:['ج','ح','خ','تاج','حب'],
  arLetters3:['د','ذ','ر','ز','و','دار','خبز','ورد'],
  arLetters4:['س','ش','ص','ض','درس','شجر','صوت'],
  arLetters5:['ط','ظ','ع','غ','بط','حظ','عرب'],
  arLetters6:['ف','ق','ك','ل','كلب','قلب','كتاب'],
  arLetters7:['م','ن','ه','ي','ة','يوم','نهر','مدينة'],
  arVowels:['بَ','بِ','بُ','بَا','بِي','بُو','دَرْس','حُبّ'],
  arForms:['بـ','ـبـ','ـب','بَيْت','بِنْت','وَلَد','كِتَاب'],
  arNumbers:['١','٢٣','٤','٥','٦','٧٨','٩','١٠'],
});

addTests([
/* ================= 1 · SCHRIFT ================= */
{ id:'ar5-intro', grade:5, subject:'arabisch', icon:'🧭',
  title:{de:'So funktioniert die arabische Schrift',ru:'Как устроено арабское письмо',en:'How Arabic writing works'},
  desc:{de:'Schreibrichtung, 28 Buchstaben, Vokalzeichen und unsere Umschrift',ru:'Направление письма, 28 букв, значки гласных и наша транскрипция',en:'Writing direction, 28 letters, vowel marks and our transliteration'},
  qs:[
    {t:'mc', q:'In welche Richtung schreibt und liest man Arabisch?', tr:{ru:'В каком направлении пишут и читают по-арабски?',en:'In which direction do you write and read Arabic?'}, opts:['von rechts nach links','von links nach rechts','von oben nach unten'], a:0, h:'arIntro', pts:1},
    {t:'mc', q:'Wie viele Buchstaben hat das arabische Alphabet?', tr:{ru:'Сколько букв в арабском алфавите?',en:'How many letters does the Arabic alphabet have?'}, opts:['28','26','33','22'], a:0, h:'arIntro', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nIm Arabischen gibt es Großbuchstaben wie im Deutschen.', tr:{ru:'Верно или неверно? В арабском есть заглавные буквы, как в немецком.',en:'True or false? Arabic has capital letters like German.'}, a:false, h:'arIntro', pts:1},
    {t:'mc', q:'Wie schreibt man die kurzen Vokale a, i, u im Arabischen?', tr:{ru:'Как в арабском пишут краткие гласные a, i, u?',en:'How are the short vowels a, i, u written in Arabic?'}, opts:['als kleine Zeichen über oder unter dem Buchstaben','als eigene große Buchstaben wie im Deutschen','als Zahlen hinter dem Wort'], a:0, h:'arIntro', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nZahlen schreibt man im Arabischen von links nach rechts.', tr:{ru:'Верно или неверно? Числа в арабском пишут слева направо.',en:'True or false? In Arabic, numbers are written from left to right.'}, a:true, h:'arIntro', pts:1},
    {t:'match', q:'Unsere Umschrift: Verbinde die Zeichen mit dem passenden Laut.', tr:{ru:'Наша транскрипция: соедини знак с подходящим звуком.',en:'Our transliteration: match each sign with its sound.'},
      pairs:[['sh','wie „sch“ in „Schule“'],['kh','wie „ch“ in „Bach“'],['th','wie englisches „th“ in „think“'],['ā','ein langes a']], h:'arIntro', pts:4},
    {t:'mc', q:'Was bedeutet der Strich über einem Vokal in unserer Umschrift, zum Beispiel das ā in „bāb“?', tr:{ru:'Что означает чёрточка над гласной в нашей транскрипции, например ā в «bāb»?',en:'What does the line above a vowel mean in our transliteration, for example ā in “bāb”?'}, opts:['Der Vokal wird lang gesprochen.','Der Vokal wird nicht gesprochen.','Das Wort wird besonders laut gesprochen.'], a:0, h:'arIntro', pts:1},
    {t:'mc', q:'Welches Arabisch steht in Büchern, in der Schule und in den Nachrichten?', tr:{ru:'Какой арабский используют в книгах, в школе и в новостях?',en:'Which Arabic is used in books, at school and in the news?'}, opts:['Hocharabisch (Standardarabisch)','Libanesisch','Persisch'], a:0, h:'arIntro', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nDie Buchstaben eines arabischen Wortes hängen meistens zusammen – wie in Schreibschrift.', tr:{ru:'Верно или неверно? Буквы в арабском слове обычно соединяются – как в прописях.',en:'True or false? The letters of an Arabic word are usually joined – like handwriting.'}, a:true, h:'arIntro', pts:1},
    {t:'mc', q:'Wofür steht das Zeichen ʿ in unserer Umschrift?', tr:{ru:'Что обозначает знак ʿ в нашей транскрипции?',en:'What does the sign ʿ stand for in our transliteration?'}, opts:['für den Kehllaut ʿayn','für ein langes a','für eine Pause am Satzende'], a:0, h:'arIntro', pts:1},
  ]},

/* ================= 2 · ا ب ت ث ================= */
{ id:'ar5-letters1', grade:5, subject:'arabisch', icon:'⛵',
  title:{de:'Buchstaben 1: alif, bāʾ, tāʾ, thāʾ',ru:'Буквы 1: alif, bāʾ, tāʾ, thāʾ',en:'Letters 1: alif, bāʾ, tāʾ, thāʾ'},
  desc:{de:'Der Strich und das Boot – Punkte zählen!',ru:'Палочка и лодочка – считаем точки!',en:'The line and the boat – count the dots!'},
  qs:[
    {t:'mc', q:'Wie heißt dieser Buchstabe?\nب', tr:{ru:'Как называется эта буква?\nب',en:'What is this letter called?\nب'}, opts:['bāʾ','tāʾ','thāʾ','alif'], a:0, h:'arLetters1', pts:1},
    {t:'mc', q:'Welcher Buchstabe hat ZWEI Punkte ÜBER der Form?', tr:{ru:'У какой буквы ДВЕ точки НАД формой?',en:'Which letter has TWO dots ABOVE its shape?'}, opts:['ت','ب','ث'], a:0, h:'arLetters1', pts:1},
    {t:'mc', q:'Welcher Buchstabe ist das thāʾ (th wie im englischen „think“)?', tr:{ru:'Какая буква – thāʾ (th, как в английском «think»)?',en:'Which letter is thāʾ (th as in “think”)?'}, opts:['ث','ت','ب','ا'], a:0, h:'arLetters1', pts:1},
    {t:'match', q:'Verbinde jeden Buchstaben mit seinem Namen.', tr:{ru:'Соедини каждую букву с её названием.',en:'Match each letter with its name.'},
      pairs:[['ا','alif'],['ب','bāʾ'],['ت','tāʾ'],['ث','thāʾ']], h:'arLetters1', pts:4},
    {t:'tf', q:'Richtig oder falsch?\nDer Buchstabe bāʾ hat EINEN Punkt UNTER dem Boot.', tr:{ru:'Верно или неверно? У буквы bāʾ ОДНА точка ПОД лодочкой.',en:'True or false? The letter bāʾ has ONE dot BELOW the boat.'}, a:true, h:'arLetters1', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nDas alif verbindet sich mit dem nächsten Buchstaben links von ihm.', tr:{ru:'Верно или неверно? Alif соединяется со следующей буквой слева от него.',en:'True or false? Alif joins to the next letter on its left.'}, a:false, h:'arLetters1', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nبَاب', tr:{ru:'Какое это слово?\nبَاب',en:'Which word is this?\nبَاب'}, opts:['bāb (Tür)','bābā (Papa)','thābit (fest)'], a:0, h:'arLetters1', pts:1},
    {t:'num', q:'Wie viele Punkte hat das thāʾ?\nث', tr:{ru:'Сколько точек у буквы thāʾ?\nث',en:'How many dots does thāʾ have?\nث'}, a:3, h:'arLetters1', pts:1},
    {t:'text', q:'Welchen Laut hat dieser Buchstabe? Schreibe ihn mit einem lateinischen Buchstaben.\nب', tr:{ru:'Какой звук у этой буквы? Напиши его одной латинской буквой.\nب',en:'What sound does this letter make? Write it with one Latin letter.\nب'}, a:['b','bāʾ','bā','ba','baa','be'], h:'arLetters1', pts:1},
    {t:'mc', q:'Mit welchem Buchstaben BEGINNT das Wort für „Papa“? Denk an die Leserichtung!\nبَابَا', tr:{ru:'С какой буквы НАЧИНАЕТСЯ слово «папа»? Вспомни, в какую сторону читают!\nبَابَا',en:'Which letter does the word for “dad” START with? Think of the reading direction!\nبَابَا'}, opts:['bāʾ','alif','tāʾ'], a:0, h:'arLetters1', pts:1},
  ]},

/* ================= 3 · ج ح خ ================= */
{ id:'ar5-letters2', grade:5, subject:'arabisch', icon:'🎩',
  title:{de:'Buchstaben 2: jīm, ḥāʾ, khāʾ',ru:'Буквы 2: jīm, ḥāʾ, khāʾ',en:'Letters 2: jīm, ḥāʾ, khāʾ'},
  desc:{de:'Drei Geschwister – nur der Punkt ist anders',ru:'Три сестры – отличаются только точкой',en:'Three sisters – only the dot is different'},
  qs:[
    {t:'mc', q:'Wie heißt dieser Buchstabe?\nخ', tr:{ru:'Как называется эта буква?\nخ',en:'What is this letter called?\nخ'}, opts:['khāʾ','ḥāʾ','jīm'], a:0, h:'arLetters2', pts:1},
    {t:'mc', q:'Welcher Buchstabe hat den Punkt UNTEN im Bauch?', tr:{ru:'У какой буквы точка ВНИЗУ, в животике?',en:'Which letter has its dot BELOW, in the belly?'}, opts:['ج','خ','ح'], a:0, h:'arLetters2', pts:1},
    {t:'match', q:'Verbinde jeden Buchstaben mit seinem Namen.', tr:{ru:'Соедини каждую букву с её названием.',en:'Match each letter with its name.'},
      pairs:[['ج','jīm'],['ح','ḥāʾ'],['خ','khāʾ']], h:'arLetters2', pts:3},
    {t:'mc', q:'Welcher Buchstabe klingt wie das deutsche „ch“ in „Bach“ (russisch х)?', tr:{ru:'Какая буква звучит как русское х (немецкое «ch» в «Bach»)?',en:'Which letter sounds like “ch” in German “Bach” (Russian х)?'}, opts:['خ','ح','ج'], a:0, h:'arLetters2', pts:1},
    {t:'mc', q:'Wie spricht man das ḥāʾ?\nح', tr:{ru:'Как произносится ḥāʾ?\nح',en:'How do you pronounce ḥāʾ?\nح'}, opts:['wie ein kräftig gehauchtes h tief aus dem Hals','wie „dsch“ in „Dschungel“','wie „sch“ in „Schule“'], a:0, h:'arLetters2', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nJīm, ḥāʾ und khāʾ haben dieselbe Grundform – nur der Punkt ist anders.', tr:{ru:'Верно или неверно? У jīm, ḥāʾ и khāʾ одна и та же форма – отличается только точка.',en:'True or false? Jīm, ḥāʾ and khāʾ have the same basic shape – only the dot is different.'}, a:true, h:'arLetters2', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nتَاج', tr:{ru:'Какое это слово?\nتَاج',en:'Which word is this?\nتَاج'}, opts:['tāj (Krone)','ḥubb (Liebe)','taḥt (unter)'], a:0, h:'arLetters2', pts:1},
    {t:'mc', q:'Welcher Buchstabe hat KEINEN Punkt?', tr:{ru:'У какой буквы НЕТ точки?',en:'Which letter has NO dot?'}, opts:['ح','ج','خ'], a:0, h:'arLetters2', pts:1},
    {t:'text', q:'Schreibe die Umschrift für den Laut dieses Buchstabens (zwei lateinische Buchstaben).\nخ', tr:{ru:'Напиши транскрипцию звука этой буквы (две латинские буквы).\nخ',en:'Write the transliteration for the sound of this letter (two Latin letters).\nخ'}, a:['kh','ch','x'], h:'arLetters2', pts:1},
    {t:'mc', q:'„Liebe“ heißt ḥubb. Wie schreibt man das Wort?', tr:{ru:'«Любовь» – это ḥubb. Как пишется это слово?',en:'“Love” is ḥubb. How do you write the word?'}, opts:['حُبّ','جُبّ','خُبّ'], a:0, h:'arLetters2', pts:1},
  ]},

/* ================= 4 · د ذ ر ز و ================= */
{ id:'ar5-letters3', grade:5, subject:'arabisch', icon:'🚶',
  title:{de:'Buchstaben 3: dāl, dhāl, rāʾ, zāy, wāw',ru:'Буквы 3: dāl, dhāl, rāʾ, zāy, wāw',en:'Letters 3: dāl, dhāl, rāʾ, zāy, wāw'},
  desc:{de:'Die Einzelgänger, die sich nicht nach links verbinden',ru:'Буквы-одиночки, которые не соединяются слева',en:'The loners that do not join to the left'},
  qs:[
    {t:'match', q:'Verbinde jeden Buchstaben mit seinem Namen.', tr:{ru:'Соедини каждую букву с её названием.',en:'Match each letter with its name.'},
      pairs:[['د','dāl'],['ذ','dhāl'],['ر','rāʾ'],['ز','zāy'],['و','wāw']], h:'arLetters3', pts:5},
    {t:'mc', q:'Was ist das Besondere an dāl, dhāl, rāʾ, zāy und wāw?', tr:{ru:'Чем особенные буквы dāl, dhāl, rāʾ, zāy и wāw?',en:'What is special about dāl, dhāl, rāʾ, zāy and wāw?'}, opts:['Sie verbinden sich nicht nach links.','Sie haben alle zwei Punkte.','Sie werden nie gesprochen.'], a:0, h:'arLetters3', pts:1},
    {t:'mc', q:'Wie heißt dieser Buchstabe?\nز', tr:{ru:'Как называется эта буква?\nز',en:'What is this letter called?\nز'}, opts:['zāy','rāʾ','dhāl','dāl'], a:0, h:'arLetters3', pts:1},
    {t:'mc', q:'Wie klingt das zāy?\nز', tr:{ru:'Как звучит zāy?\nز',en:'How does zāy sound?\nز'}, opts:['wie das stimmhafte s in „Sonne“ (russisch з)','wie das deutsche z in „Zahn“ (ts)','wie „sch“ in „Schule“'], a:0, h:'arLetters3', pts:1},
    {t:'mc', q:'Welcher Buchstabe rutscht mit seinem Bogen UNTER die Linie und hat KEINEN Punkt?', tr:{ru:'Какая буква уходит дугой ПОД строку и НЕ имеет точки?',en:'Which letter slides BELOW the line with its curve and has NO dot?'}, opts:['ر','د','ذ','ز'], a:0, h:'arLetters3', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nDas dhāl klingt wie das englische „th“ in „this“.', tr:{ru:'Верно или неверно? Dhāl звучит как английское «th» в слове «this».',en:'True or false? Dhāl sounds like “th” in “this”.'}, a:true, h:'arLetters3', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nخُبْز', tr:{ru:'Какое это слово?\nخُبْز',en:'Which word is this?\nخُبْز'}, opts:['khubz (Brot)','dār (Haus)','ward (Rosen)','bard (Kälte)'], a:0, h:'arLetters3', pts:1},
    {t:'mc', q:'Welche zwei Laute kann das wāw haben?\nو', tr:{ru:'Какие два звука может обозначать wāw?\nو',en:'Which two sounds can wāw have?\nو'}, opts:['w oder langes ū','d oder t','r oder l'], a:0, h:'arLetters3', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nIn diesem Wort (dār = Haus) ist kein einziger Buchstabe mit dem nächsten verbunden:\nدَار', tr:{ru:'Верно или неверно? В этом слове (dār = дом) ни одна буква не соединена со следующей:\nدَار',en:'True or false? In this word (dār = house) not a single letter is joined to the next one:\nدَار'}, a:true, h:'arLetters3', pts:1},
    {t:'mc', q:'Welcher dieser Buchstaben ist KEIN Einzelgänger – er verbindet sich auch nach links?', tr:{ru:'Какая из этих букв НЕ одиночка – она соединяется и с буквой слева?',en:'Which of these letters is NOT a loner – it also joins to the left?'}, opts:['ب','د','ر','و'], a:0, h:'arLetters3', pts:1},
  ]},

/* ================= 5 · س ش ص ض ================= */
{ id:'ar5-letters4', grade:5, subject:'arabisch', icon:'🦷',
  title:{de:'Buchstaben 4: sīn, shīn, ṣād, ḍād',ru:'Буквы 4: sīn, shīn, ṣād, ḍād',en:'Letters 4: sīn, shīn, ṣād, ḍād'},
  desc:{de:'Zähne und Schlaufen, helle und dunkle Laute',ru:'Зубчики и петли, светлые и тёмные звуки',en:'Teeth and loops, light and dark sounds'},
  qs:[
    {t:'match', q:'Verbinde jeden Buchstaben mit seinem Namen.', tr:{ru:'Соедини каждую букву с её названием.',en:'Match each letter with its name.'},
      pairs:[['س','sīn'],['ش','shīn'],['ص','ṣād'],['ض','ḍād']], h:'arLetters4', pts:4},
    {t:'mc', q:'Welcher Buchstabe klingt wie das deutsche „sch“ (russisch ш)?', tr:{ru:'Какая буква звучит как русское ш (немецкое «sch»)?',en:'Which letter sounds like German “sch” (English “sh”)?'}, opts:['ش','س','ص','ض'], a:0, h:'arLetters4', pts:1},
    {t:'num', q:'Wie viele Punkte hat das shīn?\nش', tr:{ru:'Сколько точек у буквы shīn?\nش',en:'How many dots does shīn have?\nش'}, a:3, h:'arLetters4', pts:1},
    {t:'mc', q:'Wie heißt dieser Buchstabe?\nض', tr:{ru:'Как называется эта буква?\nض',en:'What is this letter called?\nض'}, opts:['ḍād','ṣād','sīn','shīn'], a:0, h:'arLetters4', pts:1},
    {t:'mc', q:'Was ist der Unterschied zwischen sīn und ṣād?', tr:{ru:'Чем sīn отличается от ṣād?',en:'What is the difference between sīn and ṣād?'}, opts:['sīn ist ein helles s, ṣād ein dunkles, kräftiges s','sīn ist ein s, ṣād ein sch','Es gibt keinen Unterschied.'], a:0, h:'arLetters4', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nṢād und ḍād haben dieselbe Form – ḍād hat zusätzlich einen Punkt.', tr:{ru:'Верно или неверно? У ṣād и ḍād одна форма – только у ḍād есть ещё точка.',en:'True or false? Ṣād and ḍād have the same shape – ḍād has an extra dot.'}, a:true, h:'arLetters4', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nدَرْس', tr:{ru:'Какое это слово?\nدَرْس',en:'Which word is this?\nدَرْس'}, opts:['dars (Unterrichtsstunde)','shajar (Bäume)','ṣawt (Stimme)'], a:0, h:'arLetters4', pts:1},
    {t:'mc', q:'„Bäume“ heißt shajar. Wie schreibt man das Wort?', tr:{ru:'«Деревья» – это shajar. Как пишется это слово?',en:'“Trees” is shajar. How do you write the word?'}, opts:['شَجَر','سَجَر','صَجَر'], a:0, h:'arLetters4', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nDas sīn spricht man immer scharf wie das s in „Bus“.', tr:{ru:'Верно или неверно? Sīn всегда произносится как русское с.',en:'True or false? Sīn is always a sharp s as in “bus”.'}, a:true, h:'arLetters4', pts:1},
    {t:'mc', q:'Mit welchem Buchstaben beginnt dieses Wort (ṣawt = Stimme)?\nصَوْت', tr:{ru:'С какой буквы начинается это слово (ṣawt = голос)?\nصَوْت',en:'Which letter does this word start with (ṣawt = voice)?\nصَوْت'}, opts:['ṣād','sīn','shīn','ḍād'], a:0, h:'arLetters4', pts:1},
  ]},

/* ================= 6 · ط ظ ع غ ================= */
{ id:'ar5-letters5', grade:5, subject:'arabisch', icon:'🗣️',
  title:{de:'Buchstaben 5: ṭāʾ, ẓāʾ, ʿayn, ghayn',ru:'Буквы 5: ṭāʾ, ẓāʾ, ʿayn, ghayn',en:'Letters 5: ṭāʾ, ẓāʾ, ʿayn, ghayn'},
  desc:{de:'Dunkle Laute und die Laute aus der Kehle',ru:'Тёмные звуки и звуки из горла',en:'Dark sounds and the sounds from the throat'},
  qs:[
    {t:'match', q:'Verbinde jeden Buchstaben mit seinem Namen.', tr:{ru:'Соедини каждую букву с её названием.',en:'Match each letter with its name.'},
      pairs:[['ط','ṭāʾ'],['ظ','ẓāʾ'],['ع','ʿayn'],['غ','ghayn']], h:'arLetters5', pts:4},
    {t:'mc', q:'Wie heißt dieser Buchstabe?\nع', tr:{ru:'Как называется эта буква?\nع',en:'What is this letter called?\nع'}, opts:['ʿayn','ghayn','ḥāʾ','ṭāʾ'], a:0, h:'arLetters5', pts:1},
    {t:'mc', q:'Welcher Buchstabe klingt ähnlich wie das deutsche Zäpfchen-r (gegurgelt)?', tr:{ru:'Какая буква звучит похоже на картавое р (немецкое r)?',en:'Which letter sounds similar to the gargled German r?'}, opts:['غ','ع','ط','ظ'], a:0, h:'arLetters5', pts:1},
    {t:'mc', q:'Wie spricht man das ṭāʾ?\nط', tr:{ru:'Как произносится ṭāʾ?\nط',en:'How do you pronounce ṭāʾ?\nط'}, opts:['wie ein dunkles, kräftiges t','wie ein englisches th','wie ein k'], a:0, h:'arLetters5', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nDen Laut ʿayn gibt es auch im Deutschen.', tr:{ru:'Верно или неверно? Звук ʿayn есть и в немецком языке.',en:'True or false? The sound ʿayn also exists in German.'}, a:false, h:'arLetters5', pts:1},
    {t:'mc', q:'Woran erkennst du das ẓāʾ im Vergleich zum ṭāʾ?', tr:{ru:'Как отличить ẓāʾ от ṭāʾ?',en:'How can you tell ẓāʾ from ṭāʾ?'}, opts:['ẓāʾ hat einen Punkt.','ẓāʾ hat keinen Strich nach oben.','ẓāʾ hat drei Punkte.'], a:0, h:'arLetters5', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nعَرَب', tr:{ru:'Какое это слово?\nعَرَب',en:'Which word is this?\nعَرَب'}, opts:['ʿarab (Araber)','gharb (Westen)','baṭṭ (Enten)'], a:0, h:'arLetters5', pts:1},
    {t:'mc', q:'„Westen“ heißt gharb. Wie schreibt man das Wort?', tr:{ru:'«Запад» – это gharb. Как пишется это слово?',en:'“West” is gharb. How do you write the word?'}, opts:['غَرْب','عَرْب','خَرْب'], a:0, h:'arLetters5', pts:1},
    {t:'mc', q:'Welche vier Buchstaben sind die „dunklen“, kräftigen Laute?', tr:{ru:'Какие четыре буквы – «тёмные», сильные звуки?',en:'Which four letters are the “dark”, strong sounds?'}, opts:['ṣād, ḍād, ṭāʾ, ẓāʾ','sīn, shīn, ʿayn, ghayn','bāʾ, tāʾ, thāʾ, jīm'], a:0, h:'arLetters5', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nGhayn sieht aus wie ʿayn mit einem Punkt darüber.', tr:{ru:'Верно или неверно? Ghayn выглядит как ʿayn с точкой сверху.',en:'True or false? Ghayn looks like ʿayn with a dot above it.'}, a:true, h:'arLetters5', pts:1},
  ]},

/* ================= 7 · ف ق ك ل ================= */
{ id:'ar5-letters6', grade:5, subject:'arabisch', icon:'🐕',
  title:{de:'Buchstaben 6: fāʾ, qāf, kāf, lām',ru:'Буквы 6: fāʾ, qāf, kāf, lām',en:'Letters 6: fāʾ, qāf, kāf, lām'},
  desc:{de:'Ein Punkt oder zwei? Hund oder Herz?',ru:'Одна точка или две? Собака или сердце?',en:'One dot or two? Dog or heart?'},
  qs:[
    {t:'match', q:'Verbinde jeden Buchstaben mit seinem Namen.', tr:{ru:'Соедини каждую букву с её названием.',en:'Match each letter with its name.'},
      pairs:[['ف','fāʾ'],['ق','qāf'],['ك','kāf'],['ل','lām']], h:'arLetters6', pts:4},
    {t:'mc', q:'Welcher Buchstabe hat ZWEI Punkte über dem Kopf?', tr:{ru:'У какой буквы ДВЕ точки над головкой?',en:'Which letter has TWO dots above its head?'}, opts:['ق','ف','ك','ل'], a:0, h:'arLetters6', pts:1},
    {t:'mc', q:'Wie spricht man das qāf im Hocharabischen?\nق', tr:{ru:'Как произносится qāf в литературном арабском?\nق',en:'How do you pronounce qāf in Standard Arabic?\nق'}, opts:['wie ein k ganz hinten im Hals','wie ein f','wie „sch“ in „Schule“'], a:0, h:'arLetters6', pts:1},
    {t:'mc', q:'Was bedeutet dieses Wort?\nكَلْب (kalb)', tr:{ru:'Что означает это слово?\nكَلْب (kalb)',en:'What does this word mean?\nكَلْب (kalb)'}, opts:['Hund','Herz','Buch'], a:0, h:'arLetters6', pts:1},
    {t:'mc', q:'Was bedeutet dieses Wort?\nقَلْب (qalb)', tr:{ru:'Что означает это слово?\nقَلْب (qalb)',en:'What does this word mean?\nقَلْب (qalb)'}, opts:['Herz','Hund','Pfeffer'], a:0, h:'arLetters6', pts:1},
    {t:'mc', q:'Was bedeutet dieses Wort?\nلَا (lā)', tr:{ru:'Что означает это слово?\nلَا (lā)',en:'What does this word mean?\nلَا (lā)'}, opts:['nein','Hund','Buch'], a:0, h:'arLetters6', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nDas lām verbindet sich nach links – das alif nicht.', tr:{ru:'Верно или неверно? Lām соединяется с буквой слева, а alif – нет.',en:'True or false? Lām joins to the left – alif does not.'}, a:true, h:'arLetters6', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nكِتَاب', tr:{ru:'Какое это слово?\nكِتَاب',en:'Which word is this?\nكِتَاب'}, opts:['kitāb (Buch)','kalb (Hund)','qalb (Herz)','filfil (Pfeffer)'], a:0, h:'arLetters6', pts:1},
    {t:'mc', q:'Wie sprechen viele Libanesen das qāf im Alltag?', tr:{ru:'Как многие ливанцы произносят qāf в обычной речи?',en:'How do many Lebanese people pronounce qāf in everyday speech?'}, opts:['fast gar nicht – nur ein kurzer Stimmabsatz','wie „sch“ in „Schule“','wie ein gerolltes r'], a:0, h:'arLetters6', pts:1},
    {t:'text', q:'Schreibe das deutsche Wort (ohne Artikel):\nكَلْب (kalb) = ?', tr:{ru:'Напиши немецкое слово (без артикля):\nكَلْب (kalb) = ?',en:'Write the German word (without article):\nكَلْب (kalb) = ?'}, a:['Hund','der Hund','ein Hund'], h:'arLetters6', pts:1},
  ]},

/* ================= 8 · م ن ه ي + ء ة ى ================= */
{ id:'ar5-letters7', grade:5, subject:'arabisch', icon:'🏁',
  title:{de:'Buchstaben 7: mīm, nūn, hāʾ, yāʾ und Sonderzeichen',ru:'Буквы 7: mīm, nūn, hāʾ, yāʾ и особые знаки',en:'Letters 7: mīm, nūn, hāʾ, yāʾ and special signs'},
  desc:{de:'Die letzten Buchstaben – dazu hamza, tāʾ marbūṭa und alif maqṣūra',ru:'Последние буквы, а ещё hamza, tāʾ marbūṭa и alif maqṣūra',en:'The last letters – plus hamza, tāʾ marbūṭa and alif maqṣūra'},
  qs:[
    {t:'match', q:'Verbinde jeden Buchstaben mit seinem Namen.', tr:{ru:'Соедини каждую букву с её названием.',en:'Match each letter with its name.'},
      pairs:[['م','mīm'],['ن','nūn'],['ه','hāʾ'],['ي','yāʾ']], h:'arLetters7', pts:4},
    {t:'mc', q:'Wie heißt dieses Zeichen? Es steht nur am Wortende und wird meist „-a“ gesprochen.\nة', tr:{ru:'Как называется этот знак? Он стоит только в конце слова и обычно читается «-a».\nة',en:'What is this sign called? It only stands at the end of a word and is usually pronounced “-a”.\nة'}, opts:['tāʾ marbūṭa','hamza','alif maqṣūra','hāʾ'], a:0, h:'arLetters7', pts:1},
    {t:'mc', q:'Welcher Buchstabe hat EINEN Punkt OBEN?', tr:{ru:'У какой буквы ОДНА точка НАВЕРХУ?',en:'Which letter has ONE dot ABOVE?'}, opts:['ن','ب','ي','ت'], a:0, h:'arLetters7', pts:1},
    {t:'mc', q:'Welcher Buchstabe hat ZWEI Punkte UNTEN?', tr:{ru:'У какой буквы ДВЕ точки ВНИЗУ?',en:'Which letter has TWO dots BELOW?'}, opts:['ي','ت','ن','ب'], a:0, h:'arLetters7', pts:1},
    {t:'mc', q:'Was ist das hamza?\nء', tr:{ru:'Что такое hamza?\nء',en:'What is hamza?\nء'}, opts:['ein kurzer Stimmabsatz, wie die Pause in „be-achten“','ein langes u','ein dunkles s'], a:0, h:'arLetters7', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nيَوْم', tr:{ru:'Какое это слово?\nيَوْم',en:'Which word is this?\nيَوْم'}, opts:['yawm (Tag)','nahr (Fluss)','madīna (Stadt)'], a:0, h:'arLetters7', pts:1},
    {t:'mc', q:'Was bedeutet dieses Wort?\nمَدِينَة (madīna)', tr:{ru:'Что означает это слово?\nمَدِينَة (madīna)',en:'What does this word mean?\nمَدِينَة (madīna)'}, opts:['Stadt','Schule','Fluss','Tag'], a:0, h:'arLetters7', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nDas alif maqṣūra sieht aus wie ein yāʾ ohne Punkte und wird am Wortende als langes ā gesprochen.', tr:{ru:'Верно или неверно? Alif maqṣūra выглядит как yāʾ без точек и в конце слова читается как долгое ā.',en:'True or false? Alif maqṣūra looks like a yāʾ without dots and is pronounced as a long ā at the end of a word.'}, a:true, h:'arLetters7', pts:1},
    {t:'mc', q:'Welche zwei Laute kann das yāʾ haben?\nي', tr:{ru:'Какие два звука может обозначать yāʾ?\nي',en:'Which two sounds can yāʾ have?\nي'}, opts:['y (wie j in „ja“) oder langes ī','m oder n','h oder ḥ'], a:0, h:'arLetters7', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nDas hāʾ ist ein normales h wie in „Haus“.', tr:{ru:'Верно или неверно? Hāʾ – это обычное h, как в немецком слове «Haus».',en:'True or false? Hāʾ is a normal h as in “house”.'}, a:true, h:'arLetters7', pts:1},
  ]},

/* ================= WIEDERHOLUNG 1 · ALLE BUCHSTABEN ================= */
{ id:'ar5-mix1', grade:5, subject:'arabisch', icon:'🔁',
  title:{de:'Wiederholung: alle 28 Buchstaben',ru:'Повторение: все 28 букв',en:'Review: all 28 letters'},
  desc:{de:'Namen, Laute, Punkte und Einzelgänger – bunt gemischt',ru:'Названия, звуки, точки и буквы-одиночки – всё вперемешку',en:'Names, sounds, dots and loners – all mixed up'},
  qs:[
    {t:'order', q:'So beginnt das arabische Alphabet. Bringe die Buchstaben in die richtige Reihenfolge (alif zuerst).', tr:{ru:'Так начинается арабский алфавит. Расставь буквы по порядку (сначала alif).',en:'This is how the Arabic alphabet begins. Put the letters in the right order (alif first).'}, items:['ا','ب','ت','ث','ج'], h:'arLetters1', pts:2},
    {t:'mc', q:'Welcher dieser Buchstaben hat DREI Punkte?', tr:{ru:'У какой из этих букв ТРИ точки?',en:'Which of these letters has THREE dots?'}, opts:['ث','ت','ق','ي'], a:0, h:'arLetters1', pts:1},
    {t:'mc', q:'Welche zwei Buchstaben unterscheiden sich NUR durch einen Punkt?', tr:{ru:'Какие две буквы отличаются ТОЛЬКО точкой?',en:'Which two letters differ ONLY by a dot?'}, opts:['ḥāʾ und khāʾ','bāʾ und kāf','mīm und lām'], a:0, h:'arLetters2', pts:1},
    {t:'mc', q:'Welcher dieser Buchstaben ist KEIN Einzelgänger – er verbindet sich auch nach links?', tr:{ru:'Какая из этих букв НЕ одиночка – она соединяется и с буквой слева?',en:'Which of these letters is NOT a loner – it also joins to the left?'}, opts:['س','ا','ر','و'], a:0, h:'arLetters3', pts:1},
    {t:'num', q:'Wie viele Buchstaben verbinden sich NICHT nach links (die Einzelgänger, alif mitgezählt)?', tr:{ru:'Сколько букв НЕ соединяются с буквой слева (буквы-одиночки, считая alif)?',en:'How many letters do NOT join to the left (the loners, counting alif)?'}, a:6, h:'arLetters3', pts:1},
    {t:'mc', q:'Umschrift „sh“ – welcher Buchstabe ist gemeint?', tr:{ru:'Транскрипция «sh» – какая это буква?',en:'Transliteration “sh” – which letter is meant?'}, opts:['ش','س','ص','ث'], a:0, h:'arLetters4', pts:1},
    {t:'mc', q:'Umschrift „gh“ – welcher Buchstabe ist gemeint?', tr:{ru:'Транскрипция «gh» – какая это буква?',en:'Transliteration “gh” – which letter is meant?'}, opts:['غ','ع','خ','ق'], a:0, h:'arLetters5', pts:1},
    {t:'match', q:'Verbinde jeden hellen Laut mit seinem dunklen Partner.', tr:{ru:'Соедини каждый светлый звук с его тёмной парой.',en:'Match each light sound with its dark partner.'},
      pairs:[['sīn (s)','ṣād (ṣ)'],['tāʾ (t)','ṭāʾ (ṭ)'],['dāl (d)','ḍād (ḍ)'],['dhāl (dh)','ẓāʾ (ẓ)']], h:'arLetters5', pts:4},
    {t:'mc', q:'Mit welchem Buchstaben ENDET dieses Wort (kitāb = Buch)? Denk an die Leserichtung!\nكِتَاب', tr:{ru:'Какой буквой ЗАКАНЧИВАЕТСЯ это слово (kitāb = книга)? Вспомни, в какую сторону читают!\nكِتَاب',en:'Which letter does this word END with (kitāb = book)? Think of the reading direction!\nكِتَاب'}, opts:['bāʾ','kāf','tāʾ'], a:0, h:'arLetters6', pts:1},
    {t:'match', q:'Verbinde jeden Buchstaben mit seinem Namen.', tr:{ru:'Соедини каждую букву с её названием.',en:'Match each letter with its name.'},
      pairs:[['ج','jīm'],['ش','shīn'],['ع','ʿayn'],['ق','qāf'],['ن','nūn']], h:'arLetters7', pts:5},
    {t:'tf', q:'Richtig oder falsch?\nAm Wortanfang sehen bāʾ, tāʾ, thāʾ, nūn und yāʾ gleich aus – nur die Punkte sind verschieden.', tr:{ru:'Верно или неверно? В начале слова bāʾ, tāʾ, thāʾ, nūn и yāʾ выглядят одинаково – различаются только точки.',en:'True or false? At the start of a word bāʾ, tāʾ, thāʾ, nūn and yāʾ look the same – only the dots are different.'}, a:true, h:'arLetters7', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nمَدْرَسَة', tr:{ru:'Какое это слово?\nمَدْرَسَة',en:'Which word is this?\nمَدْرَسَة'}, opts:['madrasa (Schule)','madīna (Stadt)','dars (Unterrichtsstunde)'], a:0, h:'arLetters7', pts:1},
  ]},

/* ================= 9 · VOKALZEICHEN ================= */
{ id:'ar5-vowels', grade:5, subject:'arabisch', icon:'🎵',
  title:{de:'Vokalzeichen: ba, bi, bu, bā, bī, bū',ru:'Значки гласных: ba, bi, bu, bā, bī, bū',en:'Vowel marks: ba, bi, bu, bā, bī, bū'},
  desc:{de:'fatḥa, kasra, ḍamma, sukūn, shadda und die langen Vokale',ru:'fatḥa, kasra, ḍamma, sukūn, shadda и долгие гласные',en:'fatḥa, kasra, ḍamma, sukūn, shadda and the long vowels'},
  qs:[
    {t:'match', q:'Verbinde jede Silbe mit ihrer Umschrift.', tr:{ru:'Соедини каждый слог с его транскрипцией.',en:'Match each syllable with its transliteration.'},
      pairs:[['بَ','ba'],['بِ','bi'],['بُ','bu'],['بَا','bā'],['بُو','bū']], h:'arVowels', pts:5},
    {t:'mc', q:'Wie heißt das Zeichen für das kurze a – ein kleiner Strich ÜBER dem Buchstaben?', tr:{ru:'Как называется значок краткого a – чёрточка НАД буквой?',en:'What is the mark for short a called – a small stroke ABOVE the letter?'}, opts:['fatḥa','kasra','ḍamma','sukūn'], a:0, h:'arVowels', pts:1},
    {t:'mc', q:'Wo steht die kasra (kurzes i)?', tr:{ru:'Где стоит kasra (краткое i)?',en:'Where is the kasra (short i) written?'}, opts:['unter dem Buchstaben','über dem Buchstaben','hinter dem Buchstaben'], a:0, h:'arVowels', pts:1},
    {t:'mc', q:'Was bedeutet der kleine Kreis (sukūn) über einem Buchstaben?\nبْ', tr:{ru:'Что означает маленький кружок (sukūn) над буквой?\nبْ',en:'What does the small circle (sukūn) above a letter mean?\nبْ'}, opts:['Nach dem Buchstaben kommt KEIN Vokal.','Der Buchstabe wird doppelt gesprochen.','Der Vokal ist lang.'], a:0, h:'arVowels', pts:1},
    {t:'mc', q:'Was macht die shadda?\nبّ', tr:{ru:'Что делает shadda?\nبّ',en:'What does the shadda do?\nبّ'}, opts:['Der Buchstabe wird verdoppelt.','Der Buchstabe wird nicht gesprochen.','Es folgt ein langes ā.'], a:0, h:'arVowels', pts:1},
    {t:'mc', q:'Wie liest man das?\nتِي', tr:{ru:'Как это читается?\nتِي',en:'How do you read this?\nتِي'}, opts:['tī','ti','tā','tū'], a:0, h:'arVowels', pts:1},
    {t:'mc', q:'Wie liest man das?\nدَرْس', tr:{ru:'Как это читается?\nدَرْس',en:'How do you read this?\nدَرْس'}, opts:['dars','daras','dirs','dūrs'], a:0, h:'arVowels', pts:1},
    {t:'mc', q:'Welcher Buchstabe macht aus dem kurzen u ein langes ū?', tr:{ru:'Какая буква превращает краткое u в долгое ū?',en:'Which letter turns the short u into a long ū?'}, opts:['wāw','alif','yāʾ'], a:0, h:'arVowels', pts:1},
    {t:'text', q:'Schreibe in lateinischen Buchstaben, wie man diese Silbe liest:\nمَا', tr:{ru:'Напиши латинскими буквами, как читается этот слог:\nمَا',en:'Write in Latin letters how you read this syllable:\nمَا'}, a:['mā','ma','maa'], h:'arVowels', pts:1},
    {t:'mc', q:'jamal = Kamel, jamāl = Schönheit. Welches Wort ist jamāl (mit langem ā)?', tr:{ru:'jamal = верблюд, jamāl = красота. Какое слово – jamāl (с долгим ā)?',en:'jamal = camel, jamāl = beauty. Which word is jamāl (with a long ā)?'}, opts:['جَمَال','جَمَل','جُمَل'], a:0, h:'arVowels', pts:1},
  ]},

/* ================= 10 · VIER FORMEN ================= */
{ id:'ar5-forms', grade:5, subject:'arabisch', icon:'🔗',
  title:{de:'Die vier Formen & erste Wörter',ru:'Четыре формы буквы и первые слова',en:'The four shapes & first words'},
  desc:{de:'Allein, Anfang, Mitte, Ende – und ganze Wörter lesen',ru:'Отдельно, начало, середина, конец – и читаем целые слова',en:'Alone, start, middle, end – and reading whole words'},
  qs:[
    {t:'num', q:'Wie viele Formen kann ein arabischer Buchstabe höchstens haben (allein, Anfang, Mitte, Ende)?', tr:{ru:'Сколько форм может быть у арабской буквы самое большее (отдельно, начало, середина, конец)?',en:'How many shapes can an Arabic letter have at most (alone, start, middle, end)?'}, a:4, h:'arForms', pts:1},
    {t:'mc', q:'Welche Form hat das bāʾ am WortANFANG?', tr:{ru:'Какая форма у bāʾ в НАЧАЛЕ слова?',en:'Which shape does bāʾ have at the START of a word?'}, opts:['بـ','ـب','ـبـ'], a:0, h:'arForms', pts:1},
    {t:'mc', q:'Welche Form hat das ʿayn in der WortMITTE?', tr:{ru:'Какая форма у ʿayn в СЕРЕДИНЕ слова?',en:'Which shape does ʿayn have in the MIDDLE of a word?'}, opts:['ـعـ','عـ','ـع'], a:0, h:'arForms', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nبَيْت', tr:{ru:'Какое это слово?\nبَيْت',en:'Which word is this?\nبَيْت'}, opts:['bayt (Haus)','bint (Mädchen)','bāb (Tür)','kitāb (Buch)'], a:0, h:'arForms', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nوَلَد', tr:{ru:'Какое это слово?\nوَلَد',en:'Which word is this?\nوَلَد'}, opts:['walad (Junge)','bint (Mädchen)','dār (Heim)'], a:0, h:'arForms', pts:1},
    {t:'mc', q:'„Mädchen, Tochter“ heißt bint. Wie schreibt man das Wort?', tr:{ru:'«Девочка, дочь» – это bint. Как пишется это слово?',en:'“Girl, daughter” is bint. How do you write the word?'}, opts:['بِنْت','بَيْت','بَاب'], a:0, h:'arForms', pts:1},
    {t:'mc', q:'Warum ist in diesem Wort (bāb = Tür) eine Lücke vor dem letzten Buchstaben?\nبَاب', tr:{ru:'Почему в этом слове (bāb = дверь) перед последней буквой разрыв?\nبَاب',en:'Why is there a gap before the last letter in this word (bāb = door)?\nبَاب'}, opts:['Weil sich das alif nicht nach links verbindet.','Weil dort ein neues Wort beginnt.','Weil ein Punkt fehlt.'], a:0, h:'arForms', pts:1},
    {t:'order', q:'Aus welchen Buchstaben besteht dieses Wort (kitāb = Buch)? Ordne sie vom ERSTEN (ganz rechts) bis zum LETZTEN.\nكِتَاب', tr:{ru:'Из каких букв состоит это слово (kitāb = книга)? Расставь их от ПЕРВОЙ (справа) до ПОСЛЕДНЕЙ.\nكِتَاب',en:'Which letters make up this word (kitāb = book)? Put them in order from the FIRST (far right) to the LAST.\nكِتَاب'}, items:['kāf','tāʾ','alif','bāʾ'], h:'arForms', pts:2},
    {t:'tf', q:'Richtig oder falsch?\nDie Punkte eines Buchstabens bleiben in allen vier Formen gleich.', tr:{ru:'Верно или неверно? Точки буквы остаются одинаковыми во всех четырёх формах.',en:'True or false? The dots of a letter stay the same in all four shapes.'}, a:true, h:'arForms', pts:1},
    {t:'match', q:'Lies die Wörter und verbinde sie mit der Bedeutung.', tr:{ru:'Прочитай слова и соедини их со значением.',en:'Read the words and match them with their meaning.'},
      pairs:[['بَيْت','Haus'],['بِنْت','Mädchen'],['وَلَد','Junge'],['كِتَاب','Buch'],['بَاب','Tür']], h:'arForms', pts:5},
  ]},

/* ================= 11 · BEGRÜSSUNGEN ================= */
{ id:'ar5-greet', grade:5, subject:'arabisch', icon:'👋',
  title:{de:'Begrüßungen und höfliche Wörter',ru:'Приветствия и вежливые слова',en:'Greetings and polite words'},
  desc:{de:'marḥaban, shukran, ṣabāḥ al-khayr – und wie Papa es sagt',ru:'marḥaban, shukran, ṣabāḥ al-khayr – и как это говорит папа',en:'marḥaban, shukran, ṣabāḥ al-khayr – and how Dad says it'},
  qs:[
    {t:'mc', q:'Was bedeutet dieses Wort?\nشُكْرًا (shukran)', tr:{ru:'Что означает это слово?\nشُكْرًا (shukran)',en:'What does this word mean?\nشُكْرًا (shukran)'}, opts:['Danke','Hallo','Auf Wiedersehen','Guten Morgen'], a:0, h:'arGreet', pts:1},
    {t:'mc', q:'Wie sagt man „Guten Morgen“?', tr:{ru:'Как сказать «доброе утро»?',en:'How do you say “good morning”?'}, opts:['ṣabāḥ al-khayr','masāʾ al-khayr','maʿ as-salāma','ahlan wa sahlan'], a:0, h:'arGreet', pts:1},
    {t:'mc', q:'Jemand sagt „ṣabāḥ al-khayr“ zu dir. Was antwortest du?', tr:{ru:'Тебе говорят «ṣabāḥ al-khayr». Что ты ответишь?',en:'Someone says “ṣabāḥ al-khayr” to you. What do you answer?'}, opts:['ṣabāḥ an-nūr','shukran','maʿ as-salāma'], a:0, h:'arGreet', pts:1},
    {t:'mc', q:'Papa fragt Timur auf Libanesisch, wie es ihm geht. Was sagt er?', tr:{ru:'Папа спрашивает Тимура по-ливански, как у него дела. Что он говорит?',en:'Dad asks Timur in Lebanese how he is. What does he say?'}, opts:['kīfak?','kīfik?','yalla!'], a:0, h:'arGreet', pts:1},
    {t:'mc', q:'Und wie fragt Papa Mila (ein Mädchen)?', tr:{ru:'А как папа спросит Милу (девочку)?',en:'And how does Dad ask Mila (a girl)?'}, opts:['kīfik?','kīfak?','naʿam?'], a:0, h:'arGreet', pts:1},
    {t:'match', q:'Verbinde das arabische Wort mit der Bedeutung.', tr:{ru:'Соедини арабское слово со значением.',en:'Match the Arabic word with its meaning.'},
      pairs:[['marḥaban','Hallo'],['shukran','Danke'],['naʿam','ja'],['lā','nein'],['maʿ as-salāma','Auf Wiedersehen']], h:'arGreet', pts:5},
    {t:'mc', q:'Was bedeutet „yalla“?', tr:{ru:'Что значит «yalla»?',en:'What does “yalla” mean?'}, opts:['Los! Komm!','Gute Nacht','Entschuldigung'], a:0, h:'arGreet', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nمَرْحَبًا', tr:{ru:'Какое это слово?\nمَرْحَبًا',en:'Which word is this?\nمَرْحَبًا'}, opts:['marḥaban (Hallo)','shukran (Danke)','naʿam (ja)'], a:0, h:'arGreet', pts:1},
    {t:'text', q:'Schreibe in lateinischen Buchstaben: Wie sagt man „Danke“ auf Arabisch?', tr:{ru:'Напиши латинскими буквами: как по-арабски «спасибо»?',en:'Write in Latin letters: how do you say “thank you” in Arabic?'}, a:['shukran','schukran','šukran','shokran','schokran','sukran','shoukran','chukran'], h:'arGreet', pts:1},
    {t:'mc', q:'Was antwortet man auf „as-salāmu ʿalaykum“?', tr:{ru:'Что отвечают на «as-salāmu ʿalaykum»?',en:'What do you answer to “as-salāmu ʿalaykum”?'}, opts:['wa ʿalaykum as-salām','ṣabāḥ an-nūr','ahlan wa sahlan'], a:0, h:'arGreet', pts:1},
  ]},

/* ================= 12 · ZAHLEN ================= */
{ id:'ar5-numbers', grade:5, subject:'arabisch', icon:'🔢',
  title:{de:'Zahlen 0–10 und arabische Ziffern',ru:'Числа 0–10 и арабские цифры',en:'Numbers 0–10 and Arabic digits'},
  desc:{de:'Ziffern erkennen, Zahlwörter verstehen',ru:'Узнаём цифры и понимаем числительные',en:'Recognising digits, understanding number words'},
  qs:[
    {t:'match', q:'Verbinde die arabische Ziffer mit unserer Ziffer.', tr:{ru:'Соедини арабскую цифру с нашей цифрой.',en:'Match the Arabic digit with our digit.'},
      pairs:[['١','1'],['٢','2'],['٣','3'],['٤','4'],['٥','5']], h:'arNumbers', pts:5},
    {t:'match', q:'Verbinde die arabische Ziffer mit unserer Ziffer.', tr:{ru:'Соедини арабскую цифру с нашей цифрой.',en:'Match the Arabic digit with our digit.'},
      pairs:[['٦','6'],['٧','7'],['٨','8'],['٩','9'],['٠','0']], h:'arNumbers', pts:5},
    {t:'num', q:'Welche Zahl ist das? Schreibe sie mit unseren Ziffern.\n٦٥', tr:{ru:'Какое это число? Запиши его нашими цифрами.\n٦٥',en:'Which number is this? Write it with our digits.\n٦٥'}, a:65, h:'arNumbers', pts:1},
    {t:'num', q:'Welches Jahr ist das? Schreibe es mit unseren Ziffern.\n٢٠٢٦', tr:{ru:'Какой это год? Запиши его нашими цифрами.\n٢٠٢٦',en:'Which year is this? Write it with our digits.\n٢٠٢٦'}, a:2026, h:'arNumbers', pts:1},
    {t:'mc', q:'Welche Zahl ist das?\nخَمْسَة (khamsa)', tr:{ru:'Какое это число?\nخَمْسَة (khamsa)',en:'Which number is this?\nخَمْسَة (khamsa)'}, opts:['5','4','6','7'], a:0, h:'arNumbers', pts:1},
    {t:'mc', q:'Wie heißt die Zahl 3 auf Arabisch?', tr:{ru:'Как по-арабски число 3?',en:'What is the number 3 in Arabic?'}, opts:['thalātha','arbaʿa','thamāniya','sitta'], a:0, h:'arNumbers', pts:1},
    {t:'match', q:'Verbinde das Zahlwort mit der Zahl.', tr:{ru:'Соедини числительное с числом.',en:'Match the number word with the number.'},
      pairs:[['wāḥid','1'],['ithnān','2'],['sabʿa','7'],['tisʿa','9'],['ʿashara','10']], h:'arNumbers', pts:5},
    {t:'order', q:'Zähle von 1 bis 5: Bringe die Zahlwörter in die richtige Reihenfolge.', tr:{ru:'Сосчитай от 1 до 5: расставь числительные по порядку.',en:'Count from 1 to 5: put the number words in the right order.'}, items:['wāḥid','ithnān','thalātha','arbaʿa','khamsa'], h:'arNumbers', pts:2},
    {t:'mc', q:'Welche arabische Ziffer sieht aus wie unsere 0, bedeutet aber 5?', tr:{ru:'Какая арабская цифра похожа на наш 0, но означает 5?',en:'Which Arabic digit looks like our 0 but means 5?'}, opts:['٥','٠','٦','٩'], a:0, h:'arNumbers', pts:1},
    {t:'text', q:'Schreibe in lateinischen Buchstaben: Wie heißt die Zahl 0 auf Arabisch? (Tipp: Unser Wort „Ziffer“ kommt davon.)', tr:{ru:'Напиши латинскими буквами: как по-арабски число 0? (Подсказка: от него произошло слово «цифра».)',en:'Write in Latin letters: what is the number 0 in Arabic? (Hint: the word “cipher” comes from it.)'}, a:['ṣifr','sifr','ssifr','siffr'], h:'arNumbers', pts:1},
  ]},

/* ================= 13 · FAMILIE ================= */
{ id:'ar5-family', grade:5, subject:'arabisch', icon:'👨‍👩‍👧‍👦',
  title:{de:'Familie, ich & du, mein & dein',ru:'Семья, я и ты, мой и твой',en:'Family, I & you, my & your'},
  desc:{de:'ab, umm, akh, ukht – und Sätze wie „ismī Timur“',ru:'ab, umm, akh, ukht – и фразы вроде «ismī Timur»',en:'ab, umm, akh, ukht – and sentences like “ismī Timur”'},
  qs:[
    {t:'match', q:'Verbinde das Familienwort mit der Bedeutung.', tr:{ru:'Соедини слово о семье со значением.',en:'Match the family word with its meaning.'},
      pairs:[['أَب (ab)','Vater'],['أُمّ (umm)','Mutter'],['أَخ (akh)','Bruder'],['أُخْت (ukht)','Schwester']], h:'arFamily', pts:4},
    {t:'match', q:'Verbinde das Pronomen mit der Bedeutung.', tr:{ru:'Соедини местоимение со значением.',en:'Match the pronoun with its meaning.'},
      pairs:[['anā','ich'],['anta','du (zu einem Jungen)'],['anti','du (zu einem Mädchen)'],['huwa','er'],['hiya','sie']], h:'arFamily', pts:5},
    {t:'mc', q:'Was bedeutet dieser Satz?\nاِسْمِي تِيمُور (ismī Tīmūr)', tr:{ru:'Что означает это предложение?\nاِسْمِي تِيمُور (ismī Tīmūr)',en:'What does this sentence mean?\nاِسْمِي تِيمُور (ismī Tīmūr)'}, opts:['Ich heiße Timur.','Das ist Timur.','Wo ist Timur?'], a:0, h:'arFamily', pts:1},
    {t:'mc', q:'Timur zeigt auf Ali und sagt: „Das ist mein Vater.“ Wie heißt das auf Arabisch?', tr:{ru:'Тимур показывает на Али и говорит: «Это мой отец». Как это по-арабски?',en:'Timur points at Ali and says: “This is my father.” How do you say that in Arabic?'}, opts:['hādhā abī','hādhā akhī','hādhihi ummī'], a:0, h:'arFamily', pts:1},
    {t:'mc', q:'Was bedeutet die Endung -ī, zum Beispiel in kitābī?\nكِتَابِي', tr:{ru:'Что означает окончание -ī, например в kitābī?\nكِتَابِي',en:'What does the ending -ī mean, for example in kitābī?\nكِتَابِي'}, opts:['mein','dein','sein'], a:0, h:'arFamily', pts:1},
    {t:'mc', q:'Papa fragt Mila auf Libanesisch nach ihrem Namen. Welche Form passt für ein Mädchen?', tr:{ru:'Папа по-ливански спрашивает у Милы, как её зовут. Какая форма подходит для девочки?',en:'Dad asks Mila for her name in Lebanese. Which form is right for a girl?'}, opts:['shū ismik?','shū ismak?','shū ismī?'], a:0, h:'arFamily', pts:1},
    {t:'mc', q:'Mila ist Timurs Schwester. Wie sagt Timur „meine Schwester“?', tr:{ru:'Мила – сестра Тимура. Как Тимур скажет «моя сестра»?',en:'Mila is Timur’s sister. How does Timur say “my sister”?'}, opts:['ukhtī','akhī','ummī','abī'], a:0, h:'arFamily', pts:1},
    {t:'text', q:'Schreibe in lateinischen Buchstaben: Wie heißt „ich“ auf Arabisch?', tr:{ru:'Напиши латинскими буквами: как по-арабски «я»?',en:'Write in Latin letters: what is “I” in Arabic?'}, a:['anā','ana','anaa','ʾanā'], h:'arFamily', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nIm Satz „hādhā abī“ (Das ist mein Vater) gibt es kein eigenes Wort für „ist“.', tr:{ru:'Верно или неверно? В предложении «hādhā abī» (Это мой отец) нет отдельного слова «есть».',en:'True or false? In the sentence “hādhā abī” (This is my father) there is no separate word for “is”.'}, a:true, h:'arFamily', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nأُمِّي', tr:{ru:'Какое это слово?\nأُمِّي',en:'Which word is this?\nأُمِّي'}, opts:['ummī (meine Mutter)','abī (mein Vater)','ukhtī (meine Schwester)'], a:0, h:'arFamily', pts:1},
  ]},

/* ================= 14 · ERSTE WÖRTER ================= */
{ id:'ar5-words', grade:5, subject:'arabisch', icon:'📚',
  title:{de:'Erste Wörter und der Artikel al-',ru:'Первые слова и артикль al-',en:'First words and the article al-'},
  desc:{de:'Farben, Essen, Schule – und Sonnen- und Mondbuchstaben',ru:'Цвета, еда, школа – а ещё солнечные и лунные буквы',en:'Colours, food, school – and sun and moon letters'},
  qs:[
    {t:'match', q:'Verbinde die Farbe mit der Bedeutung.', tr:{ru:'Соедини цвет со значением.',en:'Match the colour with its meaning.'},
      pairs:[['aḥmar','rot'],['azraq','blau'],['akhḍar','grün'],['aṣfar','gelb'],['aswad','schwarz']], h:'arWords', pts:5},
    {t:'match', q:'Essen und Trinken: Verbinde das Wort mit der Bedeutung.', tr:{ru:'Еда и напитки: соедини слово со значением.',en:'Food and drink: match the word with its meaning.'},
      pairs:[['خُبْز (khubz)','Brot'],['مَاء (māʾ)','Wasser'],['حَلِيب (ḥalīb)','Milch'],['تُفَّاح (tuffāḥ)','Äpfel']], h:'arWords', pts:4},
    {t:'match', q:'Schule: Lies die Wörter und verbinde sie mit der Bedeutung.', tr:{ru:'Школа: прочитай слова и соедини их со значением.',en:'School: read the words and match them with their meaning.'},
      pairs:[['كِتَاب','Buch'],['قَلَم','Stift'],['دَفْتَر','Heft'],['مَدْرَسَة','Schule']], h:'arWords', pts:4},
    {t:'mc', q:'Was bedeutet der Artikel al-?', tr:{ru:'Что означает артикль al-?',en:'What does the article al- mean?'}, opts:['der, die, das','ein, eine','mein, meine'], a:0, h:'arWords', pts:1},
    {t:'mc', q:'shams = Sonne. Shīn ist ein Sonnenbuchstabe. Wie spricht man „die Sonne“?', tr:{ru:'shams = солнце. Shīn – солнечная буква. Как произносится «солнце» с артиклем?',en:'shams = sun. Shīn is a sun letter. How do you say “the sun”?'}, opts:['ash-shams','al-shams','sha-shams'], a:0, h:'arWords', pts:1},
    {t:'mc', q:'qamar = Mond. Qāf ist ein Mondbuchstabe. Wie spricht man „der Mond“?', tr:{ru:'qamar = луна. Qāf – лунная буква. Как произносится «луна» с артиклем?',en:'qamar = moon. Qāf is a moon letter. How do you say “the moon”?'}, opts:['al-qamar','aq-qamar','a-qamar'], a:0, h:'arWords', pts:1},
    {t:'mc', q:'dars = Unterrichtsstunde. Dāl ist ein Sonnenbuchstabe. Wie spricht man „die Stunde“?', tr:{ru:'dars = урок. Dāl – солнечная буква. Как произносится «урок» с артиклем?',en:'dars = lesson. Dāl is a sun letter. How do you say “the lesson”?'}, opts:['ad-dars','al-dars','dars-al'], a:0, h:'arWords', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nBei Sonnenbuchstaben spricht man das l von al- nicht – dafür wird der erste Buchstabe des Wortes verdoppelt.', tr:{ru:'Верно или неверно? Перед солнечными буквами звук l в al- не произносится – зато первая буква слова удваивается.',en:'True or false? With sun letters the l of al- is not spoken – instead the first letter of the word is doubled.'}, a:true, h:'arWords', pts:1},
    {t:'mc', q:'Welches Wort ist das?\nقَلَم', tr:{ru:'Какое это слово?\nقَلَم',en:'Which word is this?\nقَلَم'}, opts:['qalam (Stift)','qalb (Herz)','kalb (Hund)','qamar (Mond)'], a:0, h:'arWords', pts:1},
    {t:'mc', q:'Welche Farbe ist das?\nأَبْيَض (abyaḍ)', tr:{ru:'Какой это цвет?\nأَبْيَض (abyaḍ)',en:'Which colour is this?\nأَبْيَض (abyaḍ)'}, opts:['weiß','schwarz','rot','grün'], a:0, h:'arWords', pts:1},
  ]},

/* ================= WIEDERHOLUNG 2 · ALLES ================= */
{ id:'ar5-mix2', grade:5, subject:'arabisch', icon:'🏆',
  title:{de:'Großer Mix: Lesen, Grüßen, Zählen, Familie',ru:'Большой микс: чтение, приветствия, счёт, семья',en:'Big mix: reading, greeting, counting, family'},
  desc:{de:'Alles aus dem Arabisch-Kurs in einem Test',ru:'Всё из курса арабского в одном тесте',en:'Everything from the Arabic course in one test'},
  qs:[
    {t:'mc', q:'Du schlägst ein arabisches Buch auf. Wo beginnt die erste Zeile?', tr:{ru:'Ты открываешь арабскую книгу. Где начинается первая строка?',en:'You open an Arabic book. Where does the first line begin?'}, opts:['oben rechts','oben links','unten links'], a:0, h:'arIntro', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nLibanesisch und Hocharabisch sind genau gleich – es gibt keine Unterschiede.', tr:{ru:'Верно или неверно? Ливанский и литературный арабский совершенно одинаковы – различий нет.',en:'True or false? Lebanese and Standard Arabic are exactly the same – there are no differences.'}, a:false, h:'arIntro', pts:1},
    {t:'mc', q:'Wie liest man das?\nبُو', tr:{ru:'Как это читается?\nبُو',en:'How do you read this?\nبُو'}, opts:['bū','bu','bā','bī'], a:0, h:'arVowels', pts:1},
    {t:'mc', q:'Wie liest man dieses Wort (es bedeutet „Zucker“)?\nسُكَّر', tr:{ru:'Как читается это слово (оно значит «сахар»)?\nسُكَّر',en:'How do you read this word (it means “sugar”)?\nسُكَّر'}, opts:['sukkar','sukar','sākir'], a:0, h:'arVowels', pts:1},
    {t:'mc', q:'Welches Wort bedeutet „Tür“?', tr:{ru:'Какое слово означает «дверь»?',en:'Which word means “door”?'}, opts:['بَاب','بَيْت','بِنْت','كِتَاب'], a:0, h:'arForms', pts:1},
    {t:'mc', q:'Es ist Abend. Wie grüßt du?', tr:{ru:'Сейчас вечер. Как ты поздороваешься?',en:'It is evening. How do you greet someone?'}, opts:['masāʾ al-khayr','ṣabāḥ al-khayr','ṣabāḥ an-nūr'], a:0, h:'arGreet', pts:1},
    {t:'mc', q:'Jemand sagt „shukran“ zu dir. Was antwortest du?', tr:{ru:'Тебе говорят «shukran». Что ты ответишь?',en:'Someone says “shukran” to you. What do you answer?'}, opts:['ʿafwan','naʿam','marḥaban'], a:0, h:'arGreet', pts:1},
    {t:'num', q:'Welche Zahl ist das? Schreibe sie mit unseren Ziffern.\n٣٨', tr:{ru:'Какое это число? Запиши его нашими цифрами.\n٣٨',en:'Which number is this? Write it with our digits.\n٣٨'}, a:38, h:'arNumbers', pts:1},
    {t:'mc', q:'Wie viele Finger hat eine Hand? Wähle das arabische Zahlwort.', tr:{ru:'Сколько пальцев на одной руке? Выбери арабское числительное.',en:'How many fingers are on one hand? Choose the Arabic number word.'}, opts:['khamsa','sitta','arbaʿa','ʿashara'], a:0, h:'arNumbers', pts:1},
    {t:'mc', q:'Was bedeutet dieser Satz?\nهُوَ أَخِي (huwa akhī)', tr:{ru:'Что означает это предложение?\nهُوَ أَخِي (huwa akhī)',en:'What does this sentence mean?\nهُوَ أَخِي (huwa akhī)'}, opts:['Er ist mein Bruder.','Sie ist meine Schwester.','Ich bin dein Bruder.'], a:0, h:'arFamily', pts:1},
    {t:'mc', q:'Welches Wort beginnt mit einem Sonnenbuchstaben (das l von al- wird NICHT gesprochen)?', tr:{ru:'Какое слово начинается с солнечной буквы (звук l в al- НЕ произносится)?',en:'Which word starts with a sun letter (the l of al- is NOT spoken)?'}, opts:['shams (Sonne)','qamar (Mond)','kitāb (Buch)','bāb (Tür)'], a:0, h:'arWords', pts:1},
    {t:'match', q:'Lies die Wörter und verbinde sie mit der Bedeutung.', tr:{ru:'Прочитай слова и соедини их со значением.',en:'Read the words and match them with their meaning.'},
      pairs:[['شُكْرًا','Danke'],['مَاء','Wasser'],['أَحْمَر','rot'],['قَلَم','Stift']], h:'arWords', pts:4},
  ]},
]);

/* Videos – alle IDs per oEmbed geprüft (Titel + Kanal stimmen) */
Object.assign(VIDEOS, {
  arIntro:{
    de:[['Arabisches Alphabet [01] – Arabisch lernen für Anfänger (Arabicto)','https://www.youtube.com/watch?v=dguLPD6zaF0'],
        ['Arabisch schreiben lernen – ganz einfach! (Amor Ben Hamida)','https://www.youtube.com/watch?v=kQB3J5RKDf4'],
        ['Lerne das arabische Alphabet – Alif Ba Ta für Kinder (NooniToons)','https://www.youtube.com/watch?v=3nZnJta8sLY']],
    ru:[['Арабский алфавит. Арабский язык для начинающих (Арабский язык – без границ)','https://www.youtube.com/watch?v=C7V2KN7JPeU']] },
  arLetters1:{ de:[['Alphabet Teil 1 (ب ت ث ن ي) – Arabisch lernen mit Marah','https://www.youtube.com/watch?v=OHiNPi08lEc']] },
  arLetters2:{ de:[['Alphabet Teil 3 (ج ح خ م) – Arabisch lernen mit Marah','https://www.youtube.com/watch?v=w50tNO9yNhg']] },
  arLetters3:{ de:[['Alphabet Teil 2 (ا د ذ ر ز و) – Arabisch lernen mit Marah','https://www.youtube.com/watch?v=wnIBV2SJIcc']] },
  arLetters4:{ de:[['Alphabet Teil 4 (س ش ص ض) – Arabisch lernen mit Marah','https://www.youtube.com/watch?v=BSeX8f2eKtY']] },
  arLetters5:{ de:[['Alphabet Teil 5 (ع غ) – Arabisch lernen mit Marah','https://www.youtube.com/watch?v=XSrC1XTAt8A'],
                   ['Alphabet Teil 7 (ط ظ ه) – Arabisch lernen mit Marah','https://www.youtube.com/watch?v=ZJLqDyBYkJY']] },
  arLetters6:{ de:[['Alphabet Teil 6 (ف ق ك ل) – Arabisch lernen mit Marah','https://www.youtube.com/watch?v=Y-wxUPIAv9U']] },
  arLetters7:{ de:[['Sonderzeichen (ة ى ء) – Arabisch lernen mit Marah','https://www.youtube.com/watch?v=Y6heuSHUVro'],
                   ['Alphabet Teil 1 (mit ن und ي) – Arabisch lernen mit Marah','https://www.youtube.com/watch?v=OHiNPi08lEc'],
                   ['Alphabet Teil 3 (mit م) – Arabisch lernen mit Marah','https://www.youtube.com/watch?v=w50tNO9yNhg']] },
  arVowels:{ de:[['Vokale und Vokalzeichen – Arabisch lernen mit Marah','https://www.youtube.com/watch?v=cHAbv6NvJoM'],
                 ['Die Vokale fatḥa, ḍamma und kasra (ALGAZEL)','https://www.youtube.com/watch?v=CE6n5mPRads'],
                 ['Lange Vokale und Dehnungsbuchstaben (ALGAZEL)','https://www.youtube.com/watch?v=IxaX-P0xcW4']] },
  arForms:{ de:[['Arabisch lernen – Arabische Buchstaben ändern ihre Form (Learning With Eman)','https://www.youtube.com/watch?v=M0awygRqI0g'],
                ['Arabische Buchstaben am Anfang, in der Mitte und am Ende schreiben (Arabic 101)','https://www.youtube.com/watch?v=RFj7MC_rbMc'],
                ['The Arabic alphabet – beginning, middle and end (Seven Ball)','https://www.youtube.com/watch?v=hf5n_oHUqU4']] },
  arGreet:{ de:[['Arabisch für Deutsche (2) – Begrüßungen und Antworten (Arabische Straße)','https://www.youtube.com/watch?v=RY11s9dMb0U'],
                ['Begrüßung und Verabschiedung auf Arabisch, Umgangssprache (Marah)','https://www.youtube.com/watch?v=49BRhvk66fI'],
                ['Arabisch für die Kita Teil 1: Begrüßung (Stiftung Kinder forschen)','https://www.youtube.com/watch?v=qxANGtuI7ek']] },
  arNumbers:{ de:[['Arabisch für Deutsche (15) – Die Zahlen 0–10 (Arabische Straße)','https://www.youtube.com/watch?v=ZH181lPbeps'],
                  ['Arabische Zahlen 0–10 – Arabisch lernen (Wüstensohn)','https://www.youtube.com/watch?v=pAN_D-nTlp4']] },
  arFamily:{ de:[['Familienmitglieder auf Arabisch (Learn Arabic with Miftahul Ilm)','https://www.youtube.com/watch?v=jUzbjy1iZ0I'],
                 ['Mini-Lektion Familie, Deutsch–Arabisch (Niuvox)','https://www.youtube.com/watch?v=2wCzi1cYPvk'],
                 ['Die Vorstellung auf Arabisch, Umgangssprache (Marah)','https://www.youtube.com/watch?v=aVZYGQ8qdIE']] },
  arWords:{ de:[['Der bestimmte Artikel „al“ – Arabisch für Anfänger #1 (ALGAZEL)','https://www.youtube.com/watch?v=g0zTt9U6oiw'],
                ['Sonnen- & Mondbuchstaben – Arabisch für Anfänger #2 (ALGAZEL)','https://www.youtube.com/watch?v=0bE9wjT0U40'],
                ['Farben auf Arabisch: weiß, schwarz, gelb, rot, grün, blau (Orient Academy)','https://www.youtube.com/watch?v=4olFbhGWvRU']] },
});

