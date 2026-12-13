/* ============ CLOUD SYNC ============
   Stores the whole portal state in a Supabase table so any device shows the
   same progress. The payload is AES-GCM encrypted in the browser, so the
   storage provider only ever sees ciphertext.

   Table (created once, SQL is in the admin panel):
     create table progress (id text primary key, payload text, updated_at timestamptz default now());
*/
const CLOUD_TABLE = 'progress';
let CLOUD_BUSY = false, CLOUD_LAST = 0, CLOUD_DIRTY = false, CLOUD_STATE = 'off', CLOUD_MSG = '';

function cloudCfg(){
  // config baked into the site (cloud-config.js) wins, otherwise the one entered in admin
  const baked = (typeof CLOUD_CONFIG !== 'undefined' && CLOUD_CONFIG && CLOUD_CONFIG.url) ? CLOUD_CONFIG : null;
  return baked || (ROOT && ROOT.cloud) || null;
}
function cloudOn(){
  const c = cloudCfg(); if(!c || !c.url) return false;
  /* the local test copy (localhost) must never mix test data into the real progress */
  if(/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname) && !window.CLOUD_LOCAL_TEST) return false;
  if(c.provider==='php') return !!c.secret;            // own server (Hostinger): url + secret
  return !!(c.key && c.row);                            // Supabase: url + key + row
}
function phpUrl(c){
  // relative address (e.g. "sync.php") = same folder as the website
  return /^https?:/i.test(c.url) ? c.url : new URL(c.url, location.href).href;
}

/* ---------- encryption ---------- */
async function aesKey(pass){
  const enc = new TextEncoder();
  const base = await crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    {name:'PBKDF2', salt:enc.encode('lernportal-salt-v1'), iterations:60000, hash:'SHA-256'},
    base, {name:'AES-GCM', length:256}, false, ['encrypt','decrypt']);
}
async function encryptPayload(obj, pass){
  const key = await aesKey(pass);
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = new TextEncoder().encode(JSON.stringify(obj));
  const buf = await crypto.subtle.encrypt({name:'AES-GCM', iv}, key, data);
  const all = new Uint8Array(iv.length + buf.byteLength);
  all.set(iv, 0); all.set(new Uint8Array(buf), iv.length);
  let s=''; all.forEach(b=>s+=String.fromCharCode(b));
  return btoa(s);
}
async function decryptPayload(b64, pass){
  const key = await aesKey(pass);
  const raw = atob(b64);
  const all = new Uint8Array(raw.length);
  for(let i=0;i<raw.length;i++) all[i]=raw.charCodeAt(i);
  const iv = all.slice(0,12), body = all.slice(12);
  const buf = await crypto.subtle.decrypt({name:'AES-GCM', iv}, key, body);
  return JSON.parse(new TextDecoder().decode(buf));
}

