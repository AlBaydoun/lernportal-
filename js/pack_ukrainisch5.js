/* pack: Ukrainisch Klasse 5 – Einstieg für ein Kind, das Russisch liest:
   Alphabet, Aussprache, Begrüßung, Zahlen, Familie, Verben, Russisch ↔ Ukrainisch, Fälle + Vokativ, Kalender, Alltagswörter
   Lesson keys: uk…   Test ids: uk5-…                                                                              */
Object.assign(HELP, {

/* ================= 1. ALPHABET ================= */
ukAlphabet:{
de:`🇺🇦 Das ukrainische Alphabet – 33 Buchstaben

Gute Nachricht: Du liest schon Russisch – also kennst du 29 der 33 Buchstaben!

А Б В Г Ґ Д Е Є Ж З И І Ї Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ь Ю Я

NEU (gibt es im Russischen nicht):
• і – wie in кіт (Katze)
• ї – wie in ї́жа (Essen), Украї́на
• є – wie in Євро́па
• ґ – wie in ґу́дзик (Knopf) – ganz selten

FEHLT (gibt es im Ukrainischen NICHT): ы · э · ъ · ё

Der Apostroph ('): Er trennt einen Konsonanten von я, ю, є, ї – dort, wo im Russischen «ъ» oder «ь» steht: об'є́кт (объект), сім'я́ (семья), und auch м'я́со (Fleisch), п'ять (fünf). Er ist kein Buchstabe, nur ein Zeichen.

So erkennst du die Sprache:
1. Siehst du і, ї, є oder ґ? → Das Wort ist ukrainisch.
2. Siehst du ы, э, ъ oder ё? → Das Wort ist russisch.

❗ Typische Fehler:
• «и» und «і» sind ZWEI verschiedene Buchstaben (wie sie klingen, lernst du bei der Aussprache).
• Nicht «мясо» oder «мьясо» – richtig ist м'ясо.

💡 Merktrick: 4 neue kommen (і ї є ґ), 4 alte gehen (ы э ъ ё) – es bleiben 33.`,
ru:`🇺🇦 Украинский алфавит – 33 буквы

Хорошая новость: ты уже читаешь по-русски, значит, 29 из 33 букв тебе знакомы!

А Б В Г Ґ Д Е Є Ж З И І Ї Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ь Ю Я

НОВЫЕ буквы (в русском их нет):
• і – кіт (кот)
• ї – ї́жа (еда), Украї́на
• є – Євро́па
• ґ – ґу́дзик (пуговица) – встречается очень редко

ЭТИХ букв в украинском НЕТ: ы · э · ъ · ё

Апостроф ('): отделяет согласную от я, ю, є, ї – там, где в русском стоит «ъ» или «ь»: об'є́кт (объект), сім'я́ (семья), а ещё м'я́со (мясо), п'ять (пять). Это не буква, а просто знак.

Как узнать язык:
1. Видишь і, ї, є или ґ? → слово украинское.
2. Видишь ы, э, ъ или ё? → слово русское.

❗ Частые ошибки:
• «и» и «і» – ДВЕ разные буквы (как они звучат, узнаешь в уроке про произношение).
• Не «мясо» и не «мьясо», а м'ясо.

💡 Запомни: 4 новые пришли (і ї є ґ), 4 старые ушли (ы э ъ ё) – и снова получилось 33.`,
en:`🇺🇦 The Ukrainian alphabet – 33 letters

Good news: you can already read Russian, so you know 29 of the 33 letters!

А Б В Г Ґ Д Е Є Ж З И І Ї Й К Л М Н О П Р С Т У Ф Х Ц Ч Ш Щ Ь Ю Я

NEW (not in Russian):
• і – as in кіт (cat)
• ї – as in ї́жа (food), Украї́на
• є – as in Євро́па
• ґ – as in ґу́дзик (button) – very rare

MISSING (Ukrainian does NOT have them): ы · э · ъ · ё

The apostrophe ('): it separates a consonant from я, ю, є, ї – where Russian has «ъ» or «ь»: об'є́кт (объект), сім'я́ (семья), and also м'я́со (meat), п'ять (five). It is not a letter, only a sign.

How to tell the language:
1. You see і, ї, є or ґ? → the word is Ukrainian.
2. You see ы, э, ъ or ё? → the word is Russian.

❗ Typical mistakes:
• «и» and «і» are TWO different letters (you learn their sounds in the pronunciation lesson).
• Not «мясо» or «мьясо» – the right spelling is м'ясо.

💡 Trick: 4 new ones come (і ї є ґ), 4 old ones go (ы э ъ ё) – still 33.`},

/* ================= 2. AUSSPRACHE ================= */
ukSounds:{
de:`🇺🇦 Aussprache – gleiche Buchstaben, anderer Klang

Viele Buchstaben sehen aus wie im Russischen, klingen aber anders:

• г = weiches [h], fast wie in „Haus“: гора́ (Berg), го́лос (Stimme)
• ґ = [g] wie das russische г: ґа́нок (Vortreppe)
• и ≈ russisches ы: син (Sohn), ри́ба (Fisch)
• і = russisches и: ліс (Wald), кіт (Katze)
• е = russisches э, der Konsonant davor bleibt hart: день klingt „дэнь“
• є = „je“: моє́ (mein) · ї = immer „ji“: Ки́їв
• щ = „schtsch“ (шч): що (was), борщ
• в am Wortende und vor Konsonanten = kurzes u (wie englisches w): лев (Löwe) klingt „леу“, nie „леф“
• ь macht weich wie im Russischen: кінь (Pferd)

Wichtigste Regel: Unbetontes о bleibt о! молоко́ klingt „mo-lo-ko“, nicht „малако“ (kein Akanje). вода́ = „wo-da“.

So liest du ein Wort:
1. г wie h sprechen.
2. и wie ы, і wie и.
3. Jedes о deutlich als о.

❗ Typische Fehler: г russisch aussprechen · и wie russisches и lesen · aus о ein а machen.

💡 Merktrick: Ukrainisch liest man „so, wie es geschrieben steht“ – fast jeder Buchstabe hat genau einen Klang.`,
ru:`🇺🇦 Произношение – буквы те же, а звук другой

Многие буквы выглядят как русские, но читаются иначе:

• г = мягкое [h], почти как немецкое h в «Haus»: гора́, го́лос
• ґ = обычное русское «г»: ґа́нок (крыльцо)
• и ≈ русское «ы»: син (сын), ри́ба (рыба)
• і = русское «и»: ліс (лес), кіт (кот)
• е = русское «э», согласная перед ней остаётся твёрдой: день звучит «дэнь»
• є = «йэ»: моє́ (моё) · ї = всегда «йи»: Ки́їв
• щ = «шч»: що (что), борщ
• в в конце слова и перед согласной = краткое «у» (как английское w): лев звучит «леу», а не «леф»
• ь смягчает, как в русском: кінь (конь)

Главное правило: безударное «о» остаётся «о»! молоко́ – это «мо-ло-ко», а не «малако» (никакого аканья). вода́ = «во-да».

Как читать слово:
1. г произноси как h.
2. и читай как ы, і – как и.
3. Каждое «о» говори чётко как «о».

❗ Частые ошибки: читать г по-русски · читать «и» как русское «и» · превращать «о» в «а».

💡 Запомни: по-украински читают «как написано» – почти у каждой буквы один звук.`,
en:`🇺🇦 Pronunciation – same letters, different sound

Many letters look like Russian ones but sound different:

• г = a soft [h], almost as in "house": гора́ (mountain), го́лос (voice)
• ґ = [g] like Russian г: ґа́нок (porch)
• и ≈ Russian ы: син (son), ри́ба (fish)
• і = Russian и: ліс (forest), кіт (cat)
• е = Russian э, the consonant before it stays hard: день sounds like "дэнь"
• є = "ye": моє́ (my) · ї = always "yi": Ки́їв
• щ = "shch" (шч): що (what), борщ
• в at the end of a word and before a consonant = a short u (like English w): лев (lion) sounds like "леу", never "леф"
• ь makes a consonant soft as in Russian: кінь (horse)

Most important rule: unstressed о stays о! молоко́ is "mo-lo-ko", not "малако" (no akanye). вода́ = "vo-da".

How to read a word:
1. Say г like h.
2. Read и like ы, and і like и.
3. Say every о clearly as о.

❗ Typical mistakes: saying г the Russian way · reading и like Russian и · turning о into а.

💡 Trick: Ukrainian is read "the way it is written" – almost every letter has exactly one sound.`},

/* ================= 3. BEGRÜSSUNG ================= */
ukGreet:{
de:`🇺🇦 Begrüßen und höflich sein

Begrüßen und verabschieden:
• Приві́т! – Hallo! (zu Freunden)
• До́брого ра́нку! – Guten Morgen!
• До́брий день! – Guten Tag!
• До́брий ве́чір! – Guten Abend!
• На добра́ніч! – Gute Nacht!
• До поба́чення! – Auf Wiedersehen!

Höfliche Wörter:
• Дя́кую! – Danke! · Будь ла́ска – Bitte / Gern geschehen
• Ви́бач! – Entschuldige! (zu Freunden) · Перепро́шую! – Entschuldigung! (höflich)
• Так – Ja · Ні – Nein

Kleines Gespräch:
– Привіт! Як спра́ви? (Wie geht's?)
– До́бре, дякую. А в те́бе? (Gut, danke. Und dir?)
– Теж добре. (Auch gut.)

Vergleich mit Russisch:
привет → привіт · спасибо → дякую · пожалуйста → будь ласка · да → так · нет → ні · как дела? → як справи? · до свидания → до побачення

❗ Typische Fehler:
• „Ja“ heißt «так» – nicht «да».
• «Добрий» schreibt man mit и (klingt wie ы), nicht «Добрый».
• Morgens sagt man «Доброго ранку», nicht «Доброе утро».

💡 Merktrick: «До побачення» heißt wörtlich „bis zum Sehen“ (ба́чити = sehen) – genau wie „Auf Wiedersehen“.`,
ru:`🇺🇦 Приветствия и вежливые слова

Здороваемся и прощаемся:
• Приві́т! – Привет! (друзьям)
• До́брого ра́нку! – Доброе утро!
• До́брий день! – Добрый день!
• До́брий ве́чір! – Добрый вечер!
• На добра́ніч! – Спокойной ночи!
• До поба́чення! – До свидания!

Вежливые слова:
• Дя́кую! – Спасибо! · Будь ла́ска – Пожалуйста
• Ви́бач! – Извини! (другу) · Перепро́шую! – Извините, прошу прощения (вежливо)
• Так – Да · Ні – Нет

Маленький разговор:
– Привіт! Як спра́ви? (Как дела?)
– До́бре, дякую. А в те́бе? (Хорошо, спасибо. А у тебя?)
– Теж добре. (Тоже хорошо.)

Сравни с русским:
привет → привіт · спасибо → дякую · пожалуйста → будь ласка · да → так · нет → ні · как дела? → як справи? · до свидания → до побачення

❗ Частые ошибки:
• «Да» по-украински – «так», а не «да».
• «Добрий» пишется через и (звучит как ы), а не «Добрый».
• Утром говорят «Доброго ранку», а не «Доброе утро».

💡 Запомни: «До побачення» – буквально «до увидения» (ба́чити = видеть). Это как немецкое «Auf Wiedersehen».`,
en:`🇺🇦 Greetings and polite words

Hello and goodbye:
• Приві́т! – Hi! (to friends)
• До́брого ра́нку! – Good morning!
• До́брий день! – Good afternoon / Hello!
• До́брий ве́чір! – Good evening!
• На добра́ніч! – Good night!
• До поба́чення! – Goodbye!

Polite words:
• Дя́кую! – Thank you! · Будь ла́ска – Please / You're welcome
• Ви́бач! – Sorry! (to a friend) · Перепро́шую! – Excuse me / I'm sorry (polite)
• Так – Yes · Ні – No

A little talk:
– Привіт! Як спра́ви? (How are you?)
– До́бре, дякую. А в те́бе? (Fine, thanks. And you?)
– Теж добре. (Fine too.)

Compare with Russian:
привет → привіт · спасибо → дякую · пожалуйста → будь ласка · да → так · нет → ні · как дела? → як справи? · до свидания → до побачення

❗ Typical mistakes:
• "Yes" is «так» – not «да».
• «Добрий» is written with и (it sounds like ы), not «Добрый».
• In the morning you say «Доброго ранку», not «Доброе утро».

💡 Trick: «До побачення» literally means "until seeing" (ба́чити = to see) – just like German "Auf Wiedersehen".`},

/* ================= 4. ZAHLEN ================= */
ukNumbers:{
de:`🇺🇦 Zahlen von 0 bis 20 und die Zehner

0 нуль · 1 оди́н · 2 два · 3 три · 4 чоти́ри · 5 п'ять
6 шість · 7 сім · 8 ві́сім · 9 де́в'ять · 10 де́сять

11–19: Zahl + на́дцять
11 одина́дцять · 12 двана́дцять · 13 трина́дцять · 14 чотирна́дцять · 15 п'ятна́дцять
16 шістна́дцять · 17 сімна́дцять · 18 вісімна́дцять · 19 дев'ятна́дцять

Zehner:
20 два́дцять · 30 три́дцять · 40 со́рок · 50 п'ятдеся́т · 60 шістдеся́т
70 сімдеся́т · 80 вісімдеся́т · 90 дев'яно́сто · 100 сто

Zusammengesetzte Zahlen wie im Russischen – erst der Zehner, dann der Einer:
21 = двадцять один · 35 = тридцять п'ять (im Deutschen umgekehrt: einundzwanzig!)

Vergleich mit Russisch:
шесть → шість · семь → сім · восемь → вісім (aus е/о wird oft і)
пять → п'ять (mit Apostroph) · четыре → чотири
одиннадцать → одинадцять (nur EIN н und weiches -ть am Ende)

❗ Typische Fehler: «сорок» (40) und «дев'яносто» (90) sind Ausnahmen – wie im Russischen.

💡 Merktrick: Wer 1–10 kann, kann fast alles: + надцять = 11 bis 19 · + дцять = 20 und 30 · + десят = 50 bis 80.`,
ru:`🇺🇦 Числа от 0 до 20 и десятки

0 нуль · 1 оди́н · 2 два · 3 три · 4 чоти́ри · 5 п'ять
6 шість · 7 сім · 8 ві́сім · 9 де́в'ять · 10 де́сять

11–19: число + на́дцять
11 одина́дцять · 12 двана́дцять · 13 трина́дцять · 14 чотирна́дцять · 15 п'ятна́дцять
16 шістна́дцять · 17 сімна́дцять · 18 вісімна́дцять · 19 дев'ятна́дцять

Десятки:
20 два́дцять · 30 три́дцять · 40 со́рок · 50 п'ятдеся́т · 60 шістдеся́т
70 сімдеся́т · 80 вісімдеся́т · 90 дев'яно́сто · 100 сто

Составные числа – как в русском: сначала десятки, потом единицы:
21 = двадцять один · 35 = тридцять п'ять (а в немецком наоборот: einundzwanzig!)

Сравни с русским:
шесть → шість · семь → сім · восемь → вісім (русские е/о часто превращаются в і)
пять → п'ять (с апострофом) · четыре → чотири
одиннадцать → одинадцять (только ОДНА н и мягкое -ть на конце)

❗ Частые ошибки: «сорок» (40) и «дев'яносто» (90) – исключения, как и в русском.

💡 Запомни: знаешь 1–10 – знаешь почти всё: + надцять = 11–19 · + дцять = 20 и 30 · + десят = 50–80.`,
en:`🇺🇦 Numbers from 0 to 20 and the tens

0 нуль · 1 оди́н · 2 два · 3 три · 4 чоти́ри · 5 п'ять
6 шість · 7 сім · 8 ві́сім · 9 де́в'ять · 10 де́сять

11–19: number + на́дцять
11 одина́дцять · 12 двана́дцять · 13 трина́дцять · 14 чотирна́дцять · 15 п'ятна́дцять
16 шістна́дцять · 17 сімна́дцять · 18 вісімна́дцять · 19 дев'ятна́дцять

Tens:
20 два́дцять · 30 три́дцять · 40 со́рок · 50 п'ятдеся́т · 60 шістдеся́т
70 сімдеся́т · 80 вісімдеся́т · 90 дев'яно́сто · 100 сто

Bigger numbers work as in Russian and English – tens first, then ones:
21 = двадцять один · 35 = тридцять п'ять (German does it the other way round: einundzwanzig!)

Compare with Russian:
шесть → шість · семь → сім · восемь → вісім (Russian е/о often becomes і)
пять → п'ять (with an apostrophe) · четыре → чотири
одиннадцать → одинадцять (only ONE н and a soft -ть at the end)

❗ Typical mistakes: «сорок» (40) and «дев'яносто» (90) are exceptions – just as in Russian.

💡 Trick: if you know 1–10, you know nearly everything: + надцять = 11 to 19 · + дцять = 20 and 30 · + десят = 50 to 80.`},

/* ================= 5. FAMILIE ================= */
ukFamily:{
de:`🇺🇦 Familie, Pronomen und „Ich heiße …“

Familie (сім'я́ oder роди́на):
ма́ма – Mama · та́то – Papa · батьки́ – Eltern
брат – Bruder · сестра́ – Schwester · син – Sohn · до́нька – Tochter
бабу́ся – Oma · діду́сь – Opa · дити́на – Kind · ді́ти – Kinder

Pronomen:
я – ich · ти – du · він – er · вона́ – sie · воно́ – es
ми – wir · ви – ihr / Sie · вони́ – sie (mehrere)

Sich vorstellen:
• Як тебе́ зва́ти? – Wie heißt du?
• Мене́ зва́ти Тиму́р. – Ich heiße Timur.
• Це моя́ сестра Мі́ла. – Das ist meine Schwester Mila.

„mein“ richtet sich nach dem Nomen – wie im Russischen:
• мій – männlich: мій брат, мій тато
• моя́ – weiblich: моя мама, моя сестра
• моє́ – sächlich: моє ім'я́ (mein Name), моє мі́сто (meine Stadt)

Vergleich mit Russisch: папа → тато · он → він · она → вона · меня зовут → мене звати · семья → сім'я · это → це

❗ Typische Fehler:
• «тато» endet auf -о, ist aber männlich: МІЙ тато.
• «родина» heißt auf Ukrainisch „Familie“ – nicht „Heimat“ wie im Russischen!

💡 Merktrick: він – вона – воно – вони: alle vier fangen mit в an.`,
ru:`🇺🇦 Семья, местоимения и «Меня зовут …»

Семья (сім'я́ или роди́на):
ма́ма – мама · та́то – папа · батьки́ – родители
брат – брат · сестра́ – сестра · син – сын · до́нька – дочь
бабу́ся – бабушка · діду́сь – дедушка · дити́на – ребёнок · ді́ти – дети

Местоимения:
я – я · ти – ты · він – он · вона́ – она · воно́ – оно
ми – мы · ви – вы · вони́ – они

Как представиться:
• Як тебе́ зва́ти? – Как тебя зовут?
• Мене́ зва́ти Тиму́р. – Меня зовут Тимур.
• Це моя́ сестра Мі́ла. – Это моя сестра Мила.

«Мой» согласуется со словом – как в русском:
• мій – мужской род: мій брат, мій тато
• моя́ – женский род: моя мама, моя сестра
• моє́ – средний род: моє ім'я́ (моё имя), моє мі́сто (мой город – по-украински «місто» среднего рода!)

Сравни с русским: папа → тато · он → він · она → вона · меня зовут → мене звати · семья → сім'я · это → це

❗ Частые ошибки:
• «тато» кончается на -о, но это мужской род: МІЙ тато.
• «родина» по-украински – это «семья», а не «Родина»!

💡 Запомни: він – вона – воно – вони: все четыре начинаются на в.`,
en:`🇺🇦 Family, pronouns and "My name is …"

Family (сім'я́ or роди́на):
ма́ма – mum · та́то – dad · батьки́ – parents
брат – brother · сестра́ – sister · син – son · до́нька – daughter
бабу́ся – grandma · діду́сь – grandpa · дити́на – child · ді́ти – children

Pronouns:
я – I · ти – you (one person) · він – he · вона́ – she · воно́ – it
ми – we · ви – you (several / polite) · вони́ – they

Introducing yourself:
• Як тебе́ зва́ти? – What is your name?
• Мене́ зва́ти Тиму́р. – My name is Timur.
• Це моя́ сестра Мі́ла. – This is my sister Mila.

"my" follows the noun – as in Russian:
• мій – masculine: мій брат, мій тато
• моя́ – feminine: моя мама, моя сестра
• моє́ – neuter: моє ім'я́ (my name), моє мі́сто (my city)

Compare with Russian: папа → тато · он → він · она → вона · меня зовут → мене звати · семья → сім'я · это → це

❗ Typical mistakes:
• «тато» ends in -о but is masculine: МІЙ тато.
• «родина» means "family" in Ukrainian – not "homeland" as in Russian!

💡 Trick: він – вона – воно – вони: all four start with в.`},

/* ================= 6. VERBEN ================= */
ukVerbs:{
de:`🇺🇦 Verben in der Gegenwart

бу́ти (sein): In der Gegenwart gibt es nur EINE Form für alle Personen – є. Meistens lässt man sie weg.
Я у́чень. (Ich bin Schüler.) · У ме́не є сестра́. (Ich habe eine Schwester.)

Gruppe 1 – чита́ти (lesen):
я чита́ю · ти чита́єш · він/вона чита́є
ми чита́ємо · ви чита́єте · вони чита́ють

Gruppe 2 – говори́ти (sprechen):
я говорю́ · ти гово́риш · він/вона гово́рить
ми гово́римо · ви гово́рите · вони гово́рять

Wie говорити gehen auch:
люби́ти (lieben): я люблю́ · ти лю́биш · вони лю́блять
роби́ти (machen): я роблю́ · ти ро́биш · вони ро́блять
Besonders – жи́ти (wohnen): я живу́ · ти живе́ш · він живе́ · ми живемо́ · ви живете́ · вони живу́ть

Vergleich mit Russisch:
• ты читаешь → ти читаєш (OHNE ь am Ende!)
• он читает → він читає (ohne т)
• мы читаем → ми читаємо (mit -мо)
• они читают → вони читають (weiches -ть)

Beispiele: Я живу в Німе́ччині. · Що ти робиш? – Я читаю кни́жку.

💡 Merktrick: Bei «ми» endet das Verb immer auf -мо: читаємо, говоримо, живемо.`,
ru:`🇺🇦 Глаголы в настоящем времени

бу́ти (быть): в настоящем времени есть только ОДНА форма для всех лиц – є. Чаще всего её пропускают, как и в русском.
Я у́чень. (Я ученик.) · У ме́не є сестра́. (У меня есть сестра.)

Группа 1 – чита́ти (читать):
я чита́ю · ти чита́єш · він/вона чита́є
ми чита́ємо · ви чита́єте · вони чита́ють

Группа 2 – говори́ти (говорить):
я говорю́ · ти гово́риш · він/вона гово́рить
ми гово́римо · ви гово́рите · вони гово́рять

Так же, как говорити:
люби́ти (любить): я люблю́ · ти лю́биш · вони лю́блять
роби́ти (делать): я роблю́ · ти ро́биш · вони ро́блять
Особый глагол – жи́ти (жить): я живу́ · ти живе́ш · він живе́ · ми живемо́ · ви живете́ · вони живу́ть

Сравни с русским:
• ты читаешь → ти читаєш (БЕЗ ь на конце!)
• он читает → він читає (без т)
• мы читаем → ми читаємо (с -мо)
• они читают → вони читають (мягкое -ть)

Примеры: Я живу в Німе́ччині. (Я живу в Германии.) · Що ти робиш? – Я читаю кни́жку. (Что ты делаешь? – Я читаю книжку.)

💡 Запомни: с «ми» глагол всегда кончается на -мо: читаємо, говоримо, живемо.`,
en:`🇺🇦 Verbs in the present tense

бу́ти (to be): in the present tense there is only ONE form for all persons – є. Most of the time it is left out.
Я у́чень. (I am a pupil.) · У ме́не є сестра́. (I have a sister.)

Group 1 – чита́ти (to read):
я чита́ю · ти чита́єш · він/вона чита́є
ми чита́ємо · ви чита́єте · вони чита́ють

Group 2 – говори́ти (to speak):
я говорю́ · ти гово́риш · він/вона гово́рить
ми гово́римо · ви гово́рите · вони гово́рять

Like говорити:
люби́ти (to love): я люблю́ · ти лю́биш · вони лю́блять
роби́ти (to do, to make): я роблю́ · ти ро́биш · вони ро́блять
Special – жи́ти (to live): я живу́ · ти живе́ш · він живе́ · ми живемо́ · ви живете́ · вони живу́ть

Compare with Russian:
• ты читаешь → ти читаєш (NO ь at the end!)
• он читает → він читає (no т)
• мы читаем → ми читаємо (with -мо)
• они читают → вони читають (soft -ть)

Examples: Я живу в Німе́ччині. (I live in Germany.) · Що ти робиш? – Я читаю кни́жку. (What are you doing? – I am reading a book.)

💡 Trick: with «ми» the verb always ends in -мо: читаємо, говоримо, живемо.`},

/* ================= 7. RUSSISCH ↔ UKRAINISCH ================= */
ukFalse:{
de:`🇺🇦 Russisch und Ukrainisch – ähnlich, aber nicht gleich

Viele Alltagswörter sind ganz anders:
спасибо → дя́кую · да → так · нет → ні · хорошо → до́бре
пожалуйста → будь ла́ска · сегодня → сього́дні · сейчас → за́раз
очень → ду́же · красивый → га́рний · большой → вели́кий
город → мі́сто · неделя → ти́ждень · работать → працюва́ти

⚠️ Falsche Freunde – sie sehen aus wie russische Wörter, bedeuten aber etwas anderes:
• неді́ля = Sonntag (nicht „Woche“!)
• мі́сяць = Monat UND Mond
• час = Zeit (die Stunde heißt годи́на)
• дружи́на = Ehefrau
• чолові́к = Mann, Ehemann (der Mensch heißt люди́на)
• вродли́вий = schön, hübsch (nicht «уродливый»!)
• ро́жа = Malve, eine Blume (kein hässliches Gesicht)
• гарбу́з = Kürbis (die Wassermelone heißt каву́н)
• пита́ння = Frage (nicht „Ernährung“)

So gehst du vor:
1. Klingt ein Wort bekannt, aber der Satz ergibt keinen Sinn? → Wahrscheinlich ein falscher Freund.
2. Schau in dieser Liste nach.

💡 Merktrick: «Яка́ вродли́ва дружи́на!» ist ein Kompliment: „Was für eine schöne Ehefrau!“`,
ru:`🇺🇦 Русский и украинский – похожи, но не одинаковы

Многие обычные слова совсем другие:
спасибо → дя́кую · да → так · нет → ні · хорошо → до́бре
пожалуйста → будь ла́ска · сегодня → сього́дні · сейчас → за́раз
очень → ду́же · красивый → га́рний · большой → вели́кий
город → мі́сто · неделя → ти́ждень · работать → працюва́ти

⚠️ «Ложные друзья» – слова выглядят как русские, а значат другое:
• неді́ля = воскресенье (а не «неделя»!)
• мі́сяць = месяц И луна
• час = время (а час на часах – годи́на)
• дружи́на = жена
• чолові́к = мужчина, муж (а «человек» – люди́на)
• вродли́вий = красивый (а вовсе не «уродливый»!)
• ро́жа = мальва, цветок (а не некрасивое лицо)
• гарбу́з = тыква (а арбуз – каву́н)
• пита́ння = вопрос (а не «питание»)

Как действовать:
1. Слово кажется знакомым, но предложение получается странным? → Скорее всего, это ложный друг.
2. Проверь его по этому списку.

💡 Запомни: «Яка́ вродли́ва дружи́на!» – это комплимент: «Какая красивая жена!»`,
en:`🇺🇦 Russian and Ukrainian – similar, but not the same

Many everyday words are completely different:
спасибо → дя́кую · да → так · нет → ні · хорошо → до́бре
пожалуйста → будь ла́ска · сегодня → сього́дні · сейчас → за́раз
очень → ду́же · красивый → га́рний · большой → вели́кий
город → мі́сто · неделя → ти́ждень · работать → працюва́ти

⚠️ False friends – they look like Russian words but mean something else:
• неді́ля = Sunday (not "week"!)
• мі́сяць = month AND moon
• час = time (an hour is годи́на)
• дружи́на = wife
• чолові́к = man, husband (a human being is люди́на)
• вродли́вий = beautiful (not «уродливый» = ugly!)
• ро́жа = mallow, a flower (not an ugly face)
• гарбу́з = pumpkin (a watermelon is каву́н)
• пита́ння = question (not "food")

What to do:
1. A word sounds familiar but the sentence makes no sense? → It is probably a false friend.
2. Check it in this list.

💡 Trick: «Яка́ вродли́ва дружи́на!» is a compliment: "What a beautiful wife!"`},

/* ================= 8. FÄLLE + VOKATIV ================= */
ukCases:{
de:`🇺🇦 Die sieben Fälle (відмі́нки) und der Vokativ

Deutsch hat 4 Fälle, Russisch 6, Ukrainisch 7. Sechs kennst du aus dem Russischen – neu ist nur der siebte.

1. Називни́й (Nominativ) – хто? що? – ма́ма
2. Родови́й (Genitiv) – кого́? чого́? – мами
3. Дава́льний (Dativ) – кому́? чому́? – мамі
4. Знахі́дний (Akkusativ) – кого? що? – маму
5. Ору́дний (Instrumental) – ким? чим? – мамою
6. Місце́вий (Lokativ) – на ко́му? на чо́му? де? – у шко́лі
7. Кли́чний (Vokativ) – wenn du jemanden ansprichst oder rufst – ма́мо!

So bildest du den Vokativ:
• Endung -а → -о: мама → мамо · Мі́ла → Мі́ло · Мари́на → Мари́но
• männlich auf Konsonant → -е: Тиму́р → Тиму́ре · брат → бра́те · друг → дру́же
• einige → -у: та́то → та́ту · син → си́ну
• weiche Endung oder -й → -ю: бабу́ся → бабу́сю · Андрі́й → Андрі́ю
• Namen wie Алі́ bleiben gleich.

Beispiele: Привіт, Тимуре! · Дякую, мамо! · Тату, де ти?

❗ Typischer Fehler: «Привіт, Тимур!» wie im Russischen. Richtig: Привіт, Тимуре!

💡 Merktrick: Sprichst du jemanden AN, ändert sich das Wortende – bei Frauen meist -о, bei Männern meist -е.`,
ru:`🇺🇦 Семь падежей (відмі́нки) и звательный падеж

В немецком 4 падежа, в русском 6, в украинском 7. Шесть ты знаешь по русскому – новый только седьмой.

1. Називни́й (именительный, Nominativ) – хто? що? – ма́ма
2. Родови́й (родительный, Genitiv) – кого́? чого́? – мами
3. Дава́льний (дательный, Dativ) – кому́? чому́? – мамі
4. Знахі́дний (винительный, Akkusativ) – кого? що? – маму
5. Ору́дний (творительный) – ким? чим? – мамою
6. Місце́вий (предложный) – на ко́му? на чо́му? де? – у шко́лі
7. Кли́чний (звательный, Vokativ) – когда к кому-то обращаешься или зовёшь – ма́мо!

Как образовать звательный падеж:
• окончание -а → -о: мама → мамо · Мі́ла → Мі́ло · Мари́на → Мари́но
• мужской род на согласную → -е: Тиму́р → Тиму́ре · брат → бра́те · друг → дру́же
• некоторые слова → -у: та́то → та́ту · син → си́ну
• мягкое окончание или -й → -ю: бабу́ся → бабу́сю · Андрі́й → Андрі́ю
• имена вроде Алі́ не меняются.

Примеры: Привіт, Тимуре! · Дякую, мамо! · Тату, де ти?

❗ Частая ошибка: «Привіт, Тимур!» – как по-русски. Правильно: Привіт, Тимуре!
В русском от этого падежа остались только «Боже!» и «Господи!».

💡 Запомни: когда ОБРАЩАЕШЬСЯ к человеку, конец слова меняется: у женских имён чаще -о, у мужских чаще -е.`,
en:`🇺🇦 The seven cases (відмі́нки) and the vocative

German has 4 cases, Russian 6, Ukrainian 7. You know six from Russian – only the seventh is new.

1. Називни́й (nominative) – хто? що? – ма́ма
2. Родови́й (genitive) – кого́? чого́? – мами
3. Дава́льний (dative) – кому́? чому́? – мамі
4. Знахі́дний (accusative) – кого? що? – маму
5. Ору́дний (instrumental) – ким? чим? – мамою
6. Місце́вий (locative) – на ко́му? на чо́му? де? – у шко́лі
7. Кли́чний (vocative) – when you speak to or call somebody – ма́мо!

How to form the vocative:
• ending -а → -о: мама → мамо · Мі́ла → Мі́ло · Мари́на → Мари́но
• masculine ending in a consonant → -е: Тиму́р → Тиму́ре · брат → бра́те · друг → дру́же
• some words → -у: та́то → та́ту · син → си́ну
• soft ending or -й → -ю: бабу́ся → бабу́сю · Андрі́й → Андрі́ю
• names like Алі́ do not change.

Examples: Привіт, Тимуре! · Дякую, мамо! · Тату, де ти?

❗ Typical mistake: «Привіт, Тимур!» as in Russian. Correct: Привіт, Тимуре!

💡 Trick: when you speak TO somebody, the end of the word changes – women's names mostly get -о, men's names mostly -е.`},

/* ================= 9. TAGE, MONATE, JAHRESZEITEN ================= */
ukDays:{
de:`🇺🇦 Wochentage, Monate, Jahreszeiten

Wochentage (дні ти́жня):
понеді́лок (Mo) · вівто́рок (Di) · середа́ (Mi) · четве́р (Do) · п'я́тниця (Fr) · субо́та (Sa) · неді́ля (So)

Monate – slawische Namen aus der Natur, ganz anders als im Russischen:
1 сі́чень · 2 лю́тий (grimmiger Frost) · 3 бе́резень (Birke – бере́за)
4 кві́тень (Blumen – кві́ти) · 5 тра́вень (Gras – трава́) · 6 че́рвень
7 ли́пень (Linde – ли́па) · 8 се́рпень (Sichel – серп, Erntezeit) · 9 ве́ресень
10 жо́втень (gelbe Blätter – жо́втий) · 11 листопа́д (die Blätter fallen) · 12 гру́день

Jahreszeiten (по́ри ро́ку): весна́ · лі́то · о́сінь · зима́

Den Tag sagen:
• Яки́й сього́дні день? – Сьогодні понеділок. (Welcher Tag ist heute? – Heute ist Montag.)
• За́втра вівторок. (Morgen ist Dienstag.) · Учо́ра була́ неділя. (Gestern war Sonntag.)
день – Tag · ти́ждень – Woche · мі́сяць – Monat · рік – Jahr

❗ Typische Fehler:
• неділя = Sonntag, nicht „Woche“.
• листопад = November, nicht Oktober.
• субота schreibt man mit EINEM б.

💡 Merktrick: Schau aus dem Fenster! Blumen → квітень (April), Gras → травень (Mai), gelbe Blätter → жовтень (Oktober).`,
ru:`🇺🇦 Дни недели, месяцы, времена года

Дни недели (дні ти́жня):
понеді́лок (пн) · вівто́рок (вт) · середа́ (ср) · четве́р (чт) · п'я́тниця (пт) · субо́та (сб) · неді́ля (вс)

Месяцы – славянские названия из природы, совсем не как в русском:
1 сі́чень · 2 лю́тий (лютый мороз) · 3 бе́резень (берёза – бере́за)
4 кві́тень (цветы – кві́ти) · 5 тра́вень (трава́) · 6 че́рвень
7 ли́пень (липа – ли́па) · 8 се́рпень (серп, время жатвы) · 9 ве́ресень
10 жо́втень (жёлтые листья – жо́втий) · 11 листопа́д (листья падают) · 12 гру́день

Времена года (по́ри ро́ку): весна́ · лі́то · о́сінь · зима́

Как назвать день:
• Яки́й сього́дні день? – Сьогодні понеділок. (Какой сегодня день? – Сегодня понедельник.)
• За́втра вівторок. (Завтра вторник.) · Учо́ра була́ неділя. (Вчера было воскресенье.)
день – день · ти́ждень – неделя · мі́сяць – месяц · рік – год

❗ Частые ошибки:
• неділя = воскресенье, а не «неделя».
• листопад = ноябрь, а не октябрь.
• субота пишется с ОДНОЙ б.

💡 Запомни: посмотри в окно! Цветы → квітень (апрель), трава → травень (май), жёлтые листья → жовтень (октябрь).`,
en:`🇺🇦 Days of the week, months, seasons

Days of the week (дні ти́жня):
понеді́лок (Mon) · вівто́рок (Tue) · середа́ (Wed) · четве́р (Thu) · п'я́тниця (Fri) · субо́та (Sat) · неді́ля (Sun)

Months – Slavic names taken from nature, very different from Russian:
1 сі́чень · 2 лю́тий (fierce frost) · 3 бе́резень (birch – бере́за)
4 кві́тень (flowers – кві́ти) · 5 тра́вень (grass – трава́) · 6 че́рвень
7 ли́пень (lime tree – ли́па) · 8 се́рпень (sickle – серп, harvest time) · 9 ве́ресень
10 жо́втень (yellow leaves – жо́втий) · 11 листопа́д (the leaves fall) · 12 гру́день

Seasons (по́ри ро́ку): весна́ spring · лі́то summer · о́сінь autumn · зима́ winter

Saying the day:
• Яки́й сього́дні день? – Сьогодні понеділок. (What day is it today? – Today is Monday.)
• За́втра вівторок. (Tomorrow is Tuesday.) · Учо́ра була́ неділя. (Yesterday was Sunday.)
день – day · ти́ждень – week · мі́сяць – month · рік – year

❗ Typical mistakes:
• неділя = Sunday, not "week".
• листопад = November, not October.
• субота is written with ONE б.

💡 Trick: look out of the window! Flowers → квітень (April), grass → травень (May), yellow leaves → жовтень (October).`},

/* ================= 10. ALLTAGSWÖRTER ================= */
ukWords:{
de:`🇺🇦 Alltagswörter: Farben, Essen, Schule, Fragewörter

Farben (кольори́):
черво́ний rot · си́ній blau · жо́втий gelb · зеле́ний grün
чо́рний schwarz · бі́лий weiß · сі́рий grau · кори́чневий braun
Die Flagge der Ukraine ist синьо-жовтий: blau und gelb.

Essen (ї́жа):
хліб Brot · вода́ Wasser · молоко́ Milch · сир Käse · м'я́со Fleisch · ри́ба Fisch
я́блуко Apfel · цибу́ля Zwiebel · карто́пля Kartoffel · цу́кор Zucker · сік Saft

Schule (шко́ла):
уро́к Unterrichtsstunde · вчи́тель Lehrer · у́чень Schüler · кни́жка Buch
зо́шит Heft · ру́чка Kuli · оліве́ць Bleistift · до́шка Tafel · пере́рва Pause

Fragewörter:
що? was? · хто? wer? · де? wo? · коли́? wann? · чому́? warum? · як? wie?
Де Тимур? – У школі. · Хто це? – Це Міла. · Що це? – Це зошит.

Vergleich mit Russisch:
что → що · кто → хто · где → де · когда → коли · почему → чому · как → як
лук → цибуля · сахар → цукор · тетрадь → зошит · карандаш → олівець · красный → червоний

💡 Merktrick: «цукор» klingt fast wie „Zucker“ – die beiden Wörter sind verwandt!`,
ru:`🇺🇦 Слова на каждый день: цвета, еда, школа, вопросительные слова

Цвета (кольори́):
черво́ний красный · си́ній синий · жо́втий жёлтый · зеле́ний зелёный
чо́рний чёрный · бі́лий белый · сі́рий серый · кори́чневий коричневый
Флаг Украины синьо-жовтий: сине-жёлтый.

Еда (ї́жа):
хліб хлеб · вода́ вода · молоко́ молоко · сир сыр · м'я́со мясо · ри́ба рыба
я́блуко яблоко · цибу́ля лук · карто́пля картошка · цу́кор сахар · сік сок

Школа (шко́ла):
уро́к урок · вчи́тель учитель · у́чень ученик · кни́жка книга
зо́шит тетрадь · ру́чка ручка · оліве́ць карандаш · до́шка доска · пере́рва перемена

Вопросительные слова:
що? что? · хто? кто? · де? где? · коли́? когда? · чому́? почему? · як? как?
Де Тимур? – У школі. · Хто це? – Це Міла. · Що це? – Це зошит.

Самые непохожие на русские: лук → цибуля · сахар → цукор · тетрадь → зошит · карандаш → олівець · красный → червоний · перемена → перерва

❗ Осторожно: «коли» – это «когда», а не русское «коли» (если).

💡 Запомни: «цукор» звучит почти как немецкое «Zucker» – эти слова родственники!`,
en:`🇺🇦 Everyday words: colours, food, school, question words

Colours (кольори́):
черво́ний red · си́ній blue · жо́втий yellow · зеле́ний green
чо́рний black · бі́лий white · сі́рий grey · кори́чневий brown
The flag of Ukraine is синьо-жовтий: blue and yellow.

Food (ї́жа):
хліб bread · вода́ water · молоко́ milk · сир cheese · м'я́со meat · ри́ба fish
я́блуко apple · цибу́ля onion · карто́пля potato · цу́кор sugar · сік juice

School (шко́ла):
уро́к lesson · вчи́тель teacher · у́чень pupil · кни́жка book
зо́шит exercise book · ру́чка pen · оліве́ць pencil · до́шка board · пере́рва break

Question words:
що? what? · хто? who? · де? where? · коли́? when? · чому́? why? · як? how?
Де Тимур? – У школі. · Хто це? – Це Міла. · Що це? – Це зошит.

Compare with Russian:
что → що · кто → хто · где → де · когда → коли · почему → чому · как → як
лук → цибуля · сахар → цукор · тетрадь → зошит · карандаш → олівець · красный → червоний

💡 Trick: «цукор» sounds almost like German "Zucker" – the two words are related!`},

});

