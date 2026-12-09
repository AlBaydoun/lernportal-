/* pack + book: TEAM Wirtschaft | Politik 1 – Differenzierende Ausgabe Nordrhein-Westfalen (Westermann, Ausgabe 2020,
   Schulbuch 1 für Klasse 5/6, ISBN 978-3-14-105270-1).
   Chapter titles: from the publisher's table of contents (PDF on the product page, see src). Everything else is our own text.
   New lesson keys: tm…   Test ids: tm5-…   Coach steps: the six class-5 politik lessons of pack_gesell5.js + all tm… lessons. */

addBook({
  id:'team1', subject:'politik', grade:5,
  title:'TEAM Wirtschaft | Politik 1', pub:'Westermann', ed:'Differenzierende Ausgabe NRW · Klasse 5/6',
  color:['#0f766e','#f59e0b'],
  unitWord:'chapter',
  src:'https://www.westermann.de/artikel/978-3-14-105270-1/TEAM-Arbeitsbuecher-fuer-Politik-und-Wirtschaft-Differenzierende-Ausgabe-Nordrhein-Westfalen-Ausgabe-2020-Schulbuch-1',
  chapters:[
    {n:1,  title:{de:'Meine Klasse und ich', ru:'Мой класс и я'}, lessons:['sxKonflikte']},
    {n:2,  title:{de:'Leben in der Schulgemeinschaft', ru:'Жизнь в школьном сообществе'}, lessons:['sxKlassenrat']},
    {n:3,  title:{de:'Zusammenleben in der Familie', ru:'Жизнь в семье'}, lessons:['sxFamilie']},
    {n:4,  title:{de:'Kinder in aller Welt', ru:'Дети во всём мире'}, lessons:['sxKinderrechte']},
    {n:5,  title:{de:'Umgang mit Medien', ru:'Как обращаться с медиа'}, lessons:['sxMedien']},
    {n:6,  title:{de:'Politik in der Gemeinde', ru:'Политика в общине'}, lessons:['sxGemeinde']},
    {n:7,  title:{de:'Grundlagen des Wirtschaftens', ru:'Основы хозяйствования'}, lessons:['tmGueter']},
    {n:8,  title:{de:'Vom Umgang mit Geld', ru:'Как обращаться с деньгами'}, lessons:['sxGeld']},
    {n:9,  title:{de:'Kinder und Jugendliche als Verbraucher', ru:'Дети и подростки как потребители'}, lessons:['tmKaufvertrag']},
    {n:10, title:{de:'Umweltschutz im Alltag', ru:'Охрана природы в повседневной жизни'}, lessons:['sxUmwelt']},
  ],
});

/* ===================== COACH: Kapitel 1 – Konflikte, Mobbing, Zivilcourage ===================== */
Object.assign(COACH, {
  sxKonflikte: [
    {t:'say', ico:'🤝', de:`Streit gehört zum Leben. Hier lernst du, wie man ihn fair löst, woran man Mobbing erkennt und wie man mutig hilft, ohne sich selbst in Gefahr zu bringen.`,
                        ru:`Ссоры бывают у всех. Здесь ты узнаешь, как решать их честно, как распознать травлю (Mobbing) и как смело помочь, не подвергая себя опасности.`},
    {t:'flash', q:'Wichtige Wörter – weißt du, was sie bedeuten?', tr:{ru:'Важные слова – знаешь, что они значат?'}, cards:[
      ['Konflikt','Zwei Seiten wollen Verschiedenes.\nКонфликт: две стороны хотят разного.'],
      ['Ich-Botschaft','Ich sage, wie ICH mich fühle – ohne Vorwurf.\n«Я-сообщение»: говорю о своих чувствах, без упрёка.'],
      ['Kompromiss','Jeder gibt ein Stück nach.\nКомпромисс: каждый немного уступает.'],
      ['Streitschlichter','Ausgebildete Schüler, die beim Lösen helfen. Sie sind neutral.\nШкольные посредники: помогают мириться, они нейтральны.'],
      ['Mobbing','absichtlich + immer wieder + über längere Zeit\nТравля: намеренно + снова и снова + долго.'],
      ['Zivilcourage','nicht wegschauen, wenn jemandem Unrecht geschieht\nГражданское мужество: не отворачиваться от несправедливости.']]},
    {t:'sort', q:'Ich-Botschaft oder Du-Vorwurf?', tr:{ru:'«Я-сообщение» или упрёк «ты…»?'},
      cats:['Ich-Botschaft','Du-Vorwurf'], items:[
        ['„Ich ärgere mich, wenn mein Stift einfach weg ist."',0],
        ['„Du klaust immer alles!"',1],
        ['„Mich stört es, wenn es beim Arbeiten laut ist."',0],
        ['„Du bist echt der Schlimmste!"',1],
        ['„Ich wünsche mir, dass du mich erst fragst."',0],
        ['„Nie hörst du zu!"',1]]},
    {t:'order', q:'So löst man einen Streit fair. Bringe die Schritte in die richtige Reihenfolge.', tr:{ru:'Так честно решают спор. Расставь шаги по порядку.'},
      items:['tief durchatmen und ruhig werden','beide erzählen nacheinander, was passiert ist','jeder sagt mit einer Ich-Botschaft, was er sich wünscht','gemeinsam Ideen für eine Lösung sammeln','eine Lösung auswählen und fest abmachen']},
    {t:'mc', q:'Mila und Jon wollen in der Pause beide den einzigen Klassenball: Mila für Basketball, Jon für Fußball. Was ist ein Kompromiss?', tr:{ru:'Мила и Йон оба хотят на перемене единственный мяч класса: Мила для баскетбола, Йон для футбола. Что здесь будет компромиссом?'},
      opts:['In der ersten Pause Fußball, in der zweiten Basketball','Jon bekommt den Ball, weil er lauter ist','Der Ball wird weggeschlossen, keiner spielt','Mila gibt für immer nach'], a:0,
      hint:{de:'Bei einem Kompromiss bekommt jeder ein Stück – und jeder gibt ein Stück nach.', ru:'При компромиссе каждый что-то получает – и каждый немного уступает.'},
      why:{de:'Beide dürfen spielen, aber jeder verzichtet auf eine Pause. Das ist ein Kompromiss.', ru:'Играют оба, но каждый отказывается от одной перемены. Это и есть компромисс.'}},
    {t:'say', ico:'⚠️', de:`Mobbing ist mehr als Streit. Drei Merkmale gehören zusammen: Es geschieht ABSICHTLICH, IMMER WIEDER und über LÄNGERE ZEIT. Das Opfer kann sich allein nicht wehren.`,
                        ru:`Травля (Mobbing) – это больше, чем ссора. Три признака вместе: это делают НАМЕРЕННО (absichtlich), СНОВА И СНОВА (immer wieder) и ДОЛГОЕ ВРЕМЯ (über längere Zeit). Жертва не может защититься сама.`,
      ex:{de:'Einmal Streit um einen Platz = Konflikt. Jeden Tag ausgelacht und ausgeschlossen = Mobbing.', ru:'Один раз поссорились из-за места = конфликт. Каждый день высмеивают и не принимают = травля.'}},
    {t:'sort', q:'Normaler Streit oder Mobbing?', tr:{ru:'Обычная ссора или травля?'},
      cats:['Streit','Mobbing'], items:[
        ['Zwei Freundinnen zanken sich heute um die Sitzordnung.',0],
        ['Seit Wochen versteckt eine Gruppe jeden Tag Leos Mäppchen und lacht ihn aus.',1],
        ['Beim Fußball schreien sich zwei Spieler nach einem Foul an.',0],
        ['Im Klassenchat wird monatelang über dasselbe Mädchen gelästert.',1],
        ['Geschwister streiten einmal um die Fernbedienung.',0],
        ['Niemand darf mit Sara spielen – das hat die Clique seit Schulbeginn so beschlossen.',1]]},
    {t:'gap', q:'Setze die drei Merkmale von Mobbing ein.', tr:{ru:'Вставь три признака травли.'},
      s:'Mobbing geschieht {absichtlich}, immer {wieder} und über {längere} Zeit.', extra:['zufällig','kurze'],
      why:{de:'Erst alle drei Merkmale zusammen machen aus Ärgern Mobbing.', ru:'Только все три признака вместе превращают обиду в травлю.'}},
    {t:'mc', q:'Immer wenn Tim ausgelacht wird, lacht Ben laut mit. Angefangen hat er nie. Welche Rolle hat Ben?', tr:{ru:'Каждый раз, когда над Тимом смеются, Бен громко смеётся вместе со всеми. Сам он никогда не начинал. Какая у Бена роль?'},
      opts:['Mitläufer','Opfer','Helfer','Streitschlichter'], a:0,
      hint:{de:'Er fängt nicht an, aber er macht mit.', ru:'Он не начинает, но участвует.'},
      why:{de:'Wer mitlacht und mitmacht, ist ein Mitläufer. Er macht die Täter stärker.', ru:'Кто смеётся и участвует, тот «подпевала» (Mitläufer). Он делает обидчиков сильнее.'}},
    {t:'tf', q:'Wer bei Mobbing nur zuschaut und nichts tut, hilft damit ungewollt den Tätern.', tr:{ru:'Тот, кто при травле только смотрит и ничего не делает, невольно помогает обидчикам.'}, a:true,
      why:{de:'Täter fühlen sich bestätigt, wenn niemand etwas sagt. Schon ein „Hör auf!" oder Hilfe holen ändert viel.', ru:'Обидчики чувствуют поддержку, если все молчат. Даже «Перестань!» или позвать на помощь – уже многое меняет.'}},
    {t:'mc', q:'Im Bus nehmen zwei Größere einem Fünftklässler die Mütze weg und werfen sie hin und her. Du sitzt daneben. Was ist mutig UND klug?', tr:{ru:'В автобусе двое старших отобрали у пятиклассника шапку и перебрасывают её. Ты сидишь рядом. Что будет и смело, И разумно?'},
      opts:['Den Busfahrer ansprechen und andere Fahrgäste um Hilfe bitten','Dich allein mit beiden prügeln','Aus dem Fenster schauen','Ein Video machen und es herumschicken'], a:0,
      hint:{de:'Zivilcourage heißt helfen – aber ohne sich selbst in Gefahr zu bringen.', ru:'Гражданское мужество – это помочь, но не подвергать себя опасности.'},
      why:{de:'Erwachsene holen und andere zum Mithelfen ansprechen ist Zivilcourage. Prügeln bringt dich in Gefahr, Wegschauen hilft dem Opfer nicht.', ru:'Позвать взрослых и попросить других помочь – это гражданское мужество. Драка опасна для тебя, а отвернуться – значит не помочь жертве.'}},
    {t:'mc', q:'Welcher Fall ist „Hilfe holen" und NICHT „Petzen"?', tr:{ru:'Какой случай – это «позвать на помощь», а НЕ «ябедничать»?'},
      opts:['Du erzählst der Lehrerin, dass Nele seit Wochen bedroht wird.','Du meldest, dass Paul im Unterricht heimlich Kaugummi kaut, damit er Ärger bekommt.','Du verrätst, wer beim Diktat abgeschrieben hat, um dich zu rächen.'], a:0,
      hint:{de:'Frage dich: Will ich jemanden SCHÜTZEN oder jemandem SCHADEN?', ru:'Спроси себя: я хочу кого-то ЗАЩИТИТЬ или кому-то НАВРЕДИТЬ?'},
      why:{de:'Hilfe holen will jemanden schützen. Petzen will nur, dass ein anderer Ärger bekommt.', ru:'Позвать на помощь – значит защитить. Ябедничать – значит хотеть, чтобы другому попало.'}},
  ],
});

