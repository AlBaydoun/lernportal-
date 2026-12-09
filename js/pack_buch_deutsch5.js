/* pack: his real German book – Klartext 5, Differenzierende Ausgabe 2022 für Nordrhein-Westfalen (Westermann,
   ISBN 978-3-14-126425-8). Chapter titles and page ranges are taken from the publisher's own table of contents (see src).
   Everything else – lesson texts, reading texts, questions, coach steps – is written for this site and is NOT from the book.
   New lessons (prefix kt) fill the gaps between the book's chapters and the existing class-5 lessons. */
addBook({
  id:'klartext5', subject:'german', grade:5,
  title:'Klartext 5', pub:'Westermann', ed:'Differenzierende Ausgabe NRW (2022)',
  color:['#6a4c93','#8a8f3c'],
  unitWord:'chapter',
  src:'https://c.wgr.de/f/emailing/files/126425_inhalt_22643.pdf',
  chapters:[
    {n:1, pages:'8–37', title:{de:'Gemeinsam Schule gestalten', ru:'Вместе создаём школу'},
      lessons:['dxBrief','ktDiskussion']},
    {n:2, pages:'38–63', title:{de:'Auf Spurensuche', ru:'По следам'},
      lessons:['dxBericht','dxAdverbial','dxAehnlich']},
    {n:3, pages:'64–93', title:{de:'Von einem, der auszog, …', ru:'О том, кто отправился в путь…'},
      lessons:['dxMaerchen','dxFabel','dxSatzarten','dxPraetPerf']},
    {n:4, pages:'94–125', title:{de:'Ab ins Beet!', ru:'Марш на грядку!'},
      lessons:['dxBeschreibung','dxWortbildung','ktSachtext','dxVokale']},
    {n:5, pages:'126–151', title:{de:'Zauberschule Hokuspokus', ru:'Школа волшебства «Фокус-покус»'},
      lessons:['dxErzaehlung','dxWoertlRede','synonyme']},
    {n:6, pages:'152–177', title:{de:'Zu Lande, zu Wasser und in der Luft', ru:'На суше, на воде и в воздухе'},
      lessons:['ktInfoTexte','grossklein','dxNominal']},
    {n:7, pages:'178–211', title:{de:'Gespenster-Lesenacht', ru:'Ночь чтения с привидениями'},
      lessons:['dxGedicht','ktErzaehltext']},
    {n:8, pages:'212–235', title:{de:'Ein Outdoor-Wochenende', ru:'Выходные на природе'},
      lessons:['ktAnleitung','dxWoerterbuch']},
    {n:9, pages:'236–273', title:{de:'Sprache untersuchen', ru:'Исследуем язык'},
      lessons:['dxArtikel','dxFaelle','dxPronomen','dxSteigerung','dxSatzkern','dxObjekte','dxPraep','wortfamilie','ktUeberarbeiten']},
    {n:10, pages:'274–307', title:{de:'Richtig schreiben', ru:'Пишем правильно'},
      lessons:['dxSLaute','kommas','dxNebensatz','dxDasDass']},
  ],
});

/* =====================================================================
   1) ktDiskussion – Kapitel 1: Gesprächsregeln & fair diskutieren
   ===================================================================== */
Object.assign(HELP, {
ktDiskussion:{
de:`🗣️ Gesprächsregeln und fair diskutieren
In einer DISKUSSION reden mehrere über EINE Frage, zum Beispiel: „Wie gestalten wir unsere Klassentür?“ Das Ziel ist nicht zu gewinnen, sondern gemeinsam eine gute Lösung zu finden.

📋 Die 5 wichtigsten Gesprächsregeln:
1. Ich melde mich und warte, bis ich dran bin.
2. Ich lasse andere ausreden.
3. Ich höre zu und schaue den Sprecher an.
4. Ich bleibe beim Thema.
5. Ich bleibe freundlich – keine Beleidigungen, niemand wird ausgelacht.

💬 So sagst du deine Meinung:
MEINUNG + BEGRÜNDUNG: „Ich bin für ein Tierplakat, WEIL alle in der Klasse Tiere mögen.“
Verknüpfungswörter für Gründe: weil, denn, da, deshalb.
⚠️ Nach „weil“ steht das Verb am ENDE: …, weil es lustig IST. Nach „denn“ bleibt es an zweiter Stelle: …, denn es IST lustig. Vor weil und denn steht ein Komma.

🔗 Auf andere eingehen:
• zustimmen: „Ich sehe das wie Mia, weil …“
• höflich widersprechen: „Ich sehe das anders, denn …“ (nicht: „Das ist Quatsch!“)
• nachfragen: „Wie meinst du das genau?“

🧭 Die GESPRÄCHSLEITUNG ruft der Reihe nach auf, achtet auf die Regeln und fasst am Ende zusammen.
🤝 Am Schluss steht ein Ergebnis: eine ABSTIMMUNG (die Mehrheit entscheidet) oder ein KOMPROMISS (jede Seite gibt ein bisschen nach).

⚠️ Typische Fehler: dazwischenrufen · nur behaupten, ohne Grund · über die Person schimpfen statt über die Idee reden · „weil es ist lustig“ (Verb falsch gestellt).

💡 Merke: Hart in der Sache, freundlich zum Menschen. Sprich über die IDEE, nicht über die PERSON.`,
ru:`🗣️ Правила разговора и честная дискуссия
В дискуссии (Diskussion) несколько человек обсуждают ОДИН вопрос, например: «Как мы оформим дверь нашего класса?» Цель – не победить, а вместе найти хорошее решение.

📋 5 главных правил разговора (Gesprächsregeln):
1. Я поднимаю руку и жду своей очереди (sich melden).
2. Я даю другим договорить (ausreden lassen).
3. Я слушаю и смотрю на говорящего.
4. Я не ухожу от темы (beim Thema bleiben).
5. Я остаюсь вежливым – никаких оскорблений, никого не высмеиваем.

💬 Как высказать мнение:
МНЕНИЕ (Meinung) + ОБОСНОВАНИЕ (Begründung): „Ich bin für ein Tierplakat, WEIL alle in der Klasse Tiere mögen.“
Слова-связки для причин: weil, denn, da, deshalb.
⚠️ После „weil“ глагол стоит в КОНЦЕ: …, weil es lustig IST. После „denn“ он остаётся на втором месте: …, denn es IST lustig. Перед weil и denn ставится запятая.

🔗 Как отвечать другим:
• согласиться (zustimmen): „Ich sehe das wie Mia, weil …“
• вежливо возразить (widersprechen): „Ich sehe das anders, denn …“ (а не: „Das ist Quatsch!“)
• переспросить (nachfragen): „Wie meinst du das genau?“

🧭 Ведущий (Gesprächsleitung) даёт слово по очереди, следит за правилами и в конце подводит итог.
🤝 В конце нужен результат: голосование (Abstimmung – решает большинство) или компромисс (Kompromiss – каждая сторона немного уступает).

⚠️ Типичные ошибки: выкрикивать с места · только утверждать, без причины · ругать человека вместо того, чтобы говорить об идее · „weil es ist lustig“ (глагол не на своём месте).

💡 Запомни: твёрдо по делу, по-доброму к человеку. Говори об ИДЕЕ, а не о ЧЕЛОВЕКЕ.`,
en:`🗣️ Rules for talking and discussing fairly
In a DISCUSSION several people talk about ONE question, for example: “How shall we decorate our classroom door?” The goal is not to win but to find a good solution together.

📋 The 5 most important rules (Gesprächsregeln):
1. I put my hand up and wait for my turn.
2. I let others finish (ausreden lassen).
3. I listen and look at the speaker.
4. I stay on the topic.
5. I stay friendly – no insults, nobody is laughed at.

💬 How to give your opinion:
OPINION (Meinung) + REASON (Begründung): „Ich bin für ein Tierplakat, WEIL alle in der Klasse Tiere mögen.“
Linking words for reasons: weil, denn, da, deshalb.
⚠️ After „weil“ the verb goes to the END: …, weil es lustig IST. After „denn“ it stays in second position: …, denn es IST lustig. There is a comma before weil and denn.

🔗 Reacting to others:
• agree (zustimmen): „Ich sehe das wie Mia, weil …“
• disagree politely (widersprechen): „Ich sehe das anders, denn …“ (not: „Das ist Quatsch!“)
• ask (nachfragen): „Wie meinst du das genau?“

🧭 The chairperson (Gesprächsleitung) calls on speakers in turn, watches the rules and sums up at the end.
🤝 At the end there is a result: a vote (Abstimmung – the majority decides) or a compromise (Kompromiss – each side gives way a little).

⚠️ Typical mistakes: calling out · only claiming, without a reason · attacking the person instead of talking about the idea · „weil es ist lustig“ (verb in the wrong place).

💡 Remember: firm about the matter, friendly to the person. Talk about the IDEA, not about the PERSON.`},
});
addLessons([
  ['ktDiskussion', 5, 'german', 'Gesprächsregeln & fair diskutieren', 'Правила разговора и честная дискуссия', 'Rules for talking & fair discussion'],
]);
{
const M=(q,ru,en,opts)=>({t:'mc',q,tr:{ru,en},opts,a:0,h:'ktDiskussion',pts:1});
const TF=(q,ru,en,a)=>({t:'tf',q,tr:{ru,en},a,h:'ktDiskussion',pts:1});
addTests([
{ id:'kt5-diskussion', grade:5, subject:'german', icon:'🗣️',
  title:{de:'Fair diskutieren: Der Klassenrat',ru:'Честная дискуссия: совет класса',en:'Discussing fairly: the class council'},
  desc:{de:'Lies das Gespräch und prüfe Regeln, Meinungen und Begründungen',ru:'Прочитай разговор и проверь правила, мнения и обоснования',en:'Read the talk and check rules, opinions and reasons'},
  reading:{title:'Klassenrat der 5c: Wohin geht der Ausflug?',
    text:`Die Klasse 5c plant ihren Ausflug. Jonas leitet das Gespräch.
Jonas: „Wir sammeln zuerst Vorschläge. Bitte meldet euch.“
Elif: „Ich bin für den Kletterwald, weil wir dort als Team zusammenarbeiten müssen.“
Ben (ruft dazwischen): „Kletterwald ist doch total langweilig!“
Jonas: „Ben, bitte melde dich. Elif war noch nicht fertig.“
Elif: „Außerdem kostet der Eintritt nur sechs Euro.“
Ben (meldet sich): „Ich sehe das anders. Ich möchte lieber in den Zoo, denn einige von uns haben Höhenangst.“
Mira: „Ich finde Bens Grund wichtig. Könnten wir im Kletterwald auch am Boden bleiben?“
Elif: „Ja, es gibt dort einen niedrigen Seilgarten für alle, die nicht hoch hinaus wollen.“
Jonas: „Ich fasse zusammen: Wir haben zwei Vorschläge, den Kletterwald und den Zoo. Jetzt stimmen wir ab.“
Ergebnis: 17 Stimmen für den Kletterwald, 9 Stimmen für den Zoo.`},
  qs:[
    M('Welche Aufgabe hat Jonas in dem Gespräch?','Какая задача у Йонаса в этом разговоре?','What is Jonas’s job in this talk?',
      ['Er leitet das Gespräch.','Er entscheidet allein über den Ausflug.','Er sammelt das Geld ein.']),
    M('Gegen welche Gesprächsregel verstößt Ben am Anfang?','Какое правило разговора Бен нарушает в начале?','Which rule does Ben break at the beginning?',
      ['Er ruft dazwischen und lässt Elif nicht ausreden.','Er spricht viel zu leise.','Er redet über ein ganz anderes Thema.']),
    M('Welchen Grund nennt Ben für den Zoo?','Какую причину называет Бен в пользу зоопарка?','What reason does Ben give for the zoo?',
      ['Einige Kinder haben Höhenangst.','Der Zoo ist billiger.','Der Zoo liegt näher an der Schule.']),
    M('Welcher Satz aus dem Gespräch ist eine Meinung MIT Begründung?','Какое предложение из разговора – мнение С обоснованием?','Which sentence is an opinion WITH a reason?',
      ['„Ich bin für den Kletterwald, weil wir dort als Team zusammenarbeiten müssen.“','„Kletterwald ist doch total langweilig!“','„Jetzt stimmen wir ab.“']),
    TF('Richtig oder falsch?\nMira geht auf das ein, was Ben vorher gesagt hat.','Верно или неверно? Мира откликается на то, что перед этим сказал Бен.','True or false? Mira responds to what Ben said before.', true),
    M('Wie kommt die Klasse am Ende zu einem Ergebnis?','Как класс в конце приходит к результату?','How does the class reach a result in the end?',
      ['durch eine Abstimmung','durch Losen','Die Lehrerin entscheidet.']),
    M('Was passt in die Lücke?\n„Ich möchte in den Zoo, ___ ich Tiere mag.“','Что подходит в пропуск?','What fits in the gap?',
      ['weil','denn','deshalb']),
    M('Mit welchem Satz widersprichst du höflich?','Каким предложением ты вежливо возражаешь?','Which sentence disagrees politely?',
      ['„Ich sehe das anders, denn der Weg ist sehr weit.“','„Das ist doch Quatsch!“','„Du hast ja keine Ahnung.“']),
    M('Welcher Satz ist richtig?','Какое предложение правильное?','Which sentence is correct?',
      ['Wir nehmen den Bus, weil der Weg zu weit ist.','Wir nehmen den Bus, weil der Weg ist zu weit.','Wir nehmen den Bus weil, der Weg zu weit ist.']),
    {t:'match', q:'Ordne jedem Fachwort die Erklärung zu.', tr:{ru:'Подбери к каждому термину объяснение.',en:'Match each term with its explanation.'},
      pairs:[['Abstimmung','Die Mehrheit entscheidet.'],['Kompromiss','Jede Seite gibt ein bisschen nach.'],['Gesprächsleitung','Sie ruft der Reihe nach auf.'],['Begründung','Sie sagt, WARUM man etwas meint.']], h:'ktDiskussion', pts:4},
  ]},
]);
}
Object.assign(COACH, {
  ktDiskussion: [
    {t:'say', ico:'🗣️', de:`Gleich kannst du in einer Diskussion fair mitreden: Du kennst die Gesprächsregeln, sagst deine Meinung mit einem Grund und antwortest höflich auf andere.`,
                        ru:`Сейчас ты научишься честно участвовать в дискуссии: знать правила разговора (Gesprächsregeln), говорить своё мнение с причиной и вежливо отвечать другим.`},
    {t:'say', ico:'📋', de:`Die wichtigsten Regeln: sich melden, andere ausreden lassen, zuhören, beim Thema bleiben, freundlich bleiben.`,
                        ru:`Главные правила: поднимать руку (sich melden), давать договорить (ausreden lassen), слушать, не уходить от темы, оставаться вежливым.`,
      ex:{de:'ausreden lassen = warten, bis der andere fertig ist', ru:'ausreden lassen = подождать, пока другой закончит'}},
    {t:'sort', q:'Fair oder unfair? Was macht das Kind im Gespräch?', tr:{ru:'Честно или нечестно? Что делает ребёнок в разговоре?'},
      cats:['fair','unfair'], items:[['meldet sich',0],['ruft dazwischen',1],['lässt andere ausreden',0],['lacht jemanden aus',1],['schaut den Sprecher an',0],['redet über etwas ganz anderes',1],['fragt höflich nach',0],['sagt: „Du bist dumm!“',1]]},
    {t:'say', ico:'💬', de:`Eine Meinung braucht einen Grund. Den Grund hängst du mit „weil“ oder „denn“ an. Nach „weil“ steht das Verb am Ende, nach „denn“ an zweiter Stelle.`,
                        ru:`Мнению (Meinung) нужна причина (Begründung). Причину присоединяют словами „weil“ или „denn“. После „weil“ глагол стоит в конце, после „denn“ – на втором месте.`,
      ex:{de:'…, weil es billig IST.  ·  …, denn es IST billig.', ru:'…, weil es billig IST.  ·  …, denn es IST billig.'}},
    {t:'mark', q:'Tippe die Begründung an.', tr:{ru:'Нажми на обоснование (причину).'},
      s:'[Ich bin für eine längere Pause], [*weil wir uns dann besser erholen können].',
      hint:{de:'Die Begründung antwortet auf die Frage „Warum?“.', ru:'Обоснование отвечает на вопрос «Почему?».'},
      why:{de:'Der Teil mit „weil“ nennt den Grund. Der erste Teil ist die Meinung.', ru:'Часть с „weil“ называет причину. Первая часть – это мнение.'}},
    {t:'gap', q:'weil oder denn? Achte darauf, wo das Verb steht.', tr:{ru:'weil или denn? Смотри, где стоит глагол.'},
      s:'Ich bin für das Turnier, {weil} es allen Spaß macht. Ich bin dagegen, {denn} es regnet morgen.', extra:['deshalb'],
      hint:{de:'Steht das Verb ganz am Ende des Satzes? Dann passt „weil“.', ru:'Глагол стоит в самом конце? Тогда подходит „weil“.'},
      why:{de:'„… Spaß macht“: Verb am Ende → weil. „… es regnet morgen“: Verb an zweiter Stelle → denn.', ru:'„… Spaß macht“: глагол в конце → weil. „… es regnet morgen“: глагол на втором месте → denn.'}},
    {t:'order', q:'Baue den Satz: Meinung + Begründung.', tr:{ru:'Составь предложение: мнение + обоснование.'},
      items:['Ich bin','für den Zoo,','weil','ich','Tiere','mag.'],
      hint:{de:'Nach „weil“ kommt das Verb ganz zum Schluss.', ru:'После „weil“ глагол стоит в самом конце.'},
      why:{de:'Erst die Meinung, dann Komma und „weil“. Das Verb „mag“ steht am Ende.', ru:'Сначала мнение, потом запятая и „weil“. Глагол „mag“ стоит в конце.'}},
    {t:'say', ico:'🔗', de:`Gute Diskutierer gehen auf andere ein: Sie stimmen zu, widersprechen höflich oder fragen nach. Am Ende gibt es eine Abstimmung oder einen Kompromiss.`,
                        ru:`Хорошие участники откликаются на слова других: соглашаются (zustimmen), вежливо возражают (widersprechen) или переспрашивают (nachfragen). В конце – голосование (Abstimmung) или компромисс (Kompromiss).`},
    {t:'match', q:'Was tut der Sprecher mit diesem Satz?', tr:{ru:'Что делает говорящий этим предложением?'},
      pairs:[['„Ich sehe das wie Tom.“','zustimmen'],['„Ich sehe das anders.“','widersprechen'],['„Wie meinst du das?“','nachfragen'],['„Wir haben also zwei Ideen.“','zusammenfassen']]},
    {t:'mc', q:'Dein Freund sagt: „Wir sollten im Klassenzimmer Fußball spielen.“ Du bist dagegen. Welcher Satz ist fair?', tr:{ru:'Друг предлагает играть в футбол в классе. Ты против. Какое предложение честное и вежливое?'},
      opts:['„Ich sehe das anders, denn dabei kann etwas kaputtgehen.“','„So ein Blödsinn!“','„Du hast immer nur dumme Ideen.“'], a:0,
      hint:{de:'Sprich über die Idee, nicht über die Person – und nenne einen Grund.', ru:'Говори об идее, а не о человеке – и назови причину.'},
      why:{de:'Der Satz widerspricht höflich und nennt einen Grund. Die anderen beleidigen nur.', ru:'Это предложение вежливо возражает и называет причину. Остальные только обижают.'}},
    {t:'tf', q:'Bei einem Kompromiss bekommt eine Seite alles, was sie will.', tr:{ru:'При компромиссе одна сторона получает всё, что хочет.'}, a:false,
      why:{de:'Bei einem Kompromiss gibt JEDE Seite ein bisschen nach.', ru:'При компромиссе КАЖДАЯ сторона немного уступает.'}},
    {t:'mark', q:'Tippe alle Wörter an, die einen Grund einleiten.', tr:{ru:'Нажми на все слова, которые вводят причину.'},
      s:'Wir bleiben drinnen, [*weil] es regnet. Tom ist müde, [*denn] er hat schlecht geschlafen.',
      hint:{de:'Es sind zwei kleine Wörter direkt nach einem Komma.', ru:'Это два коротких слова сразу после запятой.'},
      why:{de:'„weil“ und „denn“ verbinden die Meinung oder Aussage mit dem Grund.', ru:'„weil“ и „denn“ соединяют высказывание с причиной.'}},
    {t:'mc', q:'Lena möchte in der Pause Musik hören, Tim möchte Ruhe. Welcher Vorschlag ist ein Kompromiss?', tr:{ru:'Лена хочет на перемене слушать музыку, Тим хочет тишины. Какое предложение – компромисс?'},
      opts:['Musik nur in der zweiten Pause und nicht zu laut','In jeder Pause läuft laute Musik.','Musik wird für immer verboten.'], a:0,
      hint:{de:'Bei welchem Vorschlag bekommen beide ein Stück von dem, was sie wollen?', ru:'В каком варианте оба получают часть того, чего хотят?'},
      why:{de:'Lena bekommt Musik, Tim bekommt eine ruhige Pause – beide geben ein bisschen nach.', ru:'Лена получает музыку, Тим – тихую перемену: оба немного уступают.'}},
  ],
});
Object.assign(VIDEOS, {
  ktDiskussion:{ de:[['Gesprächsregeln – Sprechen und Zuhören','https://www.youtube.com/watch?v=LjC1Tgg5Mcs'],['Eine Diskussion führen (Strategievideo)','https://www.youtube.com/watch?v=bthVriSbauY']] },
});

