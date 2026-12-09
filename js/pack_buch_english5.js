/* pack: school book – Advanced Lighthouse 1 (Cornelsen, ISBN 978-3-06-035837-3), class 5 English.
   Unit list from the publisher's own table of contents (PDF for exactly this ISBN):
   https://static.cornelsen.de/bgd/97/83/06/03/58/37/3/9783060358373_x1IN.pdf
   Only the unit titles are taken from the book. All lessons, sentences, examples and questions are our own. */

addBook({
  id:'lighthouse1', subject:'english', grade:5,
  title:'Advanced Lighthouse 1', pub:'Cornelsen', ed:'Advanced Edition · Band 1 (5. Schuljahr)',
  color:['#0e7c9b','#f2b632'],
  unitWord:'unit',
  src:'https://static.cornelsen.de/bgd/97/83/06/03/58/37/3/9783060358373_x1IN.pdf',
  chapters:[
    /* Welcome part before Unit 1: saying hello, what I like, classroom English */
    {n:0, title:{de:'Hello! Nice to meet you', ru:'Hello! Nice to meet you – знакомство', en:'Hello! Nice to meet you'},
      lessons:['lhHello','exImperative']},
    /* school things, a/an, plurals · days, subjects, to be, personal pronouns · places at school · school uniform */
    {n:1, title:{de:'My new school', ru:'My new school – моя новая школа', en:'My new school'},
      lessons:['exSchool','exGenitive','engArticles','engPlural','lhTimetable','exPronouns','exPossessive','engTobe','exClothes']},
    /* family · pets · homes, there is/are · my room, prepositions, question words · spelling */
    {n:2, title:{de:'My family and home', ru:'My family and home – моя семья и дом', en:'My family and home'},
      lessons:['exFamily','engHave','exAnimals','exHouse','exThereIs','exPrepPlace','exDemonstr','engQuestions','lhAlphabet']},
    /* way to school · numbers, the time, simple present · sports, hobbies, adverbs of frequency · meeting friends · feelings */
    {n:3, title:{de:'My day', ru:'My day – мой день', en:'My day'},
      lessons:['lhRoutine','exNumbers','engTime','exPrepTime','engSimplePres','exHobbies','exWordOrder','lhPlans','exBody']},
    /* I can see/hear … · simple present: negatives, questions, short answers, wh-questions · places in town · weather */
    {n:4, title:{de:'Where I live', ru:'Where I live – где я живу', en:'Where I live'},
      lessons:['engCan','exDoDoes','exTown','exWeather']},
    /* food and drinks · birthdays, dates, present progressive · party shopping, much/many/a lot of · cooking */
    {n:5, title:{de:'Enjoy!', ru:'Enjoy! – приятного аппетита и хорошего праздника', en:'Enjoy!'},
      lessons:['exFood','exProgressive','exPresVsProg','exMuchMany','exSomeAny','exMust','exReading']},
    /* optional unit: a story, at the beach, the simple past (the class-6 lessons go deeper) */
    {n:6, title:{de:'The lost dog', ru:'The lost dog – потерявшаяся собака', en:'The lost dog'},
      lessons:['lhYesterday','exPastReg','exPastIrr']},
  ],
});