/* ---------- merge: never lose progress from either device ---------- */
function mergeProgress(a, b){
  a = a || blankProgress(); b = b || blankProgress();
  const out = blankProgress();
  // results: union by id
  const seen = {};
  (a.results||[]).concat(b.results||[]).forEach(r=>{ if(r && r.id!=null) seen[r.id] = r; });
  out.results = Object.values(seen).sort((x,y)=>x.id-y.id);
  // counters: take the higher value
  const maxMap = (x={},y={})=>{ const o={}; new Set([...Object.keys(x),...Object.keys(y)]).forEach(k=>o[k]=Math.max(x[k]||0, y[k]||0)); return o; };
  out.attempts = maxMap(a.attempts, b.attempts);
  out.extra    = maxMap(a.extra, b.extra);
  out.days     = maxMap(a.days, b.days);
  out.levels   = maxMap(a.levels, b.levels);
  out.lessonsSeen = Object.assign({}, a.lessonsSeen||{}, b.lessonsSeen||{});
  // adjustments: union, de-duplicated
  const key = x=>[x.day,x.date,x.min,x.note].join('|');
  const adj = {}; (a.adj||[]).concat(b.adj||[]).forEach(x=>{ adj[key(x)] = x; });
  out.adj = Object.values(adj);
  out.mode = b.mode || a.mode || 'today';
  /* --- game layer: XP, spins, prizes, missions --- */
  out.xp = Math.max(a.xp||0, b.xp||0);
  const byId = (x, y, better)=>{ const m = {}; (x||[]).concat(y||[]).forEach(o=>{ if(!o || !o.id) return; m[o.id] = m[o.id] ? better(m[o.id], o) : o; }); return Object.values(m); };
  out.spinLog = byId(a.spinLog, b.spinLog, (p,q)=> (q.used && !p.used) ? q : p);
  const RW_RANK = {won:0, claimed:1, done:2, void:3};          // a prize only ever moves forward
  out.rewards = byId(a.rewards, b.rewards, (p,q)=> (RW_RANK[q.status]||0) > (RW_RANK[p.status]||0) ? q : p).sort((x,y)=>(x.t||0)-(y.t||0));
  out.missions = {};
  const am = a.missions||{}, bm = b.missions||{};
  new Set([...Object.keys(am), ...Object.keys(bm)]).forEach(k=>{
    const x = am[k], y = bm[k];
    if(!x || !y){ out.missions[k] = x || y; return; }
    const score = m => ['l','w','t'].filter(f=>(m.done||{})[f]).length + (m.paid?4:0);
    const base = JSON.parse(JSON.stringify(score(y) > score(x) ? y : x));
    if(x.test===y.test) ['l','w','t'].forEach(f=>{ base.done[f] = !!((x.done||{})[f] || (y.done||{})[f]); });
    base.paid = !!(x.paid || y.paid);
    out.missions[k] = base;
  });
  out.blitz = {best: Math.max((a.blitz||{}).best||0, (b.blitz||{}).best||0)};
  out.streakPaid = Object.assign({}, a.streakPaid||{}, b.streakPaid||{});
  if(a.champShown || b.champShown) out.champShown = true;
  /* --- learning-path fill, arcade time, typing trainer --- */
  out.wb = maxMap(a.wb, b.wb);
  const aa = a.arcade||{}, ba = b.arcade||{}, ad = aa.days||{}, bd = ba.days||{};
  out.arcade = {days:{}, best:maxMap(aa.best, ba.best)};
  [...new Set([...Object.keys(ad), ...Object.keys(bd)])].sort().slice(-14).forEach(k=>{
    const x = ad[k]||{}, y = bd[k]||{};
    out.arcade.days[k] = {used:Math.max(x.used||0, y.used||0), gift:Math.max(x.gift||0, y.gift||0)};
  });
  const at = a.typing||{}, bt = b.typing||{}, adn = at.done||{}, bdn = bt.done||{};
  out.typing = {done:{}, rain:Math.max(at.rain||0, bt.rain||0)};
  new Set([...Object.keys(adn), ...Object.keys(bdn)]).forEach(k=>{
    const x = adn[k], y = bdn[k];
    out.typing.done[k] = !x ? y : !y ? x : (y.stars>x.stars || (y.stars===x.stars && (y.wpm||0)>(x.wpm||0))) ? y : x;
  });
  const av = a.vocab||{}, bv = b.vocab||{};
  out.vocab = {next:Math.max(av.next||0, bv.next||0), days:Object.assign({}, bv.days||{}, av.days||{}), known:maxMap(av.known, bv.known), quiz:maxMap(av.quiz, bv.quiz)};
  const aw = a.wg||{}, bw = b.wg||{};
  if(a.wg || b.wg){
    out.wg = {lang:aw.lang||bw.lang, help:aw.help||bw.help, src:aw.src||bw.src, topic:(aw.topic!==undefined ? aw.topic : bw.topic)||'',
      best:maxMap(aw.best, bw.best), plays:maxMap(aw.plays, bw.plays), xp:maxMap(aw.xp, bw.xp)};
  }
  const ac = a.coach||{}, bc = b.coach||{};
  out.coach = {};
  new Set([...Object.keys(ac), ...Object.keys(bc)]).forEach(k=>{
    const x = ac[k]||{}, y = bc[k]||{};
    out.coach[k] = {best:Math.max(x.best||0, y.best||0), runs:Math.max(x.runs||0, y.runs||0), day:(x.day||'')>(y.day||'') ? x.day : (y.day||x.day)};
  });
  /* 📮 wishes: the newest status change wins (open → done/declined → reopened) */
  if(a.requests || b.requests) out.requests = byId(a.requests, b.requests, (p,q)=> (q.upd||0) > (p.upd||0) ? q : p).sort((x,y)=>(x.t||0)-(y.t||0));
  /* 💶 money account: payouts (an undo = void, which wins) and payout requests (open → done → void) */
  if(a.payouts || b.payouts) out.payouts = byId(a.payouts, b.payouts, (p,q)=> (q.void && !p.void) ? q : p).sort((x,y)=>(x.t||0)-(y.t||0));
  const QR = {open:0, done:1, void:2};
  if(a.payReqs || b.payReqs) out.payReqs = byId(a.payReqs, b.payReqs, (p,q)=> (QR[q.status]||0) > (QR[p.status]||0) ? q : p).sort((x,y)=>(x.t||0)-(y.t||0));
  /* videos he has watched (id → last day): keep every one, newest day wins */
  if(a.vseen || b.vseen){
    const x = a.vseen||{}, y = b.vseen||{}; out.vseen = {};
    new Set([...Object.keys(x), ...Object.keys(y)]).forEach(k=>{ out.vseen[k] = (x[k]||'') > (y[k]||'') ? x[k] : (y[k]||x[k]); });
  }
  /* SAFETY NET: a field this function does not know yet (added by a later update) is never
     dropped – it is merged generically (numbers: higher, lists: union, objects: per key). */
  for(const src of [a, b]) for(const k of Object.keys(src)){
    if(!(k in out) && src[k] !== undefined) out[k] = mergeUnknown(a[k], b[k]);
  }
  return out;
}
function mergeUnknown(x, y){
  if(x === undefined || x === null) return y === undefined ? x : JSON.parse(JSON.stringify(y));
  if(y === undefined || y === null) return JSON.parse(JSON.stringify(x));
  if(typeof x === 'number' && typeof y === 'number') return Math.max(x, y);
  if(typeof x === 'boolean' && typeof y === 'boolean') return x || y;
  if(Array.isArray(x) && Array.isArray(y)){
    const seen = new Set(), out = [];
    x.concat(y).forEach(v=>{ const k = JSON.stringify(v); if(!seen.has(k)){ seen.add(k); out.push(v); } });
    return JSON.parse(JSON.stringify(out));
  }
  if(typeof x === 'object' && typeof y === 'object' && !Array.isArray(x) && !Array.isArray(y)){
    const o = {}; new Set([...Object.keys(x), ...Object.keys(y)]).forEach(k=>{ o[k] = mergeUnknown(x[k], y[k]); });
    return o;
  }
  return JSON.parse(JSON.stringify(y));
}
function pwRank(pw, at, starting){
  if(!pw) return -1;
  if(at) return at;                       // changed at a known time
  return (starting && pw===starting) ? 0 : 1;   // changed before dates were recorded
}
function mergeRoot(local, remote){
  if(!remote || !remote.users) return local;
  const out = JSON.parse(JSON.stringify(local));
  Object.entries(remote.users).forEach(([id,ru])=>{
    if(!out.users[id]) out.users[id] = {name:ru.name, pw:ru.pw, pwAt:ru.pwAt, created:ru.created, data:blankProgress()};
    out.users[id].data = mergeProgress(out.users[id].data, ru.data);
    /* passwords: the most recently changed one wins on every device; without a date,
       a changed password beats the built-in starting password */
    const lu = out.users[id];
    if(ru.pw && pwRank(ru.pw, ru.pwAt, typeof TIMUR_HASH!=='undefined' && id==='timur' ? TIMUR_HASH : null)
              > pwRank(lu.pw, lu.pwAt, typeof TIMUR_HASH!=='undefined' && id==='timur' ? TIMUR_HASH : null)){
      lu.pw = ru.pw; if(ru.pwAt) lu.pwAt = ru.pwAt;
    }
  });
  if(remote.adminPw && pwRank(remote.adminPw, remote.adminPwAt, DEFAULT_ADMIN_HASH) > pwRank(local.adminPw, local.adminPwAt, DEFAULT_ADMIN_HASH)){
    out.adminPw = remote.adminPw; if(remote.adminPwAt) out.adminPwAt = remote.adminPwAt;
  }
  /* admin settings (switched-off grades, reward rules): the newer edit wins */
  const ls = local.settings, rs = remote.settings;
  if(rs && (!ls || (rs.updatedAt||0) > (ls.updatedAt||0))) out.settings = JSON.parse(JSON.stringify(rs));
  return out;
}