/* ===================== COACH: Kapitel 2 – Klassenregeln, Klassensprecher, Klassenrat ===================== */
Object.assign(COACH, {
  sxKlassenrat: [
    {t:'say', ico:'🏫', de:`In der Schule darfst du mitbestimmen. Du lernst, was gute Klassenregeln sind, wie eine Klassensprecherwahl abläuft und wie der Klassenrat und die Schülervertretung (SV) arbeiten.`,
                        ru:`В школе ты можешь участвовать в решениях. Ты узнаешь, какие правила класса хорошие, как проходят выборы старосты (Klassensprecher) и как работают совет класса (Klassenrat) и ученическое представительство (SV).`},
    {t:'sort', q:'Gute Klassenregeln sind kurz, klar und gelten für ALLE. Gute Regel oder nicht?', tr:{ru:'Хорошие правила класса короткие, понятные и действуют для ВСЕХ. Хорошее правило или нет?'},
      cats:['gute Regel','keine gute Regel'], items:[
        ['Wir melden uns, bevor wir sprechen.',0],
        ['Wir gehen freundlich miteinander um.',0],
        ['Nur die Mädchen müssen aufräumen.',1],
        ['Wir kommen pünktlich in den Unterricht.',0],
        ['Man könnte eventuell manchmal etwas leiser sein, wenn es geht.',1],
        ['Wer neu ist, darf nicht mitspielen.',1]]},
    {t:'reveal', title:{de:'So läuft eine Klassensprecherwahl', ru:'Как проходят выборы старосты'}, lines:[
      {de:'1. Die Klasse schlägt Kandidatinnen und Kandidaten vor.', ru:'1. Класс предлагает кандидатов.'},
      {de:'2. Die Vorgeschlagenen sagen, ob sie antreten, und stellen sich kurz vor.', ru:'2. Предложенные говорят, согласны ли участвовать, и коротко представляются.'},
      {de:'3. Jeder schreibt GEHEIM einen Namen auf den Stimmzettel.', ru:'3. Каждый ТАЙНО пишет одно имя на бумажке (Stimmzettel).'},
      {de:'4. Die Stimmen werden vor allen ausgezählt.', ru:'4. Голоса подсчитывают при всех.'},
      {de:'5. Wer die meisten Stimmen hat, wird gefragt: „Nimmst du die Wahl an?"', ru:'5. Того, у кого больше всего голосов, спрашивают: «Ты принимаешь избрание?»'}]},
    {t:'order', q:'Bringe die Schritte der Klassensprecherwahl in die richtige Reihenfolge.', tr:{ru:'Расставь шаги выборов старосты по порядку.'},
      items:['Kandidaten vorschlagen','Kandidaten stellen sich vor','geheim auf dem Stimmzettel wählen','Stimmen auszählen','die Gewählten nehmen die Wahl an']},
    () => { const n = ri(24,30), a = ri(11,14), b = ri(6,9), c = n-a-b;
      return {t:'num', q:`In der 5c geben ${n} Kinder ihre Stimme ab. Aylin bekommt ${a} Stimmen, Jonas ${b}. Alle anderen Stimmen sind für Mia. Wie viele Stimmen hat Mia?`,
        tr:{ru:`В 5c голосуют ${n} детей. Айлин получает ${a} голосов, Йонас ${b}. Все остальные голоса – за Мию. Сколько голосов у Мии?`}, a:c,
        hint:{de:'Ziehe die Stimmen von Aylin und Jonas von allen Stimmen ab.', ru:'Вычти голоса Айлин и Йонаса из общего числа.'},
        why:{de:`${n} − ${a} − ${b} = ${c}. Jede Stimme wird genau einmal gezählt.`, ru:`${n} − ${a} − ${b} = ${c}. Каждый голос считают ровно один раз.`}}; },
    {t:'tf', q:'Bei der Klassensprecherwahl zählt die Stimme der besten Schülerin doppelt.', tr:{ru:'На выборах старосты голос лучшей ученицы считается за два.'}, a:false,
      why:{de:'Jede Stimme zählt gleich viel – egal, von wem sie kommt. Das nennt man gleiche Wahl.', ru:'Каждый голос весит одинаково – неважно, чей он. Это называют равными выборами (gleiche Wahl).'}},
    {t:'sort', q:'Gehört das zu den Aufgaben der Klassensprecherin oder des Klassensprechers?', tr:{ru:'Входит ли это в задачи старосты класса?'},
      cats:['gehört dazu','gehört nicht dazu'], items:[
        ['Wünsche der Klasse an die Lehrer weitergeben',0],
        ['bei Streit vermitteln',0],
        ['der Klasse aus dem Schülerrat berichten',0],
        ['Noten geben',1],
        ['Strafen verteilen',1],
        ['auf die anderen aufpassen wie ein Chef',1]]},
    {t:'mc', q:'Die 5c wünscht sich einen Ausflug in den Kletterpark. Was macht die Klassensprecherin?', tr:{ru:'5c хочет поехать на экскурсию в верёвочный парк. Что делает староста?'},
      opts:['Sie trägt den Wunsch der Klassenlehrerin vor.','Sie bucht den Ausflug allein.','Sie bestimmt, dass nur ihre Freunde mitfahren.','Sie sagt nichts, weil sie selbst lieber ins Kino will.'], a:0,
      hint:{de:'Sie VERTRITT die Klasse – sie ist nicht die Chefin.', ru:'Она ПРЕДСТАВЛЯЕТ класс – она не начальница.'},
      why:{de:'Die Klassensprecherin gibt die Wünsche der Klasse weiter, auch wenn sie selbst etwas anderes möchte.', ru:'Староста передаёт пожелания класса, даже если сама хочет другого.'}},
    {t:'gap', q:'Rollen im Klassenrat', tr:{ru:'Роли в совете класса'},
      s:'Im Klassenrat führt die {Leitung} durch die Sitzung. Das {Protokoll} hält die Beschlüsse schriftlich fest.', extra:['Schulleitung','Zeugnis'],
      why:{de:'Leitung = führt durch die Sitzung. Protokoll = schreibt auf, was beschlossen wurde.', ru:'Leitung = ведёт заседание. Protokoll = записывает, что решили.'}},
    {t:'match', q:'Schülervertretung (SV) – was gehört zusammen?', tr:{ru:'Ученическое представительство (SV) – что к чему подходит?'},
      pairs:[['Schülerrat','alle Klassensprecher der Schule zusammen'],['Schülersprecher/in','spricht für alle Schüler der Schule'],['SV-Lehrer','Lehrkräfte, die die SV beraten'],['Schulkonferenz','Lehrer, Eltern und Schüler entscheiden gemeinsam']]},
    {t:'mc', q:'Der Klassenrat stimmt ab: 14 Kinder sind für den Zoo, 11 für das Kino. Paul wollte ins Kino. Was gilt?', tr:{ru:'Совет класса голосует: 14 детей за зоопарк, 11 за кино. Пауль хотел в кино. Что действует?'},
      opts:['Es geht in den Zoo – auch für Paul.','Paul darf allein ins Kino gehen.','Es wird so lange neu abgestimmt, bis Paul gewinnt.','Die 11 Kino-Kinder bleiben zu Hause.'], a:0,
      hint:{de:'Was hat die MEHRHEIT gewählt?', ru:'За что проголосовало БОЛЬШИНСТВО (Mehrheit)?'},
      why:{de:'14 ist mehr als 11: Die Mehrheit entscheidet. In einer Demokratie akzeptieren alle das Ergebnis, auch wer anders gestimmt hat.', ru:'14 больше, чем 11: решает большинство. В демократии все принимают результат, даже те, кто голосовал иначе.'}},
  ],
});

/* ===================== COACH: Kapitel 3 – Familie ===================== */
Object.assign(COACH, {
  sxFamilie: [
    {t:'say', ico:'👨‍👩‍👧', de:`Familien sehen ganz verschieden aus. Du lernst die Familienformen kennen, die Aufgaben einer Familie und wie man die Arbeit zu Hause fair verteilt.`,
                        ru:`Семьи бывают очень разными. Ты узнаешь формы семьи (Familienformen), задачи семьи и как честно делить домашние дела.`},
    {t:'flash', q:'Familienformen – was steckt dahinter?', tr:{ru:'Формы семьи – что за ними стоит?'}, cards:[
      ['Kernfamilie','Eltern mit ihrem Kind oder ihren Kindern\nРодители с ребёнком или детьми'],
      ['Ein-Eltern-Familie','Ein Elternteil erzieht allein (alleinerziehend).\nОдин родитель воспитывает детей сам.'],
      ['Patchworkfamilie','Eltern bringen Kinder aus früheren Partnerschaften mit.\nРодители приводят детей от прежних отношений.'],
      ['Großfamilie','mehrere Generationen unter einem Dach\nНесколько поколений под одной крышей'],
      ['Pflegefamilie','Ein Kind lebt bei Pflegeeltern, weil es bei den eigenen Eltern gerade nicht geht.\nРебёнок живёт у приёмных родителей.'],
      ['Regenbogenfamilie','Kinder mit zwei Müttern oder zwei Vätern\nДети с двумя мамами или двумя папами']]},
    {t:'mc', q:'Emre lebt mit seiner Mutter, ihrem neuen Mann und dessen Tochter zusammen. Welche Familienform ist das?', tr:{ru:'Эмре живёт с мамой, её новым мужем и его дочерью. Какая это форма семьи?'},
      opts:['Patchworkfamilie','Großfamilie','Ein-Eltern-Familie','Pflegefamilie'], a:0,
      hint:{de:'Hier kommen Kinder aus früheren Partnerschaften zusammen.', ru:'Здесь вместе живут дети от прежних отношений.'},
      why:{de:'Zwei Erwachsene bringen Kinder aus früheren Partnerschaften mit – wie ein Patchwork aus mehreren Teilen.', ru:'Двое взрослых приводят детей от прежних отношений – как лоскутное одеяло (Patchwork) из разных частей.'}},
    {t:'mc', q:'Bei Sofia wohnen Oma, Opa, die Eltern und drei Kinder in einem Haus. Wie nennt man das?', tr:{ru:'У Софии в одном доме живут бабушка, дедушка, родители и трое детей. Как это называется?'},
      opts:['Großfamilie','Kernfamilie','Regenbogenfamilie'], a:0,
      why:{de:'Drei Generationen leben unter einem Dach: Großeltern, Eltern und Kinder.', ru:'Три поколения под одной крышей: бабушка с дедушкой, родители и дети.'}},
    {t:'sort', q:'Familien haben drei große Aufgaben. Wozu gehört das Beispiel?', tr:{ru:'У семьи три большие задачи. К какой относится пример?'},
      cats:['Geborgenheit geben','versorgen','erziehen'], items:[
        ['trösten, wenn jemand traurig ist',0],
        ['zuhören und in den Arm nehmen',0],
        ['für Essen und Trinken sorgen',1],
        ['Wohnung und Kleidung bezahlen',1],
        ['Regeln erklären',2],
        ['zeigen, wie man höflich und ehrlich ist',2]]},
    {t:'say', ico:'🧹', de:`Im Haushalt gibt es viel Arbeit. FAIR ist: Alle helfen mit – so, wie es zu ihrem Alter und ihrer Zeit passt. Ein Rollenbild ist eine feste Vorstellung, was „typisch Mann" oder „typisch Frau" sei.`,
                        ru:`В доме много работы. ЧЕСТНО (fair) – когда помогают все, по возрасту и времени. Ролевой стереотип (Rollenbild) – это жёсткое представление о том, что «типично мужское» или «типично женское».`},
    {t:'sort', q:'Faire oder unfaire Aufgabenverteilung?', tr:{ru:'Честное или нечестное распределение дел?'},
      cats:['fair','unfair'], items:[
        ['Nach dem Essen räumen alle gemeinsam ab.',0],
        ['Mama macht alles allein, die anderen schauen fern.',1],
        ['Jeder hat eine Aufgabe, die zu seinem Alter passt.',0],
        ['Nur die Schwester muss helfen, der Bruder nie.',1],
        ['Die Aufgaben wechseln jede Woche.',0],
        ['Der Jüngste bekommt immer die schwerste Arbeit.',1]]},
    {t:'tf', q:'„Kochen ist Frauensache, Reparieren ist Männersache" – das ist ein Rollenbild und kein Gesetz.', tr:{ru:'«Готовить – женское дело, чинить – мужское» – это ролевой стереотип, а не закон.'}, a:true,
      why:{de:'Niemand muss etwas tun, nur weil er ein Junge oder ein Mädchen ist. Jede Familie kann ihre Arbeit selbst aufteilen.', ru:'Никто не обязан что-то делать только потому, что он мальчик или девочка. Каждая семья сама делит работу.'}},
    {t:'gap', q:'Früher und heute', tr:{ru:'Раньше и сегодня'},
      s:'Früher verdiente oft nur der {Vater} das Geld. Heute teilen sich viele Paare {Beruf} und {Hausarbeit}.', extra:['Urlaub','Lehrer'],
      why:{de:'Das alte Rollenbild hat sich geändert: Viele Eltern arbeiten beide und machen beide den Haushalt.', ru:'Старый стереотип изменился: во многих семьях работают оба родителя и оба ведут хозяйство.'}},
    {t:'order', q:'So läuft ein Familienrat ab. Bringe die Schritte in die richtige Reihenfolge.', tr:{ru:'Так проходит семейный совет. Расставь шаги по порядку.'},
      items:['alle setzen sich zusammen','das Problem wird genannt','jeder sagt seine Meinung','gemeinsam nach einer Lösung suchen','die Lösung aufschreiben und ausprobieren']},
    () => { const p = pick([3,4,5]), k = ri(2,4), n = p*k;
      return {t:'num', q:`Familie Kaya schreibt einen Wochenplan: ${n} Aufgaben, ${p} Personen. Jeder soll gleich viele Aufgaben bekommen. Wie viele sind das pro Person?`,
        tr:{ru:`Семья Кая составляет план на неделю: ${n} дел, ${p} человек. Каждый должен получить поровну. Сколько дел на одного?`}, a:k,
        hint:{de:'Teile die Aufgaben durch die Zahl der Personen.', ru:'Раздели дела на число людей.'},
        why:{de:`${n} : ${p} = ${k}. So hat niemand mehr Arbeit als die anderen.`, ru:`${n} : ${p} = ${k}. Так ни у кого нет больше работы, чем у других.`}}; },
    {t:'mc', q:'Lena (11) soll jeden Tag allein kochen, putzen und einkaufen. Ihr Bruder (13) muss nichts tun. Was ist der beste Weg?', tr:{ru:'Лена (11) должна каждый день одна готовить, убирать и ходить за покупками. Её брат (13) ничего не делает. Какой путь лучший?'},
      opts:['Im Familienrat besprechen und die Aufgaben nach Alter aufteilen','Lena macht einfach heimlich gar nichts mehr','Der Bruder bezahlt Lena dafür','Es bleibt so, weil Lena ein Mädchen ist'], a:0,
      hint:{de:'Wo darf jeder seine Meinung sagen und gemeinsam eine Lösung suchen?', ru:'Где каждый может высказаться и вместе искать решение?'},
      why:{de:'Im Familienrat darf jeder seine Meinung sagen. Fair ist, wenn alle nach Alter und Zeit mithelfen – nicht nur eine Person.', ru:'На семейном совете каждый может сказать своё мнение. Честно – когда помогают все, по возрасту и времени, а не один человек.'}},
  ],
});

