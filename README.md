# 🎓 Lernportal – Klasse 4 → 5 (Realschule Lise Meitner Paderborn)

A complete offline practice-test website for your son. No installation, no internet account, no server needed.

## How to start it

Double-click **`index.html`** — it opens in any browser (Edge/Chrome).
All progress, results and credits are saved automatically in that browser (localStorage).

> Tip: put a shortcut to `index.html` on the desktop of the computer/tablet he uses.
> Important: always use the **same browser on the same device**, otherwise results are stored separately.

## ☁️ Online sync (any device, any browser)

With the cloud switched on, the whole portal state is stored online: Timur logs in on **any** device and continues exactly where he stopped, and you can open the admin panel from your own phone or laptop and see his progress.

**Setup once (~5 min), then it works everywhere — Admin → ☁️ Cloud:**
1. Create a free account and project at **supabase.com** (choose region Frankfurt/EU).
2. Open the project's **SQL Editor**, paste the SQL shown in the admin panel, press RUN.
3. Go to **Project Settings → API**, copy **Project URL** and the **anon public** key into the admin panel, press *Verbinden & hochladen*.

That immediately uploads the progress that already exists on this device — nothing is lost. Send me those two values and I'll bake them into `js/cloud-config.js`, so every device syncs automatically without anyone entering anything.

**How it behaves**
- Syncs on login, whenever something changes (every 20 s), when the tab regains focus, and when the connection comes back.
- **Merging, not overwriting:** if he worked on two devices offline, both sets of results are combined — results are merged by id, gadget minutes/levels/attempts take the higher value, lessons read are unioned. No device can wipe another's work.
- **Encrypted before upload (AES-256-GCM)**: the provider only stores unreadable ciphertext.
- Offline still works fully; it syncs the next time there is a connection. A small ☁️ badge in the header shows the status.

## 🛡️ His progress survives every update

**Website updates never touch his data.** The progress is stored in his browser under a fixed key (`lernportal_v1`); publishing new lessons, tests or features only replaces the *program*, never the *data*. This is verified: I made a code change, hard-reloaded like a real deploy, and his results, gadget minutes, lessons and levels came back byte-for-byte identical.

On top of that the portal protects itself:
- **Automatic backups** — after every test, every 2 minutes of activity, once a day, and before any risky action (import, sync, reset, restore). The last 10 snapshots are kept in a *separate* storage key.
- **🛡️ Protected pre-update copy** — the first time a new release starts on his device, a snapshot marked "vor Update" is taken. The last 3 of these are never rotated out, so any release can be undone with one tap in Admin → Datensicherheit.
- **Fields from future releases are never dropped** — sync and the Sync-Code merge his progress field by field; a field the merge code does not know yet is still kept (numbers: higher value, lists: union, objects: per key). Loading a Sync-Code for an existing account now *merges* instead of overwriting.
- **Persistent storage** — the site asks the browser not to evict its data when space runs low (`navigator.storage.persist`); the admin panel shows whether the browser agreed.
- **Release check** — `node tools/validate_progress.js` loads the whole new site over a full save from an older version and fails if a single field changes or disappears. Run it before every push.
- **Self-healing** — if the saved data is ever unreadable (interrupted write, full storage), the portal automatically restores the newest good backup instead of starting empty. Tested: I deliberately corrupted the save, reloaded, and everything came back complete.
- **Nothing is ever thrown away** — unreadable data is copied to a rescue slot, restorable with one click.
- **Verified saving** — every save is read back and checked. If saving fails (private mode, storage full), the admin panel warns you in red instead of failing silently.
- Admin → ⚙️ Einstellungen → **🛡️ Datensicherheit** lists every snapshot with date, user count and test count, and restores any of them with one click.

The only things that *can* remove his progress: clearing the browser's site data, using a different browser/device (use the Sync-Code), or the admin "Alles zurücksetzen" button — and even that one now makes a backup first, so it can be undone.

## 🎨 Animated & 3D videos under every lesson

