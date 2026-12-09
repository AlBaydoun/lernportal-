/* ============ WORTSPIELE part 2: Wortgitter, Kreuzworträtsel, Blasen-Jagd, Hör-Diktat, Buchstaben-Schlange ============
   Uses the core from js/wordgames.js (WGAMES, WG, window.WGK). Loaded right after it. */
(function(){
const K = window.WGK;
const {up, chars, wordOK, onKb, similar, arCls, dirOf, wgSay, pickItems, clueHTML, wordHTML, helpHTML, sayBtnHTML, keyboardHTML, progressHTML, keyChar, wgFrame, toastMsg} = K;
const rnd = n=>Math.floor(Math.random()*n);
Object.assign(I18N, {
  g_search:{de:'Wortgitter',ru:'Поиск слов',en:'Word Grid'},
  g_search_s:{de:'Finde die versteckten Wörter im Buchstabengitter – zieh mit dem Finger darüber.',ru:'Найди спрятанные слова в сетке букв – проведи по ним пальцем.',en:'Find the hidden words in the letter grid – drag your finger across them.'},
  g_cross:{de:'Kreuzworträtsel',ru:'Кроссворд',en:'Crossword'},
  g_cross_s:{de:'Bilder als Fragen: Schreib die Wörter ins Gitter.',ru:'Картинки – это вопросы: впиши слова в сетку.',en:'Pictures are the clues: write the words into the grid.'},
  g_bubbles:{de:'Blasen-Jagd',ru:'Охота на пузыри',en:'Bubble Hunt'},
  g_bubbles_s:{de:'Tipp die Blase mit dem richtigen Wort, bevor sie wegfliegt.',ru:'Лопни пузырь с правильным словом, пока он не улетел.',en:'Pop the bubble with the right word before it floats away.'},
  g_listen:{de:'Hör-Diktat',ru:'Диктант на слух',en:'Listen & Spell'},
  g_listen_s:{de:'Hör genau hin und schreib das Wort richtig.',ru:'Внимательно послушай и напиши слово правильно.',en:'Listen carefully and spell the word.'},
  g_snake:{de:'Buchstaben-Schlange',ru:'Буквенная змейка',en:'Letter Snake'},
  g_snake_s:{de:'Lenk die Schlange und friss die Buchstaben in der richtigen Reihenfolge.',ru:'Управляй змейкой и собирай буквы в правильном порядке.',en:'Steer the snake and eat the letters in the right order.'},
  wg_found:{de:'gefunden',ru:'найдено',en:'found'},
  wg_dragHint:{de:'Zieh vom ersten bis zum letzten Buchstaben – oder tipp beide an.',ru:'Проведи от первой до последней буквы – или нажми на обе.',en:'Drag from the first to the last letter – or tap both.'},
  wg_across:{de:'Waagrecht',ru:'По горизонтали',en:'Across'},
  wg_down:{de:'Senkrecht',ru:'По вертикали',en:'Down'},
  wg_reveal:{de:'Buchstaben zeigen',ru:'Показать букву',en:'Show letter'},
  wg_giveUp:{de:'Auflösen',ru:'Показать всё',en:'Solve all'},
  wg_tapCell:{de:'Tipp auf ein Kästchen und schreib.',ru:'Нажми на клетку и пиши.',en:'Tap a box and write.'},
  wg_hear:{de:'Nochmal hören',ru:'Послушать ещё',en:'Hear again'},
  wg_slow:{de:'Langsam',ru:'Медленно',en:'Slowly'},
  wg_picHint:{de:'Bild zeigen',ru:'Показать картинку',en:'Show picture'},
  wg_snakeGo:{de:'Wisch oder drück einen Pfeil zum Starten',ru:'Проведи пальцем или нажми стрелку, чтобы начать',en:'Swipe or press an arrow to start'},
  wg_eat:{de:'Friss die Buchstaben der Reihe nach!',ru:'Собирай буквы по порядку!',en:'Eat the letters in order!'},
  wg_ouch:{de:'Falscher Buchstabe!',ru:'Не та буква!',en:'Wrong letter!'},
  wg_tail:{de:'Autsch, in den Schwanz gebissen!',ru:'Ой, укусила себя за хвост!',en:'Ouch, bit your own tail!'},
  wg_findWord:{de:'Welches Wort passt?',ru:'Какое слово подходит?',en:'Which word matches?'},
});
const flash = (msg)=>{ const el = document.getElementById('wgFlash'); if(!el) return; el.textContent = msg; el.classList.remove('on'); void el.offsetWidth; el.classList.add('on'); };
const flashHTML = '<div class="wg-flash" id="wgFlash" aria-live="polite"></div>';

/* ============ 6 · Wortgitter: word search ============ */
const WS_DIRS = [[0,1],[0,1],[1,0],[1,0],[1,1],[-1,1]];
const WS_COL = ['#f59e0b','#22c55e','#06b6d4','#a855f7','#ef4444','#3b82f6','#ec4899'];
WGAMES.search = {
  ico:'🔎', a:'#0d9488', b:'#84cc16', min:6,
  filter:it=>wordOK(it.lang, it.w, true, 3, 8),
  start(s){
    const N = 9; s.N = N; let best = null;
    for(let a=0; a<14; a++){
      const g = Array.from({length:N}, ()=>Array(N).fill('')), words = [];
      const list = pickItems(s.pool, 9).map(it=>({it, ch:chars(s.lang, it.w)})).sort((x,y)=>y.ch.length-x.ch.length);
      for(const w of list){
        if(words.some(x=>x.ch.join('')===w.ch.join(''))) continue;
        const L = w.ch.length; let cells = null;
        for(let tr=0; tr<160 && !cells; tr++){
          const [dr,dc] = WS_DIRS[rnd(WS_DIRS.length)];
          const r0 = dr===1 ? rnd(N-L+1) : dr===-1 ? L-1+rnd(N-L+1) : rnd(N), c0 = dc===1 ? rnd(N-L+1) : rnd(N);
          const cs = Array.from({length:L}, (_,i)=>[r0+dr*i, c0+dc*i]);
          if(cs.every(([r,c],i)=>g[r][c]==='' || g[r][c]===w.ch[i])) cells = cs;
        }
        if(!cells) continue;
        cells.forEach(([r,c],i)=>g[r][c] = w.ch[i]);
        words.push({it:w.it, ch:w.ch, cells, found:false});
        if(words.length>=6) break;
      }
      if(!best || words.length>best.words.length) best = {grid:g, words};
      if(words.length>=6) break;
    }
    const fill = [...(K.COMMON[s.lang]||'') + K.ALPHA[s.lang].join('')].filter(c=>c!=='ء');
    best.grid.forEach(row=>row.forEach((c,j)=>{ if(!c) row[j] = fill[rnd(fill.length)]; }));
    Object.assign(s, best, {sel:[], pend:null, hints:0, hint:null, t0:Date.now(), fc:{}});
  },
  html(s){
    const found = s.words.filter(w=>w.found).length;
    return `<p class="wg-inst">${t('wg_dragHint')} <b>${found} / ${s.words.length}</b> ${t('wg_found')}</p>
      <div class="ws-grid${arCls(s.lang)}" id="wsGrid" dir="${dirOf(s.lang)}" style="--n:${s.N}">${s.grid.map((row,r)=>row.map((c,j)=>{ const k = r+','+j, fc = s.fc[k];
        return `<span class="ws-c ${fc?'f':''} ${s.hint===k?'hint':''} ${s.pend===k?'pend':''}" data-k="${k}" ${fc?`style="--fc:${fc}"`:''}>${c}</span>`; }).join('')).join('')}</div>
      <ul class="ws-list">${s.words.map(w=>`<li class="${w.found?'done':''}"><span class="wg-emo sm">${w.it.e}</span>
        <span class="ws-t"><span class="ws-h">${helpHTML(w.it)}</span><span class="ws-w${arCls(s.lang)}" dir="${dirOf(s.lang)}">${w.found ? w.ch.join('') : w.ch.map(()=>'·').join('')}</span></span></li>`).join('')}</ul>
      <div class="wg-actions"><button class="btn ghost sm" onclick="WGAMES.search.giveHint()">💡 ${t('wg_hint')}</button></div>`;
  },
  mount(s){
    const grid = document.getElementById('wsGrid'); if(!grid) return;
    let start = null, moved = false;
    const cellAt = e=>{ const el = document.elementFromPoint(e.clientX, e.clientY); const c = el && el.closest && el.closest('.ws-c'); return c && grid.contains(c) ? c.dataset.k : null; };
    grid.onpointerdown = e=>{ const k = cellAt(e); if(!k) return; e.preventDefault(); start = k; moved = false; try{ grid.setPointerCapture(e.pointerId); }catch(_){} this.show(s, this.line(s, k, k)); };
    grid.onpointermove = e=>{ if(!start) return; const k = cellAt(e); if(!k) return; if(k!==start) moved = true; this.show(s, this.line(s, start, k) || [start]); };
    grid.onpointerup = e=>{ if(!start) return; const k = cellAt(e) || start, a = start; start = null;
      if(!moved && k===a){ if(s.pend && s.pend!==a){ const p = s.pend; s.pend = null; this.test(s, this.line(s, p, a)); } else { s.pend = s.pend===a ? null : a; sfx('tick'); this.show(s, []); this.pendMark(s); } return; }
      s.pend = null; this.test(s, this.line(s, a, k)); };
    grid.onpointercancel = ()=>{ start = null; this.show(s, []); };
  },
  line(s, a, b){
    const [r0,c0] = a.split(',').map(Number), [r1,c1] = b.split(',').map(Number), dr = Math.sign(r1-r0), dc = Math.sign(c1-c0), n = Math.max(Math.abs(r1-r0), Math.abs(c1-c0));
    if(!(r0===r1 || c0===c1 || Math.abs(r1-r0)===Math.abs(c1-c0))) return null;
    return Array.from({length:n+1}, (_,i)=>(r0+dr*i)+','+(c0+dc*i));
  },
  show(s, cells){ document.querySelectorAll('#wsGrid .ws-c.sel').forEach(el=>el.classList.remove('sel')); (cells||[]).forEach(k=>{ const el = document.querySelector(`#wsGrid [data-k="${k}"]`); if(el) el.classList.add('sel'); }); },
  pendMark(s){ document.querySelectorAll('#wsGrid .ws-c.pend').forEach(el=>el.classList.remove('pend')); if(s.pend){ const el = document.querySelector(`#wsGrid [data-k="${s.pend}"]`); if(el) el.classList.add('pend'); } },
  test(s, cells){
    if(!cells || cells.length<2){ this.show(s, []); return; }
    const str = cells.map(k=>{ const [r,c] = k.split(',').map(Number); return s.grid[r][c]; }).join('');
    const w = s.words.find(w=>!w.found && (w.ch.join('')===str || [...w.ch].reverse().join('')===str));
    if(!w){ sfx('bad'); this.show(s, []); this.pendMark(s); return; }
    w.found = true; const col = WS_COL[s.words.filter(x=>x.found).length % WS_COL.length];
    cells.forEach(k=>s.fc[k] = col); s.hint = null;
    sfx('ok'); wgScore(10); wgPlayed(w.it, true); wgSay(s.lang, w.it.say);
    if(s.words.every(x=>x.found)){
      const sec = (Date.now()-s.t0)/1000; wgScore(Math.max(0, 40 - Math.floor(sec/6)));
      wgStage(); return wgLater(()=>wgFinish(Math.max(.2, 1 - s.hints*.12)), 800);
    }
    wgStage();
  },
  giveHint(){ const s = WG; if(!s) return; const w = shuf(s.words.filter(x=>!x.found))[0]; if(!w) return;
    s.hint = w.cells[0][0]+','+w.cells[0][1]; s.hints++; wgScore(-3); sfx('tap'); wgStage(); },
};

/* ============ 7 · Kreuzworträtsel: crossword generated from the word pool ============ */
const CW_MAXW = 11, CW_MAXH = 12;
function crossBuild(list){
  let best = null;
  for(let at=0; at<30; at++){
    const words = at===0 ? list.slice().sort((a,b)=>b.ch.length-a.ch.length) : shuf(list);
    const cells = new Map(), placed = [], key = (r,c)=>r+','+c;
    const put = (w,r,c,dir)=>{ w.ch.forEach((ch,i)=>{ const k = key(r+(dir?i:0), c+(dir?0:i)); const x = cells.get(k) || {ch, a:0, d:0}; if(dir) x.d = 1; else x.a = 1; cells.set(k, x); }); placed.push({w, r, c, dir}); };
    const fit = (w,r,c,dir)=>{
      const dr = dir?1:0, dc = dir?0:1, L = w.ch.length;
      if(cells.has(key(r-dr, c-dc)) || cells.has(key(r+dr*L, c+dc*L))) return -1;
      let inter = 0;
      for(let i=0; i<L; i++){ const rr = r+dr*i, cc = c+dc*i, x = cells.get(key(rr,cc));
        if(x){ if(x.ch!==w.ch[i] || (dir ? x.d : x.a)) return -1; inter++; }
        else if(cells.has(key(rr+dc, cc+dr)) || cells.has(key(rr-dc, cc-dr))) return -1; }
      return inter;
    };
    const first = words[0]; if(first.ch.length>CW_MAXW) continue;
    put(first, 0, 0, 0);
    let b = {r0:0, r1:0, c0:0, c1:first.ch.length-1};
    for(const w of words.slice(1)){
      if(placed.length>=8) break;
      let cand = null;
      for(const [k,x] of cells){ const [r0,c0] = k.split(',').map(Number);
        w.ch.forEach((ch,i)=>{ if(ch!==x.ch) return;
          [0,1].forEach(dir=>{ if(dir ? x.d : x.a) return;
            const r = dir ? r0-i : r0, c = dir ? c0 : c0-i, inter = fit(w, r, c, dir); if(inter<1) return;
            const nb = {r0:Math.min(b.r0,r), r1:Math.max(b.r1, r+(dir?w.ch.length-1:0)), c0:Math.min(b.c0,c), c1:Math.max(b.c1, c+(dir?0:w.ch.length-1))};
            const W = nb.c1-nb.c0+1, H = nb.r1-nb.r0+1; if(W>CW_MAXW || H>CW_MAXH) return;
            const sc = inter*30 - W*H + Math.random()*4 + (dir ? 2 : 0);
            if(!cand || sc>cand.sc) cand = {r, c, dir, sc, nb};
          }); }); }
      if(cand){ put(w, cand.r, cand.c, cand.dir); b = cand.nb; }
    }
    const H = b.r1-b.r0+1, W = b.c1-b.c0+1, score = placed.length*100 - W*H*.5 - Math.abs(W-H)*3;
    if(!best || score>best.score) best = {placed:placed.map(p=>({...p, r:p.r-b.r0, c:p.c-b.c0})), score, W, H};
  }
  return best;
}
WGAMES.cross = {
  ico:'✏️', a:'#4f46e5', b:'#06b6d4', min:8,
  filter:it=>wordOK(it.lang, it.w, true, 3, 9),
  start(s){
    const seen = new Set(), list = [];
    shuf(s.pool).forEach(it=>{ const ch = chars(s.lang, it.w), k = ch.join(''); if(list.length<14 && !seen.has(k)){ seen.add(k); list.push({it, ch}); } });
    const cw = crossBuild(list);
    const starts = [...new Set(cw.placed.map(p=>p.r+','+p.c))].sort((a,b)=>{ const [ra,ca] = a.split(',').map(Number), [rb,cb] = b.split(',').map(Number); return ra-rb || ca-cb; });
    s.cells = {}; s.words = cw.placed.map(p=>{
      const ks = p.w.ch.map((ch,i)=>{ const k = (p.r+(p.dir?i:0))+','+(p.c+(p.dir?0:i)); s.cells[k] = {ch}; return k; });
      return {it:p.w.it, ch:p.w.ch, dir:p.dir, ks, num:starts.indexOf(p.r+','+p.c)+1, solved:false, hinted:false};
    });
    s.words.forEach(w=>{ s.cells[w.ks[0]].num = w.num; });
    s.W = cw.W; s.H = cw.H; s.fill = {}; s.given = {}; s.bad = {}; s.hints = 0;
    const w0 = s.words.slice().sort((a,b)=>a.num-b.num)[0]; s.sel = {k:w0.ks[0], dir:w0.dir};
  },
  wordsAt(s, k){ return s.words.filter(w=>w.ks.includes(k)); },
  curWord(s){ const ws = this.wordsAt(s, s.sel.k); return ws.find(w=>w.dir===s.sel.dir) || ws[0]; },
  html(s){
    const cw = this.curWord(s), hl = new Set(cw ? cw.ks : []), solved = new Set(s.words.filter(w=>w.solved).flatMap(w=>w.ks));
    let grid = '';
    for(let r=0; r<s.H; r++) for(let c=0; c<s.W; c++){ const k = r+','+c, x = s.cells[k];
      if(!x){ grid += '<span class="cw-e"></span>'; continue; }
      grid += `<button class="cw-c ${k===s.sel.k?'sel':''} ${hl.has(k)?'hl':''} ${solved.has(k)?'ok':''} ${s.bad[k]?'bad':''} ${s.given[k]?'given':''}" onclick="WGAMES.cross.tap('${k}')">${x.num?`<i>${x.num}</i>`:''}<b>${s.fill[k]||''}</b></button>`; }
    const arrow = d=>d ? '↓' : (s.lang==='ar' ? '←' : '→');
    const clue = w=>`<li class="${w.solved?'done':''} ${w===cw?'cur':''}" onclick="WGAMES.cross.pickWord(${s.words.indexOf(w)})"><b>${w.num}${arrow(w.dir)}</b><span class="wg-emo sm">${w.it.e}</span>${helpHTML(w.it)}<small>(${w.ch.length})</small></li>`;
    const by = d=>s.words.filter(w=>w.dir===d).sort((a,b)=>a.num-b.num);
    return `<p class="wg-inst">${t('wg_tapCell')}</p>
      <div class="cw-wrap"><div class="cw-grid${arCls(s.lang)}" dir="${dirOf(s.lang)}" style="--w:${s.W}">${grid}</div></div>
      ${cw ? `<div class="cw-cur"><b>${cw.num}${arrow(cw.dir)}</b><span class="wg-emo">${cw.it.e}</span><span class="cw-curh">${helpHTML(cw.it)}${cw.it.art ? `<small class="wg-art">${cw.it.art} …</small>` : ''}</span><small>(${cw.ch.length})</small></div>` : ''}
      ${keyboardHTML(s.lang, null, 'wgCrossKey')}
      <div class="wg-actions"><button class="btn ghost sm" onclick="wgCrossKey('⌫')">⌫</button><button class="btn ghost sm" onclick="WGAMES.cross.reveal()">💡 ${t('wg_reveal')}</button><button class="btn ghost sm" onclick="WGAMES.cross.solveAll()">🏳️ ${t('wg_giveUp')}</button></div>
      <div class="cw-clues"><div><h4>${arrow(0)} ${t('wg_across')}</h4><ol>${by(0).map(clue).join('')}</ol></div><div><h4>↓ ${t('wg_down')}</h4><ol>${by(1).map(clue).join('')}</ol></div></div>`;
  },
  tap(k){ const s = WG; if(!s) return; const ws = this.wordsAt(s, k);
    if(s.sel.k===k && ws.length>1) s.sel.dir = 1 - s.sel.dir;
    else { s.sel.k = k; if(!ws.some(w=>w.dir===s.sel.dir)) s.sel.dir = ws[0].dir; }
    sfx('tick'); wgStage(); },
  pickWord(i){ const s = WG; if(!s) return; const w = s.words[i]; s.sel = {k:w.ks.find(k=>!s.fill[k]) || w.ks[0], dir:w.dir}; sfx('tick'); wgStage(); },
  move(s, step){ const w = this.curWord(s); if(!w) return; const i = w.ks.indexOf(s.sel.k) + step; if(i>=0 && i<w.ks.length) s.sel.k = w.ks[i]; },
  key(c){
    const s = WG; if(!s) return;
    if(c==='⌫'){ if(s.fill[s.sel.k] && !s.given[s.sel.k]) delete s.fill[s.sel.k]; else { this.move(s, -1); if(!s.given[s.sel.k]) delete s.fill[s.sel.k]; } sfx('tick'); wgStage(); return; }
    const locked = this.wordsAt(s, s.sel.k).some(w=>w.solved);
    if(!locked && !s.given[s.sel.k]) s.fill[s.sel.k] = c;
    sfx('tap'); this.judge(s, s.sel.k);
    const w = this.curWord(s);
    if(w && !w.solved){ let i = w.ks.indexOf(s.sel.k) + 1; while(i<w.ks.length && (s.given[w.ks[i]])) i++; if(i<w.ks.length) s.sel.k = w.ks[i]; }
    else if(w && w.solved){ const nx = s.words.find(x=>!x.solved); if(nx) s.sel = {k:nx.ks.find(k=>!s.fill[k]) || nx.ks[0], dir:nx.dir}; }
    wgStage();
  },
  judge(s, k){
    this.wordsAt(s, k).forEach(w=>{
      if(w.solved || !w.ks.every(x=>s.fill[x])) return;
      if(w.ks.every((x,i)=>s.fill[x]===w.ch[i])){ w.solved = true; sfx('ok'); wgScore(w.hinted ? 8 : 15); wgPlayed(w.it, !w.hinted); wgSay(s.lang, w.it.say); flash('✓ '+w.ch.join('')); }
      else { w.ks.forEach(x=>{ if(s.fill[x]!==s.cells[x].ch) s.bad[x] = 1; }); sfx('bad');
        wgLater(()=>{ w.ks.forEach(x=>{ if(s.bad[x]){ delete s.bad[x]; delete s.fill[x]; } }); wgStage(); }, 800); }
    });
    if(s.words.every(w=>w.solved)) wgLater(()=>wgFinish(s.words.filter(w=>!w.hinted).length / s.words.length), 700);
  },
  reveal(){ const s = WG; if(!s) return; const k = s.sel.k; if(s.fill[k]===s.cells[k].ch) return;
    s.fill[k] = s.cells[k].ch; s.given[k] = 1; s.hints++; this.wordsAt(s, k).forEach(w=>w.hinted = true); sfx('tap'); this.judge(s, k); wgStage(); },
  solveAll(){ const s = WG; if(!s) return; s.words.forEach(w=>{ if(!w.solved){ w.hinted = true; w.solved = true; wgPlayed(w.it, false); w.ks.forEach((k,i)=>{ s.fill[k] = w.ch[i]; }); } }); wgStage(); wgLater(()=>wgFinish(s.words.filter(w=>!w.hinted).length / s.words.length), 1200); },
  onKey(s, e){
    if(e.key==='Backspace'){ this.key('⌫'); return true; }
    const arrows = {ArrowRight:[0, s.lang==='ar'?-1:1], ArrowLeft:[0, s.lang==='ar'?1:-1], ArrowDown:[1,1], ArrowUp:[1,-1]};
    if(arrows[e.key]){ const [dir, st] = arrows[e.key]; const [r,c] = s.sel.k.split(',').map(Number); const k = dir ? (r+st)+','+c : r+','+(c+st);
      if(s.cells[k]){ s.sel.k = k; if(this.wordsAt(s, k).some(w=>w.dir===dir)) s.sel.dir = dir; wgStage(); } return true; }
    const c = keyChar(s.lang, e); if(c){ this.key(c); return true; } return false;
  },
};

/* ============ 8 · Blasen-Jagd: pop the bubble with the right word ============ */
WGAMES.bubbles = {
  ico:'🫧', a:'#0284c7', b:'#7c3aed', min:8,
  start(s){ s.hearts = 3; s.wave = 0; s.max = 15; s.ok = 0; s.bs = []; s.recent = []; s.busy = false; },
  html(s){
    return `<div class="bb-hud"><span id="bbHearts">${'❤️'.repeat(s.hearts)}${'🤍'.repeat(3-s.hearts)}</span><span id="bbWave">${Math.min(s.wave,s.max)} / ${s.max}</span></div>
      <div class="bb-field" id="bbField">${flashHTML}</div>
      <div class="bb-target" id="bbTarget"></div>`;
  },
  mount(s){
    const f = document.getElementById('bbField'); s.W = f.clientWidth; s.H = f.clientHeight; s.bs = [];
    this.wave(s);
    wgFrame(dt=>this.tick(s, dt));
  },
  wave(s){
    s.bs.forEach(b=>b.el.remove()); s.bs = []; s.busy = false;
    s.wave++; if(s.wave>s.max || s.hearts<=0) return this.end(s);
    const target = pickItems(s.pool, 1, x=>!s.recent.includes(x.id))[0] || pickItems(s.pool,1)[0];
    s.recent = s.recent.concat(target.id).slice(-6);
    const others = pickItems(s.pool, 3, x=>x.id!==target.id && x.w!==target.w);
    s.target = target;
    const f = document.getElementById('bbField'), lanes = shuf([0,1,2,3]), list = shuf([target].concat(others));
    const lw = s.W/4, travel = Math.max(3.8, 7.6 - s.wave*.26);
    s.v = (s.H+120)/travel;
    list.forEach((it,i)=>{
      const el = document.createElement('button'); el.className = 'bb-b'+arCls(s.lang); el.dir = dirOf(s.lang); el.textContent = it.w;
      el.style.setProperty('--h', (i*77 + s.wave*31) % 360);
      f.appendChild(el);
      const w = Math.min(lw*1.9, Math.max(78, el.offsetWidth)), x = Math.max(4, Math.min(s.W-w-4, lanes[i]*lw + lw/2 - w/2 + (Math.random()-.5)*lw*.4));
      const b = {it, el, x, y:s.H + 20 + i*(s.H*.16), ph:Math.random()*6, w, ok:it===target, dead:false};
      el.onpointerdown = e=>{ e.preventDefault(); this.hit(s, b); };
      s.bs.push(b);
    });
    const tg = document.getElementById('bbTarget');
    if(tg) tg.innerHTML = `<span class="wg-emo">${target.pic ? target.e : '❓'}</span><div><small>${t('wg_findWord')}</small>${helpHTML(target)}</div>`;
    const wv = document.getElementById('bbWave'); if(wv) wv.textContent = s.wave+' / '+s.max;
  },
  tick(s, dt){
    s.time = (s.time||0) + dt;
    for(const b of s.bs){ if(b.dead) continue;
      b.y -= s.v*dt; const x = b.x + Math.sin(s.time*1.6 + b.ph)*7;
      b.el.style.transform = `translate(${x.toFixed(1)}px,${b.y.toFixed(1)}px)`;
      if(b.y < -90){ b.dead = true; b.el.remove(); if(b.ok && !s.busy) this.miss(s); }
    }
  },
  hit(s, b){
    if(b.dead || s.busy) return;
    if(b.ok){
      s.busy = true; s.ok++; b.dead = true; b.el.classList.add('pop'); sfx('ok');
      wgScore(10 + Math.round(6*Math.max(0, b.y/s.H))); wgPlayed(b.it, true); wgSay(s.lang, b.it.say);
      s.bs.forEach(o=>{ if(o!==b){ o.dead = true; o.el.classList.add('fade'); } });
      wgLater(()=>this.wave(s), 650);
    } else {
      b.dead = true; b.el.classList.add('no'); sfx('bad'); s.hearts--; this.hud(s); wgPlayed(s.target, false);
      if(s.hearts<=0){ s.busy = true; this.reveal(s); wgLater(()=>this.end(s), 1400); }
    }
  },
  miss(s){ s.busy = true; s.hearts--; this.hud(s); sfx('bad'); wgPlayed(s.target, false); this.reveal(s); wgLater(()=>s.hearts<=0 ? this.end(s) : this.wave(s), 1500); },
  reveal(s){ flash('👉 '+s.target.w); const tb = s.bs.find(b=>b.ok); if(tb && !tb.el.isConnected) return; if(tb) tb.el.classList.add('show'); },
  hud(s){ const h = document.getElementById('bbHearts'); if(h){ h.textContent = '❤️'.repeat(Math.max(0,s.hearts)) + '🤍'.repeat(3-Math.max(0,s.hearts)); h.classList.remove('bump'); void h.offsetWidth; h.classList.add('bump'); } },
  end(s){ if(WG!==s || s.end) return; wgFinish(s.ok / s.max); },
};

/* ============ 9 · Hör-Diktat: hear the word, spell it ============ */
WGAMES.listen = {
  ico:'🎧', a:'#db2777', b:'#f59e0b', min:6, needVoice:true,
  filter:it=>wordOK(it.lang, it.w, false, 3, 10),
  start(s){ s.items = pickItems(s.pool, 8); s.i = 0; this.word(s); },
  word(s){ const it = s.items[s.i]; s.cur = it; s.ch = chars(s.lang, it.w); s.typed = s.ch.map(c=>onKb(s.lang, c) ? '' : c);
    s.tries = 0; s.pic = false; s.state = ''; s.bad = {}; s.say = true; },
  html(s){
    const it = s.cur;
    const slots = s.ch.map((c,i)=>{ const v = s.state==='lost' ? c : s.typed[i]; return `<span class="ls-s ${v?'fill':''} ${s.bad[i]?'bad':''} ${s.state==='won'?'ok':''} ${s.state==='lost' && s.typed[i]!==c?'miss':''}">${v||''}</span>`; }).join('');
    const after = s.state ? `<div class="wg-after ${s.state}"><b>${s.state==='won' ? '🎉 '+t('wg_right') : '👂 '+t('wg_itWas')}</b><div class="wg-solw">${wordHTML(it, true)} ${sayBtnHTML(it)}</div>
      <div class="wg-solh"><span class="wg-emo sm">${it.e}</span>${helpHTML(it)}</div>
      <button class="btn go" onclick="WGAMES.listen.next()">${s.i+1<s.items.length ? t('wg_next')+' ▶' : '🏁 '+t('wg_done')}</button></div>` : '';
    return `${progressHTML(s.i, s.items.length)}
      <div class="ls-ear"><button class="ls-big" onclick="WGAMES.listen.hear(1)" aria-label="${t('wg_hear')}">🔊</button>
        <div class="ls-side"><button class="btn ghost sm" onclick="WGAMES.listen.hear(.5)">🐢 ${t('wg_slow')}</button>
        ${s.pic || s.state ? `<div class="ls-pic"><span class="wg-emo">${it.e}</span>${helpHTML(it)}</div>` : `<button class="btn ghost sm" onclick="WGAMES.listen.showPic()">💡 ${t('wg_picHint')}</button>`}</div></div>
      <div class="ls-row${arCls(s.lang)}" dir="${dirOf(s.lang)}">${it.art ? `<span class="ls-art">${it.art}</span>` : ''}${slots}</div>
      ${after || `${keyboardHTML(s.lang, null, 'wgListenKey')}<div class="wg-actions"><button class="btn ghost sm" onclick="wgListenKey('⌫')">⌫</button></div>`}`;
  },
  mount(s){ if(s.say && !s.state){ s.say = false; wgLater(()=>wgSay(s.lang, s.cur.say), 350); } },
  hear(rate){ const s = WG; if(!s) return; if(!wgSay(s.lang, s.cur.say, rate<1 ? .5 : .85)) toastMsg(t('wg_noVoice').replace('{l}', K.GL_NAME[s.lang])); },
  showPic(){ const s = WG; if(!s || s.state) return; s.pic = true; sfx('tap'); wgStage(); },
  key(c){
    const s = WG; if(!s || s.state) return;
    if(c==='⌫'){ for(let i=s.typed.length-1; i>=0; i--){ if(onKb(s.lang, s.ch[i]) && s.typed[i] && !s.bad[i]){ s.typed[i] = ''; break; } } sfx('tick'); wgStage(); return; }
    const i = s.typed.findIndex((v,j)=>!v && onKb(s.lang, s.ch[j])); if(i<0) return;
    s.typed[i] = c; sfx('tap');
    if(s.typed.every(v=>v)) this.check(s); else wgStage();
  },
  check(s){
    if(s.typed.join('')===s.ch.join('')){ s.state = 'won'; sfx('level'); wgScore(Math.max(3, 14 - s.tries*4 - (s.pic?3:0))); wgPlayed(s.cur, s.tries===0); wgSay(s.lang, s.cur.say); wgStage(); return; }
    s.tries++; sfx('bad'); s.bad = {}; s.typed.forEach((v,i)=>{ if(v!==s.ch[i]) s.bad[i] = 1; });
    if(s.tries>=3){ s.state = 'lost'; wgPlayed(s.cur, false); wgStage(); return; }
    if(s.tries>=2) s.pic = true;
    wgStage();
    wgLater(()=>{ Object.keys(s.bad).forEach(i=>{ s.typed[i] = ''; }); s.bad = {}; wgStage(); wgSay(s.lang, s.cur.say, .6); }, 900);
  },
  next(){ const s = WG; if(!s) return; s.i++; if(s.i>=s.items.length) return wgFinish(s.score/(s.items.length*14)); this.word(s); wgStage(); },
  onKey(s, e){ if(s.state){ if(e.key==='Enter'){ this.next(); return true; } return false; }
    if(e.key==='Backspace'){ this.key('⌫'); return true; } const c = keyChar(s.lang, e); if(c){ this.key(c); return true; } return false; },
};

/* ============ 10 · Buchstaben-Schlange: steer, eat the letters in order ============ */
const SC = 10, SR = 12, SS = 40;
WGAMES.snake = {
  ico:'🐍', a:'#65a30d', b:'#0d9488', min:5,
  filter:it=>wordOK(it.lang, it.w, false, 3, 9),
  start(s){ s.items = pickItems(s.pool, 5); s.i = 0; s.hearts = 3; s.tick = .36; s.run = false; s.acc = 0; s.fx = []; s.pause = 0; s.shake = 0; s.wrongW = 0; this.reset(s); this.word(s); },
  reset(s){ s.body = [{x:4,y:6},{x:3,y:6},{x:2,y:6}]; s.dir = {x:1,y:0}; s.q = []; },
  word(s){ const it = s.items[s.i]; s.cur = it; s.ch = chars(s.lang, it.w); s.k = 0; s.wrongW = 0; this.skip(s); this.board(s); },
  skip(s){ while(s.k<s.ch.length && !onKb(s.lang, s.ch[s.k])) s.k++; },
  board(s){
    s.letters = []; if(s.k>=s.ch.length) return;
    const need = s.ch[s.k], dec = similar(s.lang, need, 3).filter(c=>c!==need);
    [need].concat(dec).forEach((c,j)=>{ const p = this.free(s); if(p) s.letters.push({x:p.x, y:p.y, c, ok:j===0, age:0}); });
  },
  free(s){
    const h = s.body[0];
    for(let tr=0; tr<300; tr++){ const x = rnd(SC), y = rnd(SR);
      if(s.body.some(b=>b.x===x && b.y===y) || s.letters.some(l=>l.x===x && l.y===y)) continue;
      if(Math.abs(x-h.x) + Math.abs(y-h.y) < 3) continue;
      return {x, y}; }
    return null;
  },
  slots(s){ return s.ch.map((c,i)=>`<span class="sn-s ${i<s.k?'got':''} ${i===s.k?'cur':''}">${i<s.k || !onKb(s.lang, c) ? c : ''}</span>`).join(''); },
  html(s){
    const it = s.cur;
    return `<div class="sn-head">${clueHTML(it)}<span class="sn-hearts" id="snHearts">${'❤️'.repeat(s.hearts)}${'🤍'.repeat(3-s.hearts)}</span></div>
      <div class="sn-word${arCls(s.lang)}" id="snWord" dir="${dirOf(s.lang)}">${this.slots(s)}</div>
      <div class="sn-box">${flashHTML}<canvas id="snCv" width="${SC*SS}" height="${SR*SS}"></canvas></div>
      <div class="sn-pad"><button onclick="WGAMES.snake.turn(0,-1)" aria-label="up">▲</button><button onclick="WGAMES.snake.turn(-1,0)" aria-label="left">◀</button><button onclick="WGAMES.snake.turn(0,1)" aria-label="down">▼</button><button onclick="WGAMES.snake.turn(1,0)" aria-label="right">▶</button></div>`;
  },
  mount(s){
    const cv = document.getElementById('snCv'); if(!cv) return;
    const dpr = Math.min(2, window.devicePixelRatio||1); cv.width = SC*SS*dpr; cv.height = SR*SS*dpr;
    s.ctx = cv.getContext('2d'); s.ctx.setTransform(dpr,0,0,dpr,0,0);
    let p0 = null;
    cv.onpointerdown = e=>{ e.preventDefault(); p0 = {x:e.clientX, y:e.clientY}; try{ cv.setPointerCapture(e.pointerId); }catch(_){} if(!s.run && !s.over){ s.run = true; } };
    cv.onpointermove = e=>{ if(!p0) return; const dx = e.clientX-p0.x, dy = e.clientY-p0.y; if(Math.hypot(dx,dy) < 22) return;
      if(Math.abs(dx)>Math.abs(dy)) this.turn(Math.sign(dx), 0); else this.turn(0, Math.sign(dy)); p0 = {x:e.clientX, y:e.clientY}; };
    cv.onpointerup = cv.onpointercancel = ()=>{ p0 = null; };
    wgFrame(dt=>this.frame(s, dt));
  },
  turn(dx, dy){
    const s = WG; if(!s || s.g!=='snake' || s.over) return;
    if(!s.run) s.run = true;
    const last = s.q.length ? s.q[s.q.length-1] : s.dir;
    if((dx===last.x && dy===last.y) || (dx===-last.x && dy===-last.y)) return;
    if(s.q.length<2) s.q.push({x:dx, y:dy});
  },
  frame(s, dt){
    if(s.pause>0) s.pause -= dt;
    else if(s.run && !s.over){ s.acc += dt; while(s.acc>=s.tick && s.run && !s.over && !(s.pause>0)){ s.acc -= s.tick; this.step(s); } }
    s.shake = Math.max(0, s.shake - dt*3);
    s.fx = s.fx.filter(p=>(p.t += dt) < p.life);
    s.letters.forEach(l=>l.age += dt);
    this.draw(s);
  },
  step(s){
    if(s.q.length) s.dir = s.q.shift();
    const h = s.body[0], nx = (h.x + s.dir.x + SC) % SC, ny = (h.y + s.dir.y + SR) % SR;
    if(s.body.slice(0, -1).some(b=>b.x===nx && b.y===ny)){ this.hurt(s, 'self'); return; }
    s.body.unshift({x:nx, y:ny});
    let grow = false;
    const li = s.letters.findIndex(l=>l.x===nx && l.y===ny);
    if(li>=0){
      const L = s.letters[li];
      this.burst(s, nx, ny, L.ok ? '#22c55e' : '#ef4444');
      if(L.ok){
        grow = true; s.k++; this.skip(s); sfx('coin'); wgScore(3);
        if(s.k>=s.ch.length){
          wgScore(15); wgPlayed(s.cur, s.wrongW===0); wgSay(s.lang, s.cur.say); sfx('level'); flash('🎉 '+s.ch.join(''));
          s.letters = []; s.i++; s.tick = Math.max(.2, s.tick - .03);
          if(s.i>=s.items.length){ s.over = true; this.updWord(s); wgLater(()=>wgFinish(Math.min(1, s.score/(s.items.length*30))), 1100); return; }
          s.pause = 1.1; wgLater(()=>{ this.word(s); this.updWord(s); }, 900);
        } else this.board(s);
        this.updWord(s);
      } else {
        s.letters.splice(li, 1); const p = this.free(s); if(p) s.letters.push({x:p.x, y:p.y, c:L.c, ok:false, age:0});
        this.hurt(s, 'wrong'); if(s.body.length>3) s.body.pop();
      }
    }
    if(!grow) s.body.pop();
  },
  hurt(s, why){
    s.hearts--; s.wrongW++; s.shake = 1; sfx('bad'); flash(why==='self' ? t('wg_tail') : t('wg_ouch'));
    const el = document.getElementById('snHearts'); if(el) el.textContent = '❤️'.repeat(Math.max(0,s.hearts)) + '🤍'.repeat(3-Math.max(0,s.hearts));
    if(why==='self'){ this.reset(s); s.pause = .9; s.letters = s.letters.filter(l=>!s.body.some(b=>b.x===l.x && b.y===l.y)); }
    if(s.hearts<=0){ s.over = true; wgPlayed(s.cur, false); wgLater(()=>wgFinish(Math.min(1, s.score/(s.items.length*30))), 1100); }
  },
  updWord(s){ const el = document.getElementById('snWord'); if(el) el.innerHTML = this.slots(s);
    const hd = document.querySelector('.sn-head .wg-clue'); if(hd && s.cur){ hd.outerHTML = clueHTML(s.cur); } },
  burst(s, x, y, col){ for(let i=0; i<12; i++){ const a = Math.random()*Math.PI*2, v = 40 + Math.random()*90; s.fx.push({x:x*SS+SS/2, y:y*SS+SS/2, vx:Math.cos(a)*v, vy:Math.sin(a)*v, t:0, life:.5, col}); } },
  draw(s){
    const c = s.ctx; if(!c) return;
    c.save();
    if(s.shake>0) c.translate((Math.random()-.5)*8*s.shake, (Math.random()-.5)*8*s.shake);
    for(let y=0; y<SR; y++) for(let x=0; x<SC; x++){ c.fillStyle = (x+y)%2 ? '#bfe8c4' : '#cdeed1'; c.fillRect(x*SS, y*SS, SS, SS); }
    const font = s.lang==='ar' ? "700 23px 'Noto Naskh Arabic','Segoe UI',serif" : "800 21px Rubik,'Segoe UI',sans-serif";
    s.letters.forEach(l=>{
      const cx = l.x*SS+SS/2, cy = l.y*SS+SS/2, r = 16 * Math.min(1, .4 + l.age*3);
      c.fillStyle = 'rgba(0,0,0,.12)'; c.beginPath(); c.arc(cx+1.5, cy+3, r, 0, 7); c.fill();
      c.fillStyle = '#fffdf4'; c.strokeStyle = '#f59e0b'; c.lineWidth = 2.5; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill(); c.stroke();
      c.fillStyle = '#1f2937'; c.font = font; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(l.c, cx, cy + (s.lang==='ar' ? 2 : 1));
    });
    const n = s.body.length;
    for(let i=n-1; i>=0; i--){ const b = s.body[i], f = i/Math.max(1,n-1);
      const col = `hsl(${142 - f*40},${70 - f*10}%,${38 + f*18}%)`, pad = i===0 ? 2 : 4 + f*3;
      c.fillStyle = col; this.rr(c, b.x*SS+pad, b.y*SS+pad, SS-pad*2, SS-pad*2, 10); c.fill(); }
    const h = s.body[0], hx = h.x*SS+SS/2, hy = h.y*SS+SS/2, dx = s.dir.x, dy = s.dir.y;
    [[-1],[1]].forEach(([sd])=>{ const ex = hx + dx*6 + (-dy)*sd*8, ey = hy + dy*6 + dx*sd*8;
      c.fillStyle = '#fff'; c.beginPath(); c.arc(ex, ey, 5, 0, 7); c.fill(); c.fillStyle = '#111'; c.beginPath(); c.arc(ex+dx*1.8, ey+dy*1.8, 2.4, 0, 7); c.fill(); });
    s.fx.forEach(p=>{ const k = p.t/p.life; c.globalAlpha = 1-k; c.fillStyle = p.col; c.beginPath(); c.arc(p.x+p.vx*p.t, p.y+p.vy*p.t, 4*(1-k)+1, 0, 7); c.fill(); });
    c.globalAlpha = 1;
    if(!s.run && !s.over){ c.fillStyle = 'rgba(10,20,40,.55)'; c.fillRect(0, SR*SS/2-34, SC*SS, 68); c.fillStyle = '#fff'; c.font = "700 17px Rubik,'Segoe UI',sans-serif"; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('👆 ' + t('wg_snakeGo'), SC*SS/2, SR*SS/2 - 9); c.font = "600 14px Rubik,'Segoe UI',sans-serif"; c.fillText(t('wg_eat'), SC*SS/2, SR*SS/2 + 15); }
    c.restore();
  },
  rr(c, x, y, w, h, r){ c.beginPath(); c.moveTo(x+r, y); c.arcTo(x+w, y, x+w, y+h, r); c.arcTo(x+w, y+h, x, y+h, r); c.arcTo(x, y+h, x, y, r); c.arcTo(x, y, x+w, y, r); c.closePath(); },
  onKey(s, e){ const m = {ArrowUp:[0,-1], ArrowDown:[0,1], ArrowLeft:[-1,0], ArrowRight:[1,0]}[e.key]; if(m){ this.turn(m[0], m[1]); return true; } return false; },
};

Object.assign(window, {wgCrossKey:c=>WGAMES.cross.key(c), wgListenKey:c=>WGAMES.listen.key(c)});
})();