/* ===================== COACH: Kapitel 4 – Kinderrechte ===================== */
Object.assign(COACH, {
  sxKinderrechte: [
    {t:'say', ico:'🧒', de:`Kinder haben eigene Rechte – überall auf der Welt. Du lernst, welche drei Gruppen von Kinderrechten es gibt, was ein Recht von einem Wunsch unterscheidet und wo Kinder Hilfe bekommen.`,
                        ru:`У детей есть свои права – во всём мире. Ты узнаешь три группы прав детей, чем право отличается от желания и где дети могут получить помощь.`},
    {t:'flash', q:'Begriffe zu den Kinderrechten', tr:{ru:'Понятия о правах детей'}, cards:[
      ['Vereinte Nationen (UN)','Zusammenschluss fast aller Staaten der Welt\nОрганизация Объединённых Наций – почти все государства мира'],
      ['Konvention','ein Vertrag zwischen vielen Staaten\nКонвенция: договор между многими государствами'],
      ['Schutzrechte','Schutz vor Gewalt, Ausbeutung, Krieg\nПрава на защиту: от насилия, эксплуатации, войны'],
      ['Förderrechte','Gesundheit, Bildung, Spiel und Freizeit\nПрава на развитие: здоровье, образование, игра и отдых'],
      ['Beteiligungsrechte','Meinung sagen, sich informieren, mitbestimmen\nПрава на участие: говорить мнение, получать информацию, участвовать в решениях'],
      ['UNICEF','das Kinderhilfswerk der UN\nДетский фонд ООН']]},
    {t:'gap', q:'Für wen gelten die Kinderrechte?', tr:{ru:'Для кого действуют права детей?'},
      s:'Die Kinderrechte gelten für alle Menschen unter {18} Jahren. Beschlossen haben sie die {Vereinten Nationen}.', extra:['12','Bundesländer'],
      why:{de:'Als Kind gilt jeder Mensch, der noch nicht 18 ist. Die UN haben die Kinderrechtskonvention 1989 beschlossen.', ru:'Ребёнком считается каждый, кому ещё нет 18. ООН приняла Конвенцию о правах ребёнка в 1989 году.'}},
    {t:'mc', q:'Amira sagt im Klassenrat offen, was sie an der Pausenregel stört – und man hört ihr zu. Welche Gruppe von Rechten ist das?', tr:{ru:'Амира на совете класса открыто говорит, что ей не нравится в правиле для перемен, – и её слушают. Какая это группа прав?'},
      opts:['Beteiligungsrecht','Schutzrecht','Förderrecht'], a:0,
      hint:{de:'Sie sagt ihre Meinung und bestimmt mit.', ru:'Она высказывает мнение и участвует в решении.'},
      why:{de:'Die eigene Meinung sagen und mitbestimmen dürfen – das sind Beteiligungsrechte.', ru:'Право высказывать мнение и участвовать в решениях – это права на участие (Beteiligungsrechte).'}},
    {t:'mc', q:'Ein Junge musste mit seiner Familie vor dem Krieg fliehen. In einem neuen Land bekommt er Sicherheit und ein Dach über dem Kopf. Welche Gruppe von Rechten ist das?', tr:{ru:'Мальчику с семьёй пришлось бежать от войны. В новой стране он получает безопасность и крышу над головой. Какая это группа прав?'},
      opts:['Schutzrecht','Beteiligungsrecht','Recht auf Taschengeld'], a:0,
      why:{de:'Schutz im Krieg und auf der Flucht gehört zu den Schutzrechten.', ru:'Защита на войне и в бегстве относится к правам на защиту (Schutzrechte).'}},
    {t:'sort', q:'Ein Recht ist kein Wunsch. Sortiere!', tr:{ru:'Право – это не желание. Рассортируй!'},
      cats:['Kinderrecht','nur ein Wunsch'], items:[
        ['zur Schule gehen',0],
        ['zum Arzt gehen, wenn man krank ist',0],
        ['die neueste Spielkonsole',1],
        ['jeden Tag Pizza',1],
        ['ohne Gewalt aufwachsen',0],
        ['Markenschuhe',1],
        ['Zeit zum Spielen haben',0],
        ['länger aufbleiben als die Eltern',1]]},
    {t:'mc', q:'Mitschüler nehmen heimlich Tims Tagebuch, lesen es und zeigen es herum. Welches Kinderrecht wird verletzt?', tr:{ru:'Одноклассники тайком берут дневник Тима, читают его и показывают другим. Какое право ребёнка нарушено?'},
      opts:['der Schutz der Privatsphäre','das Recht auf Bildung','das Recht auf Gesundheit'], a:0,
      hint:{de:'Ein Tagebuch ist etwas ganz Privates.', ru:'Дневник – это очень личное.'},
      why:{de:'Private Dinge wie Tagebuch, Briefe oder Nachrichten gehören nur dir. Das schützt das Recht auf Privatsphäre.', ru:'Личные вещи – дневник, письма, сообщения – принадлежат только тебе. Их защищает право на личную жизнь (Privatsphäre).'}},
    {t:'say', ico:'⚖️', de:`Zu Rechten gehören auch Pflichten. Wer selbst fair behandelt werden will, muss die Rechte der anderen achten. Dein Recht hört dort auf, wo das Recht eines anderen Kindes beginnt.`,
                        ru:`Вместе с правами есть и обязанности (Pflichten). Кто хочет, чтобы с ним поступали честно, должен уважать права других. Твоё право заканчивается там, где начинается право другого ребёнка.`},
    {t:'sort', q:'Recht oder Pflicht eines Kindes?', tr:{ru:'Право или обязанность ребёнка?'},
      cats:['Recht','Pflicht'], items:[
        ['vor Gewalt geschützt werden',0],
        ['seine Meinung sagen dürfen',0],
        ['Freizeit und Erholung haben',0],
        ['die Rechte der anderen achten',1],
        ['sich an die Klassenregeln halten',1],
        ['andere ausreden lassen',1]]},
    {t:'tf', q:'Die Kinderrechte gelten nur für Kinder, die in Deutschland geboren sind.', tr:{ru:'Права детей действуют только для детей, родившихся в Германии.'}, a:false,
      why:{de:'Alle Kinder haben die gleichen Rechte – egal, wo sie geboren sind, welche Sprache sie sprechen oder woran sie glauben.', ru:'У всех детей одинаковые права – неважно, где они родились, на каком языке говорят и во что верят.'}},
    {t:'mc', q:'Ein Kind wird zu Hause immer wieder geschlagen. Was stimmt?', tr:{ru:'Ребёнка дома снова и снова бьют. Что верно?'},
      opts:['Es darf sich Hilfe holen, zum Beispiel bei einer Lehrerin oder bei der Nummer gegen Kummer.','Es muss das aushalten, weil Eltern alles dürfen.','Es darf niemandem davon erzählen.'], a:0,
      hint:{de:'In Deutschland haben Kinder ein Recht auf gewaltfreie Erziehung.', ru:'В Германии у детей есть право на воспитание без насилия.'},
      why:{de:'Schlagen ist verboten. Hilfe holen ist richtig und mutig: bei Erwachsenen, denen man vertraut, oder kostenlos unter 116 111.', ru:'Бить детей запрещено. Позвать на помощь – правильно и смело: у взрослых, которым доверяешь, или бесплатно по номеру 116 111.'}},
    {t:'tf', q:'Weil Kinder ein Recht auf Freizeit haben, müssen sie nie Hausaufgaben machen.', tr:{ru:'Раз у детей есть право на свободное время, им никогда не нужно делать домашние задания.'}, a:false,
      why:{de:'Kinder haben ein Recht auf Freizeit UND ein Recht auf Bildung. Lernen gehört dazu – aber es muss auch Zeit zum Spielen bleiben.', ru:'У детей есть право на отдых И право на образование. Учёба – часть этого, но время на игру тоже должно оставаться.'}},
  ],
});

/* ===================== COACH: Kapitel 8 – Taschengeld, Bedürfnisse, Werbung ===================== */
Object.assign(COACH, {
  sxGeld: [
    {t:'say', ico:'💶', de:`Geld ist knapp: Jeden Euro kannst du nur einmal ausgeben. Du lernst, Bedürfnisse von Wünschen zu trennen, dein Taschengeld zu planen, zu sparen und Werbetricks zu durchschauen.`,
                        ru:`Денег всегда мало (knapp): каждый евро можно потратить только один раз. Ты научишься отличать потребности от желаний, планировать карманные деньги, копить и замечать уловки рекламы.`},
    {t:'sort', q:'Grundbedürfnis (lebensnotwendig) oder Wunsch?', tr:{ru:'Основная потребность (необходима для жизни) или желание?'},
      cats:['Grundbedürfnis','Wunsch'], items:[
        ['Trinkwasser',0],
        ['eine warme Jacke im Winter',0],
        ['ein Bett zum Schlafen',0],
        ['Brot',0],
        ['neue Kopfhörer',1],
        ['Sammelkarten',1],
        ['ein Tag im Freizeitpark',1],
        ['ein zweites Paar Fußballschuhe',1]]},
    {t:'mc', q:'„Geld ist knapp" – was bedeutet das für dich?', tr:{ru:'«Geld ist knapp» – что это значит для тебя?'},
      opts:['Ich kann jeden Euro nur einmal ausgeben und muss auswählen.','Geld gibt es nur in kleinen Scheinen.','Ich darf nie etwas kaufen.'], a:0,
      why:{de:'Weil das Geld nicht für alle Wünsche reicht, muss man entscheiden, was am wichtigsten ist.', ru:'Денег не хватает на все желания, поэтому приходится решать, что важнее всего.'}},
    {t:'reveal', title:{de:'Lenas Taschengeldplan für einen Monat', ru:'План карманных денег Лены на месяц'}, lines:[
      {de:'EINNAHMEN: Lena bekommt 5 € Taschengeld pro Woche. 4 Wochen → 4 · 5 € = 20 €.', ru:'ДОХОДЫ (Einnahmen): Лена получает 5 € в неделю. 4 недели → 4 · 5 € = 20 €.'},
      {de:'AUSGABEN: Zeitschrift 6 €, Eis 3 €, Geschenk für Opa 4 € → zusammen 13 €.', ru:'РАСХОДЫ (Ausgaben): журнал 6 €, мороженое 3 €, подарок дедушке 4 € → вместе 13 €.'},
      {de:'REST: Einnahmen − Ausgaben = 20 € − 13 € = 7 €.', ru:'ОСТАТОК: доходы − расходы = 20 € − 13 € = 7 €.'},
      {de:'Die 7 € legt Lena in die Spardose – für ihr Sparziel.', ru:'Эти 7 € Лена кладёт в копилку – на свою цель (Sparziel).'}]},
    () => { const w = pick([3,4,5,6]), a = ri(3,5), b = ri(2,4), e = 4*w, r = e-a-b;
      return {t:'num', q:`Malik bekommt ${w} € Taschengeld pro Woche. In 4 Wochen gibt er ${a} € für Sticker und ${b} € für ein Getränk aus. Wie viel Euro hat er am Ende übrig?`,
        tr:{ru:`Малик получает ${w} € в неделю. За 4 недели он тратит ${a} € на наклейки и ${b} € на напиток. Сколько евро у него останется?`}, a:r, unit:'€',
        hint:{de:'Rechne zuerst die Einnahmen für 4 Wochen aus. Dann ziehe die Ausgaben ab.', ru:'Сначала посчитай доходы за 4 недели. Потом вычти расходы.'},
        why:{de:`Einnahmen: 4 · ${w} € = ${e} €. Ausgaben: ${a} € + ${b} € = ${a+b} €. Rest: ${e} € − ${a+b} € = ${r} €.`, ru:`Доходы: 4 · ${w} € = ${e} €. Расходы: ${a} € + ${b} € = ${a+b} €. Остаток: ${e} € − ${a+b} € = ${r} €.`}}; },
    () => { const s = pick([2,3,4,6]), k = ri(5,9), z = s*k;
      return {t:'num', q:`Dein Sparziel kostet ${z} €. Du legst jede Woche ${s} € zurück. Nach wie vielen Wochen hast du das Geld zusammen?`,
        tr:{ru:`Твоя цель стоит ${z} €. Каждую неделю ты откладываешь ${s} €. Через сколько недель накопишь?`}, a:k,
        hint:{de:'Teile das Sparziel durch den Betrag pro Woche.', ru:'Раздели цель на сумму в неделю.'},
        why:{de:`${z} : ${s} = ${k}. Nach ${k} Wochen ist das Ziel erreicht.`, ru:`${z} : ${s} = ${k}. Через ${k} недель цель достигнута.`}}; },
    {t:'gap', q:'Die Geld-Formel', tr:{ru:'Формула денег'},
      s:'{Einnahmen} minus {Ausgaben} ergibt den Rest. Wer sich Geld leiht, hat {Schulden}.', extra:['Geschenke','Preise'],
      why:{de:'Einnahmen = was du bekommst. Ausgaben = was du bezahlst. Geliehenes Geld muss man zurückzahlen.', ru:'Einnahmen = то, что ты получаешь. Ausgaben = то, что ты платишь. Взятое в долг (Schulden) надо вернуть.'}},
    {t:'match', q:'Werbetricks – welcher Trick passt zu welchem Beispiel?', tr:{ru:'Уловки рекламы – какая уловка подходит к какому примеру?'},
      pairs:[['Star oder Influencer','„Mein Lieblingsspieler trägt genau diese Schuhe!"'],['Zeitdruck','„Angebot endet in 2 Stunden!"'],['Platz an der Kasse','Schokoriegel genau auf Augenhöhe von Kindern'],['Ohrwurm','ein lustiges Lied, das im Kopf bleibt']]},
    {t:'tf', q:'Werbung zeigt meistens nur die Vorteile eines Produkts.', tr:{ru:'Реклама обычно показывает только плюсы товара.'}, a:true,
      why:{de:'Werbung will verkaufen. Nachteile wie „geht schnell kaputt" oder „ist teuer" erzählt sie nicht.', ru:'Реклама хочет продать. О минусах – «быстро ломается» или «дорого» – она не рассказывает.'}},
    {t:'mc', q:'Lena sieht ein Video: Ihre Lieblings-Influencerin zeigt eine Trinkflasche für 25 €. Lena hat schon eine Flasche. Welche Frage sollte sie sich ZUERST stellen?', tr:{ru:'Лена смотрит видео: любимая блогерша показывает бутылку для воды за 25 €. У Лены уже есть бутылка. Какой вопрос ей стоит задать себе СНАЧАЛА?'},
      opts:['Brauche ich das wirklich?','In welcher Farbe sieht sie am besten aus?','Wie schnell kann sie geliefert werden?'], a:0,
      hint:{de:'Denk an die drei Fragen vor dem Kauf.', ru:'Вспомни три вопроса перед покупкой.'},
      why:{de:'Vor jedem Kauf: Brauche ich das wirklich? Gibt es das günstiger? Reicht mein Geld? Lena hat schon eine Flasche.', ru:'Перед каждой покупкой: мне это правда нужно? Есть ли дешевле? Хватит ли денег? У Лены бутылка уже есть.'}},
    {t:'mc', q:'Tom hat 12 € gespart. Die Kopfhörer, die er möchte, kosten 20 €. Ein Freund will ihm 8 € leihen. Was passt zur Regel „besser sparen als leihen"?', tr:{ru:'Том накопил 12 €. Наушники, которые он хочет, стоят 20 €. Друг готов одолжить ему 8 €. Что подходит к правилу «лучше копить, чем занимать»?'},
      opts:['Noch ein paar Wochen sparen und dann kaufen','Die 8 € leihen und sofort kaufen','Die 12 € schnell für etwas anderes ausgeben'], a:0,
      why:{de:'Mit geliehenem Geld hätte Tom Schulden und müsste die 8 € später von seinem Taschengeld zurückzahlen. Wer spart, kauft ohne Schulden.', ru:'С чужими деньгами у Тома был бы долг, и 8 € пришлось бы отдавать из карманных денег. Кто копит, покупает без долгов.'}},
  ],
});