Below the normal explainer videos each lesson has a second box, **🎨 Animiert & in 3D erklärt**: cartoons, motion graphics and 3D animations on exactly that topic (Die Fixies / Фиксики, simpleclub, explainity, TED-Ed, Dr. Binocs, Sendung mit der Maus, Branch Education …), in German, Russian and English – and for the language courses in the target language. Lists live in `js/anim_*.js` (`addAnim({lessonKey:{de:[[title,url]],ru:[…],en:[…]}})`), checked with `node tools/validate_anim.js --online`.

Videos he has not watched yet come first and carry a **NEU** badge; watched ones move down with a ✓ (stored per user in `S.vseen`, synced). Every IT lesson now has its own videos – before, four IT lessons all fell back to the same EVA-principle videos.

`node tools/yt.js audit` checks every video on the site still plays embedded (6 that YouTube had blocked were replaced on 2026-12-12); `node tools/yt.js search "…"` / `check ID…` help find new ones. Search slowly – many fast searches make YouTube show a "confirm you're not a bot" page on the home network for a while.

## 👤 Users

The site opens with a login screen. **Timur / `Baydoun1984`** is set up. Each user has completely separate progress (results, levels, lessons read, gadget minutes, practice time).

Admin → **👥 Benutzer**: create more users (name + password), switch user, reset a password, delete a user, and see each user's test count, average and practice time at a glance.

### Continuing on another device

Progress is stored in the browser of each device, so it does **not** sync by itself. To move it: on the old device open Admin → 👥 Benutzer → **Sync-Code erstellen**, copy the code (e.g. send it to yourself in WhatsApp), then on the new device Admin → **Sync-Code laden** and paste it. Everything comes along — results, levels, gadget minutes, streak. Do the same in reverse when he switches back. (The admin JSON export/import in Einstellungen does the same for *all* users at once.)

> Real automatic sync across devices would need a server/database with an account. Say the word and I can set that up — it means his data would live online rather than only on your devices.

⚠️ **Security note:** this is a friendly gate, not a bank. The site's code is public on GitHub, so treat the passwords as "keeps a kid out", not as strong security. Passwords are stored only as one-way hashes — no plaintext anywhere in the code or the browser storage.

## 🎮 Daily gadget time (the whole point)

Every day he starts at **0 minutes** and earns gadget time by working on the platform, up to **120 minutes (2 h) per day**. A meter at the top shows the current balance live.

Per test, the **best attempt of that day** counts: ≥90 % → 30 min · ≥80 % → 20 · ≥70 % → 15 · ≥60 % → 10 · ≥50 % → 5 min. **At midnight everything resets to 0** — so gadget time has to be re-earned every single day. The admin panel (🎮 Gadget-Zeit tab) shows today's total plus the last 7 days, and you can add or subtract minutes manually (e.g. `-30` after he used the tablet).

## ⚛️ The daily hub ("Heute") – what Timur sees first

After login he lands on **Heute**. The atom in the middle is the day: the ring in the core is today's gadget time (0 → 120 min), the three electrons are the three steps of the **daily mission**:

1. **Lektion lesen** – the written explanation and the video
2. **Übungsheft schaffen** – the workbook for that lesson, at least 60 % (as often as he likes)
3. **Test bestehen** – the matching test, at least 50 % (this is what earns gadget time)

The mission follows the weekday (Mon/Thu maths, Tue/Fri German, Wed/Sat English, Sun the other subjects), prefers his current class and topics he has not mastered yet. Under it are two optional tests from other subjects, the **Blitz-Runde** (60 seconds of mental maths) and his week at a glance. Everything earns **XP**; XP gives levels and ranks (Funke → Flamme → … → Meitner-Meister).

Bottom bar: **Heute · Lernen** (tests and lessons) **· Abenteuer** (level map) **· Belohnungen**.

## 🎡 Rewards – internet time, pocket money, surprises

He earns **spins of the prize wheel**:

| How | Spin |
|---|---|
| Daily mission finished | Silver |
| A test with 90 % or more (max. 3 per day) | Silver |
| A test with 100 % | **Gold** – bigger prizes |
| New level | Silver (every 5th level: Gold) |
| 3 days in a row · 7 / 14 days · 30 / 60 / 100 days | Silver · Gold · **Mega** |

Prizes: extra internet minutes (10–60), money for the piggy bank (0.50 – 5 €), a joker (one extra attempt on a locked test), a surprise from dad, or XP. The prize is saved the moment the wheel starts, so closing the page cannot lose or re-roll it.

