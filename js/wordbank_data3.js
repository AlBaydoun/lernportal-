/* Picture word bank, part 3: natur, wetter, stadt, sport, berufe, farben.  Format and rules: tools/WORDS_GUIDE.md */

/* natur: landscape, plants, sky, sea */
addWords([
  {id:'natur-mond', topic:'natur', e:'🌙', de:'der Mond', en:'moon', ru:'луна', uk:'місяць', ar:'قَمَر', tl:'qamar'},
  {id:'natur-stern', topic:'natur', e:'⭐', de:'der Stern', en:'star', ru:'звезда', uk:'зірка', ar:'نَجْمَة', tl:'najma'},
  {id:'natur-baum', topic:'natur', e:'🌳', de:'der Baum', en:'tree', ru:'дерево', uk:'дерево', ar:'شَجَرَة', tl:'shajara'},
  {id:'natur-blume', topic:'natur', e:'🌼', de:'die Blume', en:'flower', ru:'цветок', uk:'квітка', ar:'زَهْرَة', tl:'zahra'},
  {id:'natur-rose', topic:'natur', e:'🌹', de:'die Rose', en:'rose', ru:'роза', uk:'троянда', ar:'وَرْدَة', tl:'warda'},
  {id:'natur-berg', topic:'natur', e:'⛰️', de:'der Berg', en:'mountain', ru:'гора', uk:'гора', ar:'جَبَل', tl:'jabal'},
  {id:'natur-vulkan', topic:'natur', e:'🌋', de:'der Vulkan', en:'volcano', ru:'вулкан', uk:'вулкан', ar:'بُرْكَان', tl:'burkān'},
  {id:'natur-meer', topic:'natur', e:'🌊', de:'das Meer', en:'sea', ru:'море', uk:'море', ar:'بَحْر', tl:'baḥr'},
  {id:'natur-insel', topic:'natur', e:'🏝️', de:'die Insel', en:'island', ru:'остров', uk:'острів', ar:'جَزِيرَة', tl:'jazīra'},
  {id:'natur-wueste', topic:'natur', e:'🏜️', de:'die Wüste', en:'desert', ru:'пустыня', uk:'пустеля', ar:'صَحْرَاء', tl:'ṣaḥrāʾ'},
  {id:'natur-strand', topic:'natur', e:'🏖️', de:'der Strand', en:'beach', ru:'пляж', uk:'пляж', ar:'شَاطِئ', tl:'shāṭiʾ'},
  {id:'natur-kaktus', topic:'natur', e:'🌵', de:'der Kaktus', en:'cactus', ru:'кактус', uk:'кактус', ar:'صَبَّار', tl:'ṣabbār'},
  {id:'natur-palme', topic:'natur', e:'🌴', de:'die Palme', en:'palm', ru:'пальма', uk:'пальма', ar:'نَخْلَة', tl:'nakhla'},
  {id:'natur-pflanze', topic:'natur', e:'🌱', de:'die Pflanze', en:'plant', ru:'растение', uk:'рослина', ar:'نَبْتَة', tl:'nabta'},
  {id:'natur-erde', topic:'natur', e:'🌍', de:'die Erde', en:'earth', ru:'земля', uk:'земля', ar:'أَرْض', tl:'arḍ'},
  {id:'natur-feuer', topic:'natur', e:'🔥', de:'das Feuer', en:'fire', ru:'огонь', uk:'вогонь', ar:'نَار', tl:'nār'},
  {id:'natur-planet', topic:'natur', e:'🪐', de:'der Planet', en:'planet', ru:'планета', uk:'планета', ar:'كَوْكَب', tl:'kawkab'},
  {id:'natur-komet', topic:'natur', e:'☄️', de:'der Komet', en:'comet', ru:'комета', uk:'комета', ar:'مُذَنَّب', tl:'mudhannab'},
]);

