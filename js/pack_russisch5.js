/* pack: Russisch Klasse 5 für Herkunftssprecher – русский язык для пятиклассника, который учится в немецкой школе.
   Звуки и буквы, орфография, части речи, падежи, предложение, чтение, мост между языками.
   Lesson keys: rx…   Test ids: rx5-…   Subject: russisch */
Object.assign(HELP, {

/* ======================= ЗВУКИ, БУКВЫ, ОРФОГРАФИЯ ======================= */
rxSounds:{
de:`🔊 Laute und Buchstaben (звуки и буквы)
Laute hört und spricht man, Buchstaben sieht und schreibt man. Das russische Alphabet hat 33 Buchstaben.

🅰️ Vokale (гласные) – 10 Buchstaben: а, о, у, ы, э, я, ё, ю, и, е. Vokal-LAUTE gibt es aber nur 6: [а], [о], [у], [ы], [э], [и]. So viele Vokale ein Wort hat, so viele Silben hat es: ма-ши-на (3).

🧱 Konsonanten (согласные) – 21 Buchstaben. Sie sind hart (твёрдые) oder weich (мягкие): мел – мель, лук – люк.
• Weich wird ein Konsonant vor е, ё, ю, я, и und vor dem Weichheitszeichen ь.
• Immer hart: ж, ш, ц. Immer weich: ч, щ, й.

✌️ Die Buchstaben е, ё, ю, я sind „schlau“. Sie stehen für ZWEI Laute ([й] + Vokal):
1) am Wortanfang: яма, ёж, юла, ель;
2) nach einem Vokal: моя, поёт;
3) nach ь und ъ: вьюга, съел.
Nach einem Konsonanten sind sie nur EIN Laut und machen den Konsonanten weich: мяч, лес, тётя.

🔇 ь und ъ haben keinen eigenen Laut.
• ь macht weich (конь, письмо) oder trennt (семья, листья).
• ъ trennt nur – nach einer Vorsilbe vor е, ё, ю, я: подъезд, съел.

⚠️ Typischer Fehler: Buchstaben statt Laute zählen. «конь» hat 4 Buchstaben, aber 3 Laute. «яма» hat 3 Buchstaben, aber 4 Laute [й-а-м-а].

💡 Merke: ж, ш, ц sind immer hart – ч, щ, й sind immer weich.`,
ru:`🔊 Звуки и буквы
Звуки мы слышим и произносим, буквы – видим и пишем. В русском алфавите 33 буквы.

🅰️ Гласные (Vokale) – 10 букв: а, о, у, ы, э, я, ё, ю, и, е. А гласных ЗВУКОВ только 6: [а], [о], [у], [ы], [э], [и]. Сколько в слове гласных – столько и слогов (Silben): ма-ши-на (3).

🧱 Согласные (Konsonanten) – 21 буква. Они бывают твёрдые и мягкие: мел – мель, лук – люк, мал – мял.
• Мягкость показывают буквы е, ё, ю, я, и и мягкий знак ь.
• Всегда твёрдые: ж, ш, ц. Всегда мягкие: ч, щ, й.

✌️ Буквы е, ё, ю, я – «хитрые». Они обозначают ДВА звука ([й] + гласный):
1) в начале слова: яма, ёж, юла, ель;
2) после гласной: моя, поёт;
3) после ь и ъ: вьюга, съел.
После согласной они дают ОДИН звук и смягчают согласную: мяч, лес, тётя.

🔇 Ь и Ъ звуков не обозначают.
• ь смягчает согласную (конь, письмо) или разделяет (семья, листья).
• ъ только разделяет – после приставки перед е, ё, ю, я: подъезд, съел, объявление.

⚠️ Частая ошибка: считать буквы вместо звуков. В слове «конь» 4 буквы, но 3 звука. В слове «яма» 3 буквы, но 4 звука [й-а-м-а].

💡 Запомни: «Ж, Ш, Ц – всегда твёрдые молодцы. Ч, Щ, Й – мягкие всегда».`,
en:`🔊 Sounds and letters (звуки и буквы)
You hear and say sounds; you see and write letters. The Russian alphabet has 33 letters.

🅰️ Vowels (гласные) – 10 letters: а, о, у, ы, э, я, ё, ю, и, е. But there are only 6 vowel SOUNDS: [а], [о], [у], [ы], [э], [и]. A word has as many syllables as it has vowels: ма-ши-на (3).

🧱 Consonants (согласные) – 21 letters. They are hard (твёрдые) or soft (мягкие): мел – мель, лук – люк.
• A consonant is soft before е, ё, ю, я, и and before the soft sign ь.
• Always hard: ж, ш, ц. Always soft: ч, щ, й.

✌️ The letters е, ё, ю, я are "tricky". They stand for TWO sounds ([й] + vowel):
1) at the beginning of a word: яма, ёж, юла, ель;
2) after a vowel: моя, поёт;
3) after ь and ъ: вьюга, съел.
After a consonant they are ONE sound and make the consonant soft: мяч, лес, тётя.

🔇 ь and ъ have no sound of their own.
• ь softens (конь, письмо) or separates (семья, листья).
• ъ only separates – after a prefix before е, ё, ю, я: подъезд, съел.

⚠️ Typical mistake: counting letters instead of sounds. «конь» has 4 letters but 3 sounds. «яма» has 3 letters but 4 sounds [й-а-м-а].

💡 Remember: ж, ш, ц are always hard – ч, щ, й are always soft.`},

rxStress:{
de:`🎯 Betonung (ударение) und unbetonte Vokale
In jedem Wort wird eine Silbe stärker gesprochen – die BETONTE Silbe: ма́ма, окно́, соба́ка. Im Russischen kann die Betonung auf jeder Silbe liegen; man muss sie sich merken.

Manchmal ändert die Betonung die Bedeutung: за́мок (Burg) – замо́к (Türschloss); му́ка (Qual) – мука́ (Mehl).
Der Buchstabe ё ist immer betont: ёлка, зелёный.

👂 Betont hört man den Vokal klar. Unbetont NICHT:
• man schreibt О, hört aber fast [а]: вода́ klingt wie «вада», молоко́ wie «малако»;
• man schreibt Е, hört aber fast [и]: река́, земля́.
Darum darf man nicht einfach „nach Gehör“ schreiben!

✅ Regel: Um einen unbetonten Vokal im Wortstamm zu prüfen, suche ein PRÜFWORT (проверочное слово). Verändere das Wort oder nimm ein verwandtes Wort, sodass der Vokal betont ist:
• в_да́ → во́ды → О: вода
• тр_ва́ → тра́вы → А: трава
• л_сно́й → лес → Е: лесной
• п_сьмо́ → пи́сьма → И: письмо

📚 Merkwörter (словарные слова) kann man nicht prüfen, man lernt sie auswendig: молоко, собака, корова, ворона, мороз, город, хорошо.

⚠️ Typische Fehler: «малако», «сабака», «карова», «висна» (richtig: весна́, Prüfwort: вёсны).

💡 Merke: Bist du bei einem Vokal unsicher, dann stelle ihn unter die Betonung!`,
ru:`🎯 Ударение и безударные гласные
В каждом слове один слог произносится сильнее – это УДАРНЫЙ слог: ма́ма, окно́, соба́ка. В русском языке ударение может стоять на любом слоге, его надо запоминать.

Иногда ударение меняет смысл: за́мок (Burg) – замо́к (Türschloss); му́ка (Qual) – мука́ (Mehl).
Буква ё всегда ударная: ёлка, зелёный, утёнок.

👂 Под ударением гласная слышна ясно. Без ударения – НЕТ:
• пишем О, а слышим почти [а]: вода́ звучит как «вада», молоко́ – как «малако»;
• пишем Е, а слышим почти [и]: река́, земля́.
Поэтому писать «как слышу» нельзя!

✅ Правило: чтобы проверить безударную гласную в корне, подбери ПРОВЕРОЧНОЕ слово. Измени слово или найди родственное так, чтобы гласная стала ударной:
• в_да́ → во́ды → пишем О: вода
• тр_ва́ → тра́вы → пишем А: трава
• л_сно́й → лес → пишем Е: лесной
• п_сьмо́ → пи́сьма → пишем И: письмо
• гр_бы́ → гриб → пишем И: грибы

📚 Словарные слова проверить нельзя, их запоминают: молоко, собака, корова, ворона, мороз, город, хорошо, ребята.

⚠️ Типичные ошибки: «малако», «сабака», «карова», «висна» (правильно: весна́, проверочное слово – вёсны).

💡 Запомни: «Если буква гласная вызвала сомнение, ты её немедленно ставь под ударение!»`,
en:`🎯 Stress (ударение) and unstressed vowels
In every word one syllable is spoken more strongly – the STRESSED syllable: ма́ма, окно́, соба́ка. In Russian the stress can fall on any syllable; you have to remember it.

Sometimes the stress changes the meaning: за́мок (castle) – замо́к (lock); му́ка (torment) – мука́ (flour).
The letter ё is always stressed: ёлка, зелёный.

👂 A stressed vowel is heard clearly. An unstressed one is NOT:
• you write О but hear almost [а]: вода́ sounds like «вада», молоко́ like «малако»;
• you write Е but hear almost [и]: река́, земля́.
So you cannot simply write what you hear!

✅ Rule: to check an unstressed vowel in the root, find a CHECK WORD (проверочное слово). Change the word or take a related word so that the vowel is stressed:
• в_да́ → во́ды → О: вода
• тр_ва́ → тра́вы → А: трава
• л_сно́й → лес → Е: лесной
• п_сьмо́ → пи́сьма → И: письмо

📚 Dictionary words (словарные слова) cannot be checked; you learn them by heart: молоко, собака, корова, ворона, мороз, город, хорошо.

⚠️ Typical mistakes: «малако», «сабака», «карова», «висна» (correct: весна́, check word: вёсны).

💡 Remember: if you are not sure about a vowel, put it under the stress!`},

rxZhiShi:{
de:`✍️ жи-ши, ча-ща, чу-щу, чк-чн
Bei diesen Regeln täuscht das Ohr. Man muss sie einfach auswendig können.

1️⃣ ЖИ – ШИ schreibt man mit И.
Ж und Ш sind immer hart, darum hört man [ы]: «жыраф», «машына». Man schreibt aber И: жираф, жизнь, лыжи, машина, шишка, карандаши, мыши.

2️⃣ ЧА – ЩА schreibt man mit А.
Ч und Щ sind immer weich, man hört fast [я]. Man schreibt aber А: чай, чашка, часы, туча, задача, роща, площадка.

3️⃣ ЧУ – ЩУ schreibt man mit У.
Man hört fast [ю], schreibt aber У: чудо, чулок, хочу, кричу, щука, ищу.

4️⃣ ЧК, ЧН, НЧ, ЩН schreibt man OHNE Weichheitszeichen (ь):
ручка, точка, девочка, дочка, ночной, речной, точный, пончик, хищник.
Vergleiche: ночь (mit ь) → ночной, ночка (ohne ь).

👣 So gehst du vor: Steht nach ж, ш, ч, щ ein Vokal? Dann halte kurz an und denke an die Regel.

⚠️ Typische Fehler: «жывот», «шына», «чяй», «щюка», «дочька», «ручька».
Achtung: Die Regel gilt nur für И, А, У! Nach ж, ш, ч, щ können auch andere Vokale stehen: жук, шар, шуба, жара, чёрный, шёпот, честный.
Ausnahmen (Fremdwörter): жюри, брошюра, парашют.

💡 Merkvers: «Жи и ши пиши с И, ча и ща пиши с А, чу и щу пиши с У».`,
ru:`✍️ Жи-ши, ча-ща, чу-щу, чк-чн
Это правила, где ухо обманывает. Их надо просто знать наизусть.

1️⃣ ЖИ – ШИ пиши с буквой И.
Ж и Ш всегда твёрдые, поэтому слышится [ы]: «жыраф», «машына». Но пишем И: жираф, жизнь, лыжи, машина, шишка, карандаши, мыши.

2️⃣ ЧА – ЩА пиши с буквой А.
Ч и Щ всегда мягкие, слышится почти [я]. Но пишем А: чай, чашка, часы, туча, задача, роща, площадка.

3️⃣ ЧУ – ЩУ пиши с буквой У.
Слышится почти [ю], но пишем У: чудо, чулок, хочу, кричу, щука, ищу, тащу.

4️⃣ ЧК, ЧН, НЧ, ЩН пиши БЕЗ мягкого знака:
ручка, точка, девочка, дочка, ночной, речной, точный, пончик, хищник.
Сравни: ночь (ь есть) → ночной, ночка (ь нет).

👣 Как действовать: увидел после ж, ш, ч, щ гласную – остановись и вспомни правило.

⚠️ Типичные ошибки: «жывот», «шына», «чяй», «щюка», «дочька», «ручька».
Осторожно: правило только про И, А, У! После ж, ш, ч, щ могут стоять и другие гласные: жук, шар, шуба, жара, чёрный, шёпот, честный.
Исключения (иностранные слова): жюри, брошюра, парашют.

💡 Запомни стишок: «Жи и ши пиши с И, ча и ща пиши с А, чу и щу пиши с У».`,
en:`✍️ жи-ши, ча-ща, чу-щу, чк-чн
With these rules your ear tricks you. You simply have to know them by heart.

1️⃣ ЖИ – ШИ are written with И.
Ж and Ш are always hard, so you hear [ы]: «жыраф», «машына». But you write И: жираф, жизнь, лыжи, машина, шишка, карандаши, мыши.

2️⃣ ЧА – ЩА are written with А.
Ч and Щ are always soft, you hear almost [я]. But you write А: чай, чашка, часы, туча, задача, роща, площадка.

3️⃣ ЧУ – ЩУ are written with У.
You hear almost [ю] but write У: чудо, чулок, хочу, кричу, щука, ищу.

4️⃣ ЧК, ЧН, НЧ, ЩН are written WITHOUT the soft sign (ь):
ручка, точка, девочка, дочка, ночной, речной, точный, пончик, хищник.
Compare: ночь (with ь) → ночной, ночка (without ь).

👣 How to work: is there a vowel after ж, ш, ч, щ? Stop for a second and think of the rule.

⚠️ Typical mistakes: «жывот», «шына», «чяй», «щюка», «дочька», «ручька».
Careful: the rule is only about И, А, У! Other vowels can follow ж, ш, ч, щ too: жук, шар, шуба, жара, чёрный, шёпот, честный.
Exceptions (foreign words): жюри, брошюра, парашют.

💡 Rhyme: «Жи и ши пиши с И, ча и ща пиши с А, чу и щу пиши с У».`},

rxPairs:{
de:`🔔 Paarige Konsonanten und Großschreibung

1️⃣ Paarige Konsonanten (stimmhaft – stimmlos)
Sechs Paare: Б–П, В–Ф, Г–К, Д–Т, Ж–Ш, З–С.
Am Wortende und vor einem stimmlosen Konsonanten wird der stimmhafte Laut STIMMLOS: Man schreibt «дуб», hört aber «дуп»; «мороз» klingt wie «морос», «ложка» wie «лошка».

✅ Regel: Verändere das Wort so, dass nach dem Konsonanten ein VOKAL steht (oder nimm ein verwandtes Wort) – dann hörst du den Laut klar:
• ду_ → дубы́ → дуб
• сне_ → снега́ → снег
• но_ → ножи́ → нож
• моро_ → моро́зы → мороз
• ло_ка → ло́жечка → ложка
Aber: суп → супы́ (П bleibt), нос → носы́.
Das kennst du aus dem Deutschen (Verlängerungsprobe): Hund klingt wie „Hunt“, aber Hunde → d.

2️⃣ Großschreibung (заглавная буква)
Groß schreibt man:
• das erste Wort im Satz;
• Vornamen, Vatersnamen, Nachnamen: Тимур, Мила, Александр Сергеевич Пушкин;
• Tiernamen: кот Барсик, собака Жучка;
• Länder, Städte, Flüsse, Berge: Германия, Москва, Кёльн, Рейн, Волга, Альпы.

⚠️ Anders als im Deutschen schreibt man normale Nomen KLEIN: стол, дом, собака. Klein sind auch Wochentage, Monate, Sprachen und Völker: понедельник, январь, русский язык, немец.

💡 Merke: Paarlaut prüfen – einen Vokal dahinterstellen!`,
ru:`🔔 Парные согласные и заглавная буква

1️⃣ Парные согласные (звонкие – глухие)
Шесть пар: Б–П, В–Ф, Г–К, Д–Т, Ж–Ш, З–С.
На конце слова и перед глухой согласной звонкий звук ОГЛУШАЕТСЯ: пишем «дуб», а слышим «дуп»; «мороз» звучит как «морос», «ложка» – как «лошка».

✅ Правило: измени слово так, чтобы после согласной стояла ГЛАСНАЯ (или подбери родственное слово) – тогда звук слышен ясно:
• ду_ → дубы́ → дуб
• сне_ → снега́ → снег
• но_ → ножи́ → нож
• моро_ → моро́зы → мороз
• ло_ка → ло́жечка → ложка
Но: суп → супы́ (П остаётся), нос → носы́.
В немецком то же самое (Verlängerungsprobe): Hund звучит как „Hunt“, но Hunde → пишем d.

2️⃣ Заглавная (большая) буква
С большой буквы пишем:
• первое слово в предложении;
• имена, отчества, фамилии: Тимур, Мила, Александр Сергеевич Пушкин;
• клички животных: кот Барсик, собака Жучка;
• названия стран, городов, рек, гор: Германия, Москва, Кёльн, Рейн, Волга, Альпы.

⚠️ В отличие от немецкого, обычные существительные пишутся с МАЛЕНЬКОЙ буквы: стол, дом, собака. С маленькой буквы пишутся и дни недели, месяцы, названия языков и народов: понедельник, январь, русский язык, немец.

💡 Запомни: «Парный звук проверяй – рядом гласный подставляй!»`,
en:`🔔 Paired consonants and capital letters

1️⃣ Paired consonants (voiced – voiceless)
Six pairs: Б–П, В–Ф, Г–К, Д–Т, Ж–Ш, З–С.
At the end of a word and before a voiceless consonant the voiced sound becomes VOICELESS: you write «дуб» but hear «дуп»; «мороз» sounds like «морос», «ложка» like «лошка».

✅ Rule: change the word so that a VOWEL follows the consonant (or take a related word) – then you hear the sound clearly:
• ду_ → дубы́ → дуб
• сне_ → снега́ → снег
• но_ → ножи́ → нож
• моро_ → моро́зы → мороз
• ло_ка → ло́жечка → ложка
But: суп → супы́ (П stays), нос → носы́.
German does the same: Hund sounds like "Hunt", but Hunde → d.

2️⃣ Capital letters (заглавная буква)
Write a capital letter for:
• the first word of a sentence;
• first names, patronymics, surnames: Тимур, Мила, Александр Сергеевич Пушкин;
• pet names: кот Барсик, собака Жучка;
• countries, cities, rivers, mountains: Германия, Москва, Кёльн, Рейн, Волга, Альпы.

⚠️ Unlike German, ordinary nouns are written SMALL: стол, дом, собака. Days of the week, months, languages and nationalities are small too: понедельник, январь, русский язык, немец.

💡 Remember: to check a paired sound, put a vowel after it!`},

/* ======================= ЧАСТИ РЕЧИ ======================= */
rxNouns:{
de:`📦 Das Nomen (имя существительное)
Ein Nomen benennt Dinge, Menschen, Tiere, Erscheinungen und antwortet auf КТО? (wer?) oder ЧТО? (was?): мальчик, кошка, стол, дождь, радость.

1️⃣ Belebt und unbelebt (одушевлённые – неодушевлённые)
• КТО? – Menschen und Tiere: брат, учительница, собака, птица, муха.
• ЧТО? – alles andere: дом, книга, ветер. Auch Pflanzen: берёза, роза.

2️⃣ Genus (род). Es gibt keine Artikel – nimm ein Hilfswort:
• maskulin (он, мой): стол, папа, день, музей
• feminin (она, моя): мама, книга, земля, ночь
• neutral (оно, моё): окно, море, солнце, имя
Tipp: Konsonant am Ende → meist он; -а, -я → она; -о, -е → оно.

⚠️ Fallen:
• папа, дедушка, дядя – maskulin (es sind Männer!).
• Wörter auf -ь muss man lernen: день, дождь, словарь, учитель (он); ночь, дверь, тетрадь, мышь, осень (она).
• имя, время – neutral.
• Das russische Genus ist oft anders als das deutsche: книга (она) – das Buch; девочка (она) – das Mädchen; солнце (оно) – die Sonne.

3️⃣ Numerus (число)
Singular → Plural: стол – столы, книга – книги, окно – окна, дом – дома, друг – друзья, ребёнок – дети, человек – люди.
Nur Plural: ножницы, брюки, очки, каникулы. Nur Singular: молоко, сахар, мебель.

💡 Merke: «Он – мой, она – моя, оно – моё».`,
ru:`📦 Имя существительное (Nomen, Substantiv)
Существительное называет предмет, человека, животное, явление и отвечает на вопросы КТО? или ЧТО?: мальчик, кошка, стол, дождь, радость.

1️⃣ Одушевлённые и неодушевлённые
• КТО? – люди и животные: брат, учительница, собака, птица, муха.
• ЧТО? – всё остальное: дом, книга, ветер. Растения тоже «что?»: берёза, роза.

2️⃣ Род (Genus). Артиклей нет – подставь слово-помощник:
• мужской (он, мой): стол, папа, день, музей
• женский (она, моя): мама, книга, земля, ночь
• средний (оно, моё): окно, море, солнце, имя
Подсказка: согласная на конце → чаще он; -а, -я → она; -о, -е → оно.

⚠️ Ловушки:
• папа, дедушка, дядя – мужской род (это мужчины!).
• Слова на -ь надо запоминать: день, дождь, словарь, учитель (он); ночь, дверь, тетрадь, мышь, осень (она).
• имя, время – средний род.
• Русский род часто не совпадает с немецким: книга (она) – das Buch; девочка (она) – das Mädchen; солнце (оно) – die Sonne.

3️⃣ Число (Numerus)
Единственное (Singular) → множественное (Plural): стол – столы, книга – книги, окно – окна, дом – дома, друг – друзья, ребёнок – дети, человек – люди.
Только множественное: ножницы, брюки, очки, каникулы. Только единственное: молоко, сахар, мебель.

💡 Запомни: «Он – мой, она – моя, оно – моё».`,
en:`📦 The noun (имя существительное)
A noun names things, people, animals, events and answers КТО? (who?) or ЧТО? (what?): мальчик, кошка, стол, дождь, радость.

1️⃣ Animate and inanimate (одушевлённые – неодушевлённые)
• КТО? – people and animals: брат, учительница, собака, птица, муха.
• ЧТО? – everything else: дом, книга, ветер. Plants too: берёза, роза.

2️⃣ Gender (род). There are no articles – use a helper word:
• masculine (он, мой): стол, папа, день, музей
• feminine (она, моя): мама, книга, земля, ночь
• neuter (оно, моё): окно, море, солнце, имя
Tip: consonant at the end → mostly он; -а, -я → она; -о, -е → оно.

⚠️ Traps:
• папа, дедушка, дядя – masculine (they are men!).
• Words ending in -ь must be learned: день, дождь, словарь, учитель (он); ночь, дверь, тетрадь, мышь, осень (она).
• имя, время – neuter.
• Russian gender is often different from German: книга (она) – das Buch; девочка (она) – das Mädchen; солнце (оно) – die Sonne.

3️⃣ Number (число)
Singular → plural: стол – столы, книга – книги, окно – окна, дом – дома, друг – друзья, ребёнок – дети, человек – люди.
Plural only: ножницы, брюки, очки, каникулы. Singular only: молоко, сахар, мебель.

💡 Remember: «Он – мой, она – моя, оно – моё».`},

rxCases5:{
de:`🧭 Die sechs Fälle (шесть падежей)
Deutsch hat 4 Fälle, Russisch 6. Im Deutschen ändert sich der Artikel, im Russischen die ENDUNG des Wortes. Den Fall findest du mit einer Frage.

И. Именительный – кто? что? – (есть) мама, стол
Р. Родительный – кого? чего? – (нет) мамы, стола
Д. Дательный – кому? чему? – (даю) маме, столу
В. Винительный – кого? что? – (вижу) маму, стол
Т. Творительный – кем? чем? – (доволен) мамой, столом
П. Предложный – о ком? о чём? – (думаю) о маме, о столе

Vergleich: И = Nominativ, Р = Genitiv, Д = Dativ, В = Akkusativ. Т. und П. gibt es im Deutschen nicht.

👣 So bestimmst du den Fall:
1. Suche das Wort, von dem das Nomen abhängt.
2. Stelle von dort die Frage: пишу (чем?) ручкой → Т.
3. Achte auf die Präposition:
• у, из, от, до, без, для → Р.: у брата, без сахара
• к, по → Д.: к бабушке, по дороге
• с (zusammen mit), над, перед → Т.: с другом, над столом
• о, об → П.: о школе
• в, на + ГДЕ? (wo?) → П.: в школе, на столе
• в, на + КУДА? (wohin?) → В.: в школу, на стол

⚠️ Typische Fehler:
• «Я иду в школе» ✗ → в школу (куда?). «Я учусь в школу» ✗ → в школе (где?).
• Das Subjekt steht immer im И.
• Nach «нет» steht der Р.: нет времени, нет брата.

💡 Merksatz für die Reihenfolge: «Иван Родил Девчонку, Велел Тащить Пелёнку» (И, Р, Д, В, Т, П).`,
ru:`🧭 Шесть падежей
В немецком 4 падежа (Fälle), в русском – 6. В немецком меняется артикль, а в русском – ОКОНЧАНИЕ слова. Падеж находят по вопросу.

И. Именительный – кто? что? – (есть) мама, стол
Р. Родительный – кого? чего? – (нет) мамы, стола
Д. Дательный – кому? чему? – (даю) маме, столу
В. Винительный – кого? что? – (вижу) маму, стол
Т. Творительный – кем? чем? – (доволен) мамой, столом
П. Предложный – о ком? о чём? – (думаю) о маме, о столе

Сравни: И = Nominativ, Р = Genitiv, Д = Dativ, В = Akkusativ. Творительного и предложного в немецком нет.

👣 Как определить падеж:
1. Найди слово, от которого зависит существительное.
2. Задай от него вопрос: пишу (чем?) ручкой → Т. п.
3. Посмотри на предлог:
• у, из, от, до, без, для → Р.: у брата, без сахара
• к, по → Д.: к бабушке, по дороге
• с (вместе с кем?), над, перед → Т.: с другом, над столом
• о, об → П.: о школе
• в, на + ГДЕ? → П.: в школе, на столе
• в, на + КУДА? → В.: в школу, на стол

⚠️ Типичные ошибки:
• «Я иду в школе» ✗ → в школу (куда?). «Я учусь в школу» ✗ → в школе (где?).
• Подлежащее (Subjekt) всегда стоит в именительном падеже.
• После «нет» – родительный: нет времени, нет брата.

💡 Запомни порядок: «Иван Родил Девчонку, Велел Тащить Пелёнку» (И, Р, Д, В, Т, П).`,
en:`🧭 The six cases (шесть падежей)
German has 4 cases, Russian has 6. In German the article changes, in Russian the ENDING of the word. You find the case with a question.

И. Именительный – кто? что? – (есть) мама, стол
Р. Родительный – кого? чего? – (нет) мамы, стола
Д. Дательный – кому? чему? – (даю) маме, столу
В. Винительный – кого? что? – (вижу) маму, стол
Т. Творительный – кем? чем? – (доволен) мамой, столом
П. Предложный – о ком? о чём? – (думаю) о маме, о столе

Compare: И = nominative, Р = genitive, Д = dative, В = accusative. German has no Т. (instrumental) and no П. (prepositional).

👣 How to find the case:
1. Find the word the noun depends on.
2. Ask the question from there: пишу (чем?) ручкой → Т.
3. Look at the preposition:
• у, из, от, до, без, для → Р.: у брата, без сахара
• к, по → Д.: к бабушке, по дороге
• с (together with), над, перед → Т.: с другом, над столом
• о, об → П.: о школе
• в, на + ГДЕ? (where?) → П.: в школе, на столе
• в, на + КУДА? (where to?) → В.: в школу, на стол

⚠️ Typical mistakes:
• «Я иду в школе» ✗ → в школу (куда?). «Я учусь в школу» ✗ → в школе (где?).
• The subject is always in the И. case.
• After «нет» use the Р. case: нет времени, нет брата.

💡 Sentence for the order: «Иван Родил Девчонку, Велел Тащить Пелёнку» (И, Р, Д, В, Т, П).`},

rxAdj:{
de:`🎨 Das Adjektiv (имя прилагательное)
Ein Adjektiv nennt eine Eigenschaft und antwortet auf КАКОЙ? КАКАЯ? КАКОЕ? КАКИЕ? (wie? was für ein?): красный мяч, тёплая зима, синее море, весёлые дети.

🤝 Hauptregel: Das Adjektiv RICHTET SICH nach dem Nomen – es steht im selben Genus, im selben Numerus und im selben Fall. Das Nomen ist der Chef.

📋 Endungen (Nominativ):
• maskulin (какой?): -ый, -ий, -ой → новый дом, синий шарф, большой стол
• feminin (какая?): -ая, -яя → новая школа, синяя куртка
• neutral (какое?): -ое, -ее → новое окно, синее небо
• Plural (какие?): -ые, -ие → новые дома, синие глаза
Im Plural gibt es für alle Geschlechter nur eine Endung.

👣 So findest du die Endung:
1. Suche das Nomen und bestimme Genus und Numerus: «погода» – она, Singular.
2. Stelle die Frage: погода КАКАЯ?
3. Die Endung der Frage zeigt die Endung: какАЯ? → хорошАЯ, тёплАЯ. КакОЕ? → тёплОЕ. КакИЕ? → тёплЫЕ.

⚠️ Typische Fehler:
• Nimm das Genus des RUSSISCHEN Wortes, nicht des deutschen: «das Buch», aber книга – она → интересная книга.
• папа, дедушка, дядя sind maskulin: мой добрый папа.
• Nach г, к, х, ж, ш, ч, щ schreibt man -ий und -ие (nicht -ый, -ые): маленький, хороший, русские, большие.

💡 Merke: Wie die Frage, so die Endung: какАЯ? – новАЯ, какОЕ? – новОЕ, какИЕ? – новЫЕ.`,
ru:`🎨 Имя прилагательное (Adjektiv)
Прилагательное называет признак предмета и отвечает на вопросы КАКОЙ? КАКАЯ? КАКОЕ? КАКИЕ?: красный мяч, тёплая зима, синее море, весёлые дети.

🤝 Главное правило: прилагательное СОГЛАСУЕТСЯ с существительным – стоит в том же роде, числе и падеже. Существительное – хозяин, прилагательное ему подчиняется.

📋 Окончания (именительный падеж):
• мужской род (какой?): -ый, -ий, -ой → новый дом, синий шарф, большой стол
• женский род (какая?): -ая, -яя → новая школа, синяя куртка
• средний род (какое?): -ое, -ее → новое окно, синее небо
• множественное число (какие?): -ые, -ие → новые дома, синие глаза
Во множественном числе окончание одно для всех родов.

👣 Как найти окончание:
1. Найди существительное, определи род и число: «погода» – она, ед. число.
2. Задай вопрос: погода КАКАЯ?
3. Окончание вопроса подскажет окончание: какАЯ? → хорошАЯ, тёплАЯ. КакОЕ? → тёплОЕ. КакИЕ? → тёплЫЕ.

⚠️ Типичные ошибки:
• Род берём у РУССКОГО слова, а не у немецкого: «das Buch», но книга – она → интересная книга.
• папа, дедушка, дядя – мужской род: мой добрый папа.
• После г, к, х, ж, ш, ч, щ пишем -ий и -ие (не -ый, -ые): маленький, хороший, русские, большие.

💡 Запомни: «Какой вопрос – такое и окончание: какАЯ? – новАЯ, какОЕ? – новОЕ, какИЕ? – новЫЕ».`,
en:`🎨 The adjective (имя прилагательное)
An adjective names a quality and answers КАКОЙ? КАКАЯ? КАКОЕ? КАКИЕ? (what kind of?): красный мяч, тёплая зима, синее море, весёлые дети.

🤝 Main rule: the adjective AGREES with the noun – same gender, same number, same case. The noun is the boss.

📋 Endings (nominative):
• masculine (какой?): -ый, -ий, -ой → новый дом, синий шарф, большой стол
• feminine (какая?): -ая, -яя → новая школа, синяя куртка
• neuter (какое?): -ое, -ее → новое окно, синее небо
• plural (какие?): -ые, -ие → новые дома, синие глаза
In the plural there is one ending for all genders.

👣 How to find the ending:
1. Find the noun and its gender and number: «погода» – она, singular.
2. Ask the question: погода КАКАЯ?
3. The ending of the question shows the ending: какАЯ? → хорошАЯ, тёплАЯ. КакОЕ? → тёплОЕ. КакИЕ? → тёплЫЕ.

⚠️ Typical mistakes:
• Use the gender of the RUSSIAN word, not the German one: «das Buch», but книга – она → интересная книга.
• папа, дедушка, дядя are masculine: мой добрый папа.
• After г, к, х, ж, ш, ч, щ write -ий and -ие (not -ый, -ые): маленький, хороший, русские, большие.

💡 Remember: the question gives the ending: какАЯ? – новАЯ, какОЕ? – новОЕ, какИЕ? – новЫЕ.`},

rxVerbsPres:{
de:`🏃 Das Verb im Präsens (глагол в настоящем времени)
Ein Verb nennt eine Handlung und antwortet auf ЧТО ДЕЛАТЬ? ЧТО ДЕЛАЕТ?: читать, идёт, говорим.

📋 Konjugation (спряжение) – das Verb ändert sich nach Person und Zahl, wie im Deutschen (ich lese, du liest …):
я читаЮ · говорЮ
ты читаЕШЬ · говорИШЬ
он, она читаЕТ · говорИТ
мы читаЕМ · говорИМ
вы читаЕТЕ · говорИТЕ
они читаЮТ · говорЯТ

• I. Konjugation: -у/-ю, -ешь, -ет, -ем, -ете, -ут/-ют (знать, делать, играть, гулять, писать: пишу, пишешь).
• II. Konjugation: -у/-ю, -ишь, -ит, -им, -ите, -ат/-ят (meist Verben auf -ить: любить, учить; auch смотреть, слышать).
• Nach «ты» steht am Ende immer -ШЬ mit Weichheitszeichen: читаешь, идёшь, говоришь.

🔁 -ТСЯ oder -ТЬСЯ? Stelle die Frage zum Verb:
• что делаЕТ? что делаЮТ? (kein ь in der Frage) → -ТСЯ: он учится, дети смеются.
• что делаТЬ? (ь in der Frage) → -ТЬСЯ: надо учиться, я хочу кататься.
Beides klingt gleich [ца] – nur die Frage hilft!

🚫 НЕ schreibt man vom Verb GETRENNT: не знаю, не хочу, не был, не говорит.

⚠️ Typische Fehler: «читаеш» (ohne ь), «он учиться» statt «он учится», «незнаю» statt «не знаю», «они говорют» statt «говорят».

💡 Merke: Steht ь in der Frage, steht ь auch im Verb.`,
ru:`🏃 Глагол в настоящем времени
Глагол (Verb) называет действие и отвечает на вопросы ЧТО ДЕЛАТЬ? ЧТО ДЕЛАЕТ?: читать, идёт, говорим.

📋 Спряжение – глагол меняется по лицам и числам, как в немецком (ich lese, du liest …):
я читаЮ · говорЮ
ты читаЕШЬ · говорИШЬ
он, она читаЕТ · говорИТ
мы читаЕМ · говорИМ
вы читаЕТЕ · говорИТЕ
они читаЮТ · говорЯТ

• I спряжение: -у/-ю, -ешь, -ет, -ем, -ете, -ут/-ют (знать, делать, играть, гулять, писать: пишу, пишешь).
• II спряжение: -у/-ю, -ишь, -ит, -им, -ите, -ат/-ят (чаще всего глаголы на -ить: любить, учить; а также смотреть, слышать).
• После «ты» на конце всегда -ШЬ с мягким знаком: читаешь, идёшь, говоришь, учишься.

🔁 -ТСЯ или -ТЬСЯ? Задай вопрос к глаголу:
• что делаЕТ? что делаЮТ? (в вопросе нет ь) → -ТСЯ: он учится, дети смеются.
• что делаТЬ? (в вопросе есть ь) → -ТЬСЯ: надо учиться, я хочу кататься.
Произносится одинаково [ца] – помогает только вопрос!

🚫 НЕ с глаголами пишется РАЗДЕЛЬНО: не знаю, не хочу, не был, не говорит.

⚠️ Типичные ошибки: «читаеш» (без ь), «он учиться» вместо «он учится», «незнаю» вместо «не знаю», «они говорют» вместо «говорят».

💡 Запомни: «Есть ь в вопросе – есть ь и в глаголе».`,
en:`🏃 The verb in the present tense (глагол в настоящем времени)
A verb names an action and answers ЧТО ДЕЛАТЬ? ЧТО ДЕЛАЕТ?: читать, идёт, говорим.

📋 Conjugation (спряжение) – the verb changes with person and number, as in German (ich lese, du liest …):
я читаЮ · говорЮ
ты читаЕШЬ · говорИШЬ
он, она читаЕТ · говорИТ
мы читаЕМ · говорИМ
вы читаЕТЕ · говорИТЕ
они читаЮТ · говорЯТ

• 1st conjugation: -у/-ю, -ешь, -ет, -ем, -ете, -ут/-ют (знать, делать, играть, гулять, писать: пишу, пишешь).
• 2nd conjugation: -у/-ю, -ишь, -ит, -им, -ите, -ат/-ят (mostly verbs in -ить: любить, учить; also смотреть, слышать).
• After «ты» the verb always ends in -ШЬ with a soft sign: читаешь, идёшь, говоришь.

🔁 -ТСЯ or -ТЬСЯ? Ask the question for the verb:
• что делаЕТ? что делаЮТ? (no ь in the question) → -ТСЯ: он учится, дети смеются.
• что делаТЬ? (ь in the question) → -ТЬСЯ: надо учиться, я хочу кататься.
Both sound the same [ца] – only the question helps!

🚫 НЕ is written SEPARATELY from the verb: не знаю, не хочу, не был, не говорит.

⚠️ Typical mistakes: «читаеш» (no ь), «он учиться» instead of «он учится», «незнаю» instead of «не знаю», «они говорют» instead of «говорят».

💡 Remember: ь in the question means ь in the verb.`},

rxTenses:{
de:`⏳ Vergangenheit und Zukunft (прошедшее и будущее время)
Das Verb hat drei Zeiten: настоящее (Präsens: что делает?), прошедшее (Vergangenheit: что делал? что сделал?), будущее (Futur: что будет делать? что сделает?).

⏪ VERGANGENHEIT
Streiche -ть und hänge -Л- an: читать → читал, играть → играл, быть → был.
In der Vergangenheit ändert sich das Verb nicht nach der Person, sondern nach GENUS und Zahl:
• он (ich/du als Junge): читаЛ
• она (ich/du als Mädchen): читаЛА
• оно: читаЛО (солнце светило)
• они, мы, вы: читаЛИ
Тимур сказал: «Я читал». Мила сказала: «Я читала».
Besondere Formen: идти → шёл, шла, шли; мочь → мог, могла; есть → ел, ела.

⏩ ZUKUNFT – zwei Formen:
1) Zusammengesetzt: БУДУ + Grundform. Die Handlung dauert oder wiederholt sich.
я буду читать, ты будешь, он будет, мы будем, вы будете, они будут читать.
2) Einfach – ein Wort (Verb mit Vorsilbe): Die Handlung wird FERTIG.
я прочитаю, напишу, сделаю, выучу.
Vergleiche: Завтра я буду читать книгу (ich lese darin). Завтра я прочитаю книгу (bis zum Ende).

⚠️ Typische Fehler:
• «Я буду прочитаю» ✗, «я буду прочитать» ✗ – nach «буду» steht nur что ДЕЛАТЬ?: буду читать.
• «Мама сказал» ✗ → мама сказала. «Они был» ✗ → они были.

💡 Merke: Gestern – mit Л (читал). Morgen – буду читать oder прочитаю.`,
ru:`⏳ Прошедшее и будущее время
У глагола три времени (Zeitformen): настоящее (что делает?), прошедшее (что делал? что сделал?), будущее (что будет делать? что сделает?).

⏪ ПРОШЕДШЕЕ ВРЕМЯ (Vergangenheit)
Убери -ть и добавь суффикс -Л-: читать → читал, играть → играл, быть → был.
В прошедшем времени глагол меняется не по лицам, а по РОДАМ и числам:
• он (я, ты – мальчик): читаЛ
• она (я, ты – девочка): читаЛА
• оно: читаЛО (солнце светило)
• они, мы, вы: читаЛИ
Тимур сказал: «Я читал». Мила сказала: «Я читала».
В немецком такого нет: er hat gelesen, sie hat gelesen – одинаково.
Особые формы: идти → шёл, шла, шли; мочь → мог, могла; есть → ел, ела.

⏩ БУДУЩЕЕ ВРЕМЯ (Futur) – две формы:
1) Сложное: БУДУ + неопределённая форма. Действие будет длиться или повторяться.
я буду читать, ты будешь, он будет, мы будем, вы будете, они будут читать.
2) Простое – одно слово (глагол с приставкой): действие будет ЗАКОНЧЕНО.
я прочитаю, напишу, сделаю, выучу.
Сравни: Завтра я буду читать книгу (процесс). Завтра я прочитаю книгу (до конца).

⚠️ Типичные ошибки:
• «Я буду прочитаю» ✗, «я буду прочитать» ✗ – после «буду» только что ДЕЛАТЬ?: буду читать.
• «Мама сказал» ✗ → мама сказала. «Они был» ✗ → они были.

💡 Запомни: «Вчера – с буквой Л (читал). Завтра – буду читать или прочитаю».`,
en:`⏳ Past and future tense (прошедшее и будущее время)
The verb has three tenses: настоящее (present: что делает?), прошедшее (past: что делал? что сделал?), будущее (future: что будет делать? что сделает?).

⏪ PAST
Drop -ть and add -Л-: читать → читал, играть → играл, быть → был.
In the past the verb does not change with the person but with GENDER and number:
• он (I/you as a boy): читаЛ
• она (I/you as a girl): читаЛА
• оно: читаЛО (солнце светило)
• они, мы, вы: читаЛИ
Тимур сказал: «Я читал». Мила сказала: «Я читала».
German does not do this: er hat gelesen, sie hat gelesen.
Special forms: идти → шёл, шла, шли; мочь → мог, могла; есть → ел, ела.

⏩ FUTURE – two forms:
1) Compound: БУДУ + infinitive. The action will last or be repeated.
я буду читать, ты будешь, он будет, мы будем, вы будете, они будут читать.
2) Simple – one word (verb with a prefix): the action will be FINISHED.
я прочитаю, напишу, сделаю, выучу.
Compare: Завтра я буду читать книгу (I will be reading). Завтра я прочитаю книгу (to the end).

⚠️ Typical mistakes:
• «Я буду прочитаю» ✗, «я буду прочитать» ✗ – after «буду» only что ДЕЛАТЬ?: буду читать.
• «Мама сказал» ✗ → мама сказала. «Они был» ✗ → они были.

💡 Remember: yesterday – with Л (читал). Tomorrow – буду читать or прочитаю.`},

/* ======================= ПРЕДЛОЖЕНИЕ, ЧТЕНИЕ, МОСТ ======================= */
rxSentence:{
de:`🧩 Der Satz (предложение)
Ein Satz drückt einen vollständigen Gedanken aus. Das erste Wort schreibt man groß, am Ende steht ein Satzzeichen.

👑 Die Hauptglieder – der Satzkern (основа предложения):
• ПОДЛЕЖАЩЕЕ (Subjekt) – über wen oder was etwas gesagt wird. Fragen: кто? что? Immer im Nominativ (именительный падеж).
• СКАЗУЕМОЕ (Prädikat) – was über das Subjekt gesagt wird. Fragen: что делает? что делал? что сделает?
Маленькая Мила рисует кошку. → кто? Мила (Subjekt); что делает? рисует (Prädikat).
⚠️ «кошку» ist nicht das Subjekt: Das ist Akkusativ (кого?).

🔚 Satzzeichen am Ende:
• Punkt (.) – Aussage: Идёт дождь.
• Fragezeichen (?) – Frage: Идёт дождь?
• Ausrufezeichen (!) – starkes Gefühl oder Befehl: Какой дождь! Иди сюда!

✏️ Das Komma (запятая):
1) Bei Aufzählungen: Я купил хлеб, молоко, сыр.
Vor einem einzelnen И steht KEIN Komma: хлеб, молоко и сыр.
Wird «и» wiederholt, steht ein Komma: и хлеб, и молоко, и сыр.
2) Vor А und НО steht im Satz ein Komma: Тимур читает, а Мила рисует. Я хотел гулять, но пошёл дождь. Маленький, но сильный.

⚠️ Typische Fehler: Komma vor einem einzelnen «и» (im Deutschen auch nicht: Brot, Milch und Käse); vergessenes Komma vor «а» und «но» (im Deutschen genauso: …, aber …).

💡 Merke: А und НО gehen nie ohne Komma spazieren.`,
ru:`🧩 Предложение (Satz)
Предложение выражает законченную мысль. Первое слово пишем с большой буквы, в конце ставим знак.

👑 Главные члены – основа предложения (Satzkern):
• ПОДЛЕЖАЩЕЕ (Subjekt) – о ком или о чём говорится. Вопросы: кто? что? Всегда стоит в именительном падеже. Подчёркиваем одной чертой.
• СКАЗУЕМОЕ (Prädikat) – что говорится о подлежащем. Вопросы: что делает? что делал? что сделает? Подчёркиваем двумя чертами.
Маленькая Мила рисует кошку. → кто? Мила (подлежащее); что делает? рисует (сказуемое).
⚠️ «кошку» – не подлежащее: это винительный падеж (кого?).

🔚 Знаки в конце предложения:
• точка (.) – сообщение: Идёт дождь.
• вопросительный знак (?) – вопрос: Идёт дождь?
• восклицательный знак (!) – сильное чувство или приказ: Какой дождь! Иди сюда!

✏️ Запятая (Komma):
1) При перечислении: Я купил хлеб, молоко, сыр.
Перед одиночным И запятая НЕ нужна: хлеб, молоко и сыр.
Если «и» повторяется – нужна: и хлеб, и молоко, и сыр.
2) Перед А и НО внутри предложения ставим запятую: Тимур читает, а Мила рисует. Я хотел гулять, но пошёл дождь. Маленький, но сильный.

⚠️ Типичные ошибки: запятая перед одиночным «и» (в немецком её тоже нет: Brot, Milch und Käse); забытая запятая перед «а» и «но» (в немецком так же: …, aber …).

💡 Запомни: «А и НО без запятой не гуляют».`,
en:`🧩 The sentence (предложение)
A sentence expresses a complete thought. The first word gets a capital letter, and a punctuation mark stands at the end.

👑 The main parts – the core of the sentence (основа предложения):
• ПОДЛЕЖАЩЕЕ (subject) – who or what the sentence is about. Questions: кто? что? Always in the nominative (именительный падеж).
• СКАЗУЕМОЕ (predicate) – what is said about the subject. Questions: что делает? что делал? что сделает?
Маленькая Мила рисует кошку. → кто? Мила (subject); что делает? рисует (predicate).
⚠️ «кошку» is not the subject: it is accusative (кого?).

🔚 Marks at the end:
• full stop (.) – statement: Идёт дождь.
• question mark (?) – question: Идёт дождь?
• exclamation mark (!) – strong feeling or command: Какой дождь! Иди сюда!

✏️ The comma (запятая):
1) In lists: Я купил хлеб, молоко, сыр.
Before a single И there is NO comma: хлеб, молоко и сыр.
If «и» is repeated, there is one: и хлеб, и молоко, и сыр.
2) Before А and НО inside a sentence there is a comma: Тимур читает, а Мила рисует. Я хотел гулять, но пошёл дождь. Маленький, но сильный.

⚠️ Typical mistakes: a comma before a single «и» (German has none either: Brot, Milch und Käse); forgetting the comma before «а» and «но».

💡 Remember: А and НО never go for a walk without a comma.`},

rxReading:{
de:`📖 Lesen und Verstehen (чтение и понимание)
Lesen heißt verstehen, WORUM es geht. Dieser Plan hilft in jeder Sprache – auch in Deutsch.

👣 Fünf Schritte:
1. Lies die ÜBERSCHRIFT (заголовок) und überlege: Worum könnte es gehen?
2. Lies den ganzen Text ruhig bis zum Ende. Ein unbekanntes Wort ist nicht schlimm: Versuche, es aus den Nachbarwörtern zu verstehen.
3. Stelle dir die W-Fragen: КТО? (wer?) ЧТО сделал? (was?) ГДЕ? (wo?) КОГДА? (wann?) ПОЧЕМУ? (warum?)
4. Lies die FRAGE zum Text genau. Was wird gefragt: wer, wie viele, warum?
5. Suche im Text den Satz mit der Antwort und lies ihn noch einmal. Antworte nach dem Text, nicht „aus dem Kopf“!

🔎 Das musst du finden können:
• ТЕМА (Thema) – über wen oder was der Text ist: «о ёжике», «о каникулах».
• ГЛАВНАЯ МЫСЛЬ (Hauptgedanke) – was der Autor sagen will: «Друзьям надо помогать».
• ЗАГОЛОВОК (Überschrift) – ein kurzer Titel, der zum GANZEN Text passt, nicht nur zu einem Satz.
• Die REIHENFOLGE: сначала (zuerst), потом (dann), наконец (zum Schluss).

⚠️ Typische Fehler:
• Antworten, ohne den Text zu Ende zu lesen.
• Eine Antwort wählen, nur weil ein Wort aus dem Text darin vorkommt. Prüfe den ganzen Satz!
• Kleine Wörter übersehen: НЕ, только, сначала, потом, все, никто.

💡 Merke: Die Antwort wohnt immer im Text.`,
ru:`📖 Чтение и понимание текста
Читать – значит не только произносить слова, но и понимать, О ЧЁМ текст. Этот план работает на любом языке – и на уроке Deutsch тоже.

👣 Пять шагов:
1. Прочитай ЗАГОЛОВОК (Überschrift) и подумай: о чём может быть текст?
2. Прочитай весь текст спокойно, до конца. Незнакомое слово – не беда: попробуй понять его по соседним словам.
3. Задай себе вопросы: КТО? ЧТО сделал? ГДЕ? КОГДА? ПОЧЕМУ? (в немецком это W-Fragen: wer, was, wo, wann, warum).
4. Внимательно прочитай ВОПРОС к тексту. О чём спрашивают: кто, сколько, почему?
5. Найди в тексте предложение с ответом и перечитай его. Отвечай по тексту, а не «из головы»!

🔎 Что нужно уметь находить:
• ТЕМА (Thema) – о ком или о чём текст: «о ёжике», «о каникулах».
• ГЛАВНАЯ МЫСЛЬ (Hauptgedanke) – что хотел сказать автор, чему учит текст: «Друзьям надо помогать».
• ЗАГОЛОВОК – короткое название, которое подходит ко ВСЕМУ тексту, а не к одному предложению.
• ПОРЯДОК событий: сначала, потом, наконец.

⚠️ Типичные ошибки:
• Отвечать, не дочитав текст до конца.
• Выбирать ответ только потому, что в нём есть слово из текста. Проверь всё предложение!
• Не замечать маленькие слова: НЕ, только, сначала, потом, все, никто.

💡 Запомни: «Прочитал – спроси: кто? что? где? когда? почему? Ответ всегда живёт в тексте».`,
en:`📖 Reading and understanding (чтение и понимание)
Reading means understanding WHAT the text is about. This plan works in every language – in German lessons too.

👣 Five steps:
1. Read the TITLE (заголовок) and think: what could the text be about?
2. Read the whole text calmly to the end. An unknown word is no problem: try to understand it from the words around it.
3. Ask yourself: КТО? (who?) ЧТО сделал? (did what?) ГДЕ? (where?) КОГДА? (when?) ПОЧЕМУ? (why?)
4. Read the QUESTION carefully. What is asked: who, how many, why?
5. Find the sentence with the answer in the text and read it again. Answer from the text, not from your head!

🔎 What you must be able to find:
• ТЕМА (topic) – who or what the text is about: «о ёжике», «о каникулах».
• ГЛАВНАЯ МЫСЛЬ (main idea) – what the author wants to say: «Друзьям надо помогать».
• ЗАГОЛОВОК (title) – a short name that fits the WHOLE text, not just one sentence.
• The ORDER of events: сначала (first), потом (then), наконец (finally).

⚠️ Typical mistakes:
• Answering before reading the text to the end.
• Choosing an answer only because it contains a word from the text. Check the whole sentence!
• Missing small words: НЕ, только, сначала, потом, все, никто.

💡 Remember: the answer always lives in the text.`},

rxBridge:{
de:`🌉 Brücke zwischen den Sprachen (мост между языками)
Die Grammatik ist in beiden Sprachen fast gleich – nur die Wörter heißen anders.

📘 Schulwörter
• существительное = Nomen · прилагательное = Adjektiv · глагол = Verb
• подлежащее = Subjekt · сказуемое = Prädikat
• падеж = Fall · род = Genus · единственное число = Singular (Einzahl) · множественное число = Plural (Mehrzahl)
• гласная = Vokal · согласная = Konsonant · слог = Silbe · ударение = Betonung
• предложение = Satz · запятая = Komma · точка = Punkt

🇩🇪 Typische Fehler von Russischsprachigen im Deutschen
• Artikel vergessen: „Ich habe Hund“ ✗ → Ich habe EINEN Hund.
• „sein“ vergessen: „Ich Schüler“ ✗ → Ich BIN Schüler.
• Verb nicht an zweiter Stelle: „Heute ich gehe“ ✗ → Heute GEHE ich.
• Genus aus dem Russischen: „die Buch“ ✗ → DAS Buch; „der Sonne“ ✗ → DIE Sonne.

🇷🇺 Typische Fehler von „deutschen Schulkindern“ im Russischen
• Nomen großgeschrieben: «Собака» ✗ → собака.
• Überflüssiges «есть»: «Я есть ученик» ✗ → Я ученик.
• Alter: «Я 11 лет» ✗ → Мне 11 лет (Ich bin 11 Jahre alt).
• Wörtlich übersetzt: «Я имею собаку» ✗ → У меня есть собака; «Я звоню мою маму» ✗ → Я звоню маме (ich rufe meine Mutter an).

💡 Merke: Kennst du eine Regel in einer Sprache, dann suche ihren „Zwilling“ in der anderen!`,
ru:`🌉 Мост между языками
Грамматика в обоих языках почти одна и та же – только слова называются по-разному. Вот твой словарик.

📘 Школьные слова
• существительное = Nomen · прилагательное = Adjektiv · глагол = Verb
• подлежащее = Subjekt · сказуемое = Prädikat
• падеж = Fall · род = Genus · единственное число = Singular (Einzahl) · множественное число = Plural (Mehrzahl)
• гласная = Vokal · согласная = Konsonant · слог = Silbe · ударение = Betonung
• предложение = Satz · запятая = Komma · точка = Punkt

🇩🇪 Типичные ошибки русскоязычных в немецком
• Забытый артикль: „Ich habe Hund“ ✗ → Ich habe EINEN Hund.
• Забытый „sein“: „Ich Schüler“ ✗ → Ich BIN Schüler.
• Глагол не на втором месте: „Heute ich gehe“ ✗ → Heute GEHE ich.
• Род взят из русского: „die Buch“ ✗ → DAS Buch; „der Sonne“ ✗ → DIE Sonne.

🇷🇺 Типичные ошибки «немецких» школьников в русском
• Существительные с большой буквы: «Собака» ✗ → собака.
• Лишнее «есть»: «Я есть ученик» ✗ → Я ученик.
• Возраст: «Я 11 лет» ✗ → Мне 11 лет (Ich bin 11 Jahre alt).
• Дословный перевод: «Я имею собаку» ✗ → У меня есть собака; «Я звоню мою маму» ✗ → Я звоню маме (ich rufe meine Mutter an).

💡 Запомни: языки не мешают, а помогают друг другу. Знаешь правило в одном – ищи его «близнеца» в другом!`,
en:`🌉 A bridge between the languages (мост между языками)
The grammar of both languages is almost the same – only the names are different.

📘 School words (Russian = German = English)
• существительное = Nomen = noun · прилагательное = Adjektiv = adjective · глагол = Verb = verb
• подлежащее = Subjekt = subject · сказуемое = Prädikat = predicate
• падеж = Fall = case · род = Genus = gender · единственное число = Singular · множественное число = Plural
• гласная = Vokal = vowel · согласная = Konsonant = consonant · слог = Silbe = syllable · ударение = Betonung = stress
• предложение = Satz = sentence · запятая = Komma = comma

🇩🇪 Typical mistakes of Russian speakers in German
• Missing article: „Ich habe Hund“ ✗ → Ich habe EINEN Hund.
• Missing „sein“: „Ich Schüler“ ✗ → Ich BIN Schüler.
• Verb not in second place: „Heute ich gehe“ ✗ → Heute GEHE ich.
• Gender taken from Russian: „die Buch“ ✗ → DAS Buch.

🇷🇺 Typical mistakes of "German-school" children in Russian
• Capitalised nouns: «Собака» ✗ → собака.
• Extra «есть»: «Я есть ученик» ✗ → Я ученик.
• Age: «Я 11 лет» ✗ → Мне 11 лет.
• Word-for-word translation: «Я имею собаку» ✗ → У меня есть собака; «Я звоню мою маму» ✗ → Я звоню маме.

💡 Remember: if you know a rule in one language, look for its "twin" in the other!`},
});

