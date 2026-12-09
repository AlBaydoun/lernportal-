/* ============ COACH: learn a lesson step by step ============
   One small step per screen: a short explanation, then he does something with it straight away.
   Step types: say · reveal · mc · tf · num · text · match · order · div · gap · sort · mark · flash · spell · line
   Authored steps live in COACH[lessonKey] (js/coach_*.js, js/pack_buch_*.js). A lesson without authored
   steps still gets a coach: its text cut into cards, mixed with its workbook questions.
   Wrong the first time → a hint and a second try. Wrong again → the solution with the reason
   (Admin can switch that off). Everything he got wrong comes back once at the end.
   Loaded after learn.js and before app.js; nothing runs until openCoach(). */
(function(){
Object.assign(I18N, {
  co_start:{de:'Schritt für Schritt lernen',ru:'Учить шаг за шагом',en:'Learn step by step'},
  co_again:{de:'Noch einmal trainieren',ru:'Потренироваться ещё раз',en:'Train again'},
  co_sub:{de:'Kurze Erklärung, dann gleich selbst machen.',ru:'Короткое объяснение — и сразу делаешь сам.',en:'A short explanation, then you do it yourself.'},
  co_steps:{de:'Schritte',ru:'шагов',en:'steps'},
  co_best:{de:'Bestes Ergebnis',ru:'Лучший результат',en:'Best result'},
  co_next:{de:'Weiter',ru:'Дальше',en:'Next'},
  co_check:{de:'Prüfen',ru:'Проверить',en:'Check'},
  co_retry:{de:'Nochmal versuchen',ru:'Попробовать ещё раз',en:'Try again'},
  co_nextLine:{de:'Nächster Schritt',ru:'Следующий шаг',en:'Next step'},
  co_exit:{de:'Training beenden',ru:'Закончить тренировку',en:'Leave training'},
  co_exitQ:{de:'Training wirklich abbrechen? Der Fortschritt dieser Runde geht verloren.',ru:'Точно прервать тренировку? Прогресс этого раунда пропадёт.',en:'Really leave? This round will be lost.'},
  co_empty:{de:'Erst antworten, dann prüfen.',ru:'Сначала ответь, потом проверяй.',en:'Answer first, then check.'},
  co_notYet:{de:'Noch nicht ganz.',ru:'Пока не совсем.',en:'Not quite yet.'},
  co_think:{de:'Lies die Aufgabe noch einmal genau.',ru:'Прочитай задание ещё раз внимательно.',en:'Read the task once more carefully.'},
  co_solution:{de:'So ist es richtig:',ru:'Правильно так:',en:'This is right:'},
  co_noReveal:{de:'Das war noch nicht richtig. Schau in die Erklärung und versuch es später noch einmal.',ru:'Пока неверно. Загляни в объяснение и попробуй позже ещё раз.',en:'Not right yet. Look at the explanation and try again later.'},
  co_explain:{de:'Erklärung ansehen',ru:'Посмотреть объяснение',en:'See the explanation'},
  co_streak:{de:'in Folge',ru:'подряд',en:'in a row'},
  co_review:{de:'Fehler-Runde',ru:'Раунд ошибок',en:'Mistake round'},
  co_reviewIntro:{de:'Fast geschafft! Diese Aufgaben waren beim ersten Mal noch schwer. Jetzt klappt es bestimmt.',ru:'Почти готово! Эти задания в первый раз не получились. Теперь точно получится.',en:'Almost done! These were hard the first time. Now you will get them.'},
  co_done:{de:'Lektion trainiert!',ru:'Урок отработан!',en:'Lesson trained!'},
  co_firstTry:{de:'gleich beim ersten Versuch richtig',ru:'верно с первой попытки',en:'right on the first try'},
  co_toLesson:{de:'Zur Lektion',ru:'К уроку',en:'To the lesson'},
  co_toTest:{de:'Jetzt zum Test',ru:'Теперь к тесту',en:'Now the test'},
  co_nextLesson:{de:'Nächste Lektion',ru:'Следующий урок',en:'Next lesson'},
  co_tapNext:{de:'Tippe an, was passt.',ru:'Нажми на подходящее.',en:'Tap what fits.'},
  co_gapHint:{de:'Tippe die Wörter in die Lücken.',ru:'Нажимай слова, чтобы заполнить пропуски.',en:'Tap the words into the gaps.'},
  co_gapType:{de:'Schreibe in die Lücken.',ru:'Впиши в пропуски.',en:'Type into the gaps.'},
  co_markHint:{de:'Tippe alle passenden Wörter an.',ru:'Нажми на все подходящие слова.',en:'Tap every word that fits.'},
  co_sortHint:{de:'Wohin gehört das?',ru:'Куда это относится?',en:'Where does this belong?'},
  co_sortWas:{de:'gehört zu',ru:'относится к',en:'belongs to'},
  co_flashHint:{de:'Tippe auf die Karte zum Umdrehen.',ru:'Нажми на карточку, чтобы перевернуть.',en:'Tap the card to flip it.'},
  co_knew:{de:'Wusste ich',ru:'Знал',en:'I knew it'},
  co_notKnew:{de:'Noch nicht',ru:'Ещё нет',en:'Not yet'},
  co_cardsLeft:{de:'Karten übrig',ru:'карточек осталось',en:'cards left'},
  co_spellHint:{de:'Baue das Wort aus den Buchstaben.',ru:'Собери слово из букв.',en:'Build the word from the letters.'},
  co_lineHint:{de:'Tippe auf die richtige Stelle.',ru:'Нажми на нужное место.',en:'Tap the right spot.'},
  co_lineRead:{de:'Welche Zahl ist markiert?',ru:'Какое число отмечено?',en:'Which number is marked?'},
  co_listen:{de:'Anhören',ru:'Послушать',en:'Listen'},
  co_aloud:{de:'Vorlesen',ru:'Прочитать вслух',en:'Read aloud'},
  co_translate:{de:'Übersetzen',ru:'Перевести',en:'Translate'},
  co_example:{de:'Beispiel',ru:'Пример',en:'Example'},
  st_coach:{de:'Üben',ru:'Практика',en:'Practise'},
  bk_shelf:{de:'Meine Schulbücher',ru:'Мои учебники',en:'My school books'},
  bk_shelfSub:{de:'Übungen passend zu den Kapiteln deiner Bücher.',ru:'Упражнения по главам твоих учебников.',en:'Practice that follows the chapters of your books.'},
  bk_chapter:{de:'Kapitel',ru:'Глава',en:'Chapter'},
  bk_unit:{de:'Unit',ru:'Юнит',en:'Unit'},
  bk_more:{de:'Weitere Lektionen',ru:'Другие уроки',en:'More lessons'},
  bk_fits:{de:'Passend zu deinem Buch',ru:'По твоему учебнику',en:'Follows your book'},
  bk_note:{de:'Eigene Übungen des Lernportals – kein Material des Verlags.',ru:'Собственные упражнения портала — не материалы издательства.',en:'The portal’s own exercises – not publisher material.'},
  ad_coach:{de:'Schritt-für-Schritt-Training',ru:'Пошаговая тренировка',en:'Step-by-step training'},
  ad_coReveal:{de:'Nach dem zweiten Fehlversuch die Lösung mit Begründung zeigen (nur im Training, nie in Tests)',ru:'После второй ошибки показывать решение с объяснением (только в тренировке, не в тестах)',en:'Show the solution with the reason after the second wrong try (training only, never in tests)'},
  ad_coAloud:{de:'Vorlese-Knopf bei den Erklärkarten',ru:'Кнопка «прочитать вслух» на карточках',en:'Read-aloud button on the explanation cards'},
  ad_coDone:{de:'Lektionen trainiert',ru:'уроков отработано',en:'lessons trained'},
  ad_coAvg:{de:'Ø erstes Mal richtig',ru:'Ø верно с первого раза',en:'Ø right first time'},
  ad_coAuth:{de:'Lektionen mit eigenem Training',ru:'уроков со своей тренировкой',en:'lessons with their own training'},
});

const STD = ['mc','tf','num','text','match','order','div'];
const FREE = ['say','reveal','flash','sys'];                 // not graded
const PRAISE = {de:['Richtig!','Genau!','Stark!','Super!','Sehr gut!','Passt!'], ru:['Верно!','Точно!','Сильно!','Супер!','Отлично!','Так!'], en:['Right!','Exactly!','Strong!','Great!','Very good!','Yes!']};
const Lx = o => !o ? '' : (typeof o==='string' ? o : (o[LANG] || o.de || ''));
let CO = null;

function coachCfg(){
  const s = settings(); if(!s.coach) s.coach = {};
  if(s.coach.reveal===undefined) s.coach.reveal = true;
  if(s.coach.aloud===undefined) s.coach.aloud = true;
  return s.coach;
}
function cd(){ if(!S.coach) S.coach = {}; return S.coach; }
function coachBest(key){ const r = (S.coach||{})[key]; return r ? r.best : null; }
function coachStars(pct){ return pct>=90 ? 3 : pct>=65 ? 2 : 1; }
function starRow(n){ return '<span class="co-stars" aria-label="'+n+'/3">'+[1,2,3].map(i=>'<i class="'+(i<=n?'on':'')+'">★</i>').join('')+'</span>'; }

/* ---------- building the steps ---------- */
function autoSteps(key){
  const txt = HELP[key] ? helpText(key) : '';
  let cards = [], cur = '';
  txt.split(/\n/).map(s=>s.trim()).forEach(p=>{                // a card ends at an empty line or when it gets long
    if(!p){ if(cur.length>140){ cards.push(cur); cur = ''; } return; }
    if(cur && cur.length + p.length > 300){ cards.push(cur); cur = p; } else cur = cur ? cur+'\n'+p : p;
  });
  if(cur) cards.push(cur);
  while(cards.length > 7){                                    // glue the two shortest neighbours
    let bi = 0, bl = Infinity;
    for(let i=0;i<cards.length-1;i++){ const n = cards[i].length + cards[i+1].length; if(n<bl){ bl = n; bi = i; } }
    cards.splice(bi, 2, cards[bi]+'\n'+cards[bi+1]);
  }
  let qs = [];
  try { qs = JSON.parse(JSON.stringify(workbookFor(key))).slice(0,6); } catch(e){}
  qs.forEach(q=>{ q.noReveal = true; });                      // these come from the tests: never show their solutions
  const steps = []; let qi = 0;
  const per = cards.length ? Math.ceil(qs.length/cards.length) : 0;
  cards.forEach((c,i)=>{
    steps.push({t:'say', raw:c});
    const n = i===cards.length-1 ? qs.length : per;
    for(let k=0; k<n && qi<qs.length; k++) steps.push(qs[qi++]);
  });
  while(qi<qs.length) steps.push(qs[qi++]);
  return steps;
}
function prep(s){
  if(s.t==='mc' && !s.noshuffle && !s._sh){ const p = shuf(s.opts.map((_,i)=>i)); s.opts = p.map(i=>s.opts[i]); s.a = p.indexOf(s.a); s._sh = true; }
  delete s._rights; delete s._pool;
  return s;
}
function coachSteps(key){
  let steps = (COACH[key]||[]).map(s=>{ try { return typeof s==='function' ? s() : JSON.parse(JSON.stringify(s)); } catch(e){ return null; } }).filter(Boolean);
  const authored = steps.length>0;
  if(!authored) steps = autoSteps(key);
  return {steps:steps.map(prep), authored};
}
function coachCount(key){ return (COACH[key]||[]).length; }

function openCoach(key){
  const l = LESSONS[key]; if(!l) return;
  const {steps, authored} = coachSteps(key);
  if(!steps.length){ openLesson(key); return; }
  const first = !lessonsDone()[key];
  lessonsDone()[key] = true; save();
  if(typeof onLessonOpened==='function') onLessonOpened(key, first);
  CO = {key, steps, i:0, tries:0, okFirst:0, graded:steps.filter(s=>!FREE.includes(s.t)).length, wrong:[], review:false,
        done:false, st:null, fb:null, authored, streak:0, lastFrac:0};
  VIEW = {name:'coach', key, grade:VIEW.grade, lgrade:VIEW.lgrade};
  paintCoach();
}
function coachExit(){
  if(CO && !CO.done && CO.i>0 && !confirm(t('co_exitQ'))) return;
  const key = CO ? CO.key : VIEW.key;
  stopAloud(); CO = null; SES = null;
  if(key && LESSONS[key]) openLesson(key); else goHome();
}
function cur(){ return CO.steps[CO.i]; }

/* ---------- painting ---------- */
function paintCoach(){
  if(!CO){ goHome(); return; }
  if(CO.done){ paintEnd(); return; }
  const s = cur(), n = CO.steps.length, l = LESSONS[CO.key], th = subjTheme(l.subject);
  SES = STD.includes(s.t) ? {qs:[s], idx:0, answers:[null], checked:[null], helpUsed:0, practice:true, coach:true, showTr:false, test:{id:'coach', icon:'', title:{de:''}}} : null;
  if(!CO.st) CO.st = initStep(s);
  const frac = CO.i/n;
  $('#app').innerHTML = `<div class="view coach" style="--a:${th.a};--b:${th.b}">
    <div class="co-top">
      <button class="co-x" onclick="coachExit()" aria-label="${t('co_exit')}">✕</button>
      <div class="co-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${n}" aria-valuenow="${CO.i}"><i id="coBar" style="transform:scaleX(${CO.lastFrac.toFixed(3)})"></i></div>
      <span class="co-count">${CO.review?'🔁 ':''}${CO.i+1}/${n}</span>
    </div>
    <p class="co-lesson"><span>${SUBJECT_ICON[l.subject]||''}</span> ${esc(lessonTitle(CO.key))}${CO.review?' · '+t('co_review'):''}
      ${CO.streak>=3 ? `<b class="co-streak">🔥 ${CO.streak} ${t('co_streak')}</b>`:''}</p>
    <div class="co-card t-${s.t}" id="coCard">${stepHTML(s)}</div>
    <div class="co-foot" id="coFoot">${footHTML(s)}</div>
  </div>`;
  updateTabbar();
  if(STD.includes(s.t)) paintInteractive(s);
  CO.lastFrac = frac;
  requestAnimationFrame(()=>{ const b = $('#coBar'); if(b) b.style.transform = 'scaleX('+frac.toFixed(3)+')'; });
  if(s.t==='line') paintLine();
  const inp = document.querySelector('#coCard input'); if(inp && !('ontouchstart' in window)) inp.focus();
  window.scrollTo(0,0);
}
function qHead(s, fallback){
  const q = s.q || fallback || '';
  return `<div class="qtext">${nl(q)}</div>${s.svg ? `<div class="qsvg">${s.svg}</div>`:''}
    ${s.tr && (s.tr.ru || s.tr.en) ? `<button class="co-tr" onclick="coachTr()" aria-label="${t('co_translate')}">🌐</button><div id="coTr"></div>`:''}`;
}
function coachTr(){
  const s = cur(), box = $('#coTr'); if(!box || !s.tr) return;
  box.innerHTML = box.innerHTML ? '' : `<div class="trans-box">${s.tr.ru?`<div class="tr-line">${FLAG.ru} ${escA(s.tr.ru)}</div>`:''}${s.tr.en?`<div class="tr-line">${FLAG.gb} ${escA(s.tr.en)}</div>`:''}</div>`;
}
function initStep(s){
  if(s.t==='reveal') return {n:1};
  if(s.t==='gap'){
    const parts = String(s.s).split(/\{([^}]*)\}/), ans = parts.filter((_,i)=>i%2===1);
    return {parts, ans, chips:shuf(ans.concat(s.extra||[])), fill:ans.map(()=>null), val:ans.map(()=>'')};
  }
  if(s.t==='sort') return {queue:shuf(s.items.map((_,i)=>i)), counts:s.cats.map(()=>0), miss:0, note:''};
  if(s.t==='mark'){
    const toks = (String(s.s).match(/\[[^\]]+\][^\s\[]*|[^\s\[]+/g)||[]).map(x=>{
      const m = x.match(/^\[(\*?)([^\]]+)\](.*)$/);
      return m ? {txt:m[2], tail:m[3], hit:m[1]==='*'} : {txt:x, tail:'', hit:false};
    });
    return {toks, sel:{}};
  }
  if(s.t==='flash') return {deck:s.cards.map((_,i)=>i), flip:false};
  if(s.t==='spell'){ const ch = String(s.w).split(''); let p = shuf(ch.map((_,i)=>i)), n = 0; while(ch.length>1 && p.every((x,i)=>ch[x]===ch[i]) && n++<8) p = shuf(p); return {ch, pool:p, ord:[]}; }
  if(s.t==='line') return {v:null};
  return {};
}
function sayBtn(lang, text, label){
  if(typeof vocabSay!=='function' || typeof speechSynthesis==='undefined') return '';
  return `<button class="vo-say co-say-btn" onclick="event.stopPropagation();coachSay('${lang}', this)" data-txt="${esc(text)}" aria-label="${label||t('co_listen')}">🔊</button>`;
}
function coachSay(lang, el){ if(typeof vocabSay==='function') vocabSay(lang, el.dataset.txt); }
function stopAloud(){ try { if(typeof speechSynthesis!=='undefined') speechSynthesis.cancel(); } catch(e){} }
function plain(s){ return String(s).replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}]/gu,' ').replace(/\s+/g,' ').trim(); }

