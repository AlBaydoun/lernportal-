# Coach steps and school books – how to write them

Read `tools/PACK_GUIDE.md` first (audience, lessons, tests, videos). This file adds two things:

1. **COACH** – a step-by-step interactive training for one lesson (`COACH[lessonKey] = [steps]`).
2. **BOOKS** – the chapters of the child's real school book mapped to lesson keys (`addBook({...})`).

Audience: Timur, 11, class 5c of a Realschule in NRW. German is the school language and NOT his
mother tongue (that is Russian). He learns best in small steps with something to do after every idea.

## 1. Coach – the idea

One small step per screen. Teach ONE idea in two or three short sentences, then make him use it
straight away. Go from easy to hard. 9–13 steps per lesson, of which at least 6 are exercises.
Mix the exercise types (at least 4 different kinds per lesson) – the variety is the point.
First step is always a `say` (or `reveal`) that tells him in plain words what he will be able to do.
If he answers wrong he gets your `hint` and a second try; wrong again, he sees the solution with your `why`.
Everything he got wrong comes back once at the end. So: hints must help without giving the answer away,
and `why` must explain the reason in one or two sentences – that is where most of the learning happens.

Do NOT reuse the questions of the lesson's tests (the tests must stay unseen). Write new ones.
Do NOT copy text, exercises or examples from any school book. Everything in your own words.

### File skeleton

```js
/* coach: <what it covers> */
Object.assign(COACH, {
  mxRunden: [
    {t:'say', ico:'🎯', de:`Beim Runden machst du eine Zahl einfacher. Du schaust nur auf EINE Ziffer: die rechts neben der Rundungsstelle.`,
                        ru:`При округлении число становится проще. Смотришь только на ОДНУ цифру: справа от разряда округления.`},
    {t:'reveal', title:{de:'4 372 auf Hunderter runden', ru:'Округляем 4 372 до сотен'}, lines:[
      {de:'Rundungsstelle: Hunderter → die 3.', ru:'Разряд округления: сотни → 3.'},
      {de:'Nachbar rechts: 7.', ru:'Сосед справа: 7.'},
      {de:'7 ist 5 oder mehr → aufrunden: aus 3 wird 4.', ru:'7 — это 5 или больше → округляем вверх: 3 становится 4.'},
      {de:'Alles rechts davon wird 0: 4 400.', ru:'Всё справа становится 0: 4 400.'}]},
    {t:'sort', q:'Aufrunden oder abrunden? Schau auf die Ziffer.', tr:{ru:'Вверх или вниз? Смотри на цифру.'},
      cats:['abrunden','aufrunden'], items:[['0',0],['3',0],['4',0],['5',1],['7',1],['9',1]]},
    {t:'mc', q:'Runde 2 648 auf Zehner.', tr:{ru:'Округли 2 648 до десятков.'}, opts:['2 650','2 640','2 600','2 700'], a:0,
      hint:{de:'Die Rundungsstelle ist die 4. Welche Ziffer steht rechts daneben?', ru:'Разряд округления — 4. Какая цифра стоит справа?'},
      why:{de:'Rechts neben der 4 steht die 8 → aufrunden → 2 650.', ru:'Справа от 4 стоит 8 → вверх → 2 650.'}},
    {t:'line', q:'Wo liegt 350 ungefähr? Tippe auf den Zahlenstrahl.', tr:{ru:'Где примерно находится 350?'}, min:0, max:1000, tick:100, a:350, tol:20,
      why:{de:'350 liegt genau in der Mitte zwischen 300 und 400.', ru:'350 находится ровно посередине между 300 и 400.'}},
    () => { const n = ri(12,98)*100 + ri(10,89), a = Math.round(n/100)*100;
      return {t:'num', q:`Runde ${fmt(n)} auf Hunderter.`, tr:{ru:`Округли ${fmt(n)} до сотен.`}, a,
        hint:{de:'Schau auf die Zehnerziffer.', ru:'Посмотри на цифру десятков.'},
        why:{de:`Die Zehnerziffer entscheidet. Ergebnis: ${fmt(a)}.`, ru:`Решает цифра десятков. Ответ: ${fmt(a)}.`}}; },
    {t:'gap', s:'Bei 0, 1, 2, 3, 4 wird {abgerundet}, bei 5, 6, 7, 8, 9 wird {aufgerundet}.', extra:['halbiert'],
      why:{de:'Merke: Ab 5 geht es nach oben.', ru:'Запомни: с 5 — вверх.'}},
    {t:'tf', q:'Beim Runden auf Tausender schaust du auf die Hunderterziffer.', tr:{ru:'При округлении до тысяч смотришь на цифру сотен.'}, a:true,
      why:{de:'Immer die Ziffer direkt rechts von der Rundungsstelle.', ru:'Всегда цифра сразу справа от разряда округления.'}},
  ],
});
```