/* ======================= LESSONS ======================= */
addLessons([
  // [key, grade, subject, title de, title ru, title en]
  ['rxSounds',    5, 'russisch', 'Laute und Buchstaben', 'Звуки и буквы', 'Sounds and letters'],
  ['rxStress',    5, 'russisch', 'Betonung und unbetonte Vokale', 'Ударение и безударные гласные', 'Stress and unstressed vowels'],
  ['rxZhiShi',    5, 'russisch', 'Rechtschreibung: жи-ши, ча-ща, чу-щу', 'Жи-ши, ча-ща, чу-щу, чк-чн', 'Spelling: жи-ши, ча-ща, чу-щу'],
  ['rxPairs',     5, 'russisch', 'Paarige Konsonanten und Großschreibung', 'Парные согласные и заглавная буква', 'Paired consonants and capital letters'],
  ['rxNouns',     5, 'russisch', 'Das Nomen: Genus, Zahl, belebt – unbelebt', 'Имя существительное: род, число', 'The noun: gender and number'],
  ['rxCases5',    5, 'russisch', 'Die sechs Fälle – ganz einfach', 'Шесть падежей – просто', 'The six cases – the easy way'],
  ['rxAdj',       5, 'russisch', 'Das Adjektiv', 'Имя прилагательное', 'The adjective'],
  ['rxVerbsPres', 5, 'russisch', 'Verben im Präsens', 'Глагол в настоящем времени', 'Verbs in the present tense'],
  ['rxTenses',    5, 'russisch', 'Vergangenheit und Zukunft', 'Прошедшее и будущее время', 'Past and future tense'],
  ['rxSentence',  5, 'russisch', 'Der Satz: Subjekt, Prädikat, Komma', 'Предложение: подлежащее, сказуемое, запятая', 'The sentence: subject, predicate, comma'],
  ['rxReading',   5, 'russisch', 'Lesen und Verstehen', 'Чтение и понимание', 'Reading and understanding'],
  ['rxBridge',    5, 'russisch', 'Brücke zwischen den Sprachen', 'Мост между языками', 'A bridge between the languages'],
]);