/* ================= 1 · Hello! – saying hello and introducing yourself (welcome part) ================= */
Object.assign(HELP, {
lhHello:{
de:`👋 Hello! – Sich begrüßen und vorstellen

Mit ein paar festen Sätzen kannst du auf Englisch jemanden kennenlernen.

1️⃣ Begrüßen und verabschieden
• Hello! / Hi! – Hallo!
• Good morning! – Guten Morgen! (bis mittags) · Good afternoon! – Guten Tag! (nachmittags)
• Goodbye! / Bye! – Tschüss! · See you tomorrow! – Bis morgen!

2️⃣ Fragen und antworten
• What's your name? – I'm Mia. / My name is Mia.
• How old are you? – I'm eleven (years old).
• Where are you from? – I'm from Germany.
• How are you? – I'm fine, thanks. And you?
• Nice to meet you. – Nice to meet you, too. (Schön, dich kennenzulernen. – Gleichfalls.)

3️⃣ Sagen, was du magst
• My favourite colour is blue. – Meine Lieblingsfarbe ist Blau.
• I like dogs. · I don't like spiders.
• What about you? – Und du?

❗ Typische Fehler
• Das Alter sagst du mit BE, nicht mit have: I AM eleven ✓ – „I have eleven years" ✗
• „How are you?" fragt, wie es dir geht – nicht, wer du bist.
• I (ich) schreibt man immer groß.
• from = aus: I'm FROM Cologne.

✍️ Ein kurzer Text über dich:
Hello! My name is Ben. I'm eleven years old. I'm from Germany. My favourite animal is the dog. I like football.

💡 Merktrick: Gib die Frage immer zurück – „And you?" oder „What about you?". So wird aus zwei Sätzen ein echtes Gespräch.`,
ru:`👋 Hello! – здороваемся и знакомимся

С несколькими готовыми фразами ты уже можешь познакомиться по-английски.

1️⃣ Поздороваться и попрощаться
• Hello! / Hi! – Привет! Здравствуйте!
• Good morning! – Доброе утро! (до полудня) · Good afternoon! – Добрый день! (после обеда)
• Goodbye! / Bye! – До свидания! / Пока! · See you tomorrow! – До завтра!

2️⃣ Вопросы и ответы
• What's your name? – I'm Mia. / My name is Mia. – Как тебя зовут? – Я Мия.
• How old are you? – I'm eleven (years old). – Сколько тебе лет? – Мне одиннадцать.
• Where are you from? – I'm from Germany. – Откуда ты? – Я из Германии.
• How are you? – I'm fine, thanks. And you? – Как дела? – Хорошо, спасибо. А у тебя?
• Nice to meet you. – Nice to meet you, too. – Приятно познакомиться. – Мне тоже.

3️⃣ Сказать, что тебе нравится
• My favourite colour is blue. – Мой любимый цвет – синий.
• I like dogs. · I don't like spiders. – Я люблю собак. · Я не люблю пауков.
• What about you? – А ты?

❗ Типичные ошибки
• Возраст – с глаголом BE (как в немецком «Ich BIN elf»): I AM eleven ✓ – «I have eleven years» ✗. По-русски «мне одиннадцать», а по-английски «я есть одиннадцать».
• «How are you?» – это «как дела?», а не «кто ты?».
• I («я») всегда пишется с большой буквы.
• from = из: I'm FROM Cologne.

✍️ Короткий текст о себе:
Hello! My name is Ben. I'm eleven years old. I'm from Germany. My favourite animal is the dog. I like football.

💡 Запомни: всегда возвращай вопрос – «And you?» или «What about you?». Так из двух фраз получается настоящий разговор.`,
en:`👋 Hello! – Saying hello and introducing yourself

A few fixed sentences are enough to get to know somebody in English.

1️⃣ Saying hello and goodbye
• Hello! / Hi!
• Good morning! (until noon) · Good afternoon! (after noon)
• Goodbye! / Bye! · See you tomorrow!

2️⃣ Questions and answers
• What's your name? – I'm Mia. / My name is Mia.
• How old are you? – I'm eleven (years old).
• Where are you from? – I'm from Germany.
• How are you? – I'm fine, thanks. And you?
• Nice to meet you. – Nice to meet you, too.

3️⃣ Saying what you like
• My favourite colour is blue.
• I like dogs. · I don't like spiders.
• What about you?

❗ Typical mistakes
• Use BE for your age, not have: I AM eleven ✓ – "I have eleven years" ✗
• "How are you?" asks how you feel – not who you are.
• I is always a capital letter.
• from: I'm FROM Cologne.

✍️ A short text about yourself:
Hello! My name is Ben. I'm eleven years old. I'm from Germany. My favourite animal is the dog. I like football.

💡 Trick: always give the question back – "And you?" or "What about you?". That turns two sentences into a real conversation.`},
});
addLessons([
  ['lhHello',5,'english','Hello! Sich begrüßen & vorstellen','Hello! Здороваемся и знакомимся','Hello! Saying hello & introducing yourself'],
]);
addTests([
{ id:'lh5-hello', grade:5, subject:'english', icon:'👋',
  title:{de:'Hello! Nice to meet you',ru:'Hello! Знакомство',en:'Hello! Nice to meet you'},
  desc:{de:'Begrüßen, sich vorstellen, sagen, was du magst',ru:'Поздороваться, представиться, сказать, что тебе нравится',en:'Saying hello, introducing yourself, saying what you like'},
  qs:[
    {t:'match', q:'Verbinde den englischen Satz mit der deutschen Bedeutung:', tr:{ru:'Соедини английскую фразу с немецким переводом:',en:'Match the English sentence with the German meaning:'},
      pairs:[['Good morning!','Guten Morgen!'],['See you tomorrow!','Bis morgen!'],['Nice to meet you.','Schön, dich kennenzulernen.'],['How are you?','Wie geht es dir?']], h:'lhHello', pts:4},
    {t:'mc', q:'„How old are you?“ – Welche Antwort ist richtig?', tr:{ru:'„How old are you?“ – какой ответ правильный?',en:'“How old are you?” – which answer is correct?'}, opts:["I'm eleven.",'I have eleven years.',"I'm fine, thanks."], a:0, h:'lhHello', pts:1},
    {t:'mc', q:'Jemand fragt dich: „How are you?“ Was antwortest du?', tr:{ru:'Тебя спрашивают: „How are you?“ Что ты ответишь?',en:'Somebody asks you: “How are you?” What do you answer?'}, opts:["I'm fine, thanks. And you?","I'm Ben.","I'm from Germany."], a:0, h:'lhHello', pts:1},
    {t:'mc', q:'„Where are you from?“ – Welche Antwort passt?', tr:{ru:'„Where are you from?“ – какой ответ подходит?',en:'“Where are you from?” – which answer fits?'}, opts:["I'm from Germany.","I'm in class 5.","I'm eleven years old."], a:0, h:'lhHello', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„What about you?“ bedeutet „Und du?“.', tr:{ru:'Верно или неверно? „What about you?“ значит «А ты?».',en:'True or false? “What about you?” means “Und du?”.'}, a:true, h:'lhHello', pts:1},
    {t:'text', q:'Ergänze das fehlende Wort:\nNice to ___ you.', tr:{ru:'Вставь пропущенное слово: Nice to ___ you.',en:'Fill in the missing word: Nice to ___ you.'}, a:['meet'], h:'lhHello', pts:1},
    {t:'order', q:'Bringe die Wörter in die richtige Reihenfolge:', tr:{ru:'Поставь слова в правильном порядке:',en:'Put the words in the right order:'}, items:['My','favourite','colour','is','green.'], h:'lhHello', pts:2},
    {t:'mc', q:'Ein neuer Mitschüler sagt: „Nice to meet you.“ Was antwortest du?', tr:{ru:'Новый одноклассник говорит: „Nice to meet you.“ Что ты ответишь?',en:'A new classmate says: “Nice to meet you.” What do you answer?'}, opts:['Nice to meet you, too.',"I'm fine, thanks.",'Goodbye!'], a:0, h:'lhHello', pts:1},
    {t:'mc', q:'Es ist 9 Uhr morgens. Wie begrüßt du deine Lehrerin?', tr:{ru:'Сейчас 9 часов утра. Как ты поздороваешься с учительницей?',en:'It is 9 o’clock in the morning. How do you greet your teacher?'}, opts:['Good morning!','Good night!','Goodbye!'], a:0, h:'lhHello', pts:1},
    {t:'text', q:'Ergänze das fehlende Wort:\nMy ___ is Emma. I’m ten years old.', tr:{ru:'Вставь пропущенное слово: My ___ is Emma. I’m ten years old.',en:'Fill in the missing word: My ___ is Emma. I’m ten years old.'}, a:['name'], h:'lhHello', pts:1},
  ]},
]);
Object.assign(COACH, {
  lhHello: [
    {t:'say', ico:'👋', de:`Gleich kannst du auf Englisch Hallo sagen, dich vorstellen und jemanden nach Name, Alter und Herkunft fragen.`,
                        ru:`Сейчас ты научишься по-английски здороваться, представляться и спрашивать имя, возраст и откуда человек.`},
    {t:'flash', say:'en', q:'Höre zu und sprich nach. Kennst du die Bedeutung?', tr:{ru:'Послушай и повтори. Знаешь, что это значит?'}, cards:[
      ['Hello! / Hi!','Hallo! – Привет!'],
      ['Good morning!','Guten Morgen! – Доброе утро!'],
      ['Goodbye! / Bye!','Tschüss! – Пока!'],
      ['See you tomorrow!','Bis morgen! – До завтра!'],
      ['How are you?','Wie geht es dir? – Как дела?'],
      ['Nice to meet you.','Schön, dich kennenzulernen. – Приятно познакомиться.']]},
    {t:'sort', q:'Sagst du das beim Kommen oder beim Gehen?', tr:{ru:'Это говорят, когда приходят или когда уходят?'},
      cats:['kommen 👋','gehen 🚪'], items:[['Hi!',0],['Bye!',1],['Good morning!',0],['See you tomorrow!',1],['Hello!',0],['Goodbye!',1],['Good afternoon!',0],['See you later!',1]]},
    {t:'say', ico:'🙋', de:`Drei Fragen brauchst du immer: nach dem Namen, dem Alter und der Herkunft. Die Antwort beginnt jedes Mal mit I'm … (= I am, ich bin).`,
                        ru:`Три вопроса нужны всегда: про имя, возраст и откуда ты. Ответ каждый раз начинается с I'm … (= I am, «я есть»).`,
      ex:{de:`What's your name? – I'm Leo.\nHow old are you? – I'm eleven.\nWhere are you from? – I'm from Germany.`,
          ru:`What's your name? – I'm Leo. (Как тебя зовут?)\nHow old are you? – I'm eleven. (Сколько тебе лет?)\nWhere are you from? – I'm from Germany. (Откуда ты?)`}},
    {t:'match', q:'Welche Antwort passt zu welcher Frage?', tr:{ru:'Какой ответ подходит к какому вопросу?'},
      pairs:[["What's your name?","I'm Leo."],['How old are you?',"I'm twelve."],['Where are you from?',"I'm from Spain."],['How are you?',"I'm fine, thanks."]]},
    {t:'mc', q:'Du bist zehn Jahre alt. Wie sagst du das richtig?', tr:{ru:'Тебе десять лет. Как сказать это правильно?'},
      opts:["I'm ten years old.",'I have ten years.',"I'm ten years."], a:0,
      hint:{de:'Im Englischen „bist“ du dein Alter – wie im Deutschen.', ru:'В английском ты «есть» свой возраст – как в немецком «ich bin».'},
      why:{de:`Das Alter steht mit am: I'm ten oder I'm ten years old. „have“ ist hier falsch, und „years“ allein ohne „old“ geht auch nicht.`,
           ru:`Возраст называют с am: I'm ten или I'm ten years old. «have» здесь нельзя, и «years» без «old» тоже неправильно.`}},
    {t:'gap', q:'Setze die Wörter ein.', tr:{ru:'Вставь слова.'}, s:`Hello! My {name} is Nora. I'm eleven years {old}. I'm {from} Germany.`, extra:['have','colour'],
      why:{de:'My name is … · I\'m … years old · I\'m from … – drei feste Bausteine zum Vorstellen.', ru:'My name is … · I\'m … years old · I\'m from … – три готовых «кирпичика» для знакомства.'}},
    {t:'order', q:'Baue die Antwort auf „Nice to meet you.“', tr:{ru:'Собери ответ на „Nice to meet you.“'}, items:['Nice','to','meet','you,','too.']},
    {t:'tf', q:'Mit „How are you?“ fragst du nach dem Namen.', tr:{ru:'Вопросом „How are you?“ спрашивают имя.'}, a:false,
      hint:{de:'Denk an die Antwort: I\'m fine, thanks.', ru:'Вспомни ответ: I\'m fine, thanks.'},
      why:{de:'How are you? = Wie geht es dir? Nach dem Namen fragst du mit What\'s your name?', ru:'How are you? = Как дела? Имя спрашивают так: What\'s your name?'}},
    {t:'say', ico:'⭐', de:`Jetzt erzählst du, was du magst: My favourite … is … (mein Lieblings… ist …) und I like … Danach gibst du die Frage zurück: What about you?`,
                        ru:`Теперь расскажи, что тебе нравится: My favourite … is … (мой любимый … – это …) и I like … А потом верни вопрос: What about you?`,
      ex:{de:`My favourite animal is the horse. I like music. What about you?`, ru:`My favourite animal is the horse. I like music. What about you?\n(Моё любимое животное – лошадь. Я люблю музыку. А ты?)`}},
    {t:'spell', w:'favourite', say:'en', clue:{de:'Lieblings… (britisch mit -ou-)', ru:'любимый (по-британски с -ou-)'}},
    {t:'mark', q:'Tippe alle Sätze an, in denen jemand etwas über SICH sagt (keine Fragen).', tr:{ru:'Нажми на все предложения, где человек говорит о СЕБЕ (не вопросы).'},
      s:`[*I'm Ben.] [How are you?] [*I'm from Bonn.] [What about you?] [*I like cats.]`,
      why:{de:'Aussagen über dich beginnen hier mit I. Die beiden anderen Sätze sind Fragen an den Partner.', ru:'Рассказ о себе здесь начинается с I. Два других предложения – вопросы к собеседнику.'}},
    {t:'order', q:'Bringe das kleine Gespräch in die richtige Reihenfolge.', tr:{ru:'Расставь реплики маленького разговора по порядку.'},
      items:["Hello! What's your name?","I'm Ella. And you?","I'm Tom. Nice to meet you.",'Nice to meet you, too. Bye!']},
  ],
});

/* ================= 2 · My timetable – days, school subjects, places at school (Unit 1) ================= */
Object.assign(HELP, {
lhTimetable:{
de:`📅 My timetable – Stundenplan, Fächer und Räume in der Schule

1️⃣ Days of the week – Wochentage (immer GROSS!)
Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday
on Monday = am Montag · on Mondays = montags (jeden Montag)

2️⃣ School subjects – Schulfächer
English · German · French · maths (Mathe) · science (Naturwissenschaften) · history (Geschichte) · geography (Erdkunde) · art (Kunst) · music · PE (Sport) · RE (Religion) · IT (Informatik)
Sprachen schreibt man groß: English, German, French.

3️⃣ Über den Stundenplan sprechen
• We have maths on Monday. – Wir haben montags Mathe.
• What's your first lesson on Friday? – It's art.
• The first lesson starts at eight o'clock.
• PE is after the break. – Sport ist nach der Pause.
• My favourite subject is music. – Mein Lieblingsfach ist Musik.

4️⃣ Places at school – Räume und Orte
classroom – Klassenraum · canteen – Mensa · library – Bücherei · gym – Turnhalle · playground – Schulhof · science lab – Raum für Naturwissenschaften · music room – Musikraum · staff room – Lehrerzimmer · hall – Aula
• Where is the canteen? – It's next to the gym.

❗ Typische Fehler
• Tage mit ON: on Monday ✓ – „at Monday" ✗, „am Monday" ✗
• gym ist die Turnhalle – NICHT das Gymnasium!
• maths hat im britischen Englisch ein -s am Ende.
• PE, RE und IT spricht man als einzelne Buchstaben.

💡 Lerntipp: Schreibe deinen echten Stundenplan auf Englisch und hänge ihn über deinen Schreibtisch.`,
ru:`📅 My timetable – расписание, предметы и школьные помещения

1️⃣ Days of the week – дни недели (всегда с БОЛЬШОЙ буквы!)
Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday
on Monday = в понедельник · on Mondays = по понедельникам

2️⃣ School subjects – школьные предметы (Schulfächer)
English · German · French · maths (математика, Mathe) · science (естествознание) · history (история, Geschichte) · geography (география, Erdkunde) · art (ИЗО, Kunst) · music · PE (физкультура, Sport) · RE (религия) · IT (информатика)
Языки пишутся с большой буквы: English, German, French.

3️⃣ Говорим о расписании (Stundenplan)
• We have maths on Monday. – В понедельник у нас математика.
• What's your first lesson on Friday? – It's art. – Какой у тебя первый урок в пятницу? – ИЗО.
• The first lesson starts at eight o'clock. – Первый урок начинается в восемь.
• PE is after the break. – Физкультура после перемены.
• My favourite subject is music. – Мой любимый предмет – музыка.

4️⃣ Places at school – помещения
classroom – класс · canteen – столовая (Mensa) · library – библиотека · gym – спортзал (Turnhalle) · playground – школьный двор (Schulhof) · science lab – кабинет естествознания · music room – кабинет музыки · staff room – учительская (Lehrerzimmer) · hall – актовый зал (Aula)
• Where is the canteen? – It's next to the gym. – Где столовая? – Рядом со спортзалом.

❗ Типичные ошибки
• Дни – с ON: on Monday ✓ – «at Monday» ✗
• gym – это спортзал, а НЕ гимназия (Gymnasium)!
• maths в британском английском пишется с -s на конце.
• PE, RE и IT читаются по буквам.

💡 Совет: напиши своё настоящее расписание по-английски и повесь над столом.`,
en:`📅 My timetable – days, school subjects and places at school

1️⃣ Days of the week (always with a CAPITAL letter!)
Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday
on Monday = on that one day · on Mondays = every Monday

2️⃣ School subjects
English · German · French · maths · science · history · geography · art · music · PE (sport) · RE (religion) · IT (computers)
Languages have a capital letter: English, German, French.

3️⃣ Talking about your timetable
• We have maths on Monday.
• What's your first lesson on Friday? – It's art.
• The first lesson starts at eight o'clock.
• PE is after the break.
• My favourite subject is music.

4️⃣ Places at school
classroom · canteen (you eat there) · library (books) · gym (PE lessons) · playground (for the breaks) · science lab · music room · staff room (for the teachers) · hall (for big meetings and shows)
• Where is the canteen? – It's next to the gym.

❗ Typical mistakes
• Days take ON: on Monday ✓ – "at Monday" ✗
• gym is the sports hall – it is NOT the German word "Gymnasium"!
• maths ends in -s in British English.
• PE, RE and IT are spoken letter by letter.

💡 Tip: write your real timetable in English and put it above your desk.`},
});
addLessons([
  ['lhTimetable',5,'english','My timetable: Fächer, Stundenplan & Schulräume','My timetable: предметы, расписание и школьные помещения','My timetable: subjects, days & places at school'],
]);
addTests([
{ id:'lh5-timetable', grade:5, subject:'english', icon:'📅',
  title:{de:'My timetable & my school',ru:'Моё расписание и моя школа',en:'My timetable & my school'},
  desc:{de:'Wochentage, Schulfächer und Räume in der Schule',ru:'Дни недели, школьные предметы и помещения в школе',en:'Days of the week, school subjects and places at school'},
  qs:[
    {t:'match', q:'Verbinde die Orte in der Schule mit der deutschen Bedeutung:', tr:{ru:'Соедини школьные помещения с немецким переводом:',en:'Match the places at school with the German meaning:'},
      pairs:[['canteen','Mensa'],['library','Bücherei'],['gym','Turnhalle'],['playground','Schulhof'],['staff room','Lehrerzimmer']], h:'lhTimetable', pts:5},
    {t:'mc', q:'Which day is between Wednesday and Friday?', tr:{ru:'Какой день находится между Wednesday и Friday?',en:'Which day is between Wednesday and Friday?'}, opts:['Thursday','Tuesday','Saturday'], a:0, h:'lhTimetable', pts:1},
    {t:'mc', q:'Which subject is it? You work with numbers and do sums.', tr:{ru:'Какой это предмет? Вы работаете с числами и считаете.',en:'Which subject is it? You work with numbers and do sums.'}, opts:['maths','art','music'], a:0, h:'lhTimetable', pts:1},
    {t:'mc', q:'Where do the pupils eat lunch at school?', tr:{ru:'Где ученики обедают в школе?',en:'Where do the pupils eat lunch at school?'}, opts:['in the canteen','in the library','in the staff room'], a:0, h:'lhTimetable', pts:1},
    {t:'mc', q:'Welcher Satz ist richtig?', tr:{ru:'Какое предложение правильное?',en:'Which sentence is correct?'}, opts:['We have PE on Friday.','We have PE at Friday.','We have PE in Friday.'], a:0, h:'lhTimetable', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nWochentage schreibt man im Englischen immer groß.', tr:{ru:'Верно или неверно? Дни недели в английском всегда пишутся с большой буквы.',en:'True or false? Days of the week always have a capital letter in English.'}, a:true, h:'lhTimetable', pts:1},
    {t:'text', q:'Welcher Tag kommt nach Tuesday? (auf Englisch)', tr:{ru:'Какой день идёт после Tuesday? (по-английски)',en:'Which day comes after Tuesday?'}, a:['Wednesday'], h:'lhTimetable', pts:1},
    {t:'mc', q:'In which subject do you paint and draw pictures?', tr:{ru:'На каком предмете рисуют красками и карандашами?',en:'In which subject do you paint and draw pictures?'}, opts:['art','history','geography'], a:0, h:'lhTimetable', pts:1},
    {t:'num', q:'Tom’s Friday:\n1 science · 2 science · 3 German · 4 music\nHow many science lessons does Tom have on Friday?', tr:{ru:'Пятница Тома: 1 science · 2 science · 3 German · 4 music. Сколько уроков science у Тома в пятницу?',en:'Tom’s Friday: 1 science · 2 science · 3 German · 4 music. How many science lessons does Tom have on Friday?'}, a:2, h:'lhTimetable', pts:1},
    {t:'text', q:'Ergänze das fehlende Wort (= Schulfach):\nMy favourite ___ is music.', tr:{ru:'Вставь пропущенное слово (= школьный предмет): My favourite ___ is music.',en:'Fill in the missing word (= Schulfach): My favourite ___ is music.'}, a:['subject'], h:'lhTimetable', pts:1},
  ]},
]);
Object.assign(COACH, {
  lhTimetable: [
    {t:'say', ico:'📅', de:`Gleich kannst du deinen Stundenplan auf Englisch erklären: welches Fach an welchem Tag – und wo in der Schule was ist.`,
                        ru:`Сейчас ты сможешь рассказать по-английски своё расписание: какой предмет в какой день – и где что находится в школе.`},
    {t:'flash', say:'en', q:'Schulfächer: Höre zu und sprich nach.', tr:{ru:'Школьные предметы: послушай и повтори.'}, cards:[
      ['maths','Mathe – математика'],['science','Naturwissenschaften – естествознание'],['history','Geschichte – история'],
      ['geography','Erdkunde – география'],['art','Kunst – ИЗО'],['PE','Sport – физкультура'],['RE','Religion – религия'],['IT','Informatik – информатика']]},
    {t:'match', q:'Was gehört zu welchem Fach?', tr:{ru:'Что относится к какому предмету?'},
      pairs:[['maths','numbers'],['music','songs'],['PE','ball games'],['art','pictures'],['geography','maps']]},
    {t:'say', ico:'🗓️', de:`Die Wochentage schreibst du immer groß. Für „am Montag“ brauchst du on: on Monday. Mit -s am Ende heißt es „jeden Montag“: on Mondays.`,
                        ru:`Дни недели всегда пишутся с большой буквы. «В понедельник» – с предлогом on: on Monday. С -s на конце – «по понедельникам»: on Mondays.`,
      ex:{de:`We have art on Tuesday.\nOn Fridays we have PE.`, ru:`We have art on Tuesday. (Во вторник у нас ИЗО.)\nOn Fridays we have PE. (По пятницам у нас физкультура.)`}},
    {t:'order', q:'Bringe die Wochentage in die richtige Reihenfolge. Beginne mit Monday.', tr:{ru:'Расставь дни недели по порядку. Начни с Monday.'},
      items:['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday']},
    {t:'spell', w:'Wednesday', say:'en', clue:{de:'Mittwoch (das erste d hörst du nicht!)', ru:'среда (первую d не слышно!)'}},
    {t:'gap', q:'Setze die Wörter ein.', tr:{ru:'Вставь слова.'}, s:`We have maths {on} Monday. The first lesson {starts} at eight o'clock. My favourite {subject} is music.`, extra:['in','day'],
      why:{de:'Tage stehen mit on. Eine Stunde „starts“ (beginnt). „subject“ ist das Schulfach.', ru:'Дни – с on. Урок «starts» (начинается). «subject» – школьный предмет.'}},
    {t:'say', ico:'🏫', de:`Jetzt die Räume. Achtung bei gym: Das ist die Turnhalle, nicht das Gymnasium!`,
                        ru:`Теперь помещения. Осторожно со словом gym: это спортзал, а не гимназия!`,
      ex:{de:`canteen – Mensa · library – Bücherei · gym – Turnhalle\nplayground – Schulhof · staff room – Lehrerzimmer · science lab – Raum für Naturwissenschaften`,
          ru:`canteen – столовая · library – библиотека · gym – спортзал\nplayground – школьный двор · staff room – учительская · science lab – кабинет естествознания`}},
    {t:'sort', q:'Ist das ein Fach oder ein Ort in der Schule?', tr:{ru:'Это предмет или место в школе?'},
      cats:['subject 📘','place 🏫'], items:[['history',0],['canteen',1],['geography',0],['library',1],['maths',0],['gym',1],['art',0],['playground',1],['staff room',1]]},
    {t:'mc', q:'Where can you find a lot of books at school?', tr:{ru:'Где в школе можно найти много книг?'}, opts:['in the library','in the canteen','in the gym'], a:0,
      hint:{de:'Dort leihst du Bücher aus. In der Mensa gibt es Essen, in der Turnhalle Bälle.', ru:'Там берут книги почитать. В столовой – еда, в спортзале – мячи.'},
      why:{de:'library = Bücherei. In der canteen isst du, in der gym hast du Sport.', ru:'library = библиотека. В canteen едят, в gym – физкультура.'}},
    {t:'tf', q:'Das englische Wort „gym“ bedeutet „Gymnasium“.', tr:{ru:'Английское слово „gym“ значит «гимназия».'}, a:false,
      why:{de:'gym ist die Turnhalle. Die Wörter sehen ähnlich aus, bedeuten aber etwas anderes.', ru:'gym – это спортзал. Слова похожи, но значат разное.'}},
    {t:'mark', q:'Tippe alle Wochentage an.', tr:{ru:'Нажми на все дни недели.'}, s:`On [*Tuesday] we have science and music. PE is on [*Thursday] and [*Friday].`,
      why:{de:'Tuesday, Thursday und Friday sind Tage. science, music und PE sind Fächer.', ru:'Tuesday, Thursday и Friday – дни. science, music и PE – предметы.'}},
    {t:'mc', q:`Emma's Monday:\n1 English · 2 maths · break · 3 PE · 4 art\nWhat is Emma's first lesson after the break?`, tr:{ru:`Понедельник Эммы: 1 English · 2 maths · break · 3 PE · 4 art. Какой у Эммы первый урок после перемены?`},
      opts:['PE','art','maths'], a:0,
      hint:{de:'break = Pause. Schau, was direkt danach steht.', ru:'break = перемена. Посмотри, что стоит сразу после неё.'},
      why:{de:'Nach der break kommt Stunde 3: PE (Sport). Art ist erst die vierte Stunde.', ru:'После break идёт третий урок: PE (физкультура). Art – только четвёртый.'}},
  ],
});

/* ================= 3 · The alphabet – spelling names, phone numbers (Unit 2, study skills) ================= */
Object.assign(HELP, {
lhAlphabet:{
de:`🔤 The alphabet – buchstabieren, Namen und Telefonnummern

Wenn du deinen Namen oder ein neues Wort buchstabieren kannst, versteht dich jeder. Aber: Die englischen Buchstaben heißen anders als die deutschen!

1️⃣ So klingen die Buchstaben (lerne sie in Gruppen)
• wie „ey": A · H (eytsch) · J (dschey) · K (key)
• wie „ie": B · C (ßie) · D · E · G (dschie) · P · T · V (wie)
• mit „e" vorn: F · L · M · N · S · X · Z (sed)
• wie „ai": I · Y (wai)
• mit „ju": Q (kju) · U (ju) · W (dabbel-ju)
• allein: O (ou) · R (ar)

2️⃣ Die Stolperfallen
• A = „ey" · E = „ie" · I = „ai" – nicht verwechseln!
• G = „dschie" · J = „dschey"
• V = „wie" · W = „dabbel-ju" (double u)
• Y = „wai" · Z = „sed" (britisch)

3️⃣ Buchstabieren
• How do you spell your name? – It's T-O-M.
• Can you spell that, please? – Kannst du das bitte buchstabieren?
• Zwei gleiche Buchstaben: double. A-N-N-A = „A, double N, A"
• Großbuchstabe: capital A

4️⃣ Telefonnummern
Du sagst jede Ziffer einzeln. 0 heißt „oh" (oder zero). Zwei gleiche Ziffern: double.
0 7 7 4 5 = oh, double seven, four, five
• What's your phone number? – It's …

❗ Typische Fehler: E und I verwechseln · „Wie schreibt man das?" heißt nicht „How do you write …?", sondern How do you SPELL …?
💡 Merktrick: Sing das Alphabet-Lied und buchstabiere jeden Tag ein Ding von deinem Schreibtisch.`,
ru:`🔤 The alphabet – говорим по буквам: имена и номера телефонов

Если ты умеешь назвать по буквам (buchstabieren) своё имя или новое слово, тебя поймёт любой. Но английские буквы называются не так, как немецкие!

1️⃣ Как звучат буквы (учи группами)
• как «эй»: A · H (эйч) · J (джей) · K (кей)
• как «и»: B (би) · C (си) · D (ди) · E (и) · G (джи) · P (пи) · T (ти) · V (ви)
• начинаются с «э»: F (эф) · L (эл) · M (эм) · N (эн) · S (эс) · X (экс) · Z (зед)
• как «ай»: I (ай) · Y (уай)
• с «ю»: Q (кью) · U (ю) · W (дабл-ю)
• отдельно: O (оу) · R (ар)

2️⃣ Ловушки
• A = «эй» · E = «и» · I = «ай» – не путай! (в немецком E = «э», а I = «и»)
• G = «джи» · J = «джей»
• V = «ви» · W = «дабл-ю» (double u)
• Y = «уай» · Z = «зед» (по-британски)

3️⃣ Говорим по буквам
• How do you spell your name? – It's T-O-M. – Как пишется твоё имя?
• Can you spell that, please? – Скажи по буквам, пожалуйста.
• Две одинаковые буквы – double: A-N-N-A = «A, double N, A»
• Большая буква: capital A

4️⃣ Номера телефонов
Каждую цифру называют отдельно. 0 – это «oh» (или zero). Две одинаковые цифры – double.
0 7 7 4 5 = oh, double seven, four, five
• What's your phone number? – It's …

❗ Типичные ошибки: путать E и I · «Как это пишется?» – не «How do you write …?», а How do you SPELL …?
💡 Совет: спой песенку про алфавит и каждый день называй по буквам одну вещь со своего стола.`,
en:`🔤 The alphabet – spelling names and saying phone numbers

If you can spell your name or a new word, everybody understands you. But the English letters have different names from the German ones!

1️⃣ How the letters sound (learn them in groups)
• like "ay": A · H (aitch) · J (jay) · K (kay)
• like "ee": B · C · D · E · G · P · T · V
• with "e" first: F · L · M · N · S · X · Z (zed)
• like "eye": I · Y (why)
• with "you": Q (cue) · U (you) · W (double you)
• on their own: O (oh) · R (are)

2️⃣ Watch out
• A = "ay" · E = "ee" · I = "eye" – do not mix them up!
• G = "jee" · J = "jay"
• V = "vee" · W = "double you"
• Y = "why" · Z = "zed" (British English)

3️⃣ Spelling
• How do you spell your name? – It's T-O-M.
• Can you spell that, please?
• Two letters that are the same: double. A-N-N-A = "A, double N, A"
• A big letter: capital A

4️⃣ Phone numbers
Say every digit on its own. 0 is "oh" (or zero). Two digits that are the same: double.
0 7 7 4 5 = oh, double seven, four, five
• What's your phone number? – It's …

❗ Typical mistakes: mixing up E and I · You do not say "How do you write …?" – you say: How do you SPELL …?
💡 Tip: sing the alphabet song and spell one thing from your desk every day.`},
});
addLessons([
  ['lhAlphabet',5,'english','The alphabet: Buchstabieren & Telefonnummern','The alphabet: говорим по буквам и номера телефонов','The alphabet: spelling & phone numbers'],
]);
addTests([
{ id:'lh5-alphabet', grade:5, subject:'english', icon:'🔤',
  title:{de:'The alphabet: Buchstabieren',ru:'The alphabet: говорим по буквам',en:'The alphabet: spelling'},
  desc:{de:'Buchstaben, Namen buchstabieren, Telefonnummern sagen',ru:'Буквы, имена по буквам, номера телефонов',en:'Letters, spelling names, saying phone numbers'},
  qs:[
    {t:'mc', q:'Wie fragst du auf Englisch: „Wie schreibt man das?“', tr:{ru:'Как спросить по-английски: «Как это пишется?»',en:'How do you ask in English: “Wie schreibt man das?”'}, opts:['How do you spell that?','How do you write that?','How is that on English?'], a:0, h:'lhAlphabet', pts:1},
    {t:'mc', q:'Welcher englische Buchstabe wird wie „ai“ gesprochen?', tr:{ru:'Какая английская буква называется «ай»?',en:'Which English letter sounds like “eye”?'}, opts:['I','E','A'], a:0, h:'lhAlphabet', pts:1},
    {t:'mc', q:'Welcher englische Buchstabe wird wie ein langes „ie“ gesprochen?', tr:{ru:'Какая английская буква называется «и»?',en:'Which English letter sounds like “ee”?'}, opts:['E','I','A','Y'], a:0, h:'lhAlphabet', pts:1},
    {t:'text', q:'Jemand buchstabiert: B – I – K – E.\nWelches Wort ist das?', tr:{ru:'Кто-то называет буквы: B – I – K – E. Какое это слово?',en:'Somebody spells: B – I – K – E. Which word is it?'}, a:['bike'], h:'lhAlphabet', pts:1},
    {t:'text', q:'Jemand buchstabiert: „D, O, double L“.\nWelches Wort ist das?', tr:{ru:'Кто-то называет буквы: „D, O, double L“. Какое это слово?',en:'Somebody spells: “D, O, double L”. Which word is it?'}, a:['doll'], h:'lhAlphabet', pts:1},
    {t:'mc', q:'Wie sagt man die Ziffer 0 in einer englischen Telefonnummer?', tr:{ru:'Как называют цифру 0 в английском номере телефона?',en:'How do you say the digit 0 in an English phone number?'}, opts:['oh','null','ten'], a:0, h:'lhAlphabet', pts:1},
    {t:'tf', q:'Richtig oder falsch?\nDer Buchstabe W heißt auf Englisch „double u“.', tr:{ru:'Верно или неверно? Буква W по-английски называется „double u“.',en:'True or false? The letter W is called “double u” in English.'}, a:true, h:'lhAlphabet', pts:1},
    {t:'mc', q:'Wie sagst du die Nummer 5 5 2 9 mit „double“?', tr:{ru:'Как сказать номер 5 5 2 9 со словом „double“?',en:'How do you say the number 5 5 2 9 with “double”?'}, opts:['double five, two, nine','five, double two, nine','double five, double nine'], a:0, h:'lhAlphabet', pts:1},
    {t:'mc', q:'Welche zwei Buchstaben reimen sich im englischen Alphabet?', tr:{ru:'Какие две буквы рифмуются в английском алфавите?',en:'Which two letters rhyme in the English alphabet?'}, opts:['B and D','A and R','I and O'], a:0, h:'lhAlphabet', pts:1},
    {t:'order', q:'Bringe die Wörter in die richtige Reihenfolge:', tr:{ru:'Поставь слова в правильном порядке:',en:'Put the words in the right order:'}, items:['How','do','you','spell','your','name?'], h:'lhAlphabet', pts:2},
    {t:'mc', q:'Wie heißt ein GROSSBUCHSTABE auf Englisch?', tr:{ru:'Как по-английски «большая (заглавная) буква»?',en:'What do you call a big letter like A, B, C?'}, opts:['a capital letter','a double letter','a big word'], a:0, h:'lhAlphabet', pts:1},
  ]},
]);
Object.assign(COACH, {
  lhAlphabet: [
    {t:'say', ico:'🔤', de:`Gleich kannst du deinen Namen auf Englisch buchstabieren und eine Telefonnummer sagen. Wichtig: Die englischen Buchstaben heißen anders als die deutschen.`,
                        ru:`Сейчас ты научишься называть своё имя по буквам по-английски и говорить номер телефона. Важно: английские буквы называются иначе, чем немецкие.`},
    {t:'reveal', title:{de:'Buchstaben in Klang-Gruppen', ru:'Буквы по группам звучания'}, lines:[
      {de:'A, H, J, K klingen wie „ey“.', ru:'A, H, J, K звучат как «эй».'},
      {de:'B, C, D, E, G, P, T, V klingen wie „ie“.', ru:'B, C, D, E, G, P, T, V звучат как «и».'},
      {de:'F, L, M, N, S, X beginnen mit „e“: ef, el, em …', ru:'F, L, M, N, S, X начинаются с «э»: эф, эл, эм …'},
      {de:'I und Y klingen wie „ai“: ai, wai.', ru:'I и Y звучат как «ай»: ай, уай.'},
      {de:'Q, U, W haben ein „ju“: kju, ju, dabbel-ju.', ru:'В Q, U, W есть «ю»: кью, ю, дабл-ю.'},
      {de:'Bleiben übrig: O = „ou“, R = „ar“, Z = „sed“.', ru:'Остаются: O = «оу», R = «ар», Z = «зед».'}]},
    {t:'flash', say:'en', q:'Die schwierigen Buchstaben: Höre zu. Wie klingt der Buchstabe?', tr:{ru:'Трудные буквы: послушай. Как называется буква?'}, cards:[
      ['A','„ey“ – эй'],['E','„ie“ – и'],['I','„ai“ – ай'],['G','„dschie“ – джи'],['J','„dschey“ – джей'],['W','„dabbel-ju“ – дабл-ю'],['Y','„wai“ – уай'],['R','„ar“ – ар']]},
    {t:'sort', q:'Zu welcher Klang-Gruppe gehört der Buchstabe?', tr:{ru:'К какой группе звучания относится буква?'},
      cats:['wie A („ey“)','wie E („ie“)','wie F („e“ vorn)'], items:[['H',0],['B',1],['L',2],['K',0],['D',1],['M',2],['J',0],['P',1],['S',2],['T',1]]},
    {t:'mc', q:'Jemand buchstabiert und sagt „ai“. Welchen Buchstaben schreibst du?', tr:{ru:'Тебе диктуют по буквам и говорят «ай». Какую букву ты напишешь?'}, opts:['I','E','A'], a:0,
      hint:{de:'Es klingt genau wie das englische Wort für „ich“.', ru:'Звучит точно как английское слово «я».'},
      why:{de:'I = „ai“. Der Buchstabe E klingt wie „ie“ und A wie „ey“ – das ist die häufigste Verwechslung.', ru:'I = «ай». Буква E звучит как «и», а A – как «эй». Их путают чаще всего.'}},
    {t:'say', ico:'🗣️', de:`So fragst du: How do you spell that? Zwei gleiche Buchstaben hintereinander heißen double. Ein Großbuchstabe ist ein capital letter.`,
                        ru:`Спрашивают так: How do you spell that? Две одинаковые буквы подряд – это double. Большая буква – capital letter.`,
      ex:{de:`How do you spell your name? – E-M-M-A: E, double M, A.`, ru:`How do you spell your name? – E-M-M-A: E, double M, A.\n(Как пишется твоё имя? – E, двойная M, A.)`}},
    {t:'order', q:'Baue die höfliche Bitte: „Kannst du das bitte buchstabieren?“', tr:{ru:'Собери вежливую просьбу: «Скажи это по буквам, пожалуйста».'}, items:['Can','you','spell','that,','please?']},
    {t:'text', q:'Jemand buchstabiert: C – A – T.\nWelches Wort ist das?', tr:{ru:'Кто-то называет буквы: C – A – T. Какое это слово?'}, a:['cat'],
      hint:{de:'Ein Haustier, das miaut.', ru:'Домашнее животное, которое мяукает.'},
      why:{de:'C („ßie“) – A („ey“) – T („tie“) ergibt cat, die Katze.', ru:'C («си») – A («эй») – T («ти») – получается cat, кошка.'}},
    {t:'gap', q:'Setze die Wörter ein.', tr:{ru:'Вставь слова.'}, s:`How do you {spell} your name? – A-N-N-A: A, {double} N, A. It starts with a {capital} letter.`, extra:['write','two'],
      why:{de:'spell = buchstabieren · double = zweimal derselbe Buchstabe · capital letter = Großbuchstabe.', ru:'spell = называть по буквам · double = две одинаковые буквы · capital letter = большая буква.'}},
    {t:'spell', w:'alphabet', say:'en', clue:{de:'alle Buchstaben von A bis Z (Achtung: -ph-)', ru:'все буквы от A до Z (внимание: -ph-)'}},
    {t:'say', ico:'📱', de:`Bei Telefonnummern sagst du jede Ziffer einzeln. Die 0 heißt „oh“. Zwei gleiche Ziffern: double.`,
                        ru:`В номере телефона каждую цифру называют отдельно. 0 – это «oh». Две одинаковые цифры – double.`,
      ex:{de:`3 0 8 8 1 = three, oh, double eight, one`, ru:`3 0 8 8 1 = three, oh, double eight, one`}},
    {t:'match', q:'Welche Ziffern gehören zu welchen Wörtern?', tr:{ru:'Какие цифры подходят к каким словам?'},
      pairs:[['0 7','oh, seven'],['3 3','double three'],['9 0','nine, oh'],['7 7','double seven']]},
    {t:'mc', q:'Du hörst: „oh, one, double six, four“. Welche Nummer ist das?', tr:{ru:'Ты слышишь: „oh, one, double six, four“. Какой это номер?'}, opts:['0 1 6 6 4','0 1 6 4 6','1 0 6 6 4'], a:0,
      hint:{de:'oh = 0 steht ganz vorn. double six = zweimal die 6 direkt hintereinander.', ru:'oh = 0 стоит первым. double six = две шестёрки подряд.'},
      why:{de:'oh (0) – one (1) – double six (6 6) – four (4) → 0 1 6 6 4.', ru:'oh (0) – one (1) – double six (6 6) – four (4) → 0 1 6 6 4.'}},
  ],
});

/* ================= 4 · My day – daily routine and the way to school (Unit 3) ================= */
Object.assign(HELP, {
lhRoutine:{
de:`⏰ My day – Tagesablauf und Schulweg

1️⃣ Daily routine – das machst du jeden Tag
get up – aufstehen · have a shower – duschen · get dressed – sich anziehen · have breakfast – frühstücken · brush my teeth – Zähne putzen · go to school – zur Schule gehen · have lunch – zu Mittag essen · come home – nach Hause kommen · do my homework – Hausaufgaben machen · have dinner – zu Abend essen · go to bed – ins Bett gehen

2️⃣ Sätze über deinen Tag (simple present, Uhrzeit mit AT)
• I get up at seven o'clock.
• School starts at eight and finishes at half past one.
• After school I do my homework.
Reihenfolge: first (zuerst) – then (dann) – after that (danach) – in the evening (abends)
Bei he/she kommt ein -s dazu: Mia getS up at six. She haS lunch at school.

3️⃣ My school journey – mein Schulweg
• How do you get to school? – Wie kommst du zur Schule?
• I go to school BY bus / by bike / by car / by train / by tram.
• I walk to school. – Ich gehe zu Fuß. (auch: I go on foot.)
• It takes ten minutes. – Es dauert zehn Minuten.
• It's a short / long journey. – Es ist ein kurzer / langer Weg.

❗ Typische Fehler
• by bus OHNE the: by bus ✓ – „with the bus" ✗
• zu Fuß: on foot ✓ – „by foot" ✗
• do my homework ✓ – „make my homework" ✗
• Mahlzeiten mit HAVE: I have breakfast.
• get up = aufstehen · wake up = aufwachen

💡 Lerntipp: Erzähle abends im Bett deinen Tag auf Englisch: „First I …, then I …"`,
ru:`⏰ My day – распорядок дня и дорога в школу

1️⃣ Daily routine – что ты делаешь каждый день
get up – вставать · have a shower – принимать душ · get dressed – одеваться · have breakfast – завтракать · brush my teeth – чистить зубы · go to school – идти в школу · have lunch – обедать · come home – приходить домой · do my homework – делать уроки · have dinner – ужинать · go to bed – ложиться спать

2️⃣ Предложения о своём дне (simple present, время – с AT)
• I get up at seven o'clock. – Я встаю в семь часов.
• School starts at eight and finishes at half past one. – Школа начинается в восемь и заканчивается в половине второго.
• After school I do my homework. – После школы я делаю уроки.
Порядок: first (сначала) – then (потом) – after that (после этого) – in the evening (вечером)
С he/she добавляется -s: Mia getS up at six. She haS lunch at school.

3️⃣ My school journey – дорога в школу (Schulweg)
• How do you get to school? – Как ты добираешься до школы?
• I go to school BY bus / by bike / by car / by train / by tram. – на автобусе / велосипеде / машине / поезде / трамвае
• I walk to school. – Я хожу пешком. (ещё: I go on foot.)
• It takes ten minutes. – Это занимает десять минут.
• It's a short / long journey. – Дорога короткая / длинная.

❗ Типичные ошибки
• by bus БЕЗ the: by bus ✓ – «with the bus» ✗ (не переводи немецкое «mit dem Bus»!)
• пешком: on foot ✓ – «by foot» ✗
• do my homework ✓ – «make my homework» ✗
• Еда – с HAVE: I have breakfast.
• get up = вставать · wake up = просыпаться

💡 Совет: вечером в кровати расскажи свой день по-английски: «First I …, then I …»`,
en:`⏰ My day – daily routine and the way to school

1️⃣ Daily routine – things you do every day
get up · have a shower · get dressed · have breakfast · brush my teeth · go to school · have lunch · come home · do my homework · have dinner · go to bed

2️⃣ Sentences about your day (simple present, times with AT)
• I get up at seven o'clock.
• School starts at eight and finishes at half past one.
• After school I do my homework.
Order words: first – then – after that – in the evening
With he/she add -s: Mia getS up at six. She haS lunch at school.

3️⃣ My school journey
• How do you get to school?
• I go to school BY bus / by bike / by car / by train / by tram.
• I walk to school. (also: I go on foot.)
• It takes ten minutes.
• It's a short / long journey.

❗ Typical mistakes
• by bus WITHOUT the: by bus ✓ – "with the bus" ✗
• on foot ✓ – "by foot" ✗
• do my homework ✓ – "make my homework" ✗
• Meals take HAVE: I have breakfast.
• get up = leave your bed · wake up = stop sleeping

💡 Tip: in bed in the evening, tell your day in English: "First I …, then I …"`},
});
addLessons([
  ['lhRoutine',5,'english','My day: Tagesablauf & Schulweg','My day: распорядок дня и дорога в школу','My day: daily routine & the way to school'],
]);
addTests([
{ id:'lh5-routine', grade:5, subject:'english', icon:'⏰',
  title:{de:'My day: Tagesablauf & Schulweg',ru:'My day: мой день и дорога в школу',en:'My day: daily routine & school journey'},
  desc:{de:'Was du jeden Tag machst und wie du zur Schule kommst',ru:'Что ты делаешь каждый день и как добираешься до школы',en:'What you do every day and how you get to school'},
  qs:[
    {t:'match', q:'Verbinde die englischen Ausdrücke mit der deutschen Bedeutung:', tr:{ru:'Соедини английские выражения с немецким переводом:',en:'Match the English phrases with the German meaning:'},
      pairs:[['get up','aufstehen'],['get dressed','sich anziehen'],['have breakfast','frühstücken'],['brush my teeth','Zähne putzen'],['go to bed','ins Bett gehen']], h:'lhRoutine', pts:5},
    {t:'mc', q:'Welcher Satz ist richtig?', tr:{ru:'Какое предложение правильное?',en:'Which sentence is correct?'}, opts:['I go to school by bus.','I go to school with the bus.','I go to school by the bus.'], a:0, h:'lhRoutine', pts:1},
    {t:'mc', q:'Du gehst zu Fuß zur Schule. Wie sagst du das?', tr:{ru:'Ты ходишь в школу пешком. Как это сказать?',en:'You go to school on foot. How do you say that?'}, opts:['I walk to school.','I go to school by foot.','I foot to school.'], a:0, h:'lhRoutine', pts:1},
    {t:'mc', q:'Welcher Satz ist richtig?', tr:{ru:'Какое предложение правильное?',en:'Which sentence is correct?'}, opts:['I do my homework after school.','I make my homework after school.','I go my homework after school.'], a:0, h:'lhRoutine', pts:1},
    {t:'order', q:'Bringe den Tag in eine sinnvolle Reihenfolge (vom Morgen bis zum Abend):', tr:{ru:'Расставь дела по порядку (с утра до вечера):',en:'Put the day in a sensible order (from morning to evening):'}, items:['get up','have breakfast','go to school','do my homework','go to bed'], h:'lhRoutine', pts:2},
    {t:'text', q:'Ergänze das Verb (frühstücken):\nI ___ breakfast at seven o’clock.', tr:{ru:'Вставь глагол (завтракать): I ___ breakfast at seven o’clock.',en:'Fill in the verb: I ___ breakfast at seven o’clock.'}, a:['have','eat'], h:'lhRoutine', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„It takes ten minutes.“ bedeutet „Es dauert zehn Minuten.“', tr:{ru:'Верно или неверно? „It takes ten minutes.“ значит «Это занимает десять минут».',en:'True or false? “It takes ten minutes.” means “Es dauert zehn Minuten.”'}, a:true, h:'lhRoutine', pts:1},
    {t:'mc', q:'Setze ein:\nLeo ___ up at half past six.', tr:{ru:'Вставь: Leo ___ up at half past six.',en:'Fill in: Leo ___ up at half past six.'}, opts:['gets','get','getting'], a:0, h:'lhRoutine', pts:1},
  ]},
{ id:'lh5-routine-read', grade:5, subject:'english', icon:'🚲',
  title:{de:'Reading: Nora’s day',ru:'Чтение: день Норы',en:'Reading: Nora’s day'},
  desc:{de:'Ein kurzer Lesetext über einen Schultag',ru:'Короткий текст об одном школьном дне',en:'A short reading text about a school day'},
  reading:{title:'Nora’s day',
    text:`Nora is eleven. On school days she gets up at half past six. First she has a shower, then she has breakfast with her dad. She goes to school by bike. It takes fifteen minutes. School starts at eight o'clock and finishes at two. Nora has lunch in the canteen. After school she does her homework. In the evening she reads a book. She goes to bed at nine o'clock.`},
  qs:[
    {t:'mc', q:'When does Nora get up on school days?', tr:{ru:'Когда Нора встаёт в учебные дни?',en:'When does Nora get up on school days?'}, opts:['at half past six','at six o’clock','at half past seven'], a:0, h:'lhRoutine', pts:1},
    {t:'mc', q:'How does Nora get to school?', tr:{ru:'Как Нора добирается до школы?',en:'How does Nora get to school?'}, opts:['by bike','by bus','on foot'], a:0, h:'lhRoutine', pts:1},
    {t:'num', q:'How many minutes does her school journey take?', tr:{ru:'Сколько минут занимает её дорога в школу?',en:'How many minutes does her school journey take?'}, a:15, h:'lhRoutine', pts:1},
    {t:'tf', q:'True or false?\nNora has lunch at home.', tr:{ru:'Верно или неверно? Нора обедает дома.',en:'True or false? Nora has lunch at home.'}, a:false, h:'lhRoutine', pts:1},
    {t:'mc', q:'What does Nora do after school?', tr:{ru:'Что Нора делает после школы?',en:'What does Nora do after school?'}, opts:['She does her homework.','She goes swimming.','She watches TV.'], a:0, h:'lhRoutine', pts:1},
    {t:'mc', q:'What does she do in the evening?', tr:{ru:'Что она делает вечером?',en:'What does she do in the evening?'}, opts:['She reads a book.','She plays football.','She has a shower.'], a:0, h:'lhRoutine', pts:1},
    {t:'order', q:'Put Nora’s day in the right order:', tr:{ru:'Расставь день Норы по порядку:',en:'Put Nora’s day in the right order:'}, items:['She has a shower.','She has breakfast.','She goes to school.','She has lunch.','She goes to bed.'], h:'lhRoutine', pts:2},
  ]},
]);
Object.assign(COACH, {
  lhRoutine: [
    {t:'say', ico:'⏰', de:`Gleich kannst du auf Englisch erzählen, was du an einem Schultag machst – vom Aufstehen bis zum Schlafengehen – und wie du zur Schule kommst.`,
                        ru:`Сейчас ты сможешь рассказать по-английски, что делаешь в школьный день – от подъёма до сна – и как добираешься до школы.`},
    {t:'flash', say:'en', q:'Höre zu und sprich nach.', tr:{ru:'Послушай и повтори.'}, cards:[
      ['get up','aufstehen – вставать'],['get dressed','sich anziehen – одеваться'],['have breakfast','frühstücken – завтракать'],['brush my teeth','Zähne putzen – чистить зубы'],
      ['do my homework','Hausaufgaben machen – делать уроки'],['have dinner','zu Abend essen – ужинать'],['go to bed','ins Bett gehen – ложиться спать']]},
    {t:'sort', q:'Wann machst du das an einem Schultag?', tr:{ru:'Когда ты это делаешь в школьный день?'},
      cats:['in the morning 🌅','in the evening 🌙'], items:[['get up',0],['have dinner',1],['have breakfast',0],['go to bed',1],['get dressed',0],['say good night',1],['go to school',0]]},
    {t:'match', q:'Welches Verb gehört zu welchem Rest?', tr:{ru:'Какой глагол подходит к какому продолжению?'},
      pairs:[['have','breakfast'],['do','my homework'],['brush','my teeth'],['go','to bed'],['get','dressed']]},
    {t:'say', ico:'🕖', de:`Die Uhrzeit hängst du mit at an. Mit first, then und after that zeigst du die Reihenfolge.`,
                        ru:`Время добавляют с предлогом at. Слова first, then и after that показывают порядок.`,
      ex:{de:`First I get up at seven o'clock. Then I have breakfast. After that I go to school.`,
          ru:`First I get up at seven o'clock. Then I have breakfast. After that I go to school.\n(Сначала я встаю в семь. Потом завтракаю. После этого иду в школу.)`}},
    {t:'order', q:'Baue den Satz: „Ich stehe um sieben Uhr auf.“', tr:{ru:'Собери предложение: «Я встаю в семь часов».'}, items:['I','get up','at','seven',"o'clock."]},
    {t:'gap', q:'Setze die Wörter ein.', tr:{ru:'Вставь слова.'}, s:`First I get dressed. {Then} I have breakfast {at} seven o'clock. I {do} my homework after school.`, extra:['make','on'],
      why:{de:'then = dann · Uhrzeit mit at · Hausaufgaben „macht“ man im Englischen mit do, nie mit make.', ru:'then = потом · время – с at · уроки по-английски «делают» с do, а не с make.'}},
    {t:'say', ico:'🚌', de:`Jetzt der Schulweg. Verkehrsmittel stehen mit by – ohne the! Zu Fuß heißt on foot, oder du sagst einfach I walk.`,
                        ru:`Теперь дорога в школу. Транспорт – с предлогом by и без the! Пешком – on foot, или просто скажи I walk.`,
      ex:{de:`How do you get to school? – I go by bus. It takes twenty minutes.`, ru:`How do you get to school? – I go by bus. It takes twenty minutes.\n(Как ты добираешься до школы? – На автобусе. Это занимает двадцать минут.)`}},
    {t:'mark', q:'Tippe alle Verkehrsmittel an.', tr:{ru:'Нажми на все виды транспорта.'}, s:`Ben goes to school by [*bus]. His sister goes by [*bike], and their dad goes to work by [*train].`,
      why:{de:'bus, bike und train sind Verkehrsmittel. Vor ihnen steht jedes Mal by.', ru:'bus, bike и train – это транспорт. Перед ними каждый раз стоит by.'}},
    {t:'tf', q:'Der Satz „I go to school by foot.“ ist richtig.', tr:{ru:'Предложение „I go to school by foot.“ правильное.'}, a:false,
      hint:{de:'by steht nur bei Verkehrsmitteln. Ist ein Fuß ein Verkehrsmittel?', ru:'by ставят только с транспортом. Нога – это транспорт?'},
      why:{de:'Zu Fuß heißt on foot – oder kürzer: I walk to school.', ru:'Пешком – on foot, или короче: I walk to school.'}},
    {t:'spell', w:'breakfast', say:'en', clue:{de:'Frühstück', ru:'завтрак'}},
    {t:'mc', q:'Setze ein: Mia ___ to school by tram.', tr:{ru:'Вставь: Mia ___ to school by tram.'}, opts:['goes','go','going'], a:0,
      hint:{de:'Mia = she. Was passiert im simple present bei he/she/it?', ru:'Mia = she. Что происходит в simple present с he/she/it?'},
      why:{de:'Bei he/she/it bekommt das Verb ein -s: go → goes.', ru:'С he/she/it глагол получает -s: go → goes.'}},
    {t:'order', q:'Baue den Satz über die Schwester.', tr:{ru:'Собери предложение о сестре.'}, items:['My sister','has','breakfast','at','half past six.']},
  ],
});

/* ================= 5 · Let's meet! – making plans and suggestions (Unit 3, again in Unit 5) ================= */
Object.assign(HELP, {
lhPlans:{
de:`🤝 Let's meet! – Sich verabreden und Vorschläge machen

1️⃣ Fragen, ob jemand Zeit hat
• Are you free on Saturday? – Hast du am Samstag Zeit?
• Are you free at four o'clock?
free = frei, Zeit haben · busy = beschäftigt, keine Zeit

2️⃣ Einen Vorschlag machen – drei Bausteine
• Let's + Verb: Let's go to the park. – Lass uns in den Park gehen.
• What about + -ing oder Nomen: What about playing football? · What about a pizza?
• Why don't we + Verb: Why don't we watch a film? – Warum schauen wir nicht einen Film?

3️⃣ Ja sagen 👍
• Good idea! / That's a great idea!
• Yes, I'd love to. – Ja, sehr gern.
• OK, see you then! – Okay, bis dann!

4️⃣ Höflich Nein sagen 👎
• Sorry, I can't. I'm busy. – Tut mir leid, ich kann nicht. Ich habe keine Zeit.
• I'm not sure. – Ich bin nicht sicher.
• Mach einen Gegenvorschlag: What about Sunday?

5️⃣ Ort und Zeit ausmachen
• Where can we meet? – Let's meet at the bus stop.
• When? – On Saturday at half past three.

❗ Typische Fehler
• Nach Let's steht das Verb OHNE to: Let's go ✓ – „Let's to go" ✗
• Nach What about steht die -ing-Form: What about goING …?
• Tage mit on, Uhrzeiten mit at: on Saturday at four.
• Nur „No." klingt unhöflich. Sag Sorry und einen Grund.

💡 Merktrick: Vorschlag → Antwort → Ort → Zeit. Mit diesen vier Schritten steht jede Verabredung.`,
ru:`🤝 Let's meet! – договариваемся о встрече и предлагаем

1️⃣ Спросить, есть ли у человека время
• Are you free on Saturday? – Ты свободен в субботу?
• Are you free at four o'clock? – Ты свободен в четыре?
free = свободен · busy = занят

2️⃣ Предложить что-то (Vorschlag) – три «кирпичика»
• Let's + глагол: Let's go to the park. – Давай пойдём в парк.
• What about + -ing или существительное: What about playing football? – Как насчёт футбола? · What about a pizza?
• Why don't we + глагол: Why don't we watch a film? – Почему бы нам не посмотреть фильм?

3️⃣ Согласиться 👍
• Good idea! / That's a great idea! – Хорошая идея! / Отличная идея!
• Yes, I'd love to. – Да, с удовольствием.
• OK, see you then! – Хорошо, до встречи!

4️⃣ Вежливо отказаться 👎
• Sorry, I can't. I'm busy. – Извини, не могу. Я занят.
• I'm not sure. – Я не уверен.
• Предложи другое: What about Sunday? – А как насчёт воскресенья?

5️⃣ Договориться о месте и времени
• Where can we meet? – Let's meet at the bus stop. – Где встретимся? – Давай на остановке.
• When? – On Saturday at half past three. – В субботу в половине четвёртого.

❗ Типичные ошибки
• После Let's глагол БЕЗ to: Let's go ✓ – «Let's to go» ✗
• После What about – форма на -ing: What about goING …?
• Дни – с on, время – с at: on Saturday at four.
• Просто «No.» звучит невежливо. Скажи Sorry и назови причину.

💡 Запомни: предложение → ответ → место → время. Из этих четырёх шагов получается любая встреча.`,
en:`🤝 Let's meet! – Making plans and suggestions

1️⃣ Asking if somebody has time
• Are you free on Saturday?
• Are you free at four o'clock?
free = you have time · busy = you have no time

2️⃣ Making a suggestion – three building blocks
• Let's + verb: Let's go to the park.
• What about + -ing or a noun: What about playing football? · What about a pizza?
• Why don't we + verb: Why don't we watch a film?

3️⃣ Saying yes 👍
• Good idea! / That's a great idea!
• Yes, I'd love to.
• OK, see you then!

4️⃣ Saying no politely 👎
• Sorry, I can't. I'm busy.
• I'm not sure.
• Suggest something else: What about Sunday?

5️⃣ Fixing the place and the time
• Where can we meet? – Let's meet at the bus stop.
• When? – On Saturday at half past three.

❗ Typical mistakes
• After Let's the verb has NO to: Let's go ✓ – "Let's to go" ✗
• After What about use the -ing form: What about goING …?
• Days take on, times take at: on Saturday at four.
• Just "No." sounds rude. Say Sorry and give a reason.

💡 Trick: suggestion → answer → place → time. These four steps make every plan.`},
});
addLessons([
  ['lhPlans',5,'english','Let’s meet! Verabreden & Vorschläge machen','Let’s meet! Договариваемся и предлагаем','Let’s meet! Making plans & suggestions'],
]);
addTests([
{ id:'lh5-plans', grade:5, subject:'english', icon:'🤝',
  title:{de:'Let’s meet! Verabreden & Vorschläge',ru:'Let’s meet! Встречи и предложения',en:'Let’s meet! Plans & suggestions'},
  desc:{de:'Zeit erfragen, Vorschläge machen, zusagen und höflich absagen',ru:'Спросить о времени, предложить, согласиться и вежливо отказаться',en:'Asking about time, making suggestions, saying yes and saying no politely'},
  qs:[
    {t:'match', q:'Verbinde den englischen Satz mit der deutschen Bedeutung:', tr:{ru:'Соедини английскую фразу с немецким переводом:',en:'Match the English sentence with the German meaning:'},
      pairs:[['Are you free on Saturday?','Hast du am Samstag Zeit?'],["Let's go swimming.",'Lass uns schwimmen gehen.'],["Sorry, I can't.",'Tut mir leid, ich kann nicht.'],["I'd love to.",'Sehr gern.']], h:'lhPlans', pts:4},
    {t:'mc', q:'Welcher Satz ist richtig?', tr:{ru:'Какое предложение правильное?',en:'Which sentence is correct?'}, opts:["Let's go to the cinema.","Let's to go to the cinema.","Let's going to the cinema."], a:0, h:'lhPlans', pts:1},
    {t:'mc', q:'Setze ein:\nWhat about ___ football?', tr:{ru:'Вставь: What about ___ football?',en:'Fill in: What about ___ football?'}, opts:['playing','play','plays'], a:0, h:'lhPlans', pts:1},
    {t:'mc', q:'Dein Freund fragt: „Are you free on Friday?“ Du hast keine Zeit. Was sagst du?', tr:{ru:'Друг спрашивает: „Are you free on Friday?“ У тебя нет времени. Что ты скажешь?',en:'Your friend asks: “Are you free on Friday?” You have no time. What do you say?'}, opts:["Sorry, I can't. I'm busy.","Yes, I'd love to.",'Good idea!'], a:0, h:'lhPlans', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„I’m busy.“ bedeutet „Ich habe Zeit.“', tr:{ru:'Верно или неверно? „I’m busy.“ значит «У меня есть время».',en:'True or false? “I’m busy.” means “I have time.”'}, a:false, h:'lhPlans', pts:1},
    {t:'order', q:'Bringe die Wörter in die richtige Reihenfolge:', tr:{ru:'Поставь слова в правильном порядке:',en:'Put the words in the right order:'}, items:['Why',"don't",'we','watch','a film?'], h:'lhPlans', pts:2},
    {t:'text', q:'Ergänze das fehlende Wort:\nAre you free ___ Saturday?', tr:{ru:'Вставь пропущенное слово: Are you free ___ Saturday?',en:'Fill in the missing word: Are you free ___ Saturday?'}, a:['on'], h:'lhPlans', pts:1},
    {t:'mc', q:'Du findest den Vorschlag deiner Freundin toll. Was sagst du?', tr:{ru:'Тебе очень нравится предложение подруги. Что ты скажешь?',en:'You love your friend’s suggestion. What do you say?'}, opts:["That's a great idea!","I'm not sure.","Sorry, I'm busy."], a:0, h:'lhPlans', pts:1},
  ]},
{ id:'lh5-plans-dialogue', grade:5, subject:'english', icon:'💬',
  title:{de:'Dialogue: Plans for Saturday',ru:'Диалог: планы на субботу',en:'Dialogue: Plans for Saturday'},
  desc:{de:'Ein Gespräch verstehen: Zwei Freunde verabreden sich',ru:'Понять разговор: двое друзей договариваются о встрече',en:'Understanding a conversation: two friends make plans'},
  reading:{title:'Plans for Saturday',
    text:`Jack: Hi Ruby! Are you free on Saturday?
Ruby: Hi Jack. In the morning I have a swimming lesson. What about the afternoon?
Jack: Great. Let's go to the park and play table tennis.
Ruby: I'm not sure. It's too cold for the park. Why don't we go to the cinema?
Jack: Good idea! There is a new film about a dog.
Ruby: I'd love to see it. Where can we meet?
Jack: Let's meet at the bus stop at half past two.
Ruby: OK, see you then!`},
  qs:[
    {t:'mc', q:'When is Ruby busy on Saturday?', tr:{ru:'Когда Руби занята в субботу?',en:'When is Ruby busy on Saturday?'}, opts:['in the morning','in the afternoon','in the evening'], a:0, h:'lhPlans', pts:1},
    {t:'mc', q:'What is Jack’s first idea?', tr:{ru:'Какая первая идея у Джека?',en:'What is Jack’s first idea?'}, opts:['table tennis in the park','a film at the cinema','a swimming lesson'], a:0, h:'lhPlans', pts:1},
    {t:'mc', q:'Why doesn’t Ruby want to go to the park?', tr:{ru:'Почему Руби не хочет идти в парк?',en:'Why doesn’t Ruby want to go to the park?'}, opts:['It is too cold.','It is too far.','She doesn’t like table tennis.'], a:0, h:'lhPlans', pts:1},
    {t:'mc', q:'Where do Jack and Ruby go in the end?', tr:{ru:'Куда в итоге идут Джек и Руби?',en:'Where do Jack and Ruby go in the end?'}, opts:['to the cinema','to the park','to the swimming pool'], a:0, h:'lhPlans', pts:1},
    {t:'mc', q:'Where do they meet?', tr:{ru:'Где они встречаются?',en:'Where do they meet?'}, opts:['at the bus stop','at the cinema','at school'], a:0, h:'lhPlans', pts:1},
    {t:'text', q:'What time do they meet?\nAt half past ___ . (ein Wort)', tr:{ru:'Во сколько они встречаются? At half past ___ . (одно слово)',en:'What time do they meet? At half past ___ . (one word)'}, a:['two','2'], h:'lhPlans', pts:1},
    {t:'tf', q:'True or false?\nThe new film is about a cat.', tr:{ru:'Верно или неверно? Новый фильм – про кошку.',en:'True or false? The new film is about a cat.'}, a:false, h:'lhPlans', pts:1},
    {t:'mc', q:'Welcher Satz aus dem Gespräch ist ein Vorschlag?', tr:{ru:'Какая фраза из разговора – предложение что-то сделать?',en:'Which sentence from the dialogue is a suggestion?'}, opts:["Why don't we go to the cinema?","I'm not sure.",'OK, see you then!'], a:0, h:'lhPlans', pts:1},
  ]},
]);
Object.assign(COACH, {
  lhPlans: [
    {t:'say', ico:'🤝', de:`Gleich kannst du dich auf Englisch verabreden: fragen, ob jemand Zeit hat, etwas vorschlagen und Ja oder höflich Nein sagen.`,
                        ru:`Сейчас ты научишься договариваться о встрече по-английски: спросить, есть ли время, предложить что-нибудь и согласиться или вежливо отказаться.`},
    {t:'flash', say:'en', q:'Höre zu und sprich nach.', tr:{ru:'Послушай и повтори.'}, cards:[
      ['Are you free on Saturday?','Hast du am Samstag Zeit? – Ты свободен в субботу?'],
      ["Let's go to the park.",'Lass uns in den Park gehen. – Давай пойдём в парк.'],
      ['Good idea!','Gute Idee! – Хорошая идея!'],
      ["I'd love to.",'Sehr gern. – С удовольствием.'],
      ["Sorry, I can't.",'Tut mir leid, ich kann nicht. – Извини, не могу.'],
      ["I'm busy.",'Ich habe keine Zeit. – Я занят.']]},
    {t:'sort', q:'Ist das eine Zusage oder eine Absage?', tr:{ru:'Это согласие или отказ?'},
      cats:['yes 👍','no 👎'], items:[['Good idea!',0],["Sorry, I can't.",1],["I'd love to.",0],["I'm busy on Friday.",1],["That's a great idea!",0],['Sorry, I have football then.',1],['OK, see you then!',0]]},
    {t:'say', ico:'💡', de:`Für Vorschläge gibt es drei Bausteine: Let's + Verb · What about + Verb mit -ing · Why don't we + Verb.`,
                        ru:`Чтобы что-то предложить, есть три «кирпичика»: Let's + глагол · What about + глагол с -ing · Why don't we + глагол.`,
      ex:{de:`Let's play chess.\nWhat about playing chess?\nWhy don't we play chess?`, ru:`Let's play chess. (Давай сыграем в шахматы.)\nWhat about playing chess? (Как насчёт шахмат?)\nWhy don't we play chess? (Почему бы нам не сыграть в шахматы?)`}},
    {t:'mc', q:'Setze ein: Let’s ___ a pizza.', tr:{ru:'Вставь: Let’s ___ a pizza.'}, opts:['make','to make','making'], a:0,
      hint:{de:'Nach Let’s steht das Verb ganz „nackt“.', ru:'После Let’s глагол стоит «голый», без добавок.'},
      why:{de:'Nach Let’s kommt die Grundform ohne to und ohne -ing: Let’s make …', ru:'После Let’s идёт начальная форма без to и без -ing: Let’s make …'}},
    {t:'gap', q:'Setze die Wörter ein.', tr:{ru:'Вставь слова.'}, s:`{Let's} go to the park. What {about} playing football there? Or why {don't} we go swimming?`, extra:['Let','not'],
      why:{de:'Let’s go … · What about …-ing? · Why don’t we …? – die drei Bausteine für Vorschläge.', ru:'Let’s go … · What about …-ing? · Why don’t we …? – три «кирпичика» для предложений.'}},
    {t:'order', q:'Baue den Vorschlag: „Wie wäre es, ins Kino zu gehen?“', tr:{ru:'Собери предложение: «Как насчёт того, чтобы пойти в кино?»'}, items:['What','about','going','to','the cinema?']},
    {t:'mark', q:'Tippe alle Vorschläge an.', tr:{ru:'Нажми на все фразы, где что-то предлагают.'}, s:`[*Let's play chess.] [I'm busy on Monday.] [*What about a film?] [See you then!] [*Why don't we meet at four?]`,
      why:{de:'Vorschläge erkennst du an Let’s, What about und Why don’t we.', ru:'Предложение узнаёшь по Let’s, What about и Why don’t we.'}},
    {t:'say', ico:'📍', de:`Zum Schluss macht ihr Ort und Zeit aus. Der Tag steht mit on, die Uhrzeit mit at.`,
                        ru:`В конце договариваются о месте и времени. День – с on, время – с at.`,
      ex:{de:`Where can we meet? – Let's meet at the bus stop on Sunday at three o'clock.`, ru:`Where can we meet? – Let's meet at the bus stop on Sunday at three o'clock.\n(Где встретимся? – Давай на остановке в воскресенье в три.)`}},
    {t:'mc', q:'Setze ein: Let’s meet ___ Sunday ___ three o’clock.', tr:{ru:'Вставь: Let’s meet ___ Sunday ___ three o’clock.'}, opts:['on … at','at … on','in … at'], a:0,
      hint:{de:'Erst kommt der Tag, dann die Uhrzeit. Welches Wort gehört zum Tag?', ru:'Сначала день, потом время. Какое слово ставят перед днём?'},
      why:{de:'Tage mit on (on Sunday), Uhrzeiten mit at (at three o’clock).', ru:'Дни – с on (on Sunday), время – с at (at three o’clock).'}},
    {t:'tf', q:'„Sorry, I can’t. I’m busy.“ ist eine höfliche Absage.', tr:{ru:'„Sorry, I can’t. I’m busy.“ – это вежливый отказ.'}, a:true,
      why:{de:'Du sagst Sorry und nennst einen Grund – das ist höflich. Nur „No.“ wäre unhöflich.', ru:'Ты говоришь Sorry и называешь причину – это вежливо. Просто «No.» было бы грубо.'}},
    {t:'spell', w:'tomorrow', say:'en', clue:{de:'morgen (ein m, zwei r)', ru:'завтра (одна m, две r)'}},
    {t:'order', q:'Bringe das Gespräch in die richtige Reihenfolge.', tr:{ru:'Расставь реплики разговора по порядку.'},
      items:['Are you free on Friday?',"Sorry, I can't. What about Saturday?","Saturday is fine. Let's go swimming.",'Good idea! See you then!']},
  ],
});

/* ================= 6 · Yesterday at the beach – first steps in the simple past (Unit 6, optional) ================= */
Object.assign(HELP, {
lhYesterday:{
de:`🏖️ Yesterday at the beach – erste Schritte im simple past

Mit dem simple past erzählst du, was vorbei ist: gestern, letzte Woche, im Urlaub.

1️⃣ Signalwörter – daran erkennst du die Vergangenheit
yesterday (gestern) · last week (letzte Woche) · last summer · two days ago (vor zwei Tagen)

2️⃣ be → was / were
• I / he / she / it WAS: I was at the beach. It was sunny.
• you / we / they WERE: We were happy. The waves were big.
• Verneinung: wasn't / weren't → The water wasn't cold.

3️⃣ Regelmäßige Verben: -ed anhängen
play → played · walk → walked · look → looked · collect → collected
Endet das Verb auf -e, kommt nur -d: like → liked.
Für ALLE Personen gleich, kein -s bei he/she: She played. They played.

4️⃣ Vier unregelmäßige Verben zum Auswendiglernen
go → went · see → saw · have → had · find → found
• We went to the beach. I saw a crab. We had ice cream.

5️⃣ Wörter für den Strand
beach – Strand · sea – Meer · sand – Sand · wave – Welle · shell – Muschel · crab – Krebs · seagull – Möwe · sandcastle – Sandburg · kite – Drachen · collect shells – Muscheln sammeln

❗ Typische Fehler
• „I goed" ✗ → I went ✓ · „we was" ✗ → we were ✓
• Kein -s im simple past: „she playeds" ✗ → she played ✓
• Das Signalwort steht am Anfang oder am Ende: Yesterday we went … / We went … yesterday.

💡 Merktrick: Vergangenheit = -ED (bei regelmäßigen Verben). In Klasse 6 kommen Fragen mit did und viele weitere unregelmäßige Verben dazu.`,
ru:`🏖️ Yesterday at the beach – первые шаги в simple past

В simple past рассказывают о том, что уже закончилось: вчера, на прошлой неделе, на каникулах.

1️⃣ Слова-сигналы (Signalwörter) – по ним узнаёшь прошедшее время
yesterday (вчера) · last week (на прошлой неделе) · last summer (прошлым летом) · two days ago (два дня назад)

2️⃣ be → was / were
• I / he / she / it WAS: I was at the beach. – Я был на пляже. · It was sunny. – Было солнечно.
• you / we / they WERE: We were happy. · The waves were big. – Волны были большими.
• Отрицание: wasn't / weren't → The water wasn't cold. – Вода не была холодной.
В русском «я (есть) на пляже» глагол пропадает, а в прошедшем «был» появляется – в английском was/were нужны всегда.

3️⃣ Правильные глаголы (regelmäßige Verben): добавь -ed
play → played · walk → walked · look → looked · collect → collected
Если глагол кончается на -e, добавляется только -d: like → liked.
Форма одна для ВСЕХ лиц, без -s у he/she: She played. They played.

4️⃣ Четыре неправильных глагола – выучи наизусть
go → went · see → saw · have → had · find → found
• We went to the beach. I saw a crab. We had ice cream.

5️⃣ Слова о пляже
beach – пляж · sea – море · sand – песок · wave – волна · shell – ракушка · crab – краб · seagull – чайка · sandcastle – замок из песка · kite – воздушный змей · collect shells – собирать ракушки

❗ Типичные ошибки
• «I goed» ✗ → I went ✓ · «we was» ✗ → we were ✓
• В simple past нет -s: «she playeds» ✗ → she played ✓
• Слово-сигнал стоит в начале или в конце: Yesterday we went … / We went … yesterday.

💡 Запомни: прошедшее = -ED (у правильных глаголов). В 6 классе добавятся вопросы с did и много других неправильных глаголов.`,
en:`🏖️ Yesterday at the beach – first steps in the simple past

Use the simple past for things that are over: yesterday, last week, on holiday.

1️⃣ Signal words – they tell you it is the past
yesterday · last week · last summer · two days ago

2️⃣ be → was / were
• I / he / she / it WAS: I was at the beach. It was sunny.
• you / we / they WERE: We were happy. The waves were big.
• Negative: wasn't / weren't → The water wasn't cold.

3️⃣ Regular verbs: add -ed
play → played · walk → walked · look → looked · collect → collected
If the verb ends in -e, just add -d: like → liked.
The form is the same for ALL persons, no -s for he/she: She played. They played.

4️⃣ Four irregular verbs to learn by heart
go → went · see → saw · have → had · find → found
• We went to the beach. I saw a crab. We had ice cream.

5️⃣ Beach words
beach · sea · sand · wave · shell · crab · seagull (a white sea bird) · sandcastle · kite · collect shells

❗ Typical mistakes
• "I goed" ✗ → I went ✓ · "we was" ✗ → we were ✓
• No -s in the simple past: "she playeds" ✗ → she played ✓
• The signal word goes at the beginning or at the end: Yesterday we went … / We went … yesterday.

💡 Trick: past = -ED (for regular verbs). In class 6 you will learn questions with did and many more irregular verbs.`},
});
addLessons([
  ['lhYesterday',5,'english','Yesterday at the beach: erste Schritte im Simple Past','Yesterday at the beach: первые шаги в Simple Past','Yesterday at the beach: first steps in the simple past'],
]);
addTests([
{ id:'lh5-yesterday', grade:5, subject:'english', icon:'🏖️',
  title:{de:'Yesterday: was/were, -ed, went',ru:'Yesterday: was/were, -ed, went',en:'Yesterday: was/were, -ed, went'},
  desc:{de:'Erste Sätze in der Vergangenheit und Wörter für den Strand',ru:'Первые предложения в прошедшем времени и слова о пляже',en:'First sentences in the past and beach words'},
  qs:[
    {t:'mc', q:'Setze ein:\nYesterday I ___ at the beach.', tr:{ru:'Вставь: Yesterday I ___ at the beach.',en:'Fill in: Yesterday I ___ at the beach.'}, opts:['was','were','am'], a:0, h:'lhYesterday', pts:1},
    {t:'mc', q:'Setze ein:\nMy friends ___ at the beach, too.', tr:{ru:'Вставь: My friends ___ at the beach, too.',en:'Fill in: My friends ___ at the beach, too.'}, opts:['were','was','is'], a:0, h:'lhYesterday', pts:1},
    {t:'mc', q:'Setze ein:\nLast Saturday we ___ football on the sand.', tr:{ru:'Вставь: Last Saturday we ___ football on the sand.',en:'Fill in: Last Saturday we ___ football on the sand.'}, opts:['played','play','plays'], a:0, h:'lhYesterday', pts:1},
    {t:'match', q:'Verbinde das Verb mit seiner Vergangenheitsform:', tr:{ru:'Соедини глагол с его формой прошедшего времени:',en:'Match the verb with its past form:'},
      pairs:[['go','went'],['see','saw'],['have','had'],['find','found']], h:'lhYesterday', pts:4},
    {t:'tf', q:'Richtig oder falsch?\nIm simple past bekommt das Verb bei he/she ein -s („she playeds“).', tr:{ru:'Верно или неверно? В simple past глагол с he/she получает -s («she playeds»).',en:'True or false? In the simple past the verb gets an -s with he/she (“she playeds”).'}, a:false, h:'lhYesterday', pts:1},
    {t:'text', q:'Setze das Verb ins simple past:\nwalk → ___', tr:{ru:'Поставь глагол в simple past: walk → ___',en:'Put the verb into the simple past: walk → ___'}, a:['walked'], h:'lhYesterday', pts:1},
    {t:'mc', q:'Welches Wort zeigt dir: Das ist Vergangenheit?', tr:{ru:'Какое слово показывает, что это прошедшее время?',en:'Which word tells you it is the past?'}, opts:['yesterday','tomorrow','every day'], a:0, h:'lhYesterday', pts:1},
    {t:'mc', q:'Welcher Satz ist richtig?', tr:{ru:'Какое предложение правильное?',en:'Which sentence is correct?'}, opts:['We went to the sea.','We goed to the sea.','We wented to the sea.'], a:0, h:'lhYesterday', pts:1},
    {t:'order', q:'Bringe die Satzteile in die richtige Reihenfolge:', tr:{ru:'Поставь части предложения в правильном порядке:',en:'Put the parts in the right order:'}, items:['Yesterday','we','collected','shells','on the beach.'], h:'lhYesterday', pts:2},
    {t:'match', q:'Verbinde die Strandwörter mit der deutschen Bedeutung:', tr:{ru:'Соедини слова о пляже с немецким переводом:',en:'Match the beach words with the German meaning:'},
      pairs:[['shell','Muschel'],['wave','Welle'],['seagull','Möwe'],['sandcastle','Sandburg']], h:'lhYesterday', pts:4},
  ]},
{ id:'lh5-yesterday-read', grade:5, subject:'english', icon:'🐚',
  title:{de:'Reading: A day at the beach',ru:'Чтение: день на пляже',en:'Reading: A day at the beach'},
  desc:{de:'Ein kurzer Lesetext in der Vergangenheit',ru:'Короткий текст в прошедшем времени',en:'A short reading text in the past'},
  reading:{title:'A day at the beach',
    text:`Last Sunday Ella and her brother Oscar were at the beach with their grandma. It was a warm and sunny day. First they walked along the sand and collected shells. Then they played with a ball. Oscar had a kite, but it wasn't windy. At one o'clock they were hungry, so Grandma opened the picnic bag. A seagull saw their sandwiches and landed next to them! Ella laughed. In the afternoon they went home by bus. They were tired, but it was a great day.`},
  qs:[
    {t:'mc', q:'When were Ella and Oscar at the beach?', tr:{ru:'Когда Элла и Оскар были на пляже?',en:'When were Ella and Oscar at the beach?'}, opts:['last Sunday','last Saturday','yesterday morning'], a:0, h:'lhYesterday', pts:1},
    {t:'mc', q:'Who was at the beach with the children?', tr:{ru:'Кто был на пляже вместе с детьми?',en:'Who was at the beach with the children?'}, opts:['their grandma','their dad','their teacher'], a:0, h:'lhYesterday', pts:1},
    {t:'mc', q:'The weather was …', tr:{ru:'Погода была …',en:'The weather was …'}, opts:['warm and sunny.','cold and windy.','wet and grey.'], a:0, h:'lhYesterday', pts:1},
    {t:'mc', q:'The children collected …', tr:{ru:'Дети собирали …',en:'The children collected …'}, opts:['shells.','stones.','crabs.'], a:0, h:'lhYesterday', pts:1},
    {t:'tf', q:'True or false?\nIt was very windy, so Oscar’s kite was high in the sky.', tr:{ru:'Верно или неверно? Было очень ветрено, и змей Оскара летал высоко в небе.',en:'True or false? It was very windy, so Oscar’s kite was high in the sky.'}, a:false, h:'lhYesterday', pts:1},
    {t:'mc', q:'The seagull saw their …', tr:{ru:'Чайка увидела их …',en:'The seagull saw their …'}, opts:['sandwiches.','shells.','ball.'], a:0, h:'lhYesterday', pts:1},
    {t:'mc', q:'They went home …', tr:{ru:'Они поехали домой …',en:'They went home …'}, opts:['by bus.','by car.','on foot.'], a:0, h:'lhYesterday', pts:1},
    {t:'text', q:'Suche im Text die Vergangenheitsform von „go“. Schreibe sie auf.', tr:{ru:'Найди в тексте форму прошедшего времени глагола „go“. Напиши её.',en:'Find the past form of “go” in the text. Write it down.'}, a:['went'], h:'lhYesterday', pts:1},
  ]},
]);
Object.assign(COACH, {
  lhYesterday: [
    {t:'say', ico:'🏖️', de:`Gleich kannst du erzählen, was gestern war. Die Vergangenheit erkennst du an Signalwörtern wie yesterday, last week oder two days ago.`,
                        ru:`Сейчас ты научишься рассказывать, что было вчера. Прошедшее время узнают по словам-сигналам: yesterday, last week, two days ago.`,
      ex:{de:`yesterday – gestern · last week – letzte Woche · two days ago – vor zwei Tagen`, ru:`yesterday – вчера · last week – на прошлой неделе · two days ago – два дня назад`}},
    {t:'mark', q:'Tippe die Signalwörter für die Vergangenheit an.', tr:{ru:'Нажми на слова-сигналы прошедшего времени.'}, s:`[*Yesterday] I was at home. [*Last week] we were in Berlin. Today I am at school.`,
      why:{de:'Yesterday und Last week zeigen auf die Vergangenheit. Today ist heute – das ist Gegenwart.', ru:'Yesterday и Last week указывают на прошлое. Today – это сегодня, настоящее время.'}},
    {t:'reveal', title:{de:'be in der Vergangenheit: was oder were?', ru:'be в прошедшем времени: was или were?'}, lines:[
      {de:'I, he, she, it → was: I was tired.', ru:'I, he, she, it → was: I was tired. (Я был уставшим.)'},
      {de:'you, we, they → were: We were at the beach.', ru:'you, we, they → were: We were at the beach. (Мы были на пляже.)'},
      {de:'Ein Ding oder eine Person → was. Mehrere → were.', ru:'Один предмет или человек → was. Несколько → were.'},
      {de:'Verneinung: wasn\'t / weren\'t – It wasn\'t cold.', ru:'Отрицание: wasn\'t / weren\'t – It wasn\'t cold. (Не было холодно.)'}]},
    {t:'sort', q:'Was passt: was oder were?', tr:{ru:'Что подходит: was или were?'},
      cats:['was','were'], items:[['I',0],['we',1],['she',0],['they',1],['it',0],['you',1],['my dog',0],['the waves',1]]},
    {t:'gap', q:'Setze die Wörter ein.', tr:{ru:'Вставь слова.'}, s:`Yesterday I {was} at the beach. My friends {were} there, too. The water {wasn't} warm.`, extra:['are',"weren't"],
      why:{de:'I → was · my friends (= they) → were · the water (= it) → wasn\'t.', ru:'I → was · my friends (= they) → were · the water (= it) → wasn\'t.'}},
    {t:'say', ico:'🔧', de:`Bei regelmäßigen Verben hängst du einfach -ed an. Das gilt für alle Personen – auch bei he und she gibt es kein -s.`,
                        ru:`К правильным глаголам просто добавляют -ed. Так для всех лиц – даже с he и she нет никакого -s.`,
      ex:{de:`walk → walked · look → looked\nI walked. She walked. They walked.`, ru:`walk → walked · look → looked\nI walked. She walked. They walked.`}},
    {t:'text', q:'Setze das Verb ins simple past:\nplay → ?', tr:{ru:'Поставь глагол в simple past: play → ?'}, a:['played'],
      hint:{de:'Hänge zwei Buchstaben an.', ru:'Добавь две буквы.'},
      why:{de:'Regelmäßige Verben bekommen -ed: play → played.', ru:'Правильные глаголы получают -ed: play → played.'}},
    {t:'flash', say:'en', q:'Vier unregelmäßige Verben – die musst du auswendig können.', tr:{ru:'Четыре неправильных глагола – их нужно знать наизусть.'}, cards:[
      ['go – went','gehen – ging · идти – пошёл'],['see – saw','sehen – sah · видеть – увидел'],['have – had','haben – hatte · иметь – имел'],['find – found','finden – fand · находить – нашёл']]},
    {t:'mc', q:'Wie heißt die Vergangenheit von „see“?', tr:{ru:'Какая форма прошедшего времени у „see“?'}, opts:['saw','seed','sees'], a:0,
      hint:{de:'see ist unregelmäßig – also kein -ed.', ru:'see – неправильный глагол, значит без -ed.'},
      why:{de:'see → saw. „seed“ gibt es als Verbform nicht, und sees ist Gegenwart (he sees).', ru:'see → saw. Формы «seed» у глагола нет, а sees – это настоящее время (he sees).'}},
    {t:'flash', say:'en', q:'Wörter für den Strand: Höre zu und sprich nach.', tr:{ru:'Слова о пляже: послушай и повтори.'}, cards:[
      ['beach','Strand – пляж'],['sea','Meer – море'],['wave','Welle – волна'],['shell','Muschel – ракушка'],['seagull','Möwe – чайка'],['sandcastle','Sandburg – замок из песка'],['kite','Drachen – воздушный змей']]},
    {t:'spell', w:'yesterday', say:'en', clue:{de:'gestern', ru:'вчера'}},
    {t:'mc', q:'Setze ein: Last summer my sister ___ shells on the beach.', tr:{ru:'Вставь: Last summer my sister ___ shells on the beach.'}, opts:['collected','collects','collect'], a:0,
      hint:{de:'Schau auf das Signalwort am Satzanfang.', ru:'Посмотри на слово-сигнал в начале предложения.'},
      why:{de:'Last summer ist vorbei → simple past: collected. „collects“ wäre Gegenwart.', ru:'Last summer уже прошло → simple past: collected. «collects» – это настоящее время.'}},
    {t:'order', q:'Baue den Satz: „Wir sind letzten Sommer an den Strand gefahren.“', tr:{ru:'Собери предложение: «Прошлым летом мы ездили на пляж».'}, items:['We','went','to','the beach','last summer.']},
  ],
});

/* ---------- Videos for the lh… lessons ----------
   Every id was found in YouTube's search results and checked with oEmbed (title + channel below are the oEmbed values,
   shortened). Only the de/ru lists are shown on the site, so English-language videos for learners also go into de. */
Object.assign(VIDEOS, {
  lhHello:{ de:[['Sich auf Englisch begrüßen und vorstellen: so geht’s! (Duden Learnattack)','https://www.youtube.com/watch?v=D77gvNyoR0w']]},
  lhTimetable:{ de:[['Die Wochentage auf Englisch: from Monday to Sunday (Duden Learnattack)','https://www.youtube.com/watch?v=w3_Db3qbXq0'],
                    ['School Subjects – What’s your favorite subject? (English Singsing, auf Englisch)','https://www.youtube.com/watch?v=AnZxeX_8mVk']]},
  lhAlphabet:{ de:[['Alphabet Englisch (Studyflix)','https://www.youtube.com/watch?v=EV_h3nXeSvY'],
                   ['Das englische Alphabet – Englisch buchstabieren (Englisch mit Sümi)','https://www.youtube.com/watch?v=kcrcF8tuy8M']]},
  lhRoutine:{ de:[['Talking about daily routines – Tagesablauf auf Englisch beschreiben (Lernsnacks Englisch)','https://www.youtube.com/watch?v=Rfnx6RMTSgM'],
                  ['My Day – Daily Routine from morning to night (English Singsing, auf Englisch)','https://www.youtube.com/watch?v=qD1pnquN_DM']]},
  lhPlans:{ de:[['Making Suggestions (Tom’s Magic English, auf Englisch)','https://www.youtube.com/watch?v=m0NXnEOVipo'],
                ['[Suggestion] Let’s go camping – Easy Dialogue (English Singsing, auf Englisch)','https://www.youtube.com/watch?v=K-PhaYDMdA4']]},
  lhYesterday:{ de:[['Das simple past – einfach erklärt (Einfach Englisch)','https://www.youtube.com/watch?v=BdZAjRlt8kI'],
                    ['Simple past: positive and negative statements (Cornelsen Verlag)','https://www.youtube.com/watch?v=jOcKN0NUBGE']]},
});