**Nothing is paid out automatically.** He presses *Einlösen* / *Auszahlen lassen*, you see it under **Admin → ☀️ Heute** and **🎁 Belohnungen**, and you confirm it with *✓ Erledigt* / *✓ Ausgezahlt* (or cancel it). In 🎁 Belohnungen you can also gift a spin, switch the wheel off, cap the money per week (default 5 €), limit test spins per day, and change every prize and how often it comes up.

## 🧩 Switching classes and subjects on and off

**Admin → 🧩 Klassen & Fächer.** One tap per class or subject; *Klassen 1–4 ausschalten* does the four lower classes at once. Whatever is off disappears from tests, lessons, the daily mission and the adventure map. Results are kept and come back when you switch it on again. *Aktuelle Klasse* tells the daily mission which class he is in (set it to 6 after the summer). The switches sync to his devices with the online sync.

## ➕ Adding more material

Extra lessons, tests and videos live in `js/pack_*.js` files. `tools/PACK_GUIDE.md` explains the format; `node tools/validate.js` checks every test, lesson and help text.

## 📚 His school books + the step-by-step coach

**Meine Schulbücher** (top of the Lernen tab) shows his five class-5 books: *Schnittpunkt Mathematik 5* (Klett), *Klartext 5* (Westermann), *Advanced Lighthouse 1* (Cornelsen), *Terra Erdkunde 1* (Klett) and *TEAM Wirtschaft | Politik 1* (Westermann). Inside each subject the Lernpfad is **grouped by the book's chapters**, so he can find "Kapitel 4" exactly when his class is on it. Only the chapter titles come from the books (taken from the publishers' own contents lists / planning documents); every text and exercise is our own.

**🎯 Coach** – every important class-5 lesson has an interactive trainer that teaches one small step at a time: short explanation → he does it himself → instant feedback. Wrong answer: a hint and a second try; wrong again: the solution with the reason (Admin → Inhalte can switch showing solutions off). Mistakes come back in a short *Fehler-Runde* at the end. Exercise kinds: multiple choice, true/false, typing numbers or words, matching, ordering, fill the gap (chips or typed), sort into groups, tap the words in a sentence, flash cards, spell with letter tiles, number line, written division. Many maths steps generate new numbers on every run. Lessons without an own coach get an automatic one (explanation cards + workbook questions). Format: `tools/COACH_GUIDE.md`, check: `node tools/validate_coach.js`.

## 🌍 Lernen – subject worlds instead of lists

The **Lernen** tab opens a grid of **subject worlds**. Each world is a small animated scene that plays on hover and on entering: the Informatik laptop opens and the view zooms into its screen, Russisch is a turning globe in the colours of the Russian and Ukrainian flags, Mathematik spins its shapes, Erdkunde orbits a planet, and so on. A ring on every world shows how much of it is done.

- **Only his current class is shown.** The class chip (e.g. *Klasse 5*) opens the other classes when he taps it.
- **Inside a world: a timeline (Lernpfad).** Every lesson is a card that **fills with colour as far as it is done** — one third for reading the lesson, one third for the workbook (by its best score), one third for the best test on that topic. Half done = half filled.
- **Tests** of the world sit on a second tab; each card fills up to his best score.
- A **"Weiter lernen"** card on top always jumps to the next unfinished lesson.

## 🕹️ Spielhalle – games he has to earn

Six original mini games in the 🕹️ tab. They **open only after a good learning day**: daily mission finished, at least 1 test, daily average ≥ 70 % → **20 minutes** of play (+10 bonus minutes from a 90 % average). The clock only runs while a game is actually running; when the time is used up the hall closes until tomorrow.

| Game | What it is |
|---|---|
| Smoothie-Sturm | made for phone and tablet: swipe a finger through the flying fruit, fill the blender by the recipe (top right) for +60 and a heart back, 3+ fruits in one swipe = combo, never touch the 🌵 cactus; a missed fruit costs a heart |
| Namensbrecher | bat-and-ball: the brick walls spell TIMUR, MILA, ALI, MARINA and the friends |
| Turbo-Timur | pseudo-3D race, overtake cars carrying the family's and friends' names |
| Himmelsflitzer | plane shooter; Mila drops a shield, Ali a double shot, Marina a heart |
| Kometenjagd | tap the comets before they are gone, name balloons give bonus points |
| Kristallturm | falling blocks, clear the rows |

