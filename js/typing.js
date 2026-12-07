/* ============ TYPING TRAINER (10-finger, German QWERTZ) ============
   Staged course: two new keys per stage, an on-screen keyboard that shows which finger to use,
   speed (WPM) + accuracy, stars, and a free "Wortregen" round. Always open – it is learning.
   Loaded before app.js; everything here runs only when called. */
(function(){
Object.assign(I18N, {
  ty_title:{de:'Tipp-Trainer',ru:'Тренажёр печати',en:'Typing trainer'},
  ty_sub:{de:'Schreibe mit 10 Fingern, ohne auf die Tasten zu schauen. Jede Stufe bringt zwei neue Tasten.',ru:'Печатай десятью пальцами, не глядя на клавиши. Каждая ступень – две новые клавиши.',en:'Type with 10 fingers without looking at the keys. Each stage adds two new keys.'},
  ty_stage:{de:'Stufe',ru:'Ступень',en:'Stage'},
  ty_new:{de:'Neu',ru:'Новые',en:'New'},
  ty_wpm:{de:'Wörter/Min',ru:'слов/мин',en:'words/min'},
  ty_acc:{de:'Genauigkeit',ru:'Точность',en:'Accuracy'},
  ty_done:{de:'Stufe geschafft!',ru:'Ступень пройдена!',en:'Stage cleared!'},
  ty_again:{de:'Fast! Noch einmal – achte auf die richtigen Finger.',ru:'Почти! Ещё раз – следи за пальцами.',en:'Almost! Once more – mind the right fingers.'},
  ty_next:{de:'Nächste Stufe',ru:'Следующая ступень',en:'Next stage'},
  ty_goal:{de:'Ziel',ru:'Цель',en:'Goal'},
  ty_home:{de:'Grundstellung: linke Hand auf A S D F, rechte Hand auf J K L Ö. Die Daumen ruhen auf der Leertaste.',ru:'Исходная позиция: левая рука на A S D F, правая на J K L Ö. Большие пальцы на пробеле.',en:'Home position: left hand on A S D F, right hand on J K L Ö. Thumbs rest on the space bar.'},
  ty_needKb:{de:'Dafür brauchst du eine echte Tastatur (PC oder Laptop).',ru:'Для этого нужна настоящая клавиатура (ПК или ноутбук).',en:'You need a real keyboard for this (PC or laptop).'},
  ty_rain:{de:'Wortregen',ru:'Дождь из слов',en:'Word rain'},
  ty_rainSub:{de:'Tippe die fallenden Wörter weg, bevor sie landen.',ru:'Печатай падающие слова, пока они не упали.',en:'Type the falling words away before they land.'},
  ty_rainOver:{de:'Wortregen vorbei',ru:'Дождь закончился',en:'Word rain over'},
  ty_best:{de:'Bestwert',ru:'Рекорд',en:'Best'},
  ty_locked:{de:'Schaffe erst die Stufe davor.',ru:'Сначала пройди предыдущую ступень.',en:'Clear the stage before first.'},
  ty_f0:{de:'linker kleiner Finger',ru:'левый мизинец',en:'left little finger'},
  ty_f1:{de:'linker Ringfinger',ru:'левый безымянный',en:'left ring finger'},
  ty_f2:{de:'linker Mittelfinger',ru:'левый средний',en:'left middle finger'},
  ty_f3:{de:'linker Zeigefinger',ru:'левый указательный',en:'left index finger'},
  ty_f4:{de:'rechter Zeigefinger',ru:'правый указательный',en:'right index finger'},
  ty_f5:{de:'rechter Mittelfinger',ru:'правый средний',en:'right middle finger'},
  ty_f6:{de:'rechter Ringfinger',ru:'правый безымянный',en:'right ring finger'},
  ty_f7:{de:'rechter kleiner Finger',ru:'правый мизинец',en:'right little finger'},
  ty_f8:{de:'Daumen',ru:'большой палец',en:'thumb'},
  ty_shift:{de:'+ Umschalt (Shift) mit der anderen Hand',ru:'+ Shift другой рукой',en:'+ Shift with the other hand'},
});

const ROWS = ['^1234567890ß´','qwertzuiopü+','asdfghjklöä#','<yxcvbnm,.-'];
const FINGERS = ['^1qa<y','2wsx','3edc','45rtfgvb','67zuhjnm','8ik,','9ol.','0ß´pü+öä#-'];
const FINGER_OF = {}; FINGERS.forEach((ks,f)=>ks.split('').forEach(k=>{ FINGER_OF[k] = f; })); FINGER_OF[' '] = 8;
const up = k=>/[a-zäöü]/.test(k) ? k.toUpperCase() : k;
const NAMES = (typeof CREW_NAMES!=='undefined' ? CREW_NAMES : ['Timur','Mila','Ali','Marina']);
const WORDS = ('das als da ja all fad kalk skala salsa falls öl lass dass alaska fall saal ' +
  'die sie lied leise eis eile kiel feld seil diele fiel jede lese klee see idee adel esel elf ' +
  'der rad uhr rund kurs frau ruf feuer ruder klar feder dauer leder kreis rede lauf laufe ' +
  'zeit tee tat zart satz jetzt zu zelt katze teil takt tief zier glatt ziel seite rat ' +
  'gut geh hat haus hier tag sieg geist held hilfe fahrt glas jagd tage hilft hause ' +
  'wo wir was wolf rot tor ohr wort woher sowie holz kohl wald wolke weiter froh ' +
  'post quer quiz papa opa tipp platz quelle plus paar spiel sport quak suppe ' +
  'vom mit vier viel mama vogel markt immer vater turm film morgen vorher mutig ' +
  'ich dich auch cool nach sich doch schule schau licht macht lachen sicher ich, du, wir, ' +
  'text hexe axt taxi mix fax text. gut. klar. ja. ' +
  'bin neu nein ball bunt bald nun oben lernen haben sonne bein beginn baum ' +
  'typ baby handy hobby pony system e-mail x-mal ' +
  'für über schön groß heiß grün fuß straße käse tür müde süß mädchen fröhlich').split(' ');
const STAGES = [
  {keys:'fj'},{keys:'dk'},{keys:'sl'},{keys:'aö'},{keys:'ei'},{keys:'ru'},{keys:'tz'},{keys:'gh'},{keys:'wo'},{keys:'qp'},{keys:'vm'},{keys:'c,'},{keys:'x.'},{keys:'bn'},{keys:'y-'},
  {keys:'⇧', title:{de:'Großbuchstaben: die Namen',ru:'Заглавные: имена',en:'Capitals: the names'}, lines:[NAMES.slice(0,5).join(' '), NAMES.slice(5,10).join(' '), NAMES.slice(10,15).join(' '), NAMES.slice(15).join(' ')+' Paderborn', 'Lise Meitner Timur Mila Ali Marina']},
  {keys:'äü', extra:'ß'},
  {keys:'12', title:{de:'Zahlen',ru:'Цифры',en:'Numbers'}, lines:['12 34 56 78 90 11 22 33','5 mal 5 ist 25, 6 mal 7 ist 42.','Klasse 5, Raum 12, Platz 3.','2026 100 250 1000 365 24 60']},
  {keys:'Aa', title:{de:'Ganze Sätze',ru:'Целые предложения',en:'Whole sentences'}, lines:['Timur lernt jeden Tag ein bisschen mehr.','Mila und Timur spielen zusammen im Garten.','Papa Ali und Mama Marina sind sehr stolz.','Die Realschule Lise Meitner steht in Paderborn.','Wer jeden Tag übt, wird schnell und sicher.','Heute schreibe ich ohne auf die Tasten zu schauen.','Hussein, Wael, Bilal und Adam kommen zu Besuch.','Eva, Nadya, Arina und Ira lachen laut.']},
  {keys:'EN', title:{de:'Englische Sätze',ru:'Английские предложения',en:'English sentences'}, lines:['The quick brown fox jumps over the lazy dog.','Timur can type fast without looking at the keys.','Practice makes perfect, so I practise every day.','My sister Mila likes music and my father likes cars.','We are learning English at school in Paderborn.']},
];
function stageTitle(i){ const s = STAGES[i]; return s.title ? (s.title[LANG]||s.title.de) : s.keys.split('').concat(s.extra||[]).map(up).join(' + '); }
function allowedUpTo(i){ const set = new Set(' '); for(let j=0;j<=i;j++){ const s = STAGES[j]; if(!s.lines) (s.keys+(s.extra||'')).split('').forEach(k=>set.add(k)); } return set; }
function shuffled(a){ a = a.slice(); for(let i=a.length-1;i>0;i--){ const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; }
function drillText(i){
  const s = STAGES[i];
  if(s.lines) return shuffled(s.lines).slice(0,3);
  const nk = (s.keys+(s.extra||'')).split('').filter(k=>!',.-'.includes(k) || true), allow = allowedUpTo(i), pool = [...allow].filter(k=>k!==' ' && !',.-'.includes(k));
  const reps = nk.map(k=>k+k+k).concat([nk.join('')+nk.join(''), nk.slice().reverse().join('')+nk[0]]);
  const mk = ()=>{ let w = ''; const n = 3+Math.floor(Math.random()*2); for(let c=0;c<n;c++){ const k = Math.random()<.55 ? nk[Math.floor(Math.random()*nk.length)] : pool[Math.floor(Math.random()*pool.length)]; w += ',.-'.includes(k) && c===0 ? pool[0] : k; } return w; };
  const groups = [];
  for(let g=0;g<5;g++) groups.push(mk());
  const ok = WORDS.filter(w=>[...w].every(ch=>allow.has(ch)));
  let ws = shuffled(ok.filter(w=>[...w].some(ch=>nk.includes(ch)))).slice(0,9);
  if(ws.length<6) ws = ws.concat(shuffled(ok).slice(0,6-ws.length));
  const all = reps.concat(shuffled(groups.slice(0, ws.length>=6 ? 2 : 5).concat(ws)));
  while(all.join(' ').length<96) all.push(mk());
  const lines = []; let cur = '';
  all.forEach(w=>{ if((cur+' '+w).trim().length>30){ lines.push(cur.trim()); cur = w; } else cur += ' '+w; });
  if(cur.trim()) lines.push(cur.trim());
  return lines.slice(0,4);
}
function goalWpm(i){ return Math.min(22, 6+i); }

function td(){ if(!S.typing) S.typing = {}; if(!S.typing.done) S.typing.done = {}; return S.typing; }
function typingProgress(){ const d = td().done; return STAGES.filter((s,i)=>d[i] && d[i].stars>0).length/STAGES.length; }
function typingBestWpm(){ return Math.max(0, ...Object.values(td().done).map(x=>x.wpm||0)); }
function firstOpen(){ const d = td().done; const i = STAGES.findIndex((s,j)=>!(d[j] && d[j].stars>0)); return i<0 ? STAGES.length-1 : i; }

let TY = null;
function typingStop(){ if(TY){ removeEventListener('keydown', TY.onKey); cancelAnimationFrame(TY.raf); clearInterval(TY.tick); TY = null; } }
function typingExit(){ typingStop(); goHome(); }
function openTyping(){
  typingStop(); sfx('tap');
  VIEW = {name:'typing'}; updateTabbar();
  const d = td().done, open = firstOpen();
  $('#app').innerHTML = `<div class="view type-home">
    <button class="back-link" onclick="typingExit()">${t('backHome')}</button>
    <section class="world-hero" style="--a:#111634;--b:#3b2fb3"><div class="wh-row"><div class="wh-txt"><p class="eyebrow">⌨️ 10 Finger</p><h1>${t('ty_title')}</h1>
      <div class="wh-stats">${ringSVG(typingProgress(), 54)}<div><b>${Object.values(d).filter(x=>x.stars>0).length} / ${STAGES.length} ${t('ty_stage')}</b><small>⚡ ${typingBestWpm()} ${t('ty_wpm')} · 🌧️ ${td().rain||0}</small></div></div></div>
      <div class="wh-scene">${subjScene('typing')}</div></div></section>
    <p class="sec-sub" style="margin-top:14px">${t('ty_sub')}</p>
    <p class="soft-note type-kbnote">⌨️ ${t('ty_needKb')}</p>
    <button class="resume" style="--a:#0e7490;--b:#19c3f0;--p:1" onclick="startRain()"><span class="resume-fill"></span><span class="resume-ico">🌧️</span>
      <span class="resume-txt"><small>${t('ty_best')}: ${td().rain||0}</small><b>${t('ty_rain')} – ${t('ty_rainSub')}</b></span><span class="resume-go">▶</span></button>
    <div class="tk-grid">${STAGES.map((s,i)=>{ const r = d[i], locked = i>open;
      return `<div class="tk-card ty-card ${locked?'locked':''} ${r&&r.stars>=3?'top':''}" style="--a:#3b2fb3;--b:#19c3f0;--p:${((r?r.stars:0)/3).toFixed(2)};--i:${Math.min(i,14)}" role="button" tabindex="0"
        onclick="startTyping(${i})" onkeydown="if(event.key==='Enter')startTyping(${i})"><span class="tl-fill"></span>
        <span class="tl-top"><small>${t('ty_stage')} ${i+1}</small><b class="tl-pct">${locked?'🔒':r?'⭐'.repeat(r.stars)||'☆':''}</b></span>
        <span class="tl-title">${esc(stageTitle(i))}</span>
        <span class="tk-foot"><span class="tk-att">${t('ty_goal')}: ${goalWpm(i)} ${t('ty_wpm')}</span>${r?`<span class="tk-att">${r.wpm} · ${r.acc}%</span>`:''}</span></div>`; }).join('')}</div></div>`;
  window.scrollTo(0,0);
}

function kbdHTML(){
  return `<div class="kbd" aria-hidden="true">${ROWS.map((row,ri)=>`<div class="kbd-row r${ri}">${ri===3?'<span class="key wide" data-k="shiftL">⇧</span>':''}${row.split('').map(k=>`<span class="key f${FINGER_OF[k]}${'fj'.includes(k)?' bump':''}" data-k="${esc(k)}">${esc(up(k))}</span>`).join('')}${ri===3?'<span class="key wide" data-k="shiftR">⇧</span>':''}</div>`).join('')}
    <div class="kbd-row r4"><span class="key space f8" data-k=" "></span></div></div>`;
}
function startTyping(i){
  if(i>firstOpen()){ sfx('bad'); infoModal('🔒', t('ty_stage')+' '+(i+1), t('ty_locked')); return; }
  typingStop(); sfx('tap');
  const lines = drillText(i);
  TY = {i, lines, li:0, ci:0, ok:0, err:0, bad:new Set(), t0:0, total:lines.join('').length};
  VIEW = {name:'typing'}; updateTabbar();
  $('#app').innerHTML = `<div class="view type-run">
    <div class="type-top"><button class="back-link" onclick="openTyping()">✕</button><b>${t('ty_stage')} ${i+1} · ${esc(stageTitle(i))}</b>
      <span class="type-stat"><b id="tyWpm">0</b><small>${t('ty_wpm')}</small></span><span class="type-stat"><b id="tyAcc">100%</b><small>${t('ty_acc')}</small></span></div>
    <div class="pbar type-bar"><div id="tyBar" style="width:0%"></div></div>
    <div class="type-text" id="tyText"></div>
    <p class="type-hint" id="tyHint"></p>
    ${kbdHTML()}
    <p class="soft-note" style="text-align:center;margin-top:10px">${i<4 ? t('ty_home') : t('ty_goal')+': '+goalWpm(i)+' '+t('ty_wpm')+' · 90% '+t('ty_acc')}</p></div>`;
  paintTyping();
  TY.onKey = e=>{
    if(VIEW.name!=='typing'){ typingStop(); return; }
    if(!TY || e.ctrlKey || e.metaKey) return;
    if(e.key==='Escape'){ openTyping(); return; }
    if(e.key.length!==1) return;
    e.preventDefault();
    const want = TY.lines[TY.li][TY.ci];
    if(!TY.t0) TY.t0 = performance.now();
    if(e.key===want){
      TY.ok++; TY.ci++; sfx('tick');
      if(TY.ci>=TY.lines[TY.li].length){ TY.li++; TY.ci = 0; if(TY.li>=TY.lines.length){ finishTyping(); return; } }
    } else { TY.err++; TY.bad.add(TY.li+':'+TY.ci); sfx('bad'); const el = document.querySelector('.type-text .cur'); if(el){ el.classList.remove('oops'); void el.offsetWidth; el.classList.add('oops'); } }
    paintTyping();
  };
  addEventListener('keydown', TY.onKey);
  TY.tick = setInterval(()=>{ if(TY && TY.t0) paintStats(); }, 500);
  window.scrollTo(0,0);
}
function wpmNow(){ if(!TY.t0) return 0; const min = (performance.now()-TY.t0)/60000; return min>0 ? Math.round(TY.ok/5/min) : 0; }
function accNow(){ return TY.ok+TY.err ? Math.round(TY.ok/(TY.ok+TY.err)*100) : 100; }
function paintStats(){ const w = $('#tyWpm'), a = $('#tyAcc'); if(w) w.textContent = wpmNow(); if(a) a.textContent = accNow()+'%'; }
function paintTyping(){
  const box = $('#tyText'); if(!box) return;
  box.innerHTML = TY.lines.map((ln,li)=>{
    if(li<TY.li-0 && li!==TY.li) return li===TY.li-1 ? `<div class="tline past">${esc(ln)}</div>` : '';
    return `<div class="tline ${li===TY.li?'now':'next'}">${ln.split('').map((ch,ci)=>{
      const cls = li===TY.li ? (ci<TY.ci ? (TY.bad.has(li+':'+ci)?'fixed':'done') : ci===TY.ci ? 'cur' : '') : '';
      return `<span class="${cls}">${ch===' ' ? '&nbsp;' : esc(ch)}</span>`; }).join('')}</div>`; }).join('');
  const done = TY.lines.slice(0,TY.li).join('').length + TY.ci;
  $('#tyBar').style.width = (done/TY.total*100)+'%';
  paintStats();
  const ch = TY.lines[TY.li][TY.ci], low = ch.toLowerCase(), isUp = ch!==low && low!==ch.toUpperCase();
  document.querySelectorAll('.kbd .key.hit').forEach(k=>k.classList.remove('hit'));
  const key = [...document.querySelectorAll('.kbd .key')].find(k=>k.dataset.k===low);
  if(key) key.classList.add('hit');
  const f = FINGER_OF[low];
  if(isUp && f!==undefined){ const sh = document.querySelector(`.kbd .key[data-k="${f<=3?'shiftR':'shiftL'}"]`); if(sh) sh.classList.add('hit'); }
  $('#tyHint').innerHTML = f!==undefined ? `<span class="fdot f${f}"></span> ${t('ty_f'+f)}${isUp?' '+t('ty_shift'):''}` : '';
}
function finishTyping(){
  const i = TY.i, wpm = wpmNow(), acc = accNow(), goal = goalWpm(i);
  const stars = acc>=97 && wpm>=goal*1.4 ? 3 : acc>=90 && wpm>=goal ? 2 : acc>=85 ? 1 : 0;
  typingStop();
  const d = td().done, old = d[i], first = !(old && old.stars>0) && stars>0;
  if(!old || stars>old.stars || (stars===old.stars && wpm>old.wpm)) d[i] = {wpm, acc, stars};
  const xp = stars ? addXP(first ? 25 : 8) : 0;
  save();
  if(stars){ sfx('win'); if(stars===3) confettiBurst(); }
  const hasNext = stars>0 && i<STAGES.length-1;
  openTyping();
  showModal(`<div class="celebrate"><div class="celeb-ico">${stars?'⌨️':'💪'}</div><h3>${stars?t('ty_done'):t('ty_again')}</h3>
    <p class="celeb-big">${'⭐'.repeat(stars)}${'☆'.repeat(3-stars)}</p>
    <p><b>${wpm}</b> ${t('ty_wpm')} · <b>${acc}%</b> ${t('ty_acc')}</p>${xp?`<p class="celeb-spin">⚡ +${xp} XP</p>`:''}
    <div class="wheel-actions">${hasNext?`<button class="btn go" onclick="closeModal();startTyping(${i+1})">${t('ty_next')} ▸</button>`:''}
    <button class="btn ${hasNext?'ghost':'primary'}" onclick="closeModal();startTyping(${i})">${t('retry')}</button>
    <button class="btn ghost" onclick="closeModal();showPendingCelebrations()">${t('ok')}</button></div></div>`, 'celebrate-modal');
}

/* ---------- Wortregen: words fall, typing clears them ---------- */
function startRain(){
  typingStop(); sfx('tap');
  const allow = allowedUpTo(Math.max(4, firstOpen()));
  let pool = WORDS.filter(w=>w.length>1 && [...w].every(ch=>allow.has(ch) && !',.'.includes(ch)));
  if(firstOpen()>=15) pool = pool.concat(NAMES, NAMES);
  if(pool.length<8) pool = ['da','ja','das','als','all','lass','fall','falls'];
  TY = {rain:true, words:[], pool, score:0, lives:3, spawn:.5, time:0, last:performance.now(), cur:null};
  VIEW = {name:'typing'}; updateTabbar();
  $('#app').innerHTML = `<div class="view type-run">
    <div class="type-top"><button class="back-link" onclick="openTyping()">✕</button><b>🌧️ ${t('ty_rain')}</b>
      <span class="type-stat"><b id="rnScore">0</b><small>${t('arc_points')}</small></span><span class="type-stat"><b id="rnLives">❤️❤️❤️</b></span></div>
    <div class="rain" id="rain"><div class="rain-ground"></div></div>
    <p class="soft-note" style="text-align:center;margin-top:10px">${t('ty_rainSub')}</p></div>`;
  const box = $('#rain');
  TY.onKey = e=>{
    if(VIEW.name!=='typing'){ typingStop(); return; }
    if(!TY || e.ctrlKey || e.metaKey) return;
    if(e.key==='Escape'){ openTyping(); return; }
    if(e.key.length!==1) return; e.preventDefault();
    if(!TY.cur){ const c = TY.words.filter(w=>w.text[0]===e.key).sort((a,b)=>b.y-a.y)[0]; if(c){ TY.cur = c; c.n = 0; } }
    const w = TY.cur;
    if(w && w.text[w.n]===e.key){ w.n++; sfx('tick'); w.el.innerHTML = `<b>${esc(w.text.slice(0,w.n))}</b>${esc(w.text.slice(w.n))}`; w.el.classList.add('aim');
      if(w.n>=w.text.length){ TY.score += w.text.length; w.el.classList.add('pop'); const el = w.el; setTimeout(()=>el.remove(), 220); TY.words = TY.words.filter(x=>x!==w); TY.cur = null; sfx('ok'); $('#rnScore').textContent = TY.score; } }
    else sfx('bad');
  };
  addEventListener('keydown', TY.onKey);
  const frame = now=>{
    if(!TY || !TY.rain || !box.isConnected) return;
    const dt = Math.min(.05,(now-TY.last)/1000); TY.last = now; TY.time += dt;
    const h = box.clientHeight, wd = box.clientWidth;
    TY.spawn -= dt;
    if(TY.spawn<=0){ TY.spawn = Math.max(.9, 2.4-TY.time*.02); const text = TY.pool[Math.floor(Math.random()*TY.pool.length)];
      if(!TY.words.some(w=>w.text[0]===text[0])){ const el = document.createElement('span'); el.className = 'drop'; el.textContent = text; box.appendChild(el);
        TY.words.push({text, el, n:0, x:20+Math.random()*Math.max(40, wd-140), y:-30, v:34+Math.min(60, TY.time*.7)+Math.random()*14}); } }
    for(const w of TY.words){ w.y += w.v*dt; w.el.style.transform = `translate(${w.x}px,${w.y}px)`;
      if(w.y>h-44){ w.dead = true; w.el.remove(); if(TY.cur===w) TY.cur = null; TY.lives--; sfx('bad'); $('#rnLives').textContent = '❤️'.repeat(Math.max(0,TY.lives)) || '–'; } }
    TY.words = TY.words.filter(w=>!w.dead);
    if(TY.lives<=0){ endRain(); return; }
    TY.raf = requestAnimationFrame(frame);
  };
  TY.raf = requestAnimationFrame(frame);
  window.scrollTo(0,0);
}
function endRain(){
  const score = TY.score; typingStop();
  const rec = score>(td().rain||0); if(rec) td().rain = score;
  const xp = addXP(Math.min(40, Math.round(score/3))); save();
  openTyping(); sfx(rec?'level':'win'); if(rec) confettiBurst();
  showModal(`<div class="celebrate"><div class="celeb-ico">🌧️</div><h3>${t('ty_rainOver')}</h3><p class="celeb-big">${score} ${t('arc_points')}</p>
    <p>${rec ? '🏆 '+t('arc_new') : t('ty_best')+': '+(td().rain||0)}</p><p class="celeb-spin">⚡ +${xp} XP</p>
    <div class="wheel-actions"><button class="btn spin-btn" onclick="closeModal();startRain()">${t('retry')}</button>
    <button class="btn ghost" onclick="closeModal();showPendingCelebrations()">${t('ok')}</button></div></div>`, 'celebrate-modal');
}

Object.assign(window, {openTyping, startTyping, startRain, typingExit, typingStop, typingProgress, typingBestWpm, TYPING_STAGES:STAGES});
})();