/* ======================= TESTS ======================= */
{
/* short builders (block-scoped, so no global names are added). In M the FIRST option is the right one – the app shuffles. */
const M=(q,ru,en,opts,h)=>({t:'mc',q,tr:{ru,en},opts,a:0,h,pts:1});
const L=(w,opts,h,hint)=>M('Welcher Buchstabe fehlt?\n'+w+(hint?' ('+hint[0]+')':''),'Какая буква пропущена? '+w+(hint?' ('+hint[1]+')':''),'Which letter is missing? '+w+(hint?' ('+hint[2]+')':''),opts,h);   // hint = [de, ru, en]
const G=(s,opts,h)=>M('Was passt in die Lücke?\n'+s,'Что подходит в пропуск? '+s,'What fits in the gap? '+s,opts,h);
const W=(opts,h)=>M('Welche Schreibweise ist richtig?','Какое написание правильное?','Which spelling is correct?',opts,h);
const S=(opts,h)=>M('Welcher Satz ist richtig geschrieben?','Какое предложение написано правильно?','Which sentence is written correctly?',opts,h);
const T=(q,ru,en,a,h)=>({t:'text',q,tr:{ru,en},a,h,pts:1});
const F=(q,ru,en,a,h)=>({t:'tf',q:'Richtig oder falsch?\n'+q,tr:{ru:'Верно или неверно? '+ru,en:'True or false? '+en},a,h,pts:1});
const P=(q,ru,en,pairs,h)=>({t:'match',q,tr:{ru,en},pairs,h,pts:pairs.length});
const O=(q,ru,en,items,h)=>({t:'order',q,tr:{ru,en},items,h,pts:2});
const N=(q,ru,en,a,h)=>({t:'num',q,tr:{ru,en},a,h,pts:1});
const X=(id,icon,ti,de,qs)=>({id,grade:5,subject:'russisch',icon,title:{de:ti[0],ru:ti[1],en:ti[2]},desc:{de:de[0],ru:de[1],en:de[2]},qs});
const rot=(a,i)=>[a[i],...a.filter((_,j)=>j!==i)];                    // puts the right option first
const ROD=(w,i,h)=>M('Welches Genus (род) hat das Wort «'+w+'»?','Какого рода слово «'+w+'»?','Which gender does the word «'+w+'» have?',rot(['мужской род (он)','женский род (она)','средний род (оно)'],i),h);
const ZEIT=(s,i,h)=>M('In welcher Zeit steht das Verb?\n«'+s+'»','В каком времени стоит глагол? «'+s+'»','Which tense is the verb in? «'+s+'»',rot(['настоящее время','прошедшее время','будущее время'],i),h);
/* reading: the whole text is part of every question, so it also works in the workbook */
const RQ=(titel,text,q)=>'Lies den Text und beantworte die Frage.\n\n'+(titel?'«'+titel+'»\n':'')+text+'\n\n'+q;
const R=(titel,text,q,ru,en,opts,h)=>M(RQ(titel,text,q),'Прочитай текст и ответь на вопрос: '+ru,'Read the text and answer the question: '+en,opts,h);

addTests([
X('rx5-sounds','🔊',['Laute und Buchstaben','Звуки и буквы','Sounds and letters'],['Vokale und Konsonanten, hart und weich, ь und ъ, die Buchstaben е ё ю я','Гласные и согласные, твёрдые и мягкие, ь и ъ, буквы е ё ю я','Vowels and consonants, hard and soft, ь and ъ, the letters е ё ю я'],[
  N('Wie viele Vokalbuchstaben (гласные буквы) hat das russische Alphabet?','Сколько гласных букв в русском алфавите?','How many vowel letters does the Russian alphabet have?',10,'rxSounds'),
  M('Welche Konsonanten sind IMMER hart (всегда твёрдые)?','Какие согласные всегда твёрдые?','Which consonants are ALWAYS hard?',['ж, ш, ц','ч, щ, й','л, м, н'],'rxSounds'),
  M('Welche Konsonanten sind IMMER weich (всегда мягкие)?','Какие согласные всегда мягкие?','Which consonants are ALWAYS soft?',['ч, щ, й','ж, ш, ц','б, в, г'],'rxSounds'),
  N('Wie viele Laute (звуки) hat das Wort «конь»?','Сколько звуков в слове «конь»?','How many sounds does the word «конь» have?',3,'rxSounds'),
  N('Wie viele Laute (звуки) hat das Wort «яма»?','Сколько звуков в слове «яма»?','How many sounds does the word «яма» have?',4,'rxSounds'),
  M('In welchem Wort steht der Buchstabe я für ZWEI Laute?','В каком слове буква я обозначает ДВА звука?','In which word does the letter я stand for TWO sounds?',['яблоко','мяч','пять','дядя'],'rxSounds'),
  M('Welches Zeichen fehlt?\nпод_езд','Какой знак пропущен – ь или ъ? под_езд','Which sign is missing? под_езд',['ъ','ь','kein Zeichen'],'rxSounds'),
  M('Welches Zeichen fehlt?\nсем_я (die Familie)','Какой знак пропущен – ь или ъ? сем_я (мама, папа, дети)','Which sign is missing? сем_я (the family)',['ь','ъ','kein Zeichen'],'rxSounds'),
  P('Finde zu jedem Wort mit hartem Endlaut das Wort mit weichem Endlaut.','К каждому слову с твёрдым согласным на конце подбери слово с мягким согласным на конце.','Match each word ending in a hard consonant with the word ending in a soft consonant.',[['мел','мель'],['угол','уголь'],['брат','брать'],['ел','ель']],'rxSounds'),
  F('Das Wort «ёж» hat zwei Buchstaben, aber drei Laute.','В слове «ёж» две буквы, но три звука.','The word «ёж» has two letters but three sounds.',true,'rxSounds'),
]),

X('rx5-stress','🎯',['Betonung und Prüfwort','Ударение и проверочное слово','Stress and the check word'],['Betonte Silbe finden, unbetonte Vokale mit dem Prüfwort schreiben','Найди ударный слог и проверь безударную гласную','Find the stressed syllable and check the unstressed vowel'],[
  M('Welche Silbe ist betont?\nсобака','На какой слог падает ударение? собака','Which syllable is stressed? собака',['со-БА-ка','СО-ба-ка','со-ба-КА'],'rxStress'),
  M('Welche Silbe ist betont?\nмолоко','На какой слог падает ударение? молоко','Which syllable is stressed? молоко',['мо-ло-КО','МО-ло-ко','мо-ЛО-ко'],'rxStress'),
  L('в_да',['о','а','у'],'rxStress',['Prüfwort: во́ды','проверочное слово: во́ды','check word: во́ды']),
  L('тр_ва',['а','о','е'],'rxStress',['Prüfwort: тра́вы','проверочное слово: тра́вы','check word: тра́вы']),
  M('Welches Prüfwort (проверочное слово) hilft bei «л_сной»?','Какое проверочное слово подходит к слову «л_сной»?','Which check word helps with «л_сной»?',['лес','лиса','лесник'],'rxStress'),
  W(['молоко','малако','молако'],'rxStress'),
  L('п_сьмо',['и','е','я'],'rxStress',['der Brief','его кладут в конверт','the letter you send']),
  P('Ordne jedem Wort sein Prüfwort (проверочное слово) zu.','Подбери к каждому слову проверочное слово.','Match each word with its check word.',[['гора','го́ры'],['зима','зи́мы'],['стена','сте́ны'],['дожди','дождь']],'rxStress'),
  F('Der Buchstabe ё ist immer betont.','Буква ё всегда ударная.','The letter ё is always stressed.',true,'rxStress'),
  M('Was bedeutet «замо́к» (Betonung auf der zweiten Silbe)?','Что значит «замо́к» (ударение на втором слоге)?','What does «замо́к» (stress on the second syllable) mean?',['Türschloss','Burg','Brücke'],'rxStress'),
]),

X('rx5-zhishi','✍️',['жи-ши, ча-ща, чу-щу','Жи-ши, ча-ща, чу-щу, чк-чн','жи-ши, ча-ща, чу-щу'],['Die Regeln, bei denen das Ohr täuscht – plus чк, чн ohne ь','Правила, где ухо обманывает, и чк, чн без мягкого знака','The rules where your ear tricks you – plus чк, чн without ь'],[
  L('ж_раф',['и','ы','е'],'rxZhiShi'),
  L('ч_шка',['а','я','е'],'rxZhiShi'),
  L('щ_ка',['у','ю','и'],'rxZhiShi',['ein Fisch','рыба','a fish']),
  W(['ручка','ручька','рутчка'],'rxZhiShi'),
  W(['ночной','ночьной','ночъной'],'rxZhiShi'),
  M('Welches Wort ist FALSCH geschrieben?','Какое слово написано НЕПРАВИЛЬНО?','Which word is spelled WRONGLY?',['чюдо','туча','лыжи','роща'],'rxZhiShi'),
  P('Welcher Buchstabe fehlt? Ordne zu.','Какая буква пропущена? Соедини слово и букву.','Which letter is missing? Match word and letter.',[['ж_знь','и'],['ч_до','у'],['рощ_','а']],'rxZhiShi'),
  F('Nach ж und ш schreibt man и, auch wenn man [ы] hört.','После ж и ш пишем и, хотя слышим [ы].','After ж and ш you write и, even though you hear [ы].',true,'rxZhiShi'),
  M('Welche drei Wörter sind Ausnahmen (исключения) und werden mit «ю» geschrieben?','Какие три слова – исключения и пишутся с буквой «ю»?','Which three words are exceptions and are written with «ю»?',['жюри, брошюра, парашют','жук, шуба, шум','чудо, щука, чулок'],'rxZhiShi'),
  M('Welcher Satz ist ohne Fehler geschrieben?','Какое предложение написано без ошибок?','Which sentence is written without mistakes?',['Мила пьёт чай из чашки.','Мила пьёт чяй из чашки.','Мила пьёт чай из чяшки.'],'rxZhiShi'),
]),

X('rx5-pairs','🔔',['Paarige Konsonanten und Großschreibung','Парные согласные и заглавная буква','Paired consonants and capital letters'],['дуб oder дуп? Mit dem Prüfwort schreiben – und Namen großschreiben','Дуб или дуп? Проверяй слово и пиши имена с большой буквы','дуб or дуп? Use the check word – and write names with a capital'],[
  L('ду_',['б','п','д'],'rxPairs',['Prüfwort: дубы́','проверочное слово: дубы́','check word: дубы́']),
  L('моро_',['з','с','ш'],'rxPairs',['der Frost','сильный зимний холод','the frost']),
  L('но_',['ж','ш','з'],'rxPairs',['das Messer','им режут хлеб','the knife']),
  M('Welches Prüfwort hilft bei «ло_ка» (der Löffel)?','Какое проверочное слово подходит к слову «ло_ка»?','Which check word helps with «ло_ка» (the spoon)?',['ложечка','ложки','ложка'],'rxPairs'),
  P('Ordne jedem Wort sein Prüfwort zu.','Подбери к каждому слову проверочное слово.','Match each word with its check word.',[['гриб','грибы'],['город','города'],['этаж','этажи'],['сад','сады']],'rxPairs'),
  S(['Летом мы поедем в Москву.','Летом мы поедем в москву.','летом мы поедем в Москву.'],'rxPairs'),
  S(['У Милы есть кот Барсик.','У милы есть кот Барсик.','У Милы есть Кот барсик.'],'rxPairs'),
  F('Im Russischen schreibt man alle Nomen groß, genau wie im Deutschen.','В русском языке все существительные пишутся с большой буквы, как в немецком.','In Russian all nouns are written with a capital letter, just as in German.',false,'rxPairs'),
  M('Welches dieser Wörter schreibt man im Russischen mitten im Satz KLEIN?','Какое из этих слов в середине предложения пишется с МАЛЕНЬКОЙ буквы?','Which of these words is written SMALL in the middle of a Russian sentence?',['ПОНЕДЕЛЬНИК','ГЕРМАНИЯ','ВОЛГА','ТИМУР'],'rxPairs'),
  M('Welche Schreibweise ist mitten im Satz richtig?','Как правильно писать в середине предложения?','Which spelling is correct in the middle of a sentence?',['русский язык','Русский язык','Русский Язык'],'rxPairs'),
]),

X('rx5-nouns','📦',['Das Nomen','Имя существительное','The noun'],['Genus (он, она, оно), Singular und Plural, кто? oder что?','Род (он, она, оно), число, кто? или что?','Gender (он, она, оно), singular and plural, кто? or что?'],[
  M('Welches Wort ist ein Nomen (имя существительное)?','Какое слово – имя существительное?','Which word is a noun?',['радость','радостный','радоваться'],'rxNouns'),
  ROD('тетрадь',1,'rxNouns'),
  ROD('папа',0,'rxNouns'),
  ROD('имя',2,'rxNouns'),
  M('Auf welche Frage antwortet das Wort «собака»?','На какой вопрос отвечает слово «собака»?','Which question does the word «собака» answer?',['кто?','что?','какой?'],'rxNouns'),
  M('Welches Nomen ist unbelebt (неодушевлённое)?','Какое существительное неодушевлённое?','Which noun is inanimate?',['берёза','птица','учитель','муха'],'rxNouns'),
  P('Ordne jedem Wort seinen Plural (множественное число) zu.','Подбери к каждому слову форму множественного числа.','Match each word with its plural.',[['друг','друзья'],['ребёнок','дети'],['человек','люди'],['окно','окна']],'rxNouns'),
  M('Welches Wort gibt es NUR im Plural?','Какое слово бывает ТОЛЬКО во множественном числе?','Which word exists ONLY in the plural?',['ножницы','книги','столы','окна'],'rxNouns'),
  F('«книга» ist im Russischen feminin, obwohl es im Deutschen „das Buch“ heißt.','Слово «книга» женского рода, хотя по-немецки это „das Buch“.','«книга» is feminine in Russian, although German says "das Buch".',true,'rxNouns'),
  M('Welches Wort ist maskulin (мужской род)?','Какое слово мужского рода?','Which word is masculine?',['словарь','ночь','дверь','мышь'],'rxNouns'),
]),

X('rx5-cases','🧭',['Die sechs Fälle','Шесть падежей','The six cases'],['Die Fälle, ihre Fragen und die richtige Endung im Satz','Падежи, их вопросы и правильное окончание в предложении','The cases, their questions and the right ending in a sentence'],[
  N('Wie viele Fälle (падежи) hat das Russische?','Сколько падежей в русском языке?','How many cases does Russian have?',6,'rxCases5'),
  O('Bringe die sechs Fälle in die richtige Reihenfolge.','Расставь шесть падежей по порядку.','Put the six cases in the right order.',['именительный','родительный','дательный','винительный','творительный','предложный'],'rxCases5'),
  P('Ordne jedem Fall seine Fragen zu.','Подбери к каждому падежу его вопросы.','Match each case with its questions.',[['родительный','кого? чего?'],['дательный','кому? чему?'],['творительный','кем? чем?'],['предложный','о ком? о чём?']],'rxCases5'),
  G('Я пишу письмо ___. (чем?)',['ручкой','ручка','ручке'],'rxCases5'),
  G('У меня нет ___.',['брата','брат','брату'],'rxCases5'),
  G('Тимур идёт в ___. (куда?)',['школу','школе','школа'],'rxCases5'),
  G('Мила учится в ___. (где?)',['школе','школу','школой'],'rxCases5'),
  G('Я дарю цветы ___. (кому?)',['маме','мама','маму'],'rxCases5'),
  M('«Мы говорим о собаке.»\nIn welchem Fall steht «о собаке»?','«Мы говорим о собаке.» В каком падеже стоит «о собаке»?','«Мы говорим о собаке.» Which case is «о собаке» in?',['предложный','дательный','родительный'],'rxCases5'),
  T('Wie heißt der «дательный падеж» auf Deutsch? (ein Wort)','Как по-немецки называется дательный падеж? (одно слово)','What is the «дательный падеж» called in German? (one word)',['Dativ','der Dativ'],'rxCases5'),
]),

X('rx5-adj','🎨',['Das Adjektiv','Имя прилагательное','The adjective'],['какой? какая? какое? какие? – die Endung passt zum Nomen','Какой? какая? какое? какие? – окончание зависит от существительного','какой? какая? какое? какие? – the ending follows the noun'],[
  G('___ книга',['интересная','интересный','интересное'],'rxAdj'),
  G('___ море',['синее','синий','синяя'],'rxAdj'),
  G('___ друзья',['весёлые','весёлый','весёлая'],'rxAdj'),
  G('мой ___ папа',['добрый','добрая','доброе'],'rxAdj'),
  G('___ ночь',['тёмная','тёмный','тёмное'],'rxAdj'),
  G('тёплый ___',['день','ночь','утро'],'rxAdj'),
  P('Ordne jeder Frage die passende Form zu.','Подбери к каждому вопросу подходящую форму.','Match each question with the right form.',[['какой?','большой'],['какая?','большая'],['какое?','большое'],['какие?','большие']],'rxAdj'),
  M('Welches Wort ist ein Adjektiv (имя прилагательное)?','Какое слово – имя прилагательное?','Which word is an adjective?',['зелёный','зелень','зеленеть'],'rxAdj'),
  W(['маленький мальчик','маленькый мальчик','маленкий мальчик'],'rxAdj'),
  F('Im Plural haben Adjektive für alle drei Geschlechter dieselbe Endung: новые дома, новые школы, новые окна.','Во множественном числе у прилагательных одно окончание для всех родов: новые дома, новые школы, новые окна.','In the plural adjectives have the same ending for all three genders: новые дома, новые школы, новые окна.',true,'rxAdj'),
]),

X('rx5-verbs','🏃',['Verben im Präsens','Глагол в настоящем времени','Verbs in the present tense'],['я читаю, ты читаешь … – dazu -тся / -ться und «не» beim Verb','Я читаю, ты читаешь … – а ещё -тся / -ться и «не» с глаголами','я читаю, ты читаешь … – plus -тся / -ться and «не» with verbs'],[
  G('Я ___ книгу.',['читаю','читаешь','читает'],'rxVerbsPres'),
  G('Ты хорошо ___ по-русски.',['говоришь','говорит','говорю'],'rxVerbsPres'),
  G('Они ___ по-немецки.',['говорят','говорют','говорит'],'rxVerbsPres'),
  O('Bringe die Formen von «читать» in die Reihenfolge я – ты – он – мы – вы – они.','Расставь формы глагола «читать» по порядку: я – ты – он – мы – вы – они.','Put the forms of «читать» in the order я – ты – он – мы – вы – они.',['читаю','читаешь','читает','читаем','читаете','читают'],'rxVerbsPres'),
  W(['ты читаешь','ты читаеш','ты читаишь'],'rxVerbsPres'),
  G('Тимур хорошо ___. (что делает?)',['учится','учиться','учитса'],'rxVerbsPres'),
  G('Мила хочет ___ на велосипеде. (что делать?)',['кататься','кататся','катаца'],'rxVerbsPres'),
  W(['я не знаю','я незнаю','я не-знаю'],'rxVerbsPres'),
  P('Ordne jedem Pronomen die passende Form von «писать» zu.','Подбери к каждому местоимению форму глагола «писать».','Match each pronoun with the right form of «писать».',[['я','пишу'],['ты','пишешь'],['мы','пишем'],['они','пишут']],'rxVerbsPres'),
  M('-тся oder -ться? Welche Frage hilft dir bei «он улыбается»?','-тся или -ться? Какой вопрос поможет в слове «он улыбается»?','-тся or -ться? Which question helps with «он улыбается»?',['что делает?','что делать?','какой?'],'rxVerbsPres'),
]),

X('rx5-tenses','⏳',['Vergangenheit und Zukunft','Прошедшее и будущее время','Past and future tense'],['читал, читала, читали – буду читать oder прочитаю','Читал, читала, читали – буду читать или прочитаю','читал, читала, читали – буду читать or прочитаю'],[
  G('Вчера Мила ___ книгу.',['читала','читал','читали'],'rxTenses'),
  G('Вчера дети ___ в парке.',['гуляли','гулял','гуляла'],'rxTenses'),
  G('Солнце ярко ___.',['светило','светил','светила'],'rxTenses'),
  G('Мама говорит: «Вчера я ___ в магазин».',['ходила','ходил','ходили'],'rxTenses'),
  G('Завтра я ___ читать.',['буду','будешь','был'],'rxTenses'),
  M('Welcher Satz ist richtig?','Какое предложение правильное?','Which sentence is correct?',['Завтра я прочитаю книгу.','Завтра я буду прочитаю книгу.','Завтра я буду прочитать книгу.'],'rxTenses'),
  P('Ordne jedem Verb seine Vergangenheitsform (он …) zu.','Подбери к каждому глаголу форму прошедшего времени (он …).','Match each verb with its past form (он …).',[['читать','читал'],['идти','шёл'],['есть','ел'],['мочь','мог']],'rxTenses'),
  ZEIT('Мы будем рисовать.',2,'rxTenses'),
  ZEIT('Папа готовил ужин.',1,'rxTenses'),
  F('In der Vergangenheit richtet sich das russische Verb nach dem Genus: он читал, она читала.','В прошедшем времени русский глагол изменяется по родам: он читал, она читала.','In the past tense the Russian verb changes with gender: он читал, она читала.',true,'rxTenses'),
]),

X('rx5-sentence','🧩',['Der Satz','Предложение','The sentence'],['Subjekt und Prädikat finden, Satzzeichen und Kommas setzen','Найди подлежащее и сказуемое, поставь знаки и запятые','Find subject and predicate, set the end marks and commas'],[
  M('«Маленькая Мила рисует кошку.»\nWelches Wort ist das Subjekt (подлежащее)?','«Маленькая Мила рисует кошку.» Какое слово – подлежащее?','«Маленькая Мила рисует кошку.» Which word is the subject?',['Мила','кошку','рисует','маленькая'],'rxSentence'),
  M('«Вечером папа читает газету.»\nWelches Wort ist das Prädikat (сказуемое)?','«Вечером папа читает газету.» Какое слово – сказуемое?','«Вечером папа читает газету.» Which word is the predicate?',['читает','папа','газету','вечером'],'rxSentence'),
  M('«В саду растут красивые розы.»\nWelches Wort ist das Subjekt (подлежащее)?','«В саду растут красивые розы.» Какое слово – подлежащее?','«В саду растут красивые розы.» Which word is the subject?',['розы','в саду','растут','красивые'],'rxSentence'),
  M('Welches Satzzeichen gehört ans Ende?\nКак тебя зовут_','Какой знак нужен в конце предложения? Как тебя зовут_','Which mark belongs at the end? Как тебя зовут_',['?','.',','],'rxSentence'),
  S(['Я купил хлеб, молоко и сыр.','Я купил хлеб, молоко, и сыр.','Я купил хлеб молоко и сыр.'],'rxSentence'),
  S(['Тимур читает, а Мила рисует.','Тимур читает а Мила рисует.','Тимур читает а, Мила рисует.'],'rxSentence'),
  S(['Я хотел гулять, но пошёл дождь.','Я хотел гулять но пошёл дождь.','Я хотел, гулять но пошёл дождь.'],'rxSentence'),
  N('Wie viele Kommas fehlen in diesem Satz?\nНа столе лежат ручки карандаши тетради и книги.','Сколько запятых пропущено в предложении? На столе лежат ручки карандаши тетради и книги.','How many commas are missing in this sentence? На столе лежат ручки карандаши тетради и книги.',2,'rxSentence'),
  F('Vor einem einzelnen «и» in einer Aufzählung steht ein Komma.','Перед одиночным «и» при перечислении ставится запятая.','A comma stands before a single «и» in a list.',false,'rxSentence'),
  P('Ordne jedem Satzzeichen seine Aufgabe zu.','Подбери к каждому знаку его задачу.','Match each mark with its job.',[['точка (.)','сообщение'],['вопросительный знак (?)','вопрос'],['восклицательный знак (!)','сильное чувство или приказ']],'rxSentence'),
]),
]);

/* ---------- reading texts (4–6 sentences each) ---------- */
const TX_IGEL='Осенью Тимур нашёл в саду маленького ёжика. Ёжик был худой и дрожал от холода. Мальчик принёс его в сарай и положил в коробку с сухими листьями. Каждый вечер Тимур давал ему воду и кусочки яблока. Весной ёжик окреп, и Тимур выпустил его в лес.';
const TX_PIROG='В субботу у бабушки был день рождения. Мила и мама решили испечь яблочный пирог. Мила помыла яблоки, а мама замесила тесто. Пирог стоял в духовке сорок минут. Бабушка попробовала пирог и сказала, что это самый лучший подарок.';
const TX_BELKA='Белка живёт в лесу. Свой домик она устраивает в дупле дерева. Осенью белка собирает орехи и грибы и прячет их на зиму. Зимой её рыжая шубка становится серой. Так белку труднее заметить среди голых веток и снега.';
const TX_RAD='В воскресенье папа и Тимур поехали на велосипедах к реке. По дороге у Тимура лопнула шина. Папа не поехал дальше один. Он достал инструменты, и они вместе починили колесо. К реке они приехали поздно, зато вдвоём.';
const TX_REGEN='Утром шёл сильный дождь. Мила надела резиновые сапоги и взяла зонт. По дороге в школу она весело прыгала по лужам. В класс Мила пришла довольная, но с мокрыми носками.';

addTests([
X('rx5-reading','📖',['Lesen und Verstehen','Чтение и понимание','Reading and understanding'],['Vier kurze russische Texte – lies genau und finde die Antwort im Text','Четыре коротких текста – читай внимательно и ищи ответ в тексте','Four short Russian texts – read carefully and find the answer in the text'],[
  R('Ёжик',TX_IGEL,'Wo hat Timur den Igel gefunden?','Где Тимур нашёл ёжика?','Where did Timur find the hedgehog?',['в саду','в лесу','в сарае'],'rxReading'),
  R('Ёжик',TX_IGEL,'Warum zitterte der Igel?','Почему ёжик дрожал?','Why was the hedgehog shivering?',['от холода','от страха','от радости'],'rxReading'),
  R('Ёжик',TX_IGEL,'Was hat Timur im Frühling gemacht?','Что сделал Тимур весной?','What did Timur do in spring?',['выпустил ёжика в лес','положил ёжика в коробку','нашёл ёжика в саду'],'rxReading'),
  N(RQ('',TX_PIROG,'Wie viele Minuten stand der Kuchen im Ofen? (Schreibe die Zahl.)'),'Прочитай текст и ответь на вопрос: сколько минут пирог стоял в духовке? (Напиши число.)','Read the text and answer the question: how many minutes was the cake in the oven? (Write the number.)',40,'rxReading'),
  R('',TX_PIROG,'Wer hat die Äpfel gewaschen?','Кто помыл яблоки?','Who washed the apples?',['Мила','мама','бабушка'],'rxReading'),
  R('',TX_PIROG,'Welche Überschrift (заголовок) passt am besten zum GANZEN Text?','Какой заголовок лучше всего подходит ко ВСЕМУ тексту?','Which title fits the WHOLE text best?',['Пирог для бабушки','Мила моет яблоки','Сорок минут'],'rxReading'),
  R('Белка',TX_BELKA,'Was macht das Eichhörnchen im Herbst?','Что делает белка осенью?','What does the squirrel do in fall?',['собирает орехи и грибы','улетает на юг','спит весь день'],'rxReading'),
  R('Белка',TX_BELKA,'Warum ist das graue Fell im Winter nützlich?','Чем полезна серая шубка зимой?','Why is the gray fur useful in winter?',['белку труднее заметить','белка быстрее бегает','белка находит больше орехов'],'rxReading'),
  R('На велосипедах',TX_RAD,'Was ist der Hauptgedanke (главная мысль) des Textes?','Какая главная мысль текста?','What is the main idea of the text?',['В беде надо помогать друг другу.','На велосипеде ездить опасно.','К реке надо приезжать рано.'],'rxReading'),
  O(RQ('На велосипедах',TX_RAD,'Bringe die Ereignisse in die richtige Reihenfolge.'),'Прочитай текст и расставь события по порядку.','Read the text and put the events in the right order.',['поехали к реке','лопнула шина','починили колесо','приехали к реке'],'rxReading'),
]),

X('rx5-bridge','🌉',['Brücke zwischen den Sprachen','Мост между языками','A bridge between the languages'],['Grammatikwörter auf Russisch und Deutsch – und typische Fehler in beiden Sprachen','Школьные слова по-русски и по-немецки – и типичные ошибки в обоих языках','Grammar words in Russian and German – and typical mistakes in both languages'],[
  P('Ordne dem russischen Wort das deutsche Wort zu.','Подбери к русскому слову немецкое.','Match the Russian word with the German word.',[['существительное','Nomen'],['прилагательное','Adjektiv'],['глагол','Verb'],['падеж','Fall']],'rxBridge'),
  P('Ordne dem russischen Wort das deutsche Wort zu: der Satz.','Подбери к русскому слову немецкое: предложение.','Match the Russian word with the German word: the sentence.',[['подлежащее','Subjekt'],['сказуемое','Prädikat'],['запятая','Komma'],['предложение','Satz']],'rxBridge'),
  P('Ordne dem russischen Wort das deutsche Wort zu: Laute.','Подбери к русскому слову немецкое: звуки.','Match the Russian word with the German word: sounds.',[['гласная','Vokal'],['согласная','Konsonant'],['слог','Silbe'],['ударение','Betonung']],'rxBridge'),
  T('Wie heißt «множественное число» auf Deutsch? (ein Wort)','Как по-немецки «множественное число»? (одно слово)','What is «множественное число» in German? (one word)',['Plural','Mehrzahl','der Plural','die Mehrzahl'],'rxBridge'),
  M('Welcher DEUTSCHE Satz ist richtig?','Какое НЕМЕЦКОЕ предложение правильное? (У меня есть собака.)','Which GERMAN sentence is correct? (I have a dog.)',['Ich habe einen Hund.','Ich habe Hund.','Ich einen Hund habe.'],'rxBridge'),
  M('Welcher DEUTSCHE Satz ist richtig?\n(Wo steht das Verb?)','Какое НЕМЕЦКОЕ предложение правильное? Где стоит глагол? (Сегодня я иду в кино.)','Which GERMAN sentence is correct? Where is the verb? (Today I am going to the cinema.)',['Heute gehe ich ins Kino.','Heute ich gehe ins Kino.','Heute ich ins Kino gehe.'],'rxBridge'),
  M('„Ich bin elf Jahre alt.“\nWelcher RUSSISCHE Satz ist richtig?','„Ich bin elf Jahre alt.“ Какое РУССКОЕ предложение правильное?','"I am eleven years old." Which RUSSIAN sentence is correct?',['Мне одиннадцать лет.','Я одиннадцать лет.','Я есть одиннадцать лет.'],'rxBridge'),
  M('„Ich habe einen Hund.“\nWelcher RUSSISCHE Satz ist richtig?','„Ich habe einen Hund.“ Какое РУССКОЕ предложение правильное?','"I have a dog." Which RUSSIAN sentence is correct?',['У меня есть собака.','Я имею собаку.','Мне есть собака.'],'rxBridge'),
  M('„Ich rufe meine Mutter an.“\nWie sagt man das richtig auf Russisch?','„Ich rufe meine Mutter an.“ Как правильно сказать это по-русски?','"I am calling my mother." How do you say that correctly in Russian?',['Я звоню маме.','Я звоню маму.','Я звоню мою маму.'],'rxBridge'),
  M('Welcher deutsche Artikel ist richtig?\nкнига = ___ Buch','Какой немецкий артикль правильный? книга = ___ Buch','Which German article is correct? книга = ___ Buch',['das','die','der'],'rxBridge'),
]),

X('rx5-mix','🏆',['Großer Russisch-Mix','Большое повторение: русский язык','Big Russian review'],['Aus jedem Thema eine Aufgabe – zeig, was du kannst!','По одному заданию из каждой темы – покажи, что ты умеешь!','One task from every topic – show what you can do!'],[
  N('Wie viele Laute (звуки) hat das Wort «юла»?','Сколько звуков в слове «юла»?','How many sounds does the word «юла» have?',4,'rxSounds'),
  L('с_сна',['о','а','е'],'rxStress',['Prüfwort: со́сны','проверочное слово: со́сны','check word: со́сны']),
  L('карандаш_',['и','ы','е'],'rxZhiShi',['viele Stifte','много, множественное число','many pencils']),
  L('хле_',['б','п','в'],'rxPairs',['Prüfwort: хле́ба','проверочное слово: хле́ба','check word: хле́ба']),
  ROD('ночь',1,'rxNouns'),
  G('Мы едем к ___. (к кому?)',['бабушке','бабушку','бабушка'],'rxCases5'),
  G('___ яблоко',['красное','красный','красная'],'rxAdj'),
  G('Вы ___ музыку.',['слушаете','слушаешь','слушают'],'rxVerbsPres'),
  G('Завтра мы ___ играть в шахматы.',['будем','будут','были'],'rxTenses'),
  S(['Мила маленькая, но смелая.','Мила маленькая но смелая.','Мила, маленькая но смелая.'],'rxSentence'),
  R('Дождь',TX_REGEN,'Was war am Ende nass?','Что у Милы в конце было мокрым?','What was wet in the end?',['носки','волосы','тетради'],'rxReading'),
  T('Wie heißt «сказуемое» auf Deutsch? (ein Wort)','Как по-немецки «сказуемое»? (одно слово)','What is «сказуемое» in German? (one word)',['Prädikat','das Prädikat','Praedikat'],'rxBridge'),
]),
]);
}