The hall's entrance is a **3D galaxy** you can turn with a finger: TIMUR is the sun, Mila, Ali and Marina orbit closest, the 15 friends on the outer rings.

**Admin → 🕹️ Spielhalle** sets every rule (on/off, mission needed, tests, average, minutes, bonus), shows today's earned/played/left minutes and the records, and can **gift play time for today**.

## ⌨️ Tipp-Trainer – ten-finger typing

Always open (it is learning, not play time). **20 stages** on the German QWERTZ layout: home row first, two new keys per stage, then capitals (with all the family names), umlauts, numbers, German and English sentences. An on-screen keyboard shows which finger to use; the wrong key does not advance. Stars for accuracy and speed, XP for every stage passed. **Wortregen** is the game mode: words fall, typing them clears them. Needs a real keyboard.

## 🗣️ Wörter des Tages – vocabulary in four languages

Every time he logs in, a set of word cards pops up: **7 new words a day** (5–10, your choice). Each card shows the **German word** with its **Russian, English and Arabic** translation (Arabic in script *and* in Latin letters, because he cannot read Arabic yet), plus the **meaning** and an **example sentence** in each of the four languages. A 🔊 button reads every line aloud (uses the voices installed on the device). After the last card a **mini quiz** asks for the words again and gives XP once a day.

- The pool holds **210 words in 30 themes** (school, task verbs like *beschreiben / begründen*, maths and geometry, feelings, town, science, linking words …). The pointer only moves on days he actually opens the site, so no word is skipped; after 30 days the round starts again as revision.
- **🗣️ Wortschatz** (a world in *Lernen* and a tile on the hub) keeps today's words, **his dictionary** of every word so far with search, and a **big quiz** over 10 random words.
- **Admin → 🧩 Klassen & Fächer → Wörter des Tages:** switch it on/off, switch the login pop-up on/off, set the words per day.
- More words: add entries to `js/vocab_data*.js` and check them with `node tools/validate_vocab.js`.

## 🧩 Wortspiele – ten word games in five languages

Word puzzles and vocabulary games in **German, Russian, English, Arabic and Ukrainian**. He picks the language he practises and the language of the help (the clue is a picture plus the word in the help language). They open from **Lernen** (🧩 world), from the **Wortschatz** page and from the **Spielhalle**. They are **always open and cost no play time**, because they are learning: each round gives XP (at most 120 XP a day from word games).

| Game | What he does |
|---|---|
| 🎈 Ballon-Rätsel | Guess the word letter by letter before all 7 balloons pop (the classic "guess the letters" game, in a child-friendly form) |
| 🔀 Buchstabensalat | Put jumbled letters in the right order |
| 🧩 Lückenwort | Pick the missing letter – the choices are look-alike letters (е/ё/э, ي/ى/ئ, і/ї/и …) |
| 🃏 Wort-Memory | Find the pairs of word and picture |
| 👍 Wisch-Check | 60 seconds: swipe right if the word matches the picture, left if not |
| 🔎 Wortgitter | Word search – drag across the hidden words (Arabic reads right to left) |
| ✏️ Kreuzworträtsel | A new crossword every round, pictures as clues, on-screen keyboard for every alphabet |
| 🫧 Blasen-Jagd | Pop the bubble with the right word before it floats away |
| 🎧 Hör-Diktat | Hear the word and spell it (needs a voice for that language on the device) |
| 🐍 Buchstaben-Schlange | Steer the snake (swipe or arrows) and eat the letters in the right order |

- **Words:** a picture word bank of **240 words in 14 topics** (animals, food, fruit & veg, school, home, clothes, body, toys, nature, weather, town, sport, jobs, colours), each with one emoji and the word in all five languages – or **his own words of the day** (German/Russian/English/Arabic).
- After each round he sees every word again with 🔊, and the words he got wrong are listed first.
- **Admin → 🕹️ Spielhalle** shows rounds played, best scores and today's word-game XP.
- More words: add entries to `js/wordbank_data*.js` (format in `tools/WORDS_GUIDE.md`) and check them with `node tools/validate_words.js`.

