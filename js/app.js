/* ============ Lernportal core app ============ */
const LS_KEY = 'lernportal_v1';
const ALL_TESTS = [...TESTS_G1_3, ...TESTS_MATH, ...TESTS_GERMAN, ...TESTS_ENGLISH, ...TESTS_OTHER, ...TESTS_INFO,
                   ...TESTS_CORE_HIGH, ...TESTS_SUBJ_HIGH, ...TESTS_LANG, ...EXTRA_TESTS, ...LEVEL_TESTS];
/* content-pack tests join the adventure map: each one goes to a level of the same class + subject
   (level progress is stored per level id, so growing a pool never touches saved progress) */
(function weavePackTests(){
  const byId = {}; ALL_TESTS.forEach(x=>{ byId[x.id] = x; });
  const slots = {}, turn = {}, CORE = ['math','german','english'];
  const add = (k, L)=>{ if(!slots[k]) slots[k] = []; if(!slots[k].includes(L)) slots[k].push(L); };
  LEVELS.forEach(L=>{
    if(L.final || L.tier==='champ') return;
    L.pool.forEach(id=>{
      const x = byId[id]; if(!x || x.levelOnly) return;
      add(x.grade+'|'+x.subject, L);
      if(!CORE.includes(x.subject)) add(x.grade+'|side', L);   // home for subjects without a level of their own
    });
  });
  EXTRA_TESTS.forEach(x=>{
    let k = x.grade+'|'+x.subject;
    if(!slots[k] && !CORE.includes(x.subject)) k = x.grade+'|side';
    const ls = slots[k]; if(!ls) return;
    const L = ls[(turn[k] = (turn[k]||0) + 1) % ls.length];
    if(!L.pool.includes(x.id)) L.pool.push(x.id);
  });
})();
/* small inline flags: flag emojis do not render on Windows */
const FLAG = {
  de:'<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="7" fill="#111"/><rect y="6.7" width="30" height="6.7" fill="#DD0000"/><rect y="13.3" width="30" height="6.7" fill="#FFCE00"/></svg>',
  ru:'<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="7" fill="#fff"/><rect y="6.7" width="30" height="6.7" fill="#0039A6"/><rect y="13.3" width="30" height="6.7" fill="#D52B1E"/></svg>',
  us:'<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#B22234"/><path d="M0 2.3h30M0 5.4h30M0 8.5h30M0 11.5h30M0 14.6h30M0 17.7h30" stroke="#fff" stroke-width="1.54"/><rect width="12" height="10.8" fill="#3C3B6E"/><g fill="#fff"><circle cx="2" cy="2" r=".6"/><circle cx="6" cy="2" r=".6"/><circle cx="10" cy="2" r=".6"/><circle cx="4" cy="4.4" r=".6"/><circle cx="8" cy="4.4" r=".6"/><circle cx="2" cy="6.8" r=".6"/><circle cx="6" cy="6.8" r=".6"/><circle cx="10" cy="6.8" r=".6"/><circle cx="4" cy="9.2" r=".6"/><circle cx="8" cy="9.2" r=".6"/></g></svg>',
  gb:'<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.6"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6.4"/><path d="M15 0V20M0 10H30" stroke="#C8102E" stroke-width="3.6"/></svg>',
  ua:'<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="10" fill="#0057B7"/><rect y="10" width="30" height="10" fill="#FFD700"/></svg>',
  lb:'<svg class="flag" viewBox="0 0 30 20" aria-hidden="true"><rect width="30" height="20" fill="#fff"/><rect width="30" height="5" fill="#ED1C24"/><rect y="15" width="30" height="5" fill="#ED1C24"/><path fill="#00A651" d="M15 5.7l-1.3 1.7h.8l-2.3 1.9h1.2l-3 2.1h1.6l-3.6 2.2h5.3v.9h2.6v-.9h5.3l-3.6-2.2h1.6l-3-2.1h1.2l-2.3-1.9h.8z"/></svg>',
};
const SUBJECT_ORDER = ['math','german','english','franz','spanisch','russisch','ukrainisch','arabisch','info','sach','bio','physik','chemie','geo','geschichte','politik','musik','kunst'];
const SUBJECT_ICON = {math:'🔢',german:'📖',english:'🇺🇸',franz:'🇫🇷',spanisch:'🇪🇸',russisch:'🇷🇺',ukrainisch:FLAG.ua,arabisch:FLAG.lb,info:'💻',sach:'🔬',bio:'🌿',
                      physik:'🔭',chemie:'🧪',geo:'🌍',geschichte:'🏛️',politik:'🗳️',musik:'🎵',kunst:'🎨'};
const GRADES = [1,2,3,4,5,6,7,8,9,10];
const DAILY_CAP = 120;   // maximum gadget minutes per day
const MAX_ATTEMPTS = 2;

/* ---------- state ---------- */
function enc(s){ return btoa(unescape(encodeURIComponent(s))); }
function dec(s){ return decodeURIComponent(escape(atob(s))); }
/* one-way hash so no password is ever stored (or shipped) in plain text */
function pwHash(s){
  let x=5381; for(let i=0;i<s.length;i++) x=((x<<5)+x+s.charCodeAt(i))>>>0;
  let y=52711; for(let i=s.length-1;i>=0;i--) y=((y<<5)+y+s.charCodeAt(i)*7)>>>0;
  return x.toString(36)+'-'+y.toString(36);
}
const DEFAULT_ADMIN_HASH = '1l1tjj0-15t02w';   // the admin password you already use
const TIMUR_HASH        = '1adovjh-d2nwan';   // Timur's password

function blankProgress(){
  return { results:[], attempts:{}, extra:{}, adj:[], days:{}, levels:{}, lessonsSeen:{}, mode:'today' };
}
function defaultRoot(){
  return { v:2, lang:'de', adminPw:DEFAULT_ADMIN_HASH, activeUser:'timur',
    users:{ timur:{ name:'Timur', pw:TIMUR_HASH, created:new Date().toISOString().slice(0,10), data:blankProgress() } } };
}
/* ================= DATA SAFETY =================
   The progress lives in this browser under a fixed key. Updating the website
   never touches it. These helpers make sure it also survives corrupt writes,
   failed saves and future format changes. */
const LS_BACKUP = 'lernportal_backups';   // rolling snapshots
const LS_RESCUE = 'lernportal_rescue';    // raw copy of anything unreadable
const MAX_BACKUPS = 10;
const KEEP_UPDATE_SNAPSHOTS = 3;           // the last snapshots taken right before a website update are never rotated out

function readBackups(){
  try { return JSON.parse(localStorage.getItem(LS_BACKUP)) || []; } catch(e){ return []; }
}
function writeBackups(list){
  /* newest MAX_BACKUPS, but the last KEEP_UPDATE_SNAPSHOTS "before-update" copies always stay */
  const upd = list.filter(b=>/^before-update/.test(b.r||'')).slice(-KEEP_UPDATE_SNAPSHOTS);
  const pick = n => { const rest = list.slice(-n); upd.forEach(u=>{ if(!rest.includes(u)) rest.unshift(u); });
    return rest.sort((x,y)=>(x.t||'')<(y.t||'')?-1:1); };
  for(const n of [MAX_BACKUPS, 5, 2]){                    // shrink if the browser storage is full
    try { localStorage.setItem(LS_BACKUP, JSON.stringify(pick(n))); return; } catch(e){}
  }
}
function backupNow(reason){
  if(typeof ROOT==='undefined' || !ROOT || !ROOT.users) return;
  const list = readBackups();
  const stamp = new Date().toISOString();
  const payload = enc(JSON.stringify(ROOT));
  if(list.length && list[list.length-1].p === payload){                // nothing changed since the last copy …
    if(/^before-update/.test(reason||'')){ list[list.length-1].r = reason; writeBackups(list); }   // … but mark it as the protected pre-update copy
    return;
  }
  list.push({ t:stamp, r:reason||'auto', p:payload });
  writeBackups(list);
}
function statsOfRoot(r){
  try{
    let res=0, users=0;
    Object.values(r.users||{}).forEach(u=>{ users++; res += ((u.data||{}).results||[]).length; });
    return {users, results:res};
  }catch(e){ return {users:0, results:0}; }
}
function parseRoot(raw){
  if(!raw) return null;
  try{ const o = JSON.parse(dec(raw)); return (o && (o.users || o.results)) ? o : null; }
  catch(e){ return null; }
}
function restoreFromBackups(){
  const list = readBackups();
  for(let i=list.length-1; i>=0; i--){
    const o = parseRoot(list[i].p);
    if(o && o.users && Object.keys(o.users).length) return o;
  }
  return null;
}