/* =====================================================================
   2) ktSachtext – Kapitel 4: Sachtexte erschließen (Lesemethode)
   ===================================================================== */
Object.assign(HELP, {
ktSachtext:{
de:`📰 Sachtexte erschließen – die Lesemethode in 5 Schritten
Ein SACHTEXT informiert über etwas Wirkliches: Tiere, Berufe, Technik, Länder. Er will nicht unterhalten wie eine Geschichte, sondern Wissen weitergeben. Mit dieser Methode verstehst du auch schwierige Texte:

1️⃣ ÜBERFLIEGEN: Lies die Überschrift und die Zwischenüberschriften, schau die Bilder an. Worum geht es wohl? Was weißt du schon?
2️⃣ FRAGEN STELLEN: Was möchtest du erfahren? W-Fragen helfen: Wer? Was? Wo? Wann? Wie? Warum?
3️⃣ GENAU LESEN: Lies Absatz für Absatz. Kläre unbekannte Wörter: aus dem Zusammenhang erschließen, nachschlagen oder nachfragen.
4️⃣ MARKIEREN: Unterstreiche nur SCHLÜSSELWÖRTER – die wenigen Wörter, die die wichtigste Information tragen (oft Nomen und Zahlen). Schreibe zu jedem Absatz eine kurze Überschrift an den Rand.
5️⃣ ZUSAMMENFASSEN: Sage oder schreibe mit eigenen Worten, was in jedem Abschnitt steht.

🔎 Beispiel: „Igel fressen vor allem Käfer, Würmer und Schnecken.“
Schlüsselwörter: Igel – fressen – Käfer, Würmer, Schnecken. Randüberschrift: „Nahrung“.

⚠️ Typische Fehler: alles bunt anmalen (dann ist nichts mehr wichtig) · ganze Sätze unterstreichen · über unbekannte Wörter einfach hinweglesen · Antworten raten, statt im Text nachzusehen.

🧩 Sachtext oder Geschichte? Sachtext: Tatsachen, Zahlen, Fachwörter, meist Präsens. Geschichte: erfundene Figuren, Gefühle, Spannung.

💡 Merke: Erst überfliegen, dann fragen, dann genau lesen, markieren, zusammenfassen.`,
ru:`📰 Как разобраться в познавательном тексте – метод чтения в 5 шагов
Sachtext (познавательный текст) рассказывает о чём-то настоящем: о животных, профессиях, технике, странах. Он не развлекает, как рассказ, а передаёт знания. С этим методом ты поймёшь и трудный текст:

1️⃣ ÜBERFLIEGEN (просмотреть): прочитай заголовок и подзаголовки, посмотри картинки. О чём, скорее всего, текст? Что ты уже знаешь?
2️⃣ FRAGEN STELLEN (задать вопросы): что ты хочешь узнать? Помогают W-вопросы: Wer? Was? Wo? Wann? Wie? Warum?
3️⃣ GENAU LESEN (читать внимательно): читай абзац за абзацем. Выясняй незнакомые слова: догадайся по контексту, посмотри в словаре или спроси.
4️⃣ MARKIEREN (отмечать): подчёркивай только КЛЮЧЕВЫЕ СЛОВА (Schlüsselwörter) – те немногие слова, в которых главная информация (часто это существительные и числа). К каждому абзацу напиши на полях короткий заголовок.
5️⃣ ZUSAMMENFASSEN (подвести итог): скажи или напиши своими словами, о чём каждый абзац.

🔎 Пример: „Igel fressen vor allem Käfer, Würmer und Schnecken.“
Ключевые слова: Igel – fressen – Käfer, Würmer, Schnecken. Заголовок на полях: „Nahrung“ (питание).

⚠️ Типичные ошибки: раскрасить всё подряд (тогда уже ничего не выделяется) · подчёркивать целые предложения · пропускать незнакомые слова · угадывать ответы, вместо того чтобы посмотреть в текст.

🧩 Sachtext или рассказ? Sachtext: факты, числа, термины, обычно Präsens. Рассказ (Geschichte): выдуманные герои, чувства, напряжение.

💡 Запомни: сначала просмотреть, потом задать вопросы, потом читать внимательно, отмечать и подводить итог.`,
en:`📰 Understanding factual texts – the reading method in 5 steps
A SACHTEXT (factual text) informs about something real: animals, jobs, technology, countries. It does not want to entertain like a story but to pass on knowledge. With this method you understand difficult texts too:

1️⃣ ÜBERFLIEGEN (skim): read the heading and sub-headings, look at the pictures. What is it probably about? What do you already know?
2️⃣ FRAGEN STELLEN (ask questions): what do you want to find out? W-questions help: Wer? Was? Wo? Wann? Wie? Warum?
3️⃣ GENAU LESEN (read closely): read paragraph by paragraph. Clear up unknown words: work them out from the context, look them up or ask.
4️⃣ MARKIEREN (mark): underline only KEY WORDS (Schlüsselwörter) – the few words that carry the most important information (often nouns and numbers). Write a short heading in the margin for every paragraph.
5️⃣ ZUSAMMENFASSEN (sum up): say or write in your own words what each section is about.

🔎 Example: „Igel fressen vor allem Käfer, Würmer und Schnecken.“
Key words: Igel – fressen – Käfer, Würmer, Schnecken. Margin heading: „Nahrung“ (food).

⚠️ Typical mistakes: colouring everything (then nothing stands out) · underlining whole sentences · reading past unknown words · guessing answers instead of checking the text.

🧩 Factual text or story? Factual text: facts, numbers, technical terms, mostly present tense. Story: invented characters, feelings, suspense.

💡 Remember: skim first, then ask, then read closely, mark, sum up.`},
});
addLessons([
  ['ktSachtext', 5, 'german', 'Sachtexte erschließen: die Lesemethode', 'Познавательные тексты: метод чтения в 5 шагов', 'Understanding factual texts: the reading method'],
]);
{
const M=(q,ru,en,opts)=>({t:'mc',q,tr:{ru,en},opts,a:0,h:'ktSachtext',pts:1});
const TF=(q,ru,en,a)=>({t:'tf',q,tr:{ru,en},a,h:'ktSachtext',pts:1});
addTests([
{ id:'kt5-sachtext', grade:5, subject:'german', icon:'🪱',
  title:{de:'Sachtext erschließen: Der Regenwurm',ru:'Разбираем текст: дождевой червь',en:'Factual text: the earthworm'},
  desc:{de:'Wende die Lesemethode an: Thema, Schlüsselwörter, Randüberschriften',ru:'Применяй метод чтения: тема, ключевые слова, заголовки на полях',en:'Use the reading method: topic, key words, margin headings'},
  reading:{title:'Der Regenwurm – ein stiller Helfer im Boden',
    text:`Regenwürmer leben in feuchter, lockerer Erde. In einem Quadratmeter guter Gartenerde können über 100 Tiere wohnen. Ein Regenwurm hat weder Augen noch Ohren, aber seine Haut spürt Licht und Erschütterungen.

Regenwürmer fressen abgestorbene Blätter und andere Pflanzenreste. Nachts ziehen sie das Laub in ihre Röhren. Was sie wieder ausscheiden, ist wertvoller Dünger: Dieser Wurmhumus enthält viele Nährstoffe für Pflanzen.

Beim Graben lockern die Würmer den Boden. Durch ihre Gänge gelangen Luft und Regenwasser zu den Wurzeln. Deshalb freuen sich Gärtnerinnen und Gärtner über jeden Regenwurm. Sonnenlicht vertragen die Tiere schlecht, denn ihre Haut trocknet schnell aus. Darum bleiben sie am Tag meist unter der Erde.`},
  qs:[
    M('Was ist das Thema des Textes?','Какая тема текста?','What is the topic of the text?',
      ['der Regenwurm und sein Nutzen für den Boden','Gartenarbeit im Frühling','Tiere, die im Wasser leben']),
    M('Welche Randüberschrift passt zum 2. Absatz?','Какой заголовок на полях подходит ко 2-му абзацу?','Which margin heading fits paragraph 2?',
      ['Nahrung und Dünger','Aussehen und Größe','Feinde des Regenwurms']),
    M('Welche Wörter sind die Schlüsselwörter in dem Satz?\n„Beim Graben lockern die Würmer den Boden.“','Какие слова в этом предложении ключевые?','Which words are the key words in this sentence?',
      ['Graben – lockern – Boden','beim – die – den','die – Würmer – beim']),
    TF('Richtig oder falsch?\n„Regenwürmer haben kleine Augen.“','Верно или неверно? «У дождевых червей маленькие глаза».','True or false? "Earthworms have small eyes."', false),
    M('Warum bleiben Regenwürmer am Tag meist unter der Erde?','Почему дождевые черви днём обычно остаются под землёй?','Why do earthworms mostly stay underground during the day?',
      ['Ihre Haut trocknet im Sonnenlicht schnell aus.','Sie schlafen den ganzen Tag.','Oben finden sie kein Wasser zum Trinken.']),
    M('Was ist „Wurmhumus“? Erschließe das Wort aus dem Zusammenhang.','Что такое „Wurmhumus“? Догадайся по контексту.','What is „Wurmhumus“? Work it out from the context.',
      ['Dünger aus dem, was die Würmer ausscheiden','eine Krankheit der Würmer','ein Werkzeug für den Garten']),
    {t:'order', q:'Bringe die Schritte der Lesemethode in die richtige Reihenfolge.', tr:{ru:'Расставь шаги метода чтения в правильном порядке.',en:'Put the steps of the reading method in the right order.'},
      items:['Text überfliegen','Fragen stellen','genau lesen','Schlüsselwörter markieren','mit eigenen Worten zusammenfassen'], h:'ktSachtext', pts:2},
    M('Was machst du beim ÜBERFLIEGEN?','Что ты делаешь при „Überfliegen“?','What do you do when you skim (überfliegen)?',
      ['Überschriften lesen und Bilder ansehen','jedes Wort langsam und laut lesen','den ganzen Text abschreiben']),
    TF('Richtig oder falsch?\nBeim Markieren unterstreicht man am besten ganze Absätze.','Верно или неверно? Лучше всего подчёркивать целые абзацы.','True or false? It is best to underline whole paragraphs.', false),
    M('Woran erkennst du, dass dies ein Sachtext ist?','По чему видно, что это Sachtext?','How can you tell this is a factual text?',
      ['Er nennt Tatsachen und Zahlen über etwas Wirkliches.','Er beginnt mit „Es war einmal“.','Eine erfundene Hauptfigur erlebt ein Abenteuer.']),
  ]},
]);
}
Object.assign(COACH, {
  ktSachtext: [
    {t:'say', ico:'📰', de:`Gleich kannst du einen Sachtext knacken: Du weißt, in welcher Reihenfolge du vorgehst, und findest die wichtigsten Wörter.`,
                        ru:`Сейчас ты научишься «раскалывать» познавательный текст (Sachtext): будешь знать, в каком порядке действовать, и находить самые важные слова.`},
    {t:'say', ico:'🧩', de:`Ein Sachtext informiert über etwas Wirkliches. Er nennt Tatsachen, Zahlen und Fachwörter. Eine Geschichte ist erfunden und will unterhalten.`,
                        ru:`Sachtext сообщает о чём-то настоящем. В нём факты (Tatsachen), числа и термины. Рассказ (Geschichte) выдуман и хочет развлечь.`},
    {t:'sort', q:'Sachtext oder Geschichte?', tr:{ru:'Познавательный текст или рассказ?'},
      cats:['Sachtext','Geschichte'], items:[['Lexikonartikel über Wale',0],['Märchen vom Froschkönig',1],['Zeitungsbericht über ein Fußballspiel',0],['Gespenstergeschichte',1],['Text im Biologiebuch',0],['Fabel vom Fuchs',1],['Bastelanleitung',0],['Abenteuerroman',1]]},
    {t:'reveal', title:{de:'Die Lesemethode in 5 Schritten', ru:'Метод чтения в 5 шагов'}, lines:[
      {de:'1. Überfliegen: Überschrift und Bilder ansehen.', ru:'1. Überfliegen: посмотреть заголовок и картинки.'},
      {de:'2. Fragen stellen: Was will ich wissen?', ru:'2. Fragen stellen: что я хочу узнать?'},
      {de:'3. Genau lesen und unbekannte Wörter klären.', ru:'3. Genau lesen: читать внимательно и выяснять незнакомые слова.'},
      {de:'4. Schlüsselwörter markieren, Randüberschriften schreiben.', ru:'4. Отметить ключевые слова (Schlüsselwörter), написать заголовки на полях.'},
      {de:'5. Zusammenfassen – mit eigenen Worten.', ru:'5. Zusammenfassen: пересказать своими словами.'}]},
    {t:'order', q:'Was kommt wann? Ordne die Schritte.', tr:{ru:'Что когда? Расставь шаги по порядку.'},
      items:['überfliegen','Fragen stellen','genau lesen','markieren','zusammenfassen'],
      hint:{de:'Zuerst verschaffst du dir nur einen Überblick.', ru:'Сначала ты только получаешь общее представление.'},
      why:{de:'Erst der Überblick, dann die Fragen, dann das genaue Lesen. Markieren und Zusammenfassen kommen am Schluss.', ru:'Сначала обзор, потом вопросы, потом внимательное чтение. Отмечать и подводить итог – в конце.'}},
    {t:'say', ico:'🔑', de:`Schlüsselwörter sind die wenigen Wörter, die die wichtigste Information tragen. Oft sind es Nomen und Zahlen. Kleine Wörter wie „der“, „und“, „bis“ gehören nicht dazu.`,
                        ru:`Ключевые слова (Schlüsselwörter) – это немногие слова с самой важной информацией. Часто это существительные и числа. Маленькие слова вроде „der“, „und“, „bis“ к ним не относятся.`,
      ex:{de:'Ein Igel hat etwa 6 000 Stacheln. → Igel – 6 000 – Stacheln', ru:'Ein Igel hat etwa 6 000 Stacheln. → Igel – 6 000 – Stacheln'}},
    {t:'mc', q:'Welche Wörter sind die Schlüsselwörter?\n„Ein Blauwal wird bis zu 30 Meter lang.“', tr:{ru:'Какие слова ключевые в этом предложении?'},
      opts:['Blauwal – 30 Meter – lang','ein – wird – bis','zu – wird – ein'], a:0,
      hint:{de:'Welche Wörter brauchst du, um die Information weiterzusagen?', ru:'Какие слова нужны, чтобы передать информацию дальше?'},
      why:{de:'Mit „Blauwal – 30 Meter – lang“ weißt du schon alles Wichtige. Die anderen Wörter tragen keine Information.', ru:'По словам „Blauwal – 30 Meter – lang“ уже понятно всё важное. Остальные слова информации не несут.'}},
    {t:'mark', q:'Genau lesen: Tippe an, WO der Eisbär lebt.', tr:{ru:'Читай внимательно: нажми на то, ГДЕ живёт белый медведь.'},
      s:'[Der Eisbär] [lebt] [*in der Arktis] [und] [jagt] [dort] [Robben].',
      hint:{de:'Auf die Frage „Wo?“ antwortet ein Ort.', ru:'На вопрос «Wo?» отвечает место.'},
      why:{de:'„in der Arktis“ nennt den Ort. „Robben“ antwortet auf die Frage „Was jagt er?“.', ru:'„in der Arktis“ называет место. „Robben“ отвечает на вопрос «На кого он охотится?».'}},
    {t:'mc', q:'Unbekanntes Wort? Lies den ganzen Satz!\n„Der Maulwurf ist fast blind, aber sein Tastsinn ist hervorragend: Mit der Nase fühlt er jede Bewegung.“\nWas bedeutet „hervorragend“?', tr:{ru:'Незнакомое слово? Прочитай всё предложение! Что значит „hervorragend“?'},
      opts:['sehr gut','sehr schlecht','kaputt'], a:0,
      hint:{de:'Das Wort „aber“ zeigt: Jetzt kommt das Gegenteil von „fast blind“.', ru:'Слово „aber“ показывает: дальше идёт противоположность к „fast blind“.'},
      why:{de:'Er sieht schlecht, ABER er fühlt jede Bewegung – also ist sein Tastsinn sehr gut.', ru:'Он плохо видит, НО чувствует каждое движение – значит, осязание у него очень хорошее.'}},
    {t:'gap', q:'Setze die Wörter ein.', tr:{ru:'Вставь слова.'},
      s:'Zuerst {überfliege} ich den Text. Dann stelle ich {Fragen}. Am Ende {fasse} ich jeden Abschnitt zusammen.', extra:['male','Bilder'],
      hint:{de:'„zusammenfassen“ wird im Satz getrennt: ich … … zusammen.', ru:'„zusammenfassen“ в предложении разделяется: ich … … zusammen.'},
      why:{de:'überfliegen → Fragen stellen → zusammenfassen: So heißen der erste, zweite und letzte Schritt.', ru:'überfliegen → Fragen stellen → zusammenfassen: так называются первый, второй и последний шаг.'}},
    {t:'tf', q:'Je mehr Wörter ich bunt anmale, desto besser verstehe ich den Text.', tr:{ru:'Чем больше слов я раскрашу, тем лучше пойму текст.'}, a:false,
      why:{de:'Wenn alles markiert ist, sticht nichts mehr heraus. Markiere nur wenige Schlüsselwörter.', ru:'Если отмечено всё, ничего уже не выделяется. Отмечай только немногие ключевые слова.'}},
    {t:'mc', q:'Welche Randüberschrift passt zu diesem Absatz?\n„Pinguine können nicht fliegen. Dafür schwimmen sie sehr schnell: Mit ihren Flügeln rudern sie wie mit Flossen durchs Wasser.“', tr:{ru:'Какой заголовок на полях подходит к этому абзацу?'},
      opts:['Fortbewegung','Nahrung','Feinde'], a:0,
      hint:{de:'Frage dich: Worum geht es in ALLEN drei Sätzen?', ru:'Спроси себя: о чём говорят ВСЕ три предложения?'},
      why:{de:'Fliegen, schwimmen, rudern – alle Sätze handeln davon, wie sich Pinguine bewegen.', ru:'Летать, плавать, грести – все предложения о том, как пингвины передвигаются.'}},
    {t:'match', q:'Welche W-Frage fragt wonach?', tr:{ru:'Какой W-вопрос о чём спрашивает?'},
      pairs:[['Wo?','nach dem Ort'],['Wann?','nach der Zeit'],['Warum?','nach dem Grund'],['Wer?','nach der Person oder dem Tier']]},
  ],
});
Object.assign(VIDEOS, {
  ktSachtext:{ de:[['Texte verstehen: Die 5-Schritt-Lesemethode einfach erklärt','https://www.youtube.com/watch?v=LfqJE4oR0yE'],['Sachtexte verstehen, Lesestrategien (Deutsch Klasse 5)','https://www.youtube.com/watch?v=YJcCK_gA2gc']] },
});