addLessons([
  // [key, grade, subject, title de, title ru, title en]
  ['ukAlphabet', 5, 'ukrainisch', 'Das ukrainische Alphabet', 'Украинский алфавит', 'The Ukrainian alphabet'],
  ['ukSounds',   5, 'ukrainisch', 'Aussprache: г, и, і, е, є, ї, щ', 'Произношение: г, и, і, е, є, ї, щ', 'Pronunciation: г, и, і, е, є, ї, щ'],
  ['ukGreet',    5, 'ukrainisch', 'Begrüßung und höfliche Wörter', 'Приветствия и вежливые слова', 'Greetings and polite words'],
  ['ukNumbers',  5, 'ukrainisch', 'Zahlen 0–20 und Zehner', 'Числа 0–20 и десятки', 'Numbers 0–20 and the tens'],
  ['ukFamily',   5, 'ukrainisch', 'Familie, Pronomen, „Мене звати …“', 'Семья, местоимения, «Мене звати …»', 'Family, pronouns, "Мене звати …"'],
  ['ukVerbs',    5, 'ukrainisch', 'Verben in der Gegenwart', 'Глаголы в настоящем времени', 'Verbs in the present tense'],
  ['ukFalse',    5, 'ukrainisch', 'Russisch ↔ Ukrainisch: falsche Freunde', 'Русский ↔ украинский: ложные друзья', 'Russian ↔ Ukrainian: false friends'],
  ['ukCases',    5, 'ukrainisch', 'Sieben Fälle und der Vokativ', 'Семь падежей и звательный падеж', 'Seven cases and the vocative'],
  ['ukDays',     5, 'ukrainisch', 'Wochentage, Monate, Jahreszeiten', 'Дни недели, месяцы, времена года', 'Days, months and seasons'],
  ['ukWords',    5, 'ukrainisch', 'Alltagswörter: Farben, Essen, Schule, Fragewörter', 'Слова на каждый день: цвета, еда, школа, вопросы', 'Everyday words: colours, food, school, questions'],
]);