## 🇱🇧 🇺🇦 🇷🇺 Family languages

- **Arabisch** (Lebanese flag) starts from zero: how the script works, all 28 letters in seven groups, vowel marks, the four letter shapes, then greetings, numbers, family and first words. Standard Arabic for reading and writing, with the Lebanese everyday form shown where it differs. Every Arabic word comes with its Latin reading aid.
- **Ukrainisch** builds on his Russian: the new letters, pronunciation, greetings, numbers, family, verbs, false friends between Russian and Ukrainian, the vocative, days and months.
- **Russisch** was extended for a native speaker in a German school: sounds and letters, stress, the classic spelling rules, nouns, cases, adjectives, verbs, tenses, sentence and comma, reading, and a bridge between Russian and German grammar terms.
- **✍️ Schreib-Pad:** lessons that introduce new letters have a writing pad – he traces each letter or short word with a finger over a pale model (right to left for Arabic).
- No test asks him to type Arabic or Cyrillic; answers are picked, matched or ordered.

## Three modes

**📚 Freies Training** — the Tests tab inside every subject world; pick any test directly.

**🎓 Lektionen** — **362 lessons** from Klasse 1 to Klasse 10. **Every single lesson has both a full written explanation (German + Russian + English) and at least one real explainer video** — about 580 videos in total, each checked to exist and to play embedded. Videos play **inside the site only**; there is deliberately no link to YouTube anywhere, so he cannot drift off into the YouTube feed. Each lesson also has an **Übungsheft** (workbook: practice questions that never count towards grades, repeat as often as he likes) and links to the real tests on that topic. Where a topic has no dedicated video of its own, the closest related lesson's video is shown and clearly marked as such.

## 📈 Seeing his progress

Admin panel → **📈 Fortschritt** shows at a glance: lessons read, tests taken, overall average, **day streak**, total practice time, levels completed, a 14-day bar chart of daily gadget minutes, progress bars per subject and per grade, and automatically computed **💪 strengths** and **📌 topics that need practice** (based on points lost per lesson).

**🗺️ Abenteuer** — a game map with **54 levels** from ⭐ Starter through 👑 Champion (Kl. 5) and on through 🌟 Klasse 6, ⚡ 7, 🔥 8, 💎 9 up to 🎓 Klasse 10 – Abschluss. Each level randomly draws one test from a themed pool (the tests of every class, including all content-pack tests, are woven into the path). Pass with **≥ 60 %** to unlock the next node; stars show his best score. Videos **play directly in a pop-up player** inside the site.

## What's inside

- **415 tests + 362 lessons** (138 of them with a step-by-step coach) covering **Klasse 1 to Klasse 10** (Realschule NRW) — his full school career:
  - **Klasse 1–3:** Zahlen bis 10/100, Plus & Minus mit Zehnerübergang, das kleine Einmaleins, Uhr lesen, Geld, Formen & Körper, Buchstaben/Silben, richtig schreiben
  - **Sprachen in der Tiefe:** Englisch (27 Tests: bis Reported Speech, Modals, Relative Clauses, Writing), Französisch (6), **Spanisch (4, neu)**, **Russisch (18 — vom Alphabet bis zu den Fällen, plus Klasse-5-Kurs für Muttersprachler)**, **Ukrainisch (11, neu)**, **Arabisch (16, neu — von null: Schrift, Buchstaben, erste Wörter)**
  - **Klasse 4:** Mathematik (16, incl. 3 full "Lernzielkontrollen"), Deutsch (12), Englisch (5), Sachunterricht (6)
  - **Klasse 5 (his year, the deepest part):** Mathematik (große Zahlen, schriftliches Rechnen, Rechengesetze, Potenzen, Terme, Größen, Maßstab, Geometrie, Flächen, Volumen, Teiler, Brüche, Sachaufgaben), Deutsch, Englisch, Biologie, Erdkunde, Physik, Politik, Geschichte, Informatik, Musik, Kunst
  - **Klasse 6:** Brüche, Dezimalzahlen, Winkel · Satzgefüge, Textsorten · Simple Past, Present Progressive · Zellen & Fotosynthese · Klimazonen · Physik-Grundlagen · **Französisch**, Antike
  - **Klasse 7:** Negative Zahlen, Prozent, Dreisatz, Terme · Aktiv/Passiv, Konjunktiv · Present Perfect, Steigerung · Optik · Stoffe & Trennverfahren · Mittelalter · Demokratie · Tabellen/Präsentationen
  - **Klasse 8:** Lineare Funktionen, Körper, Statistik · Literatur & Stilmittel · If-Sätze · Elektrizität · Atome · Neuzeit · Ökologie · Stadt & Wirtschaft
  - **Klasse 9:** Pythagoras, Potenzen, Zinsen · Erörterung · Passive Voice · Mechanik · Säuren & Laugen · 20. Jahrhundert · Genetik · Python
  - **Klasse 10:** Quadratische Gleichungen, Trigonometrie + **Abschlussprüfungen** in Mathe, Deutsch, Englisch und Physik
  - Subjects: Mathematik, Deutsch, Englisch, Französisch, Informatik, Sachunterricht, Biologie, Physik, Chemie, Erdkunde, Geschichte, Politik/Wirtschaft
