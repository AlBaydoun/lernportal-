/* pack: Biologie, Erdkunde und Physik – Klasse 5 (Schwerpunkt) und Klasse 6 (Vorschau)
   Lesson / HELP keys: nx…   Test ids: nx5-… / nx6-…
   Everything lives inside one function so the small helpers never collide with other packs. */
(function(){
/* ---- tiny question builders (the right mc option is always written first; the app shuffles) ---- */
const mc=(q,ru,en,opts,svg)=>{ const o={t:'mc',q:q,tr:{ru:ru,en:en},opts:opts,a:0,pts:1}; if(svg) o.svg=svg; return o; };
const tf=(q,ru,en,a)=>({t:'tf',q:'Richtig oder falsch?\n„'+q+'“',tr:{ru:'Верно или неверно?\n«'+ru+'»',en:'True or false?\n"'+en+'"'},a:a,pts:1});
const tx=(q,ru,en,a)=>({t:'text',q:q,tr:{ru:ru,en:en},a:a,pts:1});
const nu=(q,ru,en,a,unit,svg)=>{ const o={t:'num',q:q,tr:{ru:ru,en:en},a:a,pts:1}; if(unit) o.unit=unit; if(svg) o.svg=svg; return o; };
const ma=(q,ru,en,pairs)=>({t:'match',q:q,tr:{ru:ru,en:en},pairs:pairs,pts:pairs.length});
const od=(q,ru,en,items)=>({t:'order',q:q,tr:{ru:ru,en:en},items:items,pts:2});
const T=(id,grade,subject,icon,title,desc,h,qs)=>({id:id,grade:grade,subject:subject,icon:icon,
  title:{de:title[0],ru:title[1],en:title[2]}, desc:{de:desc[0],ru:desc[1],en:desc[2]},
  qs:qs.map(x=>Object.assign(x,{h:h}))});

/* =====================================================================
   LESSONS (HELP texts)
   ===================================================================== */
Object.assign(HELP, {
/* ------------------------------ BIOLOGIE ------------------------------ */
nxLeben:{
de:`🌱 Kennzeichen des Lebendigen – woran erkennt man ein Lebewesen?
Ein Lebewesen zeigt ALLE diese Kennzeichen zusammen:
1. BEWEGUNG aus eigener Kraft (auch Pflanzen: Blüten öffnen sich, Blätter drehen sich zum Licht).
2. STOFFWECHSEL: Stoffe aufnehmen, umwandeln und Reste abgeben. Dazu gehören Ernährung und Atmung.
3. WACHSTUM und ENTWICKLUNG: Aus dem Küken wird ein Huhn, aus dem Samen ein Baum.
4. FORTPFLANZUNG: Lebewesen bekommen Nachkommen.
5. REIZBARKEIT: Sie reagieren auf Reize wie Licht, Wärme oder Berührung (die Mimose klappt ihre Blätter ein).
6. Aufbau aus ZELLEN.

Beispiel: Ein Auto bewegt sich und „frisst" Benzin – aber es wächst nicht, bekommt keine Jungen und besteht nicht aus Zellen → kein Lebewesen. Auch eine Kerzenflamme bewegt sich und wird größer, lebt aber nicht.

⚠️ Typischer Fehler: „Pflanzen leben nicht, weil sie nicht laufen." Falsch! Pflanzen, Tiere, Pilze und Bakterien sind Lebewesen.
💡 Prüfe immer: Erfüllt es ALLE Kennzeichen? Eines allein reicht nicht.`,
ru:`🌱 Признаки живого (Kennzeichen des Lebendigen) – как узнать живое существо (Lebewesen)?
У живого существа есть ВСЕ эти признаки сразу:
1. ДВИЖЕНИЕ (Bewegung) своими силами (растения тоже: цветки раскрываются, листья поворачиваются к свету).
2. ОБМЕН ВЕЩЕСТВ (Stoffwechsel): получать вещества, перерабатывать их и выводить остатки. Сюда входят питание (Ernährung) и дыхание (Atmung).
3. РОСТ и РАЗВИТИЕ (Wachstum, Entwicklung): из цыплёнка вырастает курица, из семени – дерево.
4. РАЗМНОЖЕНИЕ (Fortpflanzung): у живых существ появляется потомство.
5. РАЗДРАЖИМОСТЬ (Reizbarkeit): они реагируют на раздражители (Reize) – свет, тепло, прикосновение (мимоза складывает листья).
6. Они состоят из КЛЕТОК (Zellen).

Пример: машина двигается и «ест» бензин, но не растёт, не размножается и не состоит из клеток → это не живое существо. Пламя свечи тоже двигается и увеличивается, но оно не живое.

⚠️ Частая ошибка: «Растения не живые, потому что не ходят». Неверно! Растения, животные, грибы и бактерии – живые существа.
💡 Всегда проверяй: есть ли ВСЕ признаки? Одного мало.`,
en:`🌱 Signs of life (Kennzeichen des Lebendigen) – how do you recognise a living thing (Lebewesen)?
A living thing shows ALL of these signs together:
1. MOVEMENT (Bewegung) by its own power (plants too: flowers open, leaves turn towards the light).
2. METABOLISM (Stoffwechsel): taking in substances, changing them and getting rid of waste. This includes feeding and breathing.
3. GROWTH and DEVELOPMENT (Wachstum, Entwicklung): a chick becomes a hen, a seed becomes a tree.
4. REPRODUCTION (Fortpflanzung): living things have offspring.
5. SENSITIVITY (Reizbarkeit): they react to stimuli (Reize) such as light, warmth or touch (the mimosa folds its leaves).
6. They are made of CELLS (Zellen).

Example: a car moves and "eats" petrol – but it does not grow, has no babies and is not made of cells → not a living thing. A candle flame also moves and gets bigger, but it is not alive.

⚠️ Typical mistake: "Plants are not alive because they cannot walk." Wrong! Plants, animals, fungi and bacteria are living things.
💡 Always check: does it show ALL the signs? One alone is not enough.`},

nxZelle:{
de:`🔬 Die Zelle – der kleinste Baustein des Lebens
Alle Lebewesen bestehen aus Zellen. Die meisten sind so klein, dass man ein MIKROSKOP braucht.

Das haben Tier- und Pflanzenzellen BEIDE:
• ZELLMEMBRAN – dünne Haut, kontrolliert, was hinein- und hinausgeht.
• ZELLPLASMA – zähe Flüssigkeit, füllt die Zelle aus.
• ZELLKERN – die „Steuerzentrale", enthält die Erbinformation.

Das hat NUR die Pflanzenzelle zusätzlich:
• ZELLWAND – fest, gibt Form und Halt (darum sind Pflanzenzellen eckig).
• CHLOROPLASTEN – grüne Körnchen mit dem Farbstoff Chlorophyll; hier läuft die Fotosynthese ab.
• VAKUOLE – großer Raum mit Zellsaft.

Merktrick: Pflanze = Tierzelle + 3 Extras: Wand, Chloroplasten, Vakuole.

Von klein nach groß: Zelle → Gewebe → Organ → Organismus (z. B. Muskelzelle → Muskelgewebe → Herz → Mensch).
EINZELLER (z. B. Pantoffeltierchen, Bakterien) bestehen aus nur einer Zelle, VIELZELLER aus sehr vielen.

Mikroskop: Durch das OKULAR schaust du hinein, das OBJEKTIV ist die Linse direkt über dem Präparat. Vergrößerung = Okular × Objektiv, z. B. 10 × 40 = 400-fach.

⚠️ Typischer Fehler: Zellwand und Zellmembran verwechseln. Eine Membran hat JEDE Zelle, eine Zellwand nur die Pflanzenzelle.`,
ru:`🔬 Клетка (Zelle) – самый маленький «кирпичик» жизни
Все живые существа состоят из клеток. Большинство клеток такие маленькие, что нужен МИКРОСКОП (Mikroskop).

Это есть И у животной, И у растительной клетки:
• КЛЕТОЧНАЯ МЕМБРАНА (Zellmembran) – тонкая оболочка, следит, что входит и выходит.
• ЦИТОПЛАЗМА (Zellplasma) – вязкая жидкость, заполняет клетку.
• ЯДРО (Zellkern) – «центр управления», хранит наследственную информацию (Erbinformation).

Это есть ТОЛЬКО у растительной клетки (Pflanzenzelle):
• КЛЕТОЧНАЯ СТЕНКА (Zellwand) – твёрдая, даёт форму и опору (поэтому клетки растений угловатые).
• ХЛОРОПЛАСТЫ (Chloroplasten) – зелёные зёрнышки с красителем хлорофиллом (Chlorophyll); в них идёт фотосинтез.
• ВАКУОЛЬ (Vakuole) – большая полость с клеточным соком (Zellsaft).

Запомни: растительная клетка = животная клетка + 3 добавки: стенка, хлоропласты, вакуоль.

От малого к большому: клетка (Zelle) → ткань (Gewebe) → орган (Organ) → организм (Organismus).
ОДНОКЛЕТОЧНЫЕ (Einzeller: инфузория-туфелька – Pantoffeltierchen, бактерии) состоят из одной клетки, МНОГОКЛЕТОЧНЫЕ (Vielzeller) – из очень многих.

Микроскоп: в ОКУЛЯР (Okular) ты смотришь, ОБЪЕКТИВ (Objektiv) – линза прямо над препаратом. Увеличение = окуляр × объектив, например 10 × 40 = в 400 раз.

⚠️ Частая ошибка: путать клеточную стенку и мембрану. Мембрана есть у КАЖДОЙ клетки, стенка – только у растительной.`,
en:`🔬 The cell (Zelle) – the smallest building block of life
All living things are made of cells. Most cells are so small that you need a MICROSCOPE.

BOTH animal and plant cells have:
• CELL MEMBRANE (Zellmembran) – a thin skin that controls what goes in and out.
• CYTOPLASM (Zellplasma) – a thick liquid that fills the cell.
• NUCLEUS (Zellkern) – the "control centre", holds the genetic information.

ONLY the plant cell (Pflanzenzelle) also has:
• CELL WALL (Zellwand) – firm, gives shape and support (that is why plant cells look angular).
• CHLOROPLASTS (Chloroplasten) – green grains with the pigment chlorophyll; photosynthesis happens here.
• VACUOLE (Vakuole) – a large space filled with cell sap.

Memory trick: plant cell = animal cell + 3 extras: wall, chloroplasts, vacuole.

From small to large: cell (Zelle) → tissue (Gewebe) → organ (Organ) → organism (Organismus).
SINGLE-CELLED organisms (Einzeller, e.g. paramecium, bacteria) are just one cell, MULTICELLULAR ones (Vielzeller) are made of very many.

Microscope: you look into the EYEPIECE (Okular); the OBJECTIVE (Objektiv) is the lens right above the specimen. Magnification = eyepiece × objective, e.g. 10 × 40 = 400 times.

⚠️ Typical mistake: mixing up cell wall and cell membrane. EVERY cell has a membrane, only the plant cell has a wall.`},

nxPflanze:{
de:`🌿 Aufbau der Blütenpflanze und Fotosynthese
Jede Blütenpflanze hat vier Grundorgane:
• WURZEL – hält die Pflanze im Boden fest, nimmt Wasser und Mineralstoffe auf (über feine Wurzelhaare).
• SPROSSACHSE (Stängel, beim Baum der Stamm) – trägt Blätter und Blüten, leitet Wasser nach oben und Nährstoffe durch die Pflanze.
• LAUBBLATT – hier stellt die Pflanze ihre Nahrung her (Fotosynthese). Durch winzige SPALTÖFFNUNGEN auf der Blattunterseite gehen Gase und Wasserdampf ein und aus.
• BLÜTE – dient der Fortpflanzung.
Wurzel = unter der Erde, Spross (Sprossachse + Blätter + Blüten) = über der Erde.

FOTOSYNTHESE – die Pflanze macht ihr Essen selbst:
Wasser + Kohlenstoffdioxid —(Licht, Blattgrün)→ Traubenzucker + Sauerstoff
• Wasser kommt aus dem Boden, Kohlenstoffdioxid (CO₂) aus der Luft.
• Das Blattgrün (Chlorophyll) in den Chloroplasten fängt das Sonnenlicht ein.
• Traubenzucker ist die Nahrung der Pflanze; oft wird er als STÄRKE gespeichert (Kartoffel!).
• Den Sauerstoff gibt die Pflanze ab – ihn atmen Menschen und Tiere.

⚠️ Typischer Fehler: „Pflanzen fressen Erde." Nein – aus dem Boden kommen nur Wasser und Mineralstoffe, die Nahrung (Zucker) baut die Pflanze selbst.
💡 Ohne Licht keine Fotosynthese – darum werden Pflanzen im Dunkeln gelb und gehen ein.`,
ru:`🌿 Строение цветкового растения (Blütenpflanze) и фотосинтез
У каждого цветкового растения четыре основных органа:
• КОРЕНЬ (Wurzel) – держит растение в почве, всасывает воду и минеральные вещества (Mineralstoffe) через тонкие корневые волоски.
• СТЕБЕЛЬ (Sprossachse, Stängel; у дерева – ствол, Stamm) – несёт листья и цветки, проводит воду вверх и питательные вещества по растению.
• ЛИСТ (Laubblatt) – здесь растение делает себе пищу (фотосинтез). Через крошечные УСТЬИЦА (Spaltöffnungen) на нижней стороне листа входят и выходят газы и водяной пар.
• ЦВЕТОК (Blüte) – служит для размножения.
Корень – под землёй, побег (Spross: стебель + листья + цветки) – над землёй.

ФОТОСИНТЕЗ (Fotosynthese) – растение само готовит себе еду:
вода + углекислый газ —(свет, хлорофилл)→ глюкоза + кислород
Wasser + Kohlenstoffdioxid → Traubenzucker + Sauerstoff
• Вода приходит из почвы, углекислый газ (Kohlenstoffdioxid, CO₂) – из воздуха.
• Хлорофилл (Blattgrün, Chlorophyll) в хлоропластах ловит солнечный свет.
• Глюкоза (Traubenzucker) – пища растения; часто она запасается в виде КРАХМАЛА (Stärke) – как в картошке.
• Кислород (Sauerstoff) растение выделяет – им дышат люди и животные.

⚠️ Частая ошибка: «Растения едят землю». Нет – из почвы приходят только вода и минеральные вещества, а пищу (сахар) растение строит само.
💡 Без света нет фотосинтеза – поэтому в темноте растения желтеют и погибают.`,
en:`🌿 Structure of a flowering plant (Blütenpflanze) and photosynthesis
Every flowering plant has four basic organs:
• ROOT (Wurzel) – anchors the plant in the soil, takes up water and minerals (through fine root hairs).
• STEM (Sprossachse, Stängel; the trunk of a tree) – carries leaves and flowers, moves water upwards and nutrients through the plant.
• LEAF (Laubblatt) – here the plant makes its food (photosynthesis). Gases and water vapour pass in and out through tiny STOMATA (Spaltöffnungen) on the underside.
• FLOWER (Blüte) – for reproduction.
Root = below ground, shoot (stem + leaves + flowers) = above ground.

PHOTOSYNTHESIS (Fotosynthese) – the plant makes its own food:
water + carbon dioxide —(light, chlorophyll)→ glucose + oxygen
• Water comes from the soil, carbon dioxide (Kohlenstoffdioxid, CO₂) from the air.
• Chlorophyll (Blattgrün) in the chloroplasts catches the sunlight.
• Glucose (Traubenzucker) is the plant's food; it is often stored as STARCH (Stärke) – think of potatoes.
• The plant gives off the oxygen (Sauerstoff) – humans and animals breathe it.

⚠️ Typical mistake: "Plants eat soil." No – only water and minerals come from the soil; the plant builds its food (sugar) itself.
💡 No light, no photosynthesis – that is why plants turn yellow and die in the dark.`},

nxBluete:{
de:`🌸 Blüte, Bestäubung und Befruchtung
Aufbau einer Blüte (von außen nach innen), Beispiel Kirschblüte:
1. KELCHBLÄTTER – grün, schützen die Knospe.
2. KRONBLÄTTER – bunt, locken Insekten an.
3. STAUBBLÄTTER – der männliche Teil: Staubfaden + Staubbeutel. Im Staubbeutel entsteht der POLLEN (Blütenstaub).
4. STEMPEL (Fruchtblatt) – der weibliche Teil in der Mitte: oben die klebrige NARBE, dann der GRIFFEL, unten der FRUCHTKNOTEN mit der Samenanlage (darin die Eizelle).

Schritt 1 – BESTÄUBUNG: Pollen gelangt auf die Narbe einer Blüte derselben Art.
• Insektenbestäubung: Bienen suchen Nektar, Pollen bleibt an ihnen hängen (bunte, duftende Blüten).
• Windbestäubung: Der Wind trägt sehr viel leichten Pollen (Hasel, Gräser; unscheinbare Blüten).
Schritt 2 – BEFRUCHTUNG: Aus dem Pollenkorn wächst ein Pollenschlauch durch den Griffel bis zur Samenanlage. Dort verschmilzt die männliche Geschlechtszelle mit der Eizelle.
Schritt 3: Aus dem Fruchtknoten wird die FRUCHT, aus der Samenanlage der SAMEN. Die Kronblätter fallen ab.

⚠️ Typischer Fehler: Bestäubung und Befruchtung sind NICHT dasselbe! Erst Bestäubung (Pollen auf Narbe), danach Befruchtung (Verschmelzen mit der Eizelle).
💡 Merke: Be-STÄUB-ung = Blüten-STAUB landet. Be-FRUCHT-ung = jetzt kann eine FRUCHT entstehen.`,
ru:`🌸 Цветок (Blüte), опыление (Bestäubung) и оплодотворение (Befruchtung)
Строение цветка (снаружи внутрь), пример – цветок вишни:
1. ЧАШЕЛИСТИКИ (Kelchblätter) – зелёные, защищают бутон.
2. ЛЕПЕСТКИ (Kronblätter) – яркие, приманивают насекомых.
3. ТЫЧИНКИ (Staubblätter) – мужская часть: тычиночная нить (Staubfaden) + пыльник (Staubbeutel). В пыльнике образуется ПЫЛЬЦА (Pollen, Blütenstaub).
4. ПЕСТИК (Stempel, Fruchtblatt) – женская часть в середине: сверху липкое РЫЛЬЦЕ (Narbe), затем СТОЛБИК (Griffel), внизу ЗАВЯЗЬ (Fruchtknoten) с семязачатком (Samenanlage), а в нём яйцеклетка (Eizelle).

Шаг 1 – ОПЫЛЕНИЕ (Bestäubung): пыльца попадает на рыльце цветка того же вида.
• Насекомыми (Insektenbestäubung): пчёлы ищут нектар, пыльца прилипает к ним (яркие, душистые цветки).
• Ветром (Windbestäubung): ветер несёт очень много лёгкой пыльцы (орешник – Hasel, злаки; невзрачные цветки).
Шаг 2 – ОПЛОДОТВОРЕНИЕ (Befruchtung): из пыльцевого зерна вырастает пыльцевая трубка (Pollenschlauch) через столбик до семязачатка. Там мужская половая клетка сливается с яйцеклеткой.
Шаг 3: из завязи получается ПЛОД (Frucht), из семязачатка – СЕМЯ (Samen). Лепестки опадают.

⚠️ Частая ошибка: опыление и оплодотворение – НЕ одно и то же! Сначала опыление (пыльца на рыльце), потом оплодотворение (слияние с яйцеклеткой).
💡 Запомни: Be-STÄUB-ung – прилетела «пыль» (Staub). Be-FRUCHT-ung – теперь может вырасти плод (Frucht).`,
en:`🌸 Flower (Blüte), pollination (Bestäubung) and fertilisation (Befruchtung)
Parts of a flower (from outside to inside), example cherry blossom:
1. SEPALS (Kelchblätter) – green, protect the bud.
2. PETALS (Kronblätter) – colourful, attract insects.
3. STAMENS (Staubblätter) – the male part: filament (Staubfaden) + anther (Staubbeutel). The POLLEN is made in the anther.
4. PISTIL (Stempel, Fruchtblatt) – the female part in the middle: the sticky STIGMA (Narbe) on top, then the STYLE (Griffel), and the OVARY (Fruchtknoten) at the bottom with the ovule (Samenanlage) holding the egg cell.

Step 1 – POLLINATION (Bestäubung): pollen lands on the stigma of a flower of the same species.
• By insects: bees look for nectar and pollen sticks to them (colourful, scented flowers).
• By wind: the wind carries huge amounts of light pollen (hazel, grasses; plain flowers).
Step 2 – FERTILISATION (Befruchtung): a pollen tube (Pollenschlauch) grows from the pollen grain down through the style to the ovule. There the male sex cell fuses with the egg cell.
Step 3: the ovary becomes the FRUIT (Frucht), the ovule becomes the SEED (Samen). The petals fall off.

⚠️ Typical mistake: pollination and fertilisation are NOT the same! First pollination (pollen on the stigma), then fertilisation (fusing with the egg cell).
💡 Remember: Be-STÄUB-ung = flower "dust" (Staub) lands. Be-FRUCHT-ung = now a fruit (Frucht) can grow.`},

nxSamen:{
de:`🫘 Samen, Keimung, Früchte und Verbreitung
Der SAMEN (Beispiel Bohne) besteht aus:
• SAMENSCHALE – schützt.
• KEIMLING – die winzige neue Pflanze mit Keimwurzel, Keimstängel und ersten Blättchen.
• zwei dicken KEIMBLÄTTERN – der Nährstoffvorrat für den Start.

KEIMUNG – der Samen braucht dafür WASSER, WÄRME und LUFT (Sauerstoff). Licht und Erde braucht er zum Keimen meist noch nicht!
Ablauf: 1. Der Samen nimmt Wasser auf und quillt. 2. Die Samenschale platzt, die Keimwurzel wächst nach unten. 3. Der Keimstängel wächst nach oben. 4. Die ersten Laubblätter entfalten sich – jetzt beginnt die Fotosynthese.

FRÜCHTE schützen die Samen und helfen bei der Verbreitung:
• Kirsche, Pflaume = Steinfrucht (ein harter Kern) • Apfel, Birne = Kernobst • Tomate, Johannisbeere = Beere • Haselnuss = Nuss.

VERBREITUNG – so kommen Samen weit weg von der Mutterpflanze:
• WIND: Löwenzahn (Schirmflieger), Ahorn (Schraubenflieger).
• TIERE: Kletten haken sich im Fell fest; Vögel fressen Kirschen und scheiden den Kern aus; Eichhörnchen verstecken Nüsse.
• WASSER: Kokosnuss, Seerose schwimmen.
• SELBSTVERBREITUNG: Das Springkraut schleudert seine Samen weg.

⚠️ Typischer Fehler: „Samen brauchen Licht zum Keimen." Die Bohne keimt auch im Dunkeln – Licht braucht erst die junge Pflanze.
💡 Keimen = WWL: Wasser, Wärme, Luft.`,
ru:`🫘 Семена (Samen), прорастание (Keimung), плоды (Früchte) и распространение (Verbreitung)
СЕМЯ (пример – фасоль, Bohne) состоит из:
• СЕМЕННОЙ КОЖУРЫ (Samenschale) – защищает.
• ЗАРОДЫША (Keimling) – крошечное новое растение с корешком (Keimwurzel), стебельком (Keimstängel) и первыми листочками.
• двух толстых СЕМЯДОЛЕЙ (Keimblätter) – запас питательных веществ для старта.

ПРОРАСТАНИЕ (Keimung) – семени нужны ВОДА (Wasser), ТЕПЛО (Wärme) и ВОЗДУХ (Luft, кислород). Свет и земля для прорастания обычно ещё не нужны!
Как это идёт: 1. Семя впитывает воду и набухает (quillt). 2. Кожура лопается, корешок растёт вниз. 3. Стебелёк растёт вверх. 4. Раскрываются первые настоящие листья – начинается фотосинтез.

ПЛОДЫ (Früchte) защищают семена и помогают их распространять:
• вишня, слива = костянка (Steinfrucht, одна твёрдая косточка) • яблоко, груша = семечковые (Kernobst) • помидор, смородина = ягода (Beere) • лесной орех = орех (Nuss).

РАСПРОСТРАНЕНИЕ (Verbreitung) – так семена попадают далеко от материнского растения:
• ВЕТЕР (Wind): одуванчик (Löwenzahn, «парашютик» – Schirmflieger), клён (Ahorn, «вертолётик» – Schraubenflieger).
• ЖИВОТНЫЕ (Tiere): репейник (Klette) цепляется за шерсть; птицы едят вишни и выводят косточку; белки прячут орехи.
• ВОДА (Wasser): кокос, кувшинка плывут.
• САМОРАСПРОСТРАНЕНИЕ (Selbstverbreitung): недотрога (Springkraut) выстреливает семена.

⚠️ Частая ошибка: «Семенам для прорастания нужен свет». Фасоль прорастает и в темноте – свет нужен уже молодому растению.
💡 Прорастание = WWL: Wasser, Wärme, Luft.`,
en:`🫘 Seeds (Samen), germination (Keimung), fruits (Früchte) and dispersal (Verbreitung)
The SEED (example: bean) is made of:
• SEED COAT (Samenschale) – protects.
• EMBRYO (Keimling) – the tiny new plant with a first root (Keimwurzel), a first stem (Keimstängel) and first little leaves.
• two thick SEED LEAVES (Keimblätter) – the food store for the start.

GERMINATION (Keimung) – the seed needs WATER, WARMTH and AIR (oxygen). It usually does not need light or soil yet!
Steps: 1. The seed takes up water and swells. 2. The seed coat bursts, the first root grows down. 3. The first stem grows up. 4. The first true leaves unfold – photosynthesis begins.

FRUITS (Früchte) protect the seeds and help to spread them:
• cherry, plum = stone fruit (Steinfrucht, one hard stone) • apple, pear = pome fruit (Kernobst) • tomato, currant = berry (Beere) • hazelnut = nut (Nuss).

DISPERSAL (Verbreitung) – how seeds get far away from the parent plant:
• WIND: dandelion (Löwenzahn, parachute), maple (Ahorn, spinning "helicopter").
• ANIMALS: burrs (Kletten) hook into fur; birds eat cherries and drop the stone; squirrels hide nuts.
• WATER: coconut, water lily float.
• SELF-DISPERSAL (Selbstverbreitung): touch-me-not (Springkraut) shoots its seeds away.

⚠️ Typical mistake: "Seeds need light to germinate." A bean also germinates in the dark – only the young plant needs light.
💡 Germination = WWL: Wasser, Wärme, Luft (water, warmth, air).`},

nxWald:{
de:`🌳 Bäume und Wald
Ein Baum hat WURZEL, STAMM und KRONE. Jedes Jahr wächst im Stamm ein JAHRESRING dazu – Ringe zählen = Alter des Baumes.

LAUBBÄUME (Buche, Eiche, Ahorn, Birke): breite Blätter, im Herbst werfen sie das Laub ab.
NADELBÄUME (Fichte, Tanne, Kiefer): schmale Nadeln, meist immergrün. Ausnahme: Die Lärche verliert ihre Nadeln im Herbst.
Fichte oder Tanne? „Die Fichte sticht, die Tanne nicht." Fichtenzapfen HÄNGEN, Tannenzapfen STEHEN.

Der Wald ist wie ein Haus mit STOCKWERKEN (von unten nach oben):
1. Wurzelschicht (im Boden) 2. Moosschicht (Moose, Pilze) 3. Krautschicht (Farne, Gräser, Blumen) 4. Strauchschicht (Haselnuss, Holunder, junge Bäume) 5. Baumschicht (Stämme und Kronen).
Je höher das Stockwerk, desto mehr Licht bekommt es. Jedes Stockwerk hat eigene Bewohner: Regenwurm unten, Reh in der Krautschicht, Specht und Eichhörnchen oben.

Warum Wald wichtig ist: Er liefert Sauerstoff und Holz, speichert Wasser, schützt den Boden, ist Lebensraum für Tiere und Erholungsort für Menschen.

⚠️ Typischer Fehler: „Alle Nadelbäume sind Tannen." Bei uns ist die Fichte viel häufiger.
💡 Reihenfolge merken: Wurzel – Moos – Kraut – Strauch – Baum.`,
ru:`🌳 Деревья и лес (Wald)
У дерева есть КОРЕНЬ (Wurzel), СТВОЛ (Stamm) и КРОНА (Krone). Каждый год в стволе прибавляется ГОДОВОЕ КОЛЬЦО (Jahresring) – посчитай кольца и узнаешь возраст дерева.

ЛИСТВЕННЫЕ ДЕРЕВЬЯ (Laubbäume: бук – Buche, дуб – Eiche, клён – Ahorn, берёза – Birke): широкие листья, осенью сбрасывают листву.
ХВОЙНЫЕ ДЕРЕВЬЯ (Nadelbäume: ель – Fichte, пихта – Tanne, сосна – Kiefer): узкие иголки, обычно вечнозелёные. Исключение: лиственница (Lärche) осенью теряет хвою.
Ель или пихта? «Die Fichte sticht, die Tanne nicht» (ель колется, пихта нет). Шишки ели ВИСЯТ, шишки пихты СТОЯТ.

Лес похож на дом с ЭТАЖАМИ (Stockwerke), снизу вверх:
1. корневой ярус (Wurzelschicht) 2. моховой ярус (Moosschicht: мхи, грибы) 3. травяной ярус (Krautschicht: папоротники, травы, цветы) 4. кустарниковый ярус (Strauchschicht: орешник, бузина, молодые деревья) 5. древесный ярус (Baumschicht: стволы и кроны).
Чем выше этаж, тем больше света. У каждого этажа свои жители: дождевой червь внизу, косуля в травах, дятел и белка наверху.

Зачем нужен лес: даёт кислород и древесину (Holz), запасает воду, защищает почву, это дом для животных и место отдыха для людей.

⚠️ Частая ошибка: «Все хвойные – это Tanne». У нас гораздо чаще встречается ель (Fichte).
💡 Порядок: Wurzel – Moos – Kraut – Strauch – Baum.`,
en:`🌳 Trees and the forest (Wald)
A tree has a ROOT (Wurzel), a TRUNK (Stamm) and a CROWN (Krone). Every year one more ANNUAL RING (Jahresring) grows in the trunk – count the rings to find the tree's age.

DECIDUOUS TREES (Laubbäume: beech, oak, maple, birch): broad leaves, dropped in autumn.
CONIFERS (Nadelbäume: spruce – Fichte, fir – Tanne, pine – Kiefer): narrow needles, mostly evergreen. Exception: the larch (Lärche) loses its needles in autumn.
Spruce or fir? "Die Fichte sticht, die Tanne nicht" (spruce pricks, fir does not). Spruce cones HANG, fir cones STAND upright.

The forest is like a house with STOREYS (Stockwerke), from bottom to top:
1. root layer (Wurzelschicht) 2. moss layer (Moosschicht: mosses, fungi) 3. herb layer (Krautschicht: ferns, grasses, flowers) 4. shrub layer (Strauchschicht: hazel, elder, young trees) 5. tree layer (Baumschicht: trunks and crowns).
The higher the storey, the more light it gets. Each storey has its own inhabitants: earthworm at the bottom, deer in the herb layer, woodpecker and squirrel at the top.

Why forests matter: they give oxygen and wood, store water, protect the soil, are a home for animals and a place to relax for people.

⚠️ Typical mistake: "All conifers are firs." In Germany the spruce (Fichte) is far more common.
💡 Remember the order: Wurzel – Moos – Kraut – Strauch – Baum.`},

nxNutztiere:{
de:`🐄 Nutztiere: Rind, Schwein und Huhn
Nutztiere hält der Mensch, weil sie ihm etwas liefern: Milch, Fleisch, Eier, Leder, Wolle.

RIND – stammt vom Auerochsen (ausgestorben) ab. Es ist Pflanzenfresser und WIEDERKÄUER mit vier Mägen. Weg des Grases:
Maul (kaum gekaut) → PANSEN (Bakterien zersetzen das Gras) → NETZMAGEN (formt kleine Ballen) → zurück ins Maul, gründlich WIEDERKÄUEN → BLÄTTERMAGEN (Wasser wird entzogen) → LABMAGEN (eigentliche Verdauung) → Darm.
Eine Kuh gibt erst Milch, nachdem sie ein Kalb bekommen hat.

SCHWEIN – stammt vom Wildschwein ab. ALLESFRESSER, sehr gute Nase, wühlt mit dem Rüssel im Boden. Schweine können nicht schwitzen, darum suhlen sie sich im Schlamm.

HUHN – stammt vom Bankivahuhn aus Südostasien ab. Es scharrt und pickt, badet im Staub und schläft auf erhöhten Sitzstangen. In der Gruppe gilt die HACKORDNUNG (Rangordnung).

ARTGERECHTE HALTUNG heißt: Das Tier kann sein natürliches Verhalten ausleben (Platz, Auslauf, Tageslicht, Artgenossen).
Die erste Ziffer auf dem Ei verrät die Haltung: 0 = Bio, 1 = Freiland, 2 = Bodenhaltung, 3 = Käfig.

⚠️ Typischer Fehler: „Die Kuh hat nur einen Magen" oder „Kühe geben immer Milch".
💡 Magen-Reihenfolge: P-N-B-L = „Paul Nascht Bunte Lollis".`,
ru:`🐄 Сельскохозяйственные животные (Nutztiere): корова, свинья и курица
Таких животных человек держит, потому что они что-то дают: молоко, мясо, яйца, кожу, шерсть.

КОРОВА (Rind) – произошла от тура (Auerochse, вымер). Она травоядная (Pflanzenfresser) и ЖВАЧНОЕ животное (Wiederkäuer) с четырьмя желудками. Путь травы:
рот (почти не жуёт) → РУБЕЦ (Pansen, бактерии разлагают траву) → СЕТКА (Netzmagen, лепит комочки) → обратно в рот, тщательно ПЕРЕЖЁВЫВАЕТ (wiederkäuen) → КНИЖКА (Blättermagen, отнимается вода) → СЫЧУГ (Labmagen, настоящее переваривание) → кишечник.
Корова даёт молоко только после рождения телёнка (Kalb).

СВИНЬЯ (Schwein) – произошла от кабана (Wildschwein). ВСЕЯДНАЯ (Allesfresser), отличный нюх, роет землю рылом (Rüssel). Свиньи не умеют потеть, поэтому валяются в грязи (suhlen).

КУРИЦА (Huhn) – произошла от банкивской курицы (Bankivahuhn) из Юго-Восточной Азии. Она разгребает землю (scharren) и клюёт (picken), купается в пыли и спит на высоких жёрдочках (Sitzstangen). В группе действует ПОРЯДОК КЛЕВАНИЯ (Hackordnung) – кто главнее.

ПРАВИЛЬНОЕ СОДЕРЖАНИЕ (artgerechte Haltung) значит: животное может вести себя естественно (место, выгул, дневной свет, сородичи).
Первая цифра на яйце показывает содержание: 0 = био, 1 = свободный выгул (Freiland), 2 = напольное (Bodenhaltung), 3 = клетка (Käfig).

⚠️ Частая ошибка: «У коровы один желудок» или «Коровы всегда дают молоко».
💡 Порядок желудков: P-N-B-L – «Paul Nascht Bunte Lollis».`,
en:`🐄 Farm animals (Nutztiere): cattle, pig and chicken
People keep farm animals because they provide something: milk, meat, eggs, leather, wool.

CATTLE (Rind) – descended from the aurochs (Auerochse, extinct). A plant eater and a RUMINANT (Wiederkäuer) with four stomachs. The path of the grass:
mouth (hardly chewed) → RUMEN (Pansen, bacteria break the grass down) → RETICULUM (Netzmagen, forms little balls) → back to the mouth, CHEWED AGAIN thoroughly → OMASUM (Blättermagen, water is removed) → ABOMASUM (Labmagen, the real digestion) → gut.
A cow only gives milk after she has had a calf.

PIG (Schwein) – descended from the wild boar (Wildschwein). An OMNIVORE (Allesfresser) with a very good nose; it roots in the ground with its snout. Pigs cannot sweat, so they wallow in mud.

CHICKEN (Huhn) – descended from the red junglefowl (Bankivahuhn) of South-East Asia. It scratches and pecks, takes dust baths and sleeps on raised perches. In a group there is a PECKING ORDER (Hackordnung).

SPECIES-APPROPRIATE KEEPING (artgerechte Haltung) means the animal can show its natural behaviour (space, outdoor run, daylight, companions).
The first digit on an egg tells you how the hen lives: 0 = organic, 1 = free range, 2 = barn, 3 = cage.

⚠️ Typical mistake: "A cow has only one stomach" or "Cows always give milk."
💡 Stomach order: P-N-B-L = "Paul Nascht Bunte Lollis".`},

nxFische:{
de:`🐟 Fische – angepasst an das Leben im Wasser
• KÖRPERFORM: stromlinienförmig (wie eine Spindel) – so gleitet der Fisch leicht durchs Wasser.
• HAUT: Schuppen liegen wie Dachziegel übereinander, darüber eine glitschige Schleimschicht.
• FLOSSEN: Die Schwanzflosse treibt an. Rücken- und Afterflosse halten den Fisch aufrecht. Brust- und Bauchflossen (paarig) steuern und bremsen.
• KIEMEN: Der Fisch nimmt Wasser mit dem Maul auf und presst es an den Kiemenblättchen vorbei nach außen (unter dem Kiemendeckel). Dabei geht der im Wasser gelöste SAUERSTOFF ins Blut, Kohlenstoffdioxid geht ins Wasser.
• SCHWIMMBLASE: ein mit Gas gefüllter Sack. Mit ihr kann der Fisch in jeder Tiefe SCHWEBEN, ohne Kraft zu brauchen. Mehr Gas → er steigt, weniger Gas → er sinkt.
• SEITENLINIENORGAN: spürt Strömungen und Bewegungen im Wasser.
• Fische sind WECHSELWARM: Ihre Körpertemperatur hängt vom Wasser ab.

Fortpflanzung: Das Weibchen legt viele Eier (LAICH) ins Wasser, das Männchen gibt seine Samenflüssigkeit darüber – ÄUSSERE BEFRUCHTUNG. Aus den Eiern schlüpfen Larven mit einem Dottersack als Nahrungsvorrat.

⚠️ Typischer Fehler: „Fische atmen Wasser." Nein – sie atmen den Sauerstoff, der im Wasser gelöst ist. Und: Wale und Delfine sind KEINE Fische, sondern Säugetiere mit Lungen.
💡 Kiemen = Atmen, Schwimmblase = Schweben, Schwanzflosse = Antrieb.`,
ru:`🐟 Рыбы (Fische) – приспособлены к жизни в воде
• ФОРМА ТЕЛА: обтекаемая (stromlinienförmig), как веретено – рыба легко скользит в воде.
• КОЖА: чешуя (Schuppen) лежит как черепица, сверху скользкий слой слизи (Schleimschicht).
• ПЛАВНИКИ (Flossen): хвостовой (Schwanzflosse) толкает вперёд. Спинной и анальный (Rücken- und Afterflosse) держат рыбу ровно. Грудные и брюшные (Brust- und Bauchflossen, парные) рулят и тормозят.
• ЖАБРЫ (Kiemen): рыба набирает воду ртом и прогоняет её мимо жаберных лепестков наружу (под жаберной крышкой – Kiemendeckel). При этом растворённый в воде КИСЛОРОД (Sauerstoff) переходит в кровь, а углекислый газ – в воду.
• ПЛАВАТЕЛЬНЫЙ ПУЗЫРЬ (Schwimmblase): мешочек с газом. С ним рыба может ПАРИТЬ (schweben) на любой глубине без усилий. Больше газа → поднимается, меньше → опускается.
• БОКОВАЯ ЛИНИЯ (Seitenlinienorgan): чувствует течения и движения в воде.
• Рыбы ХОЛОДНОКРОВНЫЕ (wechselwarm): температура тела зависит от воды.

Размножение: самка мечет много икры (Laich) в воду, самец поливает её своей семенной жидкостью – НАРУЖНОЕ ОПЛОДОТВОРЕНИЕ (äußere Befruchtung). Из икринок выходят личинки с желточным мешком (Dottersack) – запасом пищи.

⚠️ Частая ошибка: «Рыбы дышат водой». Нет – они дышат кислородом, растворённым в воде. И ещё: киты и дельфины – НЕ рыбы, а млекопитающие с лёгкими.
💡 Kiemen = дышать, Schwimmblase = парить, Schwanzflosse = двигатель.`,
en:`🐟 Fish (Fische) – adapted to life in water
• BODY SHAPE: streamlined (like a spindle) – the fish glides easily through the water.
• SKIN: scales (Schuppen) overlap like roof tiles, covered by a slippery layer of slime.
• FINS (Flossen): the tail fin (Schwanzflosse) drives the fish forward. Dorsal and anal fins keep it upright. Pectoral and pelvic fins (in pairs) steer and brake.
• GILLS (Kiemen): the fish takes in water with its mouth and pushes it past the gill filaments and out under the gill cover (Kiemendeckel). The OXYGEN dissolved in the water passes into the blood, carbon dioxide passes into the water.
• SWIM BLADDER (Schwimmblase): a gas-filled sac. It lets the fish HOVER at any depth without effort. More gas → it rises, less gas → it sinks.
• LATERAL LINE (Seitenlinienorgan): senses currents and movements in the water.
• Fish are COLD-BLOODED (wechselwarm): their body temperature depends on the water.

Reproduction: the female lays many eggs (Laich, spawn) in the water, the male releases his sperm over them – EXTERNAL FERTILISATION (äußere Befruchtung). Larvae hatch with a yolk sac (Dottersack) as a food store.

⚠️ Typical mistake: "Fish breathe water." No – they breathe the oxygen dissolved in the water. Also: whales and dolphins are NOT fish but mammals with lungs.
💡 Kiemen = breathing, Schwimmblase = hovering, Schwanzflosse = drive.`},

nxAmphibien:{
de:`🐸 Amphibien und Reptilien
AMPHIBIEN (Lurche) leben „in beiden Welten": als Larve im Wasser, erwachsen meist an Land.
• Froschlurche: Frosch, Kröte. Schwanzlurche: Molch, Salamander.
• Haut: nackt, dünn und immer FEUCHT – sie atmen mit der Lunge UND durch die Haut.
• Eier (LAICH) ohne Schale, werden ins Wasser gelegt.

METAMORPHOSE des Frosches (Verwandlung):
Laich → Kaulquappe mit Kiemen und Ruderschwanz → zuerst wachsen die HINTERBEINE → dann die Vorderbeine → Lungen entstehen, der Schwanz bildet sich zurück → Jungfrosch geht an Land.

REPTILIEN (Kriechtiere): Eidechsen, Schlangen, Schildkröten, Krokodile.
• Haut: TROCKEN, mit Hornschuppen – schützt vor dem Austrocknen. Reptilien häuten sich.
• Atmen NUR mit Lungen.
• Eier mit fester, lederartiger Schale, werden an LAND abgelegt. Keine Larven: Die Jungen sehen aus wie kleine Erwachsene.

Beide Gruppen sind WECHSELWARM: Ihre Körpertemperatur richtet sich nach der Umgebung. Darum sonnen sich Eidechsen am Morgen.

⚠️ Typischer Fehler: „Die Blindschleiche ist eine Schlange." Falsch – sie ist eine Eidechse ohne Beine. Und: „Frösche sind Reptilien." Falsch – feuchte Haut + Kaulquappen = Amphibien.
💡 Amphibien = feucht + Wasserkind. Reptilien = trocken + Schuppen + Landei.`,
ru:`🐸 Амфибии (Amphibien) и рептилии (Reptilien)
АМФИБИИ (Amphibien, Lurche – земноводные) живут «в двух мирах»: личинка в воде, взрослые чаще на суше.
• Бесхвостые (Froschlurche): лягушка (Frosch), жаба (Kröte). Хвостатые (Schwanzlurche): тритон (Molch), саламандра.
• Кожа: голая, тонкая и всегда ВЛАЖНАЯ (feucht) – дышат лёгкими И через кожу.
• Икра (Laich) без скорлупы, откладывается в воду.

МЕТАМОРФОЗ (Metamorphose) лягушки – превращение:
икра (Laich) → головастик (Kaulquappe) с жабрами и хвостом-веслом → сначала растут ЗАДНИЕ ноги (Hinterbeine) → потом передние → появляются лёгкие, хвост исчезает → лягушонок выходит на сушу.

РЕПТИЛИИ (Reptilien, Kriechtiere – пресмыкающиеся): ящерицы (Eidechsen), змеи (Schlangen), черепахи (Schildkröten), крокодилы.
• Кожа: СУХАЯ (trocken), с роговыми чешуйками (Hornschuppen) – защищает от высыхания. Рептилии линяют (häuten sich).
• Дышат ТОЛЬКО лёгкими.
• Яйца с плотной кожистой скорлупой, откладываются на СУШЕ. Личинок нет: детёныши похожи на маленьких взрослых.

Обе группы ХОЛОДНОКРОВНЫЕ (wechselwarm): температура тела зависит от окружающей среды. Поэтому ящерицы утром греются на солнце.

⚠️ Частая ошибка: «Веретеница (Blindschleiche) – это змея». Неверно – это ящерица без ног. И: «Лягушки – рептилии». Неверно – влажная кожа + головастики = амфибии.
💡 Амфибии = влажные + детство в воде. Рептилии = сухие + чешуя + яйца на суше.`,
en:`🐸 Amphibians (Amphibien) and reptiles (Reptilien)
AMPHIBIANS (Lurche) live "in both worlds": as larvae in water, as adults mostly on land.
• Frogs and toads (Froschlurche); newts and salamanders (Schwanzlurche).
• Skin: bare, thin and always MOIST – they breathe with lungs AND through the skin.
• Eggs (Laich, spawn) have no shell and are laid in water.

METAMORPHOSIS of the frog (the change):
spawn → tadpole (Kaulquappe) with gills and a paddle tail → the HIND LEGS grow first → then the front legs → lungs develop, the tail shrinks → the young frog goes on land.

REPTILES (Kriechtiere): lizards, snakes, tortoises/turtles, crocodiles.
• Skin: DRY, with horny scales (Hornschuppen) – protects against drying out. Reptiles shed their skin.
• They breathe ONLY with lungs.
• Eggs with a firm, leathery shell, laid on LAND. No larvae: the young look like small adults.

Both groups are COLD-BLOODED (wechselwarm): their body temperature follows the surroundings. That is why lizards sunbathe in the morning.

⚠️ Typical mistake: "The slow worm (Blindschleiche) is a snake." Wrong – it is a lizard without legs. And: "Frogs are reptiles." Wrong – moist skin + tadpoles = amphibians.
💡 Amphibians = moist + childhood in water. Reptiles = dry + scales + eggs on land.`},

nxInsekten:{
de:`🐝 Insekten und die Honigbiene
So erkennst du ein Insekt:
• Der Körper hat DREI Teile: KOPF (Fühler, Facettenaugen, Mundwerkzeuge), BRUST (hier sitzen die 6 Beine und meist 4 Flügel), HINTERLEIB.
• Immer SECHS Beine!
• Kein Knochenskelett, sondern ein Außenskelett aus CHITIN.
• Atmung durch feine Röhren (TRACHEEN).

Entwicklung:
• Vollständige Verwandlung: Ei → Larve (Raupe, Made) → PUPPE → fertiges Insekt (Schmetterling, Biene, Käfer).
• Unvollständige Verwandlung: Ei → Larve → fertiges Insekt, OHNE Puppe (Heuschrecke).

Die HONIGBIENE lebt im Bienenstaat mit drei „Berufen":
• 1 KÖNIGIN – legt alle Eier.
• viele tausend ARBEITERINNEN (Weibchen) – putzen, füttern die Larven, bauen Waben aus Wachs, bewachen den Stock und sammeln zuletzt Nektar und Pollen.
• DROHNEN (Männchen) – begatten die Königin.
Aus Nektar machen Bienen Honig. Mit dem SCHWÄNZELTANZ zeigen sie den anderen, wo es Futter gibt. Beim Sammeln bestäuben sie Blüten – ohne Bienen gäbe es viel weniger Obst.

⚠️ Typischer Fehler: „Spinnen sind Insekten." Falsch – Spinnen haben 8 Beine und nur 2 Körperteile.
💡 Insekt = 3 Körperteile + 6 Beine. Zähl die Beine!`,
ru:`🐝 Насекомые (Insekten) и медоносная пчела (Honigbiene)
Как узнать насекомое:
• Тело из ТРЁХ частей: ГОЛОВА (Kopf: усики – Fühler, фасеточные глаза – Facettenaugen, ротовой аппарат), ГРУДЬ (Brust: здесь 6 ног и обычно 4 крыла), БРЮШКО (Hinterleib).
• Всегда ШЕСТЬ ног!
• Нет костей, зато есть наружный скелет (Außenskelett) из ХИТИНА (Chitin).
• Дышат через тонкие трубочки – ТРАХЕИ (Tracheen).

Развитие:
• Полное превращение (vollständige Verwandlung): яйцо → личинка (Larve: гусеница – Raupe, Made) → КУКОЛКА (Puppe) → взрослое насекомое (бабочка, пчела, жук).
• Неполное превращение (unvollständige Verwandlung): яйцо → личинка → взрослое насекомое, БЕЗ куколки (кузнечик – Heuschrecke).

МЕДОНОСНАЯ ПЧЕЛА живёт в пчелиной семье (Bienenstaat), где три «профессии»:
• 1 МАТКА (Königin) – откладывает все яйца.
• много тысяч РАБОЧИХ ПЧЁЛ (Arbeiterinnen, самки) – убирают, кормят личинок, строят соты (Waben) из воска, охраняют улей и в конце жизни собирают нектар и пыльцу.
• ТРУТНИ (Drohnen, самцы) – спариваются с маткой.
Из нектара пчёлы делают мёд. Виляющим танцем (Schwänzeltanz) они показывают другим, где еда. Собирая нектар, они опыляют цветки – без пчёл было бы намного меньше фруктов.

⚠️ Частая ошибка: «Пауки – насекомые». Неверно – у пауков 8 ног и только 2 части тела.
💡 Насекомое = 3 части тела + 6 ног. Считай ноги!`,
en:`🐝 Insects (Insekten) and the honeybee (Honigbiene)
How to recognise an insect:
• The body has THREE parts: HEAD (Kopf: antennae, compound eyes, mouthparts), THORAX (Brust: the 6 legs and usually 4 wings sit here), ABDOMEN (Hinterleib).
• Always SIX legs!
• No bones, but an outer skeleton (Außenskelett) made of CHITIN.
• Breathing through fine tubes (TRACHEAE, Tracheen).

Development:
• Complete metamorphosis: egg → larva (caterpillar, maggot) → PUPA (Puppe) → adult insect (butterfly, bee, beetle).
• Incomplete metamorphosis: egg → larva → adult, with NO pupa (grasshopper).

The HONEYBEE lives in a colony (Bienenstaat) with three "jobs":
• 1 QUEEN (Königin) – lays all the eggs.
• many thousand WORKERS (Arbeiterinnen, females) – clean, feed the larvae, build wax combs, guard the hive and finally collect nectar and pollen.
• DRONES (Drohnen, males) – mate with the queen.
Bees turn nectar into honey. With the WAGGLE DANCE (Schwänzeltanz) they show the others where the food is. While collecting they pollinate flowers – without bees there would be far less fruit.

⚠️ Typical mistake: "Spiders are insects." Wrong – spiders have 8 legs and only 2 body parts.
💡 Insect = 3 body parts + 6 legs. Count the legs!`},

nxAtmung:{
de:`🫁 Atmung, Herz und Blutkreislauf
ATMUNG – Weg der Luft: Nase (wärmt, befeuchtet, reinigt) → Rachen → Kehlkopf → LUFTRÖHRE → zwei BRONCHIEN → immer feinere Äste → LUNGENBLÄSCHEN.
In den Lungenbläschen findet der GASAUSTAUSCH statt: Sauerstoff geht ins Blut, Kohlenstoffdioxid geht aus dem Blut in die Atemluft.
Einatmen: Das ZWERCHFELL zieht sich nach unten, die Rippen heben sich – der Brustraum wird größer, Luft strömt ein. Ausatmen: umgekehrt.

HERZ – ein faustgroßer Hohlmuskel, der wie eine Pumpe arbeitet. Die Herzscheidewand trennt die rechte und die linke Hälfte; jede hat einen VORHOF und eine HERZKAMMER. Herzklappen wirken wie Ventile: Das Blut fließt nur in eine Richtung.

BLUTGEFÄSSE: ARTERIEN führen vom Herzen WEG, VENEN führen zum Herzen HIN, KAPILLAREN sind haarfein – dort werden Stoffe ausgetauscht.

Zwei Kreisläufe:
• LUNGENKREISLAUF: rechte Herzkammer → Lunge (Sauerstoff tanken) → linker Vorhof.
• KÖRPERKREISLAUF: linke Herzkammer → ganzer Körper (Sauerstoff abgeben) → rechter Vorhof.

BLUT: rote Blutkörperchen tragen Sauerstoff, weiße wehren Krankheitserreger ab, Blutplättchen verschließen Wunden, das flüssige Blutplasma transportiert Nährstoffe.
PULS: In Ruhe etwa 70–90 Schläge pro Minute, beim Sport viel mehr.

⚠️ Typischer Fehler: „Wir atmen nur Sauerstoff ein." Nein – Luft enthält nur etwa 21 % Sauerstoff; auch die Ausatemluft enthält noch Sauerstoff (etwa 17 %).
💡 Arterie = Ab vom Herzen. Vene = Von überall zurück.`,
ru:`🫁 Дыхание (Atmung), сердце (Herz) и кровообращение (Blutkreislauf)
ДЫХАНИЕ – путь воздуха: нос (согревает, увлажняет, очищает) → глотка → гортань (Kehlkopf) → ТРАХЕЯ (Luftröhre) → два БРОНХА (Bronchien) → всё более тонкие веточки → ЛЁГОЧНЫЕ ПУЗЫРЬКИ (Lungenbläschen).
В лёгочных пузырьках идёт ГАЗООБМЕН (Gasaustausch): кислород (Sauerstoff) переходит в кровь, углекислый газ (Kohlenstoffdioxid) – из крови в выдыхаемый воздух.
Вдох: ДИАФРАГМА (Zwerchfell) опускается, рёбра поднимаются – грудная полость увеличивается, воздух входит. Выдох: наоборот.

СЕРДЦЕ (Herz) – полая мышца размером с кулак, работает как насос. Перегородка (Herzscheidewand) делит его на правую и левую половины; в каждой есть ПРЕДСЕРДИЕ (Vorhof) и ЖЕЛУДОЧЕК (Herzkammer). Клапаны (Herzklappen) – как вентили: кровь течёт только в одну сторону.

СОСУДЫ (Blutgefäße): АРТЕРИИ (Arterien) ведут ОТ сердца, ВЕНЫ (Venen) – К сердцу, КАПИЛЛЯРЫ (Kapillaren) тонкие как волос – там идёт обмен веществ.

Два круга:
• МАЛЫЙ, лёгочный (Lungenkreislauf): правый желудочек → лёгкие (набрать кислород) → левое предсердие.
• БОЛЬШОЙ (Körperkreislauf): левый желудочек → всё тело (отдать кислород) → правое предсердие.

КРОВЬ (Blut): красные кровяные тельца (rote Blutkörperchen) несут кислород, белые (weiße) борются с микробами, тромбоциты (Blutplättchen) закрывают раны, жидкая плазма (Blutplasma) переносит питательные вещества.
ПУЛЬС (Puls): в покое около 70–90 ударов в минуту, при спорте намного больше.

⚠️ Частая ошибка: «Мы вдыхаем только кислород». Нет – в воздухе лишь около 21 % кислорода; в выдыхаемом воздухе он тоже ещё есть (около 17 %).
💡 Arterie = Ab vom Herzen (от сердца). Vene = Von überall zurück (обратно).`,
en:`🫁 Breathing (Atmung), heart (Herz) and circulation (Blutkreislauf)
BREATHING – the path of the air: nose (warms, moistens, cleans) → throat → larynx (Kehlkopf) → WINDPIPE (Luftröhre) → two BRONCHI (Bronchien) → finer and finer branches → AIR SACS (Lungenbläschen).
GAS EXCHANGE (Gasaustausch) happens in the air sacs: oxygen passes into the blood, carbon dioxide passes from the blood into the air we breathe out.
Breathing in: the DIAPHRAGM (Zwerchfell) moves down, the ribs lift – the chest gets bigger and air flows in. Breathing out: the reverse.

HEART – a hollow muscle the size of a fist that works like a pump. A wall (Herzscheidewand) separates the right and left halves; each has an ATRIUM (Vorhof) and a VENTRICLE (Herzkammer). Heart valves (Herzklappen) let the blood flow in one direction only.

BLOOD VESSELS: ARTERIES lead AWAY from the heart, VEINS lead TO the heart, CAPILLARIES are hair-thin – substances are exchanged there.

Two circuits:
• LUNG CIRCUIT (Lungenkreislauf): right ventricle → lungs (pick up oxygen) → left atrium.
• BODY CIRCUIT (Körperkreislauf): left ventricle → whole body (deliver oxygen) → right atrium.

BLOOD: red blood cells carry oxygen, white blood cells fight germs, platelets (Blutplättchen) close wounds, the liquid plasma transports nutrients.
PULSE: about 70–90 beats per minute at rest, far more during sport.

⚠️ Typical mistake: "We only breathe in oxygen." No – air contains only about 21 % oxygen; the air we breathe out still contains oxygen (about 17 %).
💡 Arterie = Away from the heart. Vene = back to the heart.`},

nxVerdauung:{
de:`🍎 Verdauung und Zähne
Verdauung heißt: Die Nahrung wird in so kleine Bausteine zerlegt, dass sie ins Blut gelangen können.
Weg der Nahrung:
1. MUND – Zähne zerkleinern, Speichel macht gleitfähig und beginnt, Stärke zu Zucker abzubauen.
2. SPEISERÖHRE – Muskeln schieben den Bissen zum Magen (das klappt sogar im Liegen).
3. MAGEN – Magensaft mit Salzsäure tötet Keime; die Nahrung wird zu Speisebrei, die Eiweißverdauung beginnt.
4. DÜNNDARM (mehrere Meter lang) – Gallensaft und Bauchspeichel zerlegen die Nährstoffe fertig. Über die DARMZOTTEN gelangen sie ins BLUT.
5. DICKDARM – dem Rest wird Wasser entzogen.
6. ENDDARM/AFTER – die unverdaulichen Reste werden als Kot ausgeschieden.

ZÄHNE: Milchgebiss = 20 Zähne, bleibendes Gebiss = 32 Zähne (mit Weisheitszähnen).
• Schneidezähne schneiden ab, Eckzähne halten fest und reißen, Backenzähne zermahlen.
• Aufbau: Zahnkrone (sichtbar), Zahnhals, Zahnwurzel (im Kiefer). Außen ZAHNSCHMELZ – der härteste Stoff des Körpers –, darunter Zahnbein, innen die Zahnhöhle mit Nerven und Blutgefäßen.
• KARIES: Bakterien im Zahnbelag machen aus Zucker Säure, und die Säure greift den Zahnschmelz an. Darum: zweimal täglich putzen, wenig Süßes.

⚠️ Typischer Fehler: „Im Magen gehen die Nährstoffe ins Blut." Nein – das passiert im DÜNNDARM.
💡 Reihenfolge: Mund – Speiseröhre – Magen – Dünndarm – Dickdarm – After.`,
ru:`🍎 Пищеварение (Verdauung) и зубы (Zähne)
Пищеварение значит: пища расщепляется на такие маленькие «кирпичики», что они могут попасть в кровь.
Путь пищи:
1. РОТ (Mund) – зубы измельчают, слюна (Speichel) делает пищу скользкой и начинает расщеплять крахмал (Stärke) до сахара.
2. ПИЩЕВОД (Speiseröhre) – мышцы проталкивают комок к желудку (получается даже лёжа).
3. ЖЕЛУДОК (Magen) – желудочный сок (Magensaft) с соляной кислотой убивает микробы; пища становится кашицей (Speisebrei), начинается переваривание белков (Eiweiß).
4. ТОНКАЯ КИШКА (Dünndarm, несколько метров) – желчь (Gallensaft) и сок поджелудочной железы (Bauchspeichel) расщепляют вещества до конца. Через КИШЕЧНЫЕ ВОРСИНКИ (Darmzotten) они попадают в КРОВЬ.
5. ТОЛСТАЯ КИШКА (Dickdarm) – из остатков забирается вода.
6. ПРЯМАЯ КИШКА (Enddarm, After) – непереваренные остатки выводятся (Kot).

ЗУБЫ: молочных (Milchgebiss) – 20, постоянных (bleibendes Gebiss) – 32 (вместе с зубами мудрости, Weisheitszähne).
• Резцы (Schneidezähne) откусывают, клыки (Eckzähne) держат и рвут, коренные (Backenzähne) перетирают.
• Строение: коронка (Zahnkrone, видна), шейка (Zahnhals), корень (Zahnwurzel, в челюсти). Снаружи ЭМАЛЬ (Zahnschmelz) – самое твёрдое вещество тела, под ней дентин (Zahnbein), внутри полость с нервами и сосудами.
• КАРИЕС (Karies): бактерии в зубном налёте делают из сахара кислоту, а кислота разрушает эмаль. Поэтому: чистить два раза в день, меньше сладкого.

⚠️ Частая ошибка: «Питательные вещества попадают в кровь в желудке». Нет – это происходит в ТОНКОЙ КИШКЕ (Dünndarm).
💡 Порядок: Mund – Speiseröhre – Magen – Dünndarm – Dickdarm – After.`,
en:`🍎 Digestion (Verdauung) and teeth (Zähne)
Digestion means: food is broken down into building blocks so small that they can pass into the blood.
The path of food:
1. MOUTH (Mund) – teeth crush it, saliva (Speichel) makes it slippery and starts turning starch into sugar.
2. GULLET (Speiseröhre) – muscles push the bite to the stomach (this even works lying down).
3. STOMACH (Magen) – gastric juice with hydrochloric acid kills germs; the food becomes a mash and protein digestion begins.
4. SMALL INTESTINE (Dünndarm, several metres long) – bile and pancreatic juice finish breaking down the nutrients. Through the VILLI (Darmzotten) they pass into the BLOOD.
5. LARGE INTESTINE (Dickdarm) – water is taken out of what is left.
6. RECTUM/ANUS (Enddarm, After) – the indigestible rest leaves the body.

TEETH: milk teeth = 20, permanent teeth = 32 (including wisdom teeth).
• Incisors (Schneidezähne) cut, canines (Eckzähne) hold and tear, molars (Backenzähne) grind.
• Structure: crown (Zahnkrone, visible), neck (Zahnhals), root (Zahnwurzel, in the jaw). Outside is ENAMEL (Zahnschmelz) – the hardest substance in the body –, beneath it dentine (Zahnbein), inside the pulp cavity with nerves and blood vessels.
• TOOTH DECAY (Karies): bacteria in plaque turn sugar into acid, and the acid attacks the enamel. So: brush twice a day, eat few sweets.

⚠️ Typical mistake: "Nutrients enter the blood in the stomach." No – that happens in the SMALL INTESTINE.
💡 Order: Mund – Speiseröhre – Magen – Dünndarm – Dickdarm – After.`},

nxSinne:{
de:`👁️ Sinnesorgane: Auge, Ohr und Haut
Jedes Sinnesorgan ist auf einen bestimmten REIZ spezialisiert:
Auge – Licht • Ohr – Schall • Nase – Duftstoffe • Zunge – Geschmacksstoffe • Haut – Druck, Berührung, Wärme, Kälte, Schmerz.
Der Weg ist immer gleich: REIZ → SINNESORGAN → NERV → GEHIRN. Erst im Gehirn entsteht, was wir sehen, hören oder fühlen.

AUGE:
• HORNHAUT – durchsichtige Schutzschicht vorn.
• IRIS (Regenbogenhaut) – der farbige Ring; er macht die PUPILLE (das Sehloch) bei hellem Licht klein und im Dunkeln groß.
• LINSE – bündelt das Licht, damit ein scharfes Bild entsteht.
• NETZHAUT – hier sitzen die Sinneszellen: Stäbchen für Hell und Dunkel, Zapfen für Farben. Das Bild auf der Netzhaut steht auf dem Kopf; das Gehirn „dreht" es um.
• SEHNERV – leitet die Signale zum Gehirn.
Schutz: Augenbrauen, Wimpern, Lider, Tränenflüssigkeit.

OHR: Ohrmuschel fängt den Schall auf → Gehörgang → TROMMELFELL schwingt → drei GEHÖRKNÖCHELCHEN (Hammer, Amboss, Steigbügel) verstärken → HÖRSCHNECKE mit Sinneszellen → Hörnerv → Gehirn.
Im Innenohr liegt auch das Gleichgewichtsorgan. Sehr lauter Lärm zerstört Hörsinneszellen für immer!

HAUT: unser größtes Organ. Sie schützt, fühlt und regelt die Körpertemperatur (Schwitzen kühlt).

⚠️ Typischer Fehler: Iris und Pupille verwechseln – die Pupille ist nur das schwarze LOCH in der Iris.
💡 Hell → Pupille klein. Dunkel → Pupille groß.`,
ru:`👁️ Органы чувств (Sinnesorgane): глаз, ухо и кожа
Каждый орган чувств настроен на свой РАЗДРАЖИТЕЛЬ (Reiz):
глаз (Auge) – свет • ухо (Ohr) – звук (Schall) • нос – запахи • язык (Zunge) – вкус • кожа (Haut) – давление, прикосновение, тепло, холод, боль.
Путь всегда один: РАЗДРАЖИТЕЛЬ (Reiz) → ОРГАН ЧУВСТВ (Sinnesorgan) → НЕРВ (Nerv) → МОЗГ (Gehirn). Только в мозге возникает то, что мы видим, слышим или чувствуем.

ГЛАЗ:
• РОГОВИЦА (Hornhaut) – прозрачный защитный слой спереди.
• РАДУЖКА (Iris, Regenbogenhaut) – цветное кольцо; оно делает ЗРАЧОК (Pupille, отверстие) маленьким на ярком свету и большим в темноте.
• ХРУСТАЛИК (Linse) – собирает свет, чтобы получилось чёткое изображение.
• СЕТЧАТКА (Netzhaut) – здесь чувствительные клетки: палочки (Stäbchen) для светлого и тёмного, колбочки (Zapfen) для цветов. Изображение на сетчатке перевёрнуто; мозг его «переворачивает».
• ЗРИТЕЛЬНЫЙ НЕРВ (Sehnerv) – ведёт сигналы в мозг.
Защита: брови, ресницы (Wimpern), веки (Lider), слёзы.

УХО: ушная раковина (Ohrmuschel) ловит звук → слуховой проход (Gehörgang) → БАРАБАННАЯ ПЕРЕПОНКА (Trommelfell) колеблется → три СЛУХОВЫЕ КОСТОЧКИ (Gehörknöchelchen: молоточек – Hammer, наковальня – Amboss, стремечко – Steigbügel) усиливают → УЛИТКА (Hörschnecke) с чувствительными клетками → слуховой нерв (Hörnerv) → мозг.
Во внутреннем ухе находится и орган равновесия (Gleichgewichtsorgan). Очень громкий шум навсегда разрушает слуховые клетки!

КОЖА: наш самый большой орган. Она защищает, чувствует и регулирует температуру тела (пот охлаждает).

⚠️ Частая ошибка: путать радужку и зрачок – зрачок это просто чёрное ОТВЕРСТИЕ в радужке.
💡 Светло → зрачок маленький. Темно → зрачок большой.`,
en:`👁️ Sense organs (Sinnesorgane): eye, ear and skin
Each sense organ is specialised for one kind of STIMULUS (Reiz):
eye – light • ear – sound • nose – smells • tongue – tastes • skin – pressure, touch, warmth, cold, pain.
The path is always the same: STIMULUS → SENSE ORGAN → NERVE → BRAIN (Gehirn). Only in the brain does what we see, hear or feel come into being.

EYE (Auge):
• CORNEA (Hornhaut) – clear protective layer at the front.
• IRIS (Regenbogenhaut) – the coloured ring; it makes the PUPIL (Pupille, the opening) small in bright light and large in the dark.
• LENS (Linse) – focuses the light so that a sharp image forms.
• RETINA (Netzhaut) – the sensory cells sit here: rods (Stäbchen) for light and dark, cones (Zapfen) for colours. The image on the retina is upside down; the brain "turns" it round.
• OPTIC NERVE (Sehnerv) – carries the signals to the brain.
Protection: eyebrows, eyelashes, eyelids, tears.

EAR (Ohr): the outer ear catches the sound → ear canal → the EARDRUM (Trommelfell) vibrates → three tiny BONES (Gehörknöchelchen: hammer, anvil, stirrup) amplify → COCHLEA (Hörschnecke) with sensory cells → auditory nerve → brain.
The organ of balance is also in the inner ear. Very loud noise destroys hearing cells for ever!

SKIN (Haut): our largest organ. It protects, feels and controls body temperature (sweating cools).

⚠️ Typical mistake: mixing up iris and pupil – the pupil is just the black HOLE in the iris.
💡 Bright → small pupil. Dark → large pupil.`},

nxWinter:{
de:`❄️ Tiere im Winter
Im Winter ist es kalt und es gibt wenig Nahrung. Tiere haben verschiedene Strategien:

1. WINTERSCHLAF (Igel, Fledermaus, Murmeltier, Siebenschläfer): Das Tier frisst sich im Herbst ein Fettpolster an und schläft monatelang. Die Körpertemperatur sinkt stark (beim Igel von etwa 36 °C auf etwa 5 °C), Herzschlag und Atmung werden sehr langsam. Es frisst nichts und lebt vom Fett.
2. WINTERRUHE (Eichhörnchen, Dachs, Braunbär): Das Tier schläft viel, aber die Körpertemperatur sinkt kaum. Es wacht öfter auf und frisst von seinen Vorräten.
3. WINTERSTARRE (Frosch, Eidechse, Schlange, Insekten, Schnecken): Diese Tiere sind wechselwarm. Ihre Körpertemperatur sinkt mit der Umgebung, sie werden völlig starr und können nicht von selbst aufwachen. Sie brauchen ein frostfreies Versteck.
4. WINTERAKTIV (Reh, Fuchs, Hase, Wildschwein): dichtes Winterfell, sparsame Bewegung.
5. ZUGVÖGEL (Storch, Schwalbe, Kuckuck) fliegen in den Süden – vor allem, weil sie hier kein Futter finden. STANDVÖGEL (Amsel, Meise, Spatz) bleiben.

GLEICHWARM (Vögel, Säugetiere): halten ihre Körpertemperatur selbst. WECHSELWARM (Fische, Amphibien, Reptilien, Insekten): so warm wie die Umgebung.

⚠️ Typischer Fehler: „Das Eichhörnchen hält Winterschlaf." Nein – Winterruhe! Und: Winterschläfer nie wecken – das Aufwachen kostet so viel Energie, dass sie verhungern können.
💡 Schlaf = Temperatur tief. Ruhe = Temperatur fast normal. Starre = wechselwarm und steif.`,
ru:`❄️ Животные зимой (Tiere im Winter)
Зимой холодно и мало еды. У животных разные стратегии:

1. ЗИМНЯЯ СПЯЧКА (Winterschlaf: ёж – Igel, летучая мышь – Fledermaus, сурок – Murmeltier, соня – Siebenschläfer): осенью животное нагуливает жир и спит месяцами. Температура тела сильно падает (у ежа примерно с 36 °C до 5 °C), сердце и дыхание работают очень медленно. Оно ничего не ест и живёт за счёт жира.
2. ЗИМНИЙ ПОКОЙ (Winterruhe: белка – Eichhörnchen, барсук – Dachs, бурый медведь – Braunbär): животное много спит, но температура тела почти не падает. Оно часто просыпается и ест запасы.
3. ЗИМНЕЕ ОЦЕПЕНЕНИЕ (Winterstarre: лягушка, ящерица, змея, насекомые, улитки): эти животные холоднокровные. Температура их тела падает вместе с окружающей, они полностью цепенеют и не могут проснуться сами. Им нужно укрытие без мороза.
4. АКТИВНЫ ЗИМОЙ (winteraktiv: косуля – Reh, лиса, заяц, кабан): густая зимняя шерсть (Winterfell), экономные движения.
5. ПЕРЕЛЁТНЫЕ ПТИЦЫ (Zugvögel: аист – Storch, ласточка – Schwalbe, кукушка – Kuckuck) улетают на юг – прежде всего потому, что здесь нет корма. ОСЕДЛЫЕ ПТИЦЫ (Standvögel: дрозд – Amsel, синица – Meise, воробей – Spatz) остаются.

ТЕПЛОКРОВНЫЕ (gleichwarm: птицы, млекопитающие) сами поддерживают температуру тела. ХОЛОДНОКРОВНЫЕ (wechselwarm: рыбы, амфибии, рептилии, насекомые) – такие же тёплые, как среда вокруг.

⚠️ Частая ошибка: «Белка впадает в спячку». Нет – у неё Winterruhe! И ещё: никогда не буди животных в спячке – пробуждение тратит столько энергии, что они могут умереть от голода.
💡 Schlaf = температура низкая. Ruhe = температура почти обычная. Starre = холоднокровный и неподвижный.`,
en:`❄️ Animals in winter (Tiere im Winter)
In winter it is cold and food is scarce. Animals have different strategies:

1. HIBERNATION (Winterschlaf: hedgehog, bat, marmot, dormouse): the animal builds up fat in autumn and sleeps for months. Body temperature drops a lot (in a hedgehog from about 36 °C to about 5 °C), heartbeat and breathing become very slow. It eats nothing and lives on its fat.
2. WINTER REST (Winterruhe: squirrel, badger, brown bear): the animal sleeps a lot, but its body temperature hardly drops. It wakes up often and eats from its stores.
3. WINTER TORPOR (Winterstarre: frog, lizard, snake, insects, snails): these animals are cold-blooded. Their body temperature falls with the surroundings, they become completely stiff and cannot wake up by themselves. They need a frost-free hiding place.
4. ACTIVE IN WINTER (winteraktiv: deer, fox, hare, wild boar): thick winter coat, saving energy.
5. MIGRATORY BIRDS (Zugvögel: stork, swallow, cuckoo) fly south – mainly because they cannot find food here. RESIDENT BIRDS (Standvögel: blackbird, tit, sparrow) stay.

WARM-BLOODED (gleichwarm: birds, mammals): keep their own body temperature. COLD-BLOODED (wechselwarm: fish, amphibians, reptiles, insects): as warm as their surroundings.

⚠️ Typical mistake: "The squirrel hibernates." No – winter rest! And never wake a hibernating animal – waking up costs so much energy that it may starve.
💡 Schlaf = temperature low. Ruhe = temperature nearly normal. Starre = cold-blooded and stiff.`},

/* ------------------------------ ERDKUNDE ------------------------------ */
nxErde:{
de:`🌍 Planet Erde: Tag und Nacht, Jahreszeiten
Die Erde ist eine Kugel und der dritte von acht Planeten, die um die Sonne kreisen. Sie macht zwei Bewegungen:

1. DREHUNG um die eigene Achse (Rotation): einmal in 24 Stunden, von West nach Ost. → TAG und NACHT. Die Seite, die zur Sonne zeigt, hat Tag. Darum geht die Sonne im Osten auf und im Westen unter.
2. UMLAUF um die Sonne: einmal in 365 Tagen und etwa 6 Stunden = 1 Jahr. Aus den 6 Stunden wird alle 4 Jahre ein zusätzlicher Tag: das SCHALTJAHR mit 366 Tagen (29. Februar).

JAHRESZEITEN entstehen, weil die ERDACHSE SCHIEF steht. Ist die Nordhalbkugel zur Sonne geneigt, steht die Sonne bei uns hoch, die Tage sind lang → Sommer. Gleichzeitig ist auf der Südhalbkugel Winter. Ein halbes Jahr später ist es umgekehrt.
• 21. Juni: längster Tag • 21. Dezember: kürzester Tag • um den 20. März und 23. September: Tag und Nacht gleich lang.

Der MOND umkreist die Erde in etwa einem Monat.

⚠️ Typischer Fehler: „Im Sommer ist die Erde näher an der Sonne." Falsch! Der Grund ist die schiefe Erdachse.
💡 „Im Osten geht die Sonne auf, im Süden nimmt sie ihren Lauf, im Westen will sie untergehn, im Norden ist sie nie zu sehn."`,
ru:`🌍 Планета Земля: день и ночь, времена года
Земля – шар и третья из восьми планет, которые вращаются вокруг Солнца. У неё два движения:

1. ВРАЩЕНИЕ вокруг своей оси (Drehung, Rotation): один оборот за 24 часа, с запада на восток. → ДЕНЬ и НОЧЬ. На стороне, повёрнутой к Солнцу, день. Поэтому солнце встаёт на востоке (Osten) и садится на западе (Westen).
2. ОБРАЩЕНИЕ вокруг Солнца (Umlauf): один раз за 365 дней и примерно 6 часов = 1 год. Из этих 6 часов каждые 4 года получается лишний день: ВИСОКОСНЫЙ ГОД (Schaltjahr) – 366 дней (29 февраля).

ВРЕМЕНА ГОДА (Jahreszeiten) возникают потому, что ЗЕМНАЯ ОСЬ (Erdachse) НАКЛОНЕНА. Когда Северное полушарие (Nordhalbkugel) наклонено к Солнцу, солнце у нас стоит высоко, дни длинные → лето. В это же время в Южном полушарии (Südhalbkugel) зима. Через полгода – наоборот.
• 21 июня: самый длинный день • 21 декабря: самый короткий • около 20 марта и 23 сентября: день равен ночи.

ЛУНА (Mond) обходит Землю примерно за месяц.

⚠️ Частая ошибка: «Летом Земля ближе к Солнцу». Неверно! Причина – наклон земной оси.
💡 Немецкий стишок: «Im Osten geht die Sonne auf, im Süden nimmt sie ihren Lauf, im Westen will sie untergehn, im Norden ist sie nie zu sehn».`,
en:`🌍 Planet Earth: day and night, seasons
The Earth is a sphere and the third of eight planets that travel around the Sun. It makes two movements:

1. ROTATION about its own axis (Drehung): once in 24 hours, from west to east. → DAY and NIGHT. The side facing the Sun has day. That is why the Sun rises in the east and sets in the west.
2. ORBIT around the Sun (Umlauf): once in 365 days and about 6 hours = 1 year. Every 4 years those 6 hours add up to an extra day: the LEAP YEAR (Schaltjahr) with 366 days (29 February).

The SEASONS (Jahreszeiten) exist because the EARTH'S AXIS (Erdachse) is TILTED. When the northern hemisphere leans towards the Sun, the Sun is high in our sky and days are long → summer. At the same time it is winter in the southern hemisphere. Half a year later it is the other way round.
• 21 June: longest day • 21 December: shortest day • around 20 March and 23 September: day and night are equally long.

The MOON (Mond) orbits the Earth in about one month.

⚠️ Typical mistake: "In summer the Earth is closer to the Sun." Wrong! The reason is the tilted axis.
💡 German rhyme: the Sun rises in the east (Osten), runs through the south (Süden), sets in the west (Westen) and is never seen in the north (Norden).`},

nxGradnetz:{
de:`🌐 Das Gradnetz der Erde
Mit dem Gradnetz kann man jeden Ort der Erde genau angeben – wie mit Planquadraten.

BREITENKREISE verlaufen von West nach Ost, parallel zum Äquator.
• Der ÄQUATOR (0°) ist der längste Breitenkreis. Er teilt die Erde in NORD- und SÜDHALBKUGEL.
• Man zählt vom Äquator bis zu den Polen: 0° bis 90° Nord (Nordpol) und 0° bis 90° Süd (Südpol).

LÄNGENKREISE (Meridiane) verlaufen von Pol zu Pol.
• Der NULLMERIDIAN (0°) geht durch Greenwich, einen Stadtteil von London.
• Man zählt von dort 180° nach Westen und 180° nach Osten. Der Nullmeridian (zusammen mit dem 180. Längengrad) teilt die Erde in WEST- und OSTHALBKUGEL.

LAGE ANGEBEN: zuerst die Breite (N oder S), dann die Länge (W oder O).
Beispiele: Paderborn liegt bei etwa 52° N / 9° O. Berlin: etwa 52° N / 13° O.
So gehst du vor: 1. Breitenkreis suchen (links/rechts am Kartenrand). 2. Längenkreis suchen (oben/unten am Kartenrand). 3. Schnittpunkt finden.

⚠️ Typischer Fehler: Breite und Länge verwechseln. Auf deutschen Karten steht O für Osten (englisch E).
💡 BREITEnkreise liegen BREIT wie die Sprossen einer Leiter. LÄNGENkreise laufen der LÄNGE nach von oben nach unten.`,
ru:`🌐 Градусная сетка Земли (Gradnetz)
С помощью градусной сетки можно точно указать любое место на Земле.

ПАРАЛЛЕЛИ (Breitenkreise) идут с запада на восток, параллельно экватору.
• ЭКВАТОР (Äquator, 0°) – самая длинная параллель. Он делит Землю на СЕВЕРНОЕ и ЮЖНОЕ полушария (Nord- und Südhalbkugel).
• Считают от экватора к полюсам: от 0° до 90° северной широты (Северный полюс, Nordpol) и от 0° до 90° южной широты (Южный полюс, Südpol).

МЕРИДИАНЫ (Längenkreise, Meridiane) идут от полюса к полюсу.
• НУЛЕВОЙ МЕРИДИАН (Nullmeridian, 0°) проходит через Гринвич – район Лондона.
• От него считают 180° на запад и 180° на восток. Нулевой меридиан (вместе со 180-м) делит Землю на ЗАПАДНОЕ и ВОСТОЧНОЕ полушария (West- und Osthalbkugel).

КАК УКАЗАТЬ МЕСТО: сначала широта (Breite: N или S), потом долгота (Länge: W или O).
Примеры: Падерборн – примерно 52° N / 9° O. Берлин – примерно 52° N / 13° O.
Порядок действий: 1. Найди параллель (числа слева/справа на краю карты). 2. Найди меридиан (числа сверху/снизу). 3. Найди точку пересечения.

⚠️ Частая ошибка: путать широту и долготу. На немецких картах O значит Osten – восток (по-английски E).
💡 BREITEnkreise лежат «широко» (breit), как ступеньки лестницы. LÄNGENkreise идут «в длину» сверху вниз.`,
en:`🌐 The Earth's grid (Gradnetz)
With the grid of latitude and longitude you can give the exact position of any place on Earth.

LINES OF LATITUDE (Breitenkreise) run from west to east, parallel to the equator.
• The EQUATOR (Äquator, 0°) is the longest one. It divides the Earth into the NORTHERN and SOUTHERN hemispheres.
• You count from the equator to the poles: 0° to 90° north (North Pole) and 0° to 90° south (South Pole).

LINES OF LONGITUDE (Längenkreise, meridians) run from pole to pole.
• The PRIME MERIDIAN (Nullmeridian, 0°) passes through Greenwich, a district of London.
• From there you count 180° to the west and 180° to the east. The prime meridian (together with the 180th meridian) divides the Earth into the WESTERN and EASTERN hemispheres.

GIVING A POSITION: latitude first (N or S), then longitude (W or O).
Examples: Paderborn is at about 52° N / 9° E. Berlin: about 52° N / 13° E.
Steps: 1. Find the line of latitude (numbers at the left/right edge of the map). 2. Find the line of longitude (numbers at the top/bottom). 3. Find where they cross.

⚠️ Typical mistake: mixing up latitude and longitude. On German maps O stands for Osten (east).
💡 BREITEnkreise lie "broad" like the rungs of a ladder. LÄNGENkreise run "lengthwise" from top to bottom.`},

nxAtlas:{
de:`🗺️ Atlasarbeit, Kartentypen und Höhenlinien
Der ATLAS ist ein Buch voller Karten. So findest du schnell etwas:
• INHALTSVERZEICHNIS (vorn): Karten nach Gebieten geordnet.
• REGISTER (hinten): alle Namen nach dem ABC, mit Seite und Planquadrat, z. B. „Paderborn 24 C3" = Seite 24, Feld C3.
• LEGENDE: erklärt die Farben und Zeichen einer Karte. Immer zuerst lesen!

KARTENTYPEN:
• PHYSISCHE KARTE – zeigt die Landschaft: Höhen in Farben (Grün = Tiefland, Gelb = Hügelland, Braun = Gebirge, Blau = Wasser), dazu Flüsse und Städte.
• POLITISCHE KARTE – zeigt Staaten oder Bundesländer als Farbflächen, mit Grenzen und Hauptstädten.
• THEMATISCHE KARTE – zeigt EIN Thema, z. B. Klima, Bevölkerung, Wirtschaft, Bodennutzung.

HÖHENLINIEN verbinden alle Punkte, die gleich hoch über dem Meeresspiegel liegen.
• Linien ENG beieinander → STEILER Hang.
• Linien WEIT auseinander → FLACHES Gelände.
• Höhenangaben stehen in Metern über dem Meeresspiegel (m ü. NHN), z. B. Zugspitze 2962 m.

⚠️ Typischer Fehler: „Grün auf der physischen Karte bedeutet Wald." Nein – Grün bedeutet NIEDRIG gelegenes Land (Tiefland).
💡 Ort suchen? Erst ins Register schauen, dann Seite aufschlagen, dann Planquadrat suchen.`,
ru:`🗺️ Работа с атласом, типы карт и горизонтали (Höhenlinien)
АТЛАС – книга с картами. Как быстро что-то найти:
• ОГЛАВЛЕНИЕ (Inhaltsverzeichnis, в начале): карты по регионам.
• УКАЗАТЕЛЬ (Register, в конце): все названия по алфавиту, со страницей и квадратом, например «Paderborn 24 C3» = страница 24, квадрат C3.
• ЛЕГЕНДА (Legende): объясняет цвета и знаки карты. Всегда читай её первой!

ТИПЫ КАРТ:
• ФИЗИЧЕСКАЯ КАРТА (physische Karte) – показывает рельеф: высоты цветом (зелёный = низменность, Tiefland; жёлтый = холмы; коричневый = горы, Gebirge; синий = вода), а также реки и города.
• ПОЛИТИЧЕСКАЯ КАРТА (politische Karte) – показывает государства или федеральные земли цветными пятнами, с границами и столицами.
• ТЕМАТИЧЕСКАЯ КАРТА (thematische Karte) – показывает ОДНУ тему: климат, население, хозяйство, использование земли.

ГОРИЗОНТАЛИ (Höhenlinien) соединяют все точки на одинаковой высоте над уровнем моря (Meeresspiegel).
• Линии БЛИЗКО друг к другу → КРУТОЙ склон (steil).
• Линии ДАЛЕКО друг от друга → ПОЛОГАЯ местность (flach).
• Высота указана в метрах над уровнем моря (m ü. NHN), например Цугшпитце 2962 м.

⚠️ Частая ошибка: «Зелёный на физической карте – это лес». Нет – зелёный значит НИЗКО лежащая земля (низменность).
💡 Ищешь место? Сначала указатель (Register), потом страница, потом квадрат.`,
en:`🗺️ Using an atlas, types of maps and contour lines (Höhenlinien)
An ATLAS is a book full of maps. How to find things quickly:
• TABLE OF CONTENTS (Inhaltsverzeichnis, front): maps sorted by region.
• INDEX (Register, back): all names in alphabetical order with page and grid square, e.g. "Paderborn 24 C3" = page 24, square C3.
• KEY (Legende): explains the colours and symbols of a map. Always read it first!

TYPES OF MAPS:
• PHYSICAL MAP (physische Karte) – shows the landscape: heights in colours (green = lowland, yellow = hills, brown = mountains, blue = water), plus rivers and towns.
• POLITICAL MAP (politische Karte) – shows countries or federal states as coloured areas, with borders and capitals.
• THEMATIC MAP (thematische Karte) – shows ONE topic, e.g. climate, population, economy, land use.

CONTOUR LINES (Höhenlinien) join all points at the same height above sea level.
• Lines CLOSE together → STEEP slope.
• Lines FAR apart → FLAT ground.
• Heights are given in metres above sea level (m ü. NHN), e.g. Zugspitze 2962 m.

⚠️ Typical mistake: "Green on a physical map means forest." No – green means LOW-lying land.
💡 Looking for a place? Index first, then the page, then the grid square.`},

nxLandschaften:{
de:`🏞️ Die Großlandschaften Deutschlands
Von Norden nach Süden wird Deutschland immer höher. Man unterscheidet vier Großlandschaften:

1. NORDDEUTSCHES TIEFLAND (mit den Küsten von Nordsee und Ostsee): flach, meist unter 200 m. Viel Landwirtschaft, Lüneburger Heide, große Häfen (Hamburg).
2. MITTELGEBIRGE: bewaldete Berge mit runden Kuppen, bis etwa 1500 m. Beispiele: Harz (Brocken 1141 m), Sauerland, Eifel, Teutoburger Wald, Thüringer Wald, Erzgebirge, Schwarzwald (Feldberg 1493 m).
3. ALPENVORLAND: hügelig, zwischen Donau und Alpen. Viele Seen (Bodensee, Chiemsee), Wiesen und Weiden.
4. ALPEN: Hochgebirge mit schroffen Felsgipfeln. Höchster Berg Deutschlands: ZUGSPITZE (2962 m).

FLÜSSE: Rhein, Ems, Weser und Elbe fließen in die NORDSEE, die Oder in die OSTSEE. Die DONAU fließt als einziger großer deutscher Fluss nach Osten – ins Schwarze Meer.

Paderborn liegt am Rand der Westfälischen Bucht (Tiefland), gleich daneben beginnt das Mittelgebirge (Eggegebirge, Teutoburger Wald).

⚠️ Typischer Fehler: Mittelgebirge und Hochgebirge verwechseln. Mittelgebirge = runde, bewaldete Berge; Hochgebirge (Alpen) = über 2000 m, Fels, Schnee.
💡 Von Nord nach Süd: Tiefland – Mittelgebirge – Alpenvorland – Alpen („Tolle Menschen Aus Aachen").`,
ru:`🏞️ Крупные ландшафты Германии (Großlandschaften)
С севера на юг Германия становится всё выше. Различают четыре крупных ландшафта:

1. СЕВЕРОГЕРМАНСКАЯ НИЗМЕННОСТЬ (Norddeutsches Tiefland, с побережьями Северного и Балтийского морей – Nordsee, Ostsee): плоская, в основном ниже 200 м. Много сельского хозяйства, Люнебургская пустошь, большие порты (Гамбург).
2. СРЕДНЕГОРЬЕ (Mittelgebirge): лесистые горы с округлыми вершинами, примерно до 1500 м. Примеры: Гарц (Harz, гора Броккен 1141 м), Зауэрланд, Айфель, Тевтобургский лес, Тюрингенский лес, Рудные горы (Erzgebirge), Шварцвальд (Feldberg 1493 м).
3. ПРЕДАЛЬПЫ (Alpenvorland): холмы между Дунаем и Альпами. Много озёр (Bodensee, Chiemsee), луга и пастбища.
4. АЛЬПЫ (Alpen): высокие горы (Hochgebirge) с острыми скалистыми вершинами. Самая высокая гора Германии: ЦУГШПИТЦЕ (Zugspitze, 2962 м).

РЕКИ: Рейн, Эмс, Везер и Эльба впадают в СЕВЕРНОЕ МОРЕ (Nordsee), Одер – в БАЛТИЙСКОЕ (Ostsee). ДУНАЙ (Donau) – единственная большая немецкая река, которая течёт на восток, в Чёрное море.

Падерборн лежит на краю Вестфальской низменности (Westfälische Bucht), а рядом уже начинается среднегорье (Eggegebirge, Teutoburger Wald).

⚠️ Частая ошибка: путать Mittelgebirge и Hochgebirge. Среднегорье = округлые лесистые горы; высокогорье (Альпы) = выше 2000 м, скалы, снег.
💡 С севера на юг: Tiefland – Mittelgebirge – Alpenvorland – Alpen («Tolle Menschen Aus Aachen»).`,
en:`🏞️ Germany's major landscapes (Großlandschaften)
From north to south Germany gets higher and higher. There are four major landscapes:

1. NORTH GERMAN PLAIN (Norddeutsches Tiefland, with the North Sea and Baltic coasts): flat, mostly below 200 m. Lots of farming, Lüneburg Heath, big ports (Hamburg).
2. LOW MOUNTAIN RANGES (Mittelgebirge): wooded mountains with rounded tops, up to about 1500 m. Examples: Harz (Brocken 1141 m), Sauerland, Eifel, Teutoburg Forest, Thuringian Forest, Ore Mountains, Black Forest (Feldberg 1493 m).
3. ALPINE FORELAND (Alpenvorland): hilly, between the Danube and the Alps. Many lakes (Lake Constance, Chiemsee), meadows and pastures.
4. ALPS (Alpen): high mountains with rugged rocky peaks. Germany's highest mountain: ZUGSPITZE (2962 m).

RIVERS: Rhine, Ems, Weser and Elbe flow into the NORTH SEA, the Oder into the BALTIC SEA. The DANUBE (Donau) is the only big German river that flows east – into the Black Sea.

Paderborn lies at the edge of the Westphalian Lowland; right next to it the low mountains begin (Eggegebirge, Teutoburg Forest).

⚠️ Typical mistake: mixing up Mittelgebirge and Hochgebirge. Low mountain ranges = rounded, wooded; high mountains (Alps) = above 2000 m, rock, snow.
💡 From north to south: Tiefland – Mittelgebirge – Alpenvorland – Alpen ("Tolle Menschen Aus Aachen").`},

nxKueste:{
de:`🌊 Nordsee und Wattenmeer: Ebbe und Flut
An der Nordsee steigt und fällt das Wasser regelmäßig. Das sind die GEZEITEN (Tiden):
• FLUT = das Wasser STEIGT (etwa 6 Stunden) bis zum HOCHWASSER.
• EBBE = das Wasser FÄLLT (etwa 6 Stunden) bis zum NIEDRIGWASSER.
• Von einem Hochwasser zum nächsten vergehen etwa 12 Stunden und 25 Minuten. Es gibt also ungefähr zweimal am Tag Ebbe und zweimal Flut.
• TIDENHUB = Höhenunterschied zwischen Hoch- und Niedrigwasser.
Ursache: vor allem die ANZIEHUNGSKRAFT DES MONDES.

Das WATT ist der Meeresboden, der bei Niedrigwasser trockenfällt. Das WATTENMEER ist Nationalpark und UNESCO-Weltnaturerbe. Hier leben Wattwürmer, Muscheln, Krebse und Seehunde; Millionen Zugvögel machen Rast.
PRIELE sind Wasserrinnen im Watt. Bei Flut laufen sie zuerst voll – Lebensgefahr! Wattwanderung nur mit Wattführer.

KÜSTENSCHUTZ: DEICHE schützen das Land vor Sturmfluten. Das fruchtbare Land hinter dem Deich heißt MARSCH.
Inseln: Ostfriesische (Borkum, Norderney) und Nordfriesische Inseln (Sylt, Föhr). Die OSTSEE hat fast keine Gezeiten; dort liegt Rügen, die größte deutsche Insel.

⚠️ Typischer Fehler: „Ebbe = wenig Wasser, Flut = viel Wasser." Genauer: Ebbe und Flut sind die BEWEGUNG (fallen/steigen), Niedrig- und Hochwasser sind die Wasserstände.
💡 Flut = Fülle kommt. Ebbe = es ebbt ab.`,
ru:`🌊 Северное море и ватты (Wattenmeer): отлив и прилив (Ebbe und Flut)
На Северном море (Nordsee) вода регулярно поднимается и опускается. Это ПРИЛИВЫ И ОТЛИВЫ (Gezeiten, Tiden):
• ПРИЛИВ (Flut) = вода ПОДНИМАЕТСЯ (около 6 часов) до ПОЛНОЙ ВОДЫ (Hochwasser).
• ОТЛИВ (Ebbe) = вода ОПУСКАЕТСЯ (около 6 часов) до МАЛОЙ ВОДЫ (Niedrigwasser).
• От одной полной воды до следующей проходит примерно 12 часов 25 минут. То есть примерно два отлива и два прилива в сутки.
• ВЫСОТА ПРИЛИВА (Tidenhub) = разница между полной и малой водой.
Причина: прежде всего ПРИТЯЖЕНИЕ ЛУНЫ (Anziehungskraft des Mondes).

ВАТТ (Watt) – морское дно, которое при малой воде обнажается. ВАТТОВОЕ МОРЕ (Wattenmeer) – национальный парк и Всемирное природное наследие ЮНЕСКО. Здесь живут пескожилы (Wattwürmer), моллюски, крабы и тюлени (Seehunde); миллионы перелётных птиц останавливаются отдохнуть.
ПРИЛИВНЫЕ ПРОТОКИ (Priele) – канавы с водой в ваттах. При приливе они наполняются первыми – опасно для жизни! Гулять по ваттам только с проводником (Wattführer).

ЗАЩИТА БЕРЕГА (Küstenschutz): ДАМБЫ (Deiche) защищают землю от штормовых нагонов (Sturmflut). Плодородная земля за дамбой называется МАРШ (Marsch).
Острова: Восточно-Фризские (Borkum, Norderney) и Северо-Фризские (Sylt, Föhr). В БАЛТИЙСКОМ море (Ostsee) приливов почти нет; там находится Рюген – самый большой остров Германии.

⚠️ Частая ошибка: «Ebbe = мало воды, Flut = много воды». Точнее: Ebbe и Flut – это ДВИЖЕНИЕ (падает/растёт), а Niedrigwasser и Hochwasser – уровни воды.
💡 Flut – вода приходит. Ebbe – вода уходит.`,
en:`🌊 North Sea and Wadden Sea: low and high tide (Ebbe und Flut)
On the North Sea the water rises and falls regularly. These are the TIDES (Gezeiten, Tiden):
• FLOOD TIDE (Flut) = the water RISES (about 6 hours) up to HIGH WATER (Hochwasser).
• EBB TIDE (Ebbe) = the water FALLS (about 6 hours) down to LOW WATER (Niedrigwasser).
• From one high water to the next takes about 12 hours and 25 minutes. So there are roughly two ebb tides and two flood tides a day.
• TIDAL RANGE (Tidenhub) = the difference in height between high and low water.
Cause: mainly the PULL OF THE MOON's gravity.

The MUDFLATS (Watt) are the seabed that falls dry at low water. The WADDEN SEA (Wattenmeer) is a national park and a UNESCO World Heritage Site. Lugworms, mussels, crabs and seals live here; millions of migrating birds stop to rest.
TIDAL CREEKS (Priele) are water channels in the mudflats. They fill up first when the tide comes in – danger of death! Only walk on the mudflats with a guide.

COASTAL PROTECTION: DYKES (Deiche) protect the land from storm surges. The fertile land behind the dyke is called MARSH (Marsch).
Islands: East Frisian (Borkum, Norderney) and North Frisian Islands (Sylt, Föhr). The BALTIC SEA (Ostsee) has almost no tides; Rügen, Germany's largest island, lies there.

⚠️ Typical mistake: "Ebbe = little water, Flut = lots of water." More exactly: Ebbe and Flut are the MOVEMENT (falling/rising); Niedrigwasser and Hochwasser are the water levels.
💡 Flut = the water floods in. Ebbe = the water ebbs away.`},

nxStadtLand:{
de:`🏙️ Leben in Stadt und Land – und die Landwirtschaft
STADT: viele Menschen auf engem Raum, hohe Häuser, viele Arbeitsplätze, Schulen, Ärzte, Geschäfte, Busse und Bahnen. Nachteile: Lärm, Verkehr, hohe Mieten, wenig Grün.
LAND (Dorf): wenige Einwohner, Einfamilienhäuser, Felder und Natur, Ruhe. Nachteile: wenige Geschäfte und Ärzte, weite Wege. Viele sind PENDLER: Sie wohnen auf dem Land und fahren zur Arbeit in die Stadt.
Stadtgrößen: Kleinstadt (5 000–20 000 Einwohner), Mittelstadt (20 000–100 000), GROSSSTADT (ab 100 000), Millionenstadt (Berlin, Hamburg, München, Köln). Paderborn hat über 150 000 Einwohner → Großstadt.
Stadtviertel: Innenstadt (City) mit Fußgängerzone, Wohngebiete, Gewerbe- und Industriegebiete, Erholungsgebiete (Parks).

LANDWIRTSCHAFT erzeugt unsere Lebensmittel:
• ACKERBAU: Getreide (Weizen, Roggen, Gerste, Mais), Kartoffeln, Zuckerrüben, Raps. Die besten Böden (Löss) liegen in den BÖRDEN, z. B. Soester Börde.
• VIEHHALTUNG: Rinder (Milch, Fleisch), Schweine, Geflügel. Wo es nass oder bergig ist, gibt es GRÜNLAND (Wiesen und Weiden).
• SONDERKULTUREN: Wein, Obst, Gemüse, Hopfen.
KONVENTIONELL: Mineraldünger und chemische Pflanzenschutzmittel, viele Tiere im Stall → hohe Erträge, günstige Preise.
ÖKOLOGISCH (Bio): keine chemisch-synthetischen Spritzmittel, kein Kunstdünger (stattdessen Mist und wechselnde FRUCHTFOLGE), mehr Platz und Auslauf für Tiere → geringere Erträge, höhere Preise. Erkennbar am Bio-Siegel.

⚠️ Typischer Fehler: „Bio heißt nur gesünder." Es geht vor allem um Umwelt- und Tierschutz bei der Erzeugung.
💡 Fruchtfolge = jedes Jahr eine andere Pflanze auf demselben Feld – das hält den Boden gesund.`,
ru:`🏙️ Жизнь в городе и в деревне – и сельское хозяйство (Landwirtschaft)
ГОРОД (Stadt): много людей на малой площади, высокие дома, много рабочих мест, школы, врачи, магазины, автобусы и поезда. Минусы: шум, транспорт, высокая аренда, мало зелени.
ДЕРЕВНЯ (Land, Dorf): мало жителей, частные дома, поля и природа, тишина. Минусы: мало магазинов и врачей, далёкие дороги. Многие – МАЯТНИКОВЫЕ МИГРАНТЫ (Pendler): живут в деревне, а на работу ездят в город.
Размеры городов: малый (Kleinstadt, 5 000–20 000 жителей), средний (Mittelstadt, 20 000–100 000), КРУПНЫЙ (Großstadt, от 100 000), город-миллионер (Millionenstadt: Берлин, Гамбург, Мюнхен, Кёльн). В Падерборне больше 150 000 жителей → Großstadt.
Районы города: центр (Innenstadt, City) с пешеходной зоной (Fußgängerzone), жилые районы (Wohngebiete), промышленные зоны (Gewerbe- und Industriegebiete), зоны отдыха (парки).

СЕЛЬСКОЕ ХОЗЯЙСТВО производит наши продукты:
• ЗЕМЛЕДЕЛИЕ (Ackerbau): зерновые (Getreide: пшеница – Weizen, рожь – Roggen, ячмень – Gerste, кукуруза – Mais), картофель, сахарная свёкла (Zuckerrüben), рапс. Лучшие почвы (лёсс, Löss) – в БЁРДАХ (Börden), например Soester Börde.
• ЖИВОТНОВОДСТВО (Viehhaltung): коровы (молоко, мясо), свиньи, птица. Где сыро или гористо – ЛУГА И ПАСТБИЩА (Grünland: Wiesen und Weiden).
• ОСОБЫЕ КУЛЬТУРЫ (Sonderkulturen): виноград, фрукты, овощи, хмель.
ОБЫЧНОЕ (konventionell): минеральные удобрения и химические средства защиты растений, много животных в хлеву → высокие урожаи, низкие цены.
ЭКОЛОГИЧЕСКОЕ (ökologisch, Bio): без химических ядов и искусственных удобрений (вместо них навоз и СЕВООБОРОТ – Fruchtfolge), больше места и выгул для животных → урожаи меньше, цены выше. Узнаётся по знаку Bio-Siegel.

⚠️ Частая ошибка: «Био – это просто полезнее». Главное здесь – защита природы и животных при производстве.
💡 Fruchtfolge (севооборот) = каждый год на поле другое растение – так почва остаётся здоровой.`,
en:`🏙️ Life in town and country – and farming (Landwirtschaft)
TOWN/CITY (Stadt): many people in a small space, tall buildings, many jobs, schools, doctors, shops, buses and trains. Downsides: noise, traffic, high rents, little green.
COUNTRYSIDE (Land, Dorf): few inhabitants, family houses, fields and nature, quiet. Downsides: few shops and doctors, long distances. Many people are COMMUTERS (Pendler): they live in the country and travel to work in the city.
Sizes: small town (Kleinstadt, 5,000–20,000 inhabitants), medium-sized town (Mittelstadt, 20,000–100,000), CITY (Großstadt, 100,000 or more), city of over a million (Berlin, Hamburg, Munich, Cologne). Paderborn has over 150,000 inhabitants → Großstadt.
City districts: centre (Innenstadt, City) with a pedestrian zone, residential areas, business and industrial areas, recreation areas (parks).

FARMING produces our food:
• ARABLE FARMING (Ackerbau): cereals (wheat, rye, barley, maize), potatoes, sugar beet, rapeseed. The best soils (loess) are in the BÖRDEN, e.g. Soester Börde.
• LIVESTOCK (Viehhaltung): cattle (milk, meat), pigs, poultry. Where it is wet or hilly there is GRASSLAND (meadows and pastures).
• SPECIAL CROPS (Sonderkulturen): wine, fruit, vegetables, hops.
CONVENTIONAL: mineral fertiliser and chemical pesticides, many animals per barn → high yields, low prices.
ORGANIC (ökologisch, Bio): no synthetic chemical sprays, no artificial fertiliser (manure and CROP ROTATION – Fruchtfolge – instead), more space and outdoor runs for animals → lower yields, higher prices. Look for the Bio-Siegel label.

⚠️ Typical mistake: "Organic just means healthier." It is mainly about protecting the environment and animals during production.
💡 Fruchtfolge = a different crop on the same field every year – this keeps the soil healthy.`},

nxAlpen:{
de:`🏔️ Die Alpen: Höhenstufen und Tourismus
Die Alpen sind das höchste Gebirge Europas. Höchster Berg: MONT BLANC (rund 4800 m, an der Grenze Frankreich/Italien). Höchster Berg Deutschlands: Zugspitze (2962 m).
Alpenländer: Frankreich, Monaco, Italien, Schweiz, Liechtenstein, Österreich, Deutschland, Slowenien.

Je HÖHER, desto KÄLTER: Pro 100 m nimmt die Temperatur um etwa 0,6 °C ab (pro 1000 m also rund 6 °C). Darum wachsen in jeder Höhe andere Pflanzen – die HÖHENSTUFEN (von unten nach oben):
1. Tal: Äcker, Obst, Laub- und Mischwald
2. NADELWALD (bis zur WALDGRENZE, etwa 1800–2000 m)
3. MATTEN: Bergwiesen, Zwergsträucher – hier liegen die ALMEN
4. FELS und Schutt
5. SCHNEE und EIS (oberhalb der Schneegrenze): GLETSCHER

ALMWIRTSCHAFT: Im Sommer weiden die Kühe oben auf der Alm (Almauftrieb), im Herbst kommen sie zurück ins Tal (Almabtrieb).

TOURISMUS: im Winter Skifahren, im Sommer Wandern.
+ Arbeitsplätze und Einkommen für die Bergdörfer.
− Wald wird für Pisten gerodet (mehr LAWINEN und Erdrutsche), viel Verkehr und Müll, Schneekanonen brauchen viel Wasser und Strom.
SANFTER TOURISMUS nimmt Rücksicht auf die Natur: mit der Bahn anreisen, auf den Wegen bleiben, kleine Gasthöfe statt riesiger Hotels.
BANNWALD (Schutzwald) schützt Dörfer vor Lawinen.

⚠️ Typischer Fehler: „Oben ist es wärmer, weil man näher an der Sonne ist." Falsch – mit der Höhe wird es kälter.
💡 Von unten nach oben: Laubwald – Nadelwald – Matten – Fels – Eis.`,
ru:`🏔️ Альпы: высотные пояса (Höhenstufen) и туризм
Альпы – самые высокие горы Европы. Высочайшая вершина: МОНБЛАН (Mont Blanc, около 4800 м, на границе Франции и Италии). Высочайшая гора Германии: Цугшпитце (2962 м).
Альпийские страны: Франция, Монако, Италия, Швейцария, Лихтенштейн, Австрия, Германия, Словения.

Чем ВЫШЕ, тем ХОЛОДНЕЕ: на каждые 100 м температура падает примерно на 0,6 °C (на 1000 м – около 6 °C). Поэтому на каждой высоте растут свои растения – ВЫСОТНЫЕ ПОЯСА (снизу вверх):
1. Долина (Tal): пашни, сады, лиственный и смешанный лес (Laub- und Mischwald)
2. ХВОЙНЫЙ ЛЕС (Nadelwald) – до ГРАНИЦЫ ЛЕСА (Waldgrenze, примерно 1800–2000 м)
3. АЛЬПИЙСКИЕ ЛУГА (Matten): горные луга, низкие кустарнички – здесь находятся горные пастбища (Almen)
4. СКАЛЫ (Fels) и осыпи
5. СНЕГ и ЛЁД (Schnee und Eis, выше снеговой границы): ЛЕДНИКИ (Gletscher)

АЛЬПИЙСКОЕ СКОТОВОДСТВО (Almwirtschaft): летом коровы пасутся наверху (Almauftrieb – подъём), осенью возвращаются в долину (Almabtrieb – спуск).

ТУРИЗМ: зимой лыжи, летом походы.
+ Рабочие места и доходы для горных деревень.
− Лес вырубают под трассы (больше ЛАВИН – Lawinen – и оползней), много машин и мусора, снежные пушки (Schneekanonen) тратят много воды и электричества.
МЯГКИЙ ТУРИЗМ (sanfter Tourismus) бережёт природу: приезжать поездом, не сходить с троп, маленькие гостиницы вместо огромных отелей.
ЗАЩИТНЫЙ ЛЕС (Bannwald) защищает деревни от лавин.

⚠️ Частая ошибка: «Наверху теплее, потому что ближе к солнцу». Неверно – с высотой становится холоднее.
💡 Снизу вверх: Laubwald – Nadelwald – Matten – Fels – Eis.`,
en:`🏔️ The Alps: altitude zones (Höhenstufen) and tourism
The Alps are Europe's highest mountain range. Highest peak: MONT BLANC (about 4800 m, on the French–Italian border). Germany's highest mountain: Zugspitze (2962 m).
Alpine countries: France, Monaco, Italy, Switzerland, Liechtenstein, Austria, Germany, Slovenia.

The HIGHER, the COLDER: the temperature drops by about 0.6 °C per 100 m (about 6 °C per 1000 m). So different plants grow at each height – the ALTITUDE ZONES (from bottom to top):
1. Valley: fields, fruit, deciduous and mixed forest
2. CONIFEROUS FOREST (Nadelwald) up to the TREE LINE (Waldgrenze, about 1800–2000 m)
3. ALPINE MEADOWS (Matten): mountain grassland, dwarf shrubs – the mountain pastures (Almen) are here
4. ROCK and scree
5. SNOW and ICE (above the snow line): GLACIERS (Gletscher)

ALPINE FARMING (Almwirtschaft): in summer the cows graze up on the Alm (Almauftrieb), in autumn they come back down to the valley (Almabtrieb).

TOURISM: skiing in winter, hiking in summer.
+ Jobs and income for the mountain villages.
− Forest is cleared for ski runs (more AVALANCHES and landslides), lots of traffic and rubbish, snow cannons need a lot of water and electricity.
GENTLE TOURISM (sanfter Tourismus) respects nature: arrive by train, stay on the paths, small guesthouses instead of huge hotels.
PROTECTION FOREST (Bannwald) shields villages from avalanches.

⚠️ Typical mistake: "It is warmer at the top because you are closer to the Sun." Wrong – it gets colder with height.
💡 From bottom to top: Laubwald – Nadelwald – Matten – Fels – Eis.`},

nxRuhr:{
de:`⛏️ Bodenschätze und das Ruhrgebiet
BODENSCHÄTZE sind Rohstoffe aus der Erde, die der Mensch nutzt: Steinkohle, Braunkohle, Erdöl, Erdgas, Salz, Eisenerz, Kies und Sand.
STEINKOHLE entstand vor etwa 300 Millionen Jahren aus den Pflanzen riesiger Sumpfwälder: Sie wurden von Sand und Schlamm bedeckt und unter Druck und Hitze zu Kohle.

Das RUHRGEBIET in NRW (Duisburg, Essen, Bochum, Dortmund, Gelsenkirchen) ist mit rund 5 Millionen Menschen der größte Ballungsraum Deutschlands.
• Ab dem 19. Jahrhundert: In ZECHEN (Bergwerken) wurde Steinkohle UNTER TAGE abgebaut. In der Kokerei wurde daraus Koks, im HOCHOFEN machte man mit Koks aus Eisenerz Roheisen und daraus STAHL. Viele Menschen zogen zum Arbeiten hierher.
• Ab etwa 1960 – die KOHLEKRISE: Erdöl und Importkohle waren billiger. Zechen und Stahlwerke schlossen, viele wurden arbeitslos. 2018 schloss die letzte Steinkohlezeche (Prosper-Haniel in Bottrop).
• STRUKTURWANDEL: Die Wirtschaft stellt sich um – weg von Kohle und Stahl, hin zu DIENSTLEISTUNGEN, Universitäten, Technik, Logistik und Kultur. Aus alten Anlagen wurden Museen und Parks, z. B. die Zeche Zollverein in Essen (UNESCO-Welterbe).

BRAUNKOHLE liegt nah an der Oberfläche und wird im TAGEBAU (riesige offene Gruben) gewonnen, z. B. im Rheinischen Revier bei Köln. Danach wird die Landschaft REKULTIVIERT (neu gestaltet).
Kohle verbrennen setzt viel Kohlenstoffdioxid frei – schlecht fürs Klima. Darum steigt Deutschland aus der Kohle aus.

⚠️ Typischer Fehler: Steinkohle (unter Tage, Zeche) und Braunkohle (Tagebau) verwechseln.
💡 Strukturwandel = die STRUKTUR der Wirtschaft WANDELT sich: von der Zeche zum Büro.`,
ru:`⛏️ Полезные ископаемые (Bodenschätze) и Рурская область (Ruhrgebiet)
ПОЛЕЗНЫЕ ИСКОПАЕМЫЕ – сырьё из земли, которое использует человек: каменный уголь (Steinkohle), бурый уголь (Braunkohle), нефть (Erdöl), газ (Erdgas), соль, железная руда (Eisenerz), гравий и песок.
КАМЕННЫЙ УГОЛЬ образовался около 300 миллионов лет назад из растений огромных болотных лесов: их покрыли песок и ил, и под давлением и жаром они превратились в уголь.

РУРСКАЯ ОБЛАСТЬ в NRW (Дуйсбург, Эссен, Бохум, Дортмунд, Гельзенкирхен) – крупнейшая агломерация (Ballungsraum) Германии, около 5 миллионов человек.
• С XIX века: в ШАХТАХ (Zechen, Bergwerke) каменный уголь добывали ПОД ЗЕМЛЁЙ (unter Tage). На коксовом заводе из него делали кокс, а в ДОМЕННОЙ ПЕЧИ (Hochofen) с помощью кокса из железной руды получали чугун и потом СТАЛЬ (Stahl). Сюда приезжало много людей на работу.
• Примерно с 1960 года – УГОЛЬНЫЙ КРИЗИС (Kohlekrise): нефть и привозной уголь были дешевле. Шахты и сталелитейные заводы закрывались, многие потеряли работу. В 2018 году закрылась последняя шахта каменного угля (Prosper-Haniel в Ботропе).
• СТРУКТУРНАЯ ПЕРЕСТРОЙКА (Strukturwandel): экономика перестраивается – от угля и стали к СФЕРЕ УСЛУГ (Dienstleistungen), университетам, технике, логистике и культуре. Старые заводы стали музеями и парками, например шахта Цольферайн (Zeche Zollverein) в Эссене – наследие ЮНЕСКО.

БУРЫЙ УГОЛЬ лежит близко к поверхности, его добывают ОТКРЫТЫМ СПОСОБОМ (Tagebau – огромные карьеры), например в Рейнском бассейне под Кёльном. Потом ландшафт РЕКУЛЬТИВИРУЮТ (rekultivieren – восстанавливают).
При сжигании угля выделяется много углекислого газа – это вредно для климата. Поэтому Германия отказывается от угля.

⚠️ Частая ошибка: путать каменный уголь (под землёй, Zeche) и бурый уголь (Tagebau).
💡 Strukturwandel = СТРУКТУРА экономики МЕНЯЕТСЯ: от шахты к офису.`,
en:`⛏️ Natural resources (Bodenschätze) and the Ruhr area (Ruhrgebiet)
NATURAL RESOURCES are raw materials from the ground that people use: hard coal (Steinkohle), brown coal (Braunkohle), oil, natural gas, salt, iron ore, gravel and sand.
HARD COAL formed about 300 million years ago from the plants of huge swamp forests: they were covered by sand and mud and turned into coal under pressure and heat.

The RUHR AREA in NRW (Duisburg, Essen, Bochum, Dortmund, Gelsenkirchen) is Germany's largest urban area with about 5 million people.
• From the 19th century: hard coal was mined UNDERGROUND (unter Tage) in COLLIERIES (Zechen). In coking plants it was turned into coke; in the BLAST FURNACE (Hochofen) coke was used to turn iron ore into pig iron and then STEEL. Many people moved here to work.
• From about 1960 – the COAL CRISIS (Kohlekrise): oil and imported coal were cheaper. Mines and steelworks closed and many people lost their jobs. The last hard-coal mine (Prosper-Haniel in Bottrop) closed in 2018.
• STRUCTURAL CHANGE (Strukturwandel): the economy changes – away from coal and steel, towards SERVICES (Dienstleistungen), universities, technology, logistics and culture. Old sites became museums and parks, e.g. Zeche Zollverein in Essen (UNESCO World Heritage).

BROWN COAL lies close to the surface and is extracted in OPEN-CAST MINES (Tagebau, huge open pits), e.g. in the Rhenish mining area near Cologne. Afterwards the landscape is RECULTIVATED (reshaped).
Burning coal releases a lot of carbon dioxide – bad for the climate. That is why Germany is phasing out coal.

⚠️ Typical mistake: mixing up hard coal (underground, Zeche) and brown coal (open-cast, Tagebau).
💡 Strukturwandel = the STRUCTURE of the economy CHANGES: from the mine to the office.`},

nxWetter:{
de:`🌦️ Wetter, Klima und Klimazonen
WETTER = der Zustand der Luft an einem Ort zu einem bestimmten Zeitpunkt („Heute regnet es in Paderborn bei 12 °C").
KLIMA = das durchschnittliche Wetter eines Gebietes über lange Zeit (mindestens 30 Jahre).

WETTERELEMENTE und ihre Messgeräte:
• Temperatur – THERMOMETER (°C)
• Niederschlag (Regen, Schnee, Hagel) – NIEDERSCHLAGSMESSER (mm)
• Luftdruck – BAROMETER (hPa)
• Windrichtung – WINDFAHNE; Windstärke – Windmesser (ANEMOMETER)
• Luftfeuchtigkeit – HYGROMETER
Der Wind heißt nach der Richtung, AUS der er kommt: Westwind weht von Westen nach Osten.

KLIMADIAGRAMM: rote Kurve = Temperatur, blaue Säulen = Niederschlag, für alle 12 Monate.

KLIMAZONEN (vom Äquator zu den Polen):
1. TROPEN – ganzjährig heiß, keine Jahreszeiten wie bei uns (Regenwald, Savanne).
2. SUBTROPEN – heiße Sommer, milde Winter (z. B. Mittelmeerraum).
3. GEMÄSSIGTE ZONE – vier Jahreszeiten; hier liegt Deutschland.
4. KALTE ZONE (Polarzone und subpolare Zone) – lange, sehr kalte Winter, Eis und Tundra.
Grund: Am Äquator treffen die Sonnenstrahlen steil auf und wärmen stark; an den Polen treffen sie flach auf und verteilen sich auf eine große Fläche.

⚠️ Typischer Fehler: Wetter und Klima verwechseln. Ein kalter Tag ist Wetter, kein Klima.
💡 Wetter = heute. Klima = Durchschnitt aus vielen Jahren.`,
ru:`🌦️ Погода (Wetter), климат (Klima) и климатические пояса (Klimazonen)
ПОГОДА (Wetter) = состояние воздуха в каком-то месте в определённый момент («Сегодня в Падерборне дождь, 12 °C»).
КЛИМАТ (Klima) = средняя погода в регионе за долгое время (не меньше 30 лет).

ЭЛЕМЕНТЫ ПОГОДЫ и приборы:
• температура – ТЕРМОМЕТР (Thermometer, °C)
• осадки (Niederschlag: дождь, снег, град) – ОСАДКОМЕР (Niederschlagsmesser, мм)
• атмосферное давление (Luftdruck) – БАРОМЕТР (Barometer, гПа)
• направление ветра – ФЛЮГЕР (Windfahne); сила ветра – АНЕМОМЕТР (Windmesser, Anemometer)
• влажность воздуха (Luftfeuchtigkeit) – ГИГРОМЕТР (Hygrometer)
Ветер называют по стороне, ОТКУДА он дует: западный ветер (Westwind) дует с запада на восток.

КЛИМАТИЧЕСКАЯ ДИАГРАММА (Klimadiagramm): красная линия = температура, синие столбики = осадки, по всем 12 месяцам.

КЛИМАТИЧЕСКИЕ ПОЯСА (от экватора к полюсам):
1. ТРОПИКИ (Tropen) – жарко весь год, нет таких времён года, как у нас (дождевой лес, саванна).
2. СУБТРОПИКИ (Subtropen) – жаркое лето, мягкая зима (например, Средиземноморье).
3. УМЕРЕННЫЙ ПОЯС (gemäßigte Zone) – четыре времени года; здесь находится Германия.
4. ХОЛОДНЫЙ ПОЯС (kalte Zone: полярный и субполярный) – длинная, очень холодная зима, лёд и тундра.
Причина: у экватора солнечные лучи падают круто и сильно греют; у полюсов они падают полого и распределяются по большой площади.

⚠️ Частая ошибка: путать погоду и климат. Один холодный день – это погода, а не климат.
💡 Wetter = сегодня. Klima = среднее за много лет.`,
en:`🌦️ Weather (Wetter), climate (Klima) and climate zones (Klimazonen)
WEATHER = the state of the air at one place at a particular time ("Today it is raining in Paderborn at 12 °C").
CLIMATE = the average weather of a region over a long time (at least 30 years).

WEATHER ELEMENTS and their instruments:
• temperature – THERMOMETER (°C)
• precipitation (Niederschlag: rain, snow, hail) – RAIN GAUGE (Niederschlagsmesser, mm)
• air pressure (Luftdruck) – BAROMETER (hPa)
• wind direction – WIND VANE (Windfahne); wind speed – ANEMOMETER (Windmesser)
• humidity (Luftfeuchtigkeit) – HYGROMETER
A wind is named after the direction it comes FROM: a west wind blows from west to east.

CLIMATE GRAPH (Klimadiagramm): red curve = temperature, blue bars = precipitation, for all 12 months.

CLIMATE ZONES (from the equator to the poles):
1. TROPICS (Tropen) – hot all year, no seasons like ours (rainforest, savanna).
2. SUBTROPICS (Subtropen) – hot summers, mild winters (e.g. the Mediterranean).
3. TEMPERATE ZONE (gemäßigte Zone) – four seasons; Germany is here.
4. COLD ZONE (kalte Zone: polar and subpolar) – long, very cold winters, ice and tundra.
Reason: at the equator the Sun's rays hit steeply and heat strongly; at the poles they hit at a flat angle and spread over a large area.

⚠️ Typical mistake: mixing up weather and climate. One cold day is weather, not climate.
💡 Wetter = today. Klima = the average of many years.`},

/* ------------------------------ PHYSIK ------------------------------ */
nxTemperatur:{
de:`🌡️ Temperatur, Aggregatzustände und Wasserkreislauf
Die TEMPERATUR sagt, wie warm oder kalt etwas ist. Unser Gefühl täuscht – darum messen wir mit dem THERMOMETER in Grad Celsius (°C).
Flüssigkeitsthermometer: Beim Erwärmen DEHNT sich die Flüssigkeit AUS und steigt im Steigrohr; beim Abkühlen zieht sie sich zusammen und sinkt.
Celsius-Skala: 0 °C = Eis schmilzt (Schmelzpunkt des Wassers), 100 °C = Wasser siedet (Siedepunkt). Körpertemperatur: etwa 37 °C.
Richtig ablesen: auf Augenhöhe, warten, bis die Flüssigkeit stillsteht. Unter null: „minus 5 Grad" (−5 °C). Von −3 °C auf 4 °C sind es 7 Grad Unterschied.

Die drei AGGREGATZUSTÄNDE: FEST – FLÜSSIG – GASFÖRMIG (Eis – Wasser – Wasserdampf).
• fest → flüssig: SCHMELZEN • flüssig → fest: ERSTARREN (gefrieren)
• flüssig → gasförmig: VERDAMPFEN (langsam, unter 100 °C: VERDUNSTEN) • gasförmig → flüssig: KONDENSIEREN
Teilchenmodell: fest = Teilchen dicht an festen Plätzen; flüssig = dicht, aber verschiebbar; gasförmig = weit auseinander und schnell.

WASSERKREISLAUF: Die Sonne erwärmt Meere und Seen → Wasser VERDUNSTET → der Wasserdampf steigt auf, kühlt ab und KONDENSIERT zu Tröpfchen → WOLKEN → NIEDERSCHLAG (Regen, Schnee, Hagel) → das Wasser versickert (Grundwasser) oder fließt über Bäche und Flüsse zurück ins Meer. Es geht kein Wasser verloren.

⚠️ Typischer Fehler: Der weiße „Dampf" über dem Kochtopf ist kein Wasserdampf, sondern Nebel aus winzigen Tröpfchen. Echter Wasserdampf ist unsichtbar.
💡 Wärme rein → schmelzen, verdampfen. Wärme raus → kondensieren, erstarren.`,
ru:`🌡️ Температура, агрегатные состояния (Aggregatzustände) и круговорот воды (Wasserkreislauf)
ТЕМПЕРАТУРА показывает, насколько что-то тёплое или холодное. Ощущения обманывают – поэтому мы измеряем ТЕРМОМЕТРОМ в градусах Цельсия (°C).
Жидкостный термометр: при нагревании жидкость РАСШИРЯЕТСЯ (dehnt sich aus) и поднимается в трубочке; при охлаждении сжимается и опускается.
Шкала Цельсия: 0 °C = лёд тает (точка плавления воды, Schmelzpunkt), 100 °C = вода кипит (точка кипения, Siedepunkt). Температура тела: около 37 °C.
Как правильно считывать: на уровне глаз, подождать, пока жидкость остановится. Ниже нуля: «minus 5 Grad» (−5 °C). От −3 °C до 4 °C разница 7 градусов.

Три АГРЕГАТНЫХ СОСТОЯНИЯ: ТВЁРДОЕ (fest) – ЖИДКОЕ (flüssig) – ГАЗООБРАЗНОЕ (gasförmig): лёд – вода – водяной пар.
• твёрдое → жидкое: ПЛАВЛЕНИЕ (schmelzen) • жидкое → твёрдое: ЗАТВЕРДЕВАНИЕ (erstarren, замерзание)
• жидкое → газ: ИСПАРЕНИЕ (verdampfen; медленно, ниже 100 °C – verdunsten) • газ → жидкое: КОНДЕНСАЦИЯ (kondensieren)
Модель частиц (Teilchenmodell): твёрдое = частицы плотно на своих местах; жидкое = плотно, но подвижны; газ = далеко друг от друга и быстрые.

КРУГОВОРОТ ВОДЫ: солнце нагревает моря и озёра → вода ИСПАРЯЕТСЯ (verdunstet) → водяной пар поднимается, охлаждается и КОНДЕНСИРУЕТСЯ в капельки → ОБЛАКА (Wolken) → ОСАДКИ (Niederschlag: дождь, снег, град) → вода просачивается (грунтовые воды, Grundwasser) или по ручьям и рекам возвращается в море. Вода не теряется.

⚠️ Частая ошибка: белый «пар» над кастрюлей – это не водяной пар, а туман из крошечных капель. Настоящий водяной пар (Wasserdampf) невидим.
💡 Тепло внутрь → плавится, испаряется. Тепло наружу → конденсируется, замерзает.`,
en:`🌡️ Temperature, states of matter (Aggregatzustände) and the water cycle (Wasserkreislauf)
TEMPERATURE tells us how warm or cold something is. Our feeling is unreliable – so we measure with a THERMOMETER in degrees Celsius (°C).
Liquid thermometer: when heated, the liquid EXPANDS and rises in the tube; when cooled, it contracts and sinks.
Celsius scale: 0 °C = ice melts (melting point of water), 100 °C = water boils (boiling point). Body temperature: about 37 °C.
Reading it properly: at eye level, wait until the liquid stops moving. Below zero: "minus 5 degrees" (−5 °C). From −3 °C to 4 °C is a difference of 7 degrees.

The three STATES OF MATTER: SOLID (fest) – LIQUID (flüssig) – GAS (gasförmig): ice – water – water vapour.
• solid → liquid: MELTING (schmelzen) • liquid → solid: FREEZING (erstarren)
• liquid → gas: EVAPORATING (verdampfen; slowly, below 100 °C: verdunsten) • gas → liquid: CONDENSING (kondensieren)
Particle model: solid = particles close together in fixed places; liquid = close but movable; gas = far apart and fast.

WATER CYCLE: the Sun warms seas and lakes → water EVAPORATES → the vapour rises, cools and CONDENSES into droplets → CLOUDS → PRECIPITATION (rain, snow, hail) → the water seeps away (groundwater) or flows back to the sea through streams and rivers. No water is lost.

⚠️ Typical mistake: the white "steam" above a pot is not water vapour but mist made of tiny droplets. Real water vapour is invisible.
💡 Heat in → melting, evaporating. Heat out → condensing, freezing.`},

nxWaerme:{
de:`🔥 Wärmeausbreitung: Leitung, Strömung, Strahlung
Wärme geht von selbst immer vom WARMEN zum KALTEN Körper. Dafür gibt es drei Wege:

1. WÄRMELEITUNG – die Wärme wandert DURCH einen Stoff, der Stoff selbst bleibt an seinem Platz. Beispiel: Der Metalllöffel im heißen Tee wird am Griff heiß.
• Gute Wärmeleiter: Metalle (Kupfer, Aluminium, Eisen).
• Schlechte Wärmeleiter (= gute Dämmstoffe): Holz, Kunststoff, Glas, Wolle, Styropor und vor allem ruhende LUFT.

2. WÄRMESTRÖMUNG (Konvektion) – der warme Stoff bewegt sich SELBST und nimmt die Wärme mit. Nur in Flüssigkeiten und Gasen. Warme Luft und warmes Wasser steigen nach oben, kalte sinken nach unten. Beispiele: Heizung im Zimmer, Warmwasserheizung, Golfstrom.

3. WÄRMESTRAHLUNG – braucht KEINEN Stoff, geht sogar durch den leeren Weltraum. Beispiele: Sonne, Lagerfeuer. Dunkle Flächen nehmen viel Strahlung auf und werden heiß, helle und glänzende Flächen werfen sie zurück.

WÄRMEDÄMMUNG: Daunenjacke und Fell halten Luft fest; Doppelfenster haben eine Gasschicht; die Thermoskanne hat doppelte, verspiegelte Wände mit luftleerem Raum dazwischen – das bremst alle drei Wege.

⚠️ Typischer Fehler: „Die Jacke wärmt." Nein – sie macht keine Wärme, sie hält nur die Körperwärme zurück. Und: „Kälte kommt herein" – in Wahrheit geht Wärme hinaus.
💡 Leitung = durch feste Stoffe. Strömung = mit dem Stoff. Strahlung = ohne Stoff.`,
ru:`🔥 Как распространяется тепло: теплопроводность, конвекция, излучение
Тепло само всегда идёт от ТЁПЛОГО тела к ХОЛОДНОМУ. Есть три пути:

1. ТЕПЛОПРОВОДНОСТЬ (Wärmeleitung) – тепло идёт СКВОЗЬ вещество, а само вещество остаётся на месте. Пример: металлическая ложка в горячем чае нагревается до ручки.
• Хорошие проводники тепла (gute Wärmeleiter): металлы (медь, алюминий, железо).
• Плохие проводники (= хорошие утеплители, Dämmstoffe): дерево, пластик, стекло, шерсть, пенопласт и особенно неподвижный ВОЗДУХ.

2. КОНВЕКЦИЯ (Wärmeströmung) – тёплое вещество движется САМО и несёт тепло с собой. Только в жидкостях и газах. Тёплый воздух и тёплая вода поднимаются вверх, холодные опускаются вниз. Примеры: батарея в комнате, водяное отопление, Гольфстрим.

3. ТЕПЛОВОЕ ИЗЛУЧЕНИЕ (Wärmestrahlung) – ему НЕ нужно вещество, оно проходит даже через пустой космос. Примеры: Солнце, костёр. Тёмные поверхности поглощают много излучения и нагреваются, светлые и блестящие – отражают его.

ТЕПЛОИЗОЛЯЦИЯ (Wärmedämmung): пуховик и мех удерживают воздух; в двойных окнах слой газа; у термоса двойные зеркальные стенки с вакуумом между ними – это тормозит все три пути.

⚠️ Частая ошибка: «Куртка греет». Нет – она не создаёт тепло, а только удерживает тепло тела. И: «Холод заходит внутрь» – на самом деле тепло уходит наружу.
💡 Leitung = сквозь твёрдое вещество. Strömung = вместе с веществом. Strahlung = без вещества.`,
en:`🔥 How heat travels: conduction, convection, radiation
By itself heat always moves from the WARM to the COLD object. There are three ways:

1. CONDUCTION (Wärmeleitung) – heat travels THROUGH a material while the material itself stays in place. Example: a metal spoon in hot tea gets hot at the handle.
• Good conductors: metals (copper, aluminium, iron).
• Poor conductors (= good insulators): wood, plastic, glass, wool, polystyrene and above all still AIR.

2. CONVECTION (Wärmeströmung) – the warm material ITSELF moves and carries the heat along. Only in liquids and gases. Warm air and warm water rise, cold ones sink. Examples: a radiator heating a room, hot-water heating, the Gulf Stream.

3. RADIATION (Wärmestrahlung) – needs NO material, it even crosses empty space. Examples: the Sun, a campfire. Dark surfaces absorb a lot of radiation and get hot, light and shiny surfaces reflect it.

INSULATION (Wärmedämmung): a down jacket and fur trap air; double glazing has a layer of gas; a thermos flask has double, mirrored walls with a vacuum between them – this slows all three ways.

⚠️ Typical mistake: "The jacket warms you." No – it makes no heat, it only keeps your body heat in. And: "Cold comes in" – in fact heat goes out.
💡 Leitung = through solid material. Strömung = with the material. Strahlung = without material.`},

nxMagnet:{
de:`🧲 Magnetismus: Pole und Kompass
Ein Magnet zieht nur bestimmte Stoffe an: EISEN, NICKEL und KOBALT (und Stahl, weil er Eisen enthält). NICHT angezogen werden Aluminium, Kupfer, Gold, Holz, Kunststoff, Glas.

Jeder Magnet hat zwei POLE: NORDPOL (meist rot) und SÜDPOL (meist grün). An den Polen ist die Kraft am stärksten, in der Mitte am schwächsten.
POLREGEL:
• Gleiche Pole (N–N, S–S) STOSSEN sich AB.
• Ungleiche Pole (N–S) ZIEHEN sich AN.

Magnetkraft wirkt auch aus der Entfernung und durch Papier, Holz, Glas oder Wasser hindurch. Der Raum, in dem sie wirkt, heißt MAGNETFELD; Eisenfeilspäne machen es sichtbar.
Zerbricht ein Magnet, hat JEDES Stück wieder einen Nord- und einen Südpol. Einzelne Pole gibt es nicht.
Magnetisieren: Streicht man mit einem Magneten mehrmals in dieselbe Richtung über einen Eisennagel, wird der Nagel selbst magnetisch. Starke Stöße oder Hitze zerstören den Magnetismus.

Die ERDE ist ein riesiger Magnet. Die KOMPASSNADEL ist ein kleiner, drehbarer Magnet und stellt sich in Nord-Süd-Richtung ein; ihr Nordpol zeigt nach Norden. Eisen oder Magnete in der Nähe stören den Kompass.

⚠️ Typischer Fehler: „Magnete ziehen alle Metalle an." Falsch – eine Getränkedose aus Aluminium oder ein Kupferdraht bleibt nicht hängen.
💡 Gleich und gleich stößt sich ab, Gegensätze ziehen sich an.`,
ru:`🧲 Магнетизм: полюса (Pole) и компас
Магнит притягивает только некоторые вещества: ЖЕЛЕЗО (Eisen), НИКЕЛЬ и КОБАЛЬТ (и сталь – Stahl, потому что в ней есть железо). НЕ притягиваются алюминий, медь, золото, дерево, пластик, стекло.

У каждого магнита два ПОЛЮСА: СЕВЕРНЫЙ (Nordpol, обычно красный) и ЮЖНЫЙ (Südpol, обычно зелёный). На полюсах сила самая большая, в середине – самая слабая.
ПРАВИЛО ПОЛЮСОВ (Polregel):
• Одинаковые полюса (N–N, S–S) ОТТАЛКИВАЮТСЯ (stoßen sich ab).
• Разные полюса (N–S) ПРИТЯГИВАЮТСЯ (ziehen sich an).

Магнитная сила действует на расстоянии и сквозь бумагу, дерево, стекло или воду. Пространство, где она действует, называется МАГНИТНЫМ ПОЛЕМ (Magnetfeld); железные опилки (Eisenfeilspäne) делают его видимым.
Если магнит сломать, у КАЖДОГО куска снова будут северный и южный полюса. Отдельных полюсов не бывает.
Намагничивание (magnetisieren): если несколько раз провести магнитом по железному гвоздю в одну сторону, гвоздь сам станет магнитом. Сильные удары или жар разрушают магнетизм.

ЗЕМЛЯ – огромный магнит. СТРЕЛКА КОМПАСА (Kompassnadel) – маленький вращающийся магнит, она встаёт в направлении север–юг; её северный полюс показывает на север. Железо или магниты рядом мешают компасу.

⚠️ Частая ошибка: «Магниты притягивают все металлы». Неверно – алюминиевая банка или медная проволока не прилипнут.
💡 Одинаковые отталкиваются, противоположности притягиваются.`,
en:`🧲 Magnetism: poles and the compass
A magnet attracts only certain materials: IRON (Eisen), NICKEL and COBALT (and steel, because it contains iron). NOT attracted: aluminium, copper, gold, wood, plastic, glass.

Every magnet has two POLES: NORTH POLE (usually red) and SOUTH POLE (usually green). The force is strongest at the poles and weakest in the middle.
POLE RULE:
• Like poles (N–N, S–S) REPEL each other.
• Unlike poles (N–S) ATTRACT each other.

Magnetic force also works at a distance and through paper, wood, glass or water. The space where it acts is called the MAGNETIC FIELD (Magnetfeld); iron filings make it visible.
If a magnet breaks, EACH piece again has a north and a south pole. Single poles do not exist.
Magnetising: stroke an iron nail several times in the same direction with a magnet and the nail itself becomes magnetic. Hard knocks or heat destroy magnetism.

The EARTH is a giant magnet. A COMPASS NEEDLE is a small magnet that can turn freely; it lines up north–south and its north pole points north. Iron or magnets nearby disturb the compass.

⚠️ Typical mistake: "Magnets attract all metals." Wrong – an aluminium can or a copper wire will not stick.
💡 Like repels like, opposites attract.`},

nxStromkreis:{
de:`💡 Der einfache Stromkreis
Strom fließt nur in einem GESCHLOSSENEN Stromkreis. Dazu gehören:
• STROMQUELLE (Batterie) mit Pluspol (+) und Minuspol (−)
• LEITUNGEN (Kabel)
• GERÄT (Lampe, Motor, Klingel)
• SCHALTER – er schließt oder unterbricht den Stromkreis.

LEITER leiten den Strom: alle Metalle (Kupfer, Eisen, Aluminium), Graphit (Bleistiftmine), Salzwasser – und der menschliche Körper!
NICHTLEITER (Isolatoren) leiten ihn nicht: Kunststoff, Gummi, Glas, Porzellan, trockenes Holz, Luft. Darum ist ein Kabel innen aus Kupfer und außen aus Kunststoff.

SCHALTZEICHEN (für Schaltpläne): Leitung = gerader Strich • Lampe = Kreis mit Kreuz • Batterie = ein langer dünner (+) und ein kurzer dicker (−) Strich • Schalter = Strich mit einer schräg geöffneten Stelle.

REIHENSCHALTUNG: Die Lampen liegen hintereinander in EINEM Stromkreis. Dreht man eine heraus, gehen ALLE aus. Die Lampen leuchten schwächer.
PARALLELSCHALTUNG: Jede Lampe hat ihren eigenen Zweig. Fällt eine aus, leuchten die anderen weiter – und alle leuchten hell. So ist es im Haushalt.

KURZSCHLUSS: Plus- und Minuspol sind direkt verbunden, ohne Gerät dazwischen – die Leitung wird sehr heiß.
⚡ Sicherheit: Experimentiere NUR mit Batterien! Der Strom aus der Steckdose (230 Volt) ist lebensgefährlich.

⚠️ Typischer Fehler: „Ein Kabel zur Lampe reicht." Nein – der Strom braucht einen Hin- UND einen Rückweg.
💡 Reihe = eine kaputt, alle aus. Parallel = jede für sich.`,
ru:`💡 Простая электрическая цепь (Stromkreis)
Ток течёт только в ЗАМКНУТОЙ цепи (geschlossener Stromkreis). В неё входят:
• ИСТОЧНИК ТОКА (Stromquelle, батарейка) с плюсом (Pluspol, +) и минусом (Minuspol, −)
• ПРОВОДА (Leitungen, Kabel)
• ПРИБОР (Gerät: лампа, мотор, звонок)
• ВЫКЛЮЧАТЕЛЬ (Schalter) – замыкает или размыкает цепь.

ПРОВОДНИКИ (Leiter) проводят ток: все металлы (медь – Kupfer, железо, алюминий), графит (грифель карандаша), солёная вода – и тело человека!
ИЗОЛЯТОРЫ (Nichtleiter, Isolatoren) не проводят: пластик (Kunststoff), резина (Gummi), стекло, фарфор, сухое дерево, воздух. Поэтому провод внутри медный, а снаружи пластиковый.

УСЛОВНЫЕ ЗНАКИ (Schaltzeichen) для схем: провод = прямая линия • лампа = круг с крестом • батарейка = длинная тонкая (+) и короткая толстая (−) чёрточки • выключатель = линия с косо открытым местом.

ПОСЛЕДОВАТЕЛЬНОЕ СОЕДИНЕНИЕ (Reihenschaltung): лампы стоят друг за другом в ОДНОЙ цепи. Выкрутишь одну – гаснут ВСЕ. Лампы светят слабее.
ПАРАЛЛЕЛЬНОЕ СОЕДИНЕНИЕ (Parallelschaltung): у каждой лампы своя ветка. Одна перегорит – остальные светят дальше, и все светят ярко. Так устроено в доме.

КОРОТКОЕ ЗАМЫКАНИЕ (Kurzschluss): плюс и минус соединены напрямую, без прибора – провод сильно нагревается.
⚡ Безопасность: опыты ТОЛЬКО с батарейками! Ток из розетки (Steckdose, 230 вольт) смертельно опасен.

⚠️ Частая ошибка: «К лампе хватит одного провода». Нет – току нужен путь туда И обратно.
💡 Reihe = одна сломалась – все погасли. Parallel = каждая сама по себе.`,
en:`💡 The simple electric circuit (Stromkreis)
Current flows only in a CLOSED circuit. It needs:
• a POWER SOURCE (Stromquelle, battery) with a positive (+) and a negative (−) pole
• WIRES (Leitungen, Kabel)
• a DEVICE (lamp, motor, bell)
• a SWITCH (Schalter) – it closes or breaks the circuit.

CONDUCTORS (Leiter) carry the current: all metals (copper, iron, aluminium), graphite (pencil lead), salt water – and the human body!
INSULATORS (Nichtleiter, Isolatoren) do not: plastic, rubber, glass, porcelain, dry wood, air. That is why a cable is copper inside and plastic outside.

CIRCUIT SYMBOLS (Schaltzeichen): wire = straight line • lamp = circle with a cross • battery = one long thin (+) and one short thick (−) line • switch = a line with a slanted open gap.

SERIES CIRCUIT (Reihenschaltung): the lamps are one after another in ONE loop. Unscrew one and ALL go out. The lamps glow more dimly.
PARALLEL CIRCUIT (Parallelschaltung): each lamp has its own branch. If one fails, the others stay on – and all are bright. This is how homes are wired.

SHORT CIRCUIT (Kurzschluss): the plus and minus poles are connected directly with no device in between – the wire gets very hot.
⚡ Safety: experiment ONLY with batteries! Mains electricity from the socket (230 volts) can kill.

⚠️ Typical mistake: "One wire to the lamp is enough." No – the current needs a way there AND a way back.
💡 Reihe (series) = one broken, all off. Parallel = each on its own.`},

nxLicht:{
de:`🔦 Licht und Schatten, Reflexion, Mondphasen
LICHTQUELLEN erzeugen selbst Licht: Sonne, Kerze, Lampe, Sterne. Alle anderen Körper (Mond, Tisch, Buch) werden nur BELEUCHTET und werfen Licht zurück. Wir sehen einen Gegenstand, wenn Licht von ihm in unser Auge fällt.
Licht breitet sich GERADLINIG aus und ist extrem schnell: etwa 300 000 km in einer Sekunde.

SCHATTEN entsteht hinter einem lichtundurchlässigen Körper. Man braucht: Lichtquelle, Gegenstand, Schirm (Wand). Je NÄHER der Gegenstand an der Lampe ist, desto GRÖSSER wird der Schatten.

REFLEXION: Ein Spiegel wirft Licht zurück. REFLEXIONSGESETZ: Einfallswinkel = Reflexionswinkel. Glatte Flächen spiegeln, raue Flächen STREUEN das Licht in alle Richtungen. Reflektoren am Fahrrad und helle Kleidung machen dich im Dunkeln sichtbar.

MONDPHASEN: Der Mond leuchtet nicht selbst – die Sonne beleuchtet immer eine Hälfte. Weil er in etwa einem Monat (rund 29,5 Tage) um die Erde läuft, sehen wir verschieden viel von der hellen Hälfte:
Neumond (unsichtbar) → zunehmender Mond → Vollmond → abnehmender Mond → Neumond.
Bei uns gilt: rechte Seite hell = ZUNEHMEND, linke Seite hell = ABNEHMEND.
MONDFINSTERNIS: Die Erde steht zwischen Sonne und Mond, der Mond liegt im Erdschatten. SONNENFINSTERNIS: Der Mond steht zwischen Sonne und Erde.

⚠️ Typischer Fehler: „Die Mondphasen entstehen durch den Schatten der Erde." Falsch – das wäre eine Mondfinsternis. Die Phasen entstehen durch unseren Blickwinkel.
💡 Licht läuft geradeaus – darum gibt es Schatten.`,
ru:`🔦 Свет и тень, отражение (Reflexion), фазы Луны (Mondphasen)
ИСТОЧНИКИ СВЕТА (Lichtquellen) сами создают свет: Солнце, свеча, лампа, звёзды. Все остальные тела (Луна, стол, книга) только ОСВЕЩЕНЫ и отбрасывают свет. Мы видим предмет, когда свет от него попадает нам в глаз.
Свет распространяется ПРЯМОЛИНЕЙНО (geradlinig) и невероятно быстро: около 300 000 км за секунду.

ТЕНЬ (Schatten) возникает за непрозрачным телом. Нужны: источник света, предмет, экран (стена). Чем БЛИЖЕ предмет к лампе, тем БОЛЬШЕ тень.

ОТРАЖЕНИЕ (Reflexion): зеркало отбрасывает свет. ЗАКОН ОТРАЖЕНИЯ (Reflexionsgesetz): угол падения (Einfallswinkel) = углу отражения (Reflexionswinkel). Гладкие поверхности отражают как зеркало, шероховатые РАССЕИВАЮТ (streuen) свет во все стороны. Отражатели на велосипеде и светлая одежда делают тебя заметным в темноте.

ФАЗЫ ЛУНЫ: Луна сама не светит – Солнце всегда освещает одну её половину. Она обходит Землю примерно за месяц (около 29,5 дня), поэтому мы видим разную часть светлой половины:
новолуние (Neumond, не видно) → растущая луна (zunehmender Mond) → полнолуние (Vollmond) → убывающая луна (abnehmender Mond) → новолуние.
У нас: светлая правая сторона = РАСТУЩАЯ, светлая левая = УБЫВАЮЩАЯ.
ЛУННОЕ ЗАТМЕНИЕ (Mondfinsternis): Земля стоит между Солнцем и Луной, Луна в тени Земли. СОЛНЕЧНОЕ ЗАТМЕНИЕ (Sonnenfinsternis): Луна стоит между Солнцем и Землёй.

⚠️ Частая ошибка: «Фазы Луны возникают из-за тени Земли». Неверно – это было бы лунное затмение. Фазы возникают из-за того, под каким углом мы смотрим.
💡 Свет идёт прямо – поэтому бывает тень.`,
en:`🔦 Light and shadow, reflection, phases of the Moon (Mondphasen)
LIGHT SOURCES (Lichtquellen) make their own light: the Sun, a candle, a lamp, stars. All other objects (Moon, table, book) are only LIT and throw light back. We see an object when light from it enters our eye.
Light travels in STRAIGHT LINES (geradlinig) and extremely fast: about 300,000 km in one second.

A SHADOW (Schatten) forms behind an object that does not let light through. You need: a light source, an object and a screen (wall). The CLOSER the object is to the lamp, the BIGGER the shadow.

REFLECTION (Reflexion): a mirror throws light back. LAW OF REFLECTION: angle of incidence (Einfallswinkel) = angle of reflection (Reflexionswinkel). Smooth surfaces mirror; rough surfaces SCATTER (streuen) light in all directions. Reflectors on your bike and light clothes make you visible in the dark.

PHASES OF THE MOON: the Moon does not shine by itself – the Sun always lights one half. Because it orbits the Earth in about a month (roughly 29.5 days), we see different amounts of the bright half:
new moon (Neumond, invisible) → waxing moon (zunehmender Mond) → full moon (Vollmond) → waning moon (abnehmender Mond) → new moon.
In Germany: right side bright = WAXING, left side bright = WANING.
LUNAR ECLIPSE (Mondfinsternis): the Earth is between the Sun and the Moon; the Moon is in the Earth's shadow. SOLAR ECLIPSE (Sonnenfinsternis): the Moon is between the Sun and the Earth.

⚠️ Typical mistake: "The Moon's phases are caused by the Earth's shadow." Wrong – that would be a lunar eclipse. The phases come from our viewing angle.
💡 Light travels straight – that is why there are shadows.`},

nxSchall:{
de:`🔊 Schall: Schwingung, Lautstärke, Tonhöhe
Schall entsteht, wenn etwas SCHWINGT (schnell hin und her zittert): eine Gitarrensaite, das Fell einer Trommel, die Stimmbänder, die Membran eines Lautsprechers. Das ist die SCHALLQUELLE.
Die Schwingung breitet sich als SCHALLWELLE aus – in Luft, Wasser und festen Stoffen. Schall braucht immer einen Stoff: Im luftleeren Raum (Weltall) ist es still.
SCHALLGESCHWINDIGKEIT in Luft: etwa 340 m in einer Sekunde. Licht ist viel schneller – darum sieht man den Blitz, bevor man den Donner hört. Faustregel: Sekunden zwischen Blitz und Donner geteilt durch 3 = Entfernung in km.

LAUTSTÄRKE: Je WEITER die Schallquelle ausschwingt, desto LAUTER ist der Ton. Man misst in DEZIBEL (dB): Flüstern etwa 30 dB, Gespräch 60 dB, Straßenverkehr 80 dB, Disco 100 dB und mehr. Dauerlärm ab etwa 85 dB schädigt das Gehör.

TONHÖHE: Je SCHNELLER etwas schwingt, desto HÖHER ist der Ton. Die FREQUENZ gibt an, wie viele Schwingungen es pro Sekunde sind; die Einheit ist HERTZ (Hz).
• kurze, dünne, straff gespannte Saite → hoher Ton
• lange, dicke, locker gespannte Saite → tiefer Ton
Menschen hören etwa 20 bis 20 000 Hz. Darüber liegt der ULTRASCHALL (Fledermäuse), darunter der Infraschall (Elefanten).
ECHO: Schall wird an einer Wand zurückgeworfen.

⚠️ Typischer Fehler: Lautstärke und Tonhöhe verwechseln. Ein Ton kann hoch und leise sein (Mücke) oder tief und laut (Pauke).
💡 Weit schwingen = laut. Schnell schwingen = hoch.`,
ru:`🔊 Звук (Schall): колебания, громкость, высота тона
Звук возникает, когда что-то КОЛЕБЛЕТСЯ (schwingt – быстро дрожит туда-сюда): струна гитары, кожа барабана, голосовые связки, мембрана динамика. Это ИСТОЧНИК ЗВУКА (Schallquelle).
Колебание распространяется как ЗВУКОВАЯ ВОЛНА (Schallwelle) – в воздухе, воде и твёрдых телах. Звуку всегда нужно вещество: в безвоздушном пространстве (в космосе) тихо.
СКОРОСТЬ ЗВУКА (Schallgeschwindigkeit) в воздухе: около 340 м в секунду. Свет намного быстрее – поэтому молнию видно раньше, чем слышно гром. Правило: секунды между молнией и громом разделить на 3 = расстояние в км.

ГРОМКОСТЬ (Lautstärke): чем ШИРЕ размах колебаний, тем ГРОМЧЕ звук. Измеряют в ДЕЦИБЕЛАХ (Dezibel, dB): шёпот около 30 дБ, разговор 60 дБ, уличное движение 80 дБ, дискотека 100 дБ и больше. Постоянный шум от примерно 85 дБ вредит слуху.

ВЫСОТА ТОНА (Tonhöhe): чем БЫСТРЕЕ колебания, тем ВЫШЕ звук. ЧАСТОТА (Frequenz) показывает, сколько колебаний в секунду; единица – ГЕРЦ (Hertz, Hz).
• короткая, тонкая, туго натянутая струна → высокий звук
• длинная, толстая, слабо натянутая струна → низкий звук
Человек слышит примерно от 20 до 20 000 Гц. Выше – УЛЬТРАЗВУК (Ultraschall, летучие мыши), ниже – инфразвук (слоны).
ЭХО (Echo): звук отражается от стены.

⚠️ Частая ошибка: путать громкость и высоту. Звук может быть высоким и тихим (комар) или низким и громким (литавра).
💡 Широко колеблется = громко. Быстро колеблется = высоко.`,
en:`🔊 Sound (Schall): vibration, loudness, pitch
Sound is made when something VIBRATES (moves quickly to and fro): a guitar string, a drum skin, the vocal cords, a loudspeaker cone. That is the SOUND SOURCE (Schallquelle).
The vibration spreads as a SOUND WAVE (Schallwelle) – in air, water and solids. Sound always needs a material: in a vacuum (space) it is silent.
SPEED OF SOUND in air: about 340 m in one second. Light is far faster – that is why you see lightning before you hear thunder. Rule of thumb: seconds between lightning and thunder divided by 3 = distance in km.

LOUDNESS (Lautstärke): the WIDER the source swings, the LOUDER the sound. It is measured in DECIBELS (dB): whisper about 30 dB, conversation 60 dB, road traffic 80 dB, disco 100 dB or more. Constant noise from about 85 dB damages hearing.

PITCH (Tonhöhe): the FASTER something vibrates, the HIGHER the note. FREQUENCY (Frequenz) is the number of vibrations per second; the unit is HERTZ (Hz).
• short, thin, tight string → high note
• long, thick, slack string → low note
Humans hear from about 20 to 20,000 Hz. Above that is ULTRASOUND (bats), below it infrasound (elephants).
ECHO: sound is thrown back by a wall.

⚠️ Typical mistake: mixing up loudness and pitch. A sound can be high and quiet (a mosquito) or low and loud (a kettledrum).
💡 Wide swing = loud. Fast swing = high.`},
});

/* =====================================================================
   LESSON ROWS  [key, grade, subject, title de, title ru, title en]
   ===================================================================== */
addLessons([
  ['nxLeben',5,'bio','Kennzeichen des Lebendigen','Признаки живого','Signs of life'],
  ['nxZelle',5,'bio','Die Zelle: Pflanzen- und Tierzelle','Клетка: растительная и животная','The cell: plant and animal cell'],
  ['nxPflanze',5,'bio','Aufbau der Blütenpflanze & Fotosynthese','Строение растения и фотосинтез','Parts of a plant & photosynthesis'],
  ['nxBluete',5,'bio','Blüte, Bestäubung, Befruchtung','Цветок, опыление, оплодотворение','Flower, pollination, fertilisation'],
  ['nxSamen',5,'bio','Samen, Keimung, Früchte & Verbreitung','Семена, прорастание, плоды','Seeds, germination, fruits & dispersal'],
  ['nxWald',5,'bio','Bäume & Wald','Деревья и лес','Trees and the forest'],
  ['nxNutztiere',5,'bio','Nutztiere: Rind, Schwein, Huhn','Домашние животные: корова, свинья, курица','Farm animals: cattle, pig, chicken'],
  ['nxFische',5,'bio','Fische','Рыбы','Fish'],
  ['nxAmphibien',5,'bio','Amphibien & Reptilien','Амфибии и рептилии','Amphibians and reptiles'],
  ['nxInsekten',6,'bio','Insekten & Honigbiene','Насекомые и медоносная пчела','Insects and the honeybee'],
  ['nxAtmung',5,'bio','Atmung, Herz & Blutkreislauf','Дыхание, сердце и кровообращение','Breathing, heart and circulation'],
  ['nxVerdauung',5,'bio','Verdauung & Zähne','Пищеварение и зубы','Digestion and teeth'],
  ['nxSinne',6,'bio','Sinnesorgane: Auge, Ohr, Haut','Органы чувств: глаз, ухо, кожа','Sense organs: eye, ear, skin'],
  ['nxWinter',5,'bio','Tiere im Winter','Животные зимой','Animals in winter'],
  ['nxErde',5,'geo','Planet Erde: Tag & Nacht, Jahreszeiten','Планета Земля: день и ночь, времена года','Planet Earth: day & night, seasons'],
  ['nxGradnetz',5,'geo','Das Gradnetz der Erde','Градусная сетка Земли','The Earth\'s grid'],
  ['nxAtlas',5,'geo','Atlas, Kartentypen & Höhenlinien','Атлас, типы карт и горизонтали','Atlas, map types & contour lines'],
  ['nxLandschaften',5,'geo','Großlandschaften Deutschlands','Крупные ландшафты Германии','Germany\'s major landscapes'],
  ['nxKueste',5,'geo','Nordsee & Wattenmeer: Ebbe und Flut','Северное море: отлив и прилив','North Sea & Wadden Sea: tides'],
  ['nxStadtLand',5,'geo','Stadt, Land & Landwirtschaft','Город, деревня и сельское хозяйство','Town, country & farming'],
  ['nxAlpen',5,'geo','Alpen: Höhenstufen & Tourismus','Альпы: высотные пояса и туризм','The Alps: altitude zones & tourism'],
  ['nxRuhr',6,'geo','Bodenschätze & Ruhrgebiet','Полезные ископаемые и Рурская область','Natural resources & the Ruhr area'],
  ['nxWetter',6,'geo','Wetter, Klima & Klimazonen','Погода, климат и климатические пояса','Weather, climate & climate zones'],
  ['nxTemperatur',5,'physik','Temperatur, Aggregatzustände & Wasserkreislauf','Температура, агрегатные состояния, круговорот воды','Temperature, states of matter & water cycle'],
  ['nxWaerme',6,'physik','Wärmeausbreitung','Распространение тепла','How heat travels'],
  ['nxMagnet',5,'physik','Magnetismus','Магнетизм','Magnetism'],
  ['nxStromkreis',5,'physik','Der einfache Stromkreis','Простая электрическая цепь','The simple circuit'],
  ['nxLicht',6,'physik','Licht, Schatten & Mondphasen','Свет, тень и фазы Луны','Light, shadow & Moon phases'],
  ['nxSchall',6,'physik','Schall','Звук','Sound'],
]);

/* =====================================================================
   TESTS – one per lesson (h is set by T), plus two generated tests
   ===================================================================== */
const SVG0='xmlns="http://www.w3.org/2000/svg"', INK='stroke="#2d3436" stroke-width="3"';
const svgLamp='<svg viewBox="0 0 160 70" width="180" '+SVG0+'><line x1="10" y1="35" x2="55" y2="35" '+INK+'/><line x1="105" y1="35" x2="150" y2="35" '+INK+'/><circle cx="80" cy="35" r="25" fill="#fffbe8" '+INK+'/><line x1="62" y1="17" x2="98" y2="53" '+INK+'/><line x1="98" y1="17" x2="62" y2="53" '+INK+'/></svg>';
const svgBatt='<svg viewBox="0 0 160 70" width="180" '+SVG0+'><line x1="10" y1="35" x2="72" y2="35" '+INK+'/><line x1="72" y1="8" x2="72" y2="62" stroke="#2d3436" stroke-width="2"/><line x1="88" y1="22" x2="88" y2="48" stroke="#2d3436" stroke-width="7"/><line x1="88" y1="35" x2="150" y2="35" '+INK+'/><text x="58" y="18" font-size="14" font-weight="bold">+</text><text x="97" y="18" font-size="14" font-weight="bold">−</text></svg>';
const svgSwitch='<svg viewBox="0 0 160 70" width="180" '+SVG0+'><line x1="10" y1="45" x2="58" y2="45" '+INK+'/><line x1="102" y1="45" x2="150" y2="45" '+INK+'/><circle cx="60" cy="45" r="4" fill="#2d3436"/><circle cx="100" cy="45" r="4" fill="#2d3436"/><line x1="60" y1="45" x2="96" y2="20" '+INK+'/></svg>';
const ring=(cx,r)=>'<ellipse cx="'+cx+'" cy="62" rx="'+r+'" ry="'+Math.round(r*0.8)+'" fill="none" stroke="#a0522d" stroke-width="1.6"/>';
const svgHoehe='<svg viewBox="0 0 260 130" width="280" '+SVG0+'><rect width="260" height="130" fill="#f6f1e3"/>'+[56,48,40,32,24,16,8].map(r=>ring(66,r)).join('')+[56,36,16].map(r=>ring(194,r)).join('')+'<text x="66" y="126" font-size="15" font-weight="bold" text-anchor="middle">A</text><text x="194" y="126" font-size="15" font-weight="bold" text-anchor="middle">B</text></svg>';
const svgMoon='<svg viewBox="0 0 120 120" width="130" '+SVG0+'><rect width="120" height="120" fill="#1e272e"/><circle cx="60" cy="60" r="46" fill="#3d4852"/><path d="M60,14 A46,46 0 0 1 60,106 Z" fill="#ffeaa7"/></svg>';
function svgThermo(t){
  const y=v=>230-(v+10)*4;                       /* scale −10 … 40 °C, 4 px per degree */
  let s='<svg viewBox="0 0 110 260" width="120" '+SVG0+'><rect x="44" y="14" width="14" height="222" rx="7" fill="#fff" stroke="#2d3436" stroke-width="2"/><circle cx="51" cy="242" r="13" fill="#eb3b5a" stroke="#2d3436" stroke-width="2"/><rect x="47" y="'+y(t)+'" width="8" height="'+(236-y(t))+'" fill="#eb3b5a"/>';
  for(let v=-10;v<=40;v++){ const L=v%10===0?16:(v%5===0?11:6);
    s+='<line x1="60" y1="'+y(v)+'" x2="'+(60+L)+'" y2="'+y(v)+'" stroke="#2d3436" stroke-width="'+(v%10===0?1.8:1)+'"/>';
    if(v%10===0) s+='<text x="80" y="'+(y(v)+4)+'" font-size="11">'+String(v).replace('-','−')+'</text>'; }
  return s+'<text x="20" y="22" font-size="12" font-weight="bold">°C</text></svg>';
}

addTests([
/* ------------------------------ BIOLOGIE ------------------------------ */
T('nx5-leben',5,'bio','🌱',['Kennzeichen des Lebendigen','Признаки живого','Signs of life'],['Was lebt – und was nicht?','Что живое, а что нет?','What is alive – and what is not?'],'nxLeben',[
  mc('Welches ist KEIN Kennzeichen des Lebendigen?','Что НЕ является признаком живого?','Which is NOT a sign of life?',['Farbe','Wachstum','Fortpflanzung','Stoffwechsel']),
  mc('Was gehört zum Stoffwechsel?','Что относится к обмену веществ?','What belongs to metabolism?',['Ernährung und Atmung','Laufen und Springen','Sehen und Hören']),
  tf('Pflanzen sind Lebewesen.','Растения – живые существа.','Plants are living things.',true),
  tf('Ein Auto ist ein Lebewesen, weil es sich bewegt und Benzin verbraucht.','Машина – живое существо, потому что двигается и расходует бензин.','A car is a living thing because it moves and uses petrol.',false),
  mc('Die Mimose klappt bei Berührung ihre Blätter ein. Welches Kennzeichen zeigt sie damit?','Мимоза складывает листья при прикосновении. Какой это признак?','The mimosa folds its leaves when touched. Which sign of life is this?',['Reizbarkeit','Fortpflanzung','Wachstum']),
  mc('Woraus bestehen alle Lebewesen?','Из чего состоят все живые существа?','What are all living things made of?',['aus Zellen','aus Metall','aus Kristallen']),
  ma('Verbinde Beispiel und Kennzeichen:','Соедини пример и признак:','Match example and sign of life:',[['Ein Küken wird zum Huhn.','Wachstum und Entwicklung'],['Eine Katze bekommt Junge.','Fortpflanzung'],['Ein Hund frisst und atmet.','Stoffwechsel'],['Eine Schnecke zieht bei Berührung die Fühler ein.','Reizbarkeit']]),
  mc('Welche Gruppe enthält NUR Lebewesen?','В какой группе ТОЛЬКО живые существа?','Which group contains ONLY living things?',['Pilz, Baum, Bakterium','Wolke, Baum, Hund','Feuer, Fisch, Stein']),
  tf('Eine Kerzenflamme lebt, weil sie größer werden kann.','Пламя свечи живое, потому что может увеличиваться.','A candle flame is alive because it can grow bigger.',false),
  mc('Wie viele Kennzeichen muss etwas erfüllen, damit es ein Lebewesen ist?','Сколько признаков должно быть, чтобы это было живое существо?','How many signs must something show to be a living thing?',['alle zusammen','mindestens eines','genau zwei']),
  tx('Wie heißt das Kennzeichen: Lebewesen bekommen Nachkommen? (ein Wort)','Как называется признак: у живых существ появляется потомство? (одно слово по-немецки)','What is this sign of life called: living things have offspring? (one German word)',['Fortpflanzung','die Fortpflanzung','Vermehrung','die Vermehrung']),
]),
T('nx5-zelle',5,'bio','🔬',['Die Zelle','Клетка','The cell'],['Pflanzenzelle, Tierzelle und Mikroskop','Растительная и животная клетка, микроскоп','Plant cell, animal cell and microscope'],'nxZelle',[
  mc('Welches Teil hat NUR die Pflanzenzelle?','Что есть ТОЛЬКО у растительной клетки?','Which part does ONLY the plant cell have?',['Zellwand','Zellkern','Zellmembran','Zellplasma']),
  mc('Was enthält der Zellkern?','Что содержит ядро клетки?','What does the nucleus contain?',['die Erbinformation','den Zellsaft','das Blattgrün']),
  mc('Wo findet in der Pflanzenzelle die Fotosynthese statt?','Где в растительной клетке идёт фотосинтез?','Where does photosynthesis take place in a plant cell?',['in den Chloroplasten','im Zellkern','in der Vakuole']),
  tf('Tierzellen haben eine Zellwand.','У животных клеток есть клеточная стенка.','Animal cells have a cell wall.',false),
  tf('Jede Zelle hat eine Zellmembran.','У каждой клетки есть мембрана.','Every cell has a cell membrane.',true),
  ma('Verbinde Zellteil und Aufgabe:','Соедини часть клетки и её задачу:','Match cell part and job:',[['Zellkern','Steuerzentrale mit Erbinformation'],['Zellwand','gibt Form und Halt'],['Chloroplast','Ort der Fotosynthese'],['Vakuole','Raum mit Zellsaft'],['Zellmembran','kontrolliert, was hinein- und hinausgeht']]),
  od('Ordne von klein nach groß:','Расположи от малого к большому:','Order from small to large:',['Zelle','Gewebe','Organ','Organismus']),
  nu('Das Okular vergrößert 10-fach, das Objektiv 40-fach. Wie stark vergrößert das Mikroskop insgesamt?','Окуляр увеличивает в 10 раз, объектив в 40 раз. Во сколько раз увеличивает микроскоп?','The eyepiece magnifies 10 times, the objective 40 times. What is the total magnification?',400,'-fach'),
  mc('Wie nennt man ein Lebewesen, das aus nur einer Zelle besteht?','Как называется существо из одной клетки?','What do you call a living thing made of just one cell?',['Einzeller','Vielzeller','Zellkern']),
  mc('Womit kann man Zellen sichtbar machen?','Чем можно увидеть клетки?','What do you use to see cells?',['mit dem Mikroskop','mit dem Fernglas','mit dem Thermometer']),
  tx('Wie heißt der grüne Farbstoff in den Chloroplasten?','Как называется зелёный краситель в хлоропластах? (по-немецки)','What is the green pigment in chloroplasts called? (German word)',['Chlorophyll','das Chlorophyll','Blattgrün','das Blattgrün','Chlorophyl','Clorophyll']),
]),
T('nx5-pflanze',5,'bio','🌿',['Blütenpflanze & Fotosynthese','Растение и фотосинтез','Flowering plant & photosynthesis'],['Wurzel, Spross, Blatt – und wie Pflanzen ihre Nahrung herstellen','Корень, побег, лист – и как растения делают себе пищу','Root, shoot, leaf – and how plants make their food'],'nxPflanze',[
  mc('Welches Organ nimmt Wasser und Mineralstoffe aus dem Boden auf?','Какой орган всасывает воду и минеральные вещества из почвы?','Which organ takes up water and minerals from the soil?',['die Wurzel','die Blüte','das Laubblatt']),
  mc('Welche Aufgabe hat die Sprossachse (der Stängel)?','Какая задача у стебля?','What is the job of the stem?',['Sie trägt Blätter und Blüten und leitet Wasser.','Sie nimmt Wasser aus dem Boden auf.','Sie lockt Insekten an.']),
  mc('Welches Gas nimmt die Pflanze für die Fotosynthese aus der Luft auf?','Какой газ растение берёт из воздуха для фотосинтеза?','Which gas does the plant take from the air for photosynthesis?',['Kohlenstoffdioxid','Sauerstoff','Stickstoff']),
  mc('Welches Gas gibt die Pflanze bei der Fotosynthese ab?','Какой газ растение выделяет при фотосинтезе?','Which gas does the plant give off during photosynthesis?',['Sauerstoff','Kohlenstoffdioxid','Wasserstoff']),
  mc('Was stellt die Pflanze bei der Fotosynthese als Nahrung her?','Что растение производит при фотосинтезе как пищу?','What food does the plant make in photosynthesis?',['Traubenzucker','Mineralstoffe','Wasser']),
  tf('Pflanzen holen ihre ganze Nahrung fertig aus der Erde.','Растения берут всю свою пищу готовой из земли.','Plants get all their food ready-made from the soil.',false),
  tf('Ohne Licht kann keine Fotosynthese stattfinden.','Без света фотосинтез невозможен.','Photosynthesis cannot happen without light.',true),
  ma('Verbinde Pflanzenorgan und Aufgabe:','Соедини орган растения и его задачу:','Match plant organ and job:',[['Wurzel','Halt im Boden, Wasseraufnahme'],['Sprossachse','Transport von Wasser und Nährstoffen'],['Laubblatt','Fotosynthese'],['Blüte','Fortpflanzung']]),
  mc('Wie heißen die winzigen Öffnungen auf der Blattunterseite?','Как называются крошечные отверстия на нижней стороне листа?','What are the tiny openings on the underside of a leaf called?',['Spaltöffnungen','Wurzelhaare','Staubbeutel']),
  mc('In welcher Form speichert zum Beispiel die Kartoffel den Zucker?','В каком виде, например, картофель запасает сахар?','In what form does a potato, for example, store the sugar?',['als Stärke','als Sauerstoff','als Salz']),
  tx('Wie heißt der Vorgang, bei dem Pflanzen mit Hilfe von Licht Traubenzucker herstellen?','Как называется процесс, когда растения с помощью света делают глюкозу? (по-немецки)','What is the process called in which plants make glucose with the help of light? (German word)',['Fotosynthese','die Fotosynthese','Photosynthese','die Photosynthese']),
]),
T('nx5-bluete',5,'bio','🌸',['Blüte, Bestäubung, Befruchtung','Цветок, опыление, оплодотворение','Flower, pollination, fertilisation'],['Von der Kirschblüte zur Kirsche','От цветка вишни до вишни','From cherry blossom to cherry'],'nxBluete',[
  mc('Welcher Teil der Blüte lockt mit seinen Farben Insekten an?','Какая часть цветка приманивает насекомых цветом?','Which part of the flower attracts insects with its colours?',['die Kronblätter','die Kelchblätter','der Fruchtknoten']),
  mc('Wo entsteht der Pollen?','Где образуется пыльца?','Where is the pollen made?',['im Staubbeutel','in der Narbe','im Fruchtknoten']),
  mc('Was ist Bestäubung?','Что такое опыление?','What is pollination?',['Pollen gelangt auf die Narbe.','Eine männliche Geschlechtszelle verschmilzt mit der Eizelle.','Der reife Samen fällt auf die Erde.']),
  mc('Was passiert bei der Befruchtung?','Что происходит при оплодотворении?','What happens at fertilisation?',['Eine männliche Geschlechtszelle verschmilzt mit der Eizelle.','Die Biene trinkt Nektar.','Die Kronblätter fallen ab.']),
  od('Ordne die Blütenteile von außen nach innen:','Расположи части цветка снаружи внутрь:','Order the flower parts from outside to inside:',['Kelchblätter','Kronblätter','Staubblätter','Stempel']),
  ma('Verbinde Blütenteil und Aufgabe:','Соедини часть цветка и её задачу:','Match flower part and job:',[['Narbe','fängt den Pollen auf'],['Staubbeutel','bildet den Pollen'],['Fruchtknoten','enthält die Samenanlage'],['Kelchblätter','schützen die Knospe']]),
  tf('Bestäubung und Befruchtung sind dasselbe.','Опыление и оплодотворение – одно и то же.','Pollination and fertilisation are the same thing.',false),
  mc('Woraus entsteht bei der Kirsche die Frucht?','Из чего у вишни получается плод?','What does the cherry fruit develop from?',['aus dem Fruchtknoten','aus den Kronblättern','aus den Staubblättern']),
  mc('Welche Pflanze wird vom Wind bestäubt?','Какое растение опыляется ветром?','Which plant is pollinated by the wind?',['Hasel','Kirsche','Apfelbaum']),
  tf('Die Staubblätter sind der männliche Teil der Blüte.','Тычинки – мужская часть цветка.','The stamens are the male part of the flower.',true),
  od('Von der Blüte zur Kirsche – ordne:','От цветка до вишни – расположи по порядку:','From blossom to cherry – put in order:',['Eine Biene bringt Pollen auf die Narbe.','Der Pollenschlauch wächst durch den Griffel.','Die Eizelle wird befruchtet.','Der Fruchtknoten wird zur Kirsche.']),
]),
T('nx5-samen',5,'bio','🫘',['Samen, Keimung & Verbreitung','Семена, прорастание и распространение','Seeds, germination & dispersal'],['Wie aus einem Samen eine Pflanze wird','Как из семени вырастает растение','How a seed becomes a plant'],'nxSamen',[
  mc('Was braucht ein Samen zum Keimen?','Что нужно семени для прорастания?','What does a seed need to germinate?',['Wasser, Wärme und Luft','Licht, Erde und Dünger','Kälte, Wind und Sand']),
  tf('Bohnensamen keimen auch im Dunkeln.','Семена фасоли прорастают и в темноте.','Bean seeds also germinate in the dark.',true),
  tf('Zum Keimen braucht ein Samen unbedingt Erde.','Для прорастания семени обязательно нужна земля.','A seed must have soil in order to germinate.',false),
  mc('Wozu dienen die dicken Keimblätter der Bohne?','Для чего нужны толстые семядоли фасоли?','What are the thick seed leaves of the bean for?',['als Nährstoffvorrat für den Keimling','als Schutz vor Tieren','zum Anlocken von Insekten']),
  od('Ordne die Schritte der Keimung:','Расположи шаги прорастания:','Order the steps of germination:',['Der Samen nimmt Wasser auf und quillt.','Die Keimwurzel durchbricht die Samenschale.','Der Keimstängel wächst nach oben.','Die ersten Laubblätter entfalten sich.']),
  ma('Wie werden die Samen verbreitet? Verbinde:','Как распространяются семена? Соедини:','How are the seeds dispersed? Match:',[['Löwenzahn','Wind – Schirmflieger'],['Ahorn','Wind – Schraubenflieger'],['Klette','haftet im Fell von Tieren'],['Kokosnuss','schwimmt im Wasser'],['Springkraut','schleudert die Samen selbst weg']]),
  mc('Was für eine Frucht ist die Kirsche?','Какой плод у вишни?','What kind of fruit is the cherry?',['Steinfrucht','Beere','Nuss']),
  mc('Welche Frucht ist eine Beere?','Какой плод – ягода?','Which fruit is a berry?',['Tomate','Kirsche','Haselnuss']),
  mc('Wie hilft das Eichhörnchen bei der Verbreitung von Samen?','Как белка помогает распространять семена?','How does the squirrel help to spread seeds?',['Es versteckt Nüsse und findet nicht alle wieder.','Es pustet Löwenzahnsamen weg.','Es schwimmt mit Kokosnüssen.']),
  mc('Welcher Teil des Samens ist die winzige neue Pflanze?','Какая часть семени – крошечное новое растение?','Which part of the seed is the tiny new plant?',['der Keimling','die Samenschale','das Fruchtfleisch']),
  tx('Wie nennt man den Vorgang, wenn aus einem Samen eine junge Pflanze wächst? (ein Wort)','Как называется процесс, когда из семени вырастает молодое растение? (одно слово по-немецки)','What is it called when a young plant grows out of a seed? (one German word)',['Keimung','die Keimung','Keimen','das Keimen']),
]),
T('nx5-wald',5,'bio','🌳',['Bäume & Wald','Деревья и лес','Trees and the forest'],['Stockwerke des Waldes, Laub- und Nadelbäume','Ярусы леса, лиственные и хвойные деревья','Forest storeys, deciduous trees and conifers'],'nxWald',[
  od('Ordne die Stockwerke des Waldes von unten nach oben:','Расположи ярусы леса снизу вверх:','Order the forest storeys from bottom to top:',['Wurzelschicht','Moosschicht','Krautschicht','Strauchschicht','Baumschicht']),
  mc('Welcher Baum ist ein Nadelbaum?','Какое дерево хвойное?','Which tree is a conifer?',['Fichte','Buche','Eiche','Birke']),
  mc('Welcher Nadelbaum verliert im Herbst seine Nadeln?','Какое хвойное дерево осенью теряет хвою?','Which conifer loses its needles in autumn?',['Lärche','Fichte','Tanne','Kiefer']),
  mc('Woran erkennst du das Alter eines gefällten Baumes?','Как узнать возраст срубленного дерева?','How can you tell the age of a felled tree?',['an den Jahresringen','an der Farbe der Rinde','an der Zahl der Äste']),
  nu('Ein Baumstumpf hat 85 Jahresringe. Wie alt wurde der Baum?','На пне 85 годовых колец. Сколько лет было дереву?','A tree stump has 85 annual rings. How old was the tree?',85,'Jahre'),
  tf('Die Zapfen der Fichte hängen nach unten.','Шишки ели висят вниз.','Spruce cones hang downwards.',true),
  tf('Die Nadeln der Tanne stechen stärker als die der Fichte.','Иголки пихты колются сильнее, чем у ели.','Fir needles prick more than spruce needles.',false),
  ma('Verbinde Stockwerk und Beispiel:','Соедини ярус и пример:','Match storey and example:',[['Moosschicht','Moose und Pilze'],['Krautschicht','Farne und Gräser'],['Strauchschicht','Haselnuss und Holunder'],['Baumschicht','Kronen von Buche und Eiche']]),
  mc('In welchem Stockwerk kommt am meisten Licht an?','В каком ярусе больше всего света?','Which storey gets the most light?',['in der Baumschicht','in der Krautschicht','in der Moosschicht']),
  mc('Welche Aufgabe hat der Wald NICHT?','Какой задачи у леса НЕТ?','Which job does the forest NOT have?',['Er erzeugt Erdöl.','Er liefert Sauerstoff.','Er speichert Wasser.','Er ist Lebensraum für Tiere.']),
  mc('Was machen Laubbäume im Herbst?','Что делают лиственные деревья осенью?','What do deciduous trees do in autumn?',['Sie werfen ihre Blätter ab.','Sie bekommen Nadeln.','Sie beginnen zu blühen.']),
]),
T('nx5-nutztiere',5,'bio','🐄',['Nutztiere: Rind, Schwein, Huhn','Корова, свинья, курица','Farm animals: cattle, pig, chicken'],['Wiederkäuer, Allesfresser und artgerechte Haltung','Жвачные, всеядные и правильное содержание','Ruminants, omnivores and species-appropriate keeping'],'nxNutztiere',[
  mc('Von welchem Tier stammt das Rind ab?','От какого животного произошла корова?','Which animal are cattle descended from?',['vom Auerochsen','vom Wildschwein','vom Wildpferd']),
  nu('Wie viele Mägen hat ein Rind?','Сколько желудков у коровы?','How many stomachs does a cow have?',4),
  od('Ordne den Weg des Grases beim Rind:','Расположи путь травы у коровы:','Order the path of the grass in a cow:',['Pansen','Netzmagen','zurück ins Maul (Wiederkäuen)','Blättermagen','Labmagen']),
  mc('Das Schwein ist ein …','Свинья – это …','The pig is a …',['Allesfresser','Pflanzenfresser','Fleischfresser']),
  mc('Warum suhlen sich Schweine im Schlamm?','Почему свиньи валяются в грязи?','Why do pigs wallow in mud?',['Sie können nicht schwitzen und kühlen sich so ab.','Sie suchen dort nach Eiern.','Sie wollen sich vor dem Bauern verstecken.']),
  mc('Was bedeutet die erste Ziffer 0 auf einem Ei?','Что означает первая цифра 0 на яйце?','What does the first digit 0 on an egg mean?',['Bio-Haltung','Käfighaltung','Bodenhaltung','Freilandhaltung']),
  tf('Eine Kuh gibt immer Milch, auch wenn sie nie ein Kalb bekommen hat.','Корова всегда даёт молоко, даже если у неё никогда не было телёнка.','A cow always gives milk, even if she has never had a calf.',false),
  ma('Verbinde:','Соедини:','Match:',[['Rind','käut seine Nahrung wieder'],['Schwein','wühlt mit dem Rüssel im Boden'],['Huhn','scharrt und badet im Staub'],['Bankivahuhn','Stammform des Haushuhns']]),
  mc('Was bedeutet artgerechte Haltung?','Что значит «artgerechte Haltung»?','What does species-appropriate keeping mean?',['Das Tier kann sein natürliches Verhalten ausleben.','Das Tier soll möglichst schnell dick werden.','Das Tier lebt allein in einem engen Käfig.']),
  mc('Wie nennt man die Rangordnung bei Hühnern?','Как называется порядок старшинства у кур?','What is the ranking order among chickens called?',['Hackordnung','Fruchtfolge','Schwänzeltanz']),
  tx('Wie nennt man Tiere wie das Rind, die ihre Nahrung ein zweites Mal kauen? (ein Wort)','Как называют животных вроде коровы, которые жуют пищу второй раз? (одно слово по-немецки)','What do you call animals like cattle that chew their food a second time? (one German word)',['Wiederkäuer','der Wiederkäuer','die Wiederkäuer','Wiederkaeuer']),
]),
T('nx5-fische',5,'bio','🐟',['Fische','Рыбы','Fish'],['Kiemen, Flossen und Schwimmblase','Жабры, плавники и плавательный пузырь','Gills, fins and swim bladder'],'nxFische',[
  mc('Womit atmen Fische?','Чем дышат рыбы?','What do fish breathe with?',['mit Kiemen','mit Lungen','mit der Schwimmblase']),
  mc('Welche Aufgabe hat die Schwimmblase?','Какая задача у плавательного пузыря?','What is the job of the swim bladder?',['Der Fisch kann damit in jeder Tiefe schweben.','Der Fisch atmet damit.','Sie treibt den Fisch vorwärts.']),
  mc('Welche Flosse sorgt vor allem für den Antrieb?','Какой плавник в основном толкает рыбу вперёд?','Which fin mainly drives the fish forward?',['die Schwanzflosse','die Rückenflosse','die Bauchflosse']),
  mc('Was nehmen die Kiemen aus dem Wasser auf?','Что жабры берут из воды?','What do the gills take from the water?',['gelösten Sauerstoff','Kohlenstoffdioxid','Salz']),
  mc('Was passiert, wenn mehr Gas in die Schwimmblase gelangt?','Что происходит, когда в плавательном пузыре становится больше газа?','What happens when more gas enters the swim bladder?',['Der Fisch steigt.','Der Fisch sinkt.','Der Fisch dreht sich auf den Rücken.']),
  tf('Fische sind wechselwarm.','Рыбы холоднокровные.','Fish are cold-blooded.',true),
  tf('Der Delfin ist ein Fisch.','Дельфин – это рыба.','The dolphin is a fish.',false),
  ma('Verbinde Körperteil und Aufgabe:','Соедини часть тела и её задачу:','Match body part and job:',[['Kiemen','Atmung'],['Schwimmblase','Schweben im Wasser'],['Seitenlinienorgan','Strömungen spüren'],['Schuppen und Schleim','Schutz der Haut'],['Schwanzflosse','Antrieb']]),
  mc('Wie nennt man die Eier der Fische?','Как называются яйца рыб?','What are fish eggs called?',['Laich','Larven','Schuppen']),
  mc('Wo werden die Eier bei den meisten Fischen befruchtet?','Где у большинства рыб оплодотворяется икра?','Where are the eggs of most fish fertilised?',['außerhalb des Körpers im Wasser','im Körper des Weibchens','in der Schwimmblase']),
  mc('Warum ist die Stromlinienform für Fische praktisch?','Почему обтекаемая форма удобна для рыб?','Why is the streamlined shape useful for fish?',['Sie gleiten leicht durchs Wasser.','Sie können damit besser hören.','Sie bleiben dadurch wärmer.']),
]),
T('nx5-amphibien',5,'bio','🐸',['Amphibien & Reptilien','Амфибии и рептилии','Amphibians and reptiles'],['Vom Laich zum Frosch – und warum Eidechsen keine Lurche sind','От икры до лягушки – и почему ящерицы не амфибии','From spawn to frog – and why lizards are not amphibians'],'nxAmphibien',[
  od('Ordne die Entwicklung des Frosches:','Расположи развитие лягушки:','Order the development of the frog:',['Laich','Kaulquappe mit Kiemen und Ruderschwanz','Hinterbeine wachsen','Vorderbeine wachsen','Jungfrosch geht an Land']),
  mc('Welches Tier ist ein Amphib (Lurch)?','Какое животное – амфибия?','Which animal is an amphibian?',['Molch','Eidechse','Schildkröte','Krokodil']),
  mc('Welches Tier ist ein Reptil?','Какое животное – рептилия?','Which animal is a reptile?',['Eidechse','Frosch','Salamander','Kröte']),
  mc('Wie ist die Haut der Amphibien?','Какая кожа у амфибий?','What is the skin of amphibians like?',['nackt und feucht','trocken mit Hornschuppen','mit Federn bedeckt']),
  mc('Womit atmet die junge Kaulquappe?','Чем дышит молодой головастик?','What does a young tadpole breathe with?',['mit Kiemen','mit Lungen','nur durch den Mund']),
  mc('Welche Beine wachsen bei der Kaulquappe zuerst?','Какие ноги у головастика вырастают первыми?','Which legs grow first on a tadpole?',['die Hinterbeine','die Vorderbeine','alle vier gleichzeitig']),
  tf('Die Blindschleiche ist eine Schlange.','Веретеница – это змея.','The slow worm is a snake.',false),
  tf('Reptilien legen ihre Eier an Land ab.','Рептилии откладывают яйца на суше.','Reptiles lay their eggs on land.',true),
  ma('Verbinde Tier und Gruppe:','Соедини животное и группу:','Match animal and group:',[['Frosch','Froschlurch'],['Salamander','Schwanzlurch'],['Schildkröte','Reptil mit Panzer'],['Blindschleiche','Eidechse ohne Beine']]),
  mc('Was bedeutet „wechselwarm"?','Что значит «wechselwarm»?','What does "wechselwarm" mean?',['Die Körpertemperatur richtet sich nach der Umgebung.','Das Tier wechselt jedes Jahr sein Fell.','Das Tier ist immer 37 °C warm.']),
  mc('Wozu dienen den Reptilien die Hornschuppen?','Зачем рептилиям роговые чешуйки?','What are the horny scales of reptiles for?',['Sie schützen vor dem Austrocknen.','Sie dienen zum Atmen.','Sie dienen zum Hören.']),
]),
T('nx6-insekten',6,'bio','🐝',['Insekten & Honigbiene','Насекомые и пчела','Insects and the honeybee'],['Sechs Beine, drei Körperteile und der Bienenstaat','Шесть ног, три части тела и пчелиная семья','Six legs, three body parts and the bee colony'],'nxInsekten',[
  nu('Wie viele Beine hat ein Insekt?','Сколько ног у насекомого?','How many legs does an insect have?',6),
  mc('An welchem Körperteil sitzen Beine und Flügel?','На какой части тела находятся ноги и крылья?','On which body part are the legs and wings?',['an der Brust','am Kopf','am Hinterleib']),
  mc('Welches Tier ist KEIN Insekt?','Какое животное НЕ насекомое?','Which animal is NOT an insect?',['Spinne','Biene','Käfer','Schmetterling']),
  od('Ordne die Entwicklung des Schmetterlings:','Расположи развитие бабочки:','Order the development of a butterfly:',['Ei','Raupe','Puppe','Schmetterling']),
  mc('Woraus besteht das Außenskelett der Insekten?','Из чего состоит наружный скелет насекомых?','What is the outer skeleton of insects made of?',['aus Chitin','aus Knochen','aus Kalk']),
  ma('Verbinde im Bienenstaat:','Соедини в пчелиной семье:','Match in the bee colony:',[['Königin','legt alle Eier'],['Arbeiterin','sammelt Nektar und pflegt die Brut'],['Drohne','männliche Biene'],['Wabe','Zellen aus Wachs']]),
  tf('Alle Arbeiterinnen im Bienenstock sind Weibchen.','Все рабочие пчёлы в улье – самки.','All worker bees in the hive are females.',true),
  tf('Spinnen haben sechs Beine.','У пауков шесть ног.','Spiders have six legs.',false),
  mc('Wozu dient der Schwänzeltanz der Bienen?','Зачем пчёлам виляющий танец?','What is the waggle dance of the bees for?',['Er zeigt anderen Bienen, wo es Futter gibt.','Er vertreibt Feinde.','Er wärmt den Bienenstock.']),
  mc('Welches Insekt entwickelt sich OHNE Puppe?','Какое насекомое развивается БЕЗ куколки?','Which insect develops WITHOUT a pupa?',['Heuschrecke','Schmetterling','Honigbiene']),
  mc('Wodurch atmen Insekten?','Через что дышат насекомые?','What do insects breathe through?',['durch Tracheen (feine Röhren)','durch Lungen','durch Kiemen']),
  mc('Warum sind Bienen für Obstbäume so wichtig?','Почему пчёлы так важны для фруктовых деревьев?','Why are bees so important for fruit trees?',['Sie bestäuben die Blüten.','Sie fressen die Blätter.','Sie düngen den Boden.']),
]),
T('nx5-atmung',5,'bio','🫁',['Atmung, Herz & Blutkreislauf','Дыхание, сердце и кровообращение','Breathing, heart and circulation'],['Wie Sauerstoff in den Körper kommt','Как кислород попадает в тело','How oxygen gets into the body'],'nxAtmung',[
  od('Ordne den Weg der Atemluft:','Расположи путь воздуха:','Order the path of the air:',['Nase','Kehlkopf','Luftröhre','Bronchien','Lungenbläschen']),
  mc('Wo findet der Gasaustausch statt?','Где происходит газообмен?','Where does gas exchange take place?',['in den Lungenbläschen','in der Luftröhre','im Kehlkopf']),
  mc('Welcher Muskel ist für das Einatmen besonders wichtig?','Какая мышца особенно важна для вдоха?','Which muscle is especially important for breathing in?',['das Zwerchfell','der Bizeps','der Kaumuskel']),
  mc('Welches Gas geht in der Lunge aus dem Blut in die Atemluft?','Какой газ в лёгких переходит из крови в воздух?','Which gas passes from the blood into the air in the lungs?',['Kohlenstoffdioxid','Sauerstoff','Stickstoff']),
  mc('Was macht die Nase mit der Atemluft?','Что нос делает с воздухом?','What does the nose do with the air?',['Sie wärmt, befeuchtet und reinigt sie.','Sie kühlt sie stark ab.','Sie nimmt den Sauerstoff heraus.']),
  tf('Die Ausatemluft enthält gar keinen Sauerstoff mehr.','В выдыхаемом воздухе совсем нет кислорода.','The air we breathe out contains no oxygen at all.',false),
  mc('Arterien sind Blutgefäße, die …','Артерии – это сосуды, которые …','Arteries are blood vessels that …',['vom Herzen wegführen.','zum Herzen hinführen.','nur in der Lunge liegen.']),
  ma('Verbinde Blutbestandteil und Aufgabe:','Соедини часть крови и её задачу:','Match blood component and job:',[['rote Blutkörperchen','Sauerstofftransport'],['weiße Blutkörperchen','Abwehr von Krankheitserregern'],['Blutplättchen','Wundverschluss'],['Blutplasma','flüssig, transportiert Nährstoffe']]),
  mc('Wohin pumpt die rechte Herzkammer das Blut?','Куда правый желудочек качает кровь?','Where does the right ventricle pump the blood?',['in die Lunge','in den ganzen Körper','in den Magen']),
  mc('Welche Aufgabe haben die Herzklappen?','Какая задача у сердечных клапанов?','What is the job of the heart valves?',['Sie lassen das Blut nur in eine Richtung fließen.','Sie reinigen das Blut.','Sie stellen Sauerstoff her.']),
  tf('Beim Sport schlägt das Herz schneller als in Ruhe.','При занятиях спортом сердце бьётся быстрее, чем в покое.','During sport the heart beats faster than at rest.',true),
  nu('Du zählst in 15 Sekunden 20 Pulsschläge. Wie viele sind das in einer Minute?','Ты насчитал 20 ударов пульса за 15 секунд. Сколько это в минуту?','You count 20 pulse beats in 15 seconds. How many is that in one minute?',80),
]),
T('nx5-verdauung',5,'bio','🍎',['Verdauung & Zähne','Пищеварение и зубы','Digestion and teeth'],['Der Weg der Nahrung und gesunde Zähne','Путь пищи и здоровые зубы','The path of food and healthy teeth'],'nxVerdauung',[
  od('Ordne den Weg der Nahrung:','Расположи путь пищи:','Order the path of the food:',['Mund','Speiseröhre','Magen','Dünndarm','Dickdarm']),
  mc('Wo gelangen die Nährstoffe ins Blut?','Где питательные вещества попадают в кровь?','Where do the nutrients pass into the blood?',['im Dünndarm','im Magen','in der Speiseröhre']),
  mc('Was passiert im Dickdarm?','Что происходит в толстой кишке?','What happens in the large intestine?',['Dem Nahrungsrest wird Wasser entzogen.','Die Nahrung wird zerkaut.','Die Salzsäure tötet Keime ab.']),
  mc('Was bewirkt die Salzsäure im Magensaft?','Что делает соляная кислота в желудочном соке?','What does the hydrochloric acid in gastric juice do?',['Sie tötet Krankheitskeime ab.','Sie macht die Zähne hart.','Sie entzieht dem Kot Wasser.']),
  mc('Welcher Nährstoff wird schon im Mund vom Speichel abgebaut?','Какое вещество уже во рту расщепляется слюной?','Which nutrient is already broken down by saliva in the mouth?',['Stärke','Fett','Eiweiß']),
  nu('Wie viele Zähne hat das Milchgebiss?','Сколько зубов в молочном прикусе?','How many teeth are there in a set of milk teeth?',20),
  nu('Wie viele Zähne hat das bleibende Gebiss mit Weisheitszähnen?','Сколько постоянных зубов вместе с зубами мудрости?','How many permanent teeth are there including wisdom teeth?',32),
  ma('Verbinde:','Соедини:','Match:',[['Schneidezähne','abbeißen und schneiden'],['Eckzähne','festhalten und reißen'],['Backenzähne','zermahlen'],['Zahnschmelz','härtester Stoff des Körpers']]),
  mc('Wie entsteht Karies?','Как возникает кариес?','How does tooth decay start?',['Bakterien machen aus Zucker Säure, die den Zahnschmelz angreift.','Kaltes Wasser lässt die Zähne platzen.','Die Zähne nutzen sich beim Kauen ab.']),
  tf('Schlucken klappt nur im Sitzen oder Stehen, weil die Nahrung nach unten fallen muss.','Глотать можно только сидя или стоя, потому что пища должна падать вниз.','Swallowing only works sitting or standing because the food has to fall down.',false),
  mc('Welcher Teil des Zahns steckt im Kiefer?','Какая часть зуба сидит в челюсти?','Which part of the tooth sits in the jaw?',['die Zahnwurzel','die Zahnkrone','der Zahnschmelz']),
  mc('Wie heißen die winzigen Ausstülpungen im Dünndarm, über die Nährstoffe ins Blut gelangen?','Как называются крошечные выросты в тонкой кишке, через которые вещества попадают в кровь?','What are the tiny projections in the small intestine called through which nutrients enter the blood?',['Darmzotten','Lungenbläschen','Kiemenblättchen']),
]),
T('nx6-sinne',6,'bio','👁️',['Sinnesorgane','Органы чувств','Sense organs'],['Auge, Ohr und Haut','Глаз, ухо и кожа','Eye, ear and skin'],'nxSinne',[
  ma('Verbinde Sinnesorgan und Reiz:','Соедини орган чувств и раздражитель:','Match sense organ and stimulus:',[['Auge','Licht'],['Ohr','Schall'],['Nase','Duftstoffe'],['Zunge','Geschmacksstoffe'],['Haut','Druck und Temperatur']]),
  od('Ordne den Weg vom Reiz zur Wahrnehmung:','Расположи путь от раздражителя до восприятия:','Order the path from stimulus to perception:',['Reiz','Sinnesorgan','Nerv','Gehirn']),
  mc('Welcher Teil des Auges ist farbig (blau, braun, grün)?','Какая часть глаза цветная?','Which part of the eye is coloured?',['die Iris','die Pupille','die Linse','die Netzhaut']),
  mc('Was passiert mit der Pupille bei hellem Licht?','Что происходит со зрачком на ярком свету?','What happens to the pupil in bright light?',['Sie wird kleiner.','Sie wird größer.','Sie bleibt gleich.']),
  mc('Wo sitzen die Sinneszellen des Auges?','Где находятся чувствительные клетки глаза?','Where are the sensory cells of the eye?',['in der Netzhaut','in der Hornhaut','in der Linse']),
  mc('Wofür sind die Zapfen in der Netzhaut zuständig?','За что отвечают колбочки в сетчатке?','What are the cones in the retina responsible for?',['für das Farbensehen','für das Sehen im Dunkeln','für das Gleichgewicht']),
  tf('Das Bild auf der Netzhaut steht auf dem Kopf.','Изображение на сетчатке перевёрнуто.','The image on the retina is upside down.',true),
  od('Ordne den Weg des Schalls im Ohr:','Расположи путь звука в ухе:','Order the path of sound in the ear:',['Ohrmuschel','Gehörgang','Trommelfell','Gehörknöchelchen','Hörschnecke']),
  mc('Wie heißen die drei Gehörknöchelchen?','Как называются три слуховые косточки?','What are the three tiny ear bones called?',['Hammer, Amboss, Steigbügel','Elle, Speiche, Kniescheibe','Iris, Linse, Netzhaut']),
  tf('Durch Lärm zerstörte Hörsinneszellen wachsen wieder nach.','Слуховые клетки, разрушенные шумом, вырастают снова.','Hearing cells destroyed by noise grow back.',false),
  mc('Welches ist unser größtes Organ?','Какой наш самый большой орган?','Which is our largest organ?',['die Haut','die Leber','die Lunge']),
  mc('Welches Organ liegt außer dem Hörorgan noch im Innenohr?','Какой ещё орган находится во внутреннем ухе?','Which other organ is in the inner ear besides the hearing organ?',['das Gleichgewichtsorgan','das Riechorgan','der Sehnerv']),
]),
T('nx5-winter',5,'bio','❄️',['Tiere im Winter','Животные зимой','Animals in winter'],['Winterschlaf, Winterruhe, Winterstarre','Спячка, зимний покой, оцепенение','Hibernation, winter rest, winter torpor'],'nxWinter',[
  ma('Verbinde Tier und Überwinterung:','Соедини животное и способ зимовки:','Match animal and winter strategy:',[['Igel','Winterschlaf'],['Eichhörnchen','Winterruhe'],['Frosch','Winterstarre'],['Reh','winteraktiv'],['Storch','Zugvogel']]),
  mc('Was passiert beim Winterschlaf mit der Körpertemperatur?','Что происходит с температурой тела при спячке?','What happens to body temperature during hibernation?',['Sie sinkt stark ab.','Sie bleibt gleich.','Sie steigt an.']),
  mc('Welches Tier hält Winterruhe?','Какое животное впадает в зимний покой (Winterruhe)?','Which animal has a winter rest (Winterruhe)?',['Dachs','Igel','Fledermaus','Eidechse']),
  mc('Welche Tiere fallen in Winterstarre?','Какие животные впадают в оцепенение (Winterstarre)?','Which animals go into winter torpor (Winterstarre)?',['wechselwarme Tiere wie Frösche und Eidechsen','Vögel wie Amsel und Meise','Säugetiere wie Reh und Fuchs']),
  tf('Das Eichhörnchen hält Winterschlaf.','Белка впадает в зимнюю спячку (Winterschlaf).','The squirrel hibernates (Winterschlaf).',false),
  tf('Ein Tier in Winterstarre kann nicht von selbst aufwachen, solange es kalt ist.','Животное в оцепенении не может проснуться само, пока холодно.','An animal in winter torpor cannot wake up by itself while it is cold.',true),
  mc('Warum fliegen Zugvögel im Herbst in den Süden?','Почему перелётные птицы осенью улетают на юг?','Why do migratory birds fly south in autumn?',['Weil sie hier im Winter kein Futter finden.','Weil sie im Süden ihre Federn wechseln.','Weil sie den Schnee nicht mögen.']),
  mc('Warum darf man Winterschläfer nicht wecken?','Почему нельзя будить животных в спячке?','Why must you not wake hibernating animals?',['Das Aufwachen kostet viel Energie – das Tier kann verhungern.','Das Tier schläft dann nie wieder ein.','Das Tier vergisst dann sein Versteck.']),
  mc('Welcher Vogel ist ein Standvogel und bleibt im Winter hier?','Какая птица оседлая и остаётся зимой здесь?','Which bird is a resident and stays here in winter?',['Amsel','Storch','Schwalbe','Kuckuck']),
  mc('Wovon lebt der Igel während des Winterschlafs?','За счёт чего ёж живёт во время спячки?','What does the hedgehog live on during hibernation?',['von seinem Fettpolster','von gesammelten Nüssen','von Schnee']),
  mc('Welche Tiere sind gleichwarm?','Какие животные теплокровные?','Which animals are warm-blooded?',['Vögel und Säugetiere','Fische und Amphibien','Reptilien und Insekten']),
]),

/* ------------------------------ ERDKUNDE ------------------------------ */
T('nx5-erde',5,'geo','🌍',['Planet Erde','Планета Земля','Planet Earth'],['Drehung, Tag & Nacht, Jahreszeiten','Вращение, день и ночь, времена года','Rotation, day & night, seasons'],'nxErde',[
  nu('Wie viele Stunden braucht die Erde für eine Drehung um sich selbst?','За сколько часов Земля делает один оборот вокруг своей оси?','How many hours does the Earth need to turn once on its axis?',24,'Stunden'),
  mc('Wodurch entstehen Tag und Nacht?','Отчего бывают день и ночь?','What causes day and night?',['durch die Drehung der Erde um ihre Achse','durch den Umlauf der Erde um die Sonne','durch den Mond']),
  mc('Wodurch entstehen die Jahreszeiten?','Отчего бывают времена года?','What causes the seasons?',['durch die schief stehende Erdachse beim Umlauf um die Sonne','durch den wechselnden Abstand zur Sonne','durch die Drehung des Mondes']),
  mc('In welcher Himmelsrichtung geht die Sonne auf?','На какой стороне света встаёт солнце?','In which direction does the Sun rise?',['im Osten','im Westen','im Norden','im Süden']),
  nu('Wie viele Tage hat ein Schaltjahr?','Сколько дней в високосном году?','How many days are there in a leap year?',366,'Tage'),
  tf('Wenn bei uns Sommer ist, ist auf der Südhalbkugel Winter.','Когда у нас лето, в Южном полушарии зима.','When it is summer here, it is winter in the southern hemisphere.',true),
  tf('Im Sommer ist es warm, weil die Erde dann näher an der Sonne ist.','Летом тепло, потому что Земля тогда ближе к Солнцу.','It is warm in summer because the Earth is then closer to the Sun.',false),
  mc('Welcher ist bei uns der längste Tag des Jahres?','Какой день у нас самый длинный в году?','Which is the longest day of the year here?',['21. Juni','21. Dezember','20. März']),
  mc('Wie lange braucht die Erde für einen Umlauf um die Sonne?','За сколько Земля обходит Солнце?','How long does the Earth take to orbit the Sun once?',['etwa 365 Tage','24 Stunden','etwa einen Monat']),
  mc('In welche Richtung dreht sich die Erde?','В какую сторону вращается Земля?','In which direction does the Earth rotate?',['von West nach Ost','von Ost nach West','von Nord nach Süd']),
  ma('Verbinde Bewegung und Folge:','Соедини движение и результат:','Match movement and result:',[['Drehung der Erde um ihre Achse','Tag und Nacht'],['Umlauf der Erde um die Sonne','ein Jahr'],['Umlauf des Mondes um die Erde','etwa ein Monat'],['schiefe Erdachse','Jahreszeiten']]),
  nu('Der wievielte Planet von der Sonne aus ist die Erde?','Какая по счёту планета от Солнца – Земля?','Which planet from the Sun is the Earth (number)?',3),
]),
T('nx5-gradnetz',5,'geo','🌐',['Das Gradnetz','Градусная сетка','The Earth\'s grid'],['Breitenkreise, Längenkreise, Äquator, Nullmeridian','Параллели, меридианы, экватор, нулевой меридиан','Latitude, longitude, equator, prime meridian'],'nxGradnetz',[
  mc('Wie heißt der Breitenkreis 0°?','Как называется параллель 0°?','What is the 0° line of latitude called?',['Äquator','Nullmeridian','Nordpol','Wendekreis']),
  mc('Durch welchen Ort verläuft der Nullmeridian?','Через какое место проходит нулевой меридиан?','Which place does the prime meridian pass through?',['Greenwich (London)','Paris','Berlin','Rom']),
  mc('Wie verlaufen die Breitenkreise?','Как идут параллели?','How do the lines of latitude run?',['von West nach Ost, parallel zum Äquator','von Pol zu Pol','schräg über die Erde']),
  nu('Auf welchem Breitengrad liegt der Nordpol?','На какой широте находится Северный полюс?','At which degree of latitude is the North Pole?',90,'° N'),
  tf('Der Äquator teilt die Erde in eine West- und eine Osthalbkugel.','Экватор делит Землю на Западное и Восточное полушария.','The equator divides the Earth into a western and an eastern hemisphere.',false),
  tf('Alle Längenkreise treffen sich an den Polen.','Все меридианы сходятся на полюсах.','All lines of longitude meet at the poles.',true),
  mc('Was gibt man bei einer Lageangabe zuerst an?','Что указывают первым, когда называют положение?','What do you give first when stating a position?',['die Breite (N oder S)','die Länge (W oder O)','die Höhe']),
  mc('Wo liegt Paderborn ungefähr?','Где примерно находится Падерборн?','Roughly where is Paderborn?',['52° N / 9° O','9° N / 52° O','52° S / 9° W']),
  ma('Verbinde:','Соедини:','Match:',[['Äquator','0° Breite'],['Nullmeridian','0° Länge'],['Nordpol','90° Nord'],['Südpol','90° Süd']]),
  mc('Auf welcher Halbkugel liegt Deutschland?','В каком полушарии находится Германия?','In which hemisphere is Germany?',['auf der Nordhalbkugel','auf der Südhalbkugel','genau auf dem Äquator']),
  mc('Wie viele Längengrade zählt man vom Nullmeridian aus nach Osten?','Сколько градусов долготы считают от нулевого меридиана на восток?','How many degrees of longitude are counted eastwards from the prime meridian?',['180','90','360']),
  mc('Was bedeutet das „O" in „13° O" auf einer deutschen Karte?','Что значит «O» в «13° O» на немецкой карте?','What does the "O" in "13° O" mean on a German map?',['Osten','Ozean','oben']),
]),
T('nx5-atlas',5,'geo','🗺️',['Atlas, Kartentypen & Höhenlinien','Атлас, типы карт и горизонтали','Atlas, map types & contour lines'],['Schnell finden und Karten richtig lesen','Быстро находить и правильно читать карты','Finding things quickly and reading maps correctly'],'nxAtlas',[
  mc('Wo steht im Atlas die alphabetische Liste aller Ortsnamen?','Где в атласе алфавитный список всех названий?','Where in the atlas is the alphabetical list of all place names?',['im Register (hinten)','im Inhaltsverzeichnis (vorn)','in der Legende']),
  mc('Was erklärt die Legende einer Karte?','Что объясняет легенда карты?','What does the key of a map explain?',['die Farben und Zeichen der Karte','die Geschichte des Landes','den Weg zur Schule']),
  mc('Welche Karte zeigt Staaten als Farbflächen mit Grenzen und Hauptstädten?','Какая карта показывает государства цветом, с границами и столицами?','Which map shows countries as coloured areas with borders and capitals?',['die politische Karte','die physische Karte','die thematische Karte']),
  mc('Was bedeutet Grün auf einer physischen Karte?','Что означает зелёный цвет на физической карте?','What does green mean on a physical map?',['Tiefland (niedrig gelegenes Land)','Wald','Wiesen und Weiden']),
  mc('Was bedeutet Braun auf einer physischen Karte?','Что означает коричневый цвет на физической карте?','What does brown mean on a physical map?',['Gebirge','Wüste','Ackerland']),
  mc('Die Karte zeigt zwei Berge mit Höhenlinien. Welcher Berg hat die steileren Hänge?','На карте два холма с горизонталями. У какого склоны круче?','The map shows two hills with contour lines. Which hill has the steeper slopes?',['Berg A','Berg B','Beide sind gleich steil.'],svgHoehe),
  tf('Höhenlinien verbinden Punkte, die gleich hoch über dem Meeresspiegel liegen.','Горизонтали соединяют точки на одинаковой высоте над уровнем моря.','Contour lines join points at the same height above sea level.',true),
  tf('Liegen die Höhenlinien weit auseinander, ist das Gelände sehr steil.','Если горизонтали далеко друг от друга, местность очень крутая.','If contour lines are far apart, the ground is very steep.',false),
  mc('Im Register steht „Paderborn 24 C3". Was bedeutet das?','В указателе написано «Paderborn 24 C3». Что это значит?','The index says "Paderborn 24 C3". What does that mean?',['Seite 24, Planquadrat C3','24 km von C3 entfernt','24 000 Einwohner, Gruppe C3']),
  ma('Verbinde:','Соедини:','Match:',[['physische Karte','Höhen, Flüsse und Landschaften'],['politische Karte','Staaten und Grenzen'],['thematische Karte','ein Thema, z. B. Klima'],['Legende','Zeichenerklärung']]),
  mc('Eine Karte zeigt, wie viele Menschen wo in Deutschland wohnen. Was für eine Karte ist das?','Карта показывает, сколько людей где живёт в Германии. Какая это карта?','A map shows how many people live where in Germany. What kind of map is it?',['eine thematische Karte','eine physische Karte','ein Stadtplan']),
  mc('Worauf bezieht sich eine Höhenangabe wie „2962 m"?','От чего отсчитывают высоту, например «2962 м»?','What is a height such as "2962 m" measured from?',['auf den Meeresspiegel','auf den Erdmittelpunkt','auf das nächste Tal']),
]),
T('nx5-landschaften',5,'geo','🏞️',['Großlandschaften Deutschlands','Крупные ландшафты Германии','Germany\'s major landscapes'],['Vom Tiefland bis zu den Alpen','От низменности до Альп','From the lowlands to the Alps'],'nxLandschaften',[
  od('Ordne die Großlandschaften von Nord nach Süd:','Расположи ландшафты с севера на юг:','Order the landscapes from north to south:',['Norddeutsches Tiefland','Mittelgebirge','Alpenvorland','Alpen']),
  mc('Wie heißt der höchste Berg Deutschlands?','Как называется самая высокая гора Германии?','What is Germany\'s highest mountain called?',['Zugspitze','Brocken','Feldberg']),
  nu('Wie hoch ist die Zugspitze (in Metern)?','Какова высота Цугшпитце (в метрах)?','How high is the Zugspitze (in metres)?',2962,'m'),
  mc('Welches ist ein Mittelgebirge?','Что из этого – среднегорье?','Which is a low mountain range?',['Harz','Alpen','Lüneburger Heide','Bodensee']),
  mc('Welcher große Fluss fließt nach Osten ins Schwarze Meer?','Какая большая река течёт на восток в Чёрное море?','Which big river flows east into the Black Sea?',['Donau','Rhein','Elbe','Weser']),
  mc('In welches Meer mündet die Oder?','В какое море впадает Одер?','Which sea does the Oder flow into?',['in die Ostsee','in die Nordsee','ins Schwarze Meer']),
  tf('Das Norddeutsche Tiefland ist überwiegend flach.','Северогерманская низменность в основном плоская.','The North German Plain is mostly flat.',true),
  tf('Die Mittelgebirge sind höher als die Alpen.','Среднегорье выше Альп.','The low mountain ranges are higher than the Alps.',false),
  ma('Verbinde:','Соедини:','Match:',[['Brocken','Harz'],['Feldberg','Schwarzwald'],['Zugspitze','Alpen'],['Bodensee','Alpenvorland']]),
  mc('Woran erkennt man ein Mittelgebirge?','По чему узнают среднегорье?','How do you recognise a low mountain range?',['runde, bewaldete Berge bis etwa 1500 m','schroffe Felsgipfel über 2000 m','flaches Land unter 200 m']),
  mc('Welche Flüsse münden in die Nordsee?','Какие реки впадают в Северное море?','Which rivers flow into the North Sea?',['Rhein, Weser und Elbe','Donau und Oder','nur die Donau']),
]),
T('nx5-kueste',5,'geo','🌊',['Nordsee & Wattenmeer','Северное море и ватты','North Sea & Wadden Sea'],['Ebbe, Flut und Küstenschutz','Отлив, прилив и защита берега','Tides and coastal protection'],'nxKueste',[
  mc('Was ist die Flut?','Что такое Flut?','What is the Flut (flood tide)?',['das Steigen des Wassers','das Fallen des Wassers','der niedrigste Wasserstand']),
  mc('Wie heißt der niedrigste Wasserstand?','Как называется самый низкий уровень воды?','What is the lowest water level called?',['Niedrigwasser','Hochwasser','Tidenhub']),
  mc('Was ist die Hauptursache der Gezeiten?','Какова главная причина приливов и отливов?','What is the main cause of the tides?',['die Anziehungskraft des Mondes','der Wind','die Wärme der Sonne']),
  mc('Wie viel Zeit vergeht von einem Hochwasser bis zum nächsten?','Сколько времени проходит от одной полной воды до следующей?','How much time passes from one high water to the next?',['etwa 12 Stunden und 25 Minuten','genau 24 Stunden','etwa 3 Stunden']),
  mc('Was ist das Watt?','Что такое Watt?','What is the Watt (mudflat)?',['Meeresboden, der bei Niedrigwasser trockenfällt','eine Insel in der Ostsee','ein Schutzwall gegen Sturmfluten']),
  mc('Was schützt das Land an der Nordsee vor Sturmfluten?','Что защищает землю на Северном море от штормовых нагонов?','What protects the land on the North Sea from storm surges?',['Deiche','Priele','Wattwürmer']),
  tf('Priele sind bei auflaufendem Wasser gefährlich.','Протоки (Priele) опасны, когда вода прибывает.','Tidal creeks are dangerous when the water is coming in.',true),
  tf('An der Ostsee ist der Tidenhub genauso groß wie an der Nordsee.','На Балтийском море приливы такие же сильные, как на Северном.','The tidal range on the Baltic is just as large as on the North Sea.',false),
  ma('Verbinde:','Соедини:','Match:',[['Ebbe','das Wasser fällt'],['Flut','das Wasser steigt'],['Tidenhub','Unterschied zwischen Hoch- und Niedrigwasser'],['Marsch','fruchtbares Land hinter dem Deich'],['Priel','Wasserrinne im Watt']]),
  od('Ordne den Ablauf. Beginne mit dem Niedrigwasser:','Расположи по порядку. Начни с малой воды (Niedrigwasser):','Put in order. Start with low water (Niedrigwasser):',['Niedrigwasser','Flut','Hochwasser','Ebbe']),
  mc('Welche ist die größte deutsche Insel?','Какой остров самый большой в Германии?','Which is the largest German island?',['Rügen','Sylt','Borkum','Norderney']),
  mc('Welches Tier lebt im Watt?','Какое животное живёт в ваттах?','Which animal lives in the mudflats?',['Wattwurm','Maulwurf','Murmeltier']),
]),
T('nx5-stadtland',5,'geo','🏙️',['Stadt, Land & Landwirtschaft','Город, деревня и сельское хозяйство','Town, country & farming'],['Wo Menschen leben und woher unser Essen kommt','Где живут люди и откуда наша еда','Where people live and where our food comes from'],'nxStadtLand',[
  mc('Ab wie vielen Einwohnern spricht man von einer Großstadt?','С какого числа жителей город называют Großstadt?','From how many inhabitants is a place called a Großstadt?',['ab 100 000','ab 20 000','ab 1 000 000','ab 5 000']),
  mc('Was sind Pendler?','Кто такие Pendler?','What are Pendler (commuters)?',['Menschen, die regelmäßig zwischen Wohnort und Arbeitsort fahren','Landwirte mit sehr vielen Kühen','Touristen, die eine Stadt besuchen']),
  mc('Was ist ein Vorteil des Lebens in der Stadt?','Какой плюс у жизни в городе?','What is an advantage of living in a city?',['viele Arbeitsplätze, Geschäfte und Ärzte in der Nähe','viel Ruhe und Natur','niedrige Mieten']),
  mc('Paderborn hat über 150 000 Einwohner. Was ist es?','В Падерборне больше 150 000 жителей. Что это?','Paderborn has over 150,000 inhabitants. What is it?',['eine Großstadt','eine Mittelstadt','eine Kleinstadt','eine Millionenstadt']),
  mc('Was findet man typischerweise in der Innenstadt (City)?','Что обычно есть в центре города?','What do you typically find in the city centre?',['Fußgängerzone und viele Geschäfte','große Ackerflächen','Kuhweiden']),
  ma('Verbinde:','Соедини:','Match:',[['Ackerbau','Weizen und Kartoffeln'],['Viehhaltung','Rinder und Schweine'],['Sonderkulturen','Wein und Hopfen'],['Grünland','Wiesen und Weiden']]),
  mc('Auf welchen Böden wächst Weizen besonders gut?','На каких почвах пшеница растёт особенно хорошо?','On which soils does wheat grow especially well?',['auf Lössböden in den Börden','auf nassen Moorböden','auf steilen Berghängen']),
  mc('Was ist typisch für die ökologische Landwirtschaft?','Что типично для экологического сельского хозяйства?','What is typical of organic farming?',['kein Kunstdünger und keine chemisch-synthetischen Spritzmittel','möglichst viele Tiere auf engem Raum','jedes Jahr dieselbe Pflanze auf demselben Feld']),
  tf('Bio-Lebensmittel sind meist teurer, weil die Erträge geringer sind.','Био-продукты обычно дороже, потому что урожаи меньше.','Organic food usually costs more because yields are lower.',true),
  tf('Fruchtfolge bedeutet, dass jedes Jahr dieselbe Pflanze auf dem Feld wächst.','Севооборот значит, что на поле каждый год растёт одно и то же растение.','Crop rotation means the same crop grows on the field every year.',false),
  mc('Welche Pflanze ist KEIN Getreide?','Какое растение НЕ зерновое?','Which plant is NOT a cereal?',['Zuckerrübe','Weizen','Roggen','Gerste']),
  mc('Warum gibt es dort, wo es sehr nass oder bergig ist, vor allem Grünland?','Почему там, где очень сыро или гористо, в основном луга и пастбища?','Why is there mainly grassland where it is very wet or hilly?',['Weil Ackerbau dort schwierig ist.','Weil dort keine Tiere leben können.','Weil der Boden dort aus Löss besteht.']),
]),
T('nx5-alpen',5,'geo','🏔️',['Die Alpen','Альпы','The Alps'],['Höhenstufen, Almwirtschaft und Tourismus','Высотные пояса, пастбища и туризм','Altitude zones, alpine farming and tourism'],'nxAlpen',[
  od('Ordne die Höhenstufen von unten nach oben:','Расположи высотные пояса снизу вверх:','Order the altitude zones from bottom to top:',['Laub- und Mischwald','Nadelwald','Matten (Almen)','Fels und Schutt','Schnee und Eis']),
  mc('Wie heißt der höchste Berg der Alpen?','Как называется самая высокая гора Альп?','What is the highest mountain in the Alps called?',['Mont Blanc','Zugspitze','Brocken']),
  nu('Im Tal sind es 18 °C. Pro 1000 m Höhe wird es etwa 6 °C kälter. Wie warm ist es 2000 m höher?','В долине 18 °C. На каждые 1000 м высоты становится примерно на 6 °C холоднее. Сколько градусов на 2000 м выше?','It is 18 °C in the valley. For every 1000 m of height it gets about 6 °C colder. How warm is it 2000 m higher up?',6,'°C'),
  mc('Was ist die Waldgrenze?','Что такое Waldgrenze?','What is the tree line (Waldgrenze)?',['die Höhe, oberhalb derer kein Wald mehr wächst','die Grenze zwischen zwei Alpenländern','der Rand eines Skigebiets']),
  mc('Welches Land hat KEINEN Anteil an den Alpen?','У какой страны НЕТ части Альп?','Which country has NO share of the Alps?',['Spanien','Österreich','Schweiz','Slowenien']),
  mc('Was ist der Almabtrieb?','Что такое Almabtrieb?','What is the Almabtrieb?',['Im Herbst kommen die Kühe von der Alm zurück ins Tal.','Im Frühling reisen die Touristen ab.','Der Schnee rutscht vom Berg ins Tal.']),
  tf('Je höher man im Gebirge steigt, desto wärmer wird es.','Чем выше поднимаешься в горы, тем теплее.','The higher you climb in the mountains, the warmer it gets.',false),
  tf('Schneekanonen brauchen viel Wasser und Strom.','Снежные пушки тратят много воды и электричества.','Snow cannons need a lot of water and electricity.',true),
  ma('Verbinde:','Соедини:','Match:',[['Gletscher','Eisstrom im Hochgebirge'],['Alm','Bergweide für den Sommer'],['Lawine','abrutschende Schneemasse'],['Bannwald','schützt Dörfer vor Lawinen']]),
  mc('Was ist sanfter Tourismus?','Что такое «мягкий туризм»?','What is gentle tourism (sanfter Tourismus)?',['Urlaub, der auf die Natur Rücksicht nimmt','Urlaub nur in sehr großen Hotels','Skifahren auf immer neuen Pisten']),
  mc('Welchen Nachteil hat der Massentourismus in den Alpen?','Какой минус у массового туризма в Альпах?','What is a disadvantage of mass tourism in the Alps?',['Für Pisten wird Wald gerodet – die Lawinengefahr steigt.','In den Bergdörfern entstehen Arbeitsplätze.','Die Gasthöfe verdienen Geld.']),
]),
T('nx6-ruhr',6,'geo','⛏️',['Bodenschätze & Ruhrgebiet','Полезные ископаемые и Рур','Natural resources & the Ruhr area'],['Kohle, Stahl und Strukturwandel','Уголь, сталь и структурные перемены','Coal, steel and structural change'],'nxRuhr',[
  mc('Welcher ist ein Bodenschatz?','Что из этого – полезное ископаемое?','Which is a natural resource from the ground?',['Steinkohle','Weizen','Milch']),
  mc('Woraus ist Steinkohle entstanden?','Из чего образовался каменный уголь?','What did hard coal form from?',['aus Pflanzen uralter Sumpfwälder','aus Vulkanasche','aus Tierknochen']),
  mc('Wie wurde die Steinkohle im Ruhrgebiet abgebaut?','Как добывали каменный уголь в Рурской области?','How was hard coal mined in the Ruhr area?',['unter Tage in Zechen','im Tagebau an der Oberfläche','mit Bohrinseln im Meer']),
  mc('Wie gewinnt man Braunkohle?','Как добывают бурый уголь?','How is brown coal extracted?',['im Tagebau','unter Tage in Zechen','im Hochofen']),
  mc('Was stellt man im Hochofen her?','Что получают в доменной печи?','What is made in a blast furnace?',['Roheisen aus Eisenerz','Koks aus Holz','Strom aus Wind']),
  od('Vom Rohstoff zum Stahl – ordne:','От сырья до стали – расположи:','From raw material to steel – put in order:',['Steinkohle abbauen','Koks herstellen','Roheisen im Hochofen gewinnen','Stahl erzeugen']),
  mc('Was bedeutet Strukturwandel im Ruhrgebiet?','Что означает Strukturwandel в Рурской области?','What does structural change mean in the Ruhr area?',['Die Wirtschaft stellt sich um: weg von Kohle und Stahl, hin zu Dienstleistungen und Technik.','Die Kohle wird immer tiefer abgebaut.','Alle Menschen ziehen aus den Städten weg.']),
  tf('Im Ruhrgebiet wird heute noch in vielen Zechen Steinkohle gefördert.','В Рурской области и сегодня во многих шахтах добывают каменный уголь.','Hard coal is still mined in many collieries in the Ruhr area today.',false),
  tf('Beim Verbrennen von Kohle entsteht viel Kohlenstoffdioxid.','При сжигании угля образуется много углекислого газа.','Burning coal produces a lot of carbon dioxide.',true),
  nu('In welchem Jahr schloss die letzte Steinkohlezeche im Ruhrgebiet?','В каком году закрылась последняя шахта каменного угля в Руре?','In which year did the last hard-coal mine in the Ruhr area close?',2018),
  ma('Verbinde:','Соедини:','Match:',[['Zeche','Steinkohlebergwerk'],['Kokerei','macht aus Kohle Koks'],['Hochofen','macht aus Erz Roheisen'],['Tagebau','offene Grube für Braunkohle'],['Rekultivierung','Neugestaltung der Landschaft']]),
  mc('Welche Stadt liegt im Ruhrgebiet?','Какой город находится в Рурской области?','Which city is in the Ruhr area?',['Essen','Paderborn','München','Hamburg']),
]),
T('nx6-wetter',6,'geo','🌦️',['Wetter, Klima & Klimazonen','Погода, климат и пояса','Weather, climate & climate zones'],['Messgeräte, Klimadiagramm und die Zonen der Erde','Приборы, климатическая диаграмма и пояса Земли','Instruments, climate graph and the zones of the Earth'],'nxWetter',[
  mc('Was ist Klima?','Что такое климат?','What is climate?',['das durchschnittliche Wetter über viele Jahre','das Wetter von heute','die Temperatur um 12 Uhr mittags']),
  ma('Verbinde Messgerät und Wetterelement:','Соедини прибор и элемент погоды:','Match instrument and weather element:',[['Thermometer','Temperatur'],['Barometer','Luftdruck'],['Hygrometer','Luftfeuchtigkeit'],['Windfahne','Windrichtung'],['Niederschlagsmesser','Regenmenge']]),
  mc('Wie weht ein Westwind?','Как дует западный ветер?','How does a west wind blow?',['von Westen nach Osten','von Osten nach Westen','von Norden nach Süden']),
  mc('In welcher Klimazone liegt Deutschland?','В каком климатическом поясе находится Германия?','Which climate zone is Germany in?',['in der gemäßigten Zone','in den Tropen','in den Subtropen','in der kalten Zone']),
  od('Ordne die Klimazonen vom Äquator zum Pol:','Расположи пояса от экватора к полюсу:','Order the climate zones from the equator to the pole:',['Tropen','Subtropen','gemäßigte Zone','kalte Zone']),
  mc('Was zeigen die blauen Säulen im Klimadiagramm?','Что показывают синие столбики на климатической диаграмме?','What do the blue bars in a climate graph show?',['den Niederschlag','die Temperatur','die Windstärke']),
  tf('Der Satz „Heute ist es in Paderborn sonnig bei 20 °C" beschreibt das Klima.','Фраза «Сегодня в Падерборне солнечно, 20 °C» описывает климат.','The sentence "Today it is sunny in Paderborn at 20 °C" describes the climate.',false),
  tf('In den Tropen gibt es vier Jahreszeiten wie bei uns.','В тропиках четыре времени года, как у нас.','The tropics have four seasons like ours.',false),
  mc('Warum ist es am Äquator heißer als an den Polen?','Почему на экваторе жарче, чем на полюсах?','Why is it hotter at the equator than at the poles?',['Die Sonnenstrahlen treffen dort steil auf.','Dort gibt es mehr Vulkane.','Dort weht kein Wind.']),
  mc('Was gehört zum Niederschlag?','Что относится к осадкам?','What counts as precipitation?',['Hagel','Wind','Luftdruck']),
  mc('In welcher Einheit misst man den Niederschlag?','В каких единицах измеряют осадки?','In which unit is precipitation measured?',['in Millimetern (mm)','in Grad Celsius (°C)','in Hektopascal (hPa)']),
  mc('Über welchen Zeitraum betrachtet man das Wetter mindestens, um vom Klima zu sprechen?','За какой срок как минимум наблюдают погоду, чтобы говорить о климате?','Over what period at least is weather observed to speak of climate?',['30 Jahre','30 Tage','3 Jahre']),
]),
/* ------------------------------ PHYSIK ------------------------------ */
T('nx5-temperatur',5,'physik','🌡️',['Temperatur & Aggregatzustände','Температура и агрегатные состояния','Temperature & states of matter'],['Thermometer, fest – flüssig – gasförmig, Wasserkreislauf','Термометр, твёрдое – жидкое – газ, круговорот воды','Thermometer, solid – liquid – gas, water cycle'],'nxTemperatur',[
  mc('In welcher Einheit messen wir die Temperatur?','В каких единицах мы измеряем температуру?','In which unit do we measure temperature?',['in Grad Celsius (°C)','in Dezibel (dB)','in Hertz (Hz)']),
  nu('Bei wie viel Grad Celsius schmilzt Eis?','При скольких градусах Цельсия тает лёд?','At how many degrees Celsius does ice melt?',0,'°C'),
  nu('Bei wie viel Grad Celsius siedet Wasser?','При скольких градусах Цельсия кипит вода?','At how many degrees Celsius does water boil?',100,'°C'),
  mc('Warum steigt die Flüssigkeit im Thermometer, wenn es wärmer wird?','Почему жидкость в термометре поднимается, когда становится теплее?','Why does the liquid in a thermometer rise when it gets warmer?',['Sie dehnt sich aus.','Sie wird schwerer.','Sie verdunstet.']),
  ma('Verbinde Übergang und Fachwort:','Соедини переход и термин:','Match the change and its name:',[['fest → flüssig','schmelzen'],['flüssig → fest','erstarren'],['flüssig → gasförmig','verdampfen'],['gasförmig → flüssig','kondensieren']]),
  mc('In welchem Aggregatzustand ist Wasserdampf?','В каком агрегатном состоянии водяной пар?','What state of matter is water vapour?',['gasförmig','flüssig','fest']),
  tf('Echter Wasserdampf ist unsichtbar.','Настоящий водяной пар невидим.','Real water vapour is invisible.',true),
  od('Ordne den Wasserkreislauf. Beginne beim Meer:','Расположи круговорот воды. Начни с моря:','Order the water cycle. Start at the sea:',['Wasser verdunstet aus dem Meer.','Der Wasserdampf steigt auf und kühlt ab.','Er kondensiert – Wolken entstehen.','Niederschlag fällt.','Das Wasser fließt über Flüsse zurück ins Meer.']),
  mc('Wie sind die Teilchen in einem festen Stoff angeordnet?','Как расположены частицы в твёрдом веществе?','How are the particles arranged in a solid?',['dicht beieinander an festen Plätzen','weit auseinander und sehr schnell','dicht, aber frei verschiebbar']),
  nu('Morgens sind es −3 °C, mittags 4 °C. Um wie viel Grad ist die Temperatur gestiegen?','Утром −3 °C, днём 4 °C. На сколько градусов поднялась температура?','In the morning it is −3 °C, at noon 4 °C. By how many degrees has the temperature risen?',7,'Grad'),
  mc('Wie liest man ein Thermometer richtig ab?','Как правильно считывать термометр?','How do you read a thermometer correctly?',['auf Augenhöhe, wenn die Flüssigkeit stillsteht','schräg von oben','sofort, noch bevor die Flüssigkeit stillsteht']),
  mc('Was passiert beim Kondensieren?','Что происходит при конденсации?','What happens during condensation?',['Ein Gas wird flüssig.','Eine Flüssigkeit wird fest.','Ein fester Stoff wird flüssig.']),
]),
{ id:'nx5-temperatur-gen', grade:5, subject:'physik', icon:'🎲', genTest:true,
  title:{de:'Thermometer ablesen & Temperaturen rechnen',ru:'Читаем термометр и считаем температуру',en:'Reading thermometers & temperature sums'},
  desc:{de:'Jedes Mal neue Aufgaben – auch mit Minusgraden',ru:'Каждый раз новые задания – и с минусом тоже',en:'New questions every time – including below zero'},
  gen(){ const qs=[], h='nxTemperatur';
    shuf([ri(-9,-1),ri(1,12),ri(13,25),ri(26,38)]).slice(0,3).forEach(t=>qs.push({t:'num',
      q:'Welche Temperatur zeigt das Thermometer? (Ein kleiner Strich = 1 °C. Bei Minusgraden schreibe z. B. -4)',
      tr:{ru:'Какую температуру показывает термометр? (Одно маленькое деление = 1 °C. Минус пиши так: -4)',en:'What temperature does the thermometer show? (One small mark = 1 °C. Below zero write e.g. -4)'},
      a:t, unit:'°C', h:h, pts:1, svg:svgThermo(t)}));
    for(let i=0;i<3;i++){ const a=-ri(1,9), b=ri(1,15);
      qs.push({t:'num', q:'Morgens sind es '+String(a).replace('-','−')+' °C, mittags '+b+' °C. Um wie viel Grad ist es wärmer geworden?',
        tr:{ru:'Утром '+String(a).replace('-','−')+' °C, днём '+b+' °C. На сколько градусов потеплело?',en:'In the morning it is '+String(a).replace('-','−')+' °C, at noon '+b+' °C. By how many degrees has it got warmer?'},
        a:b-a, unit:'Grad', h:h, pts:1}); }
    for(let i=0;i<2;i++){ const a=ri(2,12), d=a+ri(2,9);
      qs.push({t:'num', q:'Am Abend sind es '+a+' °C. In der Nacht sinkt die Temperatur um '+d+' Grad. Wie viel °C sind es dann? (Schreibe das Minus mit: z. B. -4)',
        tr:{ru:'Вечером '+a+' °C. Ночью температура падает на '+d+' градусов. Сколько тогда градусов? (Пиши с минусом, например -4)',en:'In the evening it is '+a+' °C. During the night the temperature drops by '+d+' degrees. How many °C is it then? (Write the minus sign, e.g. -4)'},
        a:a-d, unit:'°C', h:h, pts:1}); }
    return qs; } },
T('nx6-waerme',6,'physik','🔥',['Wärmeausbreitung','Распространение тепла','How heat travels'],['Leitung, Strömung, Strahlung und Wärmedämmung','Теплопроводность, конвекция, излучение и утепление','Conduction, convection, radiation and insulation'],'nxWaerme',[
  ma('Verbinde Beispiel und Art der Wärmeausbreitung:','Соедини пример и способ передачи тепла:','Match example and way of heat transfer:',[['Der Löffel im heißen Tee wird heiß.','Wärmeleitung'],['Warme Luft steigt über der Heizung auf.','Wärmeströmung'],['Die Sonne wärmt die Erde durch den Weltraum.','Wärmestrahlung']]),
  mc('Welcher Stoff ist ein guter Wärmeleiter?','Какое вещество хорошо проводит тепло?','Which material is a good conductor of heat?',['Kupfer','Holz','Styropor','Wolle']),
  mc('Welche Art der Wärmeausbreitung braucht keinen Stoff?','Какому способу передачи тепла не нужно вещество?','Which way of heat transfer needs no material?',['Wärmestrahlung','Wärmeleitung','Wärmeströmung']),
  mc('Was passiert mit erwärmter Luft?','Что происходит с нагретым воздухом?','What happens to heated air?',['Sie steigt nach oben.','Sie sinkt nach unten.','Sie bleibt am Boden liegen.']),
  mc('Warum hält eine Daunenjacke warm?','Почему пуховик сохраняет тепло?','Why does a down jacket keep you warm?',['Die eingeschlossene Luft leitet Wärme schlecht.','Die Daunen erzeugen selbst Wärme.','Die Jacke zieht Sonnenstrahlen an.']),
  tf('Wärme geht von selbst vom kalten zum warmen Körper.','Тепло само переходит от холодного тела к тёплому.','By itself heat moves from the cold object to the warm one.',false),
  tf('Ein schwarzes T-Shirt wird in der Sonne wärmer als ein weißes.','Чёрная футболка на солнце нагревается сильнее белой.','A black T-shirt gets warmer in the sun than a white one.',true),
  mc('Wo gibt es Wärmeströmung?','Где бывает конвекция?','Where does convection occur?',['nur in Flüssigkeiten und Gasen','nur in festen Stoffen','nur im luftleeren Raum']),
  mc('Warum hält eine Thermoskanne den Tee lange heiß?','Почему термос долго держит чай горячим?','Why does a thermos flask keep tea hot for a long time?',['Doppelte, verspiegelte Wände mit luftleerem Raum bremsen alle drei Wärmewege.','Sie hat eine eingebaute Heizung.','Ihre Wand besteht aus besonders dickem Kupfer.']),
  mc('Warum haben Kochtöpfe oft Griffe aus Kunststoff?','Почему у кастрюль часто пластиковые ручки?','Why do saucepans often have plastic handles?',['Kunststoff leitet Wärme schlecht.','Kunststoff leitet Wärme besonders gut.','Kunststoff macht den Topf schwerer.']),
  mc('Der Golfstrom bringt warmes Meerwasser nach Europa. Welche Art der Wärmeausbreitung ist das?','Гольфстрим несёт тёплую морскую воду в Европу. Какой это способ передачи тепла?','The Gulf Stream carries warm sea water to Europe. Which way of heat transfer is that?',['Wärmeströmung','Wärmeleitung','Wärmestrahlung']),
]),
T('nx5-magnet',5,'physik','🧲',['Magnetismus','Магнетизм','Magnetism'],['Pole, Polregel und Kompass','Полюса, правило полюсов и компас','Poles, pole rule and compass'],'nxMagnet',[
  mc('Welcher Stoff wird von einem Magneten angezogen?','Какое вещество притягивается магнитом?','Which material is attracted by a magnet?',['Eisen','Aluminium','Kupfer','Holz']),
  mc('Welche drei Stoffe zieht ein Magnet an?','Какие три вещества притягивает магнит?','Which three materials does a magnet attract?',['Eisen, Nickel, Kobalt','Gold, Silber, Kupfer','Holz, Glas, Gummi']),
  mc('Wo ist die Kraft eines Stabmagneten am stärksten?','Где сила полосового магнита самая большая?','Where is the force of a bar magnet strongest?',['an den Polen','in der Mitte','überall gleich']),
  mc('Zwei Nordpole werden einander genähert. Was passiert?','Два северных полюса приближают друг к другу. Что происходит?','Two north poles are brought together. What happens?',['Sie stoßen sich ab.','Sie ziehen sich an.','Es passiert nichts.']),
  mc('Ein Nordpol und ein Südpol werden einander genähert. Was passiert?','Северный и южный полюса приближают друг к другу. Что происходит?','A north pole and a south pole are brought together. What happens?',['Sie ziehen sich an.','Sie stoßen sich ab.','Es passiert nichts.']),
  tf('Magnete ziehen alle Metalle an.','Магниты притягивают все металлы.','Magnets attract all metals.',false),
  tf('Zerbricht man einen Stabmagneten, hat jedes Stück wieder einen Nord- und einen Südpol.','Если сломать магнит, у каждого куска снова будут северный и южный полюса.','If you break a bar magnet, each piece again has a north and a south pole.',true),
  mc('Was ist eine Kompassnadel?','Что такое стрелка компаса?','What is a compass needle?',['ein kleiner, drehbarer Magnet','ein Stück Kupferdraht','ein Zeiger aus Kunststoff']),
  mc('Wie kann man einen Eisennagel magnetisieren?','Как намагнитить железный гвоздь?','How can you magnetise an iron nail?',['mit einem Magneten mehrmals in dieselbe Richtung darüberstreichen','ihn in Wasser legen','ihn in der Hand wärmen']),
  mc('Wirkt die Magnetkraft auch durch ein Blatt Papier hindurch?','Действует ли магнитная сила сквозь лист бумаги?','Does magnetic force also act through a sheet of paper?',['Ja, auch durch Papier, Holz und Glas.','Nein, nur bei direkter Berührung.','Nein, Papier hält jede Magnetkraft auf.']),
  ma('Verbinde:','Соедини:','Match:',[['Nordpol','meist rot markiert'],['Südpol','meist grün markiert'],['Magnetfeld','Raum, in dem die Magnetkraft wirkt'],['Kompass','zeigt die Nord-Süd-Richtung']]),
  mc('Was kann einen Kompass stören?','Что может мешать компасу?','What can disturb a compass?',['Eisen oder ein Magnet in der Nähe','helles Sonnenlicht','lautes Sprechen']),
]),
T('nx5-stromkreis',5,'physik','💡',['Der einfache Stromkreis','Простая электрическая цепь','The simple circuit'],['Leiter, Nichtleiter, Schaltzeichen, Reihen- und Parallelschaltung','Проводники, изоляторы, знаки схем, соединения','Conductors, insulators, symbols, series and parallel'],'nxStromkreis',[
  mc('Wann fließt Strom?','Когда течёт ток?','When does current flow?',['nur im geschlossenen Stromkreis','immer, sobald eine Batterie in der Nähe ist','nur im offenen Stromkreis']),
  mc('Welcher Stoff leitet den Strom?','Какое вещество проводит ток?','Which material conducts electricity?',['Kupfer','Gummi','Glas','Kunststoff']),
  mc('Welcher Stoff ist ein Nichtleiter (Isolator)?','Какое вещество – изолятор?','Which material is an insulator?',['Kunststoff','Eisen','Aluminium','Graphit']),
  mc('Welches Bauteil zeigt dieses Schaltzeichen?','Какую деталь показывает этот знак?','Which component does this circuit symbol show?',['Lampe','Batterie','Schalter'],svgLamp),
  mc('Welches Bauteil zeigt dieses Schaltzeichen?','Какую деталь показывает этот знак?','Which component does this circuit symbol show?',['Batterie (Stromquelle)','Lampe','Schalter'],svgBatt),
  mc('Welches Bauteil zeigt dieses Schaltzeichen?','Какую деталь показывает этот знак?','Which component does this circuit symbol show?',['Schalter (offen)','Lampe','Batterie'],svgSwitch),
  mc('In einer Reihenschaltung wird eine Lampe herausgedreht. Was passiert?','В последовательной цепи выкручивают одну лампу. Что происходит?','In a series circuit one lamp is unscrewed. What happens?',['Alle Lampen gehen aus.','Die anderen leuchten weiter.','Die anderen leuchten heller.']),
  mc('In einer Parallelschaltung geht eine Lampe kaputt. Was passiert?','В параллельной цепи перегорает одна лампа. Что происходит?','In a parallel circuit one lamp breaks. What happens?',['Die anderen leuchten weiter.','Alle Lampen gehen aus.','Es entsteht ein Kurzschluss.']),
  tf('Der menschliche Körper leitet elektrischen Strom.','Тело человека проводит электрический ток.','The human body conducts electricity.',true),
  tf('Mit dem Strom aus der Steckdose darf man gefahrlos experimentieren.','С током из розетки можно безопасно делать опыты.','It is safe to experiment with electricity from the socket.',false),
  ma('Verbinde Bauteil und Aufgabe:','Соедини деталь и её задачу:','Match component and job:',[['Batterie','Stromquelle'],['Kabel','leitet den Strom'],['Schalter','öffnet und schließt den Stromkreis'],['Lampe','wandelt Strom in Licht um']]),
  mc('Was ist ein Kurzschluss?','Что такое короткое замыкание?','What is a short circuit?',['Plus- und Minuspol sind direkt verbunden, ohne Gerät dazwischen.','Die Batterie ist leer.','Der Schalter ist geöffnet.']),
  mc('Wie sind die Lampen im Haushalt geschaltet?','Как соединены лампы в доме?','How are the lamps in a home connected?',['parallel','in Reihe','gar nicht']),
]),
T('nx6-licht',6,'physik','🔦',['Licht, Schatten & Mondphasen','Свет, тень и фазы Луны','Light, shadow & Moon phases'],['Lichtquellen, Reflexion und warum der Mond seine Form ändert','Источники света, отражение и почему Луна меняет форму','Light sources, reflection and why the Moon changes shape'],'nxLicht',[
  mc('Was ist eine Lichtquelle?','Что является источником света?','Which is a light source?',['eine brennende Kerze','der Mond','ein Spiegel','ein Buch']),
  tf('Der Mond leuchtet selbst.','Луна светит сама.','The Moon shines by itself.',false),
  mc('Wie breitet sich Licht aus?','Как распространяется свет?','How does light travel?',['geradlinig','in Schlangenlinien','nur nach oben']),
  mc('Ein Gegenstand wird näher an die Lampe gerückt. Was passiert mit seinem Schatten an der Wand?','Предмет придвигают ближе к лампе. Что происходит с его тенью на стене?','An object is moved closer to the lamp. What happens to its shadow on the wall?',['Er wird größer.','Er wird kleiner.','Er bleibt gleich.']),
  mc('Was braucht man, damit ein Schatten entsteht?','Что нужно, чтобы появилась тень?','What do you need for a shadow to form?',['Lichtquelle, lichtundurchlässigen Gegenstand und Schirm','nur eine Lichtquelle','einen Spiegel und Wasser']),
  mc('Was sagt das Reflexionsgesetz?','Что говорит закон отражения?','What does the law of reflection say?',['Einfallswinkel = Reflexionswinkel','Der Einfallswinkel ist doppelt so groß wie der Reflexionswinkel.','Licht geht durch jeden Spiegel hindurch.']),
  mc('Was machen raue Oberflächen mit dem Licht?','Что шероховатые поверхности делают со светом?','What do rough surfaces do with light?',['Sie streuen es in alle Richtungen.','Sie spiegeln es wie ein Spiegel.','Sie lassen es hindurch.']),
  od('Ordne die Mondphasen. Beginne mit dem Neumond:','Расположи фазы Луны. Начни с новолуния (Neumond):','Order the Moon phases. Start with the new moon (Neumond):',['Neumond','zunehmender Mond','Vollmond','abnehmender Mond']),
  mc('So sieht der Mond bei uns am Abendhimmel aus: Die rechte Seite ist hell. Welche Phase ist das?','Так Луна выглядит у нас вечером: светлая правая сторона. Какая это фаза?','This is how the Moon looks in our evening sky: the right side is bright. Which phase is it?',['zunehmender Mond','abnehmender Mond','Vollmond','Neumond'],svgMoon),
  mc('Wie stehen Sonne, Erde und Mond bei einer Mondfinsternis?','Как расположены Солнце, Земля и Луна при лунном затмении?','How are the Sun, Earth and Moon arranged during a lunar eclipse?',['Die Erde steht zwischen Sonne und Mond.','Der Mond steht zwischen Sonne und Erde.','Die Sonne steht zwischen Erde und Mond.']),
  tf('Die Mondphasen entstehen durch den Schatten der Erde.','Фазы Луны возникают из-за тени Земли.','The phases of the Moon are caused by the Earth\'s shadow.',false),
  mc('Wie schnell ist Licht ungefähr?','Какова примерно скорость света?','Roughly how fast is light?',['300 000 km pro Sekunde','340 m pro Sekunde','300 km pro Stunde']),
]),
T('nx6-schall',6,'physik','🔊',['Schall','Звук','Sound'],['Schwingung, Lautstärke und Tonhöhe','Колебания, громкость и высота тона','Vibration, loudness and pitch'],'nxSchall',[
  mc('Wie entsteht Schall?','Как возникает звук?','How is sound made?',['Ein Körper schwingt.','Ein Körper leuchtet.','Ein Körper wird warm.']),
  mc('Wie schnell ist der Schall in der Luft ungefähr?','Какова примерно скорость звука в воздухе?','Roughly how fast is sound in air?',['340 m pro Sekunde','300 000 km pro Sekunde','34 m pro Stunde']),
  tf('Im luftleeren Weltraum kann man Schall hören.','В безвоздушном космосе можно слышать звук.','You can hear sound in the vacuum of space.',false),
  mc('Wovon hängt die Lautstärke eines Tons ab?','От чего зависит громкость звука?','What does the loudness of a sound depend on?',['davon, wie weit die Schallquelle ausschwingt','davon, wie schnell die Schallquelle schwingt','von der Farbe der Schallquelle']),
  mc('Wovon hängt die Tonhöhe ab?','От чего зависит высота тона?','What does the pitch depend on?',['davon, wie schnell die Schallquelle schwingt','davon, wie weit die Schallquelle ausschwingt','von der Lautstärke']),
  ma('Verbinde:','Соедини:','Match:',[['Lautstärke','Dezibel (dB)'],['Frequenz','Hertz (Hz)'],['Ultraschall','höher als 20 000 Hz'],['Echo','zurückgeworfener Schall']]),
  mc('Welche Saite klingt höher?','Какая струна звучит выше?','Which string sounds higher?',['eine kurze, dünne, straff gespannte Saite','eine lange, dicke, locker gespannte Saite','Beide klingen gleich hoch.']),
  tf('Dauerlärm über 85 dB kann das Gehör schädigen.','Постоянный шум выше 85 дБ может повредить слух.','Constant noise above 85 dB can damage your hearing.',true),
  tf('Ein Ton kann gleichzeitig hoch und leise sein.','Звук может быть одновременно высоким и тихим.','A sound can be high and quiet at the same time.',true),
  mc('Warum sieht man den Blitz, bevor man den Donner hört?','Почему молнию видно раньше, чем слышно гром?','Why do you see the lightning before you hear the thunder?',['Licht ist viel schneller als Schall.','Schall ist schneller als Licht.','Der Donner entsteht erst viel später.']),
  nu('Zwischen Blitz und Donner vergehen 6 Sekunden. Wie weit ist das Gewitter nach der Faustregel (Sekunden : 3) entfernt?','Между молнией и громом проходит 6 секунд. Как далеко гроза по правилу (секунды : 3)?','There are 6 seconds between lightning and thunder. How far away is the storm by the rule of thumb (seconds ÷ 3)?',2,'km'),
  mc('Welches Tier nutzt Ultraschall zur Orientierung?','Какое животное использует ультразвук для ориентации?','Which animal uses ultrasound to find its way?',['Fledermaus','Elefant','Regenwurm']),
]),
{ id:'nx6-schall-gen', grade:6, subject:'physik', icon:'🎲', genTest:true,
  title:{de:'Schall rechnen: Gewitter, Echo, Frequenz',ru:'Считаем звук: гроза, эхо, частота',en:'Sound sums: thunder, echo, frequency'},
  desc:{de:'Jedes Mal neue Zahlen – rechne mit 340 m pro Sekunde',ru:'Каждый раз новые числа – считай с 340 м в секунду',en:'New numbers every time – use 340 m per second'},
  gen(){ const qs=[], h='nxSchall';
    shuf([2,3,4,5,6,7,8,9]).slice(0,3).forEach(s=>qs.push({t:'num',
      q:'Du siehst einen Blitz und hörst den Donner nach '+s+' Sekunden. Der Schall legt in der Luft 340 m pro Sekunde zurück. Wie weit ist das Gewitter entfernt?',
      tr:{ru:'Ты видишь молнию и слышишь гром через '+s+' с. Звук проходит в воздухе 340 м в секунду. Как далеко гроза?',en:'You see lightning and hear the thunder after '+s+' seconds. Sound travels 340 m per second in air. How far away is the storm?'},
      a:340*s, unit:'m', h:h, pts:1}));
    shuf([2,4,6]).slice(0,2).forEach(s=>qs.push({t:'num',
      q:'Du rufst gegen eine Felswand und hörst das Echo nach '+s+' Sekunden. Der Schall (340 m pro Sekunde) läuft hin UND zurück. Wie weit ist die Wand entfernt?',
      tr:{ru:'Ты кричишь в сторону скалы и слышишь эхо через '+s+' с. Звук (340 м в секунду) идёт туда И обратно. Как далеко скала?',en:'You shout at a rock face and hear the echo after '+s+' seconds. The sound (340 m per second) travels there AND back. How far away is the rock face?'},
      a:340*s/2, unit:'m', h:h, pts:1}));
    for(let i=0;i<3;i++){ const f=pick([110,220,262,330,440,494,880]), s=pick([2,3,5,10]);
      qs.push({t:'num', q:'Eine Saite schwingt in '+s+' Sekunden '+fmt(f*s)+'-mal hin und her. Wie groß ist die Frequenz (Schwingungen pro Sekunde)?',
        tr:{ru:'Струна за '+s+' с совершает '+fmt(f*s)+' колебаний. Какова частота (колебаний в секунду)?',en:'A string vibrates '+fmt(f*s)+' times in '+s+' seconds. What is the frequency (vibrations per second)?'},
        a:f, unit:'Hz', h:h, pts:1}); }
    return qs; } },
]);

/* =====================================================================
   VIDEOS – every id verified with the YouTube oEmbed endpoint
   ===================================================================== */
Object.assign(VIDEOS, {
  nxZelle:{ de:[['Unterschiede Pflanzenzellen und Tierzellen – einfach erklärt','https://www.youtube.com/watch?v=FAp_YAy3dRg'],
                ['Aufbau einer Zelle – Bestandteile von Tier- und Pflanzenzellen','https://www.youtube.com/watch?v=U5Xyr6Aksuk'],
                ['Tierzelle vs. Pflanzenzelle (simpleclub)','https://www.youtube.com/watch?v=UFrLHOG1j1g']]},
  nxPflanze:{ de:[['Fotosynthese einfach erklärt – wie Pflanzen ihre Nahrung machen (Klasse 5/6)','https://www.youtube.com/watch?v=XPlXOvijwrQ'],
                  ['Die Fotosynthese kinderleicht erklärt – Nationalpark Bayerischer Wald','https://www.youtube.com/watch?v=5cIbo326Svc'],
                  ['Photosynthese einfach erklärt (explainity)','https://www.youtube.com/watch?v=3QwabHBmUYw']]},
  nxBluete:{ de:[['Bestäubung & Befruchtung – Klasse 5 & 6','https://www.youtube.com/watch?v=_sxoseNgvIw'],
                 ['Entwicklung der Blüte zur Frucht mit Samen','https://www.youtube.com/watch?v=bfiuQ0AueEQ']]},
  nxAmphibien:{ de:[['Metamorphose – von der Kaulquappe zum Frosch einfach erklärt','https://www.youtube.com/watch?v=MAwChZ_4yUM'],
                    ['Von der Kaulquappe zum Frosch (WDR, Der Elefant)','https://www.youtube.com/watch?v=bSsnjwLeOQU'],
                    ['Vom Laich zum Frosch','https://www.youtube.com/watch?v=rH7gx2vYq1U']]},
  nxAtmung:{ de:[['Großer & kleiner Blutkreislauf (Körper- & Lungenkreislauf)','https://www.youtube.com/watch?v=U2gsfTdAYE0'],
                 ['Wie funktionieren das Herz und der Blutkreislauf?','https://www.youtube.com/watch?v=xfzz1JcZ4cU']]},
  nxVerdauung:{ de:[['Verdauung: Was passiert mit Nahrung im Körper? (planet schule)','https://www.youtube.com/watch?v=7MCcW_SQyrE'],
                    ['Wie funktioniert das Verdauungssystem?','https://www.youtube.com/watch?v=ZOAaEX0xoTw'],
                    ['Verdauungssystem – wie funktioniert\'s?','https://www.youtube.com/watch?v=CN_CRkAgfvY']]},
  nxWinter:{ de:[['Winterschlaf, Winterruhe und Winterstarre – wo ist der Unterschied?','https://www.youtube.com/watch?v=wwoMy4KAJII'],
                 ['Tiere im Winter – Überwinterungsstrategien','https://www.youtube.com/watch?v=1bUAUssofGY'],
                 ['Winterschlaf, Winterruhe & Winterstarre – einfach erklärt für Kinder','https://www.youtube.com/watch?v=M5xRkK8-aus']]},
  nxErde:{ de:[['Wodurch entstehen Tag & Nacht und die Jahreszeiten?','https://www.youtube.com/watch?v=zQaT3U8U6x4'],
               ['Erklärvideo – Wie entstehen die Jahreszeiten?','https://www.youtube.com/watch?v=FT2xrH6z88Q'],
               ['Jahreszeiten: Wie entstehen sie? (Studyflix)','https://www.youtube.com/watch?v=K7NQH7XKWf0']]},
  nxGradnetz:{ de:[['Gradnetz der Erde – Breitengrade und Längengrade einfach erklärt (Klasse 5)','https://www.youtube.com/watch?v=rrv6rhGqtS0'],
                   ['Das Gradnetz der Erde: Breitenkreise, Längenkreise und Nullmeridian','https://www.youtube.com/watch?v=85SJHnyB9Y8'],
                   ['Gradnetz der Erde: Koordinaten und mehr (Studyflix)','https://www.youtube.com/watch?v=pEdiOJbdz6c']]},
  nxKueste:{ de:[['Wie entstehen Ebbe und Flut? (Die Maus, WDR)','https://www.youtube.com/watch?v=DfB5TYnguvo'],
                 ['Gezeiten einfach erklärt (explainity)','https://www.youtube.com/watch?v=ELHAV0q_9lg'],
                 ['Ebbe und Flut: So entstehen sie (Studyflix)','https://www.youtube.com/watch?v=5Mp1_vEd2vg']]},
  nxTemperatur:{ de:[['Aggregatzustände Klasse 5 & 6','https://www.youtube.com/watch?v=_0fvC3tjfRs'],
                     ['Aggregatzustände einfach erklärt: fest, flüssig, gasförmig','https://www.youtube.com/watch?v=rwJZjKSPCxA'],
                     ['Die Aggregatzustände von Wasser','https://www.youtube.com/watch?v=UyteoE2VnqI']]},
  nxStromkreis:{ de:[['Einfacher Stromkreis – mit & ohne Schalter – Lehrerschmidt','https://www.youtube.com/watch?v=uJ8_wXIP5Ss'],
                     ['Reihenschaltung – Aufbau & Erklärung – Lehrerschmidt','https://www.youtube.com/watch?v=LTvsJ-r8qfk'],
                     ['Parallelschaltung – Aufbau & Erklärung – Lehrerschmidt','https://www.youtube.com/watch?v=W2qSxl00D4g']]},
  nxMagnet:{ de:[['Magnetismus 5. Klasse – Übersicht','https://www.youtube.com/watch?v=FmaPrUmQDpg'],
                 ['Was sind Magnete? (Duden Learnattack)','https://www.youtube.com/watch?v=lgi0WLuZBEA'],
                 ['Das Magnetfeld – Dauermagnetismus – Lehrerschmidt','https://www.youtube.com/watch?v=5FRdulem8c4']]},
});
/* lessons without an own video reuse a closely related one */
Object.assign(VIDEO_ALIAS, { nxSamen:'nxBluete', nxFische:'bioVertebrates', nxWetter:'geoKlima', nxLicht:'phOptik' });
})();