function stepHTML(s){
  const st = CO.st;
  if(s.t==='say' || s.t==='sys'){
    const txt = s.raw!==undefined ? s.raw : Lx(s);
    return `<div class="co-say">${s.ico?`<span class="co-ico" aria-hidden="true">${esc(s.ico)}</span>`:''}
      <div class="co-text">${nl(txt)}</div>
      ${s.ex ? `<div class="co-ex"><small>${t('co_example')}</small>${nl(Lx(s.ex))}</div>`:''}
      ${coachCfg().aloud && s.t==='say' ? sayBtn(LANG, plain(txt), t('co_aloud')) : ''}</div>`;
  }
  if(s.t==='reveal'){
    return `<div class="co-rev"><h3>${nl(Lx(s.title))}</h3><ol class="co-lines">${s.lines.slice(0, st.n).map((ln,i)=>
      `<li class="${i===st.n-1?'new':''}"><i>${i+1}</i><span>${nl(Lx(ln))}</span></li>`).join('')}</ol>
      ${st.n<s.lines.length ? `<p class="co-more">${'●'.repeat(st.n)}${'○'.repeat(s.lines.length-st.n)}</p>`:''}</div>`;
  }
  if(STD.includes(s.t)) return qHead(s) + `<div class="ans-area" id="ansArea">${answerHTML(s)}</div>`;
  if(s.t==='gap'){
    let gi = -1;
    const body = st.parts.map((p,i)=>{
      if(i%2===0) return nl(p);
      gi++;
      if(s.typed) return `<input class="gap-inp" data-g="${gi}" size="${Math.max(4, st.ans[gi].length+1)}" value="${esc(st.val[gi])}" oninput="coachGapType(${gi}, this.value)" autocomplete="off" autocapitalize="off" spellcheck="false">`;
      const f = st.fill[gi];
      return `<button class="gap ${f!==null?'full':''}" data-g="${gi}" onclick="coachGapClear(${gi})">${f!==null ? escA(st.chips[f]) : '&nbsp;'}</button>`;
    }).join('');
    return qHead(s, t(s.typed?'co_gapType':'co_gapHint')) + `<div class="gap-text">${body}</div>
      ${s.typed ? '' : `<div class="gap-bank">${st.chips.map((c,i)=> st.fill.includes(i) ? '' : `<button class="ord-chip" onclick="coachGapPut(${i})">${escA(c)}</button>`).join('')}</div>`}`;
  }
  if(s.t==='sort'){
    const it = st.queue.length ? s.items[st.queue[0]] : null, total = s.items.length;
    return qHead(s, t('co_sortHint')) + `<div class="sort-stage">
        ${it ? `<div class="sort-item" id="sortItem">${escA(it[0])}</div><small class="sort-left">${total-st.queue.length}/${total}</small>` : `<div class="sort-item done">✓</div>`}
        <p class="sort-note" id="sortNote">${st.note}</p></div>
      <div class="sort-cats n${s.cats.length}">${s.cats.map((c,i)=>`<button class="sort-cat c${i}" onclick="coachSort(${i})" ${it?'':'disabled'}><b>${escA(c)}</b><i>${st.counts[i]}</i></button>`).join('')}</div>`;
  }
  if(s.t==='mark'){
    return qHead(s, t('co_markHint')) + `<div class="mark-text">${st.toks.map((k,i)=>
      `<button class="mk ${st.sel[i]?'sel':''}" data-i="${i}" onclick="coachMark(${i})">${escA(k.txt)}</button>${esc(k.tail)} `).join('')}</div>`;
  }
  if(s.t==='flash'){
    if(!st.deck.length) return `<div class="co-say"><span class="co-ico">🃏</span><div class="co-text">✓ ${s.cards.length} / ${s.cards.length}</div></div>`;
    const c = s.cards[st.deck[0]];
    return (s.q ? qHead(s) : `<p class="tap-hint">${t('co_flashHint')}</p>`) + `<div class="flash ${st.flip?'flip':''}" onclick="coachFlip()" role="button" tabindex="0" onkeydown="if(event.key===' '){event.preventDefault();coachFlip()}">
        <div class="fl-face fl-front">${escA(c[0])}${s.say ? sayBtn(s.say, c[0]) : ''}</div>
        <div class="fl-face fl-back">${escA(c[1])}</div></div>
      <p class="fl-left">${st.deck.length} ${t('co_cardsLeft')}</p>
      ${st.flip ? `<div class="fl-btns"><button class="btn ghost" onclick="coachCard(false)">↻ ${t('co_notKnew')}</button><button class="btn green" onclick="coachCard(true)">✓ ${t('co_knew')}</button></div>`:''}`;
  }
  if(s.t==='spell'){
    return qHead(s, t('co_spellHint')) + `<div class="spell-clue">${s.clue ? `<b>${escA(Lx(s.clue))}</b>`:''}${s.say ? sayBtn(s.say, s.w) : ''}</div>
      <div class="spell-line">${st.ch.map((_,n)=> n<st.ord.length ? `<button class="sp-slot full" onclick="coachSpellTake(${n})">${escA(st.ch[st.pool[st.ord[n]]])}</button>` : `<span class="sp-slot"></span>`).join('')}</div>
      <div class="spell-pool">${st.pool.map((ci,pi)=> st.ord.includes(pi) ? `<span class="sp-key used"></span>` : `<button class="sp-key" onclick="coachSpellPut(${pi})">${st.ch[ci]===' ' ? '␣' : escA(st.ch[ci])}</button>`).join('')}</div>`;
  }
  if(s.t==='line'){
    return qHead(s, t(s.read?'co_lineRead':'co_lineHint')) + `<div class="nl-wrap ${s.read?'':'tap'}" ${s.read?'':'onclick="coachLineTap(event)"'}><div class="nl" id="nl"></div></div>
      ${s.read ? `<div class="inp-row"><input class="num-inp" id="nlInp" type="text" inputmode="decimal" placeholder="?"></div>`:''}`;
  }
  return '';
}
function footHTML(s){
  const fb = CO.fb, st = CO.st;
  if(fb){
    const go = `<button class="btn primary co-go" onclick="coachNext()">${t('co_next')} ▸</button>`;
    if(fb.ok) return `<div class="co-fb ok"><b>✓ ${fb.praise}</b>${fb.why?`<p>${nl(fb.why)}</p>`:''}</div>${go}`;
    if(!fb.final) return `<div class="co-fb bad"><b>${t('co_notYet')}</b><p>💡 ${nl(fb.hint || t('co_think'))}</p></div>
      <button class="btn primary co-go" onclick="coachRetry()">🔄 ${t('co_retry')}</button>`;
    if(fb.sol) return `<div class="co-fb sol"><b>${t('co_solution')}</b><p class="co-sol">${nl(fb.sol)}</p>${fb.why?`<p>${nl(fb.why)}</p>`:''}</div>${go}`;
    return `<div class="co-fb bad"><b>${t('co_noReveal')}</b><button class="mini-btn" onclick="openHelp('${CO.key}')">💡 ${t('co_explain')}</button></div>${go}`;
  }
  if(s.t==='say' || s.t==='sys') return `<button class="btn primary co-go" onclick="coachNext()">${t('co_next')} ▸</button>`;
  if(s.t==='reveal') return st.n<s.lines.length
    ? `<button class="btn primary co-go" onclick="coachLine()">${t('co_nextLine')} ▾</button>`
    : `<button class="btn primary co-go" onclick="coachNext()">${t('co_next')} ▸</button>`;
  if(s.t==='flash') return st.deck.length ? '' : `<button class="btn primary co-go" onclick="coachNext()">${t('co_next')} ▸</button>`;
  if(s.t==='sort') return '';
  return `<div id="coMsg"></div><button class="btn primary co-go" onclick="coachCheck()">${t('co_check')}</button>`;
}
function repaintCard(){ const s = cur(); $('#coCard').innerHTML = stepHTML(s); $('#coFoot').innerHTML = footHTML(s); if(s.t==='line') paintLine(); }