/* =====================================================================
   3) ktInfoTexte – Kapitel 6: Flyer, Tabelle, Diagramm (Informationen ermitteln und vergleichen)
   ===================================================================== */
Object.assign(HELP, {
ktInfoTexte:{
de:`📊 Flyer, Tabelle, Diagramm – Informationen finden und vergleichen
Nicht jeder Text besteht aus Sätzen, die man von oben nach unten liest. Flyer, Tabellen, Fahrpläne, Diagramme und Preislisten zeigen Informationen in Kästen, Spalten, Zahlen und Bildern. (Fachwort: diskontinuierliche Texte = „nicht fortlaufende“ Texte.)

📄 FLYER (Handzettel): wirbt für ein Angebot. Suche: Was? Wo? Wann (Öffnungszeiten)? Was kostet es? Für wen?
📋 TABELLE: ZEILEN laufen waagerecht (→), SPALTEN senkrecht (↓). Die Kopfzeile sagt, was in jeder Spalte steht. So liest du: Zeile suchen → Spalte suchen → am Treffpunkt steht der Wert.
📈 DIAGRAMM: zeigt Zahlen als Bild. Säulendiagramm: Je höher die Säule, desto größer die Zahl. Lies immer Titel, Achsen und Legende.

👣 So gehst du vor:
1. Überschrift lesen: Worum geht es?
2. Frage klären: Was genau suche ich?
3. Gezielt suchen – du musst NICHT alles lesen.
4. Vergleichen: Was ist billiger, länger, früher?
5. Schluss ziehen und begründen: „Für uns passt der Samstag, weil …“

🧮 Beispiel: Kinder zahlen 4 €, Erwachsene 7 €. Zwei Kinder und ein Erwachsener: 4 + 4 + 7 = 15 €.

🎯 Absicht erkennen: Ein Flyer will WERBEN („Komm vorbei!“), ein Schild will AUFFORDERN oder WARNEN („Helm tragen!“), eine Preisliste will INFORMIEREN.

⚠️ Typische Fehler: Zeile und Spalte verwechseln · Sternchen und Kleingedrucktes übersehen („★ nur am Sonntag“) · Einheiten nicht beachten (€, Uhr, m) · den Ruhetag überlesen.

💡 Merke: Erst die Frage, dann gezielt suchen – Zeile und Spalte treffen sich bei der Antwort.`,
ru:`📊 Флаер, таблица, диаграмма – находим и сравниваем информацию
Не каждый текст состоит из предложений, которые читают сверху вниз. Флаеры, таблицы, расписания, диаграммы и прайс-листы показывают информацию в рамках, столбцах, числах и картинках. (Термин: diskontinuierliche Texte = «несплошные» тексты.)

📄 FLYER (листовка): рекламирует что-то. Ищи: что? где? когда (Öffnungszeiten – часы работы)? сколько стоит? для кого?
📋 TABELLE (таблица): СТРОКИ (Zeilen) идут горизонтально (→), СТОЛБЦЫ (Spalten) – вертикально (↓). Верхняя строка (Kopfzeile) говорит, что стоит в каждом столбце. Читаем так: найти строку → найти столбец → на пересечении стоит значение.
📈 DIAGRAMM: показывает числа картинкой. Столбчатая диаграмма (Säulendiagramm): чем выше столбик, тем больше число. Всегда читай заголовок, оси и легенду.

👣 Порядок действий:
1. Прочитать заголовок: о чём это?
2. Уточнить вопрос: что именно я ищу?
3. Искать целенаправленно – читать ВСЁ не нужно.
4. Сравнить: что дешевле, дольше, раньше?
5. Сделать вывод и обосновать: „Für uns passt der Samstag, weil …“

🧮 Пример: дети платят 4 €, взрослые 7 €. Двое детей и один взрослый: 4 + 4 + 7 = 15 €.

🎯 Определи цель (Absicht): флаер хочет РЕКЛАМИРОВАТЬ (werben: „Komm vorbei!“), табличка – ТРЕБОВАТЬ или ПРЕДУПРЕЖДАТЬ (auffordern, warnen: „Helm tragen!“), прайс-лист – ИНФОРМИРОВАТЬ (informieren).

⚠️ Типичные ошибки: перепутать строку и столбец · не заметить звёздочку и мелкий шрифт („★ nur am Sonntag“) · не смотреть на единицы (€, Uhr, m) · пропустить выходной день (Ruhetag).

💡 Запомни: сначала вопрос, потом целенаправленный поиск – строка и столбец встречаются на ответе.`,
en:`📊 Flyer, table, chart – finding and comparing information
Not every text is made of sentences that you read from top to bottom. Flyers, tables, timetables, charts and price lists show information in boxes, columns, numbers and pictures. (Technical term: diskontinuierliche Texte = “non-continuous” texts.)

📄 FLYER: advertises an offer. Look for: What? Where? When (Öffnungszeiten = opening hours)? How much? For whom?
📋 TABELLE (table): ROWS (Zeilen) run across (→), COLUMNS (Spalten) run down (↓). The header row (Kopfzeile) says what is in each column. How to read: find the row → find the column → the value is where they meet.
📈 DIAGRAMM (chart): shows numbers as a picture. Bar chart (Säulendiagramm): the higher the bar, the bigger the number. Always read the title, the axes and the key.

👣 Step by step:
1. Read the heading: what is it about?
2. Be clear about the question: what exactly am I looking for?
3. Search on purpose – you do NOT have to read everything.
4. Compare: what is cheaper, longer, earlier?
5. Draw a conclusion and give a reason: „Für uns passt der Samstag, weil …“

🧮 Example: children pay 4 €, adults 7 €. Two children and one adult: 4 + 4 + 7 = 15 €.

🎯 Spot the purpose (Absicht): a flyer wants to ADVERTISE (werben: „Komm vorbei!“), a sign wants to TELL or WARN you (auffordern, warnen: „Helm tragen!“), a price list wants to INFORM (informieren).

⚠️ Typical mistakes: mixing up row and column · missing asterisks and small print („★ nur am Sonntag“) · ignoring units (€, Uhr, m) · overlooking the closing day (Ruhetag).

💡 Remember: first the question, then search on purpose – row and column meet at the answer.`},
});
addLessons([
  ['ktInfoTexte', 5, 'german', 'Flyer, Tabelle, Diagramm: Informationen finden & vergleichen', 'Флаер, таблица, диаграмма: находим и сравниваем информацию', 'Flyer, table, chart: finding & comparing information'],
]);
{
const M=(q,ru,en,opts)=>({t:'mc',q,tr:{ru,en},opts,a:0,h:'ktInfoTexte',pts:1});
const TF=(q,ru,en,a)=>({t:'tf',q,tr:{ru,en},a,h:'ktInfoTexte',pts:1});
const N=(q,ru,en,a,unit)=>({t:'num',q,tr:{ru,en},a,unit,h:'ktInfoTexte',pts:1});
addTests([
{ id:'kt5-infotexte', grade:5, subject:'german', icon:'⛸️',
  title:{de:'Flyer lesen: Die Eishalle',ru:'Читаем флаер: ледовый каток',en:'Reading a flyer: the ice rink'},
  desc:{de:'Finde Zeiten und Preise, rechne und erkenne die Absicht',ru:'Найди время и цены, посчитай и определи цель',en:'Find times and prices, calculate and spot the purpose'},
  reading:{title:'Flyer: Eishalle Polarstern',
    text:`EISHALLE POLARSTERN – Spaß auf Kufen!
Adresse: Am Stadtpark 12

ÖFFNUNGSZEITEN
Montag: Ruhetag
Dienstag bis Freitag: 14 bis 19 Uhr
Samstag und Sonntag: 10 bis 20 Uhr

PREISE
Eintritt: Kinder (bis 14 Jahre) 4 € · Erwachsene 7 €
Schlittschuhe leihen: 3 € pro Person
Helm leihen: kostenlos

★ Familientag am Sonntag: Kinder zahlen nur den halben Eintritt.
★ Eisdisco: jeden Freitag von 17 bis 19 Uhr
Handschuhe sind Pflicht!`},
  qs:[
    M('An welchem Tag ist die Eishalle geschlossen?','В какой день каток закрыт?','On which day is the ice rink closed?',
      ['am Montag','am Sonntag','am Freitag']),
    N('Wie viel Euro zahlt ein Kind am Mittwoch für Eintritt UND Leih-Schlittschuhe zusammen?','Сколько евро платит ребёнок в среду за вход И прокат коньков вместе?','How many euros does a child pay on Wednesday for entry AND hired skates together?', 7, '€'),
    N('Zwei Kinder und ein Erwachsener gehen am Samstag eislaufen. Alle haben eigene Schlittschuhe. Wie viel Euro kostet der Eintritt zusammen?','Двое детей и один взрослый идут на каток в субботу. У всех свои коньки. Сколько евро стоит вход вместе?','Two children and one adult go skating on Saturday. They all have their own skates. How many euros is the entry in total?', 15, '€'),
    M('Wie viel kostet der Eintritt für ein Kind am Sonntag?','Сколько стоит вход для ребёнка в воскресенье?','How much is the entry for a child on Sunday?',
      ['2 €','4 €','3 €']),
    TF('Richtig oder falsch?\n„Am Donnerstag kann man schon um 10 Uhr eislaufen.“','Верно или неверно? «В четверг можно кататься уже с 10 часов».','True or false? "On Thursday you can skate from 10 o’clock."', false),
    M('Wann findet die Eisdisco statt?','Когда проходит ледовая дискотека?','When is the ice disco?',
      ['freitags von 17 bis 19 Uhr','samstags von 10 bis 20 Uhr','jeden Tag ab 14 Uhr']),
    M('Leyla (11) kommt am Dienstag mit eigenen Schlittschuhen und leiht einen Helm. Was zahlt sie?','Лейла (11 лет) приходит во вторник со своими коньками и берёт напрокат шлем. Сколько она платит?','Leyla (11) comes on Tuesday with her own skates and hires a helmet. What does she pay?',
      ['4 €','7 €','3 €']),
    M('Welche Absicht hat der Satz „Handschuhe sind Pflicht!“?','Какая цель у предложения „Handschuhe sind Pflicht!“?','What is the purpose of the sentence „Handschuhe sind Pflicht!“?',
      ['auffordern','werben','erzählen']),
    M('Welche Absicht hat „Spaß auf Kufen!“ in der Überschrift?','Какая цель у слов „Spaß auf Kufen!“ в заголовке?','What is the purpose of „Spaß auf Kufen!“ in the heading?',
      ['werben','warnen','berichten']),
    M('Wie heißen in einer Tabelle die waagerechten Reihen (→)?','Как в таблице называются горизонтальные ряды (→)?','What are the horizontal lines (→) of a table called?',
      ['Zeilen','Spalten','Säulen']),
    TF('Richtig oder falsch?\nIn einem Säulendiagramm zeigt die höchste Säule den größten Wert.','Верно или неверно? В столбчатой диаграмме самый высокий столбик показывает самое большое значение.','True or false? In a bar chart the highest bar shows the biggest value.', true),
  ]},
]);
}
{
/* small bar chart for two coach steps (own drawing) */
const bars = [['Fußball',9],['Schwimmen',6],['Tanzen',4],['Klettern',7]];
const CHART = '<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg" font-family="sans-serif" font-size="9" fill="currentColor">'
  + '<text x="140" y="11" text-anchor="middle" font-size="10" font-weight="bold">Lieblingssport der Klasse 5b</text>'
  + [0,2,4,6,8,10].map(v=>`<line x1="28" x2="252" y1="${125-v*10}" y2="${125-v*10}" stroke="currentColor" stroke-opacity="0.25"/><text x="23" y="${128-v*10}" text-anchor="end">${v}</text>`).join('')
  + bars.map((b,i)=>`<rect x="${42+i*54}" y="${125-b[1]*10}" width="34" height="${b[1]*10}" fill="${['#4f8ef7','#f7a23b','#b06ad9','#3bb273'][i]}"/><text x="${59+i*54}" y="138" text-anchor="middle">${b[0]}</text>`).join('')
  + '</svg>';
const BUS = 'Busfahrplan Linie 7\nHaltestelle | Bus A | Bus B\nSchule | 13:10 | 13:40\nMarkt | 13:18 | 13:48\nBahnhof | 13:25 | 13:55\n\n';
Object.assign(COACH, {
  ktInfoTexte: [
    {t:'say', ico:'📊', de:`Gleich findest du in Flyern, Tabellen und Diagrammen blitzschnell die richtige Information – ohne alles zu lesen.`,
                        ru:`Сейчас ты научишься молниеносно находить нужную информацию во флаерах, таблицах и диаграммах – не читая всё подряд.`},
    {t:'flash', q:'Diese Wörter brauchst du. Tippe zum Umdrehen.', tr:{ru:'Эти слова тебе понадобятся. Нажми, чтобы перевернуть.'},
      cards:[['der Flyer','Handzettel, der für etwas wirbt (листовка, флаер)'],['die Zeile','waagerechte Reihe → (строка)'],['die Spalte','senkrechte Reihe ↓ (столбец)'],['die Öffnungszeiten','wann geöffnet ist (часы работы)'],['der Ruhetag','Tag, an dem geschlossen ist (выходной)'],['die Legende','erklärt Farben und Zeichen (условные обозначения)']]},
    {t:'say', ico:'📋', de:`So liest du eine Tabelle: Suche zuerst die richtige Zeile (→), dann die richtige Spalte (↓). Wo sie sich treffen, steht die Antwort.`,
                        ru:`Так читают таблицу: сначала найди нужную строку (Zeile →), потом нужный столбец (Spalte ↓). На их пересечении стоит ответ.`},
    {t:'mc', q:BUS+'Wann fährt Bus B am Markt ab?', tr:{ru:'Когда автобус B отправляется от остановки „Markt“?'},
      opts:['13:48','13:18','13:40','13:55'], a:0,
      hint:{de:'Zeile „Markt“ suchen, dann nach rechts bis zur Spalte „Bus B“.', ru:'Найди строку „Markt“, потом иди вправо до столбца „Bus B“.'},
      why:{de:'Zeile „Markt“ und Spalte „Bus B“ treffen sich bei 13:48. 13:18 ist Bus A.', ru:'Строка „Markt“ и столбец „Bus B“ пересекаются на 13:48. 13:18 – это автобус A.'}},
    {t:'num', q:BUS+'Wie viele Minuten braucht Bus A von der Schule bis zum Bahnhof?', tr:{ru:'Сколько минут автобус A едет от школы до вокзала?'}, a:15, unit:'min',
      hint:{de:'Lies in der Spalte „Bus A“ die Zeiten bei Schule und Bahnhof ab.', ru:'Посмотри в столбце „Bus A“ время у „Schule“ и „Bahnhof“.'},
      why:{de:'Bus A: Schule 13:10, Bahnhof 13:25. Von 13:10 bis 13:25 sind es 15 Minuten.', ru:'Автобус A: Schule 13:10, Bahnhof 13:25. С 13:10 до 13:25 – 15 минут.'}},
    {t:'say', ico:'🎯', de:`Jeder Text hat eine Absicht. Ein Flyer will werben: „Komm vorbei!“ Ein Schild will auffordern oder warnen: „Helm tragen!“ Eine Preisliste will nur informieren.`,
                        ru:`У каждого текста есть цель (Absicht). Флаер хочет рекламировать (werben): „Komm vorbei!“ Табличка требует или предупреждает (auffordern, warnen): „Helm tragen!“ Прайс-лист только информирует (informieren).`},
    {t:'sort', q:'Welche Absicht hat der Satz?', tr:{ru:'Какая цель у этого предложения?'},
      cats:['werben','auffordern / warnen','informieren'], items:[['„Jetzt neu: die Riesenrutsche!“',0],['„Nicht vom Beckenrand springen!“',1],['„Geöffnet: 9 bis 18 Uhr“',2],['„Das beste Eis der Stadt!“',0],['„Bitte Helm tragen!“',1],['„Eintritt: 5 €“',2],['„Komm vorbei und staune!“',0],['„Montag Ruhetag“',2]]},
    {t:'say', ico:'📈', de:`Ein Säulendiagramm zeigt Zahlen als Säulen. Je höher die Säule, desto größer die Zahl. Lies links an der Achse ab, wie hoch eine Säule ist.`,
                        ru:`Столбчатая диаграмма (Säulendiagramm) показывает числа столбиками. Чем выше столбик, тем больше число. Высоту столбика читай слева на оси (Achse).`},
    {t:'mc', q:'Welche Sportart wurde am häufigsten gewählt?', tr:{ru:'Какой вид спорта выбирали чаще всего?'}, svg:CHART,
      opts:['Fußball','Klettern','Schwimmen','Tanzen'], a:0,
      hint:{de:'Suche die höchste Säule.', ru:'Найди самый высокий столбик.'},
      why:{de:'Die Säule „Fußball“ ist am höchsten: 9 Kinder.', ru:'Столбик „Fußball“ самый высокий: 9 детей.'}},
    {t:'num', q:'Wie viele Kinder mehr haben Klettern gewählt als Tanzen?', tr:{ru:'На сколько детей больше выбрали скалолазание (Klettern), чем танцы (Tanzen)?'}, svg:CHART, a:3,
      hint:{de:'Lies beide Säulen an der Achse ab und rechne den Unterschied aus.', ru:'Прочитай высоту обоих столбиков по оси и найди разницу.'},
      why:{de:'Klettern: 7 Kinder, Tanzen: 4 Kinder. 7 − 4 = 3.', ru:'Klettern: 7 детей, Tanzen: 4. 7 − 4 = 3.'}},
    {t:'gap', q:'Setze die Fachwörter ein.', tr:{ru:'Вставь термины.'},
      s:'In einer Tabelle laufen die {Zeilen} waagerecht und die {Spalten} senkrecht. Die {Legende} erklärt die Farben im Diagramm.', extra:['Absätze'],
      hint:{de:'Zeile → wie eine Zeile im Heft. Spalte ↓ von oben nach unten.', ru:'Zeile → как строчка в тетради. Spalte ↓ сверху вниз.'},
      why:{de:'Zeilen = waagerecht (→), Spalten = senkrecht (↓). Die Legende ist die Erklärung der Farben und Zeichen.', ru:'Zeilen – горизонтально (→), Spalten – вертикально (↓). Legende объясняет цвета и значки.'}},
    {t:'mark', q:'Tippe alle Angaben an, die eine ZEIT nennen.', tr:{ru:'Нажми на все данные, которые называют ВРЕМЯ.'},
      s:'Die Halle öffnet [*um 10 Uhr]. Der Eintritt kostet [5 Euro]. [*Am Montag] ist Ruhetag. Du findest uns im [Parkweg 3].',
      hint:{de:'Frage: Wann? – Es sind zwei Angaben.', ru:'Спроси: «Когда?» – таких данных два.'},
      why:{de:'„um 10 Uhr“ und „Am Montag“ antworten auf „Wann?“. „5 Euro“ ist ein Preis, „Parkweg 3“ ein Ort.', ru:'„um 10 Uhr“ и „Am Montag“ отвечают на вопрос «Когда?». „5 Euro“ – цена, „Parkweg 3“ – место.'}},
    {t:'mc', q:'Schwimmbad-Preise: Einzelkarte 3 € · Zehnerkarte (10-mal Eintritt) 25 €.\nTim geht in den Ferien 10-mal schwimmen. Was stimmt?', tr:{ru:'Цены в бассейне: разовый билет 3 €, карта на 10 посещений 25 €. Тим идёт плавать 10 раз. Что верно?'},
      opts:['Mit der Zehnerkarte spart er 5 €.','Zehn Einzelkarten sind billiger.','Beides kostet gleich viel.'], a:0,
      hint:{de:'Rechne aus, was 10 Einzelkarten kosten, und vergleiche mit 25 €.', ru:'Посчитай, сколько стоят 10 разовых билетов, и сравни с 25 €.'},
      why:{de:'10 Einzelkarten kosten 10 · 3 € = 30 €. Die Zehnerkarte kostet 25 €. Das sind 5 € weniger.', ru:'10 разовых билетов: 10 · 3 € = 30 €. Карта на 10 посещений стоит 25 €. Это на 5 € меньше.'}},
  ],
});
}
Object.assign(VIDEOS, {
  ktInfoTexte:{ de:[['Tabellen und Plakate lesen (Deutschunterricht Klasse 5)','https://www.youtube.com/watch?v=S29lvC82pnQ'],['Tabellen & Diagramme auswerten – Erklärung & Formulierungshilfen','https://www.youtube.com/watch?v=2sk77HEyxxc']] },
});