/* wetter: weather and seasons */
addWords([
  {id:'wetter-sonne', topic:'wetter', e:'☀️', de:'die Sonne', en:'sun', ru:'солнце', uk:'сонце', ar:'شَمْس', tl:'shams'},
  {id:'wetter-regen', topic:'wetter', e:'🌧️', de:'der Regen', en:'rain', ru:'дождь', uk:'дощ', ar:'مَطَر', tl:'maṭar'},
  {id:'wetter-schnee', topic:'wetter', e:'❄️', de:'der Schnee', en:'snow', ru:'снег', uk:'сніг', ar:'ثَلْج', tl:'thalj'},
  {id:'wetter-wind', topic:'wetter', e:'🌬️', de:'der Wind', en:'wind', ru:'ветер', uk:'вітер', ar:'رِيح', tl:'rīḥ'},
  {id:'wetter-wolke', topic:'wetter', e:'☁️', de:'die Wolke', en:'cloud', ru:'облако', uk:'хмара', ar:'غَيْمَة', tl:'ghayma'},
  {id:'wetter-regenbogen', topic:'wetter', e:'🌈', de:'der Regenbogen', en:'rainbow', ru:'радуга', uk:'веселка', ar:'قَوْس قُزَح', tl:'qaws quzaḥ'},
  {id:'wetter-blitz', topic:'wetter', e:'🌩️', de:'der Blitz', en:'lightning', ru:'молния', uk:'блискавка', ar:'بَرْق', tl:'barq'},
  {id:'wetter-nebel', topic:'wetter', e:'🌫️', de:'der Nebel', en:'fog', ru:'туман', uk:'туман', ar:'ضَبَاب', tl:'ḍabāb'},
  {id:'wetter-schneemann', topic:'wetter', e:'⛄', de:'der Schneemann', en:'snowman', ru:'снеговик', uk:'сніговик', ar:'رَجُل ثَلْج', tl:'rajul thalj'},
  {id:'wetter-herbst', topic:'wetter', e:'🍂', de:'der Herbst', en:'autumn', ru:'осень', uk:'осінь', ar:'خَرِيف', tl:'kharīf'},
]);

/* stadt: town, buildings, vehicles, traffic */
addWords([
  {id:'stadt-stadt', topic:'stadt', e:'🏙️', de:'die Stadt', en:'city', ru:'город', uk:'місто', ar:'مَدِينَة', tl:'madīna'},
  {id:'stadt-auto', topic:'stadt', e:'🚗', de:'das Auto', en:'car', ru:'машина', uk:'машина', ar:'سَيَّارَة', tl:'sayyāra'},
  {id:'stadt-bus', topic:'stadt', e:'🚌', de:'der Bus', en:'bus', ru:'автобус', uk:'автобус', ar:'حَافِلَة', tl:'ḥāfila'},
  {id:'stadt-zug', topic:'stadt', e:'🚆', de:'der Zug', en:'train', ru:'поезд', uk:'поїзд', ar:'قِطَار', tl:'qiṭār'},
  {id:'stadt-flugzeug', topic:'stadt', e:'✈️', de:'das Flugzeug', en:'aeroplane', ru:'самолёт', uk:'літак', ar:'طَائِرَة', tl:'ṭāʾira'},
  {id:'stadt-schiff', topic:'stadt', e:'🚢', de:'das Schiff', en:'ship', ru:'корабль', uk:'корабель', ar:'سَفِينَة', tl:'safīna'},
  {id:'stadt-boot', topic:'stadt', e:'⛵', de:'das Boot', en:'boat', ru:'лодка', uk:'човен', ar:'قَارِب', tl:'qārib'},
  {id:'stadt-fahrrad', topic:'stadt', e:'🚲', de:'das Fahrrad', en:'bicycle', ru:'велосипед', uk:'велосипед', ar:'دَرَّاجَة', tl:'darrāja'},
  {id:'stadt-hubschrauber', topic:'stadt', e:'🚁', de:'der Hubschrauber', en:'helicopter', ru:'вертолёт', uk:'гелікоптер', ar:'مَرْوَحِيَّة', tl:'marwaḥiyya'},
  {id:'stadt-rakete', topic:'stadt', e:'🚀', de:'die Rakete', en:'rocket', ru:'ракета', uk:'ракета', ar:'صَارُوخ', tl:'ṣārūkh'},
  {id:'stadt-lastwagen', topic:'stadt', e:'🚚', de:'der Lastwagen', en:'lorry', ru:'грузовик', uk:'вантажівка', ar:'شَاحِنَة', tl:'shāḥina'},
  {id:'stadt-traktor', topic:'stadt', e:'🚜', de:'der Traktor', en:'tractor', ru:'трактор', uk:'трактор', ar:'جَرَّار', tl:'jarrār'},
  {id:'stadt-ampel', topic:'stadt', e:'🚦', de:'die Ampel', en:'traffic light', ru:'светофор', uk:'світлофор', ar:'إِشَارَة مُرُور', tl:'ishārat murūr'},
  {id:'stadt-bruecke', topic:'stadt', e:'🌉', de:'die Brücke', en:'bridge', ru:'мост', uk:'міст', ar:'جِسْر', tl:'jisr'},
  {id:'stadt-krankenhaus', topic:'stadt', e:'🏥', de:'das Krankenhaus', en:'hospital', ru:'больница', uk:'лікарня', ar:'مُسْتَشْفَى', tl:'mustashfā'},
  {id:'stadt-burg', topic:'stadt', e:'🏰', de:'die Burg', en:'castle', ru:'замок', uk:'замок', ar:'قَلْعَة', tl:'qalʿa'},
  {id:'stadt-kirche', topic:'stadt', e:'⛪', de:'die Kirche', en:'church', ru:'церковь', uk:'церква', ar:'كَنِيسَة', tl:'kanīsa'},
  {id:'stadt-moschee', topic:'stadt', e:'🕌', de:'die Moschee', en:'mosque', ru:'мечеть', uk:'мечеть', ar:'مَسْجِد', tl:'masjid'},
  {id:'stadt-brunnen', topic:'stadt', e:'⛲', de:'der Brunnen', en:'fountain', ru:'фонтан', uk:'фонтан', ar:'نَافُورَة', tl:'nāfūra'},
  {id:'stadt-hotel', topic:'stadt', e:'🏨', de:'das Hotel', en:'hotel', ru:'гостиница', uk:'готель', ar:'فُنْدُق', tl:'funduq'},
]);

