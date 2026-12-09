# Picture word bank for the word games

The word games (`js/wordgames.js`) need concrete words that can be shown as a picture (one emoji), in five languages:
German (`de`), Russian (`ru`), English (`en`), Arabic (`ar`, with transliteration `tl`) and Ukrainian (`uk`).
The learner is Timur, 11, class 5 at a German Realschule, a native Russian speaker who also learns English, Arabic (beginner, reads slowly) and Ukrainian.

Files: `js/wordbank_data1.js`, `js/wordbank_data2.js`, `js/wordbank_data3.js`. Each file is a plain script that calls `addWords([...])`.

```js
addWords([
  {id:'tiere-hund', topic:'tiere', e:'🐶', de:'der Hund', en:'dog', ru:'собака', uk:'собака', ar:'كَلْب', tl:'kalb'},
  {id:'essen-brot', topic:'essen', e:'🍞', de:'das Brot', en:'bread', ru:'хлеб', uk:'хліб', ar:'خُبْز', tl:'khubz'},
  {id:'sport-laufen', topic:'sport', e:'🏃', de:'laufen', en:'run', ru:'бегать', uk:'бігати', ar:'يَرْكُض', tl:'yarkuḍ'},
]);
```

## Rules

- `id`: `topic-word`, lowercase ASCII, unique.
- `topic`: one of `tiere, essen, obst, schule, zuhause, kleidung, koerper, technik, natur, wetter, stadt, sport, berufe, farben`.
- `e`: exactly ONE emoji that clearly shows this word and nothing else. It must be unique in the whole bank (all three files). Prefer common emoji (Unicode 12 or older) so they show on every phone. No flags, no skin-tone or gender variants, no ZWJ sequences if a plain emoji exists.
- Words a 10–12-year-old needs and that a picture makes unambiguous. Mostly nouns; a few verbs only when the emoji is unmistakable.
- **One word per language wherever the language allows it** (the letter games need single words). If a language really needs two words, it is allowed, but choose a different word if a single-word synonym is common.
- `de`: nouns with the article `der/die/das` + noun (singular; plural only if the thing is normally plural, then `die`). Verbs in the infinitive, lowercase. Correct ß/umlauts.
- `en`: British spelling, no article, lowercase (except proper names, which you should avoid).
- `ru` and `uk`: nominative singular, lowercase, no stress marks, no `ё` replaced by `е` (write `ё` where it belongs in Russian). Ukrainian must be real Ukrainian (і, ї, є, ґ where they belong), not Russian with Ukrainian letters. Verbs in the infinitive.
- `ar`: Modern Standard Arabic, indefinite (no `ال`), WITH full vowel marks (harakat) as a learner's dictionary would print it. Verbs as the 3rd person present (`يَرْكُض`) as is common in children's dictionaries. `tl`: a simple Latin transliteration (ā ī ū for long vowels, ʿ for ع, ʾ for ء, ḥ ṣ ḍ ṭ ẓ where needed, kh, sh, th, dh, gh).
- No offensive, scary or violent words. No brand names.
- Every translation must be the normal word a child uses. If you are not sure about a Ukrainian or Arabic word, pick a different concept.

Check with `node tools/validate_words.js` (must end with "OK – no errors").