/* =====================================================================
   4) ktAnleitung – Kapitel 8: Anleitungen schreiben und überarbeiten
   ===================================================================== */
Object.assign(HELP, {
ktAnleitung:{
de:`🛠️ Anleitungen schreiben und überarbeiten
Eine ANLEITUNG (Vorgangsbeschreibung) erklärt Schritt für Schritt, wie man etwas macht: ein Zelt aufbauen, ein Spiel spielen, etwas basteln oder kochen. Wer sie liest, soll es sofort nachmachen können.

🏗️ Aufbau:
1. ÜBERSCHRIFT: Was entsteht? („Ein Papierflieger, der weit fliegt“)
2. MATERIAL: alles, was man braucht – mit genauen Mengen (1 Blatt DIN A4, 2 Büroklammern)
3. SCHRITTE in der richtigen REIHENFOLGE
4. SCHLUSS: Tipp oder Wunsch („Viel Spaß beim Fliegen!“)

🔢 Reihenfolge-Wörter machen die Schritte deutlich:
zuerst / als Erstes → dann → danach → anschließend → nun → zum Schluss / zuletzt

🗣️ EINE Anredeform – und dabei bleiben!
• du-Form (Imperativ = Befehlsform): „Falte das Blatt. Knicke die Ecken.“
  du faltest → Falte! · du schneidest → Schneide! · du nimmst → Nimm! · du gibst → Gib!
• man-Form: „Man faltet das Blatt.“
• Sie-Form für Erwachsene: „Falten Sie das Blatt.“
Nicht mischen! ✗ „Falte das Blatt. Dann knickt man die Ecken.“
Die Zeitform ist das PRÄSENS.

🎯 Genau und sachlich:
• Fachbegriffe statt „Ding“: die Zeltstange, der Hering, die Schlaufe
• genaue Angaben: „etwa 2 cm vom Rand“, „nach rechts“, „fünf Minuten“
• treffende Verben: falten, knicken, stecken, ziehen, schrauben, rühren
• keine Gefühle, keine Erzählung („Gestern habe ich …“ gehört nicht hinein)

✅ Überarbeiten – prüfe: Fehlt Material? Fehlt ein Schritt? Stimmt die Reihenfolge? Überall dieselbe Anrede? Abwechslungsreiche Satzanfänge (nicht immer „dann“)?

⚠️ Typische Fehler: Schritte vertauscht · „und dann … und dann …“ · Präteritum · ungenau („irgendwie festmachen“).

💡 Probe: Könnte jemand, der es noch NIE gemacht hat, es nur mit deinem Text schaffen?`,
ru:`🛠️ Пишем и улучшаем инструкции
ANLEITUNG (инструкция, по-школьному ещё Vorgangsbeschreibung) шаг за шагом объясняет, как что-то сделать: поставить палатку, сыграть в игру, что-то смастерить или приготовить. Читатель должен суметь сразу повторить.

🏗️ Построение:
1. ЗАГОЛОВОК (Überschrift): что получится?
2. МАТЕРИАЛ (Material): всё, что нужно, с точным количеством (1 Blatt DIN A4, 2 Büroklammern)
3. ШАГИ (Schritte) в правильном ПОРЯДКЕ (Reihenfolge)
4. КОНЕЦ (Schluss): совет или пожелание („Viel Spaß beim Fliegen!“)

🔢 Слова порядка делают шаги понятными:
zuerst / als Erstes (сначала) → dann (потом) → danach (после этого) → anschließend (затем) → nun (теперь) → zum Schluss / zuletzt (в конце)

🗣️ ОДНА форма обращения – и не менять её!
• du-Form (Imperativ = повелительное наклонение): „Falte das Blatt. Knicke die Ecken.“
  du faltest → Falte! · du schneidest → Schneide! · du nimmst → Nimm! · du gibst → Gib!
• man-Form: „Man faltet das Blatt.“
• Sie-Form для взрослых: „Falten Sie das Blatt.“
Не смешивай! ✗ „Falte das Blatt. Dann knickt man die Ecken.“
Время – PRÄSENS.

🎯 Точно и по делу:
• термины (Fachbegriffe) вместо „Ding“: die Zeltstange (дуга палатки), der Hering (колышек), die Schlaufe (петля)
• точные данные: „etwa 2 cm vom Rand“, „nach rechts“, „fünf Minuten“
• точные глаголы: falten (складывать), knicken (сгибать), stecken (вставлять), ziehen (тянуть), schrauben (крутить), rühren (мешать)
• никаких чувств и рассказов („Gestern habe ich …“ сюда не подходит)

✅ Проверяем текст: весь ли материал назван? Не пропущен ли шаг? Верен ли порядок? Везде ли одно обращение? Разные ли начала предложений (не всё время „dann“)?

⚠️ Типичные ошибки: шаги перепутаны · „und dann … und dann …“ · Präteritum · неточно („irgendwie festmachen“).

💡 Проверка: смог бы человек, который НИКОГДА этого не делал, справиться только по твоему тексту?`,
en:`🛠️ Writing and improving instructions
An ANLEITUNG (set of instructions, also called Vorgangsbeschreibung) explains step by step how to do something: put up a tent, play a game, make or cook something. Whoever reads it should be able to do it straight away.

🏗️ Structure:
1. HEADING (Überschrift): what will be made?
2. MATERIAL: everything you need – with exact amounts (1 Blatt DIN A4, 2 Büroklammern)
3. STEPS (Schritte) in the right ORDER (Reihenfolge)
4. ENDING (Schluss): a tip or a wish („Viel Spaß beim Fliegen!“)

🔢 Order words make the steps clear:
zuerst / als Erstes (first) → dann (then) → danach (after that) → anschließend (next) → nun (now) → zum Schluss / zuletzt (finally)

🗣️ ONE form of address – and stick to it!
• du-form (Imperativ = command form): „Falte das Blatt. Knicke die Ecken.“
  du faltest → Falte! · du schneidest → Schneide! · du nimmst → Nimm! · du gibst → Gib!
• man-form: „Man faltet das Blatt.“
• Sie-form for adults: „Falten Sie das Blatt.“
Do not mix! ✗ „Falte das Blatt. Dann knickt man die Ecken.“
The tense is the PRESENT (Präsens).

🎯 Exact and factual:
• technical words instead of „Ding“: die Zeltstange (tent pole), der Hering (tent peg), die Schlaufe (loop)
• exact details: „etwa 2 cm vom Rand“, „nach rechts“, „fünf Minuten“
• precise verbs: falten (fold), knicken (crease), stecken (stick in), ziehen (pull), schrauben (screw), rühren (stir)
• no feelings, no story („Gestern habe ich …“ does not belong here)

✅ Revising – check: Is any material missing? Is a step missing? Is the order right? The same form of address everywhere? Varied sentence beginnings (not always „dann“)?

⚠️ Typical mistakes: steps swapped · „und dann … und dann …“ · past tense · vague („irgendwie festmachen“).

💡 Test: could someone who has NEVER done it manage with your text alone?`},
});
addLessons([
  ['ktAnleitung', 5, 'german', 'Anleitungen schreiben und überarbeiten', 'Инструкции: пишем и улучшаем', 'Writing and improving instructions'],
]);
{
const M=(q,ru,en,opts)=>({t:'mc',q,tr:{ru,en},opts,a:0,h:'ktAnleitung',pts:1});
const TF=(q,ru,en,a)=>({t:'tf',q,tr:{ru,en},a,h:'ktAnleitung',pts:1});
addTests([
{ id:'kt5-anleitung', grade:5, subject:'german', icon:'🛠️',
  title:{de:'Eine Anleitung überarbeiten: Der Futterzapfen',ru:'Улучшаем инструкцию: кормушка из шишки',en:'Improving instructions: the feeder cone'},
  desc:{de:'Finde die Fehler in Leons Entwurf',ru:'Найди ошибки в черновике Леона',en:'Find the mistakes in Leon’s draft'},
  reading:{title:'Leons Entwurf: Futterzapfen für Vögel',
    text:`Du brauchst: 1 Kiefernzapfen, 1 Stück Schnur (30 cm), Vogelfutter (Körner)
(1) Zuerst bindest du die Schnur fest um die Spitze des Zapfens.
(2) Dann streichst du das Fett mit einem Löffel zwischen die Schuppen.
(3) Dann rollt man den Zapfen in den Körnern.
(4) Gestern hat mir das richtig Spaß gemacht!
(5) Zum Schluss hängst du den Zapfen an einen Ast.`},
  qs:[
    M('Welches Material fehlt in Leons Liste?','Какого материала не хватает в списке Леона?','Which material is missing from Leon’s list?',
      ['Fett und ein Löffel','Schere und Kleber','Papier und Stifte']),
    M('In welchem Satz wechselt Leon plötzlich die Anredeform?','В каком предложении Леон вдруг меняет форму обращения?','In which sentence does Leon suddenly change the form of address?',
      ['in Satz 3','in Satz 1','in Satz 5']),
    M('Wie heißt Satz 3 richtig in der du-Form?','Как правильно звучит предложение 3 в du-форме?','What is sentence 3 in the correct du-form?',
      ['Danach rollst du den Zapfen in den Körnern.','Danach rollt man den Zapfen in den Körnern.','Danach rolltest du den Zapfen in den Körnern.']),
    M('Welcher Satz gehört nicht in eine Anleitung?','Какое предложение не подходит для инструкции?','Which sentence does not belong in instructions?',
      ['Satz 4','Satz 2','Satz 5']),
    M('Zweimal „Dann“ am Satzanfang klingt eintönig. Welches Wort kann das zweite „Dann“ ersetzen?','Два раза „Dann“ в начале звучит однообразно. Каким словом можно заменить второе „Dann“?','“Dann” twice sounds dull. Which word can replace the second “Dann”?',
      ['Danach','Gestern','Weil']),
    TF('Richtig oder falsch?\nLeon schreibt die Schritte 1, 2 und 5 im Präsens.','Верно или неверно? Шаги 1, 2 и 5 Леон пишет в Präsens.','True or false? Leon writes steps 1, 2 and 5 in the present tense.', true),
    M('Warum ist die Angabe „30 cm“ bei der Schnur gut?','Почему хорошо, что у верёвки указано „30 cm“?','Why is it good that the string has “30 cm” next to it?',
      ['Sie ist genau – man weiß, wie viel Schnur man braucht.','Sie macht den Text spannender.','Sie zeigt, was Leon fühlt.']),
    M('Was steht in einer Anleitung direkt nach der Überschrift?','Что в инструкции стоит сразу после заголовка?','What comes right after the heading in instructions?',
      ['das Material','die eigene Meinung','der Tipp zum Schluss']),
  ]},
{ id:'kt5-anleitung-2', grade:5, subject:'german', icon:'🔢',
  title:{de:'Anleitung: Reihenfolge und Sprache',ru:'Инструкция: порядок и язык',en:'Instructions: order and language'},
  desc:{de:'Schritte ordnen, Befehlsform bilden, genau formulieren',ru:'Расставь шаги, образуй повелительную форму, формулируй точно',en:'Order steps, form commands, be exact'},
  qs:[
    {t:'order', q:'Einen Samen einpflanzen: Bringe die Schritte in die richtige Reihenfolge.', tr:{ru:'Сажаем семечко: расставь шаги в правильном порядке.',en:'Planting a seed: put the steps in the right order.'},
      items:['Fülle zuerst Erde in den Blumentopf.','Drücke dann mit dem Finger ein kleines Loch in die Erde.','Lege danach einen Samen in das Loch.','Bedecke den Samen anschließend mit Erde.','Gieße zum Schluss vorsichtig etwas Wasser darüber.'], h:'ktAnleitung', pts:2},
    {t:'match', q:'Welche Anredeform ist das?', tr:{ru:'Какая это форма обращения?',en:'Which form of address is it?'},
      pairs:[['„Falte das Blatt.“','du-Form'],['„Man faltet das Blatt.“','man-Form'],['„Falten Sie das Blatt.“','Sie-Form']], h:'ktAnleitung', pts:3},
    M('Wie heißt die Befehlsform (du-Form) von „nehmen“?','Как звучит повелительная форма (du-Form) от „nehmen“?','What is the command form (du-form) of „nehmen“?',
      ['Nimm!','Nehm!','Nimmst!']),
    {t:'text', q:'Schreibe die Befehlsform (du-Form):\ndu rührst → ___ den Teig!', tr:{ru:'Напиши повелительную форму (du-Form): du rührst → ___ den Teig!',en:'Write the command form (du-form): du rührst → ___ den Teig!'}, a:['Rühre','Rühr','Rühre!','Rühr!'], h:'ktAnleitung', pts:1},
    M('Welcher Satz ist am genauesten?','Какое предложение самое точное?','Which sentence is the most exact?',
      ['Schneide die Schnur 30 cm lang ab.','Schneide die Schnur irgendwie ab.','Schneide ein bisschen Schnur ab.']),
    M('Welches Verb passt am besten?\n„___ die Schraube mit dem Schraubenzieher fest.“','Какой глагол подходит лучше всего?','Which verb fits best?',
      ['Drehe','Mache','Tue']),
    TF('Richtig oder falsch?\nEine Anleitung schreibt man im Präteritum.','Верно или неверно? Инструкцию пишут в Präteritum.','True or false? Instructions are written in the past tense.', false),
    M('Welches Wort zeigt den LETZTEN Schritt an?','Какое слово показывает ПОСЛЕДНИЙ шаг?','Which word signals the LAST step?',
      ['zuletzt','zuerst','danach']),
  ]},
]);
}
Object.assign(COACH, {
  ktAnleitung: [
    {t:'say', ico:'🛠️', de:`Gleich kannst du eine Anleitung so schreiben, dass jeder sie nachmachen kann: richtige Reihenfolge, eine Anredeform, genaue Wörter.`,
                        ru:`Сейчас ты научишься писать инструкцию (Anleitung) так, чтобы каждый смог повторить: правильный порядок, одна форма обращения, точные слова.`},
    {t:'reveal', title:{de:'So ist eine Anleitung aufgebaut', ru:'Как построена инструкция'}, lines:[
      {de:'1. Überschrift: Was entsteht?', ru:'1. Überschrift (заголовок): что получится?'},
      {de:'2. Material: Was brauche ich? Mit genauen Mengen.', ru:'2. Material: что нужно? С точным количеством.'},
      {de:'3. Schritte: der Reihe nach, im Präsens.', ru:'3. Schritte (шаги): по порядку, в Präsens.'},
      {de:'4. Schluss: ein Tipp oder ein Wunsch.', ru:'4. Schluss (конец): совет или пожелание.'}]},
    {t:'order', q:'Ordne die Teile einer Anleitung.', tr:{ru:'Расставь части инструкции по порядку.'},
      items:['Überschrift','Material','Schritte der Reihe nach','Tipp zum Schluss'],
      hint:{de:'Bevor man loslegt, muss man wissen, was man braucht.', ru:'Прежде чем начать, нужно знать, что понадобится.'},
      why:{de:'Erst der Name, dann das Material, dann die Schritte. Der Tipp kommt ganz am Ende.', ru:'Сначала название, потом материал, потом шаги. Совет – в самом конце.'}},
    {t:'say', ico:'🔢', de:`Reihenfolge-Wörter zeigen, was wann kommt: zuerst – dann – danach – anschließend – zum Schluss. Wechsle ab, damit nicht jeder Satz mit „dann“ beginnt.`,
                        ru:`Слова порядка показывают, что когда идёт: zuerst (сначала) – dann (потом) – danach (после этого) – anschließend (затем) – zum Schluss (в конце). Чередуй их, чтобы не каждое предложение начиналось с „dann“.`},
    {t:'gap', q:'Ein Bananenbrot belegen: Setze die Reihenfolge-Wörter ein.', tr:{ru:'Бутерброд с бананом: вставь слова порядка.'},
      s:'{Zuerst} schälst du die Banane. {Danach} schneidest du sie in Scheiben. {Zum Schluss} legst du die Scheiben auf das Brot.', extra:['Gestern'],
      hint:{de:'Welches Wort passt nur zum allerersten Schritt, welches nur zum letzten?', ru:'Какое слово подходит только к самому первому шагу, а какое – только к последнему?'},
      why:{de:'„Zuerst“ beginnt, „Danach“ steht in der Mitte, „Zum Schluss“ beendet. „Gestern“ erzählt von früher und passt nicht in eine Anleitung.', ru:'„Zuerst“ начинает, „Danach“ стоит в середине, „Zum Schluss“ заканчивает. „Gestern“ рассказывает о прошлом и в инструкцию не подходит.'}},
    {t:'order', q:'Einen Fahrradreifen aufpumpen: Ordne die Schritte.', tr:{ru:'Накачиваем шину велосипеда: расставь шаги.'},
      items:['Schraube zuerst die Ventilkappe ab.','Setze dann die Pumpe auf das Ventil.','Pumpe danach, bis der Reifen hart ist.','Ziehe anschließend die Pumpe ab.','Schraube zum Schluss die Kappe wieder auf.'],
      hint:{de:'Achte auf die Reihenfolge-Wörter: zuerst … zum Schluss.', ru:'Смотри на слова порядка: zuerst … zum Schluss.'},
      why:{de:'Die Kappe muss zuerst ab und kommt ganz am Ende wieder drauf. Dazwischen: Pumpe aufsetzen, pumpen, Pumpe abziehen.', ru:'Колпачок сначала снимают, а в самом конце снова надевают. Между этим: надеть насос, накачать, снять насос.'}},
    {t:'say', ico:'🗣️', de:`Entscheide dich für EINE Anredeform. du-Form: „Rühre den Teig.“ man-Form: „Man rührt den Teig.“ Sie-Form: „Rühren Sie den Teig.“ Mische sie nie!`,
                        ru:`Выбери ОДНУ форму обращения. du-Form: „Rühre den Teig.“ man-Form: „Man rührt den Teig.“ Sie-Form (для взрослых): „Rühren Sie den Teig.“ Никогда не смешивай их!`,
      ex:{de:'du rührst → Rühre!   du schneidest → Schneide!   du nimmst → Nimm!', ru:'du rührst → Rühre!   du schneidest → Schneide!   du nimmst → Nimm!'}},
    {t:'sort', q:'Welche Anredeform ist das?', tr:{ru:'Какая это форма обращения?'},
      cats:['du-Form','man-Form','Sie-Form'], items:[['Knete den Teig.',0],['Man knetet den Teig.',1],['Kneten Sie den Teig.',2],['Schneide den Apfel.',0],['Man schneidet den Apfel.',1],['Schneiden Sie den Apfel.',2],['Nimm einen Löffel.',0],['Man nimmt einen Löffel.',1]]},
    {t:'gap', typed:true, q:'Schreibe die Befehlsform (du-Form).', tr:{ru:'Напиши повелительную форму (du-Form).'},
      s:'(du klebst) → {Klebe|Kleb} das Bild auf die Karte!',
      hint:{de:'Nimm „du klebst“, streiche „du“ und die Endung -st, hänge -e an.', ru:'Возьми „du klebst“, убери „du“ и окончание -st, добавь -e.'},
      why:{de:'du klebst → kleb- + e → Klebe! Am Satzanfang groß.', ru:'du klebst → kleb- + e → Klebe! В начале предложения с большой буквы.'}},
    {t:'mark', q:'Tippe den Satz an, in dem die Anredeform NICHT zu den anderen passt.', tr:{ru:'Нажми на предложение, в котором форма обращения НЕ подходит к остальным.'},
      s:'[Nimm ein Blatt Papier.] [Falte es in der Mitte.] [*Dann klappt man die Ecken um.] [Streiche die Kanten glatt.]',
      hint:{de:'Drei Sätze sprechen dich mit „du“ an (Befehlsform). Einer nicht.', ru:'Три предложения обращаются на «ты» (повелительная форма). Одно – нет.'},
      why:{de:'„Dann klappt man …“ ist die man-Form. Richtig wäre: „Klappe dann die Ecken um.“', ru:'„Dann klappt man …“ – это man-Form. Правильно было бы: „Klappe dann die Ecken um.“'}},
    {t:'mc', q:'Welcher Satz ist am genauesten?', tr:{ru:'Какое предложение самое точное?'},
      opts:['Stecke die Zeltstange durch die rote Schlaufe.','Mach das Ding da durch.','Stecke die Stange irgendwo rein.'], a:0,
      hint:{de:'Achte auf Fachbegriffe und genaue Angaben.', ru:'Обрати внимание на термины и точные данные.'},
      why:{de:'„Zeltstange“ und „rote Schlaufe“ sagen genau, was wohin gehört. „Ding“ und „irgendwo“ helfen niemandem.', ru:'„Zeltstange“ и „rote Schlaufe“ точно говорят, что куда. „Ding“ и „irgendwo“ никому не помогут.'}},
    {t:'tf', q:'In eine Anleitung gehört der Satz: „Das war ein toller Nachmittag!“', tr:{ru:'В инструкцию подходит предложение: „Das war ein toller Nachmittag!“'}, a:false,
      why:{de:'Eine Anleitung ist sachlich: keine Gefühle, keine Erzählung, kein Präteritum.', ru:'Инструкция пишется по делу (sachlich): без чувств, без рассказа, без Präteritum.'}},
    {t:'mc', q:'Prüfe diese Anleitung:\n„Material: 2 Eier, 1 Prise Salz.\n1. Schlage die Eier in eine Schüssel.\n2. Verrühre sie mit der Milch und dem Salz.“\nWas stimmt nicht?', tr:{ru:'Проверь эту инструкцию. Что в ней не так?'},
      opts:['In der Materialliste fehlt die Milch.','Die Anredeform wechselt.','Die Schritte stehen im Präteritum.'], a:0,
      hint:{de:'Vergleiche: Kommt alles, was in den Schritten gebraucht wird, auch beim Material vor?', ru:'Сравни: всё ли, что нужно в шагах, названо в материале?'},
      why:{de:'In Schritt 2 braucht man Milch, aber sie steht nicht beim Material. Beide Schritte sind in der du-Form und im Präsens.', ru:'В шаге 2 нужно молоко, но в материале его нет. Оба шага в du-Form и в Präsens.'}},
  ],
});
Object.assign(VIDEOS, {
  ktAnleitung:{ de:[['Vorgangsbeschreibungen anfertigen','https://www.youtube.com/watch?v=0YxaleTzw2M'],['Vorgangsbeschreibung: Zähneputzen – Anleitung und Beispiel','https://www.youtube.com/watch?v=MBliOhD6EsY']] },
});

