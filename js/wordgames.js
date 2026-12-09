/* ============ WORTSPIELE: word puzzles + vocabulary games in five languages ============
   One word pool, ten games. Words come from the picture word bank (js/wordbank_data*.js: emoji + de/ru/en/ar/uk)
   or from his own words of the day (js/vocab_data*.js). He picks the language he practises and the language of
   the help; every game runs in all five. Always open – this is learning, not play time (XP, capped per day).
   This file: core, hub, Ballon-Rätsel, Buchstabensalat, Lückenwort, Wort-Memory, Wisch-Check.
   js/wordgames2.js: Wortgitter, Kreuzworträtsel, Blasen-Jagd, Hör-Diktat, Buchstaben-Schlange.
   Loaded before app.js; everything runs only when called. */
const WORDBANK = [];
function addWords(list){ list.forEach(w=>WORDBANK.push(w)); }
const WGAMES = {};
let WG = null;

(function(){
Object.assign(I18N, {
  wg_title:{de:'Wortspiele',ru:'Игры со словами',en:'Word games'},
  wg_worldSub:{de:'Rätsel in 5 Sprachen',ru:'Головоломки на 5 языках',en:'Puzzles in 5 languages'},
  wg_arcSub:{de:'10 Wortspiele in 5 Sprachen – zählen als Lernen',ru:'10 игр со словами на 5 языках – это учёба',en:'10 word games in 5 languages – they count as learning'},
  wg_always:{de:'Immer offen',ru:'Всегда открыто',en:'Always open'},
  wg_sub:{de:'Zehn Rätsel und Spiele mit Wörtern – in fünf Sprachen. Immer offen, denn hier lernst du.',ru:'Десять головоломок и игр со словами – на пяти языках. Открыто всегда, ведь здесь ты учишься.',en:'Ten puzzles and games with words – in five languages. Always open, because here you learn.'},
  wg_lang:{de:'Ich übe',ru:'Я тренирую',en:'I practise'},
  wg_help:{de:'Hilfe auf',ru:'Подсказка на',en:'Help in'},
  wg_src:{de:'Wörter',ru:'Слова',en:'Words'},
  wg_srcBank:{de:'🖼️ Bilderwörter',ru:'🖼️ Слова с картинками',en:'🖼️ Picture words'},
  wg_srcVocab:{de:'🗣️ Meine Wörter des Tages',ru:'🗣️ Мои слова дня',en:'🗣️ My words of the day'},
  wg_all:{de:'Alle Themen',ru:'Все темы',en:'All topics'},
  wg_best:{de:'Rekord',ru:'Рекорд',en:'Best'},
  wg_again:{de:'Nochmal',ru:'Ещё раз',en:'Again'},
  wg_other:{de:'Andere Spiele',ru:'Другие игры',en:'Other games'},
  wg_hint:{de:'Tipp',ru:'Подсказка',en:'Hint'},
  wg_check:{de:'Prüfen',ru:'Проверить',en:'Check'},
  wg_next:{de:'Weiter',ru:'Дальше',en:'Next'},
  wg_skip:{de:'Lösung zeigen',ru:'Показать ответ',en:'Show answer'},
  wg_done:{de:'Geschafft!',ru:'Готово!',en:'Done!'},
  wg_words:{de:'Wörter aus dieser Runde',ru:'Слова этого раунда',en:'Words from this round'},
  wg_points:{de:'Punkte',ru:'очков',en:'points'},
  wg_xpCap:{de:'XP für heute voll – Üben lohnt sich trotzdem!',ru:'На сегодня XP уже набраны – но тренироваться всё равно полезно!',en:'XP for today are full – practising still pays off!'},
  wg_few:{de:'Zu wenige passende Wörter. Wähle „Alle Themen“ oder „Bilderwörter“.',ru:'Слишком мало подходящих слов. Выбери «Все темы» или «Слова с картинками».',en:'Not enough matching words. Choose "All topics" or "Picture words".'},
  wg_noUk:{de:'Die Wörter des Tages gibt es nicht auf Ukrainisch – hier spielst du mit den Bilderwörtern.',ru:'Слов дня на украинском нет – здесь ты играешь со словами с картинками.',en:'The words of the day are not in Ukrainian – you play with the picture words here.'},
  wg_word:{de:'Wort',ru:'Слово',en:'Word'},
  wg_right:{de:'Richtig!',ru:'Верно!',en:'Right!'},
  wg_wrong:{de:'Nicht ganz',ru:'Не совсем',en:'Not quite'},
  wg_itWas:{de:'Das Wort war',ru:'Слово было',en:'The word was'},
  wg_moves:{de:'Züge',ru:'ходов',en:'moves'},
  wg_yes:{de:'Passt',ru:'Подходит',en:'Matches'},
  wg_no:{de:'Passt nicht',ru:'Не подходит',en:'No match'},
  wg_swipe:{de:'Wisch nach rechts, wenn das Wort zum Bild passt – sonst nach links.',ru:'Свайп вправо, если слово подходит к картинке, иначе – влево.',en:'Swipe right if the word matches the picture – otherwise left.'},
  wg_mistakes:{de:'Das solltest du dir merken',ru:'Это стоит запомнить',en:'Worth remembering'},
  wg_balloons:{de:'Ballons',ru:'шариков',en:'balloons'},
  wg_build:{de:'Tipp die Buchstaben in der richtigen Reihenfolge.',ru:'Нажимай буквы в правильном порядке.',en:'Tap the letters in the right order.'},
  wg_pickLetter:{de:'Welcher Buchstabe fehlt?',ru:'Какая буква пропущена?',en:'Which letter is missing?'},
  wg_noVoice:{de:'Dieses Gerät hat keine Stimme für {l}. Wähle eine andere Sprache für das Hör-Diktat.',ru:'На этом устройстве нет голоса для языка {l}. Выбери другой язык для диктанта.',en:'This device has no voice for {l}. Choose another language for the dictation.'},
  g_balloon:{de:'Ballon-Rätsel',ru:'Загадка с шариками',en:'Balloon Riddle'},
  g_balloon_s:{de:'Errate das Wort Buchstabe für Buchstabe, bevor alle Ballons platzen.',ru:'Угадай слово по буквам, пока не лопнули все шарики.',en:'Guess the word letter by letter before all balloons pop.'},
  g_scramble:{de:'Buchstabensalat',ru:'Буквенный салат',en:'Letter Salad'},
  g_scramble_s:{de:'Bring die durcheinandergewürfelten Buchstaben in Ordnung.',ru:'Расставь перепутанные буквы по порядку.',en:'Put the jumbled letters in order.'},
  g_gaps:{de:'Lückenwort',ru:'Слово с пропусками',en:'Missing Letters'},
  g_gaps_s:{de:'Welcher Buchstabe fehlt? Achtung, sie sehen sich ähnlich!',ru:'Какой буквы не хватает? Осторожно, они похожи!',en:'Which letter is missing? Careful, they look alike!'},
  g_memory:{de:'Wort-Memory',ru:'Мемори',en:'Word Memory'},
  g_memory_s:{de:'Deck Karten auf und finde die Paare aus Wort und Bild.',ru:'Открывай карточки и находи пары: слово и картинка.',en:'Turn cards and find the pairs of word and picture.'},
  g_check:{de:'Wisch-Check',ru:'Свайп-проверка',en:'Swipe Check'},
  g_check_s:{de:'Passt das Wort zum Bild? Wisch schnell – 60 Sekunden!',ru:'Слово подходит к картинке? Свайпай быстро – 60 секунд!',en:'Does the word match the picture? Swipe fast – 60 seconds!'},
});

/* ---------- languages, letters, keyboards ---------- */
const GL = ['de','ru','en','ar','uk'];
const GL_NAME = {de:'Deutsch', ru:'Русский', en:'English', ar:'العربية', uk:'Українська'};
const GL_FLAG = {de:'de', ru:'ru', en:'gb', ar:'lb', uk:'ua'};
const TTS_CODE = {de:'de-DE', ru:'ru-RU', en:'en-GB', ar:'ar-SA', uk:'uk-UA'};
const HARAKAT = /[ً-ٰٟـ]/g;
const KB = {
  de:['QWERTZUIOPÜ','ASDFGHJKLÖÄ','YXCVBNMß'],
  en:['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'],
  ru:['ЙЦУКЕНГШЩЗХЪ','ФЫВАПРОЛДЖЭ','ЯЧСМИТЬБЮЁ'],
  uk:['ЙЦУКЕНГШЩЗХЇ','ФІВАПРОЛДЖЄ','ЯЧСМИТЬБЮҐ'],
  ar:['ضصثقفغعهخحج','شسيبلاتنمكط','ذءؤرىةوزظدئ','أإآ'],
};
const ALPHA = {}; GL.forEach(l=>{ ALPHA[l] = [...KB[l].join('')]; });
const COMMON = {de:'EEENNIRSATDHULGOMBKWZFÄÖÜ', en:'EEETAOINSRHLDCUMFPGWYB', ru:'ОООЕЕАИНТСРВЛКМДПУЯЫЬГЗБЧЙ', uk:'ОААНИІТЕВРСКЛДМПУЯЗБГЧЙЇЄ', ar:'اللمنيوهربتسعدكفقحج'};
const LOOKALIKE = {
  de:['AEIOUÄÖÜ','BP','DT','GK','FVW','SZß','MN','CK','IJY','ÄE','ÖO','ÜU'], en:['AEIOU','BP','DT','GK','FV','SZC','MN','CK','IYJ'],
  ru:['АОЯ','ЕИЭЁ','ЮУ','ЫИЙ','ШЩЖ','ЧЩ','БП','ДТ','ЗС','ГК','ЬЪ','ВФ'],
  uk:['ІИЇЙ','ЕЄ','ГҐХ','ОА','ШЩЖ','БП','ДТ','ЗС','ЮУ','ЯА','ЬЙ'],
  ar:['بتثني','جحخ','دذ','رز','سش','صض','طظ','عغ','فق','هة','اأإآى','وؤ','يئى','كل'],
};
function up(lang, s){ return lang==='ar' ? s : [...String(s)].map(c=>c==='ß' ? 'ß' : c.toUpperCase()).join(''); }
function article(lang, raw){ if(lang!=='de') return ''; const m = String(raw).match(/^(der|die|das) /); return m ? m[1] : ''; }
function baseWord(lang, raw){
  let s = String(raw||'').trim().split(/\s*[,;\/]\s*/)[0];
  if(lang==='de') s = s.replace(/^(der|die|das) /, '');
  if(lang==='ar') s = s.replace(HARAKAT, '');
  return s.replace(/’/g, "'");
}
function chars(lang, raw){ return [...up(lang, baseWord(lang, raw))]; }
const isL = c=>/\p{L}/u.test(c);
/* strict = letters only (grid games); loose = letters plus ' and - shown as given (guessing games) */
function wordOK(lang, raw, strict, min, max){
  const s = baseWord(lang, raw); if(!s || /\s/.test(s)) return false;
  const n = [...s].filter(isL).length;
  if(n<(min||3) || n>(max||11)) return false;
  return strict ? /^\p{L}+$/u.test(s) : /^[\p{L}'-]+$/u.test(s);
}
function onKb(lang, c){ return ALPHA[lang].includes(c); }
function similar(lang, c, n){
  const out = new Set();
  (LOOKALIKE[lang]||[]).forEach(g=>{ if(g.includes(c)) [...g].forEach(x=>{ if(x!==c) out.add(x); }); });
  const pool = shuf(ALPHA[lang].filter(x=>x!==c && !out.has(x) && x.length===1));
  let arr = shuf([...out]);
  while(arr.length<n && pool.length) arr.push(pool.pop());
  return arr.slice(0, n);
}
function arCls(lang){ return lang==='ar' ? ' wg-ar' : ''; }
function dirOf(lang){ return lang==='ar' ? 'rtl' : 'ltr'; }
function flagOf(l){ return (typeof FLAG!=='undefined' && FLAG[GL_FLAG[l]]) || ''; }

/* ---------- speech (own copy so the speed can change) ---------- */
let VOX = [];
function voices(){ try{ VOX = speechSynthesis.getVoices() || []; }catch(e){ VOX = []; } return VOX; }
if(typeof speechSynthesis!=='undefined'){ voices(); try{ speechSynthesis.addEventListener('voiceschanged', voices); }catch(e){} }
function voiceFor(lang){
  if(typeof speechSynthesis==='undefined') return null;
  if(!VOX.length) voices();
  const code = TTS_CODE[lang].toLowerCase(), two = code.slice(0,2), norm = v=>String(v.lang||'').replace('_','-').toLowerCase();
  return VOX.find(v=>norm(v)===code) || VOX.find(v=>norm(v).startsWith(two)) || null;
}
function hasVoice(lang){ return typeof speechSynthesis!=='undefined' && (!!voiceFor(lang) || !VOX.length); }
function wgSay(lang, text, rate){
  if(typeof speechSynthesis==='undefined' || !text) return false;
  const v = voiceFor(lang); if(VOX.length && !v) return false;
  const u = new SpeechSynthesisUtterance(text); u.lang = TTS_CODE[lang]; if(v) u.voice = v; u.rate = rate || .85;
  try{ speechSynthesis.cancel(); speechSynthesis.speak(u); }catch(e){ return false; }
  return true;
}

/* ---------- settings + per-child state ---------- */
function wd(){
  if(!S.wg) S.wg = {};
  const d = S.wg;
  if(!GL.includes(d.lang)) d.lang = 'de';
  if(!GL.includes(d.help) || d.help===d.lang) d.help = d.lang==='ru' ? 'de' : 'ru';
  if(d.src!=='vocab') d.src = 'bank';
  if(typeof d.topic!=='string') d.topic = '';
  if(!d.best) d.best = {}; if(!d.plays) d.plays = {}; if(!d.xp) d.xp = {};
  return d;
}
const XP_DAY = 120;

/* ---------- the word pool ---------- */
const TOPIC_ICON = {tiere:'🐾', essen:'🍽️', obst:'🥕', schule:'🎒', zuhause:'🏠', kleidung:'👕', koerper:'🖐️', technik:'🧸', natur:'🌳', wetter:'🌦️', stadt:'🚦', sport:'⚽', berufe:'🧑‍🔧', farben:'🎨'};
const TOPIC_NAME = {tiere:{de:'Tiere',ru:'Животные',en:'Animals'}, essen:{de:'Essen & Trinken',ru:'Еда и напитки',en:'Food & drink'}, obst:{de:'Obst & Gemüse',ru:'Фрукты и овощи',en:'Fruit & veg'},
  schule:{de:'Schule',ru:'Школа',en:'School'}, zuhause:{de:'Zuhause',ru:'Дом',en:'Home'}, kleidung:{de:'Kleidung',ru:'Одежда',en:'Clothes'}, koerper:{de:'Körper',ru:'Тело',en:'Body'},
  technik:{de:'Technik & Spielzeug',ru:'Техника и игрушки',en:'Gadgets & toys'}, natur:{de:'Natur',ru:'Природа',en:'Nature'}, wetter:{de:'Wetter',ru:'Погода',en:'Weather'},
  stadt:{de:'Stadt & Verkehr',ru:'Город и транспорт',en:'Town & traffic'}, sport:{de:'Sport & Freizeit',ru:'Спорт и досуг',en:'Sport & free time'}, berufe:{de:'Berufe',ru:'Профессии',en:'Jobs'}, farben:{de:'Farben',ru:'Цвета',en:'Colours'}};
const VCAT_ICON = {schule:'🎒',aufgaben:'📝',mathe:'➗',geometrie:'📐',familie:'👨‍👩‍👧',koerper:'🫀',zeit:'⏰',gefuehle:'💛',essen:'🍎',zuhause:'🏠',verben:'🏃',natur:'🌳',wetter:'🌦️',stadt:'🚦',sport:'⚽',adjektive:'🎨',technik:'💻',sprache:'🔤',erdkunde:'🌍',bio:'🌿',physik:'🔭',geschichte:'🏛️',berufe:'🧑‍🔧',reisen:'✈️',charakter:'🦁',bindewoerter:'🔗',saetze:'💬',denken:'💡'};
function item(w, lang, help, src){
  return {id:w.id, src, e: src==='bank' ? w.e : (VCAT_ICON[w.cat]||'✨'), pic: src==='bank',
    w:w[lang], tl: lang==='ar' ? (w.tl||'') : '', art:article(lang, w[lang]), say:w[lang],
    h:w[help], htl: help==='ar' ? (w.tl||'') : '', lang, help};
}
function wgPool(){
  const d = wd(), lang = d.lang, help = d.help;
  if(d.src==='vocab' && lang!=='uk' && help!=='uk' && typeof VOCAB!=='undefined' && VOCAB.length){
    let list = typeof vocabSeen==='function' ? vocabSeen().map(x=>x.w) : [];
    if(list.length<12) list = VOCAB.slice();
    return list.filter(w=>w[lang] && w[help]).map(w=>item(w, lang, help, 'vocab'));
  }
  return WORDBANK.filter(w=>(!d.topic || w.topic===d.topic) && w[lang] && w[help]).map(w=>item(w, lang, help, 'bank'));
}
function pickItems(pool, n, filter){ return shuf(pool.filter(filter || (()=>true))).slice(0, n); }

/* ---------- small html helpers shared by all games ---------- */
function wordHTML(it, big){
  return `<span class="wg-wd${arCls(it.lang)}${big?' big':''}" dir="${dirOf(it.lang)}">${esc(it.w)}</span>${it.tl ? `<i class="wg-tl">${esc(it.tl)}</i>` : ''}`;
}
function helpHTML(it){ return it.h ? `<span class="wg-help${arCls(it.help)}" dir="${dirOf(it.help)}">${flagOf(it.help)} ${esc(it.h)}</span>` : ''; }
function clueHTML(it, opts){
  const o = opts||{};
  return `<div class="wg-clue"><span class="wg-emo">${it.e}</span><div class="wg-clue-t">${o.noHelp ? '' : helpHTML(it)}${it.art && !o.noArt ? `<small class="wg-art">${t('wg_word')}: <b>${it.art} …</b></small>` : ''}</div></div>`;
}
function sayBtnHTML(it){ return `<button class="vo-say wg-sayb" onclick="event.stopPropagation();wgSayIt('${esc(it.id)}')" aria-label="🔊">🔊</button>`; }
function keyboardHTML(lang, used, fn){
  return `<div class="wg-kb" dir="${dirOf(lang)}">${KB[lang].map(r=>`<div class="wg-kr">${[...r].map(c=>{ const u = used && used[c];
    return `<button class="wg-k${arCls(lang)} ${u||''}" ${u?'disabled':''} onclick="${fn}('${c}')">${c}</button>`; }).join('')}</div>`).join('')}</div>`;
}
function progressHTML(i, n){ return `<div class="wg-dots">${Array.from({length:n}, (_,k)=>`<i class="${k<i?'done':k===i?'cur':''}"></i>`).join('')}</div>`; }

/* ---------- hub ---------- */
function openWordGames(){
  if(typeof typingStop==='function') typingStop();
  wgStop();
  VIEW = {name:'wordgames'}; if(typeof updateTabbar==='function') updateTabbar();
  const d = wd(), pool = wgPool();
  const topics = [...new Set(WORDBANK.map(w=>w.topic))];
  const chip = (on, click, html)=>`<button class="wg-chip ${on?'on':''}" onclick="${click}">${html}</button>`;
  $('#app').innerHTML = `<div class="view wg-hub">
    <button class="back-link" onclick="goHome()">${t('backHome')}</button>
    <section class="world-hero" style="--a:#7c2d92;--b:#f59e0b"><div class="wh-row"><div class="wh-txt"><p class="eyebrow">🧩 Deutsch · Русский · English · العربية · Українська</p><h1>${t('wg_title')}</h1>
      <p class="wh-sub">${t('wg_sub')}</p></div><div class="wh-scene"><div class="sc wg-scene" aria-hidden="true"><span>A</span><span>Я</span><span>ب</span><span>Ї</span><span>Ö</span></div></div></div></section>
    <div class="wg-pick">
      <div class="wg-row"><b>${t('wg_lang')}</b><div class="wg-chips">${GL.map(l=>chip(d.lang===l, `wgSet('lang','${l}')`, `${flagOf(l)} <span class="${arCls(l)}">${GL_NAME[l]}</span>`)).join('')}</div></div>
      <div class="wg-row"><b>${t('wg_help')}</b><div class="wg-chips">${GL.filter(l=>l!==d.lang).map(l=>chip(d.help===l, `wgSet('help','${l}')`, `${flagOf(l)} <span class="${arCls(l)}">${GL_NAME[l]}</span>`)).join('')}</div></div>
      <div class="wg-row"><b>${t('wg_src')}</b><div class="wg-chips">${chip(d.src==='bank', `wgSet('src','bank')`, t('wg_srcBank'))}${typeof VOCAB!=='undefined' && VOCAB.length ? chip(d.src==='vocab', `wgSet('src','vocab')`, t('wg_srcVocab')) : ''}</div></div>
      ${d.src==='bank' ? `<div class="wg-row"><b></b><div class="wg-chips scroll">${chip(!d.topic, `wgSet('topic','')`, '✨ '+t('wg_all'))}${topics.map(tp=>chip(d.topic===tp, `wgSet('topic','${tp}')`, (TOPIC_ICON[tp]||'')+' '+((TOPIC_NAME[tp]||{})[LANG]||(TOPIC_NAME[tp]||{}).de||tp))).join('')}</div></div>` : ''}
      ${d.src==='vocab' && (d.lang==='uk' || d.help==='uk') ? `<p class="soft-note">${t('wg_noUk')}</p>` : ''}
      <p class="wg-count">${pool.length} ${t('vo_words')||'Wörter'}</p>
    </div>
    <section class="cabs wg-cabs">${WG_ORDER.filter(id=>WGAMES[id]).map((id,i)=>{ const G = WGAMES[id];
      return `<button class="cab" style="--a:${G.a};--b:${G.b};--i:${i}" onclick="wgStart('${id}')">
        <span class="cab-ico" aria-hidden="true">${G.ico}</span><b>${t('g_'+id)}</b><small>${t('g_'+id+'_s')}</small>
        <span class="cab-foot"><em>🏆 ${d.best[id]||0}</em><i>▶ ${t('arc_play')||'Play'}</i></span></button>`; }).join('')}</section></div>`;
  window.scrollTo(0,0);
}
const WG_ORDER = ['balloon','scramble','gaps','memory','check','search','cross','bubbles','listen','snake'];
function wgSet(k, v){
  const d = wd(); d[k] = v;
  if(k==='lang' && d.help===v) d.help = v==='ru' ? 'de' : 'ru';
  if(k==='src') d.topic = '';
  save(); sfx('tap'); openWordGames();
}

/* ---------- running a game ---------- */
function wgStart(id){
  const G = WGAMES[id]; if(!G) return;
  wgStop();
  const d = wd(), pool = wgPool();
  const usable = G.filter ? pool.filter(x=>G.filter(x)) : pool;
  if(usable.length < (G.min||6)){ sfx('bad'); toastMsg(t('wg_few')); return; }
  if(G.needVoice && !hasVoice(d.lang)){ sfx('bad'); toastMsg(t('wg_noVoice').replace('{l}', GL_NAME[d.lang])); return; }
  WG = {g:id, lang:d.lang, help:d.help, pool:usable, all:pool, score:0, played:[], miss:[], t0:Date.now(), timers:[]};
  VIEW = {name:'wordgames', play:id}; if(typeof updateTabbar==='function') updateTabbar();
  sfx('tap');
  G.start(WG);
  wgPaint();
}
function wgPaint(){
  if(!WG) return;
  const G = WGAMES[WG.g];
  $('#app').innerHTML = `<div class="view wg-play wg-${WG.g}">
    <div class="wg-top"><button class="wg-x" onclick="wgQuit()" aria-label="${t('wg_other')}">✕</button>
      <b>${G.ico} ${t('g_'+WG.g)}</b><span class="wg-lang">${flagOf(WG.lang)}</span><span class="wg-score" id="wgScore">${WG.score}</span></div>
    <div id="wgStage">${WG.end ? endHTML() : G.html(WG)}</div></div>`;
  if(!WG.end && G.mount) G.mount(WG);
}
/* the game only lives while its screen is on show: leaving the page (home, tabs) ends it */
function alive(){ return !!(WG && document.getElementById('wgStage')); }
function wgStage(){ if(!WG) return; const el = $('#wgStage'); if(!el){ wgStop(); WG = null; return; } const G = WGAMES[WG.g]; el.innerHTML = WG.end ? endHTML() : G.html(WG); if(!WG.end && G.mount) G.mount(WG); }
function wgScore(n){ if(!WG) return; WG.score = Math.max(0, WG.score + n); const el = $('#wgScore'); if(el){ el.textContent = WG.score; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); } }
function wgPlayed(it, ok){ if(!WG || !it) return; if(!WG.played.some(x=>x.id===it.id)) WG.played.push(it); if(ok===false && !WG.miss.some(x=>x.id===it.id)) WG.miss.push(it); }
function wgStop(){ if(!WG) return; (WG.timers||[]).forEach(x=>{ clearInterval(x); clearTimeout(x); }); if(WG.raf) cancelAnimationFrame(WG.raf); const G = WGAMES[WG.g]; if(G && G.stop) G.stop(WG); }
function wgQuit(){ wgStop(); WG = null; openWordGames(); }
function wgLater(fn, ms){ if(!WG) return; const me = WG, id = setTimeout(()=>{ if(WG!==me) return; if(alive()) fn(); else { wgStop(); WG = null; } }, ms); WG.timers.push(id); }
function wgEvery(fn, ms){ if(!WG) return; const me = WG, id = setInterval(()=>{ if(WG!==me){ clearInterval(id); return; } if(alive()) fn(); else { wgStop(); WG = null; } }, ms); WG.timers.push(id); return id; }
function wgFrame(fn){ if(!WG) return; const me = WG; let last = performance.now(); if(me.raf) cancelAnimationFrame(me.raf);
  const loop = now=>{ if(WG!==me) return; if(!alive()){ wgStop(); WG = null; return; } const dt = Math.min(.05, (now-last)/1000); last = now; fn(dt); if(WG===me && !me.end) me.raf = requestAnimationFrame(loop); };
  me.raf = requestAnimationFrame(loop); }
function toastMsg(m){ if(typeof vocabToast==='function') return vocabToast(m); alert(m); }
function wgSayIt(id){ if(!WG) return; const it = WG.played.concat(WG.pool).find(x=>x.id===id); if(it && !wgSay(it.lang, it.say)) toastMsg(t('vo_noVoice')||'🔇'); }

/* finish: pct 0..1 decides stars and XP */
function wgFinish(pct){
  if(!WG || WG.end) return;
  wgStop();
  const d = wd(), id = WG.g, k = todayKey();
  pct = Math.max(0, Math.min(1, pct||0));
  const stars = pct>=.9 ? 3 : pct>=.65 ? 2 : pct>0 ? 1 : 0;
  const rec = WG.score > (d.best[id]||0); if(rec) d.best[id] = WG.score;
  d.plays[id] = (d.plays[id]||0) + 1;
  Object.keys(d.xp).sort().slice(0,-14).forEach(x=>delete d.xp[x]);
  const room = Math.max(0, XP_DAY - (d.xp[k]||0)), want = Math.round(4 + pct*12), got = Math.min(room, want);
  if(got>0){ d.xp[k] = (d.xp[k]||0) + got; if(typeof addXP==='function') addXP(got); }
  save();
  WG.end = {pct, stars, rec, xp:got, capped:room<want};
  sfx(stars>=3 || rec ? 'level' : 'win'); if(stars>=3 && typeof confettiBurst==='function') confettiBurst();
  wgStage();
  if(typeof showPendingCelebrations==='function') setTimeout(showPendingCelebrations, 900);
}
function endHTML(){
  const e = WG.end, id = WG.g, list = WG.played.slice(0, 16);
  const row = it=>`<li><span class="wg-emo sm">${it.e}</span><span class="wg-endw">${wordHTML(it)}</span>${helpHTML(it)}${sayBtnHTML(it)}</li>`;
  return `<div class="wg-end">
    <div class="wg-stars">${[1,2,3].map(i=>`<i class="${i<=e.stars?'on':''}">★</i>`).join('')}</div>
    <h2>${t('wg_done')}</h2>
    <p class="wg-big">${WG.score} ${t('wg_points')}</p>
    <p class="wg-endsub">${e.rec ? '🏆 '+(t('arc_new')||'Neuer Rekord!') : t('wg_best')+': '+(wd().best[id]||0)}${e.xp ? ' · ⚡ +'+e.xp+' XP' : ''}</p>
    ${e.capped ? `<p class="soft-note">${t('wg_xpCap')}</p>` : ''}
    <div class="wg-endbtns"><button class="btn go" onclick="wgStart('${id}')">↻ ${t('wg_again')}</button><button class="btn ghost" onclick="wgQuit()">🧩 ${t('wg_other')}</button></div>
    ${WG.miss.length ? `<h3 class="wg-h3">📌 ${t('wg_mistakes')}</h3><ul class="wg-list miss">${WG.miss.map(row).join('')}</ul>` : ''}
    ${list.length ? `<h3 class="wg-h3">📖 ${t('wg_words')}</h3><ul class="wg-list">${list.map(row).join('')}</ul>` : ''}
  </div>`;
}
/* physical keyboard for the letter games */
addEventListener('keydown', e=>{
  if(!WG || WG.end || VIEW.name!=='wordgames') return;
  if(!$('#modalWrap') || !$('#modalWrap').classList.contains('hidden')) return;
  const G = WGAMES[WG.g]; if(!G || !G.onKey) return;
  if(e.ctrlKey || e.metaKey || e.altKey) return;
  if(e.key==='Escape'){ wgQuit(); return; }
  if(G.onKey(WG, e)) e.preventDefault();
});
function keyChar(lang, e){ if(!e.key || e.key.length!==1) return null; const c = up(lang, e.key); return onKb(lang, c) ? c : null; }

/* ============ 1 · Ballon-Rätsel: guess the letters before the balloons pop ============ */
const BL_COL = ['#ff4d8d','#ffc93c','#19c3f0','#2fd19a','#a77bff','#ff8a3d','#e85fd0'];
const BL_POS = [[58,44],[92,30],[128,26],[164,34],[196,52],[76,78],[176,82]];
function balloonSVG(lives){
  const pop = 7-lives, sink = Math.min(1, pop/7);
  return `<svg class="bl-svg" viewBox="0 0 250 230" aria-hidden="true">
    <path class="bl-sea" d="M0 206 Q 31 196 62 206 T 125 206 T 188 206 T 250 206 V230 H0Z"/>
    <g class="bl-ride" style="transform:translateY(${(sink*46).toFixed(1)}px)">
      ${BL_POS.map((p,i)=>`<g class="bl-b ${i<pop?'pop':''}" style="--d:${i*40}ms"><line x1="${p[0]}" y1="${p[1]+22}" x2="125" y2="142" stroke="rgba(255,255,255,.55)" stroke-width="1.2"/>
        <ellipse cx="${p[0]}" cy="${p[1]}" rx="18" ry="22" fill="${BL_COL[i]}"/><ellipse cx="${p[0]-6}" cy="${p[1]-8}" rx="4" ry="7" fill="rgba(255,255,255,.45)"/>
        <path d="M${p[0]-3} ${p[1]+22} l3 5 l3 -5z" fill="${BL_COL[i]}"/></g>`).join('')}
      <path d="M104 142 h42 l-6 26 h-30z" fill="#c98a4b" stroke="#8a5a2b" stroke-width="2"/>
      <text x="125" y="140" text-anchor="middle" font-size="30">🧸</text>
    </g></svg>`;
}
WGAMES.balloon = {
  ico:'🎈', a:'#0ea5e9', b:'#a855f7', min:5,
  filter:it=>wordOK(it.lang, it.w, false, 3, 12),
  start(s){ s.items = pickItems(s.pool, 6); s.i = 0; this.word(s); },
  word(s){ const it = s.items[s.i]; s.cur = it; s.ch = chars(s.lang, it.w); s.used = {}; s.lives = 7; s.state = '';
    s.ch.forEach(c=>{ if(!onKb(s.lang, c)) s.used[c] = 'given'; }); },
  shown(s, c){ return !!s.used[c] || s.state==='lost'; },
  html(s){
    const it = s.cur;
    const slots = s.ch.map(c=>{ const open = !onKb(s.lang, c) || s.used[c]==='ok' || s.state; return `<span class="bl-slot ${open?'open':''} ${s.state==='lost' && s.used[c]!=='ok' && onKb(s.lang,c)?'miss':''}">${open?c:''}</span>`; }).join('');
    const after = s.state ? `<div class="wg-after ${s.state}"><b>${s.state==='won' ? '🎉 '+t('wg_right') : '💦 '+t('wg_itWas')}</b><div class="wg-solw">${wordHTML(it, true)} ${sayBtnHTML(it)}</div>
      <button class="btn go" onclick="WGAMES.balloon.next()">${s.i+1<s.items.length ? t('wg_next')+' ▶' : '🏁 '+t('wg_done')}</button></div>` : '';
    return `${progressHTML(s.i, s.items.length)}
      <div class="bl-top">${balloonSVG(s.lives)}<div class="bl-lives">🎈 × ${s.lives}</div></div>
      ${clueHTML(it)}
      <div class="bl-word${arCls(s.lang)}" dir="${dirOf(s.lang)}">${slots}</div>
      ${after || `${keyboardHTML(s.lang, s.used, 'wgBalloonKey')}<div class="wg-actions"><button class="btn ghost sm" onclick="WGAMES.balloon.hint()" ${s.lives<=1?'disabled':''}>💡 ${t('wg_hint')} (−1 🎈)</button></div>`}`;
  },
  key(c){
    const s = WG; if(!s || s.state || s.used[c]) return;
    if(s.ch.includes(c)){ s.used[c] = 'ok'; sfx('ok'); }
    else { s.used[c] = 'bad'; s.lives--; sfx('bad'); }
    this.check(s);
  },
  hint(){ const s = WG; if(!s || s.state || s.lives<=1) return; const c = shuf(s.ch.filter(x=>onKb(s.lang,x) && !s.used[x]))[0]; if(!c) return; s.used[c] = 'ok'; s.lives--; sfx('tap'); this.check(s); },
  check(s){
    if(s.ch.every(c=>!onKb(s.lang,c) || s.used[c]==='ok')){ s.state = 'won'; wgScore(10 + s.lives*5); wgPlayed(s.cur, true); sfx('level'); wgSay(s.lang, s.cur.say); }
    else if(s.lives<=0){ s.state = 'lost'; wgPlayed(s.cur, false); }
    wgStage();
  },
  next(){ const s = WG; if(!s) return; s.i++; if(s.i>=s.items.length) return wgFinish(s.score/(s.items.length*45)); this.word(s); wgStage(); },
  onKey(s, e){ if(s.state){ if(e.key==='Enter'){ this.next(); return true; } return false; } const c = keyChar(s.lang, e); if(c){ this.key(c); return true; } return false; },
};

/* ============ 2 · Buchstabensalat: tap the jumbled letters in order ============ */
WGAMES.scramble = {
  ico:'🔀', a:'#f97316', b:'#e11d48', min:6,
  filter:it=>wordOK(it.lang, it.w, false, 3, 10),
  start(s){ s.items = pickItems(s.pool, 8); s.i = 0; this.word(s); },
  word(s){ const it = s.items[s.i]; s.cur = it; s.ch = chars(s.lang, it.w);
    let p = shuf(s.ch.map((_,i)=>i)), g = 0; while(s.ch.length>1 && p.every((x,i)=>s.ch[x]===s.ch[i]) && g++<12) p = shuf(p);
    s.tiles = p; s.built = []; s.state = ''; s.hints = 0; s.bad = false; },
  html(s){
    const it = s.cur, full = s.built.length===s.ch.length;
    const slots = s.ch.map((_,i)=>{ const ti = s.built[i]; return `<button class="sc-slot ${ti!==undefined?'fill':''} ${s.bad&&full?'bad':''} ${s.state?'ok':''}" ${ti===undefined||s.state?'disabled':''} onclick="WGAMES.scramble.back(${i})">${ti!==undefined ? s.ch[s.tiles[ti]] : ''}</button>`; }).join('');
    const tiles = s.tiles.map((ci,ti)=>`<button class="sc-tile${arCls(s.lang)}" ${s.built.includes(ti)||s.state?'disabled':''} onclick="WGAMES.scramble.tap(${ti})">${s.ch[ci]}</button>`).join('');
    return `${progressHTML(s.i, s.items.length)}${clueHTML(it)}
      <p class="wg-inst">${t('wg_build')}</p>
      <div class="sc-row${arCls(s.lang)}" dir="${dirOf(s.lang)}">${slots}</div>
      <div class="sc-tiles" dir="${dirOf(s.lang)}">${tiles}</div>
      ${s.state ? `<div class="wg-after ${s.state}"><b>${s.state==='won' ? '🎉 '+t('wg_right') : '👀 '+t('wg_itWas')}</b><div class="wg-solw">${wordHTML(it, true)} ${sayBtnHTML(it)}</div>
        <button class="btn go" onclick="WGAMES.scramble.next()">${s.i+1<s.items.length ? t('wg_next')+' ▶' : '🏁 '+t('wg_done')}</button></div>`
      : `<div class="wg-actions"><button class="btn ghost sm" onclick="WGAMES.scramble.hint()">💡 ${t('wg_hint')}</button><button class="btn ghost sm" onclick="WGAMES.scramble.give()">🏳️ ${t('wg_skip')}</button></div>`}`;
  },
  tap(ti){ const s = WG; if(!s || s.state || s.built.includes(ti) || s.built.length>=s.ch.length) return; s.built.push(ti); s.bad = false; sfx('tap'); this.test(s); },
  back(i){ const s = WG; if(!s || s.state) return; s.built.splice(i); s.bad = false; sfx('tick'); wgStage(); },
  hint(){ const s = WG; if(!s || s.state) return;
    let k = 0; while(k<s.built.length && s.ch[s.tiles[s.built[k]]]===s.ch[k]) k++;
    s.built.splice(k);
    const ti = s.tiles.findIndex((ci,ti)=>s.ch[ci]===s.ch[k] && !s.built.includes(ti));
    if(ti>=0){ s.built.push(ti); s.hints++; sfx('tap'); } this.test(s); },
  give(){ const s = WG; if(!s || s.state) return; const used = new Set();
    s.built = s.ch.map(c=>{ const ti = s.tiles.findIndex((ci,ti)=>s.ch[ci]===c && !used.has(ti)); used.add(ti); return ti; });
    s.state = 'lost'; wgPlayed(s.cur, false); wgStage(); },
  test(s){
    if(s.built.length<s.ch.length){ wgStage(); return; }
    if(s.built.map(ti=>s.ch[s.tiles[ti]]).join('')===s.ch.join('')){ s.state = 'won'; wgScore(Math.max(4, 15 - s.hints*4)); wgPlayed(s.cur, s.hints===0); sfx('ok'); wgSay(s.lang, s.cur.say); }
    else { s.bad = true; s.wrongs = (s.wrongs||0)+1; sfx('bad'); wgLater(()=>{ if(s.bad && !s.state){ s.built = []; s.bad = false; wgStage(); } }, 750); }
    wgStage();
  },
  next(){ const s = WG; if(!s) return; s.i++; if(s.i>=s.items.length) return wgFinish(s.score/(s.items.length*15)); this.word(s); wgStage(); },
  onKey(s, e){
    if(s.state){ if(e.key==='Enter'){ this.next(); return true; } return false; }
    if(e.key==='Backspace'){ if(s.built.length) this.back(s.built.length-1); return true; }
    const c = keyChar(s.lang, e); if(!c) return false;
    const ti = s.tiles.findIndex((ci,ti)=>s.ch[ci]===c && !s.built.includes(ti)); if(ti>=0) this.tap(ti); return true;
  },
};

/* ============ 3 · Lückenwort: which letter is missing? ============ */
const VOWELS = {de:'AEIOUÄÖÜ', en:'AEIOU', ru:'АЕЁИОУЫЭЮЯ', uk:'АЕЄИІЇОУЮЯ', ar:'اوي'};
WGAMES.gaps = {
  ico:'🧩', a:'#16a34a', b:'#0ea5e9', min:6,
  filter:it=>wordOK(it.lang, it.w, false, 3, 12),
  start(s){ s.items = pickItems(s.pool, 10); s.i = 0; this.word(s); },
  word(s){
    const it = s.items[s.i]; s.cur = it; s.ch = chars(s.lang, it.w); s.state = ''; s.wrong = 0; s.tried = {};
    const idx = s.ch.map((c,i)=>i).filter(i=>onKb(s.lang, s.ch[i]));
    const n = s.ch.length<=4 ? 1 : s.ch.length<=7 ? 2 : 3;
    const vow = shuf(idx.filter(i=>VOWELS[s.lang].includes(s.ch[i]))), rest = shuf(idx.filter(i=>!VOWELS[s.lang].includes(s.ch[i])));
    const look = s.lang==='ar' ? shuf(idx.filter(i=>(LOOKALIKE.ar.some(g=>g.length>1 && g.includes(s.ch[i]))))) : [];
    s.gaps = [...new Set(look.concat(vow, rest))].slice(0, n).sort((a,b)=>a-b);
    s.gi = 0; this.opts(s);
  },
  opts(s){ const c = s.ch[s.gaps[s.gi]]; s.opt = shuf([c].concat(similar(s.lang, c, 3))); s.tried = {}; },
  html(s){
    const it = s.cur;
    const word = s.ch.map((c,i)=>{ const gi = s.gaps.indexOf(i); const open = gi<0 || gi<s.gi || s.state;
      return `<span class="gp-c ${gi>=0?'gap':''} ${gi===s.gi && !s.state?'cur':''} ${gi>=0 && open?'got':''}">${open ? c : '?'}</span>`; }).join('');
    return `${progressHTML(s.i, s.items.length)}${clueHTML(it)}
      <p class="wg-inst">${t('wg_pickLetter')}</p>
      <div class="gp-word${arCls(s.lang)}" dir="${dirOf(s.lang)}">${word}</div>
      ${s.state ? `<div class="wg-after won"><b>🎉 ${t('wg_right')}</b><div class="wg-solw">${wordHTML(it, true)} ${sayBtnHTML(it)}</div>
        <button class="btn go" onclick="WGAMES.gaps.next()">${s.i+1<s.items.length ? t('wg_next')+' ▶' : '🏁 '+t('wg_done')}</button></div>`
      : `<div class="gp-opts${arCls(s.lang)}">${s.opt.map((c,k)=>`<button class="gp-o ${s.tried[c]||''}" ${s.tried[c]?'disabled':''} onclick="WGAMES.gaps.pick(${k})">${c}</button>`).join('')}</div>`}`;
  },
  pick(k){
    const s = WG; if(!s || s.state) return; const c = s.opt[k], want = s.ch[s.gaps[s.gi]];
    if(c===want){ sfx('ok'); s.gi++; if(s.gi>=s.gaps.length){ s.state = 'won'; wgScore(Math.max(2, 10 - s.wrong*3)); wgPlayed(s.cur, s.wrong===0); wgSay(s.lang, s.cur.say); } else this.opts(s); }
    else { s.tried[c] = 'bad'; s.wrong++; sfx('bad'); }
    wgStage();
  },
  next(){ const s = WG; if(!s) return; s.i++; if(s.i>=s.items.length) return wgFinish(s.score/(s.items.length*10)); this.word(s); wgStage(); },
  onKey(s, e){ if(s.state){ if(e.key==='Enter'){ this.next(); return true; } return false; } const n = parseInt(e.key,10); if(n>=1 && n<=4){ this.pick(n-1); return true; } const c = keyChar(s.lang, e); const k = c ? s.opt.indexOf(c) : -1; if(k>=0){ this.pick(k); return true; } return false; },
};

/* ============ 4 · Wort-Memory: pairs of word and picture (or translation) ============ */
WGAMES.memory = {
  ico:'🃏', a:'#6366f1', b:'#ec4899', min:6,
  start(s){
    const n = Math.min(8, s.pool.length); s.items = pickItems(s.pool, n);
    s.cards = shuf(s.items.flatMap((it,i)=>[{p:i, side:'w'}, {p:i, side:'x'}]));
    s.open = []; s.done = {}; s.moves = 0; s.lock = false;
  },
  face(s, c){ const it = s.items[c.p];
    if(c.side==='w') return `<span class="mm-w${arCls(s.lang)}" dir="${dirOf(s.lang)}">${esc(it.w)}</span>`;
    return it.pic ? `<span class="mm-e">${it.e}</span>` : `<span class="mm-h${arCls(s.help)}" dir="${dirOf(s.help)}">${esc(it.h)}</span>`; },
  html(s){
    return `<p class="wg-inst">${t('g_memory_s')} · <b>${s.moves}</b> ${t('wg_moves')}</p>
      <div class="mm-grid n${s.cards.length}">${s.cards.map((c,i)=>{ const shown = s.open.includes(i) || s.done[c.p];
        return `<button class="mm-card ${shown?'up':''} ${s.done[c.p]?'done':''}" onclick="WGAMES.memory.flip(${i})" aria-label="card"><span class="mm-in"><span class="mm-back">?</span><span class="mm-front">${this.face(s,c)}</span></span></button>`; }).join('')}</div>`;
  },
  flip(i){
    const s = WG; if(!s || s.lock) return; const c = s.cards[i];
    if(s.done[c.p] || s.open.includes(i)) return;
    s.open.push(i); sfx('tap');
    if(c.side==='w') wgSay(s.lang, s.items[c.p].say);
    if(s.open.length===2){
      s.moves++; const [a,b] = s.open.map(k=>s.cards[k]);
      if(a.p===b.p){ s.done[a.p] = true; s.open = []; sfx('ok'); wgScore(10); wgPlayed(s.items[a.p], true);
        if(Object.keys(s.done).length===s.items.length){ const n = s.items.length; wgScore(Math.max(0, (n*2 - s.moves)*3)); wgStage(); return wgLater(()=>wgFinish(n/Math.max(n, s.moves - n*0.4)), 700); } }
      else { s.lock = true; wgLater(()=>{ s.open = []; s.lock = false; wgStage(); }, 900); }
    }
    wgStage();
  },
};

/* ============ 5 · Wisch-Check: does the word match the picture? 60 seconds ============ */
WGAMES.check = {
  ico:'👍', a:'#059669', b:'#f59e0b', min:8,
  start(s){ s.left = 60; s.ok = 0; s.bad = 0; s.streak = 0; s.card = null; this.deal(s); },
  deal(s){
    const it = pickItems(s.pool, 1)[0], match = Math.random()<.5;
    let shown = it;
    if(!match){ const other = pickItems(s.pool, 1, x=>x.id!==it.id && x.w!==it.w)[0]; if(other) shown = other; }
    s.card = {it, shown, match:shown===it, dx:0};
  },
  html(s){
    const c = s.card, it = c.it;
    return `<div class="ck-bar"><span class="ck-time" id="ckTime">⏱ ${s.left}</span><span>✅ ${s.ok}</span><span>❌ ${s.bad}</span>${s.streak>=3?`<span class="ck-streak">🔥 ${s.streak}</span>`:''}</div>
      <p class="wg-inst">${t('wg_swipe')}</p>
      <div class="ck-zone"><div class="ck-card" id="ckCard">
        <span class="ck-emo">${it.pic ? it.e : ''}</span>${it.pic ? '' : `<div class="ck-help">${helpHTML(it)}</div>`}
        <span class="ck-w${arCls(s.lang)}" dir="${dirOf(s.lang)}">${esc(c.shown.w)}</span>
        <span class="ck-stamp yes">✓</span><span class="ck-stamp no">✗</span></div></div>
      <div class="ck-btns"><button class="btn ck-no" onclick="WGAMES.check.answer(false)">◀ ✗ ${t('wg_no')}</button><button class="btn ck-yes" onclick="WGAMES.check.answer(true)">${t('wg_yes')} ✓ ▶</button></div>`;
  },
  mount(s){
    if(!s.tick) s.tick = wgEvery(()=>{ s.left--; const el = $('#ckTime'); if(el){ el.textContent = '⏱ '+s.left; el.classList.toggle('low', s.left<=10); } if(s.left<=0) this.over(s); }, 1000);
    const el = $('#ckCard'); if(!el) return;
    let x0 = null, dx = 0;
    el.onpointerdown = e=>{ x0 = e.clientX; dx = 0; el.setPointerCapture(e.pointerId); el.classList.add('drag'); };
    el.onpointermove = e=>{ if(x0===null) return; dx = e.clientX - x0; el.style.transform = `translateX(${dx}px) rotate(${dx/18}deg)`; el.classList.toggle('lean-yes', dx>40); el.classList.toggle('lean-no', dx<-40); };
    el.onpointerup = el.onpointercancel = ()=>{ if(x0===null) return; x0 = null; el.classList.remove('drag');
      if(Math.abs(dx)>80) this.answer(dx>0, dx); else { el.style.transform = ''; el.classList.remove('lean-yes','lean-no'); } };
  },
  answer(yes, dx){
    const s = WG; if(!s || s.left<=0 || s.busy) return;
    const c = s.card, right = yes===c.match;
    if(right){ s.ok++; s.streak++; wgScore(10 + (s.streak%5===0 ? 10 : 0)); sfx(s.streak%5===0 ? 'coin' : 'ok'); wgPlayed(c.it, true); }
    else { s.bad++; s.streak = 0; wgScore(-5); sfx('bad'); wgPlayed(c.it, false); if(!c.match) wgPlayed(c.shown); }
    const el = $('#ckCard'); s.busy = true;
    if(el){ el.classList.add(right?'right':'wrong'); el.style.transform = `translateX(${(dx||0)+(yes?1:-1)*420}px) rotate(${yes?22:-22}deg)`; el.style.opacity = '0'; }
    wgLater(()=>{ s.busy = false; this.deal(s); wgStage(); }, 260);
  },
  over(s){ const n = s.ok + s.bad; wgFinish(n ? (s.ok/n)*Math.min(1, s.ok/15) : 0); },
  onKey(s, e){ if(e.key==='ArrowRight'){ this.answer(true); return true; } if(e.key==='ArrowLeft'){ this.answer(false); return true; } return false; },
};

window.WGK = {GL, GL_NAME, KB, ALPHA, COMMON, LOOKALIKE, up, article, baseWord, chars, wordOK, onKb, similar, arCls, dirOf, flagOf, wgSay, hasVoice, voiceFor, pickItems, clueHTML, wordHTML, helpHTML, sayBtnHTML, keyboardHTML, progressHTML, keyChar, isL, alive, wgFrame, toastMsg};
Object.assign(window, {openWordGames, wgSet, wgStart, wgPaint, wgStage, wgScore, wgPlayed, wgStop, wgQuit, wgLater, wgEvery, wgFinish, wgSayIt, wd_wg:wd,
  wgBalloonKey:c=>WGAMES.balloon.key(c), wgState:()=>WG});
})();