let ROOT, S, LOAD_NOTE = '', ROOT_PERSISTED = null;
const RAW = localStorage.getItem(LS_KEY);
ROOT = parseRoot(RAW);
if(!ROOT && RAW){                                   // unreadable – never throw it away
  try { localStorage.setItem(LS_RESCUE, RAW); } catch(e){}
  ROOT = restoreFromBackups();
  LOAD_NOTE = ROOT ? 'restored' : 'rescued';
}
if(!ROOT){                                          // nothing at all → try a backup first
  ROOT = restoreFromBackups();
  if(ROOT) LOAD_NOTE = 'restored';
}
if(ROOT && !ROOT.v && ROOT.results){                // migrate the old single-user save
  const old = ROOT;
  ROOT = defaultRoot();
  ROOT.lang = old.lang || 'de';
  ROOT.users.timur.data = {
    results:old.results||[], attempts:old.attempts||{}, extra:old.extra||{}, adj:old.adj||[],
    days:old.days||{}, levels:old.levels||{}, lessonsSeen:old.lessonsSeen||{}, mode:old.mode||'training'
  };
}
if(!ROOT || !ROOT.users || !Object.keys(ROOT.users).length) ROOT = defaultRoot();
if(!ROOT.users[ROOT.activeUser]) ROOT.activeUser = Object.keys(ROOT.users)[0];
/* keep the Timur account alive even if a future format ever drops it */
if(!Object.keys(ROOT.users).length) ROOT.users = defaultRoot().users;
if(!ROOT.adminPw) ROOT.adminPw = DEFAULT_ADMIN_HASH;
ROOT.v = 2;
function userData(id){
  const u = ROOT.users[id];
  if(!u.data) u.data = blankProgress();
  const d = u.data;
  ['results','adj'].forEach(k=>{ if(!Array.isArray(d[k])) d[k]=[]; });
  ['attempts','extra','days','levels','lessonsSeen'].forEach(k=>{ if(!d[k]) d[k]={}; });
  if(!d.mode) d.mode='today';
  return d;
}
S = userData(ROOT.activeUser);
/* verified save: writes, reads back, and only then counts as done.
   If the write fails or comes back unreadable, the last good backup stays. */
let SAVE_FAILED = false, LAST_BACKUP = 0;
function save(){
  try{
    const payload = enc(JSON.stringify(ROOT));
    localStorage.setItem(LS_KEY, payload);
    const check = localStorage.getItem(LS_KEY);
    if(check !== payload || !parseRoot(check)) throw new Error('verify failed');
    SAVE_FAILED = false;
    if(Date.now()-LAST_BACKUP > 120000){          // keep a fresh snapshot every 2 min of activity
      LAST_BACKUP = Date.now();
      backupNow('auto');
    }
    if(typeof cloudTouch==='function') cloudTouch();   // schedule an online sync
  }catch(e){
    SAVE_FAILED = true;
    try{ backupNow('save-failed'); }catch(e2){}
    const w = document.getElementById('saveWarn');
    if(w) w.style.display = '';
  }
}
LANG = ROOT.lang || 'de';
/* one automatic snapshot per day, plus one right now if none exist yet */
(function initBackups(){
  const list = readBackups();
  const today = new Date().toISOString().slice(0,10);
  if(!list.length || !list.some(b=>(b.t||'').slice(0,10)===today)) backupNow('daily');
  if(LOAD_NOTE) console.warn('[Lernportal] data load:', LOAD_NOTE);
})();
/* WEBSITE UPDATES NEVER TOUCH HIS PROGRESS: it lives in this browser under LS_KEY, which no
   release may rename. On top of that, the first start of every new release keeps a protected
   snapshot ("before-update …", see writeBackups) that the admin can restore with one tap. */
const APP_VER = ((document.querySelector('script[src*="js/app.js"]')||{}).src||'').replace(/.*[?&]v=([\w.-]+).*/,'$1') || 'dev';
(function updateGuard(){
  try{
    if(ROOT.appVer !== APP_VER){
      if(ROOT.appVer) backupNow('before-update '+APP_VER);
      ROOT.appVer = APP_VER;
      save();
    }
  }catch(e){}
  /* ask the browser to keep this site's storage even when space runs low (Chrome, Edge, Firefox, Safari) */
  try{ if(navigator.storage && navigator.storage.persist) navigator.storage.persist().then(ok=>{ ROOT_PERSISTED = !!ok; }); }catch(e){}
})();

/* ---------- login / user switching ---------- */
let LOGGED_IN = false;
function currentUserName(){ return (ROOT.users[ROOT.activeUser]||{}).name || '?'; }
function loginAs(id){
  ROOT.activeUser = id;
  S = userData(id);
  LOGGED_IN = true;
  S.mode = 'today';                       // every day starts on the hub
  save();
  VIEW = {name:'home'};
  document.getElementById('topbar').style.display = '';
  renderHome();
  if(typeof cloudSync==='function') cloudSync('login').then(()=>{ if(VIEW.name==='home') renderHome(); });
  setTimeout(()=>{ if(typeof vocabOnEnter==='function') vocabOnEnter(); }, 900);   // words of the day greet him at every login
}
function logoutUser(){
  LOGGED_IN = false;
  SES = null;
  renderLogin();
}
function renderLogin(err){
  document.getElementById('topbar').style.display = 'none';
  VIEW = {name:'login'}; updateTabbar();
  const users = Object.entries(ROOT.users);
  $('#app').innerHTML = `<div class="login-wrap">
    <div class="login-card">
      <div class="login-logo">${ATOM_MARK}</div>
      <h1>${t('appTitle')}</h1>
      <p class="login-sub">${t('loginSub')}</p>
      <div class="user-pick">
        ${users.map(([id,u])=>`<button class="user-btn ${id===ROOT.activeUser?'sel':''}" onclick="pickUser('${id}')">
          <span class="ub-ava">${esc((u.name||'?')[0].toUpperCase())}</span><span>${esc(u.name)}</span></button>`).join('')}
      </div>
      <input type="password" id="loginPw" class="pw-inp" placeholder="${t('password')}" onkeydown="if(event.key==='Enter')doLogin()">
      ${err?`<div class="login-err">${t('wrongPw')}</div>`:''}
      <button class="btn primary" style="width:100%" onclick="doLogin()">${t('login')}</button>
      <button class="back-link" style="margin-top:14px" onclick="adminGate()">⚙️ ${t('adminLogin')}</button>
    </div></div>`;
  const lang = document.querySelectorAll('.lbtn');
  setTimeout(()=>{ const i=$('#loginPw'); if(i) i.focus(); },80);
}
let PICKED_USER = null;
function pickUser(id){
  PICKED_USER = id;
  document.querySelectorAll('.user-btn').forEach(b=>b.classList.remove('sel'));
  event.target.closest('.user-btn').classList.add('sel');
  const i=$('#loginPw'); if(i) i.focus();
}
function doLogin(){
  const id = PICKED_USER || ROOT.activeUser;
  const u = ROOT.users[id];
  const v = $('#loginPw').value;
  if(u && pwHash(v)===u.pw) loginAs(id);
  else renderLogin(true);
}

/* ---------- daily practice-time tracking ----------
   Counts a 10 s tick whenever the page is visible AND the user was active
   within the last 60 s. Stored per local calendar day → resets automatically
   at midnight; history stays for the admin daily log. */