/* ---------- transport ---------- */
async function cloudRequest(method, extra){
  const c = cloudCfg();
  const url = `${c.url.replace(/\/+$/,'')}/rest/v1/${CLOUD_TABLE}` + (extra||'');
  const headers = {
    'apikey': c.key,
    'Authorization': 'Bearer ' + c.key,
    'Content-Type': 'application/json',
    'Prefer': 'resolution=merge-duplicates,return=representation'
  };
  return fetch(url, {method, headers, body: extra && extra.__body});
}
async function cloudPull(){
  const c = cloudCfg(); if(!cloudOn()) return null;
  if(c.provider==='php'){                               // own server (sync.php)
    const r = await fetch(phpUrl(c), {headers:{'X-Secret':c.secret}, cache:'no-store'});
    if(!r.ok) throw new Error('HTTP '+r.status);
    const o = await r.json();
    if(!o || o.empty || !o.payload) return null;
    return { root: await decryptPayload(o.payload, c.pass || c.secret), at: o.updated_at };
  }
  const r = await fetch(`${c.url.replace(/\/+$/,'')}/rest/v1/${CLOUD_TABLE}?id=eq.${encodeURIComponent(c.row)}&select=payload,updated_at`,
    {headers:{apikey:c.key, Authorization:'Bearer '+c.key}, cache:'no-store'});
  if(!r.ok) throw new Error('HTTP '+r.status);
  const rows = await r.json();
  if(!rows.length) return null;
  return { root: await decryptPayload(rows[0].payload, c.pass || c.key), at: rows[0].updated_at };
}
async function cloudPush(root){
  const c = cloudCfg(); if(!cloudOn()) return;
  if(c.provider==='php'){                               // own server (sync.php)
    const payload = await encryptPayload(root, c.pass || c.secret);
    const r = await fetch(phpUrl(c), {method:'POST',
      headers:{'X-Secret':c.secret, 'Content-Type':'application/json'},
      body: JSON.stringify({payload, updated_at:new Date().toISOString()})});
    if(!r.ok) throw new Error('HTTP '+r.status+' '+(await r.text()).slice(0,120));
    return;
  }
  const payload = await encryptPayload(root, c.pass || c.key);
  const r = await fetch(`${c.url.replace(/\/+$/,'')}/rest/v1/${CLOUD_TABLE}`, {
    method:'POST',
    headers:{apikey:c.key, Authorization:'Bearer '+c.key, 'Content-Type':'application/json',
             Prefer:'resolution=merge-duplicates'},
    body: JSON.stringify({id:c.row, payload, updated_at:new Date().toISOString()})
  });
  if(!r.ok) throw new Error('HTTP '+r.status+' '+(await r.text()).slice(0,120));
}
/* pull → merge → push, so two devices can never overwrite each other */
async function cloudSync(reason){
  if(!cloudOn() || CLOUD_BUSY) return;
  CLOUD_BUSY = true; CLOUD_STATE='sync'; updateCloudBadge();
  try{
    let remote = null;
    try { remote = await cloudPull(); }
    catch(e){ if(!/HTTP 40[0-9]/.test(String(e.message))) throw e; }   // empty/blocked read must not stop the upload
    if(remote && remote.root && remote.root.users){
      const merged = mergeRoot(ROOT, remote.root);
      ROOT = merged;
      if(!ROOT.users[ROOT.activeUser]) ROOT.activeUser = Object.keys(ROOT.users)[0];
      S = userData(ROOT.activeUser);
      save();
    }
    await cloudPush(ROOT);
    CLOUD_LAST = Date.now(); CLOUD_DIRTY = false;
    CLOUD_STATE='ok'; CLOUD_MSG = new Date().toLocaleTimeString('de-DE');
    if(typeof rerender==='function' && VIEW && VIEW.name==='admin' && ATAB==='cloud') renderAdmin();
    else updateChip();
  }catch(e){
    CLOUD_STATE='err'; CLOUD_MSG = String(e.message||e).slice(0,120);
  }finally{
    CLOUD_BUSY = false; updateCloudBadge();
  }
}
function cloudTouch(){ CLOUD_DIRTY = true; }
function updateCloudBadge(){
  const el = document.getElementById('cloudBadge');
  if(!el) return;
  if(!cloudOn()){ el.style.display='none'; return; }
  el.style.display='';
  el.className = 'cloud-badge ' + (CLOUD_STATE||'');
  el.textContent = CLOUD_STATE==='sync' ? '☁️ …' : CLOUD_STATE==='ok' ? '☁️ ✓ '+t('syncOk') : CLOUD_STATE==='err' ? '☁️ ! '+t('syncErr') : '☁️';
  el.onclick = ()=>cloudSync('manual');
  el.title = CLOUD_STATE==='err' ? CLOUD_MSG : (CLOUD_MSG ? t('lastSync')+': '+CLOUD_MSG : '');
}
/* background: sync when something changed, and when the tab becomes visible again */
setInterval(()=>{ if(CLOUD_DIRTY) cloudSync('auto'); }, 20000);
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='visible') cloudSync('focus'); });
window.addEventListener('online', ()=>cloudSync('online'));
/* on every start: fetch what other devices saved, so the newest progress shows at once */
setTimeout(()=>{ if(typeof ROOT!=='undefined' && ROOT) cloudSync('start').then(()=>{ try{ if(VIEW && (VIEW.name==='home'||VIEW.name==='rewards')) rerender(); }catch(e){} }); }, 1200);