- **Instant feedback:** after each task he presses "Prüfen" and immediately sees ✔ right / ✘ wrong (but never the solution — that stays admin-only).
- **📚 Erklärung & 🎬 button on every test card:** full explanation of all topics in the test (DE/RU/EN) plus hand-verified YouTube videos in German and Russian that explain exactly that lesson (Lehrerschmidt, Инфоурок & co.). Topics without an exact matching video show the written explanation only — no generic links.
- **⏱ Daily practice timer:** the blue chip shows how many minutes he practised **today** (counts only while he is actively using the site; resets automatically at midnight). The admin panel's **📅 Tagebuch** tab keeps the full history: per day it shows practice time, every test taken with score/attempt/help usage, plus an auto-generated conclusion — his wins (≥80 %) and the exact topics where he lost the most points ("noch üben").
- **Math tests are generated with fresh numbers on every attempt** (🎲 badge) — so he can never memorise answers.
- **3 languages:** German (main) 🇩🇪, Russian 🇷🇺, English 🇬🇧 — switch at the top right. Every question also has a 🌐 translation button.
- **💡 Help button on every question** — explains HOW to solve that type of task (in all 3 languages), but **never shows the answer**.
- **2 attempts per test.** After that the test locks and he must ask you. You can grant extra attempts in the admin panel.
- **Credits = gadget minutes:** ≥90 % → 30 min · ≥80 % → 20 · ≥70 % → 15 · ≥60 % → 10 · ≥50 % → 5. The **best attempt per test** counts. The balance is always visible at the top.

## Admin panel (⚙️ icon, top right)

**Default password: `lise2026`** — change it in Settings on first use!

| Tab | What it does |
|---|---|
| ☀️ Heute | The day in one view: minutes practised, gadget time earned, tests of today, mission status, reward requests waiting for you, last 7 days |
| 🎁 Belohnungen | Confirm or cancel reward requests, piggy bank, gift a spin, rules and prize table |
| 🕹️ Spielhalle | Rules for the games, today's play time, gift minutes, records, typing progress |
| 🧩 Klassen & Fächer | Switch classes 1–10 and subjects on/off, set his current class |
| 📊 Ergebnisse | Every attempt: score, time, help used — click a row to see **his answer vs. the correct solution** per question |
| 🔓 Versuche | Grant +1 attempt or reset attempts per test |
| 🪙 Credits | Balance, pay out minutes (enter e.g. `-30` + note "Tablet Samstag"), or give bonus minutes |
| 🔑 Lösungen | The **only place** with answer keys. Generated math tests show a sample version; exact solutions for each attempt are under Ergebnisse |
| ⚙️ Einstellungen | Change password, export/import backup (JSON), full reset |

Solutions are never visible to the student — the test result only shows which questions were right/wrong.

## Notes

- An attempt is counted when a test is **started** (so quitting halfway doesn't give a free retry).
- Backup: admin → Einstellungen → "Daten exportieren" saves a JSON file you can re-import later or on another device.