### Languages

- `de` and `ru` are **required** everywhere (`say`, `reveal`, `hint`, `why`, `clue`). `en` is optional – leave it out.
- Questions: `q` in German (for the English subject: the English material in English, the instruction in German),
  plus `tr:{ru:'…'}` – the Russian translation of the question. Never put the answer into the translation.
- Russian must read naturally. Keep the German school term in brackets where he needs it:
  «сказуемое (Prädikat)».
- Text is plain text: no HTML, no Markdown. Line breaks are kept. Emojis are fine, sparingly.

### Step types

Explaining (not graded):

| type | fields | use for |
|---|---|---|
| `say` | `de`, `ru`, optional `ico` (one emoji), optional `ex:{de,ru}` (an example shown in a box) | one idea, max 3 short sentences (≤ 320 characters per language) |
| `reveal` | `title:{de,ru}`, `lines:[{de,ru},…]` 3–6 lines | a worked example; he taps to see each next line. Every maths method needs one |
| `flash` | `cards:[[front,back],…]` 4–8 cards, optional `say:'en'|'de'|'ru'` (reads the front aloud), optional `q`+`tr` | vocabulary, terms and their meaning, dates. He flips and says "knew it / not yet" |

Exercises (graded). `why:{de,ru}` is **required** for mc, tf, num, text, gap, mark, line. `hint:{de,ru}` is optional but wanted on anything hard.

| type | fields | notes |
|---|---|---|
| `mc` | `q`, `tr`, `opts` (3–4), `a` index | options are shuffled automatically (`noshuffle:true` to keep the order) |
| `tf` | `q`, `tr`, `a` true/false | a statement, not a question |
| `num` | `q`, `tr`, `a` number, optional `unit` | exact; integers or short decimals only |
| `text` | `q`, `tr`, `a:[accepted strings]` | ONE unambiguous word or short phrase; list every acceptable spelling. Case is ignored |
| `match` | `q`, `tr`, `pairs:[[left,right],…]` 3–5 | tap to pair |
| `order` | `q`, `tr`, `items:[…]` in the correct order, 3–7 | steps of a method, a sentence from its parts, events in time, numbers by size |
| `div` | `q`, `tr`, `a:{q,r}` | division with remainder |
| `gap` | `s` – a sentence with the answers in braces: `'Er {geht} in die {Schule}.'`, `extra:[…]` wrong chips, optional `q`+`tr` | he taps word chips into the gaps (1–5 gaps, at least 3 chips in total; an extra chip must never also be a right answer). With `typed:true` he types instead – then give variants as `{ging|gieng}` only if truly both are right |
| `sort` | `q`, `tr`, `cats:[…]` 2–4, `items:[[label, catIndex],…]` 6–10 | one item at a time, he taps the right bucket. Great for word classes, cases, der/die/das, true/false facts, odd/even, units |
| `mark` | `q`, `tr`, `s` – a sentence where tappable groups are in brackets and the right ones start with `*`: `'Der Hund [*bellt] und die Katze [*schläft].'` | he taps every word that fits. Words outside brackets are single tappable words and count as wrong if tapped. For parts of a sentence bracket every part: `'[*Der kleine Hund] [bellt] [im Garten].'` |
| `spell` | `w` the word (3–14 characters), `clue:{de,ru}`, optional `say:'en'|'de'` (a 🔊 button reads the word) | he builds the word from shuffled letters. English vocabulary, German spelling traps |
| `line` | `q`, `tr`, `min`, `max`, `tick` (distance of the big labelled ticks), `a`, optional `tol` (default range/40), optional `minor` (small ticks), optional `labels:[…]` one per big tick | he taps the spot on a number line. With `read:true` the spot `a` is marked and he types the number |