/* =====================================================================
   5) ktErzaehltext – Kapitel 7: Erzähltexte erschließen (Figuren, Ort, Zeit, Handlung)
   ===================================================================== */
Object.assign(HELP, {
ktErzaehltext:{
de:`🔍 Erzähltexte erschließen: Figuren, Ort, Zeit, Handlung
Eine Erzählung (Geschichte, Auszug aus einem Jugendbuch) ist erfunden. Um sie zu verstehen, untersuchst du sie wie ein Detektiv mit vier Fragen:

👤 WER? – FIGUREN: Wer kommt vor? Wer ist die HAUPTFIGUR (um sie dreht sich alles)? Wer sind Nebenfiguren? Wie ist die Figur: Aussehen, Eigenschaften, Gefühle? (In Geschichten sagt man „Figur“, nicht „Person“ – sie ist ja erfunden.)
📍 WO? – ORT: Schule, Burg, Wald …
🕰️ WANN? – ZEIT: nachts, im Winter, vor 100 Jahren …
🎬 WAS PASSIERT? – HANDLUNG: die Ereignisse der Reihe nach, in HANDLUNGSSCHRITTEN:
   Ausgangslage → Problem → Höhepunkt (spannendste Stelle) → Lösung / Ende

👁️ WER ERZÄHLT?
• Ich-Erzähler: „Ich schlich die Treppe hinauf.“ – erlebt selbst mit.
• Er-/Sie-Erzähler: „Mila schlich die Treppe hinauf.“ – erzählt über die Figuren.
Der Erzähler ist nicht der Autor: Die Autorin erfindet auch den Erzähler.

🧾 BELEGEN: Jede Aussage über den Text beweist du mit einer Textstelle:
„Tom ist ängstlich. Das sieht man daran, dass seine Knie zittern (Zeile 4).“
Eigenschaften stehen oft nicht direkt da – du erkennst sie an dem, was die Figur tut, sagt und fühlt.

👣 So gehst du vor: 1. Text lesen, Unbekanntes klären. 2. W-Fragen beantworten und Stellen markieren. 3. Text in Abschnitte teilen, jedem eine Überschrift geben. 4. Den Inhalt mit eigenen Worten im PRÄSENS wiedergeben.

⚠️ Typische Fehler: Autor und Erzähler verwechseln · nur behaupten, nichts belegen · die eigene Meinung mit dem Inhalt mischen · im Präteritum zusammenfassen.

💡 Merke: Wer? Wo? Wann? Was passiert? – und immer: Woran sehe ich das im Text?`,
ru:`🔍 Разбираем рассказ: герои, место, время, действие
Рассказ (Erzählung, Geschichte, отрывок из детской книги) выдуман. Чтобы понять его, исследуй текст как детектив – с помощью четырёх вопросов:

👤 WER? – ГЕРОИ (Figuren): кто участвует? Кто ГЛАВНЫЙ ГЕРОЙ (Hauptfigur – вокруг него всё вертится)? Кто второстепенные герои (Nebenfiguren)? Какой герой: внешность, черты характера (Eigenschaften), чувства? (В рассказах говорят „Figur“, а не „Person“ – ведь герой выдуман.)
📍 WO? – МЕСТО (Ort): школа, замок, лес …
🕰️ WANN? – ВРЕМЯ (Zeit): ночью, зимой, 100 лет назад …
🎬 WAS PASSIERT? – ДЕЙСТВИЕ (Handlung): события по порядку, по шагам (Handlungsschritte):
   исходная ситуация → проблема → кульминация (Höhepunkt – самое напряжённое место) → развязка / конец

👁️ КТО РАССКАЗЫВАЕТ? (Erzähler)
• Ich-Erzähler: „Ich schlich die Treppe hinauf.“ – сам участвует в событиях.
• Er-/Sie-Erzähler: „Mila schlich die Treppe hinauf.“ – рассказывает о героях.
Рассказчик – это не автор: автор придумывает и рассказчика тоже.

🧾 ДОКАЗЫВАЙ (belegen): каждое утверждение о тексте подтверждай местом из текста:
„Tom ist ängstlich. Das sieht man daran, dass seine Knie zittern (Zeile 4).“
Черты характера часто не названы прямо – их видно по тому, что герой делает, говорит и чувствует.

👣 Порядок действий: 1. Прочитать текст, выяснить непонятное. 2. Ответить на W-вопросы и отметить места в тексте. 3. Разделить текст на части и дать каждой заголовок. 4. Пересказать содержание своими словами в PRÄSENS.

⚠️ Типичные ошибки: путать автора и рассказчика · утверждать и не доказывать · смешивать своё мнение с содержанием · пересказывать в Präteritum.

💡 Запомни: Wer? Wo? Wann? Was passiert? – и всегда: по чему я это вижу в тексте?`,
en:`🔍 Understanding stories: characters, place, time, plot
A story (Erzählung, Geschichte, an extract from a children’s novel) is invented. To understand it, examine it like a detective with four questions:

👤 WER? – CHARACTERS (Figuren): who appears? Who is the MAIN CHARACTER (Hauptfigur – everything is about them)? Who are minor characters (Nebenfiguren)? What is the character like: looks, qualities (Eigenschaften), feelings? (In stories we say „Figur“, not „Person“ – the character is invented.)
📍 WO? – PLACE (Ort): school, castle, forest …
🕰️ WANN? – TIME (Zeit): at night, in winter, 100 years ago …
🎬 WAS PASSIERT? – PLOT (Handlung): the events in order, in plot steps (Handlungsschritte):
   starting situation → problem → climax (Höhepunkt, the most exciting part) → solution / ending

👁️ WHO TELLS THE STORY? (Erzähler)
• First-person narrator (Ich-Erzähler): „Ich schlich die Treppe hinauf.“ – takes part.
• Third-person narrator (Er-/Sie-Erzähler): „Mila schlich die Treppe hinauf.“ – tells about the characters.
The narrator is not the author: the author invents the narrator too.

🧾 GIVE EVIDENCE (belegen): prove every statement about the text with a passage:
„Tom ist ängstlich. Das sieht man daran, dass seine Knie zittern (Zeile 4).“
Qualities are often not stated directly – you see them in what the character does, says and feels.

👣 Step by step: 1. Read the text, clear up what is unknown. 2. Answer the W-questions and mark the passages. 3. Divide the text into sections and give each a heading. 4. Retell the content in your own words in the PRESENT tense.

⚠️ Typical mistakes: mixing up author and narrator · only claiming, no evidence · mixing your own opinion with the content · summarising in the past tense.

💡 Remember: Wer? Wo? Wann? Was passiert? – and always: where do I see that in the text?`},
});
addLessons([
  ['ktErzaehltext', 5, 'german', 'Erzähltexte erschließen: Figuren, Ort, Zeit, Handlung', 'Разбираем рассказ: герои, место, время, действие', 'Understanding stories: characters, place, time, plot'],
]);
{
const M=(q,ru,en,opts)=>({t:'mc',q,tr:{ru,en},opts,a:0,h:'ktErzaehltext',pts:1});
const TF=(q,ru,en,a)=>({t:'tf',q,tr:{ru,en},a,h:'ktErzaehltext',pts:1});
addTests([
{ id:'kt5-erzaehltext', grade:5, subject:'german', icon:'🔦',
  title:{de:'Eine Erzählung untersuchen: Das Licht im Geräteschuppen',ru:'Разбираем рассказ: свет в сарае',en:'Examining a story: the light in the shed'},
  desc:{de:'Figuren, Ort, Zeit, Handlung – und immer mit Beleg',ru:'Герои, место, время, действие – и всегда с доказательством',en:'Characters, place, time, plot – always with evidence'},
  reading:{title:'Das Licht im Geräteschuppen',
    text:`Es war schon fast dunkel, als Selin ihr Fahrrad am Sportplatz der Schule abstellte. Sie hatte ihren Turnbeutel vergessen – ausgerechnet heute, an einem nebligen Novemberabend.
Da sah sie es: Im alten Geräteschuppen flackerte ein Licht. Selins Herz klopfte bis zum Hals. „Da ist bestimmt niemand“, flüsterte sie und ging trotzdem auf Zehenspitzen näher.
Plötzlich quietschte die Tür. Etwas Weißes huschte heraus! Selin schrie auf und ließ den Fahrradschlüssel fallen.
„Entschuldigung!“, rief eine bekannte Stimme. Es war Herr Okafor, der Hausmeister, mit einer Taschenlampe in der Hand. Über seiner Schulter hing ein weißes Tornetz. „Ich repariere nur das Netz für das Spiel morgen.“
Selin musste lachen. Herr Okafor leuchtete ihr den Weg zur Turnhalle, und dort lag der Turnbeutel noch auf der Bank.`},
  qs:[
    M('Wer ist die Hauptfigur?','Кто главный герой?','Who is the main character?',
      ['Selin','Herr Okafor','eine Mitschülerin']),
    M('Wo spielt die Geschichte?','Где происходит действие?','Where is the story set?',
      ['am Sportplatz der Schule','in einem Wald','bei Selin zu Hause']),
    M('Wann spielt die Geschichte?','Когда происходит действие?','When is the story set?',
      ['an einem nebligen Novemberabend','an einem warmen Sommermorgen','in der großen Pause']),
    M('Welche Textstelle belegt, dass Selin Angst hat?','Какое место в тексте доказывает, что Селин страшно?','Which passage proves that Selin is afraid?',
      ['„Selins Herz klopfte bis zum Hals.“','„Selin musste lachen.“','„Sie hatte ihren Turnbeutel vergessen.“']),
    {t:'order', q:'Bringe die Handlungsschritte in die richtige Reihenfolge.', tr:{ru:'Расставь шаги действия в правильном порядке.',en:'Put the plot steps in the right order.'},
      items:['Selin kommt zum Sportplatz, weil sie ihren Turnbeutel vergessen hat.','Sie sieht ein flackerndes Licht im Geräteschuppen.','Etwas Weißes huscht aus der Tür und Selin schreit auf.','Es ist nur der Hausmeister mit einem Tornetz.','Selin findet ihren Turnbeutel in der Turnhalle.'], h:'ktErzaehltext', pts:2},
    M('Welche Stelle ist der Höhepunkt der Geschichte?','Какое место – кульминация (Höhepunkt) рассказа?','Which part is the climax of the story?',
      ['Etwas Weißes huscht aus der Tür und Selin schreit auf.','Selin stellt ihr Fahrrad ab.','Selin findet den Turnbeutel auf der Bank.']),
    M('Wer erzählt die Geschichte?','Кто рассказывает историю?','Who tells the story?',
      ['ein Er-/Sie-Erzähler','ein Ich-Erzähler','Herr Okafor']),
    TF('Richtig oder falsch?\nSelin ist mutig. Das sieht man daran, dass sie trotz ihrer Angst näher an den Schuppen herangeht.','Верно или неверно? Селин смелая: это видно по тому, что она, несмотря на страх, подходит ближе к сараю.','True or false? Selin is brave: you can see that because she goes closer to the shed in spite of her fear.', true),
    M('Was war das „Weiße“ in Wirklichkeit?','Чем на самом деле было это «белое»?','What was the “white thing” really?',
      ['ein Tornetz','ein Gespenst','ein Bettlaken']),
  ]},
{ id:'kt5-erzaehltext-2', grade:5, subject:'german', icon:'⚽',
  title:{de:'Eine Erzählung untersuchen: Der neue Mitspieler',ru:'Разбираем рассказ: новый игрок',en:'Examining a story: the new player'},
  desc:{de:'Erzähler erkennen, Eigenschaften belegen, Inhalt wiedergeben',ru:'Определи рассказчика, докажи черты характера, перескажи содержание',en:'Spot the narrator, prove qualities, retell the content'},
  reading:{title:'Der neue Mitspieler',
    text:`Ich stand am Rand des Bolzplatzes und knetete meinen Schal. Seit drei Tagen wohnte ich in dieser Stadt und kannte niemanden. Die anderen Kinder wählten gerade ihre Mannschaften. Keiner sah zu mir herüber.
Da rollte der Ball direkt vor meine Füße. Ohne nachzudenken, schoss ich ihn zurück – genau in die obere Ecke des Tores. Für einen Moment war es still.
„Wow! Wie heißt du?“, rief ein Mädchen mit roten Handschuhen.
„Davit“, sagte ich leise.
„Davit spielt bei uns!“, entschied sie und winkte mich heran. Mein Schal flog in die Tasche.`},
  qs:[
    M('Wer erzählt diese Geschichte?','Кто рассказывает эту историю?','Who tells this story?',
      ['ein Ich-Erzähler','ein Er-/Sie-Erzähler','das Mädchen mit den roten Handschuhen']),
    M('Wie heißt die Hauptfigur?','Как зовут главного героя?','What is the main character called?',
      ['Davit','Ben','Das erfährt man nicht.']),
    M('Wo spielt die Geschichte?','Где происходит действие?','Where is the story set?',
      ['auf einem Bolzplatz','in einer Turnhalle','im Klassenzimmer']),
    M('Welche Textstelle zeigt, dass Davit am Anfang unsicher ist?','Какое место показывает, что вначале Давит чувствует себя неуверенно?','Which passage shows that Davit is unsure at the beginning?',
      ['„Ich stand am Rand des Bolzplatzes und knetete meinen Schal.“','„Mein Schal flog in die Tasche.“','„Da rollte der Ball direkt vor meine Füße.“']),
    M('Welches Ereignis verändert alles für Davit?','Какое событие всё меняет для Давита?','Which event changes everything for Davit?',
      ['Er schießt den Ball genau ins Tor.','Die Kinder wählen ihre Mannschaften.','Er zieht in eine neue Stadt.']),
    TF('Richtig oder falsch?\nDavit wohnt schon seit vielen Jahren in der Stadt.','Верно или неверно? Давит уже много лет живёт в этом городе.','True or false? Davit has lived in the town for many years.', false),
    M('Wie ist das Mädchen mit den roten Handschuhen? Denke an das, was sie tut und sagt.','Какая девочка в красных перчатках? Подумай о том, что она делает и говорит.','What is the girl with the red gloves like? Think of what she does and says.',
      ['offen und entschlossen','schüchtern und still','unfreundlich und neidisch']),
    M('Welcher Satz gibt den Inhalt richtig wieder (eigene Worte, Präsens)?','Какое предложение правильно передаёт содержание (своими словами, Präsens)?','Which sentence retells the content correctly (own words, present tense)?',
      ['Davit ist neu in der Stadt und darf nach einem tollen Schuss mitspielen.','Davit war neu in der Stadt und durfte nach einem tollen Schuss mitspielen.','Ich finde, Davit ist ein sehr netter Junge.']),
  ]},
]);
}
Object.assign(COACH, {
  ktErzaehltext: [
    {t:'say', ico:'🔍', de:`Gleich untersuchst du eine Geschichte wie ein Detektiv: Du findest Figuren, Ort, Zeit und Handlung – und beweist alles mit dem Text.`,
                        ru:`Сейчас ты будешь исследовать рассказ как детектив: найдёшь героев (Figuren), место (Ort), время (Zeit) и действие (Handlung) – и докажешь всё текстом.`},
    {t:'say', ico:'👤', de:`Vier Fragen öffnen jede Geschichte: Wer? Wo? Wann? Was passiert? Die wichtigste Figur heißt Hauptfigur. Man sagt „Figur“, weil sie erfunden ist.`,
                        ru:`Четыре вопроса открывают любой рассказ: Wer? Wo? Wann? Was passiert? Самый важный герой – Hauptfigur (главный герой). Говорят „Figur“, потому что герой выдуман.`},
    {t:'mark', q:'Tippe an, WO die Geschichte spielt.', tr:{ru:'Нажми на то, ГДЕ происходит действие.'},
      s:'[Um Mitternacht] [schlich] [Kater Mo] [*durch die leere Bäckerei].',
      hint:{de:'Gesucht ist der Ort, nicht die Zeit.', ru:'Нужно место, а не время.'},
      why:{de:'„durch die leere Bäckerei“ ist der Ort. „Um Mitternacht“ ist die Zeit, „Kater Mo“ die Figur.', ru:'„durch die leere Bäckerei“ – место. „Um Mitternacht“ – время, „Kater Mo“ – герой.'}},
    {t:'sort', q:'Was erfährst du hier: Figur, Ort oder Zeit?', tr:{ru:'Что ты здесь узнаёшь: героя, место или время?'},
      cats:['Figur','Ort','Zeit'], items:[['die freche Hexe Zilly',0],['im Keller',1],['um Mitternacht',2],['auf dem Dachboden',1],['ein ängstlicher Ritter',0],['in den Sommerferien',2],['am Bahnhof',1],['Hausmeister Krause',0],['früh am Morgen',2]]},
    {t:'say', ico:'🎬', de:`Die Handlung ist das, was passiert – der Reihe nach. Meist gibt es ein Problem, dann den Höhepunkt (die spannendste Stelle) und am Ende eine Lösung.`,
                        ru:`Handlung (действие) – это то, что происходит, по порядку. Обычно есть проблема, потом кульминация (Höhepunkt – самое напряжённое место) и в конце развязка.`},
    {t:'order', q:'Ordne die Handlungsschritte dieser kleinen Geschichte.', tr:{ru:'Расставь шаги действия этой маленькой истории.'},
      items:['Paul findet auf dem Dachboden eine alte Kiste.','Er öffnet neugierig den Deckel.','Eine Maus springt heraus und Paul erschrickt.','Paul lacht und holt der Maus ein Stück Käse.'],
      hint:{de:'Erst muss er die Kiste finden, bevor er sie öffnen kann.', ru:'Сначала он должен найти сундук, а уже потом открыть его.'},
      why:{de:'Finden → öffnen → Schreck (Höhepunkt) → Lachen (Lösung). So entsteht die Reihenfolge.', ru:'Найти → открыть → испуг (кульминация) → смех (развязка). Так получается порядок.'}},
    {t:'say', ico:'👁️', de:`Wer erzählt? Der Ich-Erzähler erlebt selbst mit: „Ich rannte los.“ Der Er-/Sie-Erzähler berichtet über die Figuren: „Lena rannte los.“ Der Erzähler ist nicht der Autor!`,
                        ru:`Кто рассказывает? Ich-Erzähler сам участвует: „Ich rannte los.“ Er-/Sie-Erzähler рассказывает о героях: „Lena rannte los.“ Рассказчик (Erzähler) – это не автор!`},
    {t:'sort', q:'Welcher Erzähler spricht hier?', tr:{ru:'Какой рассказчик здесь говорит?'},
      cats:['Ich-Erzähler','Er-/Sie-Erzähler'], items:[['„Ich hielt den Atem an.“',0],['„Lena hielt den Atem an.“',1],['„Mein Herz raste.“',0],['„Der Junge rannte los.“',1],['„Wir versteckten uns.“',0],['„Sie versteckten sich.“',1]]},
    {t:'say', ico:'🧾', de:`Eigenschaften stehen oft nicht direkt im Text. Du erkennst sie an dem, was die Figur tut, sagt und fühlt. Diese Textstelle ist dein Beleg (Beweis).`,
                        ru:`Черты характера (Eigenschaften) часто не названы прямо. Их видно по тому, что герой делает, говорит и чувствует. Это место в тексте – твоё доказательство (Beleg).`,
      ex:{de:'Tom ist hilfsbereit. Das sieht man daran, dass er Omas Tasche trägt.', ru:'Tom ist hilfsbereit. Das sieht man daran, dass er Omas Tasche trägt.'}},
    {t:'mc', q:'„Mias Stimme zitterte, und sie wagte kaum zu atmen, als sie die Kellertür öffnete.“\nWas erfährst du über Mia?', tr:{ru:'Что ты узнаёшь о Мии из этого предложения?'},
      opts:['Sie hat Angst.','Sie ist fröhlich.','Sie langweilt sich.'], a:0,
      hint:{de:'Wann zittert die Stimme und man hält den Atem an?', ru:'Когда дрожит голос и человек затаивает дыхание?'},
      why:{de:'Zitternde Stimme und kaum atmen sind Zeichen für Angst – auch wenn das Wort „Angst“ nicht dasteht.', ru:'Дрожащий голос и затаённое дыхание – признаки страха, хотя слова „Angst“ в тексте нет.'}},
    {t:'match', q:'Was tut die Figur – und welche Eigenschaft zeigt das?', tr:{ru:'Что делает герой – и какую черту характера это показывает?'},
      pairs:[['teilt sein Pausenbrot','hilfsbereit'],['springt als Erste ins kalte Wasser','mutig'],['versteckt sich hinter der Mutter','schüchtern'],['fragt bei allem „Warum?“','neugierig']]},
    {t:'gap', q:'Belege die Eigenschaft mit der Textstelle.', tr:{ru:'Докажи черту характера местом из текста.'},
      s:'Tom ist {mutig}. Das sieht man {daran}, dass er allein in den dunklen Keller {geht}.', extra:['feige','darum'],
      hint:{de:'Die feste Formulierung heißt: „Das sieht man daran, dass …“', ru:'Устойчивая формулировка: „Das sieht man daran, dass …“'},
      why:{de:'Wer allein in den dunklen Keller geht, ist mutig. Mit „Das sieht man daran, dass …“ nennst du den Beleg.', ru:'Кто один идёт в тёмный подвал, тот смелый (mutig). Словами „Das sieht man daran, dass …“ ты называешь доказательство.'}},
    {t:'tf', q:'Wenn in einer Geschichte „ich“ steht, erzählt immer die Autorin selbst von ihrem Leben.', tr:{ru:'Если в рассказе стоит „ich“, значит, автор всегда рассказывает о своей жизни.'}, a:false,
      why:{de:'Auch der Ich-Erzähler ist erfunden. Eine Autorin kann als Junge, als Gespenst oder als Hund erzählen.', ru:'Ich-Erzähler тоже выдуман. Автор может рассказывать от лица мальчика, привидения или собаки.'}},
  ],
});
Object.assign(VIDEO_ALIAS, { ktErzaehltext:'dxErzaehlung' });