/* ===================== COACH: Kapitel 10 – Umweltschutz, Mülltrennung, Nachhaltigkeit ===================== */
Object.assign(COACH, {
  sxUmwelt: [
    {t:'say', ico:'♻️', de:`In Müll stecken wertvolle Rohstoffe. Du lernst, was in welche Tonne gehört, warum Vermeiden besser ist als Recyceln und was „nachhaltig" bedeutet.`,
                        ru:`В мусоре есть ценное сырьё (Rohstoffe). Ты узнаешь, что в какой бак бросать, почему лучше не создавать мусор, чем перерабатывать, и что значит «nachhaltig» (устойчиво).`},
    {t:'flash', q:'Die Tonnen – was kommt hinein?', tr:{ru:'Баки – что в них бросают?'}, cards:[
      ['Blaue Tonne','Papier und Pappe\nБумага и картон'],
      ['Gelbe Tonne / Gelber Sack','leere Verpackungen aus Kunststoff, Metall, Verbundstoff\nПустые упаковки из пластика, металла, комбинированных материалов'],
      ['Biotonne','Obst- und Gemüsereste, Gartenabfälle\nОстатки фруктов и овощей, садовые отходы'],
      ['Restmüll','was übrig bleibt und nicht verwertet werden kann\nВсё, что осталось и не перерабатывается'],
      ['Altglas-Container','Glasflaschen und Gläser, nach Farben sortiert\nСтеклянные бутылки и банки, по цветам'],
      ['Sondermüll','Batterien, Farben, Elektrogeräte → Sammelstelle\nБатарейки, краски, электроприборы → пункт приёма']]},
    {t:'sort', q:'In welche Tonne gehört das?', tr:{ru:'В какой бак это бросить?'},
      cats:['Blau (Papier)','Gelb (Verpackung)','Bio','Restmüll'], items:[
        ['Pappkarton',0],
        ['vollgeschriebenes Schulheft',0],
        ['leere Konservendose',1],
        ['leere Chipstüte',1],
        ['Bananenschale',2],
        ['welke Blumen',2],
        ['benutzte Windel',3],
        ['kaputter Kugelschreiber',3]]},
    {t:'mc', q:'Dein altes Handy ist kaputt. Wohin damit?', tr:{ru:'Твой старый телефон сломался. Куда его деть?'},
      opts:['zur Sammelstelle (Wertstoffhof)','in den Restmüll','in die Gelbe Tonne','in die Blaue Tonne'], a:0,
      hint:{de:'Ein Handy ist ein Elektrogerät mit einem Akku.', ru:'Телефон – это электроприбор с аккумулятором.'},
      why:{de:'Elektrogeräte und Akkus sind Sondermüll. Sie enthalten wertvolle und auch gefährliche Stoffe und gehören nie in eine Tonne.', ru:'Электроприборы и аккумуляторы – это опасные отходы (Sondermüll). В них есть ценные и вредные вещества, в бак их бросать нельзя.'}},
    {t:'say', ico:'🥇', de:`Die Reihenfolge heißt: 1. VERMEIDEN – 2. WIEDERVERWENDEN – 3. VERWERTEN (recyceln). Der beste Müll ist der, der gar nicht erst entsteht.`,
                        ru:`Порядок такой: 1. ИЗБЕГАТЬ (vermeiden) – 2. ИСПОЛЬЗОВАТЬ СНОВА (wiederverwenden) – 3. ПЕРЕРАБАТЫВАТЬ (verwerten). Лучший мусор – тот, который вообще не появился.`},
    {t:'sort', q:'Vermeiden, wiederverwenden oder verwerten?', tr:{ru:'Избегать, использовать снова или перерабатывать?'},
      cats:['vermeiden','wiederverwenden','verwerten (recyceln)'], items:[
        ['Leitungswasser trinken statt Einwegflaschen kaufen',0],
        ['Obst ohne Plastikverpackung kaufen',0],
        ['ein altes Fahrrad reparieren und weiterfahren',1],
        ['zu klein gewordene Kleidung weitergeben',1],
        ['aus Altpapier wird neues Papier gemacht',2],
        ['alte Dosen werden zu neuem Metall eingeschmolzen',2]]},
    {t:'tf', q:'Für Pfandflaschen bekommst du Geld zurück, wenn du sie ins Geschäft zurückbringst.', tr:{ru:'За залоговые бутылки (Pfandflaschen) возвращают деньги, если принести их обратно в магазин.'}, a:true,
      why:{de:'Das Pfand hast du beim Kauf mitbezahlt. Bringst du die Flasche zurück, bekommst du es wieder – und die Flasche landet nicht im Müll.', ru:'Залог (Pfand) ты заплатил при покупке. Вернёшь бутылку – получишь его обратно, и бутылка не попадёт в мусор.'}},
    {t:'gap', q:'Was heißt Nachhaltigkeit?', tr:{ru:'Что значит Nachhaltigkeit (устойчивость)?'},
      s:'Nachhaltig leben heißt: Auch die Menschen {nach} uns sollen noch genug Wasser, Wälder und {Rohstoffe} haben.', extra:['vor','Müll'],
      why:{de:'Wir sollen nicht mehr verbrauchen, als wieder nachwachsen oder sich erholen kann.', ru:'Мы не должны тратить больше, чем может вырасти или восстановиться.'}},
    {t:'mc', q:'In einem Wald wachsen jedes Jahr etwa 100 Bäume nach. Was ist nachhaltig?', tr:{ru:'В лесу каждый год вырастает около 100 новых деревьев. Что будет устойчивым (nachhaltig)?'},
      opts:['höchstens 100 Bäume im Jahr fällen','jedes Jahr 300 Bäume fällen','alle Bäume auf einmal fällen und verkaufen'], a:0,
      hint:{de:'Das Wort kommt aus der Forstwirtschaft: nur so viel nehmen, wie nachwächst.', ru:'Слово пришло из лесного хозяйства: брать столько, сколько вырастает.'},
      why:{de:'Wer nur so viele Bäume fällt, wie nachwachsen, hat auch in 50 Jahren noch einen Wald.', ru:'Если рубить столько деревьев, сколько вырастает, лес будет и через 50 лет.'}},
    {t:'match', q:'Was kannst du selbst tun? Verbinde Ziel und Beispiel.', tr:{ru:'Что можешь сделать ты сам? Соедини цель и пример.'},
      pairs:[['Strom sparen','Licht ausschalten, wenn niemand im Zimmer ist'],['Wasser sparen','beim Zähneputzen den Hahn zudrehen'],['Müll vermeiden','Brotdose und Trinkflasche benutzen'],['Luft schonen','kurze Wege mit dem Rad fahren']]},
    {t:'mc', q:'Die 5c plant ein Klassenfest. Welcher Plan macht am wenigsten Müll?', tr:{ru:'5c планирует классный праздник. Какой план даст меньше всего мусора?'},
      opts:['Jeder bringt Teller und Becher von zu Hause mit, Getränke gibt es in Mehrwegflaschen.','Pappteller, Plastikbecher und Getränke in kleinen Einwegflaschen','Alles einzeln in Alufolie verpackt'], a:0,
      hint:{de:'Was kann man nach dem Fest spülen und wieder benutzen?', ru:'Что после праздника можно помыть и использовать снова?'},
      why:{de:'Eigenes Geschirr und Mehrwegflaschen werden gespült und wieder benutzt. So entsteht fast kein Abfall – Vermeiden ist die beste Lösung.', ru:'Свою посуду и многоразовые бутылки моют и используют снова. Мусора почти нет – избегать его лучше всего.'}},
  ],
});

/* ===================== COACH: Kapitel 5 – Medien, Nachrichten, Fake News ===================== */
Object.assign(COACH, {
  sxMedien: [
    {t:'say', ico:'📰', de:`Medien bringen Informationen zu vielen Menschen. Du lernst, welche Medien es gibt, wie man eine Nachricht von einer Meinung unterscheidet und wie man Fake News erkennt.`,
                        ru:`СМИ (Medien) доносят информацию до многих людей. Ты узнаешь, какие бывают СМИ, как отличить новость от мнения и как распознать фейки (Fake News).`},
    {t:'sort', q:'Welche Art von Medium ist das?', tr:{ru:'Какой это вид СМИ?'},
      cats:['Printmedium','Rundfunk','Internet'], items:[
        ['Tageszeitung aus Papier',0],
        ['Zeitschrift am Kiosk',0],
        ['Radiosender',1],
        ['Nachrichten im Fernsehen',1],
        ['Video-Plattform',2],
        ['soziales Netzwerk',2]]},
    {t:'match', q:'Medien haben mehrere Aufgaben. Welches Beispiel passt?', tr:{ru:'У СМИ несколько задач. Какой пример подходит?'},
      pairs:[['informieren','Nachrichtensendung am Abend'],['unterhalten','lustige Quizshow'],['bilden','Wissenssendung über Vulkane'],['kontrollieren','Reporter decken auf, dass Geld verschwendet wurde']]},
    {t:'tf', q:'Pressefreiheit bedeutet auch: Zeitungen dürfen die Regierung kritisieren.', tr:{ru:'Свобода прессы означает и то, что газеты могут критиковать правительство.'}, a:true,
      why:{de:'Der Staat darf Journalisten nicht vorschreiben, was sie berichten. So können Medien den Mächtigen auf die Finger schauen.', ru:'Государство не может указывать журналистам, о чём писать. Поэтому СМИ могут следить за теми, у кого власть.'}},
    {t:'say', ico:'🔎', de:`Eine NACHRICHT berichtet sachlich, was passiert ist. Sie beantwortet die W-Fragen: Wer? Was? Wann? Wo? Wie? Warum? Ein KOMMENTAR sagt, was jemand darüber DENKT – das ist eine Meinung.`,
                        ru:`НОВОСТЬ (Nachricht) по-деловому сообщает, что произошло. Она отвечает на W-вопросы: кто? что? когда? где? как? почему? КОММЕНТАРИЙ (Kommentar) говорит, что кто-то об этом ДУМАЕТ, – это мнение.`},
    {t:'sort', q:'Tatsache (kann man nachprüfen) oder Meinung?', tr:{ru:'Факт (можно проверить) или мнение?'},
      cats:['Tatsache','Meinung'], items:[
        ['Die Bücherei öffnet um 10 Uhr.',0],
        ['Der neue Spielplatz ist langweilig.',1],
        ['Das Konzert begann um 19 Uhr.',0],
        ['Die Trainerin hätte anders aufstellen sollen.',1],
        ['Die Brücke ist 120 Meter lang.',0],
        ['Dieses Lied ist das beste des Jahres.',1]]},
    {t:'mc', q:'„Am Samstag gewann die Handball-Jugend in Paderborn das Turnier." Welche W-Frage beantwortet „am Samstag"?', tr:{ru:'«В субботу юношеская команда по гандболу выиграла турнир в Падерборне». На какой W-вопрос отвечает «am Samstag»?'},
      opts:['Wann?','Wo?','Wer?','Warum?'], a:0,
      why:{de:'„Am Samstag" nennt den Zeitpunkt – also: Wann? „In Paderborn" wäre: Wo?', ru:'«Am Samstag» называет время – значит, Wann? (когда?). «In Paderborn» – это Wo? (где?).'}},
    {t:'match', q:'Der Fake-News-Check: Welche Frage gehört zu welchem Prüfpunkt?', tr:{ru:'Проверка на фейк: какой вопрос к какому пункту относится?'},
      pairs:[['Quelle','Wer hat das veröffentlicht?'],['Vergleich','Berichten auch andere seriöse Medien darüber?'],['Datum','Ist die Meldung aktuell?'],['Sprache','Stehen dort viele !!! und GROSSBUCHSTABEN?'],['Bild','Passt das Foto wirklich dazu?']]},
    {t:'sort', q:'Warnzeichen für Fake News oder gutes Zeichen?', tr:{ru:'Тревожный знак фейка или хороший знак?'},
      cats:['Warnzeichen','gutes Zeichen'], items:[
        ['Die Seite hat kein Impressum.',0],
        ['Überschrift: „SCHOCK!!! Das glaubst du NIE!"',0],
        ['Mehrere bekannte Medien berichten dasselbe.',1],
        ['Autorin und Datum sind genannt.',1],
        ['„Teile das sofort, bevor es gelöscht wird!"',0],
        ['Die Quelle ist angegeben und lässt sich nachprüfen.',1]]},
    {t:'tf', q:'Ein Kommentar in der Zeitung muss neutral sein und darf keine Meinung enthalten.', tr:{ru:'Комментарий в газете должен быть нейтральным и не может содержать мнение.'}, a:false,
      why:{de:'Genau umgekehrt: Im Kommentar steht eine Meinung. Sachlich und neutral ist die Nachricht.', ru:'Как раз наоборот: в комментарии – мнение. По-деловому и нейтрально пишут новость (Nachricht).'}},
    {t:'mc', q:'Im Klassenchat steht: „Morgen fällt die Schule aus – schnell weiterleiten!!!" Ein Absender wird nicht genannt. Was tust du?', tr:{ru:'В чате класса написано: «Завтра школы не будет – быстро перешли дальше!!!» Отправитель не указан. Что ты сделаешь?'},
      opts:['Auf der Schul-Homepage nachsehen oder eine Lehrkraft fragen','Sofort an alle Kontakte weiterleiten','Morgen einfach zu Hause bleiben'], a:0,
      hint:{de:'Erst prüfen, dann teilen: Wo steht die echte Information der Schule?', ru:'Сначала проверь, потом делись: где настоящая информация от школы?'},
      why:{de:'Keine Quelle, Zeitdruck und viele Ausrufezeichen sind Warnzeichen. Die Schule selbst ist die sichere Quelle.', ru:'Нет источника, спешка и много восклицательных знаков – тревожные знаки. Надёжный источник – сама школа.'}},
    {t:'mc', q:'Ein Foto zeigt angeblich einen Hai auf einer überfluteten Autobahn in Deutschland. Was ist die klügste Frage?', tr:{ru:'На фото якобы акула на затопленном автобане в Германии. Какой вопрос самый разумный?'},
      opts:['Ist das Bild echt – oder alt, gefälscht oder von einer KI gemacht?','Wie viele Likes hat das Bild?','Wer hat es mir geschickt – ein Freund?'], a:0,
      why:{de:'Ein Foto ist kein Beweis. Bilder können aus einem anderen Jahr stammen, bearbeitet oder von einer KI erzeugt sein. Likes sagen nichts über die Wahrheit.', ru:'Фото – не доказательство. Снимок может быть из другого года, обработан или создан ИИ. Лайки ничего не говорят о правде.'}},
  ],
});