function dayKeyOf(d){ return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0'); }
function todayKey(){ return dayKeyOf(new Date()); }
let LAST_ACTIVITY = Date.now();
['click','keydown','pointerdown','pointermove','scroll','touchstart'].forEach(ev=>
  addEventListener(ev, ()=>{ LAST_ACTIVITY = Date.now(); }, {passive:true}));
setInterval(()=>{
  if(document.visibilityState==='visible' && Date.now()-LAST_ACTIVITY < 60000){
    const k = todayKey();
    S.days[k] = (S.days[k]||0) + 10;
    const keys = Object.keys(S.days);
    if(keys.length > 120) keys.sort().slice(0, keys.length-120).forEach(old=>delete S.days[old]);
    save();
    updateDayChip();
  }
}, 10000);
function updateDayChip(){
  const el = document.getElementById('dayVal');
  if(el) el.textContent = Math.floor((S.days[todayKey()]||0)/60);
  const chip = document.getElementById('dayChip');
  if(chip) chip.title = t('today');
}

/* ---------- helpers ---------- */
const $ = sel => document.querySelector(sel);
function esc(s){ return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }
/* Arabic runs get their own span: right-to-left, a real Arabic font and a larger size (vowel marks stay readable) */
const AR_RUN = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+(?:[ \u00A0]+[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]+)*/g;
function arx(html){ return html.replace(AR_RUN, m=>'<span class="ar" lang="ar" dir="rtl">'+m+'</span>'); }
function escA(s){ return arx(esc(s)); }
function nl(s){ return arx(esc(s)).replace(/\n/g,'<br>'); }
function creditsFor(pct){ return pct>=90?30 : pct>=80?20 : pct>=70?15 : pct>=60?10 : pct>=50?5 : 0; }
function testById(id){ return ALL_TESTS.find(t=>t.id===id); }
function attemptsUsed(id){ return S.attempts[id]||0; }
function attemptsAllowed(id){ return MAX_ATTEMPTS + (S.extra[id]||0); }
function attemptsLeft(id){ return Math.max(0, attemptsAllowed(id) - attemptsUsed(id)); }
function bestPct(id){
  const r = S.results.filter(r=>r.testId===id);
  return r.length ? Math.max(...r.map(x=>x.pct)) : null;
}
function totalEarned(){
  const ids = [...new Set(S.results.map(r=>r.testId))];
  return ids.reduce((sum,id)=>sum+creditsFor(bestPct(id)||0), 0);
}
function balance(){ return totalEarned() + S.adj.reduce((s,a)=>s+a.min,0); }

/* ---------- daily gadget time: earned fresh every day, capped at 2 h ---------- */
function gadgetMinutesFor(dayKey){
  const rs = S.results.filter(r=>resultDay(r)===dayKey);
  const best = {};
  rs.forEach(r=>{ best[r.testId] = Math.max(best[r.testId]||0, r.pct); });
  let mins = Object.values(best).reduce((s,p)=>s+creditsFor(p), 0);
  mins += S.adj.filter(a=>a.day===dayKey).reduce((s,a)=>s+a.min, 0);
  return Math.max(0, Math.min(DAILY_CAP, mins));
}
function gadgetToday(){ return gadgetMinutesFor(todayKey()); }
function updateGadgetChip(){
  const el = document.getElementById('gadgetVal');
  if(el) el.textContent = gadgetToday() + '/' + DAILY_CAP;
  const top = document.getElementById('gadgetTop');
  if(top) top.textContent = gadgetToday();
  const bar = document.getElementById('gadgetBar');
  if(bar) bar.style.width = (gadgetToday()/DAILY_CAP*100) + '%';
}
function starsFor(pct){ return pct>=90?'⭐⭐⭐' : pct>=70?'⭐⭐' : pct>=50?'⭐' : '☆'; }
function updateChip(){ $('#creditVal').textContent = balance(); updateDayChip(); updateGadgetChip(); }
function resultDay(r){ return r.day || dayKeyOf(new Date(r.id)); }

/* ---------- i18n render ---------- */
function applyLang(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{ el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('.lbtn').forEach(b=> b.classList.toggle('active', b.dataset.lang===LANG));
  const un = document.getElementById('userName');
  if(un) un.textContent = currentUserName();
}
document.querySelectorAll('.lbtn').forEach(b=> b.addEventListener('click', ()=>{
  LANG = b.dataset.lang; ROOT.lang = LANG; save(); applyLang(); rerender();
}));

/* ---------- routing ---------- */
let VIEW = {name:'home'};
let SES = null;   // current test session
function rerender(){
  if(!LOGGED_IN && !ADMIN_OK){ renderLogin(); return; }
  if(VIEW.name==='home') renderHome();
  else if(VIEW.name==='lesson') openLesson(VIEW.key);
  else if(VIEW.name==='test') renderQuestion();
  else if(VIEW.name==='result') renderResult(VIEW.res);
  else if(VIEW.name==='admin') renderAdmin();
  else if(VIEW.name==='typing') openTyping();
  else if(VIEW.name==='vocab') openVocab();
  else if(VIEW.name==='coach') paintCoach();
  else if(VIEW.name==='wordgames') (typeof wgState==='function' && wgState()) ? wgPaint() : openWordGames();
}
function goHome(){ VIEW={name:'home', grade:VIEW.grade, lgrade:VIEW.lgrade}; SES=null; renderHome(); }

/* ---------- HOME ---------- */
const MODES = ['today','training','lessons','map','rewards','arcade'];
const GRADE_ICON = {1:'🐣',2:'🐥',3:'🦉',4:'🎒',5:'🚀',6:'🌟',7:'⚡',8:'🔥',9:'💎',10:'🎓'};
function setMode(m){ S.mode = m; save(); renderHome(); }
function pickGrade(field){
  let g = VIEW[field];
  if(g===undefined || (g!==0 && !gradeOn(g))) g = VIEW[field] = homeGrade();
  return g;
}
function gradeTabs(field){
  const grade = pickGrade(field);
  return `<div class="grade-tabs sub">` +
    activeGrades().map(g=>`<button class="gtab ${grade===g?'active':''}" onclick="VIEW.${field}=${g};renderHome()">${GRADE_ICON[g]} ${t('gradeShort')} ${g}</button>`).join('') +
    `<button class="gtab ${grade===0?'active':''}" onclick="VIEW.${field}=0;renderHome()">✨ ${t('allGrades')}</button></div>`;
}
function subjectJump(subjs){
  if(subjs.length<3) return '';
  return `<div class="subj-jump">${subjs.map(s=>`<button class="sj-chip" onclick="jumpSubject('${s}')">${SUBJECT_ICON[s]} ${t('subj_'+s)}</button>`).join('')}</div>`;
}
function jumpSubject(s){
  const el = document.getElementById('sb-'+s);
  if(el) el.scrollIntoView({behavior: reducedMotion() ? 'auto' : 'smooth', block:'start'});
}
function renderHome(keepScroll){
  if(!LOGGED_IN && !ADMIN_OK){ renderLogin(); return; }
  updateChip(); applyLang();
  const mode = MODES.includes(S.mode) ? S.mode : 'today';
  VIEW.name = 'home';
  let html;
  if(mode==='today') html = renderToday();
  else if(mode==='rewards') html = renderRewards();
  else if(mode==='map') html = renderMap();
  else if(mode==='arcade') html = renderArcade();
  else { LEARN.tab = mode; html = renderLearn(); }
  $('#app').innerHTML = `<div class="view view-${mode}${keepScroll===true?' still':''}">${html}</div>`;
  if(mode==='arcade') arcadeMount();
  updateGadgetChip(); updateTabbar();
  if(mode==='map' && allLevelsDone() && !S.champShown){ S.champShown = true; save(); confettiBurst(); }
  if(keepScroll!==true) window.scrollTo(0,0);
  setTimeout(showPendingCelebrations, 350);
}

/* ---------- adventure map ---------- */
function levelOn(L){ return L.pool.some(id=>testOn(testById(id))); }
function levelBest(id){ return S.levels[id]||0; }
function levelPassed(i){ return levelBest(LEVELS[i].id) >= LEVEL_PASS; }
function prevLevel(i){ for(let j=i-1;j>=0;j--) if(levelOn(LEVELS[j])) return j; return -1; }
function levelState(i){
  if(levelPassed(i)) return 'done';
  const p = prevLevel(i);
  return (p<0 || levelPassed(p)) ? 'current' : 'locked';
}
function visibleLevels(){ return LEVELS.map((L,i)=>i).filter(i=>levelOn(LEVELS[i])); }
function allLevelsDone(){ const v = visibleLevels(); return v.length>0 && v.every(levelPassed); }
function renderMap(){
  const vis = visibleLevels();
  const done = vis.filter(levelPassed).length;
  let html = `<div class="map-head">
    <h1 class="page-title">${t('yourPath')}</h1>
    <div class="pbar map-pbar"><div style="width:${vis.length?done/vis.length*100:0}%"></div></div>
    <p class="map-progress">${done} / ${vis.length} ${t('levelsDone')} · ${t('passInfo')}</p>
    ${allLevelsDone()?`<div class="champ-banner">${t('championTitle')}<br><small>${t('championSub')}</small></div>`:''}
  </div><div class="map-wrap">`;
  const offsets = [0,-78,0,78];
  let lastTier = null;
  vis.forEach((i,n)=>{
    const L = LEVELS[i];
    if(L.tier!==lastTier){ lastTier = L.tier; html += `<div class="tier-banner tb-${L.tier}">${t('tier_'+L.tier)}</div>`; }
    const st = levelState(i), best = levelBest(L.id);
    const inner = st==='done' ? '✓' : (L.final ? '👑' : (n+1));
    html += `<div class="lvl-row" style="transform:translateX(${offsets[n%4]}px)">
      <div class="lvl-cell">
        <button class="lvl-node ${st} ${L.final?'final':''}" onclick="startLevel(${i})" aria-label="${t('levelWord')} ${n+1}">
          ${st==='locked' ? '🔒' : inner}
        </button>
        <div class="lvl-label">${t('levelWord')} ${n+1}${st==='done'?`<br><span class="lvl-stars">${starsFor(best)}</span>`:''}</div>
      </div></div>`;
  });
  return html + '</div>';
}
function infoModal(icon, title, text){
  showModal(`<button class="close-x" onclick="closeModal()">✕</button>
    <div class="celebrate"><div class="celeb-ico">${icon}</div><h3>${title}</h3><p>${text}</p>
    <div class="wheel-actions"><button class="btn primary" onclick="closeModal()">${t('ok')}</button></div></div>`);
}
function startLevel(i){
  const L = LEVELS[i];
  if(levelState(i)==='locked'){ infoModal('🔒', t('levelWord')+' '+(visibleLevels().indexOf(i)+1), t('lockedLevel')); return; }
  const avail = L.pool.filter(id=> testOn(testById(id)) && attemptsLeft(id)>0);
  if(!avail.length){ infoModal('🔒', t('lockedTitle'), t('noAttempts')); return; }
  startTest(pick(avail), L.id);
}

/* ---------- LESSONS ---------- */
const WB_CACHE = {};
function workbookFor(key){
  if(WB_CACHE[key]) return WB_CACHE[key];
  const found = [];
  ALL_TESTS.forEach(test=>{
    let qs;
    try { qs = test.genTest ? test.gen() : test.qs; } catch(e){ return; }
    qs.forEach(q=>{ if(q.h===key) found.push(JSON.parse(JSON.stringify(q))); });
  });
  WB_CACHE[key] = shuf(found).slice(0,8);
  return WB_CACHE[key];
}
function lessonsDone(){ return S.lessonsSeen || (S.lessonsSeen = {}); }
function renderLessons(){
  const grade = pickGrade('lgrade');
  let html = gradeTabs('lgrade');
  const seen = lessonsDone();
  const blocks = [];
  for(const subj of SUBJECT_ORDER){
    if(!subjOn(subj)) continue;
    const ls = Object.values(LESSONS).filter(l=>l.subject===subj && gradeOn(l.grade) && (grade===0 || l.grade===grade));
    if(ls.length) blocks.push({subj, ls});
  }
  html += subjectJump(blocks.map(b=>b.subj));
  blocks.forEach(({subj, ls})=>{
    const doneN = ls.filter(l=>seen[l.key]).length;
    html += `<div class="subject-block" id="sb-${subj}">
      <div class="subject-head"><span class="s-ico">${SUBJECT_ICON[subj]}</span><h2>${t('subj_'+subj)}</h2>
      <span class="cnt">${doneN} / ${ls.length} ${t('lessonsWord')}</span></div><div class="tests-grid">`;
    ls.forEach(l=>{
      const hasVid = !!videosForLesson(l.key);
      html += `<div class="tcard"><div class="tcard-in lesson-card ${seen[l.key]?'seen':''}" onclick="openLesson('${l.key}')">
        ${seen[l.key] ? `<div class="gen-badge done">✓ ${t('lessonDone')}</div>`:''}
        <div class="big-ico">${SUBJECT_ICON[subj]}</div>
        <h3>${esc(lessonTitle(l.key))}</h3>
        <div class="desc">${t('gradeShort')} ${l.grade}${hasVid ? ' · 🎬 '+t('withVideo') : ''}</div>
        <button class="exp-btn">${t('openLesson')}</button>
      </div></div>`;
    });
    html += `</div></div>`;
  });
  if(!blocks.length) html += `<p class="soft-note">${t('noLessons')}</p>`;
  return html;
}
function openLesson(key){
  const l = LESSONS[key]; if(!l) return;
  const first = !lessonsDone()[key];
  lessonsDone()[key] = true; save();
  onLessonOpened(key, first);
  const tests = ALL_TESTS.filter(test=>{
    if(test.levelOnly || !testOn(test)) return false;
    try { return topicsFor(test).includes(key); } catch(e){ return false; }
  }).slice(0,6);
  VIEW = {name:'lesson', key, grade:VIEW.grade, lgrade:VIEW.lgrade};
  const wb = workbookFor(key);
  const m = (S.missions||{})[todayKey()];
  const inMission = m && m.lesson===key && !m.paid;
  $('#app').innerHTML = `<div class="view view-lesson">
    <button class="back-link" onclick="goHome()">${t('backHome')}</button>
    <div class="lesson-view">
      ${lessonHeadHTML(key, inMission)}
      ${typeof coachBanner==='function' ? coachBanner(key) : ''}
      <div class="lesson-theory">${nl(helpText(key))}</div>
      ${videoHTML(key)}
      <div class="lesson-actions">
        ${wb.length ? `<button class="btn ghost" onclick="startWorkbook('${key}')">📝 ${t('workbook')} (${wb.length})</button>`:''}
        ${(typeof TRACE!=='undefined' && TRACE[key]) ? `<button class="btn ghost" onclick="openTrace('${key}')">✍️ ${t('tr_btn')}</button>`:''}
      </div>
      ${tests.length ? `<h3 class="lesson-sub">${t('relatedTests')}</h3>
        <div class="tests-grid">${tests.map(test=>{
          const left = attemptsLeft(test.id);
          return `<div class="tcard"><div class="tcard-in" onclick="startTest('${test.id}')">
            <div class="big-ico">${test.icon}</div>
            <h3>${esc(test.title[LANG]||test.title.de)}</h3>
            <div class="tcard-meta"><span class="att-badge ${left<=0?'locked':''}">${left<=0?'🔒':left+' × '+t('attemptsLeft')}</span></div>
          </div></div>`;}).join('')}</div>`:''}
    </div></div>`;
  updateTabbar();
  window.scrollTo(0,0);
  setTimeout(showPendingCelebrations, 350);
}
function startWorkbook(key){
  const qs = JSON.parse(JSON.stringify(workbookFor(key)));
  if(!qs.length) return;
  qs.forEach(q=>{ if(q.t==='mc' && !q.noshuffle){ const p=shuf(q.opts.map((_,i)=>i)); q.opts=p.map(i=>q.opts[i]); q.a=p.indexOf(q.a); } });
  SES = { test:{id:'wb-'+key, icon:'📝', title:{de:t('workbook')+': '+lessonTitle(key),ru:t('workbook')+': '+lessonTitle(key),en:t('workbook')+': '+lessonTitle(key)}},
          qs, idx:0, answers:new Array(qs.length).fill(null), checked:new Array(qs.length).fill(null),
          helpUsed:0, started:Date.now(), showTr:false, levelId:null, practice:true, lessonKey:key };
  VIEW = {name:'test'};
  renderQuestion();
}

/* ---------- training mode (subject browser) ---------- */
function renderTraining(){
  const grade = pickGrade('grade');
  let html = gradeTabs('grade');
  const blocks = [];
  for(const subj of SUBJECT_ORDER){
    if(!subjOn(subj)) continue;
    const tests = ALL_TESTS.filter(x=> x.subject===subj && !x.levelOnly && gradeOn(x.grade) && (grade===0 || x.grade===grade));
    if(tests.length) blocks.push({subj, tests});
  }
  html += subjectJump(blocks.map(b=>b.subj));
  blocks.forEach(({subj, tests})=>{
    const doneN = tests.filter(x=>bestPct(x.id)!==null).length;
    html += `<div class="subject-block" id="sb-${subj}">
      <div class="subject-head"><span class="s-ico">${SUBJECT_ICON[subj]}</span><h2>${t('subj_'+subj)}</h2>
      <span class="cnt">${doneN} / ${tests.length} ${t('tests')}</span></div><div class="tests-grid">`;
    for(const test of tests){
      const left = attemptsLeft(test.id), best = bestPct(test.id);
      const locked = left<=0;
      html += `<div class="tcard"><div class="tcard-in ${best!==null && best>=90?'top':''}" onclick="startTest('${test.id}')">
        ${test.genTest ? `<div class="gen-badge">🎲 ${t('newTest')}</div>`:''}
        <div class="big-ico">${test.icon}</div>
        <h3>${esc(test.title[LANG]||test.title.de)}</h3>
        <div class="desc">${esc(test.desc[LANG]||test.desc.de)}</div>
        <div class="tcard-meta">
          <span class="stars">${best!==null ? starsFor(best) : ''}</span>
          <span class="att-badge ${locked?'locked':''}">${locked ? '🔒 '+t('locked') : left+' × '+t('attemptsLeft')}</span>
        </div>
        ${best!==null ? `<div class="best-line">${t('best')}: ${best}%</div>`:''}
        <button class="exp-btn" onclick="event.stopPropagation();openTopicInfo('${test.id}')">${t('explanation')} &amp; 🎬</button>
      </div></div>`;
    }
    html += `</div></div>`;
  });
  if(!blocks.length) html += `<p class="soft-note">${t('gradeOff')}</p>`;
  return html;
}

/* ---------- TEST ---------- */
function lockedModal(id){
  const jok = jokersOpen().length;
  showModal(`<button class="close-x" onclick="closeModal()">✕</button>
    <div class="celebrate"><div class="celeb-ico">🔒</div><h3>${t('lockedTitle')}</h3><p>${t('noAttempts')}</p>
    <div class="wheel-actions">
      ${jok ? `<button class="btn spin-btn" onclick="useJoker('${id}')">🃏 ${t('jokerUse')} (${jok})</button>` : ''}
      <button class="btn ${jok?'ghost':'primary'}" onclick="closeModal()">${t('ok')}</button></div></div>`);
}
function startTest(id, levelId){
  const test = testById(id);
  if(!test) return;
  if(!testOn(test)){ infoModal('🚧', esc(test.title[LANG]||test.title.de), t('gradeOff')); return; }
  if(attemptsLeft(id)<=0){ lockedModal(id); return; }
  const qs = test.genTest ? test.gen() : JSON.parse(JSON.stringify(test.qs));
  qs.forEach(q=>{                       // shuffle MC options so the right answer isn't always "A"
    if(q.t==='mc' && !q.noshuffle){
      const perm = shuf(q.opts.map((_,i)=>i));
      q.opts = perm.map(i=>q.opts[i]);
      q.a = perm.indexOf(q.a);
    }
  });
  S.attempts[id] = attemptsUsed(id)+1; save();
  SES = { test, qs, idx:0, answers:new Array(qs.length).fill(null), checked:new Array(qs.length).fill(null),
          helpUsed:0, started:Date.now(), showTr:false, levelId: levelId||null };
  VIEW = {name:'test'};
  renderQuestion();
}

function renderQuestion(){
  const {test, qs, idx} = SES;
  const q = qs[idx];
  const total = qs.length;
  const secs = Math.floor((Date.now()-SES.started)/1000);
  let html = `<div class="player">
    <div class="player-head">
      <h2>${test.icon} ${esc(test.title[LANG]||test.title.de)}</h2>
      <span class="timer" id="timer">⏱ ${fmtTime(secs)}</span>
    </div>
    <div class="pbar"><div style="width:${(idx)/total*100}%"></div></div>
    <div class="qcount">${t('question')} ${idx+1} ${t('of')} ${total}</div>`;
  if(test.reading){
    html += `<div class="reading-box"><h3>📖 ${esc(test.reading.title)}</h3>${nl(test.reading.text)}</div>`;
  }
  const chk = SES.checked[idx];
  html += `<div class="qcard">
    <div class="qtext">${nl(q.q)}</div>
    ${q.svg ? `<div class="qsvg">${q.svg}</div>` : ''}
    <div id="transBox"></div>
    <div class="ans-area" id="ansArea">${answerHTML(q)}</div>
    <div id="fbArea">${chk ? fbBanner(chk, q) : ''}</div>
    <div class="q-tools">
      <button class="tool-btn help-btn" onclick="openHelp('${q.h||''}')">💡 ${t('help')}</button>
      ${q.tr ? `<button class="tool-btn tr-btn" onclick="toggleTr()">🌐 ${t('translate')}</button>` : ''}
    </div>
  </div>
  <div class="nav-row">
    <button class="btn ghost" onclick="prevQ()" ${idx===0?'disabled':''}>${t('back')}</button>
    ${!chk
      ? `<button class="btn primary" onclick="checkAnswer()">${t('check')}</button>`
      : (idx<total-1
          ? `<button class="btn primary" onclick="nextQ()">${t('next')}</button>`
          : `<button class="btn green" onclick="finishTest()">${t('submit')}</button>`)}
  </div>
  <div style="text-align:center"><button class="back-link" onclick="cancelTest()">✕ ${t('cancelTest')}</button></div>
  </div>`;
  $('#app').innerHTML = html;
  updateTabbar();
  paintInteractive(q);
  restoreAnswer(q, SES.answers[idx]);
  if(chk) lockAnswers();
  if(SES.showTr) toggleTr(true);
  window.scrollTo(0,0);
  startTimer();
}
function lessonTag(q){
  if(!q.h || !lessonExists(q.h)) return '';
  return `<button class="lesson-tag" onclick="openLesson('${q.h}')">📖 ${t('fromLesson')}: ${esc(lessonTitle(q.h))} ›</button>`;
}
function fbBanner(chk, q){
  const tag = lessonTag(q||{});
  if(chk.pts===chk.max) return `<div class="fb-banner ok"><span class="clap">👏</span> ${t('fbRight')}</div>`;
  if(chk.pts>0) return `<div class="fb-banner half">${t('fbPartial')} ${chk.pts}/${chk.max}${tag}</div>`;
  return `<div class="fb-banner bad">${t('fbWrong')}${tag}
    ${SES && SES.practice ? `<button class="mini-btn" style="margin-top:8px" onclick="retryQuestion()">🔄 ${t('tryAgain')}</button>`:''}</div>`;
}
function retryQuestion(){
  SES.checked[SES.idx] = null;
  SES.answers[SES.idx] = null;
  renderQuestion();
}
/* clapping hands celebration */
function clapBurst(){
  const wrap = document.createElement('div');
  wrap.className = 'clap-burst';
  wrap.innerHTML = '<span>👏</span><span>👏</span><span>🎉</span><span>👏</span><span>⭐</span>';
  document.body.appendChild(wrap);
  setTimeout(()=>wrap.remove(), 1400);
}
function shakeCard(){
  const c = document.querySelector('.qcard');
  if(!c) return;
  c.classList.remove('shake'); void c.offsetWidth; c.classList.add('shake');
}
function lockAnswers(){
  const area = $('#ansArea'); if(!area) return;
  area.classList.add('locked');
  area.querySelectorAll('input,select,button').forEach(el=>{ el.disabled = true; });
}
function checkAnswer(){
  const q = SES.qs[SES.idx];
  const given = collectAnswer();
  if(given===null){
    $('#fbArea').innerHTML = `<div class="fb-banner empty">${t('fbEmpty')}</div>`;
    return;
  }
  SES.answers[SES.idx] = given;
  const g = gradeQ(q, given);
  SES.checked[SES.idx] = {pts:g.pts, max:g.max};
  renderQuestion();
  if(g.pts===g.max){ clapBurst(); sfx('ok'); } else { shakeCard(); sfx('bad'); }
}
let timerInt = null;
function startTimer(){
  clearInterval(timerInt);
  timerInt = setInterval(()=>{
    const el = $('#timer');
    if(!el || !SES){ clearInterval(timerInt); return; }
    el.textContent = '⏱ ' + fmtTime(Math.floor((Date.now()-SES.started)/1000));
  }, 1000);
}
function fmtTime(s){ return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); }

function answerHTML(q){
  if(q.t==='num') return `<div class="inp-row"><input class="num-inp" id="inpNum" type="text" inputmode="decimal" placeholder="?"> ${q.unit?`<span class="unit">${esc(q.unit)}</span>`:''}</div>`;
  if(q.t==='text') return `<input class="txt-inp" id="inpTxt" type="text" placeholder="${t('yourAnswer')} ...">`;
  if(q.t==='div') return `
    <div class="inp-row"><label>${t('result_q')}:</label><input class="num-inp" id="inpQ" type="text" inputmode="numeric" placeholder="?"></div>
    <div class="inp-row"><label>${t('remainder')}:</label><input class="num-inp" id="inpR" type="text" inputmode="numeric" placeholder="?"></div>`;
  if(q.t==='mc'){
    const letters = 'ABCDEF';
    return `<div class="opt-list">${q.opts.map((o,i)=>
      `<button class="opt" data-i="${i}" onclick="selOpt(this)"><span class="letter">${letters[i]}</span><span>${escA(o)}</span></button>`).join('')}</div>`;
  }
  if(q.t==='tf') return `<div class="tf-row">
    <button class="tf-btn true" data-v="true" onclick="selTF(this)">${t('trueW')}</button>
    <button class="tf-btn false" data-v="false" onclick="selTF(this)">${t('falseW')}</button></div>`;
  if(q.t==='match'){
    if(!q._rights) q._rights = shuf(q.pairs.map(p=>p[1]));
    return `<p class="tap-hint">${t('pairHint')}</p><div class="pairs">
      <div class="pair-col">${q.pairs.map((p,i)=>`<button class="pair-btn pl" data-i="${i}" onclick="pairLeft(${i})">${escA(p[0])}</button>`).join('')}</div>
      <div class="pair-col">${q._rights.map((r,j)=>`<button class="pair-btn pr" data-j="${j}" onclick="pairRight(${j})">${escA(r)}</button>`).join('')}</div></div>`;
  }
  if(q.t==='order'){
    if(!q._pool){ let p = shuf(q.items), n = 0; while(p.every((x,i)=>x===q.items[i]) && n++<8) p = shuf(q.items); q._pool = p; }
    return `<p class="tap-hint">${t('orderHint')}</p>
      <div class="ord-line" id="ordLine"></div>
      <div class="ord-pool" id="ordPool"></div>
      <button class="mini-btn gray ord-reset" onclick="ordReset()">↺ ${t('orderReset')}</button>`;
  }
  return '';
}
/* tap-to-pair and tap-to-order: state lives here, the DOM is repainted from it */
let PAIR = {sel:null, map:{}}, ORD = [];
function curQ(){ return SES.qs[SES.idx]; }
function paintInteractive(q){
  if(q.t==='match'){ PAIR = {sel:0, map:{}}; paintPairs(); }
  else if(q.t==='order'){ ORD = []; paintOrder(); }
}
function pairLeft(i){
  sfx('tap');
  if(PAIR.map[i]!==undefined){ delete PAIR.map[i]; PAIR.sel = i; }
  else PAIR.sel = i;
  paintPairs();
}
function pairRight(j){
  const q = curQ();
  const used = Object.keys(PAIR.map).find(k=>PAIR.map[k]===j);
  if(PAIR.sel===null){ if(used!==undefined){ delete PAIR.map[used]; PAIR.sel = Number(used); sfx('tap'); paintPairs(); } return; }
  if(used!==undefined) delete PAIR.map[used];
  PAIR.map[PAIR.sel] = j;
  const next = q.pairs.findIndex((_,i)=>PAIR.map[i]===undefined);
  PAIR.sel = next<0 ? null : next;
  sfx('tap'); paintPairs();
}
function paintPairs(){
  document.querySelectorAll('.pair-btn.pl').forEach(b=>{
    const i = +b.dataset.i, on = PAIR.map[i]!==undefined;
    b.className = 'pair-btn pl' + (on ? ' linked c'+(i%5) : '') + (PAIR.sel===i ? ' sel' : '');
    b.dataset.n = on ? i+1 : '';
  });
  document.querySelectorAll('.pair-btn.pr').forEach(b=>{
    const j = +b.dataset.j;
    const k = Object.keys(PAIR.map).find(x=>PAIR.map[x]===j);
    b.className = 'pair-btn pr' + (k!==undefined ? ' linked c'+(k%5) : '');
    b.dataset.n = k!==undefined ? Number(k)+1 : '';
  });
}
function paintOrder(){
  const q = curQ(), line = $('#ordLine'), pool = $('#ordPool'); if(!line || !pool) return;
  line.innerHTML = ORD.length
    ? ORD.map((idx,n)=>`<button class="ord-chip placed" onclick="ordTake(${n})"><i>${n+1}</i>${escA(q._pool[idx])}</button>`).join('')
    : `<span class="ord-empty">1 · 2 · 3 …</span>`;
  pool.innerHTML = q._pool.map((s,idx)=> ORD.includes(idx) ? '' : `<button class="ord-chip" onclick="ordPut(${idx})">${escA(s)}</button>`).join('');
}
function ordPut(idx){ if(!ORD.includes(idx)){ ORD.push(idx); sfx('tap'); paintOrder(); } }
function ordTake(n){ ORD.splice(n,1); sfx('tap'); paintOrder(); }
function ordReset(){ ORD = []; paintOrder(); }
function selOpt(btn){ document.querySelectorAll('.opt').forEach(o=>o.classList.remove('sel')); btn.classList.add('sel'); }
function selTF(btn){ document.querySelectorAll('.tf-btn').forEach(o=>o.classList.remove('sel')); btn.classList.add('sel'); }

function collectAnswer(){
  const q = SES.qs[SES.idx];
  if(q.t==='num'){ const v=$('#inpNum').value.trim(); return v===''?null:v; }
  if(q.t==='text'){ const v=$('#inpTxt').value.trim(); return v===''?null:v; }
  if(q.t==='div'){
    const a=$('#inpQ').value.trim(), b=$('#inpR').value.trim();
    return (a===''&&b==='')?null:{q:a,r:b};
  }
  if(q.t==='mc'){ const sel=$('.opt.sel'); return sel?Number(sel.dataset.i):null; }
  if(q.t==='tf'){ const sel=$('.tf-btn.sel'); return sel?(sel.dataset.v==='true'):null; }
  if(q.t==='match'){
    const vals = q.pairs.map((_,i)=> PAIR.map[i]===undefined ? '' : q._rights[PAIR.map[i]]);
    return vals.every(v=>v==='') ? null : vals;
  }
  if(q.t==='order') return ORD.length ? ORD.map(i=>q._pool[i]) : null;
  return null;
}
function restoreAnswer(q, saved){
  if(saved===null||saved===undefined) return;
  if(q.t==='num') $('#inpNum').value=saved;
  else if(q.t==='text') $('#inpTxt').value=saved;
  else if(q.t==='div'){ $('#inpQ').value=saved.q; $('#inpR').value=saved.r; }
  else if(q.t==='mc'){ const b=document.querySelector(`.opt[data-i="${saved}"]`); if(b) b.classList.add('sel'); }
  else if(q.t==='tf'){ const b=document.querySelector(`.tf-btn[data-v="${saved}"]`); if(b) b.classList.add('sel'); }
  else if(q.t==='match'){
    PAIR = {sel:null, map:{}};
    saved.forEach((v,i)=>{ const j = q._rights.indexOf(v); if(v!=='' && j>=0) PAIR.map[i] = j; });
    const next = q.pairs.findIndex((_,i)=>PAIR.map[i]===undefined);
    PAIR.sel = next<0 ? null : next;
    paintPairs();
  }
  else if(q.t==='order'){ ORD = saved.map(s=>q._pool.indexOf(s)).filter(i=>i>=0); paintOrder(); }
}
function nextQ(){ if(!SES.checked[SES.idx]) SES.answers[SES.idx]=collectAnswer(); SES.showTr=false; SES.idx++; renderQuestion(); }
function prevQ(){ if(!SES.checked[SES.idx]) SES.answers[SES.idx]=collectAnswer(); SES.showTr=false; SES.idx--; renderQuestion(); }
function cancelTest(){ if(confirm(t('confirmSubmit'))) { clearInterval(timerInt); goHome(); } }

function toggleTr(force){
  const q = SES.qs[SES.idx];
  const box = $('#transBox');
  if(!q.tr || !box) return;
  const show = force===true ? true : box.innerHTML==='';
  SES.showTr = show;
  box.innerHTML = show ? `<div class="trans-box">
    <div class="tr-line">🇷🇺 ${esc(q.tr.ru||'')}</div>
    <div class="tr-line">🇺🇸 ${esc(q.tr.en||'')}</div></div>` : '';
}
function openHelp(key){
  SES && SES.helpUsed++;
  const body = key && HELP[key] ? helpText(key) : '';
  showModal(`<button class="close-x" onclick="closeModal()">✕</button>
    <h3>💡 ${t('help')}</h3>
    <div class="help-body">${nl(body)}</div>
    ${videoHTML(key)}
    <p class="hint" style="margin-top:12px">${t('helpUsedNote')}</p>`);
}

/* ---------- section explanation + videos ---------- */
const TOPIC_CACHE = {};
function topicsFor(test){
  if(TOPIC_CACHE[test.id]) return TOPIC_CACHE[test.id];
  const qs = test.genTest ? test.gen() : test.qs;
  const seen = [];
  qs.forEach(q=>{ if(q.h && !seen.includes(q.h)) seen.push(q.h); });
  TOPIC_CACHE[test.id] = seen;
  return seen;
}
function openTopicInfo(testId){
  const test = testById(testId); if(!test) return;
  const topics = topicsFor(test);
  const body = topics.map(k=>`
    <div class="topic-block">
      <div class="help-body">${nl(helpText(k))}</div>
      ${videoHTML(k)}
    </div>`).join('');
  showModal(`<button class="close-x" onclick="closeModal()">✕</button>
    <h3>${test.icon} ${esc(test.title[LANG]||test.title.de)} — ${t('expTitle')}</h3>${body}`);
}

/* ---------- grading ---------- */
function normNum(v){
  if(typeof v!=='string') v=String(v);
  v = v.trim().replace(/\s/g,'').replace(/[−–—]/g,'-');          // typed minus signs of every kind
  if(/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(v)) v = v.replace(/\./g,'').replace(',','.');  // 4.320 or 4.320,5 → thousands dots
  else v = v.replace(',','.');                                                        // 3,5 or 3.5 → decimal
  const n = parseFloat(v);
  return isNaN(n)?null:n;
}
/* English is taught in American English; British spellings he learns at school still count as right */
const UK_US = [[/colour/g,'color'],[/favourite/g,'favorite'],[/neighbour/g,'neighbor'],[/behaviour/g,'behavior'],[/flavour/g,'flavor'],
  [/humour/g,'humor'],[/honour/g,'honor'],[/labour/g,'labor'],[/centre/g,'center'],[/theatre/g,'theater'],[/metre/g,'meter'],[/litre/g,'liter'],
  [/\bgrey/g,'gray'],[/\bmaths\b/g,'math'],[/\bmum(my)?\b/g,(m,a)=>a?'mommy':'mom'],[/practis/g,'practic'],[/recognis/g,'recogniz'],
  [/organis/g,'organiz'],[/realis/g,'realiz'],[/apologis/g,'apologiz'],[/travell/g,'travel'],[/cancell/g,'cancel'],[/programme/g,'program'],
  [/dialogue/g,'dialog'],[/catalogue/g,'catalog'],[/jewellery/g,'jewelry'],[/pyjamas/g,'pajamas'],[/aluminium/g,'aluminum'],
  [/\blearnt\b/g,'learned'],[/\bspelt\b/g,'spelled'],[/\bdreamt\b/g,'dreamed'],[/defence/g,'defense'],[/licence/g,'license']];
function normTxt(v){
  let s = String(v).trim().toLowerCase().replace(/[’‘`´]/g,"'").replace(/\s+/g,' ').replace(/[.!]$/,'');
  UK_US.forEach(([a,b])=>{ s = s.replace(a,b); });
  return s;
}   // phone keyboards type a curly apostrophe
function gradeQ(q, given){
  let pts=0, max=q.pts||1, givenDisp='—', correctDisp='';
  if(q.t==='num'){
    correctDisp = String(q.a)+(q.unit?' '+q.unit:'');
    if(given!==null){ givenDisp=String(given); if(normNum(given)===q.a) pts=max; }
  } else if(q.t==='text'){
    correctDisp = q.a[0];
    if(given!==null){ givenDisp=String(given); if(q.a.map(normTxt).includes(normTxt(given))) pts=max; }
  } else if(q.t==='div'){
    correctDisp = `${t('result_q')}: ${q.a.q}, ${t('remainder')}: ${q.a.r}`;
    if(given!==null){
      givenDisp = `${t('result_q')}: ${given.q||'—'}, ${t('remainder')}: ${given.r||'—'}`;
      if(normNum(given.q)===q.a.q) pts++;
      if(normNum(given.r)===q.a.r) pts++;
    }
  } else if(q.t==='mc'){
    correctDisp = q.opts[q.a];
    if(given!==null){ givenDisp=q.opts[given]; if(given===q.a) pts=max; }
  } else if(q.t==='tf'){
    correctDisp = q.a ? t('trueW') : t('falseW');
    if(given!==null){ givenDisp = given?t('trueW'):t('falseW'); if(given===q.a) pts=max; }
  } else if(q.t==='match'){
    correctDisp = q.pairs.map(p=>`${p[0]} → ${p[1]}`).join(' · ');
    if(given!==null){
      givenDisp = q.pairs.map((p,i)=>`${p[0]} → ${given[i]||'—'}`).join(' · ');
      q.pairs.forEach((p,i)=>{ if(given[i]===p[1]) pts++; });
    }
  } else if(q.t==='order'){
    correctDisp = q.items.join(' → ');
    if(given!==null){
      givenDisp = given.join(' → ');
      if(given.length===q.items.length && given.every((x,i)=>x===q.items[i])) pts = max;
    }
  }
  return {pts, max, givenDisp, correctDisp};
}

function finishTest(){
  const firstUnchecked = SES.checked.findIndex(c=>c===null);
  if(firstUnchecked !== -1){ SES.idx = firstUnchecked; renderQuestion(); return; }
  clearInterval(timerInt);
  if(SES.practice){                       // workbook: no grade, no attempt cost
    const pts = SES.checked.reduce((s,c)=>s+c.pts,0);
    const max = SES.checked.reduce((s,c)=>s+c.max,0);
    const key = SES.lessonKey;
    const pct = Math.round(pts/max*100);
    SES = null;
    const xp = onWorkbookDone(key, pts, max);
    const m = (S.missions||{})[todayKey()];
    const next = (m && m.lesson===key && m.done.w && !m.done.t) ? m.test : null;
    openLesson(key);
    showModal(`<button class="close-x" onclick="closeModal();showPendingCelebrations()">✕</button>
      <div class="celebrate"><div class="celeb-ico">📝</div><h3>${t('workbookDone')}</h3>
      <p class="celeb-big">${pts} / ${max} ${t('points')} · ${pct}%</p>
      <p class="celeb-spin">⚡ +${xp} XP</p>
      <p class="hint">${t('workbookNote')}</p>
      <div class="wheel-actions">
        ${next ? `<button class="btn go" onclick="closeModal();startTest('${next}')">${t('ms_test')} ▸</button>` : ''}
        <button class="btn ${next?'ghost':'primary'}" onclick="closeModal();startWorkbook('${key}')">🔄 ${t('retry')}</button>
        <button class="btn ghost" onclick="closeModal();showPendingCelebrations()">📖 ${t('backToLesson')}</button>
      </div></div>`);
    if(pct>=80){ clapBurst(); sfx('win'); }
    return;
  }
  const details = SES.qs.map((q,i)=>{
    const g = gradeQ(q, SES.answers[i]);
    return { q:q.q, given:g.givenDisp, correct:g.correctDisp, pts:g.pts, max:g.max, h:q.h||null, qShort:q.q.split('\n')[0].slice(0,70) };
  });
  const pts = details.reduce((s,d)=>s+d.pts,0);
  const max = details.reduce((s,d)=>s+d.max,0);
  const pct = Math.round(pts/max*100);
  const res = {
    id: Date.now(), testId: SES.test.id, day: todayKey(),
    testTitle: SES.test.title.de,
    date: new Date().toLocaleString('de-DE',{dateStyle:'short',timeStyle:'short'}),
    pct, pts, max,
    durationSec: Math.floor((Date.now()-SES.started)/1000),
    helpUsed: SES.helpUsed,
    attempt: attemptsUsed(SES.test.id),
    level: SES.levelId,
    details
  };
  if(SES.levelId && pct > (S.levels[SES.levelId]||0)) S.levels[SES.levelId] = pct;
  S.results.push(res);
  const gain = onTestDone(res); res.xp = gain.xp; res.spin = gain.spin;
  save(); backupNow('test');
  SES = null;
  VIEW = {name:'result', res};
  renderResult(res);
  if(pct>=80){ confettiBurst(); sfx('win'); }
  setTimeout(showPendingCelebrations, 1300);
}

/* ---------- RESULT ---------- */
function reviewList(res){
  const wrong = res.details.map((d,i)=>({...d, n:i+1})).filter(d=>d.pts<d.max && d.h && lessonExists(d.h));
  if(!wrong.length) return `<p class="res-note" style="color:var(--green);font-weight:800">🎯 ${t('noReview')}</p>`;
  const byLesson = {};
  wrong.forEach(d=>{ (byLesson[d.h] = byLesson[d.h] || []).push(d.n); });
  return `<div class="review-box">
    <h3>📖 ${t('reviewTitle')}</h3>
    <p class="review-hint">${t('reviewHint')}</p>
    ${Object.entries(byLesson).map(([key,ns])=>`
      <button class="review-item" onclick="openLesson('${key}')">
        <span class="ri-title">${esc(lessonTitle(key))}</span>
        <span class="ri-meta">${t('q_short')} ${ns.join(', ')} ›</span>
      </button>`).join('')}
  </div>`;
}
function renderResult(res){
  updateChip(); updateTabbar();
  const tone = res.pct>=80 ? 'good' : res.pct>=50 ? 'mid' : 'low';
  const msg = res.pct>=95?t('perfect') : res.pct>=80?t('great') : res.pct>=60?t('good') : res.pct>=50?t('okay') : t('tryagain');
  const credits = creditsFor(res.pct);
  const left = attemptsLeft(res.testId);
  const C = 2*Math.PI*84;
  const dots = res.details.map((d,i)=>{
    const cls = d.pts===d.max?'ok': d.pts>0?'half':'bad';
    return `<div class="qdot ${cls}" style="--i:${i}" title="${t('q_short')}${i+1}">${i+1}</div>`;
  }).join('');
  const lvlBanner = res.level
    ? (res.pct>=LEVEL_PASS
        ? `<div class="fb-banner ok" style="display:inline-block">${t('levelDone')}</div>`
        : `<div class="fb-banner half" style="display:inline-block">${t('levelFail')}</div>`)
    : '';
  $('#app').innerHTML = `<div class="view result-wrap ${tone}">
    <p class="eyebrow">${esc(res.testTitle||'')}</p>
    <h1 class="page-title">${t('resultTitle')}</h1>
    <div class="score-ring">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="84" class="sr-track"/>
        <circle cx="100" cy="100" r="84" class="sr-val" id="srVal" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" transform="rotate(-90 100 100)"/>
      </svg>
      <div class="sr-in"><b id="srNum">${res.pct}%</b><span>${res.pts} / ${res.max} ${t('points')}</span></div>
    </div>
    <div class="big-stars">${starsFor(res.pct)}</div>
    ${lvlBanner}
    <div class="gain-row">
      <span class="gain g-time">🎮 +${credits} ${t('min')}</span>
      ${res.xp ? `<span class="gain g-xp">⚡ +${res.xp} XP</span>` : ''}
      ${res.spin && spinsOpen().length ? `<button class="gain g-spin" onclick="openWheel()">🎡 ${t('tier_'+res.spin+'W')} ▸</button>` : ''}
    </div>
    <p class="res-note">${msg}</p>
    <div class="qdots">${dots}</div>
    ${reviewList(res)}
    <p class="res-note small">⏱ ${fmtTime(res.durationSec)} · 💡 ${res.helpUsed}× ${t('helpUsed')}</p>
    <div class="wheel-actions">
      <button class="btn ghost" onclick="goHome()">${res.level ? t('backToMap') : t('home')}</button>
      ${left>0 && !(res.level && res.pct>=LEVEL_PASS)
        ? `<button class="btn primary" onclick="startTest('${res.testId}'${res.level?`,'${res.level}'`:''})">${t('retry')} (${left})</button>`
        : ''}
      ${left<=0 && res.pct<LEVEL_PASS ? `<span class="att-badge locked" style="align-self:center">🔒 ${t('noAttempts')}</span>`:''}
    </div>
  </div>`;
  window.scrollTo(0,0);
  // ring fill + count-up (skipped for reduced motion)
  const ring = $('#srVal'), num = $('#srNum');
  const off = C*(1-res.pct/100);
  if(reducedMotion()){ ring.style.strokeDashoffset = off; return; }
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ ring.style.strokeDashoffset = off; }));
  const t0 = performance.now(), dur = 900;
  (function step(now){
    const k = Math.min(1, (now-t0)/dur), e = 1-Math.pow(1-k,3);
    if(num.isConnected) num.textContent = Math.round(res.pct*e)+'%';
    if(k<1 && num.isConnected) requestAnimationFrame(step);
  })(t0);
}

/* ---------- modal ---------- */
function showModal(html, cls){
  const box = $('#modalBox');
  box.className = 'modal' + (cls ? ' '+cls : '');
  box.innerHTML = html;
  $('#modalWrap').classList.remove('hidden');
}
function closeModal(){
  $('#modalWrap').classList.add('hidden');
  $('#modalBox').innerHTML = '';   // stops any playing video
}
$('#modalWrap').addEventListener('click', e=>{ if(e.target.id==='modalWrap') closeModal(); });

/* ---------- confetti ---------- */
function confettiBurst(){
  const cv = $('#confetti'); const ctx = cv.getContext('2d');
  cv.width = innerWidth; cv.height = innerHeight;
  if(reducedMotion()) return;
  const colors = ['#ff4d8d','#6d5cff','#19c3f0','#ffc93c','#2fd19a','#ff8a3d'];
  const parts = Array.from({length:160},()=>({
    x:Math.random()*cv.width, y:-20-Math.random()*cv.height*0.5,
    vx:(Math.random()-0.5)*3, vy:2+Math.random()*4,
    s:5+Math.random()*7, c:colors[ri(0,colors.length-1)], r:Math.random()*Math.PI
  }));
  let frames = 0;
  (function tick(){
    ctx.clearRect(0,0,cv.width,cv.height);
    parts.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy; p.r+=0.08;
      ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.r);
      ctx.fillStyle=p.c; ctx.fillRect(-p.s/2,-p.s/2,p.s,p.s); ctx.restore();
    });
    if(++frames<210) requestAnimationFrame(tick);
    else ctx.clearRect(0,0,cv.width,cv.height);
  })();
}

/* ---------- boot ---------- */
$('#adminBtn').addEventListener('click', ()=>adminGate());
const userBtn = document.getElementById('userChip');
if(userBtn) userBtn.addEventListener('click', ()=>logoutUser());
const soundBtn = document.getElementById('soundBtn');
if(soundBtn) soundBtn.addEventListener('click', toggleMute);
document.querySelectorAll('#tabbar button').forEach(b=> b.addEventListener('click', ()=>navTo(b.dataset.mode)));
updateSoundBtn();
applyLang();
renderLogin();