Generated steps: a step may be a function returning one step object (see the skeleton). Use it for maths so
every round has new numbers. Helpers: `ri(a,b)`, `pick(arr)`, `shuf(arr)`, `fmt(n)` (German thousands dots).
The answer must be exact. The `why` should contain the actual numbers.

Any exercise may carry `svg:'<svg …>'` for a small figure (viewBox, no scripts, under 1 500 characters).

### Quality bar

- Facts must be right. One clearly right answer. No trick questions. Wrong options plausible but clearly wrong.
- An exercise must be solvable from the steps before it – never test what you have not explained yet.
- Short German sentences. Explain every school term once.
- Last one or two exercises: a slightly harder transfer task (a small word problem, a full sentence, a mixed case).
- Do not write a coach for a lesson key that another file already covers (each file gets its own list of keys).

### Check

```
node tools/validate_coach.js coach_<yourfile>      (coach-only file)
node tools/validate_coach.js pack_buch_<yourfile>  (book pack)
```
must end with `OK – no errors`. Warnings about your lessons should be fixed too.
Write long files in several steps (first part with Write, then append with further edits) – one huge tool call can fail.
Keep `Object.assign(COACH, { … });` blocks small: several blocks per file are fine and safer.

## 2. Books

His real school books (class 5, school year 2026/27):

| subject key | book | publisher |
|---|---|---|
| `math` | Schnittpunkt Mathematik 5 – Differenzierende Ausgabe Nordrhein-Westfalen | Klett |
| `german` | Klartext 5 – Nordrhein-Westfalen (Differenzierende Ausgabe) | Westermann |
| `english` | Advanced Lighthouse 1 (ISBN 978-3-06-035837-3) + Workbook | Cornelsen |
| `geo` | Terra Erdkunde 1 – Differenzierende Ausgabe (NRW) | Klett |
| `politik` | TEAM Wirtschaft / Politik 1 – Differenzierende Ausgabe Nordrhein-Westfalen | Westermann |

A book pack is a normal pack file `js/pack_buch_<name>.js` (lessons, tests, videos exactly as in PACK_GUIDE)
plus one `addBook` call and the coach steps for its new lessons:

```js
addBook({
  id:'schnittpunkt5', subject:'math', grade:5,
  title:'Schnittpunkt Mathematik 5', pub:'Klett', ed:'Differenzierende Ausgabe NRW',
  color:['#0b6fb8','#f39a1f'],            // two colours for the tile (your own choice, not a copy of the cover)
  unitWord:'chapter',                      // or 'unit' for the English book
  src:'https://…',                         // the page where you found the chapter list
  chapters:[
    {n:1, title:{de:'Natürliche Zahlen', ru:'Натуральные числа'}, lessons:['mxGrosseZahlen','mxZahlenstrahl','mxRunden']},
    …
  ],
});
```

Rules:
- Get the real chapter list from the publisher's own pages (table of contents, "Inhaltsverzeichnis", sample pages / "Blick ins Buch")
  or another reliable listing of exactly this edition. Put the page you used into `src`. If you cannot find the real list for exactly
  this edition, say so clearly in your report and build the chapters from the NRW Kernlehrplan topics instead – never present guessed
  chapters as the book's. In that case set `approx:true` on the book.
- Chapter titles are facts and may be used as they are. Nothing else from the book may be copied: no texts, no exercises,
  no characters' stories, no pictures. Write all lessons, questions and examples yourself.
- Every class-5 lesson of the subject belongs into exactly one chapter, in the order the book teaches it.
- Where a chapter has an important topic that no existing lesson covers, write a new lesson for it (PACK_GUIDE rules:
  HELP text de/ru/en, lesson row, at least 6 test questions with that `h`, a verified video or a `VIDEO_ALIAS`) AND its coach steps.