addTests([

  /* ---------- 1. Alphabet ---------- */
  { id:'uk5-alphabet', grade:5, subject:'ukrainisch', icon:'🔤',
    title:{de:'Das ukrainische Alphabet', ru:'Украинский алфавит', en:'The Ukrainian alphabet'},
    desc:{de:'33 Buchstaben: Was ist neu, was fehlt?', ru:'33 буквы: что нового и чего нет?', en:'33 letters: what is new, what is missing?'},
    qs:[
    {t:'mc', q:'Wie viele Buchstaben hat das ukrainische Alphabet?', tr:{ru:'Сколько букв в украинском алфавите?',en:'How many letters does the Ukrainian alphabet have?'}, opts:['33','30','26','36'], a:0, h:'ukAlphabet', pts:1},
    {t:'mc', q:'Welchen Buchstaben gibt es im Ukrainischen, aber NICHT im Russischen?', tr:{ru:'Какая буква есть в украинском, но её НЕТ в русском?',en:'Which letter exists in Ukrainian but NOT in Russian?'}, opts:['ї','ы','э','ё'], a:0, h:'ukAlphabet', pts:1},
    {t:'mc', q:'Welchen Buchstaben gibt es im Ukrainischen NICHT?', tr:{ru:'Какой буквы НЕТ в украинском алфавите?',en:'Which letter does NOT exist in Ukrainian?'}, opts:['ы','і','є','ґ'], a:0, h:'ukAlphabet', pts:1},
    {t:'tf', q:'Richtig oder falsch? Im ukrainischen Alphabet gibt es das harte Zeichen «ъ».', tr:{ru:'Верно или неверно? В украинском алфавите есть твёрдый знак «ъ».',en:'True or false? The Ukrainian alphabet has the hard sign «ъ».'}, a:false, h:'ukAlphabet', pts:1},
    {t:'mc', q:'Was schreibt man im Ukrainischen dort, wo im Russischen «ъ» steht (объект → об…єкт)?', tr:{ru:'Что пишут в украинском там, где в русском стоит «ъ» (объект → об…єкт)?',en:'What does Ukrainian write where Russian has «ъ» (объект → об…єкт)?'}, opts:["einen Apostroph (')",'das Weichheitszeichen ь','den Buchstaben й','den Buchstaben ґ'], a:0, h:'ukAlphabet', pts:1},
    {t:'match', q:'Vier Buchstaben gibt es nur im Ukrainischen. Ordne jedem Buchstaben das Wort zu, in dem er vorkommt:', tr:{ru:'Четыре буквы есть только в украинском. Подбери к каждой букве слово, в котором она встречается:',en:'Four letters exist only in Ukrainian. Match each letter with the word that contains it:'}, pairs:[['і','кіт'],['ї','їжа'],['є','моє'],['ґ','ґудзик']], h:'ukAlphabet', pts:4},
    {t:'mc', q:'Wie schreibt man „Fleisch“ richtig auf Ukrainisch?', tr:{ru:'Как правильно написать «мясо» по-украински?',en:'How do you spell "meat" correctly in Ukrainian?'}, opts:["м'ясо",'мъясо','мьясо','мясо'], a:0, h:'ukAlphabet', pts:1},
    {t:'order', q:'Bringe die Buchstaben in die Reihenfolge des ukrainischen Alphabets:', tr:{ru:'Расставь буквы в порядке украинского алфавита:',en:'Put the letters in the order of the Ukrainian alphabet:'}, items:['Г','Ґ','Д','Е','Є'], h:'ukAlphabet', pts:2},
    {t:'tf', q:'Richtig oder falsch? «и» und «і» sind im Ukrainischen zwei verschiedene Buchstaben.', tr:{ru:'Верно или неверно? «и» и «і» в украинском – две разные буквы.',en:'True or false? «и» and «і» are two different letters in Ukrainian.'}, a:true, h:'ukAlphabet', pts:1},
    {t:'mc', q:'Wie schreibt man den Namen der Hauptstadt der Ukraine auf Ukrainisch?', tr:{ru:'Как пишется название столицы Украины по-украински?',en:'How is the name of the capital of Ukraine written in Ukrainian?'}, opts:['Київ','Киев','Кыив','Кіев'], a:0, h:'ukAlphabet', pts:1},
  ]},

  /* ---------- 2. Aussprache ---------- */
  { id:'uk5-sounds', grade:5, subject:'ukrainisch', icon:'🗣️',
    title:{de:'Aussprache', ru:'Произношение', en:'Pronunciation'},
    desc:{de:'г, ґ, и, і, е, є, ї, щ, в – und das о bleibt о', ru:'г, ґ, и, і, е, є, ї, щ, в – а «о» остаётся «о»', en:'г, ґ, и, і, е, є, ї, щ, в – and о stays о'},
    qs:[
    {t:'mc', q:'Wie spricht man das ukrainische «г» aus, zum Beispiel in «гора» (Berg)?', tr:{ru:'Как произносится украинская «г», например в слове «гора»?',en:'How is Ukrainian «г» pronounced, for example in «гора» (mountain)?'}, opts:['wie ein weiches h (fast wie in „Haus“)','wie g in „gut“','wie k in „Kind“','wie sch in „Schule“'], a:0, h:'ukSounds', pts:1},
    {t:'mc', q:'Welcher ukrainische Buchstabe klingt wie das russische «г» (deutsches g)?', tr:{ru:'Какая украинская буква звучит как русская «г» (немецкое g)?',en:'Which Ukrainian letter sounds like Russian «г» (a hard g)?'}, opts:['ґ','г','х','к'], a:0, h:'ukSounds', pts:1},
    {t:'mc', q:'Das ukrainische «и» (wie in «син» = Sohn) klingt ungefähr wie das russische …', tr:{ru:'Украинская «и» (как в «син» = сын) звучит примерно как русская …',en:'Ukrainian «и» (as in «син» = son) sounds roughly like Russian …'}, opts:['ы','и','е','ю'], a:0, h:'ukSounds', pts:1},
    {t:'mc', q:'Das ukrainische «і» (wie in «ліс» = Wald) klingt wie das russische …', tr:{ru:'Украинская «і» (как в «ліс» = лес) звучит как русская …',en:'Ukrainian «і» (as in «ліс» = forest) sounds like Russian …'}, opts:['и','ы','э','ё'], a:0, h:'ukSounds', pts:1},
    {t:'match', q:'Ordne jedem ukrainischen Buchstaben seine Aussprache zu:', tr:{ru:'Подбери к каждой украинской букве её произношение:',en:'Match each Ukrainian letter with its pronunciation:'}, pairs:[['є','„je“ (й + э)'],['ї','„ji“ (й + и)'],['щ','„schtsch“ (ш + ч)'],['е','wie russisches э']], h:'ukSounds', pts:4},
    {t:'tf', q:'Richtig oder falsch? Das ukrainische Wort «молоко» spricht man „малако“ aus – genau wie im Russischen.', tr:{ru:'Верно или неверно? Украинское слово «молоко» произносится «малако» – точно как в русском.',en:'True or false? The Ukrainian word «молоко» is pronounced "малако" – exactly as in Russian.'}, a:false, h:'ukSounds', pts:1},
    {t:'mc', q:'Wie klingt das «в» am Ende von «лев» (Löwe)?', tr:{ru:'Как звучит «в» в конце слова «лев»?',en:'How does «в» sound at the end of «лев» (lion)?'}, opts:['wie ein kurzes u (wie englisches w)','wie f','wie b','gar nicht – es ist stumm'], a:0, h:'ukSounds', pts:1},
    {t:'mc', q:'Wie spricht man das Wort «що» (was) aus?', tr:{ru:'Как произносится слово «що» (что)?',en:'How is the word «що» (what) pronounced?'}, opts:['„шчо“','„што“','„чо“','„щё“'], a:0, h:'ukSounds', pts:1},
    {t:'tf', q:'Richtig oder falsch? Der Buchstabe «ї» wird immer wie „ji“ gesprochen, zum Beispiel in «Україна».', tr:{ru:'Верно или неверно? Буква «ї» всегда читается как «йи», например в слове «Україна».',en:'True or false? The letter «ї» is always pronounced "yi", for example in «Україна».'}, a:true, h:'ukSounds', pts:1},
    {t:'mc', q:'Das ukrainische «е» macht den Konsonanten davor nicht weich. Wie klingt «день» (Tag)?', tr:{ru:'Украинская «е» не смягчает согласную перед собой. Как звучит «день»?',en:'Ukrainian «е» does not soften the consonant before it. How does «день» (day) sound?'}, opts:['„дэнь“ – mit hartem д','„дьень“ – mit weichem д wie im Russischen','„дінь“ – mit і'], a:0, h:'ukSounds', pts:1},
  ]},

  /* ---------- 3. Begrüßung ---------- */
  { id:'uk5-greet', grade:5, subject:'ukrainisch', icon:'👋',
    title:{de:'Begrüßung und höfliche Wörter', ru:'Приветствия и вежливые слова', en:'Greetings and polite words'},
    desc:{de:'Привіт, Дякую, Будь ласка, Як справи?', ru:'Привіт, Дякую, Будь ласка, Як справи?', en:'Привіт, Дякую, Будь ласка, Як справи?'},
    qs:[
    {t:'match', q:'Was bedeuten diese Wörter? Ordne zu:', tr:{ru:'Что значат эти слова? Соедини:',en:'What do these words mean? Match them:'}, pairs:[['Привіт!','Hallo!'],['Дякую!','Danke!'],['Будь ласка','Bitte'],['До побачення!','Auf Wiedersehen!']], h:'ukGreet', pts:4},
    {t:'mc', q:'Es ist 7 Uhr früh. Wie begrüßt du deine Mutter?', tr:{ru:'Семь часов утра. Как ты поздороваешься с мамой?',en:'It is 7 o\'clock in the morning. How do you greet your mum?'}, opts:['Доброго ранку!','На добраніч!','Добрий вечір!','До побачення!'], a:0, h:'ukGreet', pts:1},
    {t:'mc', q:'Jemand fragt dich etwas und du antwortest «Так». Was hast du gesagt?', tr:{ru:'Тебя о чём-то спросили, и ты ответил «Так». Что ты сказал?',en:'Somebody asks you something and you answer «Так». What did you say?'}, opts:['Ja','Nein','Vielleicht','Danke'], a:0, h:'ukGreet', pts:1},
    {t:'mc', q:'Was bedeutet «Ні»?', tr:{ru:'Что значит «Ні»?',en:'What does «Ні» mean?'}, opts:['Nein','Ja','Bitte','Hallo'], a:0, h:'ukGreet', pts:1},
    {t:'mc', q:'Jemand sagt zu dir: «Як справи?» Was möchte er wissen?', tr:{ru:'Тебе говорят: «Як справи?» Что хотят узнать?',en:'Somebody says to you: «Як справи?» What do they want to know?'}, opts:['wie es dir geht','wie du heißt','wie alt du bist','wo du wohnst'], a:0, h:'ukGreet', pts:1},
    {t:'mc', q:'Du bist deiner Schwester Mila auf den Fuß getreten. Was sagst du?', tr:{ru:'Ты наступил сестре Миле на ногу. Что ты скажешь?',en:'You have stepped on your sister Mila\'s foot. What do you say?'}, opts:['Вибач!','Дякую!','Привіт!','Так!'], a:0, h:'ukGreet', pts:1},
    {t:'tf', q:'Richtig oder falsch? «До побачення!» sagt man zur Begrüßung, wenn man jemanden trifft.', tr:{ru:'Верно или неверно? «До побачення!» говорят при встрече, когда здороваются.',en:'True or false? You say «До побачення!» as a greeting when you meet somebody.'}, a:false, h:'ukGreet', pts:1},
    {t:'order', q:'Ordne die Grüße nach der Tageszeit – vom Morgen bis zur Nacht:', tr:{ru:'Расставь приветствия по времени суток – от утра до ночи:',en:'Put the greetings in order of the time of day – from morning to night:'}, items:['Доброго ранку!','Добрий день!','Добрий вечір!','На добраніч!'], h:'ukGreet', pts:2},
    {t:'mc', q:'Was bedeutet «Перепрошую»?', tr:{ru:'Что значит «Перепрошую»?',en:'What does «Перепрошую» mean?'}, opts:['Entschuldigung','Guten Appetit','Herzlichen Glückwunsch','Gute Nacht'], a:0, h:'ukGreet', pts:1},
    {t:'mc', q:'Mama gibt dir ein Glas Wasser und du sagst «Дякую!». Was antwortet sie?', tr:{ru:'Мама даёт тебе стакан воды, и ты говоришь «Дякую!». Что она ответит?',en:'Mum gives you a glass of water and you say «Дякую!». What does she answer?'}, opts:['Будь ласка!','Привіт!','Вибач!','Як справи?'], a:0, h:'ukGreet', pts:1},
  ]},

  /* ---------- 4. Zahlen ---------- */
  { id:'uk5-numbers', grade:5, subject:'ukrainisch', icon:'🔢',
    title:{de:'Zahlen 0–20 und Zehner', ru:'Числа 0–20 и десятки', en:'Numbers 0–20 and the tens'},
    desc:{de:'один, два, три … двадцять, сорок, сто', ru:'один, два, три … двадцять, сорок, сто', en:'один, два, три … двадцять, сорок, сто'},
    qs:[
    {t:'num', q:'Welche Zahl ist «сім»? Schreibe sie mit Ziffern.', tr:{ru:'Какое это число – «сім»? Напиши его цифрами.',en:'Which number is «сім»? Write it in digits.'}, a:7, h:'ukNumbers', pts:1},
    {t:'num', q:'Welche Zahl ist «дванадцять»? Schreibe sie mit Ziffern.', tr:{ru:'Какое это число – «дванадцять»? Напиши его цифрами.',en:'Which number is «дванадцять»? Write it in digits.'}, a:12, h:'ukNumbers', pts:1},
    {t:'mc', q:'Wie heißt die Zahl 5 auf Ukrainisch?', tr:{ru:'Как по-украински число 5?',en:'What is the number 5 in Ukrainian?'}, opts:["п'ять",'шість',"дев'ять",'десять'], a:0, h:'ukNumbers', pts:1},
    {t:'match', q:'Ordne jedem Zahlwort die richtige Zahl zu:', tr:{ru:'Подбери к каждому слову правильное число:',en:'Match each number word with the right number:'}, pairs:[['нуль','0'],['чотири','4'],['шість','6'],['вісім','8'],["дев'ять",'9']], h:'ukNumbers', pts:5},
    {t:'order', q:'Ordne die Zahlen von der kleinsten zur größten:', tr:{ru:'Расставь числа от самого маленького к самому большому:',en:'Put the numbers in order from the smallest to the biggest:'}, items:['один','три','сім','десять','двадцять'], h:'ukNumbers', pts:2},
    {t:'mc', q:'Wie heißt die Zahl 40 auf Ukrainisch?', tr:{ru:'Как по-украински число 40?',en:'What is the number 40 in Ukrainian?'}, opts:['сорок','чотирнадцять','чотири','тридцять'], a:0, h:'ukNumbers', pts:1},
    {t:'num', q:"Welche Zahl ist «п'ятдесят»? Schreibe sie mit Ziffern.", tr:{ru:"Какое это число – «п'ятдесят»? Напиши его цифрами.",en:"Which number is «п'ятдесят»? Write it in digits."}, a:50, h:'ukNumbers', pts:1},
    {t:'mc', q:"Welche Zahl ist «дев'яносто»?", tr:{ru:"Какое это число – «дев'яносто»?",en:"Which number is «дев'яносто»?"}, opts:['90','19','9','900'], a:0, h:'ukNumbers', pts:1},
    {t:'mc', q:'Rechne: два + три = ?', tr:{ru:'Посчитай: два + три = ?',en:'Work it out: два + три = ?'}, opts:["п'ять",'шість','чотири','сім'], a:0, h:'ukNumbers', pts:1},
    {t:'text', q:'Schreibe die Zahl «вісімнадцять» als deutsches Zahlwort (ein Wort):', tr:{ru:'Напиши число «вісімнадцять» немецким словом (одно слово):',en:'Write the number «вісімнадцять» as a German number word (one word):'}, a:['achtzehn','18'], h:'ukNumbers', pts:1},
  ]},

  /* ---------- 5. Familie ---------- */
  { id:'uk5-family', grade:5, subject:'ukrainisch', icon:'👨‍👩‍👧‍👦',
    title:{de:'Familie und Pronomen', ru:'Семья и местоимения', en:'Family and pronouns'},
    desc:{de:'мама, тато, я, ти, він … und мій / моя / моє', ru:'мама, тато, я, ти, він … и мій / моя / моє', en:'мама, тато, я, ти, він … and мій / моя / моє'},
    qs:[
    {t:'match', q:'Wer ist das? Ordne zu:', tr:{ru:'Кто это? Соедини:',en:'Who is it? Match them:'}, pairs:[['мама','Mama'],['тато','Papa'],['брат','Bruder'],['сестра','Schwester'],['бабуся','Oma']], h:'ukFamily', pts:5},
    {t:'mc', q:'Wie heißt „Eltern“ auf Ukrainisch?', tr:{ru:'Как по-украински «родители»?',en:'What is "parents" in Ukrainian?'}, opts:['батьки','діти','брати','бабусі'], a:0, h:'ukFamily', pts:1},
    {t:'match', q:'Ordne die Pronomen zu:', tr:{ru:'Соедини местоимения:',en:'Match the pronouns:'}, pairs:[['я','ich'],['ти','du'],['він','er'],['вона','sie (eine Frau)'],['вони','sie (mehrere)']], h:'ukFamily', pts:5},
    {t:'mc', q:'Wie stellst du dich auf Ukrainisch vor?', tr:{ru:'Как ты представишься по-украински?',en:'How do you introduce yourself in Ukrainian?'}, opts:['Мене звати Тимур.','Меня зовут Тимур.','Я звати Тимур.','Мій звати Тимур.'], a:0, h:'ukFamily', pts:1},
    {t:'mc', q:'Setze das richtige Wort ein: «Це ___ сестра Міла.»', tr:{ru:'Вставь нужное слово: «Це ___ сестра Міла.»',en:'Fill in the right word: «Це ___ сестра Міла.»'}, opts:['моя','мій','моє'], a:0, h:'ukFamily', pts:1},
    {t:'mc', q:'Setze das richtige Wort ein: «Це ___ тато Алі.»', tr:{ru:'Вставь нужное слово: «Це ___ тато Алі.»',en:'Fill in the right word: «Це ___ тато Алі.»'}, opts:['мій','моя','моє'], a:0, h:'ukFamily', pts:1},
    {t:'mc', q:"Setze das richtige Wort ein: «___ ім'я – Тимур.»", tr:{ru:"Вставь нужное слово: «___ ім'я – Тимур.»",en:"Fill in the right word: «___ ім'я – Тимур.»"}, opts:['Моє','Мій','Моя'], a:0, h:'ukFamily', pts:1},
    {t:'tf', q:'Richtig oder falsch? Das ukrainische «ми» bedeutet „wir“.', tr:{ru:'Верно или неверно? Украинское «ми» значит «мы».',en:'True or false? Ukrainian «ми» means "we".'}, a:true, h:'ukFamily', pts:1},
    {t:'mc', q:'Was bedeutet das ukrainische Wort «родина»?', tr:{ru:'Что значит украинское слово «родина»?',en:'What does the Ukrainian word «родина» mean?'}, opts:['Familie','Heimat','Geburtstag','Nachbar'], a:0, h:'ukFamily', pts:1},
    {t:'order', q:'Bilde den Satz „Das ist meine Schwester Mila.“:', tr:{ru:'Составь предложение «Это моя сестра Мила.»:',en:'Build the sentence "This is my sister Mila.":'}, items:['Це','моя','сестра','Міла.'], h:'ukFamily', pts:2},
  ]},

  /* ---------- 6. Verben ---------- */
  { id:'uk5-verbs', grade:5, subject:'ukrainisch', icon:'🏃',
    title:{de:'Verben in der Gegenwart', ru:'Глаголы в настоящем времени', en:'Verbs in the present tense'},
    desc:{de:'читати, говорити, жити, любити, робити – und бути', ru:'читати, говорити, жити, любити, робити – и бути', en:'читати, говорити, жити, любити, робити – and бути'},
    qs:[
    {t:'mc', q:'Setze die richtige Form von «читати» ein: «Я ___ книжку.»', tr:{ru:'Вставь правильную форму глагола «читати»: «Я ___ книжку.»',en:'Fill in the right form of «читати»: «Я ___ книжку.»'}, opts:['читаю','читаєш','читає','читають'], a:0, h:'ukVerbs', pts:1},
    {t:'mc', q:'Setze die richtige Form von «говорити» ein: «Ти ___ українською?»', tr:{ru:'Вставь правильную форму глагола «говорити»: «Ти ___ українською?»',en:'Fill in the right form of «говорити»: «Ти ___ українською?»'}, opts:['говориш','говорю','говорить','говорять'], a:0, h:'ukVerbs', pts:1},
    {t:'mc', q:'Setze die richtige Form von «жити» ein: «Ми ___ в Німеччині.»', tr:{ru:'Вставь правильную форму глагола «жити»: «Ми ___ в Німеччині.»',en:'Fill in the right form of «жити»: «Ми ___ в Німеччині.»'}, opts:['живемо','живу','живуть','живеш'], a:0, h:'ukVerbs', pts:1},
    {t:'match', q:'Das Verb «любити» (lieben): Ordne jedem Pronomen die richtige Form zu.', tr:{ru:'Глагол «любити» (любить): подбери к каждому местоимению правильную форму.',en:'The verb «любити» (to love): match each pronoun with the right form.'}, pairs:[['я','люблю'],['ти','любиш'],['ми','любимо'],['вони','люблять']], h:'ukVerbs', pts:4},
    {t:'tf', q:'Richtig oder falsch? Im Ukrainischen schreibt man «ти читаєш» – ohne «ь» am Ende.', tr:{ru:'Верно или неверно? По-украински пишут «ти читаєш» – без «ь» на конце.',en:'True or false? In Ukrainian you write «ти читаєш» – without «ь» at the end.'}, a:true, h:'ukVerbs', pts:1},
    {t:'mc', q:'Welche Form von «робити» (machen) passt zu «вони»?', tr:{ru:'Какая форма глагола «робити» (делать) подходит к «вони»?',en:'Which form of «робити» (to do) goes with «вони»?'}, opts:['роблять','робить','робимо','робиш'], a:0, h:'ukVerbs', pts:1},
    {t:'mc', q:'Welche Form hat «бути» (sein) in der Gegenwart – für alle Personen gleich?', tr:{ru:'Какая форма у глагола «бути» (быть) в настоящем времени – одна для всех лиц?',en:'Which form does «бути» (to be) have in the present tense – the same for all persons?'}, opts:['є','ї','буду','був'], a:0, h:'ukVerbs', pts:1},
    {t:'mc', q:'Setze die richtige Form von «любити» ein: «Мама ___ борщ.»', tr:{ru:'Вставь правильную форму глагола «любити»: «Мама ___ борщ.»',en:'Fill in the right form of «любити»: «Мама ___ борщ.»'}, opts:['любить','люблю','любиш','люблять'], a:0, h:'ukVerbs', pts:1},
    {t:'order', q:'Bilde den Satz „Ich wohne in Deutschland.“:', tr:{ru:'Составь предложение «Я живу в Германии.»:',en:'Build the sentence "I live in Germany.":'}, items:['Я','живу','в','Німеччині.'], h:'ukVerbs', pts:2},
    {t:'mc', q:'Was bedeutet die Frage «Що ти робиш?»', tr:{ru:'Что значит вопрос «Що ти робиш?»',en:'What does the question «Що ти робиш?» mean?'}, opts:['Was machst du?','Wo wohnst du?','Wie heißt du?','Wen liebst du?'], a:0, h:'ukVerbs', pts:1},
  ]},

  /* ---------- 7. Russisch ↔ Ukrainisch ---------- */
  { id:'uk5-false', grade:5, subject:'ukrainisch', icon:'🪤',
    title:{de:'Russisch ↔ Ukrainisch: falsche Freunde', ru:'Русский ↔ украинский: ложные друзья', en:'Russian ↔ Ukrainian: false friends'},
    desc:{de:'Wörter, die anders sind – und Wörter, die dich reinlegen', ru:'Слова, которые отличаются, – и слова-обманщики', en:'Words that differ – and words that trick you'},
    qs:[
    {t:'match', q:'Russisch → Ukrainisch. Ordne jedem russischen Wort das ukrainische zu:', tr:{ru:'Русский → украинский. Подбери к каждому русскому слову украинское:',en:'Russian → Ukrainian. Match each Russian word with the Ukrainian one:'}, pairs:[['спасибо','дякую'],['да','так'],['хорошо','добре'],['сегодня','сьогодні'],['очень','дуже']], h:'ukFalse', pts:5},
    {t:'mc', q:'Was bedeutet das ukrainische Wort «неділя»?', tr:{ru:'Что значит украинское слово «неділя»?',en:'What does the Ukrainian word «неділя» mean?'}, opts:['Sonntag','Woche','Montag','Ferien'], a:0, h:'ukFalse', pts:1},
    {t:'mc', q:'Wie heißt „Woche“ auf Ukrainisch?', tr:{ru:'Как по-украински «неделя» (7 дней)?',en:'What is "week" in Ukrainian?'}, opts:['тиждень','неділя','місяць','година'], a:0, h:'ukFalse', pts:1},
    {t:'mc', q:'Was bedeutet das ukrainische Wort «час»?', tr:{ru:'Что значит украинское слово «час»?',en:'What does the Ukrainian word «час» mean?'}, opts:['Zeit','Stunde','Minute','Tag'], a:0, h:'ukFalse', pts:1},
    {t:'mc', q:'Papa Ali sagt: «Марина – моя дружина.» Was bedeutet «дружина»?', tr:{ru:'Папа Али говорит: «Марина – моя дружина.» Что значит «дружина»?',en:'Dad Ali says: «Марина – моя дружина.» What does «дружина» mean?'}, opts:['Ehefrau','Freundin','Schwester','Tante'], a:0, h:'ukFalse', pts:1},
    {t:'tf', q:'Richtig oder falsch? «вродливий» bedeutet im Ukrainischen „hässlich“ – wie das russische «уродливый».', tr:{ru:'Верно или неверно? «вродливий» по-украински значит «некрасивый» – как русское «уродливый».',en:'True or false? In Ukrainian «вродливий» means "ugly" – like Russian «уродливый».'}, a:false, h:'ukFalse', pts:1},
    {t:'mc', q:'Was ist «рожа» im Ukrainischen?', tr:{ru:'Что такое «рожа» в украинском языке?',en:'What is «рожа» in Ukrainian?'}, opts:['eine Blume (Malve)','ein hässliches Gesicht','ein Getreide','ein Tier'], a:0, h:'ukFalse', pts:1},
    {t:'mc', q:'Was bedeutet das ukrainische Wort «місто»?', tr:{ru:'Что значит украинское слово «місто»?',en:'What does the Ukrainian word «місто» mean?'}, opts:['Stadt','Platz / Ort','Monat','Brücke'], a:0, h:'ukFalse', pts:1},
    {t:'mc', q:'Oma sagt: «Це гарбуз.» Was zeigt sie dir?', tr:{ru:'Бабушка говорит: «Це гарбуз.» Что она тебе показывает?',en:'Grandma says: «Це гарбуз.» What is she showing you?'}, opts:['einen Kürbis','eine Wassermelone','eine Gurke','eine Birne'], a:0, h:'ukFalse', pts:1},
    {t:'match', q:'Vorsicht, falsche Freunde! Ordne jedem ukrainischen Wort die richtige Bedeutung zu:', tr:{ru:'Осторожно, ложные друзья! Подбери к каждому украинскому слову правильное значение:',en:'Careful, false friends! Match each Ukrainian word with its real meaning:'}, pairs:[['місяць','Monat / Mond'],['година','Stunde'],['чоловік','Mann / Ehemann'],['питання','Frage']], h:'ukFalse', pts:4},
  ]},

  /* ---------- 8. Fälle + Vokativ ---------- */
  { id:'uk5-cases', grade:5, subject:'ukrainisch', icon:'📣',
    title:{de:'Sieben Fälle und der Vokativ', ru:'Семь падежей и звательный падеж', en:'Seven cases and the vocative'},
    desc:{de:'Мамо! Тату! Тимуре! – so spricht man Leute an', ru:'Мамо! Тату! Тимуре! – так обращаются к людям', en:'Мамо! Тату! Тимуре! – how to address people'},
    qs:[
    {t:'mc', q:'Wie viele Fälle (відмінки) hat das Ukrainische?', tr:{ru:'Сколько падежей (відмінків) в украинском языке?',en:'How many cases (відмінки) does Ukrainian have?'}, opts:['7','6','4','5'], a:0, h:'ukCases', pts:1},
    {t:'mc', q:'Welchen Fall gibt es im Ukrainischen, aber im heutigen Russischen nicht mehr?', tr:{ru:'Какой падеж есть в украинском, а в современном русском его уже нет?',en:'Which case exists in Ukrainian but no longer in modern Russian?'}, opts:['Кличний (Vokativ)','Родовий (Genitiv)','Давальний (Dativ)','Орудний (Instrumental)'], a:0, h:'ukCases', pts:1},
    {t:'mc', q:'Wie lautet der Vokativ (Кличний відмінок) von «мама»?', tr:{ru:'Как будет звательный падеж (Кличний відмінок) от слова «мама»?',en:'What is the vocative (Кличний відмінок) of «мама»?'}, opts:['мамо','маму','мамі','мами'], a:0, h:'ukCases', pts:1},
    {t:'mc', q:'Wie lautet der Vokativ von «тато»?', tr:{ru:'Как будет звательный падеж от слова «тато»?',en:'What is the vocative of «тато»?'}, opts:['тату','тата','татом','татові'], a:0, h:'ukCases', pts:1},
    {t:'match', q:'Du sprichst diese Personen an. Ordne die Vokativform zu:', tr:{ru:'Ты обращаешься к этим людям. Подбери форму звательного падежа:',en:'You are speaking to these people. Match the vocative form:'}, pairs:[['Тимур','Тимуре'],['Міла','Міло'],['Марина','Марино'],['брат','брате'],['друг','друже']], h:'ukCases', pts:5},
    {t:'match', q:'Ordne jedem Fall seine Fragen zu:', tr:{ru:'Подбери к каждому падежу его вопросы:',en:'Match each case with its questions:'}, pairs:[['Називний','хто? що?'],['Родовий','кого? чого?'],['Давальний','кому? чому?'],['Орудний','ким? чим?']], h:'ukCases', pts:4},
    {t:'tf', q:'Richtig oder falsch? Den Vokativ benutzt man, wenn man jemanden direkt anspricht oder ruft.', tr:{ru:'Верно или неверно? Звательный падеж нужен, когда к кому-то прямо обращаются или кого-то зовут.',en:'True or false? The vocative is used when you speak to somebody directly or call them.'}, a:true, h:'ukCases', pts:1},
    {t:'mc', q:'«Я бачу маму.» (Ich sehe Mama.) In welchem Fall steht «маму»?', tr:{ru:'«Я бачу маму.» (Я вижу маму.) В каком падеже стоит «маму»?',en:'«Я бачу маму.» (I see mum.) Which case is «маму»?'}, opts:['Знахідний (Akkusativ)','Називний (Nominativ)','Орудний (Instrumental)','Кличний (Vokativ)'], a:0, h:'ukCases', pts:1},
    {t:'mc', q:'Setze die richtige Form ein: «Привіт, ___!» (Тимур)', tr:{ru:'Вставь правильную форму: «Привіт, ___!» (Тимур)',en:'Fill in the right form: «Привіт, ___!» (Тимур)'}, opts:['Тимуре','Тимура','Тимуром','Тимуру'], a:0, h:'ukCases', pts:1},
    {t:'mc', q:'«Я йду з мамою.» (Ich gehe mit Mama.) In welchem Fall steht «мамою»?', tr:{ru:'«Я йду з мамою.» (Я иду с мамой.) В каком падеже стоит «мамою»?',en:'«Я йду з мамою.» (I am going with mum.) Which case is «мамою»?'}, opts:['Орудний (Instrumental) – ким? чим?','Давальний (Dativ) – кому? чому?','Родовий (Genitiv) – кого? чого?','Називний (Nominativ) – хто? що?'], a:0, h:'ukCases', pts:1},
  ]},

  /* ---------- 9. Tage, Monate, Jahreszeiten ---------- */
  { id:'uk5-days', grade:5, subject:'ukrainisch', icon:'📅',
    title:{de:'Wochentage, Monate, Jahreszeiten', ru:'Дни недели, месяцы, времена года', en:'Days, months and seasons'},
    desc:{de:'понеділок … неділя, січень … грудень', ru:'понеділок … неділя, січень … грудень', en:'понеділок … неділя, січень … грудень'},
    qs:[
    {t:'order', q:'Bringe die Schultage in die richtige Reihenfolge – Montag zuerst:', tr:{ru:'Расставь школьные дни по порядку – сначала понедельник:',en:'Put the school days in the right order – Monday first:'}, items:['понеділок','вівторок','середа','четвер',"п'ятниця"], h:'ukDays', pts:2},
    {t:'mc', q:'Welcher Tag ist «субота»?', tr:{ru:'Какой это день – «субота»?',en:'Which day is «субота»?'}, opts:['Samstag','Sonntag','Freitag','Mittwoch'], a:0, h:'ukDays', pts:1},
    {t:'match', q:'Ordne jedem ukrainischen Monat den deutschen Namen zu:', tr:{ru:'Подбери к каждому украинскому месяцу немецкое название:',en:'Match each Ukrainian month with its German name:'}, pairs:[['січень','Januar'],['лютий','Februar'],['квітень','April'],['серпень','August'],['грудень','Dezember']], h:'ukDays', pts:5},
    {t:'mc', q:'Welcher Monat ist «листопад»?', tr:{ru:'Какой это месяц – «листопад»?',en:'Which month is «листопад»?'}, opts:['November','Oktober','September','Dezember'], a:0, h:'ukDays', pts:1},
    {t:'match', q:'Ordne die Jahreszeiten zu:', tr:{ru:'Соедини времена года:',en:'Match the seasons:'}, pairs:[['весна','Frühling'],['літо','Sommer'],['осінь','Herbst'],['зима','Winter']], h:'ukDays', pts:4},
    {t:'mc', q:'Ergänze: «Сьогодні понеділок. Завтра ___.»', tr:{ru:'Дополни: «Сьогодні понеділок. Завтра ___.»',en:'Complete: «Сьогодні понеділок. Завтра ___.»'}, opts:['вівторок','неділя','середа','субота'], a:0, h:'ukDays', pts:1},
    {t:'mc', q:'Der Monat «жовтень» (Oktober) hat seinen Namen von …', tr:{ru:'Месяц «жовтень» (октябрь) получил своё название от …',en:'The month «жовтень» (October) takes its name from …'}, opts:['den gelben Blättern','dem ersten Schnee','den Blumen','dem Gras'], a:0, h:'ukDays', pts:1},
    {t:'tf', q:'Richtig oder falsch? «травень» ist der Mai – der Name kommt von «трава» (Gras).', tr:{ru:'Верно или неверно? «травень» – это май, название происходит от слова «трава».',en:'True or false? «травень» is May – the name comes from «трава» (grass).'}, a:true, h:'ukDays', pts:1},
    {t:'order', q:'Bringe die Monate von September bis Dezember in die richtige Reihenfolge:', tr:{ru:'Расставь месяцы с сентября по декабрь в правильном порядке:',en:'Put the months from September to December in the right order:'}, items:['вересень','жовтень','листопад','грудень'], h:'ukDays', pts:2},
    {t:'mc', q:'Was bedeutet die Frage «Який сьогодні день?»', tr:{ru:'Что значит вопрос «Який сьогодні день?»',en:'What does the question «Який сьогодні день?» mean?'}, opts:['Welcher Tag ist heute?','Wie spät ist es?','Wie ist das Wetter heute?','Welcher Monat ist jetzt?'], a:0, h:'ukDays', pts:1},
  ]},

  /* ---------- 10. Alltagswörter ---------- */
  { id:'uk5-words', grade:5, subject:'ukrainisch', icon:'🎒',
    title:{de:'Alltagswörter', ru:'Слова на каждый день', en:'Everyday words'},
    desc:{de:'Farben, Essen, Schule und Fragewörter', ru:'Цвета, еда, школа и вопросительные слова', en:'Colours, food, school and question words'},
    qs:[
    {t:'match', q:'Ordne die Farben zu:', tr:{ru:'Соедини цвета:',en:'Match the colours:'}, pairs:[['червоний','rot'],['зелений','grün'],['жовтий','gelb'],['чорний','schwarz'],['білий','weiß']], h:'ukWords', pts:5},
    {t:'mc', q:'Welche zwei Farben hat die Flagge der Ukraine?', tr:{ru:'Какие два цвета на флаге Украины?',en:'Which two colours are on the flag of Ukraine?'}, opts:['синій і жовтий','червоний і білий','зелений і чорний','білий і синій'], a:0, h:'ukWords', pts:1},
    {t:'match', q:'Was ist das zum Essen? Ordne zu:', tr:{ru:'Что это за еда? Соедини:',en:'What food is it? Match them:'}, pairs:[['хліб','Brot'],['яблуко','Apfel'],['цибуля','Zwiebel'],['цукор','Zucker'],['сир','Käse']], h:'ukWords', pts:5},
    {t:'match', q:'Ordne die Fragewörter zu:', tr:{ru:'Соедини вопросительные слова:',en:'Match the question words:'}, pairs:[['що?','was?'],['хто?','wer?'],['де?','wo?'],['коли?','wann?'],['чому?','warum?']], h:'ukWords', pts:5},
    {t:'mc', q:'Was ist «олівець»?', tr:{ru:'Что такое «олівець»?',en:'What is «олівець»?'}, opts:['ein Bleistift','ein Heft','ein Radiergummi','ein Lineal'], a:0, h:'ukWords', pts:1},
    {t:'mc', q:'Was ist «зошит»?', tr:{ru:'Что такое «зошит»?',en:'What is «зошит»?'}, opts:['ein Heft','ein Buch','ein Stift','eine Tafel'], a:0, h:'ukWords', pts:1},
    {t:'mc', q:'Welche Frage passt zur Antwort «У школі.»?', tr:{ru:'Какой вопрос подходит к ответу «У школі.»?',en:'Which question fits the answer «У школі.»?'}, opts:['Де Тимур?','Хто це?','Що це?','Як справи?'], a:0, h:'ukWords', pts:1},
    {t:'tf', q:'Richtig oder falsch? Das ukrainische Fragewort «як?» bedeutet „wie?“.', tr:{ru:'Верно или неверно? Украинское вопросительное слово «як?» значит «как?».',en:'True or false? The Ukrainian question word «як?» means "how?".'}, a:true, h:'ukWords', pts:1},
    {t:'mc', q:'Was ist «перерва» in der Schule?', tr:{ru:'Что такое «перерва» в школе?',en:'What is «перерва» at school?'}, opts:['die Pause','die Klassenarbeit','die Hausaufgabe','der Stundenplan'], a:0, h:'ukWords', pts:1},
    {t:'text', q:'Wie heißt «молоко» auf Deutsch? Schreibe ein Wort.', tr:{ru:'Как будет «молоко» по-немецки? Напиши одно слово.',en:'What is «молоко» in German? Write one word.'}, a:['Milch','die Milch'], h:'ukWords', pts:1},
  ]},

  /* ---------- 11. Gemischte Wiederholung ---------- */
  { id:'uk5-mix', grade:5, subject:'ukrainisch', icon:'🇺🇦',
    title:{de:'Ukrainisch: großer Mix', ru:'Украинский: большой микс', en:'Ukrainian: big mix'},
    desc:{de:'Wiederholung aus allen zehn Lektionen', ru:'Повторение всех десяти уроков', en:'Review of all ten lessons'},
    qs:[
    {t:'mc', q:'In welchem Wort steht ein Buchstabe, den es im Russischen nicht gibt?', tr:{ru:'В каком слове есть буква, которой нет в русском?',en:'Which word contains a letter that does not exist in Russian?'}, opts:['Україна','молоко','школа','мама'], a:0, h:'ukAlphabet', pts:1},
    {t:'mc', q:'Mit welchem Laut beginnt das ukrainische Wort «голос» (Stimme)?', tr:{ru:'С какого звука начинается украинское слово «голос»?',en:'Which sound does the Ukrainian word «голос» (voice) begin with?'}, opts:['mit einem weichen h','mit einem g wie in „gut“','mit einem k','mit einem sch'], a:0, h:'ukSounds', pts:1},
    {t:'tf', q:'Richtig oder falsch? Ein unbetontes «о» bleibt im Ukrainischen ein «о»: «вода» klingt „wo-da“, nicht „ва-да“.', tr:{ru:'Верно или неверно? Безударное «о» в украинском остаётся «о»: «вода» звучит «во-да», а не «ва-да».',en:'True or false? An unstressed «о» stays «о» in Ukrainian: «вода» sounds "vo-da", not "va-da".'}, a:true, h:'ukSounds', pts:1},
    {t:'mc', q:'Wie sagt man „Danke“ auf Ukrainisch?', tr:{ru:'Как по-украински «спасибо»?',en:'How do you say "thank you" in Ukrainian?'}, opts:['Дякую','Будь ласка','Привіт','Вибач'], a:0, h:'ukGreet', pts:1},
    {t:'num', q:'Welche Zahl ist «шістнадцять»? Schreibe sie mit Ziffern.', tr:{ru:'Какое это число – «шістнадцять»? Напиши его цифрами.',en:'Which number is «шістнадцять»? Write it in digits.'}, a:16, h:'ukNumbers', pts:1},
    {t:'order', q:'Ordne die Zehner von der kleinsten zur größten Zahl:', tr:{ru:'Расставь десятки от самого маленького числа к самому большому:',en:'Put the tens in order from the smallest to the biggest:'}, items:['десять','двадцять','тридцять','сорок',"п'ятдесят"], h:'ukNumbers', pts:2},
    {t:'mc', q:'Setze das richtige Wort ein: «Це ___ мама Марина.»', tr:{ru:'Вставь нужное слово: «Це ___ мама Марина.»',en:'Fill in the right word: «Це ___ мама Марина.»'}, opts:['моя','мій','моє'], a:0, h:'ukFamily', pts:1},
    {t:'mc', q:'Setze die richtige Form von «читати» ein: «Міла ___ книжку.»', tr:{ru:'Вставь правильную форму глагола «читати»: «Міла ___ книжку.»',en:'Fill in the right form of «читати»: «Міла ___ книжку.»'}, opts:['читає','читаю','читаєш','читають'], a:0, h:'ukVerbs', pts:1},
    {t:'mc', q:'Was bedeutet der Satz «Сьогодні неділя.»?', tr:{ru:'Что значит предложение «Сьогодні неділя.»?',en:'What does the sentence «Сьогодні неділя.» mean?'}, opts:['Heute ist Sonntag.','Heute beginnt die Woche.','Heute ist Montag.','Heute ist ein Feiertag.'], a:0, h:'ukFalse', pts:1},
    {t:'mc', q:'Du begrüßt deine Mutter. Setze die richtige Form ein: «Добрий день, ___!» (мама)', tr:{ru:'Ты здороваешься с мамой. Вставь правильную форму: «Добрий день, ___!» (мама)',en:'You greet your mum. Fill in the right form: «Добрий день, ___!» (мама)'}, opts:['мамо','маму','мамі','мамою'], a:0, h:'ukCases', pts:1},
    {t:'mc', q:'Welcher Monat kommt direkt nach «січень»?', tr:{ru:'Какой месяц идёт сразу после «січень»?',en:'Which month comes right after «січень»?'}, opts:['лютий','березень','грудень','квітень'], a:0, h:'ukDays', pts:1},
    {t:'match', q:'Was bedeuten diese Wörter? Ordne zu:', tr:{ru:'Что значат эти слова? Соедини:',en:'What do these words mean? Match them:'}, pairs:[['хліб','Brot'],['вода','Wasser'],['школа','Schule'],['книжка','Buch']], h:'ukWords', pts:4},
  ]},
]);

