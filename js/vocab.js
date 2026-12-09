/* ============ WORDS OF THE DAY + WRITING PAD ============
   - every day a fresh handful of words (5–10, set in Admin → Klassen & Fächer): German headword with
     Russian, English and Arabic, the meaning and an example in all four languages
   - the cards pop up each time he logs in; a mini quiz closes the round
   - "Wortschatz" section: today's words, his own dictionary of everything seen so far, a big quiz
   - writing pad: trace letters and short words with a finger (Arabic, Ukrainian)
   Data lives in js/vocab_data*.js (addVocab). Loaded before app.js; everything runs only when called. */
const VOCAB = [];
function addVocab(list){ list.forEach(w=>VOCAB.push(w)); VOCAB._sorted = false; }

(function(){
Object.assign(I18N, {
  vo_title:{de:'Wortschatz',ru:'Словарь',en:'Vocabulary'},
  vo_today:{de:'Wörter des Tages',ru:'Слова дня',en:'Words of the day'},
  vo_todaySub:{de:'Jeden Tag neue Wörter – in vier Sprachen.',ru:'Каждый день новые слова – на четырёх языках.',en:'New words every day – in four languages.'},
  vo_hello:{de:'Deine Wörter für heute',ru:'Твои слова на сегодня',en:'Your words for today'},
  vo_meaning:{de:'Bedeutung',ru:'Значение',en:'Meaning'},
  vo_example:{de:'Beispiel',ru:'Пример',en:'Example'},
  vo_next:{de:'Weiter',ru:'Дальше',en:'Next'},
  vo_prev:{de:'Zurück',ru:'Назад',en:'Back'},
  vo_done:{de:'Alle Wörter gesehen!',ru:'Все слова просмотрены!',en:'All words seen!'},
  vo_doneSub:{de:'Zeig, was hängen geblieben ist.',ru:'Покажи, что запомнилось.',en:'Show what has stuck.'},
  vo_quiz:{de:'Mini-Quiz',ru:'Мини-тест',en:'Mini quiz'},
  vo_bigQuiz:{de:'Großes Quiz',ru:'Большой тест',en:'Big quiz'},
  vo_bigQuizSub:{de:'10 Wörter aus deinem Wörterbuch',ru:'10 слов из твоего словаря',en:'10 words from your dictionary'},
  vo_later:{de:'Später',ru:'Позже',en:'Later'},
  vo_close:{de:'Fertig',ru:'Готово',en:'Done'},
  vo_q_tr:{de:'Was bedeutet dieses Wort?',ru:'Что означает это слово?',en:'What does this word mean?'},
  vo_q_def:{de:'Welches Wort passt zu dieser Erklärung?',ru:'Какое слово подходит к этому объяснению?',en:'Which word fits this explanation?'},
  vo_q_ar:{de:'Welches deutsche Wort ist das auf Arabisch?',ru:'Какое это немецкое слово по-арабски?',en:'Which German word is this in Arabic?'},
  vo_right:{de:'Richtig!',ru:'Верно!',en:'Correct!'},
  vo_wrong:{de:'Richtig wäre:',ru:'Правильно:',en:'The right one:'},
  vo_result:{de:'richtig',ru:'верно',en:'correct'},
  vo_again:{de:'Nochmal ansehen',ru:'Посмотреть ещё раз',en:'Look again'},
  vo_dict:{de:'Mein Wörterbuch',ru:'Мой словарь',en:'My dictionary'},
  vo_dictSub:{de:'Alle Wörter, die du schon bekommen hast.',ru:'Все слова, которые ты уже получил.',en:'Every word you have had so far.'},
  vo_search:{de:'Wort suchen …',ru:'Найти слово …',en:'Search a word …'},
  vo_words:{de:'Wörter',ru:'слов',en:'words'},
  vo_days:{de:'Tage',ru:'дней',en:'days'},
  vo_open:{de:'Ansehen',ru:'Смотреть',en:'Open'},
  vo_noVoice:{de:'Für diese Sprache hat dieses Gerät keine Stimme.',ru:'На этом устройстве нет голоса для этого языка.',en:'This device has no voice for this language.'},
  vo_empty:{de:'Noch keine Wörter – morgen geht es los.',ru:'Слов пока нет – начнём завтра.',en:'No words yet – we start tomorrow.'},
  vo_listen:{de:'Anhören',ru:'Послушать',en:'Listen'},
  vo_readAr:{de:'so liest man es',ru:'так это читается',en:'how to read it'},
  vo_quizDone:{de:'Quiz geschafft',ru:'Тест пройден',en:'Quiz done'},
  tr_btn:{de:'Schreiben üben',ru:'Тренировать письмо',en:'Practise writing'},
  tr_title:{de:'Schreib-Pad',ru:'Пропись',en:'Writing pad'},
  tr_hint:{de:'Fahre die Form mit dem Finger oder der Maus nach.',ru:'Обведи форму пальцем или мышью.',en:'Trace the shape with your finger or the mouse.'},
  tr_rtl:{de:'Arabisch schreibt man von rechts nach links ←',ru:'По-арабски пишут справа налево ←',en:'Arabic is written from right to left ←'},
  tr_clear:{de:'Löschen',ru:'Стереть',en:'Clear'},
  ad_vocab:{de:'Wörter des Tages',ru:'Слова дня',en:'Words of the day'},
  ad_voOn:{de:'Wörter des Tages aktiv',ru:'Слова дня включены',en:'Words of the day active'},
  ad_voPopup:{de:'Bei jeder Anmeldung automatisch zeigen',ru:'Показывать при каждом входе',en:'Show automatically at every login'},
  ad_voPerDay:{de:'Wörter pro Tag (5–10)',ru:'Слов в день (5–10)',en:'Words per day (5–10)'},
  ad_voSeen:{de:'Wörter bekommen',ru:'слов получено',en:'words received'},
  ad_voQuiz:{de:'Quiz heute',ru:'тест сегодня',en:'quiz today'},
  ad_voPool:{de:'Wörter im Vorrat',ru:'слов в запасе',en:'words in the pool'},
});

const LANGS = ['de','ru','en','ar'];
const LANG_NAME = {de:'Deutsch', ru:'Русский', en:'English', ar:'عربي'};
const LANG_FLAG = {de:'de', ru:'ru', en:'gb', ar:'lb'};
const TTS = {de:'de-DE', ru:'ru-RU', en:'en-GB', ar:'ar-SA', uk:'uk-UA'};
const CAT = {
  schule:['🎒','#5b4bff','#19c3f0',{de:'Schule',ru:'Школа',en:'School'}], aufgaben:['📝','#7c3aed','#ec4899',{de:'Aufgaben-Wörter',ru:'Слова из заданий',en:'Task words'}],
  mathe:['➗','#2563eb','#22d3ee',{de:'Mathe',ru:'Математика',en:'Maths'}], geometrie:['📐','#0e7490','#34d399',{de:'Geometrie',ru:'Геометрия',en:'Geometry'}],
  familie:['👨‍👩‍👧‍👦','#be185d','#fb7185',{de:'Familie & Menschen',ru:'Семья и люди',en:'Family & people'}], koerper:['🫀','#b91c1c','#fb923c',{de:'Körper',ru:'Тело',en:'Body'}],
  zeit:['⏰','#4338ca','#a78bfa',{de:'Zeit',ru:'Время',en:'Time'}], gefuehle:['💛','#c2410c','#fbbf24',{de:'Gefühle',ru:'Чувства',en:'Feelings'}],
  essen:['🍎','#b45309','#f59e0b',{de:'Essen & Trinken',ru:'Еда и напитки',en:'Food & drink'}], zuhause:['🏠','#0f766e','#2dd4bf',{de:'Zuhause',ru:'Дом',en:'Home'}],
  verben:['🏃','#1d4ed8','#60a5fa',{de:'Verben',ru:'Глаголы',en:'Verbs'}], natur:['🌳','#15803d','#86efac',{de:'Natur',ru:'Природа',en:'Nature'}],
  wetter:['🌦️','#0369a1','#7dd3fc',{de:'Wetter',ru:'Погода',en:'Weather'}], stadt:['🚦','#475569','#38bdf8',{de:'Stadt & Verkehr',ru:'Город и транспорт',en:'Town & traffic'}],
  sport:['⚽','#166534','#facc15',{de:'Sport & Freizeit',ru:'Спорт и досуг',en:'Sport & free time'}], adjektive:['🎨','#9d174d','#f472b6',{de:'Wie-Wörter',ru:'Прилагательные',en:'Describing words'}],
  technik:['💻','#0f172a','#0e7490',{de:'Technik',ru:'Техника',en:'Technology'}], sprache:['🔤','#be123c','#fb923c',{de:'Grammatik-Wörter',ru:'Слова о грамматике',en:'Grammar words'}],
  erdkunde:['🌍','#0369a1','#10b981',{de:'Erdkunde',ru:'География',en:'Geography'}], bio:['🌿','#15803d','#65d46e',{de:'Biologie',ru:'Биология',en:'Biology'}],
  physik:['🔭','#4338ca','#c026d3',{de:'Naturwissenschaft',ru:'Естествознание',en:'Science'}], geschichte:['🏛️','#92400e','#d97706',{de:'Geschichte & Gesellschaft',ru:'История и общество',en:'History & society'}],
  berufe:['🧑‍🔧','#334155','#f59e0b',{de:'Berufe',ru:'Профессии',en:'Jobs'}], reisen:['✈️','#0e7490','#fbbf24',{de:'Reisen',ru:'Путешествия',en:'Travel'}],
  charakter:['🦁','#b45309','#f43f5e',{de:'Charakter',ru:'Характер',en:'Character'}], bindewoerter:['🔗','#6d28d9','#22d3ee',{de:'Verbindungswörter',ru:'Слова-связки',en:'Linking words'}],
  saetze:['💬','#0f766e','#a3e635',{de:'Nützliche Sätze',ru:'Полезные фразы',en:'Useful phrases'}], denken:['💡','#a16207','#fde047',{de:'Denken & Meinung',ru:'Мысли и мнение',en:'Thinking & opinion'}],
};
function catOf(w){ return CAT[w.cat] || ['✨','#6d5cff','#19c3f0',{de:w.cat||'',ru:w.cat||'',en:w.cat||''}]; }
function L3(o){ return o[LANG] || o.de; }

/* ---------- settings + per-child state ---------- */
function vocabCfg(){
  const s = settings(); if(!s.vocab) s.vocab = {};
  const c = s.vocab;
  if(c.enabled===undefined) c.enabled = true;
  if(c.popup===undefined) c.popup = true;
  if(!(c.perDay>=5 && c.perDay<=10)) c.perDay = 7;
  return c;
}
function vd(){
  if(!S.vocab) S.vocab = {};
  const d = S.vocab;
  if(!d.days) d.days = {}; if(!d.known) d.known = {}; if(!d.quiz) d.quiz = {};
  if(!(d.next>=0)) d.next = 0;
  return d;
}
function vocabList(){
  if(!VOCAB._sorted){ VOCAB.sort((a,b)=>(a.set-b.set) || String(a.id).localeCompare(String(b.id))); VOCAB._sorted = true; VOCAB._byId = {}; VOCAB.forEach(w=>VOCAB._byId[w.id] = w); }
  return VOCAB;
}
function wordById(id){ vocabList(); return VOCAB._byId[id]; }
function daySlice(e){ const all = vocabList(); if(!all.length) return []; return Array.from({length:e.n}, (_,i)=>all[(e.from+i) % all.length]); }
/* today's words: the pointer only moves on days he actually opens the site, so no word is skipped */
function vocabToday(){
  const all = vocabList(); if(!all.length) return [];
  const d = vd(), k = todayKey();
  if(!d.days[k]){ const n = vocabCfg().perDay; d.days[k] = {from:d.next % all.length, n}; d.next += n; save(); }
  return daySlice(d.days[k]);
}
function vocabSeen(){
  const d = vd(), seen = new Map();
  Object.keys(d.days).sort().reverse().forEach(k=>daySlice(d.days[k]).forEach(w=>{ if(!seen.has(w.id)) seen.set(w.id, {w, day:k}); }));
  return [...seen.values()];
}
function vocabProgress(){ const all = vocabList().length; return all ? Math.min(1, vocabSeen().length/all) : 0; }

/* ---------- speech ---------- */
let VOICES = [];
function loadVoices(){ try{ VOICES = speechSynthesis.getVoices() || []; }catch(e){ VOICES = []; } }
if(typeof speechSynthesis!=='undefined'){ loadVoices(); try{ speechSynthesis.addEventListener('voiceschanged', loadVoices); }catch(e){} }
function vocabSay(lang, text){
  if(typeof speechSynthesis==='undefined' || !text) return;
  if(!VOICES.length) loadVoices();
  const code = TTS[lang] || lang, two = code.slice(0,2).toLowerCase();
  const norm = v => String(v.lang||'').replace('_','-').toLowerCase();
  const voice = VOICES.find(v=>norm(v)===code.toLowerCase()) || VOICES.find(v=>norm(v).startsWith(two));
  if(VOICES.length && !voice){ vocabToast(t('vo_noVoice')); return; }
  const u = new SpeechSynthesisUtterance(text); u.lang = code; if(voice) u.voice = voice; u.rate = .85;
  speechSynthesis.cancel(); speechSynthesis.speak(u);
}
function vocabToast(msg){
  let el = document.getElementById('voToast');
  if(!el){ el = document.createElement('div'); el.id = 'voToast'; el.className = 'vo-toast'; document.body.appendChild(el); }
  el.textContent = msg; el.classList.add('show'); clearTimeout(el._t); el._t = setTimeout(()=>el.classList.remove('show'), 2600);
}
/* one listener for every 🔊 button: data-say="lang" data-id="word id" data-f="de|ex|def" */
document.addEventListener('click', e=>{
  const b = e.target.closest ? e.target.closest('[data-say]') : null; if(!b) return;
  e.stopPropagation();
  const lang = b.dataset.say, w = wordById(b.dataset.id), f = b.dataset.f || 'w';
  if(b.dataset.text){ vocabSay(lang, b.dataset.text); return; }
  if(!w) return;
  vocabSay(lang, f==='w' ? w[lang] : (w[f]||{})[lang]);
});
function sayBtn(lang, id, f){ return `<button class="vo-say" data-say="${lang}" data-id="${esc(id)}" data-f="${f||'w'}" aria-label="${t('vo_listen')}" title="${t('vo_listen')}">🔊</button>`; }

/* ---------- one word card ---------- */
let VO = null;   // open round: {words, i, lang, quiz}
function flag(code){ return (typeof FLAG!=='undefined' && FLAG[code]) || ''; }
function cardHTML(w, i, n, lang){
  const c = catOf(w);
  const row = (l, extra)=>`<li><span class="vc-fl">${flag(LANG_FLAG[l])}</span><span class="vc-t ${l==='ar'?'ar':''}" ${l==='ar'?'lang="ar" dir="rtl"':''}>${esc(w[l])}</span>${extra||''}${sayBtn(l, w.id)}</li>`;
  const tl = (lang==='ar');
  return `<article class="vc" style="--a:${c[1]};--b:${c[2]}">
    <header class="vc-head"><span class="vc-cat">${c[0]} ${esc(L3(c[3]))}</span>${n>1?`<span class="vc-n">${i+1} / ${n}</span>`:''}</header>
    <div class="vc-word"><h2>${esc(w.de)}</h2>${sayBtn('de', w.id)}</div>
    <ul class="vc-tr">${row('ru')}${row('en')}${row('ar', `<i class="vc-tl">${esc(w.tl)}</i>`)}</ul>
    <div class="vc-tabs" role="tablist">${LANGS.map(l=>`<button role="tab" class="${l===lang?'on':''}" aria-selected="${l===lang}" onclick="vocabLang('${l}')">${flag(LANG_FLAG[l])}<span>${LANG_NAME[l]}</span></button>`).join('')}</div>
    <div class="vc-body">
      <div class="vc-block"><small>${t('vo_meaning')}</small><p class="${tl?'ar':''}" ${tl?'lang="ar" dir="rtl"':''}>${esc(w.def[lang])}</p>${tl?`<p class="vc-tlp">${esc(w.defTl||'')}</p>`:''}${sayBtn(lang, w.id, 'def')}</div>
      <div class="vc-block ex"><small>${t('vo_example')}</small><p class="${tl?'ar':''}" ${tl?'lang="ar" dir="rtl"':''}>${esc(w.ex[lang])}</p>${tl?`<p class="vc-tlp">${esc(w.exTl||'')}</p>`:''}${sayBtn(lang, w.id, 'ex')}</div>
    </div></article>`;
}
function defaultLang(){ return LANG==='ru' ? 'ru' : LANG==='en' ? 'en' : 'de'; }

/* ---------- the round: cards → finish slide → quiz ---------- */
function openVocabRound(words, start, opts){
  if(!words || !words.length) return;
  opts = opts || {};
  VO = {words, i:start||0, lang:(VO && VO.lang) || defaultLang(), single:!!opts.single, today:!!opts.today, quiz:null};
  paintRound(true);
}
function paintRound(first){
  if(!VO) return;
  const n = VO.words.length, end = VO.i>=n;
  const dots = VO.single ? '' : `<div class="vr-dots">${VO.words.map((_,j)=>`<i class="${j<VO.i?'done':j===VO.i?'cur':''}"></i>`).join('')}<i class="fin ${end?'cur':''}">★</i></div>`;
  let body;
  if(end){
    body = `<div class="vr-end"><div class="celeb-ico">🎉</div><h3>${t('vo_done')}</h3><p>${t('vo_doneSub')}</p>
      <div class="wheel-actions"><button class="btn go" onclick="vocabQuizStart()">🎯 ${t('vo_quiz')}</button>
      <button class="btn ghost" onclick="vocabStep(-${n})">${t('vo_again')}</button>
      <button class="btn ghost" onclick="vocabClose()">${t('vo_later')}</button></div></div>`;
  } else {
    body = cardHTML(VO.words[VO.i], VO.i, VO.single?1:n, VO.lang) +
      (VO.single ? `<div class="vr-nav"><button class="btn primary" onclick="vocabClose()">${t('vo_close')}</button></div>`
        : `<div class="vr-nav"><button class="btn ghost" ${VO.i===0?'disabled':''} onclick="vocabStep(-1)">◀ ${t('vo_prev')}</button>
           <button class="btn primary" onclick="vocabStep(1)">${t('vo_next')} ▶</button></div>`);
  }
  const html = `<button class="close-x" onclick="vocabClose()" aria-label="${t('vo_close')}">✕</button>
    ${VO.single ? '' : `<p class="eyebrow vr-eye">${VO.today ? t('vo_hello') : t('vo_title')}</p>`}${dots}<div class="vr-stage" id="vrStage">${body}</div>`;
  if(first || !document.getElementById('vrStage')) showModal(html, 'vocab-modal');
  else { const box = document.getElementById('modalBox'); box.innerHTML = html; box.scrollTop = 0; }
}
function vocabStep(d){
  if(!VO) return;
  VO.i = Math.max(0, Math.min(VO.words.length, VO.i + d));
  if(typeof sfx==='function') sfx(VO.i>=VO.words.length ? 'ok' : 'tap');
  paintRound(false);
}
function vocabLang(l){ if(!VO) return; VO.lang = l; paintRound(false); }
function vocabClose(){ VO = null; try{ speechSynthesis.cancel(); }catch(e){} closeModal(); if(VIEW.name==='vocab') openVocab(); else if(typeof showPendingCelebrations==='function') setTimeout(showPendingCelebrations, 250); }

/* ---------- quiz ---------- */
function pickN(arr, n, not){ const a = arr.filter(x=>!not.includes(x)); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a.slice(0,n); }
function makeQuiz(words){
  const pool = vocabList();
  return words.map((w,qi)=>{
    const kind = ['tr','def','ar'][qi % 3];
    const wrong = pickN(words.concat(pickN(pool, 12, words)), 3, [w]);
    const opts = pickN([w].concat(wrong), 4, []);
    return {w, kind, opts};
  });
}
function vocabQuizStart(words, big){
  const ws = words || (VO && VO.words) || vocabToday(); if(!ws.length) return;
  VO = {words:ws, i:0, lang:(VO && VO.lang) || defaultLang(), today:!big, big:!!big, quiz:{qs:makeQuiz(ws), i:0, ok:0, picked:null}};
  paintQuiz(true);
}
function quizOptLabel(q, o){
  if(q.kind==='tr') return LANG==='de' ? esc(o.def.de) : esc(o[LANG==='en'?'en':'ru']);
  return esc(o.de);
}
function paintQuiz(first){
  const Q = VO.quiz, n = Q.qs.length;
  let html;
  if(Q.i>=n){
    const pct = Math.round(Q.ok/n*100), d = vd(), k = todayKey();
    let xp = 0;
    if(!VO.big){ if(d.quiz[k]===undefined) xp = addXP(Q.ok*3); d.quiz[k] = Math.max(d.quiz[k]||0, pct); }
    else { const bk = 'big:'+k; if(d.quiz[bk]===undefined) xp = addXP(Q.ok*2); d.quiz[bk] = Math.max(d.quiz[bk]||0, pct); }
    save();
    if(pct>=80){ sfx('win'); if(pct===100 && typeof confettiBurst==='function') confettiBurst(); }
    html = `<div class="vr-end"><div class="celeb-ico">${pct>=80?'🏆':'💪'}</div><h3>${t('vo_quizDone')}</h3>
      <p class="celeb-big">${Q.ok} / ${n} ${t('vo_result')}</p>${xp?`<p class="celeb-spin">⚡ +${xp} XP</p>`:''}
      <div class="wheel-actions"><button class="btn primary" onclick="vocabClose()">${t('vo_close')}</button>
      <button class="btn ghost" onclick="openVocabRound(VO_WORDS(),0,{today:${!VO.big}})">${t('vo_again')}</button></div></div>`;
  } else {
    const q = Q.qs[Q.i], w = q.w, done = Q.picked!==null;
    const prompt = q.kind==='tr' ? `<h2 class="vq-word">${esc(w.de)}</h2>`
      : q.kind==='def' ? `<p class="vq-def">${esc(w.def[defaultLang()])}</p>`
      : `<h2 class="vq-word ar" lang="ar" dir="rtl">${esc(w.ar)}</h2><p class="vq-tl">${esc(w.tl)} ${sayBtn('ar', w.id)}</p>`;
    html = `<p class="eyebrow vr-eye">🎯 ${VO.big ? t('vo_bigQuiz') : t('vo_quiz')} · ${Q.i+1} / ${n}</p>
      <div class="pbar vq-bar"><div style="width:${Q.i/n*100}%"></div></div>
      <p class="vq-ask">${t('vo_q_'+q.kind)}</p>${prompt}
      <div class="vq-opts">${q.opts.map((o,j)=>`<button class="vq-opt ${done ? (o===w ? 'right' : j===Q.picked ? 'wrong' : 'dim') : ''}" ${done?'disabled':''} onclick="vocabAnswer(${j})">${quizOptLabel(q, o)}</button>`).join('')}</div>
      ${done ? `<p class="vq-fb ${q.opts[Q.picked]===w?'ok':'no'}">${q.opts[Q.picked]===w ? '✔ '+t('vo_right') : '✘ '+t('vo_wrong')+' <b>'+esc(w.de)+'</b> – '+esc(w[defaultLang()==='de'?'en':defaultLang()])}</p>
        <div class="vr-nav"><button class="btn primary" onclick="vocabQuizNext()">${t('vo_next')} ▶</button></div>` : ''}`;
  }
  html = `<button class="close-x" onclick="vocabClose()" aria-label="${t('vo_close')}">✕</button><div class="vr-stage">${html}</div>`;
  if(first) showModal(html, 'vocab-modal'); else { const box = document.getElementById('modalBox'); box.innerHTML = html; box.scrollTop = 0; }
}
window.VO_WORDS = ()=> (VO && VO.words) || vocabToday();
function vocabAnswer(j){
  const Q = VO && VO.quiz; if(!Q || Q.picked!==null) return;
  const q = Q.qs[Q.i]; Q.picked = j;
  if(q.opts[j]===q.w){ Q.ok++; const kn = vd().known; kn[q.w.id] = (kn[q.w.id]||0)+1; sfx('ok'); } else sfx('bad');
  paintQuiz(false);
}
function vocabQuizNext(){ const Q = VO && VO.quiz; if(!Q) return; Q.i++; Q.picked = null; paintQuiz(false); }

/* ---------- pop-up at login ---------- */
function vocabOnEnter(){
  if(typeof LOGGED_IN==='undefined' || !LOGGED_IN) return;
  const c = vocabCfg(); if(!c.enabled || !c.popup || !vocabList().length) return;
  if(VIEW.name!=='home' || !document.getElementById('modalWrap').classList.contains('hidden')) return;
  openVocabRound(vocabToday(), 0, {today:true});
}

/* ---------- the Wortschatz section ---------- */
let VO_FILTER = '';
function miniCard(w, onclick){
  const c = catOf(w), kn = (vd().known[w.id]||0);
  return `<button class="vm" style="--a:${c[1]};--b:${c[2]}" onclick="${onclick}"><span class="vm-ico">${c[0]}</span>
    <b>${esc(w.de)}</b><small>${esc(w.ru)} · ${esc(w.en)}</small><span class="vm-ar ar" lang="ar" dir="rtl">${esc(w.ar)}</span>${kn?`<i class="vm-k">${'★'.repeat(Math.min(3,kn))}</i>`:''}</button>`;
}
function openVocab(){
  if(typeof typingStop==='function') typingStop();
  VIEW = {name:'vocab'}; updateTabbar();
  const today = vocabToday(), seen = vocabSeen(), d = vd(), all = vocabList().length;
  const days = Object.keys(d.days).length, q = d.quiz[todayKey()];
  const f = VO_FILTER.trim().toLowerCase();
  const list = f ? seen.filter(x=>[x.w.de,x.w.ru,x.w.en,x.w.ar,x.w.tl].some(s=>String(s).toLowerCase().includes(f))) : seen;
  const byDay = {}; list.forEach(x=>{ (byDay[x.day] = byDay[x.day] || []).push(x.w); });
  $('#app').innerHTML = `<div class="view view-vocab">
    <button class="back-link" onclick="goHome()">${t('backHome')}</button>
    <section class="world-hero" style="--a:#134e4a;--b:#14b8a6"><div class="wh-row"><div class="wh-txt"><p class="eyebrow">🗣️ Deutsch · Русский · English · عربي</p><h1>${t('vo_title')}</h1>
      <div class="wh-stats">${ringSVG(vocabProgress(), 54)}<div><b>${seen.length} / ${all} ${t('vo_words')}</b><small>${days} ${t('vo_days')}${q!==undefined?' · 🎯 '+q+'%':''}</small></div></div></div>
      <div class="wh-scene">${subjScene('vocab')}</div></div></section>
    ${today.length ? `<button class="resume" style="--a:#0f766e;--b:#f59e0b;--p:1;margin-top:14px" onclick="openVocabRound(vocabToday(),0,{today:true})"><span class="resume-fill"></span><span class="resume-ico">🗣️</span>
      <span class="resume-txt"><small>${today.length} ${t('vo_words')}</small><b>${t('vo_today')}</b></span><span class="resume-go">▶</span></button>
    <div class="vm-grid">${today.map((w,i)=>miniCard(w, `openVocabRound(vocabToday(),${i},{today:true})`)).join('')}</div>
    <div class="vo-actions"><button class="btn go" onclick="vocabQuizStart(vocabToday())">🎯 ${t('vo_quiz')}</button>
      ${seen.length>=10 ? `<button class="btn ghost" onclick="vocabBigQuiz()">🏆 ${t('vo_bigQuiz')} <small>· ${t('vo_bigQuizSub')}</small></button>` : ''}</div>` : `<p class="soft-note">${t('vo_empty')}</p>`}
    ${typeof openWordGames==='function' && WORDBANK.length ? `<button class="resume" style="--a:#7c2d92;--b:#f59e0b;--p:1;margin-top:14px" onclick="openWordGames()"><span class="resume-fill"></span><span class="resume-ico">🧩</span>
      <span class="resume-txt"><small>${t('wg_worldSub')}</small><b>${t('wg_title')}</b></span><span class="resume-go">▶</span></button>` : ''}
    <h2 class="sec-title" style="margin-top:22px">📖 ${t('vo_dict')}</h2><p class="sec-sub">${t('vo_dictSub')}</p>
    <input class="vo-search" id="voSearch" type="search" placeholder="${t('vo_search')}" value="${esc(VO_FILTER)}" oninput="vocabFilter(this.value)">
    <div id="voDict">${dictHTML(byDay)}</div></div>`;
  window.scrollTo(0,0);
}
function dictHTML(byDay){
  const keys = Object.keys(byDay).sort().reverse();
  if(!keys.length) return `<p class="soft-note">–</p>`;
  return keys.map(k=>`<h3 class="vo-day">${typeof fmtDayLabel==='function' ? fmtDayLabel(k) : k}</h3><div class="vm-grid">${byDay[k].map(w=>miniCard(w, `vocabOne('${w.id}')`)).join('')}</div>`).join('');
}
function vocabFilter(v){
  VO_FILTER = v; const f = v.trim().toLowerCase();
  const seen = vocabSeen(), list = f ? seen.filter(x=>[x.w.de,x.w.ru,x.w.en,x.w.ar,x.w.tl].some(s=>String(s).toLowerCase().includes(f))) : seen;
  const byDay = {}; list.forEach(x=>{ (byDay[x.day] = byDay[x.day] || []).push(x.w); });
  const box = document.getElementById('voDict'); if(box) box.innerHTML = dictHTML(byDay);
}
function vocabOne(id){ const w = wordById(id); if(w) openVocabRound([w], 0, {single:true}); }
function vocabBigQuiz(){ const seen = vocabSeen().map(x=>x.w); vocabQuizStart(pickN(seen, 10, []), true); }

/* ---------- admin block (Klassen & Fächer) ---------- */
function adminVocabBlock(){
  const c = vocabCfg(), d = vd(), q = d.quiz[todayKey()];
  return `<h3 style="margin-top:18px">🗣️ ${t('ad_vocab')}</h3>
  <div class="stat-grid">${statBox('📚', vocabList().length, t('ad_voPool'))}${statBox('🗣️', vocabSeen().length, t('ad_voSeen'))}${statBox('🎯', q===undefined?'–':q+'%', t('ad_voQuiz'))}</div>
  <div class="rule-grid" style="margin-top:10px">
    <label><input type="checkbox" ${c.enabled?'checked':''} onchange="setVocabRule('enabled', this.checked)"> ${t('ad_voOn')}</label>
    <label><input type="checkbox" ${c.popup?'checked':''} onchange="setVocabRule('popup', this.checked)"> ${t('ad_voPopup')}</label>
    <label>${t('ad_voPerDay')} <input type="number" min="5" max="10" value="${c.perDay}" onchange="setVocabRule('perDay', this.value)"></label>
  </div>`;
}
function setVocabRule(k, v){
  const c = vocabCfg();
  if(k==='perDay'){ const n = Math.round(Number(v)); if(!(n>=5 && n<=10)) { renderAdmin(); return; } c.perDay = n; }
  else c[k] = !!v;
  touchSettings(); renderAdmin();
}

/* ============ writing pad ============ */
let TR = null;
const AR_RE = /[؀-ۿ]/;
function openTrace(key){
  const items = (typeof TRACE!=='undefined' && TRACE[key]) || []; if(!items.length) return;
  TR = {items, i:0, key};
  showModal(`<button class="close-x" onclick="closeTrace()">✕</button><h3>✍️ ${t('tr_title')}</h3>
    <p class="hint" id="trHint"></p>
    <div class="tr-wrap"><canvas id="trCanvas" width="640" height="420"></canvas></div>
    <div class="tr-bar"><button class="btn ghost" onclick="traceStep(-1)">◀</button><span id="trN"></span>
      <button class="btn ghost" onclick="traceClear()">⟲ ${t('tr_clear')}</button><button class="vo-say big" id="trSay">🔊</button>
      <button class="btn primary" onclick="traceStep(1)">▶</button></div>`, 'trace-modal');
  const cv = document.getElementById('trCanvas'), c = cv.getContext('2d');
  let down = false, last = null;
  const pos = e=>{ const r = cv.getBoundingClientRect(); return {x:(e.clientX-r.left)*cv.width/r.width, y:(e.clientY-r.top)*cv.height/r.height}; };
  cv.addEventListener('pointerdown', e=>{ down = true; last = pos(e); try{ cv.setPointerCapture(e.pointerId); }catch(x){} c.beginPath(); c.arc(last.x,last.y,6,0,Math.PI*2); c.fillStyle = '#ff4d8d'; c.fill(); e.preventDefault(); });
  cv.addEventListener('pointermove', e=>{ if(!down) return; const p = pos(e); c.strokeStyle = '#ff4d8d'; c.lineWidth = 12; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(last.x,last.y); c.lineTo(p.x,p.y); c.stroke(); last = p; e.preventDefault(); });
  const up = ()=>{ down = false; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('pointerleave', up);
  traceClear();
}
function traceClear(){
  const cv = document.getElementById('trCanvas'); if(!cv || !TR) return;
  const c = cv.getContext('2d'), g = TR.items[TR.i], ar = AR_RE.test(g);
  const fam = ar ? '"Noto Naskh Arabic","Segoe UI","Geeza Pro",serif' : '"Rubik","Segoe UI",sans-serif';
  const draw = ()=>{
    c.clearRect(0,0,cv.width,cv.height);
    c.fillStyle = '#fff'; c.fillRect(0,0,cv.width,cv.height);
    c.strokeStyle = '#d9d5f5'; c.lineWidth = 2; c.setLineDash([10,10]);
    [cv.height*.3, cv.height*.72].forEach(y=>{ c.beginPath(); c.moveTo(20,y); c.lineTo(cv.width-20,y); c.stroke(); });
    c.setLineDash([]);
    let size = 300; c.font = `500 ${size}px ${fam}`;
    const wdt = c.measureText(g).width; if(wdt>cv.width-80){ size = Math.floor(size*(cv.width-80)/wdt); c.font = `500 ${size}px ${fam}`; }
    c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.direction = ar ? 'rtl' : 'ltr';
    c.fillStyle = '#d3cdf7'; c.fillText(g, cv.width/2, cv.height*.72 - (ar ? size*.08 : 0));
  };
  draw();
  if(document.fonts && document.fonts.load) document.fonts.load(`500 100px ${ar?'"Noto Naskh Arabic"':'"Rubik"'}`, g).then(()=>{ if(TR && TR.items[TR.i]===g) draw(); }).catch(()=>{});
  const n = document.getElementById('trN'); if(n) n.innerHTML = `<b class="${ar?'ar':''}">${esc(g)}</b> <small>${TR.i+1} / ${TR.items.length}</small>`;
  const h = document.getElementById('trHint'); if(h) h.textContent = t('tr_hint') + (ar ? ' ' + t('tr_rtl') : '');
  const s = document.getElementById('trSay'); if(s){ s.dataset.say = ar ? 'ar' : (LESSONS[TR.key]||{}).subject==='ukrainisch' ? 'uk' : 'ru'; s.dataset.text = g; }
}
function traceStep(d){ if(!TR) return; TR.i = (TR.i + d + TR.items.length) % TR.items.length; sfx('tap'); traceClear(); }
function closeTrace(){ TR = null; closeModal(); }

Object.assign(window, {vocabCfg, vocabToday, vocabSeen, vocabProgress, vocabSay, openVocabRound, vocabStep, vocabLang, vocabClose, vocabQuizStart, vocabAnswer, vocabQuizNext,
  vocabOnEnter, openVocab, vocabFilter, vocabOne, vocabBigQuiz, adminVocabBlock, setVocabRule, openTrace, traceClear, traceStep, closeTrace});
})();