/* berufe: jobs (German masculine form; gender-neutral emoji where one exists) */
addWords([
  {id:'berufe-polizist', topic:'berufe', e:'👮', de:'der Polizist', en:'policeman', ru:'полицейский', uk:'поліцейський', ar:'شُرْطِيّ', tl:'shurṭī'},
  {id:'berufe-bauarbeiter', topic:'berufe', e:'👷', de:'der Bauarbeiter', en:'builder', ru:'строитель', uk:'будівельник', ar:'بَنَّاء', tl:'bannāʾ'},
  {id:'berufe-arzt', topic:'berufe', e:'🧑‍⚕️', de:'der Arzt', en:'doctor', ru:'врач', uk:'лікар', ar:'طَبِيب', tl:'ṭabīb'},
  {id:'berufe-koch', topic:'berufe', e:'🧑‍🍳', de:'der Koch', en:'cook', ru:'повар', uk:'кухар', ar:'طَبَّاخ', tl:'ṭabbākh'},
  {id:'berufe-bauer', topic:'berufe', e:'🧑‍🌾', de:'der Bauer', en:'farmer', ru:'фермер', uk:'фермер', ar:'مُزَارِع', tl:'muzāriʿ'},
  {id:'berufe-feuerwehrmann', topic:'berufe', e:'🧑‍🚒', de:'der Feuerwehrmann', en:'firefighter', ru:'пожарный', uk:'пожежник', ar:'إِطْفَائِيّ', tl:'iṭfāʾī'},
  {id:'berufe-pilot', topic:'berufe', e:'🧑‍✈️', de:'der Pilot', en:'pilot', ru:'пилот', uk:'пілот', ar:'طَيَّار', tl:'ṭayyār'},
  {id:'berufe-maler', topic:'berufe', e:'🧑‍🎨', de:'der Maler', en:'painter', ru:'художник', uk:'художник', ar:'رَسَّام', tl:'rassām'},
]);