/* =====================================================================
   6) ktUeberarbeiten – Kapitel 9: Texte überarbeiten (Umstell-, Ersatz-, Erweiterungsprobe, ESAU)
   ===================================================================== */
Object.assign(HELP, {
ktUeberarbeiten:{
de:`✏️ Texte überarbeiten: Umstell-, Ersatz- und Erweiterungsprobe
Kein Text ist beim ersten Schreiben fertig. Mit vier Werkzeugen machst du aus einem langweiligen Text einen guten. Merkwort: ESAU = Ergänzen, Streichen, Austauschen, Umstellen.

🔀 UMSTELLEN (Umstellprobe): Beginnen alle Sätze gleich? Stelle ein anderes Satzglied an den Anfang.
✗ Ich stand um sieben Uhr auf. Ich ging dann zum Bus. Ich traf dort Ben.
✓ Um sieben Uhr stand ich auf. Dann ging ich zum Bus. Dort traf ich Ben.
⚠️ Das gebeugte Verb bleibt an ZWEITER Stelle: „Dann GING ich …“ (nicht: „Dann ich ging“).
Wörter, die beim Umstellen zusammenbleiben, bilden EIN Satzglied.

🔁 AUSTAUSCHEN (Ersatzprobe): Wiederholt sich ein Wort? Ersetze es
• durch ein Pronomen: Der Hund bellt. DER HUND → ER rennt los.
• durch ein treffenderes Wort: sagen → flüstern, rufen, antworten · gehen → schleichen, rennen · schön → gemütlich, bunt

➕ ERGÄNZEN (Erweiterungsprobe): Ist der Satz zu knapp? Füge genaue Angaben hinzu: Wann? Wo? Wie? Warum? Welcher?
Der Hund bellt. → Der kleine Hund bellt nachts laut im Garten.

✂️ STREICHEN (Weglassprobe): Weg mit Überflüssigem und Doppeltem:
✗ Der nasse Regen fiel von oben herunter. ✓ Der Regen fiel.
Auch Füllwörter wie „irgendwie“, „halt“ oder „und dann, und dann“ können weg.

👣 So gehst du vor: 1. Text laut lesen. 2. Satzanfänge anschauen → umstellen. 3. Wiederholungen suchen → austauschen. 4. Zu knappe Stellen → ergänzen. 5. Überflüssiges → streichen. 6. Zum Schluss die Rechtschreibung prüfen.

⚠️ Typische Fehler: „Dann ich ging …“ (Verb nicht an zweiter Stelle) · falsches Pronomen (das Mädchen → es, die Katze → sie) · so viel ergänzen, dass der Satz unübersichtlich wird.

💡 Merke: ESAU – Ergänzen, Streichen, Austauschen, Umstellen.`,
ru:`✏️ Улучшаем тексты: перестановка, замена и расширение
Ни один текст не готов с первого раза. Четыре инструмента превращают скучный текст в хороший. Слово-подсказка: ESAU = Ergänzen (дополнить), Streichen (вычеркнуть), Austauschen (заменить), Umstellen (переставить).

🔀 UMSTELLEN (Umstellprobe – перестановка): все предложения начинаются одинаково? Поставь в начало другой член предложения (Satzglied).
✗ Ich stand um sieben Uhr auf. Ich ging dann zum Bus. Ich traf dort Ben.
✓ Um sieben Uhr stand ich auf. Dann ging ich zum Bus. Dort traf ich Ben.
⚠️ Спрягаемый глагол остаётся на ВТОРОМ месте: „Dann GING ich …“ (а не как в русском: „Dann ich ging“).
Слова, которые при перестановке остаются вместе, – это ОДИН член предложения.

🔁 AUSTAUSCHEN (Ersatzprobe – замена): слово повторяется? Замени его
• местоимением (Pronomen): Der Hund bellt. DER HUND → ER rennt los.
• более точным словом: sagen → flüstern, rufen, antworten · gehen → schleichen, rennen · schön → gemütlich, bunt

➕ ERGÄNZEN (Erweiterungsprobe – расширение): предложение слишком короткое? Добавь точные сведения: Wann? Wo? Wie? Warum? Welcher?
Der Hund bellt. → Der kleine Hund bellt nachts laut im Garten.

✂️ STREICHEN (Weglassprobe – сокращение): убери лишнее и повторы:
✗ Der nasse Regen fiel von oben herunter. ✓ Der Regen fiel.
Слова-паразиты (Füllwörter) „irgendwie“, „halt“ или „und dann, und dann“ тоже можно убрать.

👣 Порядок действий: 1. Прочитать текст вслух. 2. Посмотреть на начала предложений → переставить. 3. Найти повторы → заменить. 4. Слишком короткие места → дополнить. 5. Лишнее → вычеркнуть. 6. В конце проверить правописание.

⚠️ Типичные ошибки: „Dann ich ging …“ (глагол не на втором месте) · неверное местоимение (das Mädchen → es, die Katze → sie) · добавить так много, что предложение стало запутанным.

💡 Запомни: ESAU – Ergänzen, Streichen, Austauschen, Umstellen.`,
en:`✏️ Revising texts: moving, replacing and extending
No text is finished after the first draft. Four tools turn a dull text into a good one. Memory word: ESAU = Ergänzen (add), Streichen (delete), Austauschen (replace), Umstellen (move).

🔀 UMSTELLEN (Umstellprobe – moving): do all sentences start the same way? Put a different sentence part (Satzglied) first.
✗ Ich stand um sieben Uhr auf. Ich ging dann zum Bus. Ich traf dort Ben.
✓ Um sieben Uhr stand ich auf. Dann ging ich zum Bus. Dort traf ich Ben.
⚠️ The conjugated verb stays in SECOND position: „Dann GING ich …“ (not: „Dann ich ging“).
Words that stay together when you move them form ONE sentence part.

🔁 AUSTAUSCHEN (Ersatzprobe – replacing): is a word repeated? Replace it
• with a pronoun: Der Hund bellt. DER HUND → ER rennt los.
• with a more precise word: sagen → flüstern, rufen, antworten · gehen → schleichen, rennen · schön → gemütlich, bunt

➕ ERGÄNZEN (Erweiterungsprobe – extending): is the sentence too bare? Add exact details: Wann? Wo? Wie? Warum? Welcher?
Der Hund bellt. → Der kleine Hund bellt nachts laut im Garten.

✂️ STREICHEN (Weglassprobe – deleting): away with anything unnecessary or said twice:
✗ Der nasse Regen fiel von oben herunter. ✓ Der Regen fiel.
Filler words like „irgendwie“, „halt“ or „und dann, und dann“ can go too.

👣 Step by step: 1. Read the text aloud. 2. Look at the sentence beginnings → move. 3. Find repetitions → replace. 4. Bare spots → add. 5. Unnecessary bits → delete. 6. Finally check the spelling.

⚠️ Typical mistakes: „Dann ich ging …“ (verb not in second position) · wrong pronoun (das Mädchen → es, die Katze → sie) · adding so much that the sentence gets confusing.

💡 Remember: ESAU – Ergänzen, Streichen, Austauschen, Umstellen.`},
});
addLessons([
  ['ktUeberarbeiten', 5, 'german', 'Texte überarbeiten: Umstell-, Ersatz- & Erweiterungsprobe', 'Улучшаем тексты: перестановка, замена, расширение (ESAU)', 'Revising texts: moving, replacing & extending'],
]);
{
const M=(q,ru,en,opts)=>({t:'mc',q,tr:{ru,en},opts,a:0,h:'ktUeberarbeiten',pts:1});
const TF=(q,ru,en,a)=>({t:'tf',q,tr:{ru,en},a,h:'ktUeberarbeiten',pts:1});
addTests([
{ id:'kt5-ueberarbeiten', grade:5, subject:'german', icon:'✏️',
  title:{de:'Texte überarbeiten: Die vier Werkzeuge',ru:'Улучшаем тексты: четыре инструмента',en:'Revising texts: the four tools'},
  desc:{de:'Umstellen, austauschen, ergänzen, streichen',ru:'Переставить, заменить, дополнить, вычеркнуть',en:'Move, replace, add, delete'},
  qs:[
    {t:'match', q:'ESAU: Ordne jedem Werkzeug zu, was man damit macht.', tr:{ru:'ESAU: подбери к каждому инструменту, что им делают.',en:'ESAU: match each tool with what you do with it.'},
      pairs:[['Ergänzen','genaue Angaben hinzufügen'],['Streichen','Überflüssiges weglassen'],['Austauschen','ein Wort durch ein besseres ersetzen'],['Umstellen','Satzglieder an einen anderen Platz setzen']], h:'ktUeberarbeiten', pts:4},
    M('Welche Umstellung ist richtig?\n„Wir fahren morgen nach Köln.“','Какая перестановка правильная?','Which rearrangement is correct?',
      ['Morgen fahren wir nach Köln.','Morgen wir fahren nach Köln.','Nach Köln wir morgen fahren.']),
    M('Welches Pronomen ersetzt die Wiederholung?\n„Die Katze sitzt am Fenster. Die Katze beobachtet die Vögel.“','Какое местоимение заменит повтор?','Which pronoun replaces the repetition?',
      ['Sie','Er','Es']),
    M('Welches Verb ist treffender als „sagte“?\n„Hilfe!“, sagte Tim laut.','Какой глагол точнее, чем „sagte“?','Which verb is more precise than „sagte“?',
      ['schrie','flüsterte','murmelte']),
    M('Aus „Das Mädchen lacht.“ soll mit der Erweiterungsprobe ein genauerer Satz werden. Welcher passt?','Из „Das Mädchen lacht.“ нужно сделать более точное предложение (Erweiterungsprobe). Какое подходит?','“Das Mädchen lacht.” is to become more exact (Erweiterungsprobe). Which one fits?',
      ['Das kleine Mädchen lacht fröhlich auf der Schaukel.','Es lacht.','Lacht das Mädchen?']),
    M('Welches Wort ist überflüssig und kann gestrichen werden?\n„Der runde Ball rollte ins Tor.“','Какое слово лишнее и его можно вычеркнуть?','Which word is unnecessary and can be deleted?',
      ['runde','Ball','Tor']),
    TF('Richtig oder falsch?\nBei der Umstellprobe bleibt das gebeugte Verb im Aussagesatz an zweiter Stelle.','Верно или неверно? При перестановке спрягаемый глагол в повествовательном предложении остаётся на втором месте.','True or false? When you rearrange a statement, the conjugated verb stays in second position.', true),
    {t:'order', q:'Stelle die Zeitangabe an den Anfang und baue den Satz.', tr:{ru:'Поставь указание времени в начало и собери предложение.',en:'Put the time first and build the sentence.'},
      items:['Nach der Schule','spielt','Emre','Fußball.'], h:'ktUeberarbeiten', pts:2},
    M('Welches Verb passt am besten?\n„Der Dieb ___ leise durch den Flur.“','Какой глагол подходит лучше всего?','Which verb fits best?',
      ['schlich','stampfte','polterte']),
  ]},
{ id:'kt5-ueberarbeiten-2', grade:5, subject:'german', icon:'🐐',
  title:{de:'Einen Entwurf überarbeiten: Der Ausflug',ru:'Улучшаем черновик: экскурсия',en:'Revising a draft: the trip'},
  desc:{de:'Hilf Mira, ihren Text mit ESAU besser zu machen',ru:'Помоги Мире улучшить текст с помощью ESAU',en:'Help Mira improve her text with ESAU'},
  reading:{title:'Miras Entwurf: Unser Ausflug',
    text:`(1) Wir fuhren am Freitag mit dem Bus zum Bauernhof.
(2) Wir sahen dort viele Tiere.
(3) Wir durften die Ziegen füttern.
(4) Die Ziegen waren sehr frech.
(5) Die Ziegen fraßen sogar mein Pausenbrot.
(6) Der Bauer sagte: „Passt gut auf eure Taschen auf!“
(7) Es war irgendwie halt ein schöner Tag.`},
  qs:[
    M('Was fällt an den Sätzen 1 bis 3 auf?','Что бросается в глаза в предложениях 1–3?','What do you notice about sentences 1 to 3?',
      ['Alle beginnen mit „Wir“.','Alle sind Fragen.','Alle stehen im Präsens.']),
    M('Wie heißt Satz 1 richtig, wenn die Zeitangabe vorn steht?','Как правильно звучит предложение 1, если указание времени стоит в начале?','What is sentence 1 when the time comes first?',
      ['Am Freitag fuhren wir mit dem Bus zum Bauernhof.','Am Freitag wir fuhren mit dem Bus zum Bauernhof.','Am Freitag mit dem Bus wir fuhren zum Bauernhof.']),
    M('Wie heißt Satz 2 richtig mit „Dort“ am Anfang?','Как правильно звучит предложение 2 с „Dort“ в начале?','What is sentence 2 with „Dort“ at the beginning?',
      ['Dort sahen wir viele Tiere.','Dort wir sahen viele Tiere.','Dort viele Tiere wir sahen.']),
    M('Welches Pronomen kann „Die Ziegen“ in Satz 5 ersetzen?','Какое местоимение может заменить „Die Ziegen“ в предложении 5?','Which pronoun can replace „Die Ziegen“ in sentence 5?',
      ['Sie','Er','Es']),
    M('Welches Verb passt in Satz 6 besser als „sagte“?','Какой глагол в предложении 6 подходит лучше, чем „sagte“?','Which verb fits better than „sagte“ in sentence 6?',
      ['warnte','flüsterte','fragte']),
    M('Welche Wörter in Satz 7 sind Füllwörter und können gestrichen werden?','Какие слова в предложении 7 – слова-паразиты, которые можно вычеркнуть?','Which words in sentence 7 are fillers and can be deleted?',
      ['irgendwie halt','ein schöner Tag','Es war']),
    M('Welcher Satz erweitert Satz 2 sinnvoll (Erweiterungsprobe)?','Какое предложение удачно расширяет предложение 2 (Erweiterungsprobe)?','Which sentence extends sentence 2 in a useful way?',
      ['Dort sahen wir viele Tiere: Kühe, Hühner und zwei kleine Ferkel.','Dort sahen wir.','Sahen wir dort viele Tiere?']),
    TF('Richtig oder falsch?\nNach dem Überarbeiten prüft man zum Schluss noch die Rechtschreibung.','Верно или неверно? После улучшения текста в конце ещё проверяют правописание.','True or false? After revising you finally check the spelling.', true),
  ]},
]);
}
Object.assign(COACH, {
  ktUeberarbeiten: [
    {t:'say', ico:'✏️', de:`Gleich machst du aus einem langweiligen Text einen guten. Du lernst vier Werkzeuge. Das Merkwort ist ESAU: Ergänzen, Streichen, Austauschen, Umstellen.`,
                        ru:`Сейчас ты научишься делать из скучного текста хороший. Ты узнаешь четыре инструмента. Слово-подсказка – ESAU: Ergänzen (дополнить), Streichen (вычеркнуть), Austauschen (заменить), Umstellen (переставить).`},
    {t:'gap', q:'Was bedeutet ESAU? Setze die Wörter in der richtigen Reihenfolge ein.', tr:{ru:'Что значит ESAU? Вставь слова в правильном порядке.'},
      s:'{Ergänzen}, {Streichen}, {Austauschen}, {Umstellen}', extra:['Vorlesen'],
      hint:{de:'Schau auf die Anfangsbuchstaben: E – S – A – U.', ru:'Смотри на первые буквы: E – S – A – U.'},
      why:{de:'E = Ergänzen, S = Streichen, A = Austauschen, U = Umstellen.', ru:'E = Ergänzen, S = Streichen, A = Austauschen, U = Umstellen.'}},
    {t:'reveal', title:{de:'Umstellen: „Ich gehe nach der Schule zum Training.“', ru:'Переставляем: „Ich gehe nach der Schule zum Training.“'}, lines:[
      {de:'Problem: Schon wieder beginnt ein Satz mit „Ich“.', ru:'Проблема: опять предложение начинается с „Ich“.'},
      {de:'Satzglieder: Ich | gehe | nach der Schule | zum Training.', ru:'Члены предложения: Ich | gehe | nach der Schule | zum Training.'},
      {de:'Ein anderes Satzglied nach vorn: Nach der Schule …', ru:'Другой член предложения – вперёд: Nach der Schule …'},
      {de:'Das Verb bleibt an zweiter Stelle: Nach der Schule gehe …', ru:'Глагол остаётся на втором месте: Nach der Schule gehe …'},
      {de:'Fertig: Nach der Schule gehe ich zum Training.', ru:'Готово: Nach der Schule gehe ich zum Training.'}]},
    {t:'order', q:'Beginne mit der Zeitangabe und baue den Satz.', tr:{ru:'Начни с указания времени и собери предложение.'},
      items:['Am Samstag','besucht','Lina','ihre Oma.'],
      hint:{de:'Nach „Am Samstag“ kommt sofort das Verb.', ru:'Сразу после „Am Samstag“ идёт глагол.'},
      why:{de:'Zeitangabe an Platz 1, das Verb „besucht“ an Platz 2, dann erst „Lina“.', ru:'Время – на первом месте, глагол „besucht“ – на втором, и только потом „Lina“.'}},
    {t:'mark', q:'Tippe das gebeugte Verb an. Es steht an zweiter Stelle.', tr:{ru:'Нажми на спрягаемый глагол. Он стоит на втором месте.'},
      s:'[Heute] [*backen] [wir] [einen Kuchen].',
      hint:{de:'Welches Wort sagt, was getan wird?', ru:'Какое слово говорит, что делают?'},
      why:{de:'„backen“ ist das Verb. Es steht direkt nach dem ersten Satzglied „Heute“.', ru:'„backen“ – глагол. Он стоит сразу после первого члена предложения „Heute“.'}},
    {t:'mc', q:'Stelle um: „Der Bus kommt um acht Uhr.“\nWelcher Satz ist richtig?', tr:{ru:'Переставь: „Der Bus kommt um acht Uhr.“ Какое предложение правильное?'},
      opts:['Um acht Uhr kommt der Bus.','Um acht Uhr der Bus kommt.','Um acht Uhr kommt.'], a:0,
      hint:{de:'Zähle die Plätze: Wo steht das Verb „kommt“?', ru:'Посчитай места: где стоит глагол „kommt“?'},
      why:{de:'„Um acht Uhr“ ist Platz 1, „kommt“ Platz 2. In „Um acht Uhr der Bus kommt“ rutscht das Verb auf Platz 3 – falsch.', ru:'„Um acht Uhr“ – место 1, „kommt“ – место 2. В „Um acht Uhr der Bus kommt“ глагол уезжает на третье место – неверно.'}},
    {t:'say', ico:'🔁', de:`Austauschen: Wiederholt sich ein Nomen, nimm ein Pronomen (der Hund → er, die Katze → sie, das Kind → es). Statt „sagen“ und „gehen“ gibt es viele genauere Verben.`,
                        ru:`Austauschen (замена): если существительное повторяется, возьми местоимение (der Hund → er, die Katze → sie, das Kind → es). Вместо „sagen“ и „gehen“ есть много более точных глаголов.`},
    {t:'sort', q:'Genauere Verben: Wofür kannst du das Wort einsetzen?', tr:{ru:'Более точные глаголы: вместо какого слова его можно поставить?'},
      cats:['statt „sagen“','statt „gehen“'], items:[['flüstern',0],['rufen',0],['antworten',0],['schleichen',1],['rennen',1],['stapfen',1],['murmeln',0],['schlendern',1]]},
    {t:'gap', q:'Ersetze die Wiederholungen durch Pronomen.', tr:{ru:'Замени повторы местоимениями.'},
      s:'Mein Bruder hat ein neues Fahrrad. {Er} fährt jeden Tag damit. {Es} ist rot und hat sieben Gänge.', extra:['Sie'],
      hint:{de:'der Bruder → ? · das Fahrrad → ?', ru:'der Bruder → ? · das Fahrrad → ?'},
      why:{de:'der Bruder → er, das Fahrrad → es. Das Pronomen richtet sich nach dem Artikel des Nomens.', ru:'der Bruder → er, das Fahrrad → es. Местоимение зависит от артикля существительного.'}},
    {t:'say', ico:'➕', de:`Ergänzen: Füge genaue Angaben hinzu – Wann? Wo? Wie? Streichen: Lass weg, was doppelt oder überflüssig ist, zum Beispiel „weißer Schnee“ oder das Füllwort „irgendwie“.`,
                        ru:`Ergänzen (дополнить): добавь точные сведения – Wann? Wo? Wie? Streichen (вычеркнуть): убери то, что сказано дважды или лишнее, например „weißer Schnee“ или слово-паразит „irgendwie“.`,
      ex:{de:'Der Hund bellt. → Der kleine Hund bellt nachts laut im Garten.', ru:'Der Hund bellt. → Der kleine Hund bellt nachts laut im Garten.'}},
    {t:'mc', q:'Welches Wort kannst du streichen, ohne dass etwas fehlt?\n„Der weiße Schnee glitzerte in der Sonne.“', tr:{ru:'Какое слово можно вычеркнуть так, чтобы ничего не потерялось?'},
      opts:['weiße','Schnee','glitzerte'], a:0,
      hint:{de:'Welches Wort sagt etwas, das jeder sowieso weiß?', ru:'Какое слово говорит то, что и так всем известно?'},
      why:{de:'Schnee ist immer weiß – das Adjektiv sagt nichts Neues. Ohne „Schnee“ oder „glitzerte“ wäre der Satz kaputt.', ru:'Снег всегда белый – прилагательное не сообщает ничего нового. Без „Schnee“ или „glitzerte“ предложение развалится.'}},
    {t:'match', q:'Erweiterungsprobe: Auf welche Frage antwortet die Ergänzung?', tr:{ru:'Erweiterungsprobe: на какой вопрос отвечает дополнение?'},
      pairs:[['am Morgen','Wann?'],['im Keller','Wo?'],['ganz leise','Wie?'],['wegen des Regens','Warum?']]},
    {t:'mc', q:'Entwurf: „Ich ging in den Zoo. Ich sah einen Löwen. Ich aß ein Eis.“\nWelche Fassung ist am besten überarbeitet?', tr:{ru:'Черновик: „Ich ging in den Zoo. Ich sah einen Löwen. Ich aß ein Eis.“ Какой вариант улучшен лучше всего?'},
      opts:['Am Sonntag ging ich in den Zoo. Dort sah ich einen riesigen Löwen. Später aß ich ein Eis.','Am Sonntag ich ging in den Zoo. Dort ich sah einen Löwen. Später ich aß ein Eis.','Ich ging in den Zoo. Ich sah einen Löwen. Ich aß ein Eis. Ich ging heim.'], a:0,
      hint:{de:'Achte auf verschiedene Satzanfänge UND auf das Verb an zweiter Stelle.', ru:'Обрати внимание на разные начала предложений И на глагол на втором месте.'},
      why:{de:'Die Satzanfänge wechseln, das Verb steht immer an Platz 2, und „riesigen“ macht den Text genauer.', ru:'Начала предложений разные, глагол всегда на втором месте, а „riesigen“ делает текст точнее.'}},
  ],
});
Object.assign(VIDEOS, {
  ktUeberarbeiten:{ de:[['Satzglieder, Proben und Texte überarbeiten (Lernvideo)','https://www.youtube.com/watch?v=20k1yscX0ZE'],['Weglass-, Ersatz- und Umstellprobe','https://www.youtube.com/watch?v=ILzeyU-Goxo']] },
});
