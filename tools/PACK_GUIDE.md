# Content packs – how to add lessons, tests and videos

A pack is one file `js/pack_<name>.js`. It registers written lessons, tests and (verified) videos.
The site is static vanilla JS, no build step. Audience: Timur, 11, 5th class of a Realschule in
North Rhine-Westphalia (NRW Kernlehrplan Realschule). German is the school language, Russian is
his mother tongue, English is the third language.

## File skeleton

```js
/* pack: <what it covers> */
Object.assign(HELP, {
  mxRunden:{
    de:`…`,
    ru:`…`,
    en:`…`},
});
addLessons([
  // [key, grade, subject, title de, title ru, title en]
  ['mxRunden', 5, 'math', 'Runden', 'Округление', 'Rounding'],
]);
addTests([
  { id:'mx5-runden', grade:5, subject:'math', icon:'🎯',
    title:{de:'…',ru:'…',en:'…'}, desc:{de:'…',ru:'…',en:'…'},
    qs:[ /* questions */ ] },
  { id:'mx5-runden-gen', grade:5, subject:'math', icon:'🎲', genTest:true,
    title:{…}, desc:{…},
    gen(){ const qs=[]; /* build 8–10 random questions */ return qs; } },
]);
Object.assign(VIDEOS, {
  mxRunden:{ de:[['Titel des Videos','https://www.youtube.com/watch?v=XXXXXXXXXXX']] },
});
Object.assign(VIDEO_ALIAS, { mxFoo:'existingKeyThatHasAVideo' });
```

Subjects: `math german english franz spanisch russisch ukrainisch arabisch info sach bio physik chemie geo geschichte politik musik kunst`.

## Lessons (HELP text)

- The lesson key is the `h` key that questions point to. Use the prefix given for your pack so keys never collide.
- Plain text only (it is HTML-escaped; line breaks are kept). Emojis and simple text layouts are fine.
- Explain the METHOD for an 11-year-old: what it is, the rule, step by step, one or two worked
  examples, typical mistakes, a memory trick. 700–1300 characters per language.
- `de`, `ru` and `en` are all required and all complete. Russian must read naturally (it is his
  mother tongue) and keep the German technical terms in brackets where he needs them at school,
  e.g. «подлежащее (Subjekt)».
- Look at 2–3 existing entries in `js/helplib.js` for the tone before writing.
- Do not duplicate a lesson that already exists: read `js/data_lessons.js` first.

## Questions

Every question: `q` (German), `tr:{ru:'…',en:'…'}`, `h` (lesson key), `pts`.

| type | fields | grading |
|---|---|---|
| `num` | `a` number, optional `unit` | exact number; the child may type `3,5` or `3.5` |
| `text` | `a` array of accepted strings | case-insensitive, trimmed. Only for ONE unambiguous word or short phrase; list every acceptable spelling |
| `mc` | `opts` (3–4 strings), `a` index of the right one | options are shuffled automatically; add `noshuffle:true` only if the order matters |
| `tf` | `a` true/false | |
| `match` | `pairs` [[left,right],…] 3–5 pairs | `pts` MUST equal the number of pairs; all left sides and all right sides unique |
| `order` | `items` array in the CORRECT order, 4–6 items | all-or-nothing, use `pts:2` |
| `div` | `a:{q,r}` quotient and remainder | `pts:2` |

Rules:
- One clearly right answer. Wrong options plausible but clearly wrong. No trick questions. Facts must be correct.
- 8–12 questions per test, mixed types. `pts` 1 unless stated above.
- Each new lesson must be the `h` of at least 6 questions across your tests (the lesson's workbook is built from them).
- Maths and other numeric topics: prefer `genTest:true` with `gen()` so every attempt is new.
  Helpers available: `ri(a,b)` random int, `pick(arr)`, `shuf(arr)`, `fmt(n)` (German thousands dots),
  `mcSet(good, wrongs, filler)` in `js/gen2.js` (builds de-duplicated MC options – read it before use).
  Generated answers must be exact (integers or short decimals), never rounded floats.
- Optional `svg:'<svg …>'` string for a figure (keep it small and simple).
- Solutions are never shown to the child, so the question text and the lesson must be enough to learn from.

## Videos

The child watches inside the site, never on YouTube. Only real, verified videos:
- Find a German explainer video that covers exactly this lesson at this class level.
- Verify every id: `curl -s "https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v=ID&format=json"`
  must return JSON whose title fits the lesson. Never invent or guess an id.
- No verified video? Use `VIDEO_ALIAS` to an existing key with a truly related video, or leave it out.
- Content comes first: do the videos last and do not spend more than about a fifth of your effort on them.

## Writing practice (TRACE) – for language packs with a new script

`Object.assign(TRACE, { arLetters1:['ا','ب','ت','ث','باب'] });` – the lesson then gets a "write it" pad where the
child traces each glyph or short word with a finger. 3–8 items per lesson, single letters first, then 1–3 short words.

## Check

```
node tools/validate.js
```
must end with `OK – no errors`, with no warnings about your lessons.
Write long files in several steps (first part with Write, then append) – one huge tool call can fail.