/* ======================= VIDEOS (every id verified with the YouTube oEmbed endpoint) ======================= */
Object.assign(VIDEOS, {
  rxSounds:{ ru:[['Звуки и буквы. Как различать звуки и буквы?','https://www.youtube.com/watch?v=67ENJZLXNT8'],
                 ['Твёрдые и мягкие согласные. Как их различать?','https://www.youtube.com/watch?v=Wo7ba--EQ4k'],
                 ['Двойная роль букв Е, Ё, Ю, Я (5 класс)','https://www.youtube.com/watch?v=OQ4GxltFing']] },
  rxStress:{ ru:[['Безударная гласная в корне слова. Как подбирать проверочные слова?','https://www.youtube.com/watch?v=p_QGhi_VUHU'],
                 ['Ударные и безударные гласные','https://www.youtube.com/watch?v=IozokhEe6TE']] },
  rxZhiShi:{ ru:[['ЖИ-ШИ. ЧА-ЩА. Пиши правильно — Шишкина школа','https://www.youtube.com/watch?v=dQfMAvYfFsI'],
                 ['Правила ЧА-ЩА и ЧУ-ЩУ. Как писать слова с ЧА-ЩА и ЧУ-ЩУ','https://www.youtube.com/watch?v=3rxMWB3dSjM']] },
  rxPairs:{ ru:[['Парные согласные по звонкости и глухости','https://www.youtube.com/watch?v=kXdCTvZsNjc'],
                ['Парный согласный в слове (3 класс)','https://www.youtube.com/watch?v=n7CWrW9FVmo'],
                ['Написание заглавной буквы (Инфоурок, 2 класс)','https://www.youtube.com/watch?v=zRvh88DkE3s']] },
  rxNouns:{ ru:[['Род имён существительных. Как определить род?','https://www.youtube.com/watch?v=q4jym0HmLy4'],
                ['Имя существительное: одушевлённое и неодушевлённое','https://www.youtube.com/watch?v=fuFQbrT4VVg']] },
  rxCases5:{ ru:[['Как легко выучить падежи. Какие бывают падежи в русском языке','https://www.youtube.com/watch?v=6rzchq2ljNY'],
                 ['Развлечёба. Про падежи у имён существительных','https://www.youtube.com/watch?v=GfoUgPsVH6A']] },
  rxAdj:{ ru:[['Имя прилагательное. Что такое имя прилагательное?','https://www.youtube.com/watch?v=ZMCBZFGoVbQ'],
              ['Род имён прилагательных. Как определить род прилагательного?','https://www.youtube.com/watch?v=hmUfV9HpTPc']] },
  rxVerbsPres:{ ru:[['Спряжение глаголов (4 класс)','https://www.youtube.com/watch?v=2m1ni14KW_M'],
                    ['Правило «ться» и «тся». Почему возникают ошибки?','https://www.youtube.com/watch?v=cMfDo-9vh84']] },
  rxTenses:{ ru:[['Времена глаголов. Как определить время глагола?','https://www.youtube.com/watch?v=ERsX2edgbRI'],
                 ['Изменение глаголов по временам. Что такое время глагола?','https://www.youtube.com/watch?v=FxZzp7pVTSM']] },
  rxSentence:{ ru:[['Главные члены предложения – подлежащее и сказуемое','https://www.youtube.com/watch?v=fpFD-WYpSZo'],
                   ['Запятые между однородными членами предложения','https://www.youtube.com/watch?v=fuQwu62_ixM']] },
  rxReading:{ ru:[['Тема и главная мысль текста (2 класс)','https://www.youtube.com/watch?v=WO_9_NsGsXk'],
                  ['Текст. Тема и основная мысль текста','https://www.youtube.com/watch?v=oOg3dY5lKe8']] },
});
/* rxBridge: no video – nothing for children covers the Russian–German grammar bridge, so it is left out on purpose. */



/* no child-level video exists for the RU–DE bridge; the sentence-parts video covers the same grammar terms */
Object.assign(VIDEO_ALIAS, { rxBridge:'rxSentence' });