/* ===================== COACH: Kapitel 6 – Demokratie in der Gemeinde ===================== */
Object.assign(COACH, {
  sxGemeinde: [
    {t:'say', ico:'🏛️', de:`Deine Stadt oder dein Dorf ist eine Gemeinde. Du lernst, welche Aufgaben sie hat, wer dort entscheidet, woher das Geld kommt und wie auch Kinder mitreden können.`,
                        ru:`Твой город или деревня – это община (Gemeinde). Ты узнаешь, какие у неё задачи, кто там решает, откуда берутся деньги и как участвовать могут даже дети.`},
    {t:'gap', q:'Von klein nach groß', tr:{ru:'От малого к большому'},
      s:'Die Stadt Paderborn ist eine {Gemeinde}. Sie gehört zum {Kreis} Paderborn und zum {Bundesland} Nordrhein-Westfalen.', extra:['Kontinent','Stadtteil'],
      why:{de:'Die Reihenfolge ist: Gemeinde → Kreis → Bundesland → Bund (Deutschland).', ru:'Порядок такой: община (Gemeinde) → район (Kreis) → федеральная земля (Bundesland) → федерация (Bund).'}},
    {t:'sort', q:'Pflichtaufgabe (muss die Gemeinde erledigen) oder freiwillige Aufgabe (wenn Geld da ist)?', tr:{ru:'Обязательная задача (община должна её выполнять) или добровольная (если есть деньги)?'},
      cats:['Pflichtaufgabe','freiwillige Aufgabe'], items:[
        ['Feuerwehr',0],
        ['Wasser und Abwasser',0],
        ['Schulgebäude bauen und pflegen',0],
        ['Gemeindestraßen',0],
        ['Schwimmbad',1],
        ['Jugendtreff',1],
        ['Theater',1],
        ['Sportplatz',1]]},
    {t:'say', ico:'🗳️', de:`Merke: Der RAT beschließt – die VERWALTUNG mit der Bürgermeisterin oder dem Bürgermeister führt aus. Beide werden bei der Kommunalwahl direkt von den Bürgern gewählt, in NRW alle 5 Jahre.`,
                        ru:`Запомни: СОВЕТ (Rat) принимает решения – АДМИНИСТРАЦИЯ (Verwaltung) с бургомистром их выполняет. Обоих жители выбирают напрямую на коммунальных выборах (Kommunalwahl), в NRW каждые 5 лет.`},
    {t:'sort', q:'Wer macht das?', tr:{ru:'Кто это делает?'},
      cats:['der Rat','Bürgermeister/in und Verwaltung'], items:[
        ['berät über einen neuen Radweg und stimmt ab',0],
        ['beschließt, ob ein Spielplatz gebaut wird',0],
        ['leitet das Rathaus',1],
        ['führt die Beschlüsse aus',1],
        ['vertritt die Stadt bei einem Festakt',1],
        ['legt fest, wofür das Geld der Stadt ausgegeben wird',0]]},
    {t:'num', q:'In NRW war im Jahr 2025 Kommunalwahl. In welchem Jahr ist regulär die nächste?', tr:{ru:'В NRW коммунальные выборы были в 2025 году. В каком году по правилам следующие?'}, a:2030,
      hint:{de:'Gewählt wird alle 5 Jahre.', ru:'Выборы проходят каждые 5 лет.'},
      why:{de:'2025 + 5 = 2030. Rat und Bürgermeister werden in NRW für 5 Jahre gewählt.', ru:'2025 + 5 = 2030. Совет и бургомистра в NRW выбирают на 5 лет.'}},
    {t:'mc', q:'Wer wählt den Rat und die Bürgermeisterin oder den Bürgermeister?', tr:{ru:'Кто выбирает совет и бургомистра?'},
      opts:['die Bürgerinnen und Bürger der Gemeinde','die Landesregierung in Düsseldorf','die Mitarbeiter im Rathaus','die Lehrerinnen und Lehrer der Stadt'], a:0,
      why:{de:'Bei der Kommunalwahl wählen die Bürger selbst – direkt. In NRW darf man dabei ab 16 Jahren wählen.', ru:'На коммунальных выборах жители выбирают сами – напрямую. В NRW голосовать можно с 16 лет.'}},
    {t:'match', q:'Woher bekommt die Gemeinde ihr Geld? Verbinde.', tr:{ru:'Откуда община берёт деньги? Соедини.'},
      pairs:[['Steuern','zum Beispiel die Gewerbesteuer von Firmen'],['Gebühren','Geld für eine bestimmte Leistung, zum Beispiel die Müllabfuhr'],['Zuweisungen','Geld vom Land und vom Bund']]},
    {t:'mc', q:'Mia (11) und ihre Freunde wünschen sich einen Zebrastreifen vor der Schule. Wählen dürfen sie noch nicht. Was können sie tun?', tr:{ru:'Мия (11) и её друзья хотят пешеходный переход перед школой. Голосовать им ещё нельзя. Что они могут сделать?'},
      opts:['Unterschriften sammeln und einen Brief an die Bürgermeisterin schreiben','Nichts – Kinder dürfen sich nicht einmischen','Selbst Streifen auf die Straße malen'], a:0,
      hint:{de:'Mitbestimmen geht auch ohne Wahlrecht.', ru:'Участвовать можно и без права голоса.'},
      why:{de:'Brief, Antrag, Unterschriften oder das Kinder- und Jugendparlament: So können auch Kinder ihre Wünsche ins Rathaus bringen.', ru:'Письмо, заявка, сбор подписей или детский и молодёжный парламент – так и дети могут донести свои пожелания до ратуши.'}},
    {t:'order', q:'Vom Wunsch zum neuen Spielplatz – bringe die Schritte in die richtige Reihenfolge.', tr:{ru:'От желания до новой детской площадки – расставь шаги по порядку.'},
      items:['Kinder sammeln Unterschriften für einen Spielplatz','sie übergeben ihren Antrag im Rathaus','der Rat berät und stimmt ab','die Verwaltung plant und lässt bauen','der Spielplatz wird eröffnet']},
    {t:'tf', q:'Wer noch nicht wählen darf, kann in seiner Gemeinde gar nichts bewirken.', tr:{ru:'Тот, кому ещё нельзя голосовать, не может ничего изменить в своей общине.'}, a:false,
      why:{de:'Auch ohne Wahlrecht kann man Briefe schreiben, Unterschriften sammeln oder im Kinder- und Jugendparlament mitmachen.', ru:'И без права голоса можно писать письма, собирать подписи или участвовать в детском и молодёжном парламенте.'}},
    {t:'mc', q:'Der Rat hat in diesem Jahr nur Geld für EIN Projekt: das undichte Dach der Grundschule reparieren oder ein neues Freilichtkino bauen. Was muss die Gemeinde zuerst erledigen?', tr:{ru:'У совета в этом году есть деньги только на ОДИН проект: починить протекающую крышу начальной школы или построить новый летний кинотеатр. Что община должна сделать в первую очередь?'},
      opts:['das Schuldach – Schulgebäude sind eine Pflichtaufgabe','das Freilichtkino – es macht mehr Spaß','keines von beiden'], a:0,
      hint:{de:'Was ist Pflichtaufgabe, was ist freiwillig?', ru:'Что обязательная задача, а что добровольная?'},
      why:{de:'Pflichtaufgaben wie Schulgebäude MUSS die Gemeinde erledigen. Freiwillige Aufgaben wie ein Kino kommen erst dran, wenn noch Geld übrig ist.', ru:'Обязательные задачи, например школьные здания, община ДОЛЖНА выполнять. Добровольные, например кинотеатр, – только если остаются деньги.'}},
  ],
});

/* =====================================================================================================
   NEW LESSON · Kapitel 7 – Grundlagen des Wirtschaftens: Bedürfnisse, Güter, knappe Mittel
   ===================================================================================================== */