/* sport: sports, free time, music instruments, a few action verbs */
addWords([
  {id:'sport-fussball', topic:'sport', e:'⚽', de:'der Fußball', en:'football', ru:'футбол', uk:'футбол', ar:'كُرَة قَدَم', tl:'kurat qadam'},
  {id:'sport-tennis', topic:'sport', e:'🎾', de:'das Tennis', en:'tennis', ru:'теннис', uk:'теніс', ar:'تِنِس', tl:'tinis'},
  {id:'sport-schach', topic:'sport', e:'♟️', de:'das Schach', en:'chess', ru:'шахматы', uk:'шахи', ar:'شِطْرَنْج', tl:'shiṭranj'},
  {id:'sport-pokal', topic:'sport', e:'🏆', de:'der Pokal', en:'trophy', ru:'кубок', uk:'кубок', ar:'كَأْس', tl:'kaʾs'},
  {id:'sport-medaille', topic:'sport', e:'🏅', de:'die Medaille', en:'medal', ru:'медаль', uk:'медаль', ar:'مِيدَالِيَّة', tl:'mīdāliyya'},
  {id:'sport-zelt', topic:'sport', e:'⛺', de:'das Zelt', en:'tent', ru:'палатка', uk:'намет', ar:'خَيْمَة', tl:'khayma'},
  {id:'sport-musik', topic:'sport', e:'🎵', de:'die Musik', en:'music', ru:'музыка', uk:'музика', ar:'مُوسِيقَى', tl:'mūsīqā'},
  {id:'sport-gitarre', topic:'sport', e:'🎸', de:'die Gitarre', en:'guitar', ru:'гитара', uk:'гітара', ar:'غِيتَار', tl:'ghītār'},
  {id:'sport-stadion', topic:'sport', e:'🏟️', de:'das Stadion', en:'stadium', ru:'стадион', uk:'стадіон', ar:'مَلْعَب', tl:'malʿab'},
  {id:'sport-trommel', topic:'sport', e:'🥁', de:'die Trommel', en:'drum', ru:'барабан', uk:'барабан', ar:'طَبْل', tl:'ṭabl'},
  {id:'sport-trompete', topic:'sport', e:'🎺', de:'die Trompete', en:'trumpet', ru:'труба', uk:'труба', ar:'بُوق', tl:'būq'},
  {id:'sport-geige', topic:'sport', e:'🎻', de:'die Geige', en:'violin', ru:'скрипка', uk:'скрипка', ar:'كَمَان', tl:'kamān'},
  {id:'sport-laufen', topic:'sport', e:'🏃', de:'laufen', en:'run', ru:'бегать', uk:'бігати', ar:'يَرْكُض', tl:'yarkuḍ'},
  {id:'sport-schwimmen', topic:'sport', e:'🏊', de:'schwimmen', en:'swim', ru:'плавать', uk:'плавати', ar:'يَسْبَح', tl:'yasbaḥ'},
  {id:'sport-schlafen', topic:'sport', e:'😴', de:'schlafen', en:'sleep', ru:'спать', uk:'спати', ar:'يَنَام', tl:'yanām'},
  {id:'sport-tanzen', topic:'sport', e:'💃', de:'tanzen', en:'dance', ru:'танцевать', uk:'танцювати', ar:'يَرْقُص', tl:'yarquṣ'},
  {id:'sport-gehen', topic:'sport', e:'🚶', de:'gehen', en:'walk', ru:'ходить', uk:'ходити', ar:'يَمْشِي', tl:'yamshī'},
  {id:'sport-klettern', topic:'sport', e:'🧗', de:'klettern', en:'climb', ru:'лазить', uk:'лазити', ar:'يَتَسَلَّق', tl:'yatasallaq'},
]);

/* farben: colours as adjectives (lowercase, no article) */
addWords([
  {id:'farben-rot', topic:'farben', e:'🟥', de:'rot', en:'red', ru:'красный', uk:'червоний', ar:'أَحْمَر', tl:'aḥmar'},
  {id:'farben-blau', topic:'farben', e:'🟦', de:'blau', en:'blue', ru:'синий', uk:'синій', ar:'أَزْرَق', tl:'azraq'},
  {id:'farben-gruen', topic:'farben', e:'🟩', de:'grün', en:'green', ru:'зелёный', uk:'зелений', ar:'أَخْضَر', tl:'akhḍar'},
  {id:'farben-gelb', topic:'farben', e:'🟨', de:'gelb', en:'yellow', ru:'жёлтый', uk:'жовтий', ar:'أَصْفَر', tl:'aṣfar'},
  {id:'farben-schwarz', topic:'farben', e:'⬛', de:'schwarz', en:'black', ru:'чёрный', uk:'чорний', ar:'أَسْوَد', tl:'aswad'},
  {id:'farben-lila', topic:'farben', e:'🟪', de:'lila', en:'purple', ru:'фиолетовый', uk:'фіолетовий', ar:'بَنَفْسَجِيّ', tl:'banafsajī'},
]);