/* ================= Schreibübung: neue Buchstaben і ї є ґ, dann kurze Wörter ================= */
Object.assign(TRACE, {
  ukAlphabet:['і','ї','є','ґ','їжа','кіт','Київ'],
  ukSounds:['і','ї','є','ґ','що','ліс','гора'],
  ukGreet:['і','ї','є','ґ','так','ні','привіт','дякую'],
  ukFamily:['і','ї','є','ґ','він','мій','моє','сестра'],
});

/* ================= Videos – jede id per oEmbed geprüft (de = deutsch, ru = russisch erklärt) ================= */
Object.assign(VIDEOS, {
  ukAlphabet:{ de:[['Ukrainisches Alphabet: Hören und Lernen | Ukrainisch für Anfänger*innen','https://www.youtube.com/watch?v=efIVFIt8GqM']],
               ru:[['Украинский язык с самого нуля • Алфавит • Урок 1','https://www.youtube.com/watch?v=RYffA1q6Am4'],
                   ['Украинский язык для русскоговорящих. Урок 1 (алфавит, правила чтения, приветствие)','https://www.youtube.com/watch?v=NatzVJD-PVw']] },
  ukSounds:{ ru:[['Украинский язык с самого нуля • Алфавит. Произношение звуков • Урок 3','https://www.youtube.com/watch?v=4DbFGswHSnQ'],
                 ['Как начать читать по-украински (и не только) за пару минут!','https://www.youtube.com/watch?v=jcZwfHe_0vI']] },
  ukGreet:{ de:[['Deutsch-Ukrainisch: Begrüssung | SRF Kids – Kindervideos','https://www.youtube.com/watch?v=RKkE0hIHy8Y'],
                ['Deutsch – Ukrainisch: Guten Tag / Begrüßung (Ukrainisch lernen für Anfänger)','https://www.youtube.com/watch?v=mVrSgiWJBac']],
            ru:[['Украинский язык для русскоговорящих. Урок 0: алфавит, приветствие','https://www.youtube.com/watch?v=EpPUNeqKtEQ']] },
  ukNumbers:{ de:[['Zahlen auf Ukrainisch 1–10','https://www.youtube.com/watch?v=gpyzQPEVsN4'],
                  ['Zahlen auf Ukrainisch','https://www.youtube.com/watch?v=goX1VyHXg2s']],
              ru:[['Украинский язык для русскоговорящих. Урок 2 (цифры 1–10, местоимения, полезные фразы)','https://www.youtube.com/watch?v=P1-jxFpFFAA'],
                  ['Украинский язык для русскоговорящих. Урок 8 (числительные, прилагательные, антонимы)','https://www.youtube.com/watch?v=MJal1EvQ0fQ']] },
  ukFamily:{ ru:[['Украинский язык с самого нуля • Семья • Урок 3','https://www.youtube.com/watch?v=0ABXRQEQF3E'],
                 ['Украинский язык для русскоговорящих. Урок 7 (притяжательные местоимения, чередование гласных)','https://www.youtube.com/watch?v=HNUEPjien28']] },
  ukVerbs:{ ru:[['Украинский язык для русскоговорящих. Урок 5 (глаголы настоящего времени)','https://www.youtube.com/watch?v=gfDDp5cfGmA']] },
  ukFalse:{ ru:[['Урок 37: Русско-украинские межъязыковые омонимы и паронимы','https://www.youtube.com/watch?v=XP81oJSq758']] },
  ukCases:{ ru:[['Украинский язык для русскоговорящих. Урок 6 (звательный падеж)','https://www.youtube.com/watch?v=wvyJew1z4tE'],
                ['Украинский язык для русскоговорящих. Урок 3 (имя существительное – род, число, падеж)','https://www.youtube.com/watch?v=iIBxYbiTccE']] },
  ukDays:{ de:[['Tage und Monate auf Ukrainisch','https://www.youtube.com/watch?v=FrN-5DCRoco']],
           ru:[['Украинский язык для русскоговорящих. Урок 9 (дни недели, месяцы, местный падеж)','https://www.youtube.com/watch?v=kfGuj1YYtjk']] },
  ukWords:{ de:[['Deutsch-Ukrainisch Nr. 5: Wortschatz „Schulsachen“ mit Valentyna','https://www.youtube.com/watch?v=WWnJKgtAWZU'],
                ['Farben (Ukrainische Sprache) (de-uk)','https://www.youtube.com/watch?v=8XfiLQALVDI']],
            ru:[['Украинский язык для русскоговорящих. Урок 3. Школа','https://www.youtube.com/watch?v=3w5vgLeHIfA']] },
});