/* ---------- step interactions ---------- */
function coachLine(){ sfx('tap'); CO.st.n++; repaintCard(); const li = document.querySelector('.co-lines li.new'); if(li && li.scrollIntoView) li.scrollIntoView({block:'nearest', behavior: reducedMotion()?'auto':'smooth'}); }
function coachGapPut(i){ const st = CO.st; if(CO.fb) return; const g = st.fill.indexOf(null); if(g<0) return; st.fill[g] = i; sfx('tap'); repaintCard(); }
function coachGapClear(g){ if(CO.fb) return; CO.st.fill[g] = null; sfx('tap'); repaintCard(); }
function coachGapType(g, v){ CO.st.val[g] = v; }
function coachMark(i){ if(CO.fb) return; const st = CO.st; st.sel[i] = !st.sel[i]; sfx('tap'); const b = document.querySelector('.mk[data-i="'+i+'"]'); if(b) b.classList.toggle('sel', !!st.sel[i]); }
function coachFlip(){ CO.st.flip = !CO.st.flip; sfx('tap'); repaintCard(); }
function coachCard(known){
  const st = CO.st, c = st.deck.shift();
  if(!known) st.deck.push(c);
  st.flip = false; sfx(known?'ok':'tap'); repaintCard();
}
function coachSpellPut(pi){ if(CO.fb) return; const st = CO.st; if(st.ord.includes(pi) || st.ord.length>=st.ch.length) return; st.ord.push(pi); sfx('tap'); repaintCard(); }
function coachSpellTake(n){ if(CO.fb) return; CO.st.ord.splice(n,1); sfx('tap'); repaintCard(); }
function coachSort(c){
  const s = cur(), st = CO.st; if(CO.fb || !st.queue.length) return;
  const idx = st.queue[0], it = s.items[idx];
  if(it[1]===c){ st.queue.shift(); st.counts[c]++; st.note = ''; sfx('ok'); }
  else {
    st.miss++; sfx('bad');
    st.note = `<b>${escA(it[0])}</b> ${t('co_sortWas')} <b>${escA(s.cats[it[1]])}</b>`;
    st.queue.shift(); st.queue.push(idx);                     // it comes back at the end
  }
  if(!st.queue.length){ finishStep(st.miss<=1, st.miss<=1 ? '' : '', true); return; }
  repaintCard();
  if(it[1]!==c){ const el = $('#sortNote'); if(el){ el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop'); } }
}
function lineVal(frac){ const s = cur(), snap = s.snap || ((s.max-s.min)/100); let v = s.min + frac*(s.max-s.min); v = Math.round(v/snap)*snap; return Math.max(s.min, Math.min(s.max, +v.toFixed(6))); }
function paintLine(){
  const s = cur(), st = CO.st, el = $('#nl'); if(!el) return;
  const span = s.max-s.min, tick = s.tick || span/10, n = Math.round(span/tick);
  const pos = v => ((v-s.min)/span*100).toFixed(3)+'%';
  let h = '<span class="nl-axis"></span>';
  for(let i=0;i<=n;i++){
    const v = s.min + i*tick, lab = s.labels ? s.labels[i] : ((n<=10 || i%2===0) ? fmt(+v.toFixed(6)) : '');
    h += `<span class="nl-tick" style="left:${pos(v)}"><i></i>${lab!==undefined && lab!=='' ? `<b>${esc(String(lab))}</b>`:''}</span>`;
  }
  if(s.minor){ for(let v=s.min; v<=s.max+1e-9; v+=s.minor) h += `<span class="nl-tick minor" style="left:${pos(v)}"><i></i></span>`; }
  if(s.read) h += `<span class="nl-pin given" style="left:${pos(s.a)}">▼</span>`;
  else if(st.v!==null) h += `<span class="nl-pin" style="left:${pos(st.v)}">▼</span>`;
  if(CO.fb && !CO.fb.ok && CO.fb.final && CO.fb.sol && !s.read) h += `<span class="nl-pin right" style="left:${pos(s.a)}">▲</span>`;
  el.innerHTML = h;
}
function coachLineTap(e){
  if(CO.fb) return;
  const el = $('#nl'), r = el.getBoundingClientRect();
  CO.st.v = lineVal(Math.max(0, Math.min(1, (e.clientX - r.left)/r.width)));
  sfx('tap'); paintLine();
}

/* ---------- checking ---------- */
function evalStep(s){
  const st = CO.st;
  if(STD.includes(s.t)){
    const given = collectAnswer(); if(given===null) return null;
    const g = gradeQ(s, given);
    return {ok:g.pts===g.max, sol:g.correctDisp};
  }
  if(s.t==='gap'){
    const full = st.parts.map((p,i)=> i%2 ? st.ans[(i-1)/2] : p).join('');
    if(s.typed){
      if(st.val.every(v=>!String(v).trim())) return null;
      return {ok:st.ans.every((a,i)=> a.split('|').map(normTxt).includes(normTxt(st.val[i]))), sol:full.replace(/\|[^\s.,!?]*/g,'')};
    }
    if(st.fill.includes(null)) return null;
    return {ok:st.ans.every((a,i)=>st.chips[st.fill[i]]===a), sol:full};
  }
  if(s.t==='mark'){
    if(!Object.values(st.sel).some(Boolean)) return null;
    return {ok:st.toks.every((k,i)=>!!st.sel[i]===k.hit), sol:st.toks.filter(k=>k.hit).map(k=>k.txt).join(' · ')};
  }
  if(s.t==='spell'){
    if(st.ord.length<st.ch.length) return null;
    return {ok:st.ord.map(pi=>st.ch[st.pool[pi]]).join('')===s.w, sol:s.w};
  }
  if(s.t==='line'){
    const tol = s.tol!==undefined ? s.tol : (s.max-s.min)/40;
    if(s.read){ const raw = $('#nlInp').value.trim(); if(raw==='') return null; const v = normNum(raw); return {ok:v!==null && Math.abs(v-s.a)<=tol+1e-9, sol:fmt(s.a)}; }
    if(st.v===null) return null;
    return {ok:Math.abs(st.v-s.a)<=tol+1e-9, sol:fmt(s.a)};
  }
  return {ok:true, sol:''};
}
function coachCheck(){
  if(!CO || CO.fb) return;
  const s = cur(), r = evalStep(s);
  if(r===null){ const m = $('#coMsg'); if(m) m.innerHTML = `<div class="co-fb empty">${t('co_empty')}</div>`; return; }
  CO.tries++;
  finishStep(r.ok, r.sol, CO.tries>=2);
}
function finishStep(ok, sol, final){
  const s = cur();
  if(ok){
    if(CO.tries<=1 && !CO.review) CO.okFirst++;
    CO.streak = CO.tries<=1 ? CO.streak+1 : 0;
    CO.fb = {ok:true, praise:pick(PRAISE[LANG]||PRAISE.de), why:Lx(s.why)};
    sfx('ok');
  } else {
    CO.streak = 0;
    if(!CO.review && !CO.wrong.includes(CO.i)) CO.wrong.push(CO.i);
    const reveal = coachCfg().reveal && !s.noReveal;
    CO.fb = {ok:false, final, hint:Lx(s.hint), why:final && reveal ? Lx(s.why) : '', sol:final && reveal ? (sol || ' ') : ''};
    sfx('bad');
  }
  const card = $('#coCard');
  if(s.t==='sort') card.innerHTML = stepHTML(s);
  card.classList.add('locked', CO.fb.ok ? 'is-ok' : 'is-bad');
  card.querySelectorAll('input,button:not(.co-tr):not(.vo-say)').forEach(el=>{ el.disabled = true; });
  markAnswers(s, CO.fb);
  $('#coFoot').innerHTML = footHTML(s);
  if(s.t==='line') paintLine();
  if(!CO.fb.ok && !reducedMotion()){ card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake'); }
  const go = document.querySelector('.co-go'); if(go && go.scrollIntoView) go.scrollIntoView({block:'nearest', behavior: reducedMotion()?'auto':'smooth'});
}
/* colour what he chose; on the final reveal also show the right option */
function markAnswers(s, fb){
  const show = fb.ok || (fb.final && fb.sol);
  if(s.t==='mc'){
    document.querySelectorAll('#coCard .opt').forEach(o=>{
      const i = +o.dataset.i;
      if(o.classList.contains('sel')) o.classList.add(i===s.a ? 'good' : 'wrong');
      else if(show && i===s.a) o.classList.add('good');
    });
  } else if(s.t==='tf'){
    document.querySelectorAll('#coCard .tf-btn').forEach(o=>{ const v = o.dataset.v==='true'; if(o.classList.contains('sel')) o.classList.add(v===s.a ? 'good' : 'wrong'); else if(show && v===s.a) o.classList.add('good'); });
  } else if(s.t==='mark'){
    document.querySelectorAll('#coCard .mk').forEach(o=>{ const k = CO.st.toks[+o.dataset.i]; if(o.classList.contains('sel')) o.classList.add(k.hit ? 'good' : 'wrong'); else if(show && k.hit) o.classList.add('missed'); });
  } else if(s.t==='gap' && !s.typed){
    document.querySelectorAll('#coCard .gap').forEach(o=>{ const g = +o.dataset.g, f = CO.st.fill[g]; o.classList.add(f!==null && CO.st.chips[f]===CO.st.ans[g] ? 'good' : 'wrong'); });
  } else if(s.t==='gap'){
    document.querySelectorAll('#coCard .gap-inp').forEach(o=>{ const g = +o.dataset.g; o.classList.add(CO.st.ans[g].split('|').map(normTxt).includes(normTxt(o.value)) ? 'good' : 'wrong'); });
  }
}
function coachRetry(){ CO.fb = null; CO.st = null; paintCoach(); }
function coachNext(){
  if(!CO) return;
  stopAloud();
  CO.fb = null; CO.st = null; CO.tries = 0; CO.i++;
  if(CO.i>=CO.steps.length){
    if(!CO.review && CO.wrong.length){
      const again = CO.wrong.map(i=>prep(CO.steps[i]));
      CO.review = true; CO.steps = [{t:'sys', ico:'🔁', raw:t('co_reviewIntro')}].concat(again); CO.i = 0; CO.lastFrac = 0;
    } else { finishCoach(); return; }
  }
  paintCoach();
}

/* ---------- the end ---------- */
function nextLessonAfter(key){
  const l = LESSONS[key]; if(!l) return null;
  const list = (typeof orderedLessons==='function') ? orderedLessons(l.subject, l.grade) : Object.values(LESSONS).filter(x=>x.subject===l.subject && x.grade===l.grade);
  const i = list.findIndex(x=>x.key===key);
  return i>=0 && i<list.length-1 ? list[i+1] : null;
}
function finishCoach(){
  const key = CO.key, pct = CO.graded ? Math.round(CO.okFirst/CO.graded*100) : 100;
  const d = cd(), prev = d[key] || {best:0, runs:0}, freshToday = prev.day!==todayKey();
  d[key] = {best:Math.max(prev.best||0, pct), runs:(prev.runs||0)+1, day:todayKey()};
  CO.xp = addXP(freshToday ? 10 + CO.okFirst*3 + (pct===100 ? 10 : 0) : Math.max(2, CO.okFirst));
  CO.pct = pct; CO.done = true;
  if(typeof missionEvent==='function') missionEvent('wb', key, Math.max(pct, 60));    // a finished training counts as the practice step
  save();
  paintEnd();
  if(pct>=90 && typeof confettiBurst==='function') confettiBurst();
  sfx(pct>=65 ? 'win' : 'ok');
  setTimeout(()=>{ if(typeof showPendingCelebrations==='function') showPendingCelebrations(); }, 700);
}
function paintEnd(){
  const key = CO.key, l = LESSONS[key], th = subjTheme(l.subject), stars = coachStars(CO.pct), nx = nextLessonAfter(key);
  const hasTest = (typeof lessonTests==='function') && lessonTests(key).some(id=>testOn(testById(id)) && attemptsLeft(id)>0);
  SES = null;
  $('#app').innerHTML = `<div class="view coach co-end" style="--a:${th.a};--b:${th.b}">
    <div class="co-endcard">
      <div class="co-bigstars s${stars}">${[1,2,3].map(i=>`<i class="${i<=stars?'on':''}" style="--i:${i}">★</i>`).join('')}</div>
      <h1>${t('co_done')}</h1>
      <p class="co-endtitle">${esc(lessonTitle(key))}</p>
      <div class="co-endstats"><div><b>${CO.okFirst}/${CO.graded}</b><small>${t('co_firstTry')}</small></div><div><b>+${CO.xp} XP</b><small>${CO.pct}%</small></div></div>
      <div class="co-endbtns">
        ${hasTest ? `<button class="btn green" onclick="coachLeave('lesson')">🎯 ${t('co_toTest')}</button>`:''}
        ${nx ? `<button class="btn primary" onclick="coachLeave('next')">${t('co_nextLesson')} ▸</button>`:''}
        <button class="btn ghost" onclick="coachLeave('again')">🔄 ${t('co_again')}</button>
        <button class="btn ghost" onclick="coachLeave('lesson')">📖 ${t('co_toLesson')}</button>
      </div>
    </div></div>`;
  updateTabbar(); window.scrollTo(0,0);
}
function coachLeave(where){
  const key = CO.key, nx = nextLessonAfter(key);
  CO = null; SES = null;
  if(where==='again') openCoach(key);
  else if(where==='next' && nx) openCoach(nx.key);
  else openLesson(key);
}

/* ---------- lesson page banner ---------- */
function coachBanner(key){
  if(!LESSONS[key]) return '';
  const best = coachBest(key), n = coachCount(key);
  return `<button class="co-banner ${best!==null?'has':''}" onclick="openCoach('${key}')">
    <span class="co-b-play" aria-hidden="true">▶</span>
    <span class="co-b-txt"><b>${t(best!==null?'co_again':'co_start')}</b><small>${best!==null ? t('co_best')+': '+best+'%' : t('co_sub')}${n ? ' · '+n+' '+t('co_steps') : ''}</small></span>
    ${best!==null ? starRow(coachStars(best)) : ''}</button>`;
}

/* ---------- admin ---------- */
function adminCoachBlock(){
  const c = coachCfg(), d = cd(), keys = Object.keys(d);
  const avg = keys.length ? Math.round(keys.reduce((s,k)=>s+(d[k].best||0),0)/keys.length) : null;
  return `<h3 style="margin-top:18px">🧭 ${t('ad_coach')}</h3>
  <div class="stat-grid">${statBox('🧭', Object.keys(COACH).length, t('ad_coAuth'))}${statBox('✅', keys.length, t('ad_coDone'))}${statBox('🎯', avg===null?'–':avg+'%', t('ad_coAvg'))}</div>
  <div class="rule-grid" style="margin-top:10px">
    <label><input type="checkbox" ${c.reveal?'checked':''} onchange="setCoachRule('reveal', this.checked)"> ${t('ad_coReveal')}</label>
    <label><input type="checkbox" ${c.aloud?'checked':''} onchange="setCoachRule('aloud', this.checked)"> ${t('ad_coAloud')}</label>
  </div>`;
}
function setCoachRule(k, v){ coachCfg()[k] = !!v; touchSettings(); renderAdmin(); }

/* Enter = the main button of the current step */
document.addEventListener('keydown', e=>{
  if(e.key!=='Enter' || !CO || VIEW.name!=='coach' || !$('#modalWrap').classList.contains('hidden')) return;
  if(e.target && e.target.tagName==='BUTTON' && !e.target.classList.contains('co-go')) return;
  const go = document.querySelector('.co-go'); if(go){ e.preventDefault(); go.click(); }
});

Object.assign(window, {coachCfg, coachBest, coachStars, coachCount, coachSteps, openCoach, coachExit, paintCoach, coachTr, coachSay, coachLine, coachGapPut,
  coachGapClear, coachGapType, coachMark, coachFlip, coachCard, coachSpellPut, coachSpellTake, coachSort, coachLineTap, coachCheck, coachRetry,
  coachNext, coachLeave, coachBanner, adminCoachBlock, setCoachRule, coachState:()=>CO});
})();