Object.assign(HELP, {
tmGueter:{
de:`🧺 Wirtschaften – Bedürfnisse, Güter und knappe Mittel
• Ein BEDÜRFNIS ist das Gefühl, dass dir etwas fehlt (Hunger, Durst, Langeweile). Drei Stufen:
  – EXISTENZBEDÜRFNISSE (zum Überleben): Essen, Trinken, Kleidung, Wohnung
  – KULTURBEDÜRFNISSE (machen das Leben reicher): Bücher, Musik, Sport, Kino
  – LUXUSBEDÜRFNISSE (teuer und nicht nötig): Goldschmuck, eine Jacht
• Aus dem Bedürfnis wird BEDARF, wenn du das Geld dafür hast. Gehst du los und willst wirklich kaufen, entsteht NACHFRAGE.
• GÜTER sind alle Mittel, die Bedürfnisse stillen.
  – FREIE Güter gibt es reichlich und umsonst: Luft, Sonnenlicht, Wind.
  – WIRTSCHAFTLICHE Güter sind knapp, müssen hergestellt werden und kosten Geld.
  – SACHGÜTER kann man anfassen (Brot, Fahrrad). DIENSTLEISTUNGEN sind Arbeiten für andere (Haare schneiden, Busfahrt, Arztbesuch).
  – KONSUMGÜTER benutzt man privat (dein Fahrrad). PRODUKTIONSGÜTER braucht ein Betrieb zum Herstellen (der Ofen der Bäckerei).
• KNAPPHEIT: Die Wünsche sind unbegrenzt – Geld, Zeit und Rohstoffe sind es nicht. Darum müssen alle WIRTSCHAFTEN: überlegen, vergleichen, auswählen.
• Das WIRTSCHAFTLICHE PRINZIP hat zwei Wege:
  – SPARPRINZIP (Minimalprinzip): Das Ziel steht fest → möglichst WENIG dafür ausgeben. „Genau dieser Ball – wo ist er am günstigsten?"
  – MAXIMALPRINZIP: Das Geld steht fest → möglichst VIEL dafür bekommen. „Ich habe 10 € – wie viele Hefte bekomme ich dafür?"
⚠️ Typischer Fehler: Dienstleistungen vergessen. Auch eine Busfahrt ist ein Gut!
💡 Merke: Bedürfnis → Bedarf → Nachfrage.`,
ru:`🧺 Хозяйствование – потребности, блага и ограниченные средства
• ПОТРЕБНОСТЬ (Bedürfnis) – это чувство, что тебе чего-то не хватает (голод, жажда, скука). Три ступени:
  – ЖИЗНЕННО НЕОБХОДИМЫЕ (Existenzbedürfnisse): еда, питьё, одежда, жильё
  – КУЛЬТУРНЫЕ (Kulturbedürfnisse – делают жизнь богаче): книги, музыка, спорт, кино
  – РОСКОШЬ (Luxusbedürfnisse – дорого и не обязательно): золотые украшения, яхта
• Потребность становится СПРОСОМ-ВОЗМОЖНОСТЬЮ (Bedarf), когда у тебя есть на это деньги. Когда ты идёшь и правда хочешь купить, возникает СПРОС (Nachfrage).
• БЛАГА (Güter) – всё, что удовлетворяет потребности.
  – СВОБОДНЫЕ блага (freie Güter) есть в избытке и бесплатно: воздух, солнечный свет, ветер.
  – ЭКОНОМИЧЕСКИЕ блага (wirtschaftliche Güter) ограничены, их нужно производить, они стоят денег.
  – ТОВАРЫ (Sachgüter) можно потрогать (хлеб, велосипед). УСЛУГИ (Dienstleistungen) – это работа для других (стрижка, поездка на автобусе, приём у врача).
  – ПОТРЕБИТЕЛЬСКИЕ блага (Konsumgüter) используют для себя (твой велосипед). ПРОИЗВОДСТВЕННЫЕ (Produktionsgüter) нужны предприятию для работы (печь в пекарне).
• ОГРАНИЧЕННОСТЬ (Knappheit): желаний бесконечно много, а денег, времени и сырья – нет. Поэтому все должны ХОЗЯЙСТВОВАТЬ (wirtschaften): думать, сравнивать, выбирать.
• ЭКОНОМИЧЕСКИЙ ПРИНЦИП (wirtschaftliches Prinzip) – два пути:
  – ПРИНЦИП ЭКОНОМИИ (Sparprinzip / Minimalprinzip): цель задана → потратить как можно МЕНЬШЕ. «Именно этот мяч – где он дешевле?»
  – ПРИНЦИП МАКСИМУМА (Maximalprinzip): деньги заданы → получить как можно БОЛЬШЕ. «У меня 10 € – сколько тетрадей я на них куплю?»
⚠️ Частая ошибка: забывают про услуги. Поездка на автобусе – тоже благо!
💡 Запомни: Bedürfnis → Bedarf → Nachfrage.`,
en:`🧺 Economics basics – needs, goods and scarce resources
• A NEED (Bedürfnis) is the feeling that you lack something (hunger, thirst, boredom). Three levels:
  – SURVIVAL NEEDS (Existenzbedürfnisse): food, drink, clothes, a home
  – CULTURAL NEEDS (Kulturbedürfnisse – make life richer): books, music, sport, cinema
  – LUXURY NEEDS (Luxusbedürfnisse – expensive and not necessary): gold jewellery, a yacht
• A need becomes BEDARF when you have the money for it. When you go and really want to buy, there is DEMAND (Nachfrage).
• GOODS (Güter) are everything that satisfies needs.
  – FREE goods (freie Güter) are plentiful and cost nothing: air, sunlight, wind.
  – ECONOMIC goods (wirtschaftliche Güter) are scarce, have to be produced and cost money.
  – MATERIAL GOODS (Sachgüter) can be touched (bread, bicycle). SERVICES (Dienstleistungen) are work done for others (a haircut, a bus ride, seeing a doctor).
  – CONSUMER GOODS (Konsumgüter) are used privately (your bike). PRODUCER GOODS (Produktionsgüter) are needed by a business to make things (the bakery's oven).
• SCARCITY (Knappheit): wishes are unlimited – money, time and raw materials are not. So everybody has to ECONOMISE (wirtschaften): think, compare, choose.
• The ECONOMIC PRINCIPLE (wirtschaftliches Prinzip) has two ways:
  – SAVING PRINCIPLE (Sparprinzip / Minimalprinzip): the goal is fixed → spend as LITTLE as possible. "Exactly this ball – where is it cheapest?"
  – MAXIMUM PRINCIPLE (Maximalprinzip): the money is fixed → get as MUCH as possible. "I have €10 – how many exercise books can I get?"
⚠️ Typical mistake: forgetting services. A bus ride is a good too!
💡 Remember: Bedürfnis → Bedarf → Nachfrage.`},
});
addLessons([
  ['tmGueter',5,'politik','Wirtschaften: Bedürfnisse, Güter & knappe Mittel','Хозяйствование: потребности, блага и ограниченные средства','Economics basics: needs, goods & scarce resources'],
]);
addTests([
{ id:'tm5-gueter', grade:5, subject:'politik', icon:'🧺',
  title:{de:'Bedürfnisse, Güter & Knappheit',ru:'Потребности, блага и ограниченность',en:'Needs, goods & scarcity'},
  desc:{de:'Was wir brauchen, womit wir es stillen und warum wir auswählen müssen',ru:'Что нам нужно, чем это удовлетворить и почему приходится выбирать',en:'What we need, what satisfies it and why we have to choose'},
  qs:[
    {t:'mc', q:'Was ist ein Bedürfnis?', tr:{ru:'Что такое потребность (Bedürfnis)?',en:'What is a need (Bedürfnis)?'}, opts:['das Gefühl, dass einem etwas fehlt','ein Geschäft in der Innenstadt','der Preis einer Ware','ein Geldschein'], a:0, h:'tmGueter', pts:1},
    {t:'match', q:'Welche Stufe ist das? Verbinde:', tr:{ru:'Какая это ступень? Соедини:',en:'Which level is it? Match:'}, pairs:[['Existenzbedürfnis','Trinkwasser'],['Kulturbedürfnis','ein spannendes Buch lesen'],['Luxusbedürfnis','eine goldene Armbanduhr']], h:'tmGueter', pts:3},
    {t:'mc', q:'Welches ist ein FREIES Gut?', tr:{ru:'Что является СВОБОДНЫМ благом?',en:'Which is a FREE good?'}, opts:['Sonnenlicht','Mineralwasser in der Flasche','ein Fahrrad','eine Kinokarte'], a:0, h:'tmGueter', pts:1},
    {t:'mc', q:'Welches ist eine DIENSTLEISTUNG?', tr:{ru:'Что является УСЛУГОЙ?',en:'Which is a SERVICE?'}, opts:['ein Haarschnitt beim Friseur','ein Kamm','eine Flasche Shampoo'], a:0, h:'tmGueter', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Wirtschaftliche Güter sind knapp und kosten deshalb Geld."', tr:{ru:'Верно ли: экономические блага ограничены и поэтому стоят денег?',en:'True or false: economic goods are scarce and therefore cost money?'}, a:true, h:'tmGueter', pts:1},
    {t:'mc', q:'Welches ist ein PRODUKTIONSGUT?', tr:{ru:'Что является ПРОИЗВОДСТВЕННЫМ благом?',en:'Which is a PRODUCER good?'}, opts:['der Backofen in einer Bäckerei','das Brötchen in deiner Brotdose','dein Fußball im Garten'], a:0, h:'tmGueter', pts:1},
    {t:'mc', q:'Warum müssen alle Menschen wirtschaften?', tr:{ru:'Почему всем людям приходится хозяйствовать?',en:'Why does everybody have to economise?'}, opts:['Weil die Wünsche unbegrenzt, die Mittel aber knapp sind','Weil Einkaufen verboten ist','Weil es zu viele Geschäfte gibt'], a:0, h:'tmGueter', pts:1},
    {t:'order', q:'Vom Durst zum Kauf – bringe in die richtige Reihenfolge:', tr:{ru:'От жажды до покупки – расставь по порядку:',en:'From thirst to purchase – put in order:'}, items:['Bedürfnis: Ich habe Durst.','Bedarf: Ich habe 2 € für ein Getränk dabei.','Nachfrage: Ich frage am Kiosk nach Apfelsaft.','Kauf: Ich bezahle und trinke.'], h:'tmGueter', pts:2},
    {t:'mc', q:'Du willst genau EIN bestimmtes Buch und suchst den Laden mit dem niedrigsten Preis. Welches Prinzip ist das?', tr:{ru:'Тебе нужна именно ОДНА определённая книга, и ты ищешь магазин с самой низкой ценой. Какой это принцип?',en:'You want exactly ONE particular book and look for the shop with the lowest price. Which principle is that?'}, opts:['Sparprinzip (Minimalprinzip)','Maximalprinzip','Zufallsprinzip'], a:0, h:'tmGueter', pts:1},
    {t:'mc', q:'Für deinen Geburtstag hast du genau 15 € und möchtest möglichst viele Luftballons und Girlanden bekommen. Welches Prinzip ist das?', tr:{ru:'На день рождения у тебя ровно 15 €, и ты хочешь получить как можно больше шаров и гирлянд. Какой это принцип?',en:'For your birthday you have exactly €15 and want to get as many balloons and garlands as possible. Which principle is that?'}, opts:['Maximalprinzip','Sparprinzip (Minimalprinzip)','Luxusprinzip'], a:0, h:'tmGueter', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Die Luft zum Atmen ist ein wirtschaftliches Gut, weil man dafür bezahlen muss."', tr:{ru:'Верно ли: воздух для дыхания – экономическое благо, потому что за него надо платить?',en:'True or false: the air we breathe is an economic good because you have to pay for it?'}, a:false, h:'tmGueter', pts:1},
  ]},
{ id:'tm5-gueter-faelle', grade:5, subject:'politik', icon:'🛒',
  title:{de:'Wirtschaften im Alltag – Fälle',ru:'Хозяйствование в жизни – случаи',en:'Economics in everyday life – cases'},
  desc:{de:'Kleine Fälle: Welches Gut? Welches Prinzip?',ru:'Маленькие случаи: какое благо? какой принцип?',en:'Short cases: which good? which principle?'},
  qs:[
    {t:'mc', q:'Jana kauft im Schreibwarenladen ein Heft. Was ist das Heft?', tr:{ru:'Яна покупает в магазине тетрадь. Чем является тетрадь?',en:'Jana buys an exercise book in a shop. What is the book?'}, opts:['ein Sachgut','eine Dienstleistung','ein freies Gut'], a:0, h:'tmGueter', pts:1},
    {t:'mc', q:'Herr Demir repariert in seiner Werkstatt die Fahrräder seiner Kunden. Was bietet er an?', tr:{ru:'Господин Демир чинит в мастерской велосипеды клиентов. Что он предлагает?',en:'Mr Demir repairs his customers’ bikes in his workshop. What does he offer?'}, opts:['eine Dienstleistung','ein Sachgut','ein freies Gut'], a:0, h:'tmGueter', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Eine Fahrt mit dem Bus ist eine Dienstleistung."', tr:{ru:'Верно ли: поездка на автобусе – это услуга?',en:'True or false: a bus ride is a service?'}, a:true, h:'tmGueter', pts:1},
    {t:'mc', q:'In einer Wüste gibt es fast kein Wasser. Die Menschen müssen es teuer kaufen. Was ist Trinkwasser dort?', tr:{ru:'В пустыне почти нет воды. Людям приходится дорого её покупать. Чем там является питьевая вода?',en:'In a desert there is hardly any water. People have to buy it at a high price. What is drinking water there?'}, opts:['ein wirtschaftliches Gut, weil es knapp ist','ein freies Gut, weil Wasser immer umsonst ist','ein Luxusbedürfnis'], a:0, h:'tmGueter', pts:1},
    {t:'num', q:'Du hast 12 € für die Ferien. Ein Eintritt ins Schwimmbad kostet 3 €.\nWie oft kannst du höchstens schwimmen gehen?', tr:{ru:'У тебя 12 € на каникулы. Вход в бассейн стоит 3 €. Сколько раз ты можешь сходить самое большее?',en:'You have €12 for the holidays. One ticket for the pool costs €3. How many times can you go at most?'}, a:4, h:'tmGueter', pts:1},
    {t:'num', q:'Derselbe Fußball kostet in Laden A 18 €, in Laden B 15 € und in Laden C 21 €. Du kaufst nach dem Sparprinzip.\nWie viel Euro sparst du gegenüber dem teuersten Laden?', tr:{ru:'Один и тот же мяч стоит в магазине A 18 €, в B 15 €, в C 21 €. Ты покупаешь по принципу экономии. Сколько евро ты сэкономишь по сравнению с самым дорогим магазином?',en:'The same football costs €18 in shop A, €15 in shop B and €21 in shop C. You buy by the saving principle. How many euros do you save compared with the most expensive shop?'}, a:6, unit:'€', h:'tmGueter', pts:1},
    {t:'mc', q:'Eine Taxifahrerin benutzt ihr Auto, um damit Geld zu verdienen. Für sie ist das Auto …', tr:{ru:'Таксистка использует машину, чтобы зарабатывать деньги. Для неё машина – это …',en:'A taxi driver uses her car to earn money. For her the car is …'}, opts:['ein Produktionsgut','ein Konsumgut','ein freies Gut'], a:0, h:'tmGueter', pts:1},
    {t:'mc', q:'Tim wünscht sich eine Konsole, ein neues Fahrrad und einen Kinobesuch. Er hat aber nur 20 €. Wie heißt dieses Problem?', tr:{ru:'Тим хочет приставку, новый велосипед и поход в кино. Но у него только 20 €. Как называется эта проблема?',en:'Tim wants a console, a new bike and a trip to the cinema. But he only has €20. What is this problem called?'}, opts:['Knappheit','Nachfrage','Dienstleistung'], a:0, h:'tmGueter', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Bedarf ist ein Bedürfnis, für das man auch das nötige Geld hat."', tr:{ru:'Верно ли: Bedarf – это потребность, на которую есть нужные деньги?',en:'True or false: Bedarf is a need for which you also have the money?'}, a:true, h:'tmGueter', pts:1},
  ]},
]);
Object.assign(VIDEOS, {
  tmGueter:{ de:[['Was heißt Wirtschaften? – Bedürfnisse, Güter, Geld & ökonomisches Prinzip – Die Merkhilfe Wirtschaft','https://www.youtube.com/watch?v=wENHkXGpW50'],
      ['Bedürfnis, Bedarf und Nachfrage einfach erklärt – EinfachSchule','https://www.youtube.com/watch?v=OZglFWJ_QAs']] },
});
Object.assign(COACH, {
  tmGueter: [
    {t:'say', ico:'🧺', de:`Jeder Mensch hat viele Wünsche, aber nur begrenzt Geld und Zeit. Du lernst, was Bedürfnisse und Güter sind und wie man klug auswählt – das nennt man Wirtschaften.`,
                        ru:`У каждого человека много желаний, но денег и времени мало. Ты узнаешь, что такое потребности (Bedürfnisse) и блага (Güter) и как разумно выбирать – это называется хозяйствовать (wirtschaften).`},
    {t:'flash', q:'Sechs Grundwörter der Wirtschaft', tr:{ru:'Шесть основных слов экономики'}, cards:[
      ['Bedürfnis','das Gefühl, dass mir etwas fehlt\nПотребность: чувство, что мне чего-то не хватает'],
      ['Bedarf','ein Bedürfnis, für das ich auch Geld habe\nПотребность, на которую у меня есть деньги'],
      ['Nachfrage','Ich will das Gut wirklich kaufen.\nСпрос: я действительно хочу купить'],
      ['Gut','alles, was ein Bedürfnis stillt\nБлаго: всё, что удовлетворяет потребность'],
      ['Dienstleistung','eine Arbeit, die jemand für andere erledigt\nУслуга: работа, которую делают для других'],
      ['Knappheit','Es ist weniger da, als alle haben möchten.\nОграниченность: есть меньше, чем всем хочется']]},
    {t:'sort', q:'Welche Stufe von Bedürfnis ist das?', tr:{ru:'Какая это ступень потребности?'},
      cats:['Existenz','Kultur','Luxus'], items:[
        ['Brot',0],
        ['ein Dach über dem Kopf',0],
        ['warme Kleidung',0],
        ['Musikunterricht',1],
        ['ein Besuch im Museum',1],
        ['im Fußballverein spielen',1],
        ['ein Privatflugzeug',2],
        ['ein Ring mit Diamanten',2]]},
    {t:'gap', q:'Vom Bedürfnis zur Nachfrage', tr:{ru:'От потребности к спросу'},
      s:'Aus einem {Bedürfnis} wird Bedarf, wenn man das Geld dafür hat. Wer dann wirklich kaufen will, erzeugt {Nachfrage}.', extra:['Angebot','Luxus'],
      why:{de:'Die Kette heißt: Bedürfnis → Bedarf → Nachfrage.', ru:'Цепочка такая: Bedürfnis → Bedarf → Nachfrage.'}},
    {t:'mc', q:'Welches ist ein FREIES Gut?', tr:{ru:'Что из этого – СВОБОДНОЕ благо?'},
      opts:['der Wind am Meer','ein Windrad','ein Drachen aus dem Spielzeugladen'], a:0,
      hint:{de:'Freie Güter gibt es reichlich – niemand muss sie herstellen oder bezahlen.', ru:'Свободных благ много – их никто не производит и за них не платят.'},
      why:{de:'Wind ist einfach da und kostet nichts. Windrad und Drachen wurden hergestellt und kosten Geld – das sind wirtschaftliche Güter.', ru:'Ветер просто есть и ничего не стоит. Ветряк и воздушного змея изготовили, они стоят денег – это экономические блага.'}},
    {t:'sort', q:'Sachgut (zum Anfassen) oder Dienstleistung (Arbeit für andere)?', tr:{ru:'Товар (можно потрогать) или услуга (работа для других)?'},
      cats:['Sachgut','Dienstleistung'], items:[
        ['Turnschuhe',0],
        ['Apfel',0],
        ['Schulbuch',0],
        ['Nachhilfestunde',1],
        ['ein Paket zustellen',1],
        ['Zahnarztbesuch',1],
        ['Federmäppchen',0],
        ['Fensterputzen',1]]},
    {t:'mc', q:'In einer Schneiderei steht eine Nähmaschine. Die Schneiderin näht damit Kleider für ihre Kunden. Für sie ist die Nähmaschine …', tr:{ru:'В ателье стоит швейная машина. Портниха шьёт на ней одежду для клиентов. Для неё швейная машина – это …'},
      opts:['ein Produktionsgut','ein Konsumgut','ein freies Gut'], a:0,
      hint:{de:'Benutzt sie die Maschine privat – oder um etwas herzustellen und zu verkaufen?', ru:'Она использует машину для себя – или чтобы что-то изготовить и продать?'},
      why:{de:'Ein Betrieb braucht sie zum Herstellen – also ein Produktionsgut. Zu Hause, nur für dich selbst, wäre sie ein Konsumgut.', ru:'Предприятию она нужна для производства – это Produktionsgut. Дома, только для себя, это было бы Konsumgut.'}},
    {t:'say', ico:'⚖️', de:`Weil Geld knapp ist, hilft das wirtschaftliche Prinzip. SPARPRINZIP: Das Ziel steht fest – ich gebe möglichst wenig aus. MAXIMALPRINZIP: Das Geld steht fest – ich hole möglichst viel heraus.`,
                        ru:`Денег мало, поэтому помогает экономический принцип. ПРИНЦИП ЭКОНОМИИ (Sparprinzip): цель задана – трачу как можно меньше. ПРИНЦИП МАКСИМУМА (Maximalprinzip): деньги заданы – получаю как можно больше.`,
      ex:{de:'Sparprinzip: „Genau DIESE Mütze – in welchem Laden ist sie am billigsten?"\nMaximalprinzip: „Ich habe 5 € – wie viele Sticker bekomme ich?"', ru:'Sparprinzip: «Именно ЭТА шапка – где она дешевле?»\nMaximalprinzip: «У меня 5 € – сколько наклеек я получу?»'}},
    {t:'mc', q:'Noah will genau das Spiel „Sternenjäger". Er vergleicht drei Läden und kauft dort, wo es am wenigsten kostet. Welches Prinzip nutzt er?', tr:{ru:'Ной хочет именно игру «Sternenjäger». Он сравнивает три магазина и покупает там, где она стоит меньше всего. Какой принцип он использует?'},
      opts:['Sparprinzip (Minimalprinzip)','Maximalprinzip','gar kein Prinzip'], a:0,
      hint:{de:'Was steht fest: das Ziel oder das Geld?', ru:'Что задано: цель или деньги?'},
      why:{de:'Das Ziel steht fest (genau dieses Spiel). Noah will dafür möglichst wenig ausgeben – das ist das Sparprinzip.', ru:'Цель задана (именно эта игра). Ной хочет потратить на неё как можно меньше – это принцип экономии.'}},
    () => { const p = pick([2,3,4]), k = ri(3,6), r = ri(0,p-1), b = k*p+r;
      return {t:'num', q:`Maximalprinzip: Du hast ${b} €. Eine Kugel Eis kostet ${p} €. Wie viele Kugeln kannst du höchstens kaufen?`,
        tr:{ru:`Принцип максимума: у тебя ${b} €. Один шарик мороженого стоит ${p} €. Сколько шариков ты можешь купить самое большее?`}, a:k,
        hint:{de:'Wie oft passt der Preis in dein Geld? Einen halben Rest kannst du nicht kaufen.', ru:'Сколько раз цена помещается в твои деньги? На остаток шарик не купишь.'},
        why:{de:`${k} · ${p} € = ${k*p} €. ${r>0 ? `Es bleiben ${r} € übrig – das reicht nicht für noch eine Kugel.` : 'Dann ist das Geld genau aufgebraucht.'}`, ru:`${k} · ${p} € = ${k*p} €. ${r>0 ? `Остаётся ${r} € – на ещё один шарик не хватит.` : 'Деньги потрачены ровно.'}`}}; },
    {t:'match', q:'Was gehört zusammen?', tr:{ru:'Что к чему подходит?'},
      pairs:[['Sparprinzip','Ziel steht fest → möglichst wenig ausgeben'],['Maximalprinzip','Geld steht fest → möglichst viel bekommen'],['Knappheit','Die Wünsche sind größer als die Mittel.']]},
    {t:'tf', q:'Dasselbe Ding kann Konsumgut ODER Produktionsgut sein – es kommt darauf an, wer es wofür benutzt.', tr:{ru:'Одна и та же вещь может быть потребительским ИЛИ производственным благом – зависит от того, кто и для чего её использует.'}, a:true,
      why:{de:'Ein Laptop zum Spielen zu Hause ist ein Konsumgut. Derselbe Laptop im Büro einer Firma ist ein Produktionsgut.', ru:'Ноутбук для игр дома – Konsumgut. Тот же ноутбук в офисе фирмы – Produktionsgut.'}},
  ],
});

/* =====================================================================================================
   NEW LESSON · Kapitel 9 – Kinder und Jugendliche als Verbraucher: Kaufvertrag, Taschengeldparagraf, Umtausch
   ===================================================================================================== */
Object.assign(HELP, {
tmKaufvertrag:{
de:`🛒 Einkaufen mit Köpfchen – Kaufvertrag und deine Rechte
• KAUFVERTRAG: Bei jedem Kauf schließt du einen Vertrag – auch ohne Papier und Unterschrift. Er entsteht, wenn sich beide einig sind: Einer macht ein ANGEBOT („Ich möchte dieses Eis für 2 €."), der andere NIMMT AN („Gern, bitte sehr.").
  – Der Verkäufer muss die Ware übergeben – ohne Mängel.
  – Der Käufer muss den Preis bezahlen und die Ware annehmen.
• GESCHÄFTSFÄHIGKEIT – ab wann darf man Verträge schließen?
  – unter 7 Jahren: GESCHÄFTSUNFÄHIG – kein Vertrag gilt.
  – von 7 bis 17 Jahren: BESCHRÄNKT GESCHÄFTSFÄHIG – ein Kauf gilt nur, wenn die Eltern einverstanden sind.
  – ab 18 Jahren: VOLL GESCHÄFTSFÄHIG.
• TASCHENGELDPARAGRAF (§ 110 BGB) – die Ausnahme für 7- bis 17-Jährige: Bezahlst du etwas SOFORT und VOLLSTÄNDIG mit Geld, das du zur freien Verfügung bekommen hast (Taschengeld), gilt der Kauf auch ohne Nachfragen. Im Gesetz steht KEIN fester Euro-Betrag.
  ✗ Gilt NICHT für Ratenkäufe, Abos und Handyverträge.
  Kaufst du ohne Erlaubnis etwas Teures, ist der Vertrag „in der Schwebe": Sagen die Eltern Nein, gehen Ware und Geld zurück.
• WARE KAPUTT (Mangel)? Du darfst REKLAMIEREN: Der Händler muss reparieren oder Ersatz geben – bei neuen Sachen 2 Jahre lang (GEWÄHRLEISTUNG). Kassenbon aufheben!
• WARE GEFÄLLT NUR NICHT? Im Laden gibt es KEIN Recht auf Umtausch. Viele Geschäfte tauschen freiwillig um – das heißt KULANZ.
• ONLINE gekauft: 14 Tage WIDERRUFSRECHT – in dieser Zeit darf man die Ware meist ohne Grund zurückschicken.
💡 Merke: kaputt → Recht auf Hilfe. Gefällt nicht → nur Kulanz.`,
ru:`🛒 Покупать с умом – договор купли-продажи и твои права
• ДОГОВОР КУПЛИ-ПРОДАЖИ (Kaufvertrag): при каждой покупке ты заключаешь договор – даже без бумаги и подписи. Он возникает, когда обе стороны согласны: один делает ПРЕДЛОЖЕНИЕ (Angebot: «Я хочу это мороженое за 2 €»), другой его ПРИНИМАЕТ (Annahme: «Пожалуйста»).
  – Продавец (Verkäufer) должен передать товар – без дефектов.
  – Покупатель (Käufer) должен заплатить цену и принять товар.
• ДЕЕСПОСОБНОСТЬ (Geschäftsfähigkeit) – с какого возраста можно заключать договоры?
  – до 7 лет: НЕДЕЕСПОСОБЕН (geschäftsunfähig) – ни один договор не действует.
  – с 7 до 17 лет: ОГРАНИЧЕННО ДЕЕСПОСОБЕН (beschränkt geschäftsfähig) – покупка действует, только если родители согласны.
  – с 18 лет: ПОЛНОСТЬЮ ДЕЕСПОСОБЕН (voll geschäftsfähig).
• «ПАРАГРАФ О КАРМАННЫХ ДЕНЬГАХ» (Taschengeldparagraf, § 110 BGB) – исключение для тех, кому от 7 до 17: если ты платишь СРАЗУ и ПОЛНОСТЬЮ деньгами, которые тебе дали в свободное распоряжение (карманные деньги), покупка действует и без вопросов. Точной суммы в евро в законе НЕТ.
  ✗ НЕ действует для покупок в рассрочку (Ratenkauf), подписок (Abo) и договоров на мобильную связь.
  Если ты без разрешения купил что-то дорогое, договор «висит в воздухе»: родители скажут «нет» – товар и деньги возвращаются.
• ТОВАР СЛОМАН (дефект, Mangel)? Ты можешь подать РЕКЛАМАЦИЮ (reklamieren): продавец обязан починить или заменить – для новых вещей 2 года (Gewährleistung). Сохраняй чек (Kassenbon)!
• ТОВАР ПРОСТО НЕ НРАВИТСЯ? В магазине НЕТ права на обмен. Многие магазины меняют добровольно – это называется Kulanz.
• Куплено ОНЛАЙН: 14 дней ПРАВА НА ОТКАЗ (Widerrufsrecht) – в это время товар обычно можно вернуть без причины.
💡 Запомни: сломано → есть право на помощь. Не нравится → только добрая воля магазина.`,
en:`🛒 Smart shopping – the sales contract and your rights
• SALES CONTRACT (Kaufvertrag): every time you buy something you make a contract – even without paper or a signature. It comes about when both sides agree: one makes an OFFER (Angebot: "I would like this ice cream for €2"), the other ACCEPTS (Annahme: "Here you are").
  – The seller must hand over the goods – without defects.
  – The buyer must pay the price and take the goods.
• LEGAL CAPACITY (Geschäftsfähigkeit) – from what age can you make contracts?
  – under 7: NO capacity (geschäftsunfähig) – no contract is valid.
  – from 7 to 17: LIMITED capacity (beschränkt geschäftsfähig) – a purchase is valid only if the parents agree.
  – from 18: FULL capacity (voll geschäftsfähig).
• POCKET-MONEY RULE (Taschengeldparagraf, § 110 BGB) – the exception for ages 7 to 17: if you pay IMMEDIATELY and IN FULL with money you were given to spend freely (pocket money), the purchase is valid without asking. The law names NO fixed amount in euros.
  ✗ It does NOT cover instalment purchases, subscriptions or mobile phone contracts.
  If you buy something expensive without permission, the contract is "pending": if the parents say no, goods and money go back.
• GOODS BROKEN (a defect, Mangel)? You may COMPLAIN (reklamieren): the shop must repair or replace – for new things for 2 years (Gewährleistung). Keep the receipt (Kassenbon)!
• YOU JUST DON'T LIKE IT? In a shop there is NO right to an exchange. Many shops exchange voluntarily – that is called Kulanz (goodwill).
• Bought ONLINE: a 14-day RIGHT OF WITHDRAWAL (Widerrufsrecht) – during this time you can usually send the goods back without a reason.
💡 Remember: broken → a right to help. Don't like it → goodwill only.`},
});
addLessons([
  ['tmKaufvertrag',5,'politik','Einkaufen & Verbraucherrechte: Kaufvertrag, Taschengeldparagraf, Umtausch','Покупки и права потребителя: договор, «параграф о карманных деньгах», обмен','Shopping & consumer rights: sales contract, pocket-money rule, returns'],
]);
addTests([
{ id:'tm5-kauf', grade:5, subject:'politik', icon:'🛒',
  title:{de:'Kaufvertrag & Taschengeldparagraf',ru:'Договор купли-продажи и «параграф о карманных деньгах»',en:'Sales contract & pocket-money rule'},
  desc:{de:'Wie ein Kauf zustande kommt und was Kinder allein kaufen dürfen',ru:'Как возникает покупка и что дети могут покупать сами',en:'How a purchase comes about and what children may buy on their own'},
  qs:[
    {t:'mc', q:'Wodurch entsteht ein Kaufvertrag?', tr:{ru:'Благодаря чему возникает договор купли-продажи?',en:'What makes a sales contract come about?'}, opts:['durch Angebot und Annahme','nur durch eine Unterschrift auf Papier','durch ein Werbeplakat','durch den Kassenbon'], a:0, h:'tmKaufvertrag', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Ein Kaufvertrag gilt nur, wenn er aufgeschrieben und unterschrieben wurde."', tr:{ru:'Верно ли: договор купли-продажи действует, только если он записан и подписан?',en:'True or false: a sales contract is only valid if it was written down and signed?'}, a:false, h:'tmKaufvertrag', pts:1},
    {t:'match', q:'Wer oder was ist das? Verbinde:', tr:{ru:'Кто или что это? Соедини:',en:'Who or what is it? Match:'}, pairs:[['Verkäufer','übergibt die Ware ohne Mängel'],['Käufer','bezahlt den Preis'],['Kassenbon','beweist, wo und wann gekauft wurde']], h:'tmKaufvertrag', pts:3},
    {t:'match', q:'Geschäftsfähigkeit – ordne das Alter zu:', tr:{ru:'Дееспособность – соотнеси возраст:',en:'Legal capacity – match the age:'}, pairs:[['unter 7 Jahren','geschäftsunfähig'],['7 bis 17 Jahre','beschränkt geschäftsfähig'],['ab 18 Jahren','voll geschäftsfähig']], h:'tmKaufvertrag', pts:3},
    {t:'num', q:'Ab welchem Alter ist man in Deutschland voll geschäftsfähig?', tr:{ru:'С какого возраста в Германии человек полностью дееспособен?',en:'From what age do you have full legal capacity in Germany?'}, a:18, h:'tmKaufvertrag', pts:1},
    {t:'mc', q:'Wann gilt der Kauf eines 11-Jährigen, ohne dass er die Eltern fragen muss?', tr:{ru:'Когда покупка 11-летнего действует без вопроса к родителям?',en:'When is a purchase by an 11-year-old valid without asking the parents?'}, opts:['wenn er sofort und vollständig mit seinem Taschengeld bezahlt','wenn er verspricht, später zu bezahlen','wenn der Verkäufer ihn nett findet'], a:0, h:'tmKaufvertrag', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Im Taschengeldparagrafen steht ein fester Höchstbetrag in Euro."', tr:{ru:'Верно ли: в «параграфе о карманных деньгах» указана точная максимальная сумма в евро?',en:'True or false: the pocket-money rule names a fixed maximum amount in euros?'}, a:false, h:'tmKaufvertrag', pts:1},
    {t:'mc', q:'Was fällt NICHT unter den Taschengeldparagrafen?', tr:{ru:'Что НЕ подпадает под «параграф о карманных деньгах»?',en:'What is NOT covered by the pocket-money rule?'}, opts:['ein Handyvertrag mit monatlichen Kosten','ein Comic','eine Kugel Eis','eine Kinokarte'], a:0, h:'tmKaufvertrag', pts:1},
    {t:'mc', q:'Wie lange kann man bei einer NEUEN Ware einen Mangel reklamieren (Gewährleistung)?', tr:{ru:'Как долго можно подавать рекламацию на дефект НОВОГО товара (Gewährleistung)?',en:'For how long can you complain about a defect in NEW goods (Gewährleistung)?'}, opts:['2 Jahre','2 Wochen','10 Jahre'], a:0, h:'tmKaufvertrag', pts:1},
    {t:'mc', q:'Was bedeutet „Kulanz"?', tr:{ru:'Что значит «Kulanz»?',en:'What does "Kulanz" mean?'}, opts:['Das Geschäft tauscht freiwillig um, obwohl es nicht muss','Das Geschäft muss jede Ware zurücknehmen','Der Kunde bezahlt zweimal'], a:0, h:'tmKaufvertrag', pts:1},
    {t:'num', q:'Wie viele Tage lang gilt beim Online-Kauf in der Regel das Widerrufsrecht?', tr:{ru:'Сколько дней при покупке онлайн обычно действует право на отказ (Widerrufsrecht)?',en:'For how many days does the right of withdrawal usually apply to online purchases?'}, a:14, h:'tmKaufvertrag', pts:1},
  ]},
{ id:'tm5-kauf-faelle', grade:5, subject:'politik', icon:'⚖️',
  title:{de:'Darf ich das kaufen? – Fälle',ru:'Можно ли мне это купить? – случаи',en:'May I buy that? – cases'},
  desc:{de:'Kleine Rechtsfälle aus dem Alltag lösen',ru:'Решаем маленькие правовые случаи из жизни',en:'Solve short everyday legal cases'},
  qs:[
    {t:'mc', q:'Mia ist 5 Jahre alt. Sie kauft allein am Kiosk Süßigkeiten für 10 €. Gilt der Kaufvertrag?', tr:{ru:'Мие 5 лет. Она одна покупает в киоске сладости на 10 €. Действует ли договор?',en:'Mia is 5. She buys sweets for €10 at the kiosk on her own. Is the contract valid?'}, opts:['Nein – unter 7 Jahren ist man geschäftsunfähig','Ja – jeder darf alles kaufen','Ja – weil es nur Süßigkeiten sind'], a:0, h:'tmKaufvertrag', pts:1},
    {t:'mc', q:'Ben ist 12. Er kauft von seinem Taschengeld eine Zeitschrift für 4 € und bezahlt sofort. Gilt der Kauf?', tr:{ru:'Бену 12. Он покупает на карманные деньги журнал за 4 € и сразу платит. Действует ли покупка?',en:'Ben is 12. He buys a magazine for €4 with his pocket money and pays at once. Is the purchase valid?'}, opts:['Ja – das deckt der Taschengeldparagraf','Nein – erst ab 18','Nur, wenn ein Lehrer zustimmt'], a:0, h:'tmKaufvertrag', pts:1},
    {t:'mc', q:'Lara ist 13. Sie unterschreibt heimlich einen Handyvertrag mit monatlichen Kosten. Was gilt?', tr:{ru:'Ларе 13. Она тайком подписывает договор на мобильную связь с ежемесячной платой. Что действует?',en:'Lara is 13. She secretly signs a mobile phone contract with monthly costs. What applies?'}, opts:['Der Vertrag gilt nur, wenn die Eltern zustimmen','Der Vertrag gilt sofort – Taschengeldparagraf','Lara muss zwei Jahre lang zahlen'], a:0, h:'tmKaufvertrag', pts:1},
    {t:'mc', q:'Jonas kauft neue Kopfhörer. Nach drei Wochen bleibt eine Seite stumm, obwohl er vorsichtig war. Was darf er verlangen?', tr:{ru:'Йонас покупает новые наушники. Через три недели одна сторона замолкает, хотя он был аккуратен. Что он может потребовать?',en:'Jonas buys new headphones. After three weeks one side goes silent although he was careful. What may he demand?'}, opts:['Reparatur oder Ersatz – das ist eine Reklamation','gar nichts – Pech gehabt','doppelt so viel Geld zurück'], a:0, h:'tmKaufvertrag', pts:1},
    {t:'mc', q:'Elif kauft im Laden einen Pullover. Zu Hause gefällt ihr die Farbe nicht mehr. Muss der Laden ihn zurücknehmen?', tr:{ru:'Элиф покупает в магазине свитер. Дома ей разонравился цвет. Обязан ли магазин принять его обратно?',en:'Elif buys a jumper in a shop. At home she no longer likes the colour. Does the shop have to take it back?'}, opts:['Nein – nur freiwillig (Kulanz)','Ja – immer, zwei Jahre lang','Ja – aber nur montags'], a:0, h:'tmKaufvertrag', pts:1},
    {t:'tf', q:'Richtig oder falsch?\n„Wer online bestellt, darf die Ware meistens innerhalb von 14 Tagen zurückschicken."', tr:{ru:'Верно ли: кто заказал онлайн, обычно может вернуть товар в течение 14 дней?',en:'True or false: if you order online, you can usually send the goods back within 14 days?'}, a:true, h:'tmKaufvertrag', pts:1},
    {t:'mc', q:'Tom ist 10. Oma hat ihm 300 € für sein Sparbuch geschenkt. Ohne zu fragen kauft er davon ein Tablet. Die Eltern sagen Nein. Was passiert?', tr:{ru:'Тому 10. Бабушка подарила ему 300 € на сберкнижку. Он без спроса покупает на них планшет. Родители говорят «нет». Что происходит?',en:'Tom is 10. Grandma gave him €300 for his savings account. Without asking he buys a tablet with it. The parents say no. What happens?'}, opts:['Tom gibt das Tablet zurück und bekommt das Geld wieder','Tom darf das Tablet behalten – gekauft ist gekauft','Die Eltern müssen noch einmal 300 € zahlen'], a:0, h:'tmKaufvertrag', pts:1},
    {t:'order', q:'Eine Reklamation – bringe die Schritte in die richtige Reihenfolge:', tr:{ru:'Рекламация – расставь шаги по порядку:',en:'Making a complaint – put the steps in order:'}, items:['den Mangel bemerken','den Kassenbon heraussuchen','mit Ware und Bon ins Geschäft gehen','den Mangel freundlich erklären','Reparatur oder Ersatz bekommen'], h:'tmKaufvertrag', pts:2},
    {t:'tf', q:'Richtig oder falsch?\nDu sagst beim Bäcker: „Eine Brezel, bitte." Die Verkäuferin gibt sie dir, du bezahlst.\n„Das ist ein gültiger Kaufvertrag."', tr:{ru:'Верно ли: ты говоришь в булочной «Один крендель, пожалуйста», продавщица даёт его, ты платишь – это действительный договор купли-продажи?',en:'True or false: you say at the baker’s "A pretzel, please", the assistant hands it over, you pay – that is a valid sales contract?'}, a:true, h:'tmKaufvertrag', pts:1},
  ]},
]);
Object.assign(VIDEOS, {
  tmKaufvertrag:{ de:[['Der Taschengeldparagraph, was darf man als Kind kaufen? – Fit durch Wissen','https://www.youtube.com/watch?v=l3KaXcJuMfA'],
      ['Was ist eigentlich ein Kaufvertrag? – Verbraucherzentrale Baden-Württemberg','https://www.youtube.com/watch?v=CvvtPVMXcAM']] },
});
Object.assign(COACH, {
  tmKaufvertrag: [
    {t:'say', ico:'🛒', de:`Jedes Mal, wenn du etwas kaufst, schließt du einen Vertrag. Du lernst, wie ein Kaufvertrag entsteht, was du mit deinem Taschengeld allein kaufen darfst und welche Rechte du hast, wenn etwas kaputt ist.`,
                        ru:`Каждый раз, когда ты что-то покупаешь, ты заключаешь договор. Ты узнаешь, как возникает договор купли-продажи (Kaufvertrag), что можно покупать самому на карманные деньги и какие у тебя права, если вещь сломана.`},
    {t:'reveal', title:{de:'Ein Kaufvertrag am Kiosk', ru:'Договор купли-продажи в киоске'}, lines:[
      {de:'Du sagst: „Ich möchte dieses Heft für 3 €." → Das ist dein ANGEBOT.', ru:'Ты говоришь: «Я хочу эту тетрадь за 3 €». → Это твоё ПРЕДЛОЖЕНИЕ (Angebot).'},
      {de:'Der Verkäufer sagt: „Gern." → Das ist die ANNAHME. Jetzt gibt es einen Kaufvertrag.', ru:'Продавец говорит: «Пожалуйста». → Это ПРИНЯТИЕ (Annahme). Теперь договор заключён.'},
      {de:'Er gibt dir das Heft – ohne Mängel. Das ist seine Pflicht.', ru:'Он отдаёт тебе тетрадь – без дефектов. Это его обязанность.'},
      {de:'Du bezahlst 3 € und nimmst das Heft. Das ist deine Pflicht.', ru:'Ты платишь 3 € и берёшь тетрадь. Это твоя обязанность.'},
      {de:'Niemand hat etwas unterschrieben – der Vertrag gilt trotzdem.', ru:'Никто ничего не подписывал – договор всё равно действует.'}]},
    {t:'gap', q:'So entsteht ein Kaufvertrag', tr:{ru:'Так возникает договор купли-продажи'},
      s:'Ein Kaufvertrag entsteht durch {Angebot} und {Annahme}. Eine {Unterschrift} ist dafür nicht nötig.', extra:['Werbung','Quittung'],
      why:{de:'Es reicht, dass sich beide über Ware und Preis einig sind – mit Worten oder sogar nur mit einem Nicken.', ru:'Достаточно, чтобы обе стороны согласились о товаре и цене – словами или даже кивком.'}},
    {t:'match', q:'Wer hat welche Pflicht?', tr:{ru:'У кого какая обязанность?'},
      pairs:[['Verkäufer','die Ware ohne Mängel übergeben'],['Käufer','den Preis bezahlen'],['beide','sich an das Vereinbarte halten']]},
    {t:'say', ico:'🎂', de:`Ob dein Kauf gilt, hängt vom Alter ab. Unter 7: geschäftsunfähig. Von 7 bis 17: beschränkt geschäftsfähig – die Eltern müssen einverstanden sein. Ab 18: voll geschäftsfähig.`,
                        ru:`Действует ли твоя покупка, зависит от возраста. До 7: недееспособен (geschäftsunfähig). С 7 до 17: ограниченно дееспособен (beschränkt geschäftsfähig) – нужно согласие родителей. С 18: полностью дееспособен (voll geschäftsfähig).`},
    {t:'sort', q:'Welche Stufe der Geschäftsfähigkeit?', tr:{ru:'Какая ступень дееспособности?'},
      cats:['geschäftsunfähig','beschränkt geschäftsfähig','voll geschäftsfähig'], items:[
        ['Emma, 4 Jahre',0],
        ['Luis, 6 Jahre',0],
        ['Hanna, 7 Jahre',1],
        ['Mert, 11 Jahre',1],
        ['Olga, 17 Jahre',1],
        ['Sina, 18 Jahre',2],
        ['Herr Braun, 45 Jahre',2]]},
    {t:'say', ico:'💶', de:`Die Ausnahme heißt Taschengeldparagraf: Bezahlst du etwas SOFORT und VOLLSTÄNDIG mit deinem Taschengeld, gilt der Kauf auch ohne Nachfragen. Für Abos, Ratenkäufe und Handyverträge gilt das nicht.`,
                        ru:`Исключение называется Taschengeldparagraf: если ты платишь СРАЗУ и ПОЛНОСТЬЮ своими карманными деньгами, покупка действует и без вопросов. Для подписок (Abo), рассрочки (Ratenkauf) и договоров на мобильную связь это не работает.`},
    {t:'sort', q:'Kim ist 12. Deckt der Taschengeldparagraf diesen Kauf?', tr:{ru:'Ким 12 лет. Покрывает ли «параграф о карманных деньгах» эту покупку?'},
      cats:['ja, gilt','nein, Eltern müssen zustimmen'], items:[
        ['ein Comic für 5 € vom Taschengeld',0],
        ['eine Kugel Eis',0],
        ['eine Kinokarte vom gesparten Taschengeld',0],
        ['ein Handyvertrag mit Monatsgebühr',1],
        ['ein Fahrrad, das in Raten bezahlt wird',1],
        ['ein Spiele-Abo, das jeden Monat kostet',1]]},
    {t:'mc', q:'Lena (12) hat fünf Monate lang Taschengeld gespart. Jetzt kauft sie Inlineskates für 40 € und bezahlt bar. Gilt der Kauf?', tr:{ru:'Лена (12) пять месяцев копила карманные деньги. Теперь она покупает ролики за 40 € и платит наличными. Действует ли покупка?'},
      opts:['Ja – sie bezahlt sofort und vollständig mit ihrem eigenen Taschengeld','Nein – über 10 € ist alles verboten','Nein – Kinder dürfen nie allein einkaufen'], a:0,
      hint:{de:'Im Gesetz steht kein fester Euro-Betrag. Worauf kommt es an?', ru:'В законе нет точной суммы в евро. Что важно?'},
      why:{de:'Es zählt: eigenes Taschengeld, sofort und vollständig bezahlt. Auch gespartes Taschengeld gehört dazu.', ru:'Важно: свои карманные деньги, оплата сразу и полностью. Накопленные карманные деньги тоже считаются.'}},
    {t:'sort', q:'Mangel oder „gefällt nicht"? Davon hängt dein Recht ab.', tr:{ru:'Дефект или «не нравится»? От этого зависит твоё право.'},
      cats:['Mangel → Recht auf Reparatur oder Ersatz','gefällt nicht → nur Kulanz'], items:[
        ['Die neue Uhr bleibt nach zwei Tagen stehen.',0],
        ['Der Reißverschluss der neuen Jacke war von Anfang an kaputt.',0],
        ['Im neuen Puzzle fehlen Teile.',0],
        ['Das T-Shirt gefällt dir zu Hause nicht mehr.',1],
        ['Du hast die Schuhe eine Nummer zu klein ausgesucht.',1],
        ['Deine Freundin schenkt dir dasselbe Spiel noch einmal.',1]]},
    {t:'tf', q:'Den Kassenbon solltest du aufheben: Er beweist, wo und wann du die Ware gekauft hast.', tr:{ru:'Чек (Kassenbon) стоит сохранять: он доказывает, где и когда ты купил товар.'}, a:true,
      why:{de:'Bei einer Reklamation musst du zeigen können, dass die Ware aus diesem Geschäft stammt. Der Bon macht das leicht.', ru:'При рекламации нужно показать, что товар из этого магазина. С чеком это просто.'}},
    {t:'mc', q:'Mert (11) schließt in einer Spiele-App ohne zu fragen ein Abo für 8 € im Monat ab. Bezahlt wird über Mamas Handyrechnung. Was gilt?', tr:{ru:'Мерт (11) без спроса оформляет в игровом приложении подписку за 8 € в месяц. Оплата идёт через мамин счёт за телефон. Что действует?'},
      opts:['Der Vertrag gilt nicht, solange die Eltern nicht zustimmen','Der Vertrag gilt – 8 € sind wenig Geld','Der Vertrag gilt – in Apps gibt es keine Regeln'], a:0,
      hint:{de:'Zwei Dinge prüfen: Ist es ein Abo? Ist es sein eigenes Taschengeld?', ru:'Проверь две вещи: это подписка? Это его собственные карманные деньги?'},
      why:{de:'Ein Abo kostet immer wieder und wird nicht sofort vollständig bezahlt. Außerdem ist es nicht Merts Taschengeld. Der Taschengeldparagraf passt also nicht.', ru:'Подписка стоит денег снова и снова и не оплачивается сразу полностью. К тому же это не карманные деньги Мерта. Значит, Taschengeldparagraf не подходит.'}},
  ],
});

/* END-OF-PACK */
