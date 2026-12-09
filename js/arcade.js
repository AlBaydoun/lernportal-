/* ============ ARCADE: the reward hall ============
   Opens only after a good learning day (rules in Admin → Spielhalle). Play time is limited per day.
   - hub: a 3D galaxy – TIMUR is the nucleus, family and friends orbit it (drag to turn)
   - five original mini games on one small canvas engine
   Loaded before app.js; everything here runs only when called. */
(function(){
Object.assign(I18N, {
  nav_arcade:{de:'Spielhalle',ru:'Игры',en:'Arcade'},
  arc_title:{de:'Timurs Spielhalle',ru:'Игровой зал Тимура',en:"Timur's arcade"},
  arc_sub:{de:'Erst lernen, dann zocken: Die Halle öffnet nach einem guten Lerntag.',ru:'Сначала учёба, потом игра: зал открывается после хорошего учебного дня.',en:'Learn first, then play: the hall opens after a good learning day.'},
  arc_lockedT:{de:'Heute noch gesperrt',ru:'Сегодня пока закрыто',en:'Still locked today'},
  arc_how:{de:'So öffnest du die Spielhalle heute:',ru:'Как открыть зал сегодня:',en:'How to open the arcade today:'},
  arc_c_mission:{de:'Tagesmission schaffen',ru:'Выполнить миссию дня',en:'Finish the daily mission'},
  arc_c_tests:{de:'Tests heute: mindestens {n}',ru:'Тестов сегодня: минимум {n}',en:'Tests today: at least {n}'},
  arc_c_avg:{de:'Tagesschnitt: mindestens {n} %',ru:'Средний результат дня: минимум {n} %',en:"Today's average: at least {n} %"},
  arc_open:{de:'Geöffnet!',ru:'Открыто!',en:'Open!'},
  arc_timeLeft:{de:'Spielzeit heute',ru:'Время игры сегодня',en:'Play time today'},
  arc_usedUp:{de:'Für heute ausgespielt – morgen wieder!',ru:'На сегодня всё – завтра снова!',en:'All played out for today – back tomorrow!'},
  arc_bonus:{de:'inkl. Bonus für Top-Ergebnisse',ru:'включая бонус за отличные результаты',en:'incl. bonus for top results'},
  arc_gift:{de:'Geschenk von Papa',ru:'подарок от папы',en:'a gift from Dad'},
  arc_play:{de:'Spielen',ru:'Играть',en:'Play'},
  arc_best:{de:'Rekord',ru:'Рекорд',en:'Best'},
  arc_over:{de:'Game over',ru:'Игра окончена',en:'Game over'},
  arc_timeUp:{de:'Spielzeit für heute ist um',ru:'Время игры на сегодня вышло',en:"Today's play time is over"},
  arc_again:{de:'Nochmal',ru:'Ещё раз',en:'Again'},
  arc_back:{de:'Zur Halle',ru:'В зал',en:'Back to the hall'},
  arc_new:{de:'Neuer Rekord!',ru:'Новый рекорд!',en:'New record!'},
  arc_points:{de:'Punkte',ru:'очков',en:'points'},
  arc_galaxy:{de:'Timurs Galaxie',ru:'Галактика Тимура',en:"Timur's galaxy"},
  arc_drag:{de:'Ziehen zum Drehen',ru:'Тяни, чтобы вращать',en:'Drag to turn'},
  arc_typing:{de:'Immer offen – und macht dich schneller als alle anderen.',ru:'Открыто всегда – и делает тебя быстрее всех.',en:'Always open – and makes you faster than everyone.'},
  arc_level:{de:'Level',ru:'Уровень',en:'Level'},
  arc_passed:{de:'überholt!',ru:'обогнал!',en:'overtaken!'},
  arc_hello:{de:'Gruß von',ru:'Привет от',en:'Hello from'},
  arc_missed:{de:'Verpasst!',ru:'Мимо!',en:'Missed!'},
  arc_tapStart:{de:'Tippen zum Start',ru:'Нажми для старта',en:'Tap to start'},
  g_bricks:{de:'Namensbrecher',ru:'Ломатель имён',en:'Name Breaker'},
  g_bricks_s:{de:'Zerschmettere die Namen aus Steinen',ru:'Разбей имена из кирпичей',en:'Smash the names built of bricks'},
  g_race:{de:'Turbo-Timur',ru:'Турбо-Тимур',en:'Turbo Timur'},
  g_race_s:{de:'Überhole alle auf der Neon-Piste',ru:'Обгони всех на неоновой трассе',en:'Overtake everyone on the neon track'},
  g_sky:{de:'Himmelsflitzer',ru:'Небесный ас',en:'Sky Dasher'},
  g_sky_s:{de:'Flieg, weich aus, sammle Kräfte',ru:'Лети, уклоняйся, собирай силы',en:'Fly, dodge, collect powers'},
  g_hunt:{de:'Kometenjagd',ru:'Охота на кометы',en:'Comet Hunt'},
  g_hunt_s:{de:'Triff die Kometen, bevor sie weg sind',ru:'Попади в кометы, пока не улетели',en:'Hit the comets before they are gone'},
  g_blocks:{de:'Kristallturm',ru:'Хрустальная башня',en:'Crystal Tower'},
  g_blocks_s:{de:'Stapeln, drehen, Reihen sprengen',ru:'Складывай, крути, взрывай ряды',en:'Stack, turn, blast the rows'},
  g_slice:{de:'Smoothie-Sturm',ru:'Смузи-шторм',en:'Smoothie Storm'},
  g_slice_s:{de:'Obst wegwischen, Mixer füllen – Finger weg vom Kaktus!',ru:'Режь фрукты взмахом, наполняй блендер – не трогай кактус!',en:'Swipe the fruit, fill the blender – keep off the cactus!'},
  arc_combo:{de:'Combo ×{n}!',ru:'Комбо ×{n}!',en:'Combo ×{n}!'},
  arc_smoothie:{de:'Smoothie fertig!',ru:'Смузи готов!',en:'Smoothie ready!'},
  arc_ouch:{de:'Autsch, Kaktus!',ru:'Ай, кактус!',en:'Ouch, cactus!'},
  arc_sliceHint:{de:'Wisch mit dem Finger durchs Obst!',ru:'Проведи пальцем по фруктам!',en:'Swipe your finger through the fruit!'},
  arc_sliceHint2:{de:'Füll den Mixer nach Rezept – 🌵 nicht treffen',ru:'Наполни блендер по рецепту – 🌵 не трогай',en:'Fill the blender by the recipe – don’t hit 🌵'},
});

const FAMILY = ['Mila','Ali','Marina'];
const FRIENDS = ['Hussein','Wael','Bilal','Adam','Amir','Isla','Juliana','Jamile','Ira','Ola','Arina','Eva','Nadya','Vitali','Lusha'];
const CREW = FAMILY.concat(FRIENDS);
const COLORS = ['#ff4d8d','#19c3f0','#ffc93c','#2fd19a','#6d5cff','#ff8a3d','#e85fd0'];
const W = 480, H = 640;
if(typeof CanvasRenderingContext2D!=='undefined' && !CanvasRenderingContext2D.prototype.roundRect){
  CanvasRenderingContext2D.prototype.roundRect = function(x,y,w,h,r){ r = Math.min(r, w/2, h/2); this.moveTo(x+r,y); this.arcTo(x+w,y,x+w,y+h,r); this.arcTo(x+w,y+h,x,y+h,r); this.arcTo(x,y+h,x,y,r); this.arcTo(x,y,x+w,y,r); this.closePath(); };
}
const rnd = (a,b)=>a+Math.random()*(b-a), rndi = (a,b)=>Math.floor(rnd(a,b+1)), clamp = (v,a,b)=>Math.max(a,Math.min(b,v));
const one = a=>a[Math.floor(Math.random()*a.length)];

/* ---------- rules + daily play time ---------- */
function arcadeCfg(){
  const s = settings(); if(!s.arcade) s.arcade = {};
  const a = s.arcade;
  if(a.enabled===undefined) a.enabled = true;
  if(a.needMission===undefined) a.needMission = true;
  if(a.minTests===undefined) a.minTests = 1;
  if(a.minAvg===undefined) a.minAvg = 70;
  if(a.minutes===undefined) a.minutes = 20;
  if(a.bonusAt===undefined) a.bonusAt = 90;
  if(a.bonusMin===undefined) a.bonusMin = 10;
  return a;
}
function arcadeData(){ if(!S.arcade) S.arcade = {}; if(!S.arcade.days) S.arcade.days = {}; if(!S.arcade.best) S.arcade.best = {}; return S.arcade; }
function arcadeDay(){
  const d = arcadeData().days, k = todayKey();
  if(!d[k]){ d[k] = {used:0, gift:0}; Object.keys(d).sort().slice(0,-14).forEach(x=>delete d[x]); }
  return d[k];
}
function arcadeState(){
  const c = arcadeCfg(), d = arcadeDay();
  const m = missionToday();
  const res = S.results.filter(r=>resultDay(r)===todayKey());
  const avg = res.length ? Math.round(res.reduce((s,r)=>s+r.pct,0)/res.length) : 0;
  const checks = [];
  if(c.needMission && m) checks.push({ok:!!m.paid, label:t('arc_c_mission'), now:[m.done.l,m.done.w,m.done.t].filter(Boolean).length+' / 3'});
  if(c.minTests>0) checks.push({ok:res.length>=c.minTests, label:t('arc_c_tests').replace('{n}',c.minTests), now:res.length+' / '+c.minTests});
  if(c.minAvg>0) checks.push({ok:res.length>0 && avg>=c.minAvg, label:t('arc_c_avg').replace('{n}',c.minAvg), now:res.length ? avg+' %' : '–'});
  const earned = checks.every(x=>x.ok);
  const bonus = earned && res.length>0 && avg>=c.bonusAt ? c.bonusMin : 0;
  const budget = ((earned ? c.minutes + bonus : 0) + (d.gift||0))*60;
  const left = Math.max(0, budget - (d.used||0));
  return {enabled:c.enabled, open:c.enabled && left>0, earned, checks, budget, left, bonus, gift:d.gift||0, used:d.used||0};
}
function fmtClock(s){ s = Math.max(0, Math.ceil(s)); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); }

/* ---------- hub ---------- */
const GAME_ORDER = ['slice','bricks','race','sky','hunt','blocks'];
const GAME_ART = {slice:['🍉','#ff6b6b','#ff9f1c'], bricks:['🧱','#ff4d8d','#6d5cff'], race:['🏎️','#ff8a3d','#e11d48'], sky:['✈️','#19c3f0','#4338ca'], hunt:['☄️','#1e2a78','#7c3aed'], blocks:['💎','#0d9488','#2fd19a']};
function renderArcade(){
  const st = arcadeState(), best = arcadeData().best;
  let status;
  if(st.open){
    status = `<div class="arc-status open"><span class="arc-big">🕹️ ${fmtClock(st.left)}</span>
      <div><b>${t('arc_timeLeft')}</b><small>${st.bonus?t('arc_bonus'):''}${st.bonus&&st.gift?' · ':''}${st.gift?'+'+st.gift+' '+t('min')+' '+t('arc_gift'):''}</small></div></div>`;
  } else if(st.budget>0){
    status = `<div class="arc-status done"><span class="arc-big">🌙</span><div><b>${t('arc_usedUp')}</b></div></div>`;
  } else {
    status = `<div class="arc-status locked"><span class="arc-big">🔒</span><div><b>${t('arc_lockedT')}</b><small>${t('arc_how')}</small>
      <ul class="arc-checks">${st.checks.map(c=>`<li class="${c.ok?'ok':''}"><i>${c.ok?'✓':''}</i><span>${c.label}</span><em>${c.now}</em></li>`).join('')}</ul></div></div>`;
  }
  return `<div class="arcade">
    <div class="learn-head"><div><h1 class="page-title">${t('arc_title')}</h1><p class="sec-sub" style="margin:4px 0 0">${t('arc_sub')}</p></div></div>
    <section class="arc-world"><canvas id="arcWorld" aria-label="${t('arc_galaxy')}"></canvas>
      <span class="arc-world-cap">✨ ${t('arc_galaxy')} · ${t('arc_drag')}</span></section>
    ${status}
    <section class="cabs">${GAME_ORDER.map((id,i)=>{ const a = GAME_ART[id];
      return `<button class="cab ${st.open?'':'off'}" style="--a:${a[1]};--b:${a[2]};--i:${i}" onclick="arcadeStart('${id}')" ${st.open?'':'aria-disabled="true"'}>
        <span class="cab-ico" aria-hidden="true">${a[0]}</span>
        <b>${t('g_'+id)}</b><small>${t('g_'+id+'_s')}</small>
        <span class="cab-foot"><em>🏆 ${best[id]||0}</em><i>${st.open ? '▶ '+t('arc_play') : '🔒'}</i></span></button>`; }).join('')}
      ${typeof openTyping==='function' ? `<button class="cab cab-type" style="--a:#111634;--b:#3b2fb3;--i:5" onclick="openTyping()">
        <span class="cab-ico" aria-hidden="true">⌨️</span><b>${t('typingWorld')}</b><small>${t('arc_typing')}</small>
        <span class="cab-foot"><em>⚡ ${typingBestWpm()} WPM</em><i>▶ ${t('arc_play')}</i></span></button>` : ''}
      ${typeof openWordGames==='function' && WORDBANK.length ? `<button class="cab cab-wg" style="--a:#7c2d92;--b:#f59e0b;--i:6" onclick="openWordGames()">
        <span class="cab-ico" aria-hidden="true">🧩</span><b>${t('wg_title')}</b><small>${t('wg_arcSub')}</small>
        <span class="cab-foot"><em>🔓 ${t('wg_always')}</em><i>▶ ${t('arc_play')}</i></span></button>` : ''}
    </section></div>`;
}

/* the galaxy: real 3D points, projected by hand */
let WORLD = null;
function arcadeMount(){
  const cv = document.getElementById('arcWorld'); if(!cv) return;
  if(WORLD) cancelAnimationFrame(WORLD.raf);
  const ctx = cv.getContext('2d');
  const o = WORLD = {cv, ctx, ry:0.4, rx:-0.32, t:0, last:performance.now(), drag:null, auto:reducedMotion()?0:0.22};
  const rings = [{r:112, tilt:0.42, sp:0.55, names:FAMILY, fam:true}, {r:182, tilt:-0.34, sp:-0.3, names:FRIENDS.slice(0,7)}, {r:246, tilt:0.6, sp:0.2, names:FRIENDS.slice(7)}];
  const stars = []; for(let i=0;i<110;i++){ const a = rnd(0,6.283), b = rnd(-1.2,1.2), r = rnd(300,560); stars.push([Math.cos(a)*Math.cos(b)*r, Math.sin(b)*r, Math.sin(a)*Math.cos(b)*r, rnd(.6,1.8)]); }
  function size(){ const dpr = Math.min(2, devicePixelRatio||1), r = cv.getBoundingClientRect(); o.w = r.width; o.h = r.height; cv.width = r.width*dpr; cv.height = r.height*dpr; ctx.setTransform(dpr,0,0,dpr,0,0); }
  size();
  cv.onpointerdown = e=>{ o.drag = {x:e.clientX, y:e.clientY}; cv.setPointerCapture(e.pointerId); };
  cv.onpointermove = e=>{ if(!o.drag) return; o.ry += (e.clientX-o.drag.x)*0.008; o.rx = clamp(o.rx+(e.clientY-o.drag.y)*0.005, -1, 0.35); o.drag = {x:e.clientX, y:e.clientY}; };
  cv.onpointerup = cv.onpointercancel = ()=>{ o.drag = null; };
  function proj(x,y,z){
    const cy = Math.cos(o.ry), sy = Math.sin(o.ry); let X = x*cy - z*sy, Z = x*sy + z*cy;
    const cx = Math.cos(o.rx), sx = Math.sin(o.rx); const Y = y*cx - Z*sx; Z = y*sx + Z*cx;
    const s = 560/(560+Z); return [o.w/2 + X*s*o.k, o.h/2 + Y*s*o.k, Z, s];
  }
  function ringPoint(rg, ang){ const x = Math.cos(ang)*rg.r, z0 = Math.sin(ang)*rg.r; return [x, -z0*Math.sin(rg.tilt), z0*Math.cos(rg.tilt)]; }
  function frame(now){
    if(!cv.isConnected){ WORLD = null; return; }
    const dt = Math.min(.05, (now-o.last)/1000); o.last = now; o.t += dt;
    if(Math.abs(cv.getBoundingClientRect().width-o.w)>2) size();
    if(!o.drag) o.ry += o.auto*dt;
    o.k = Math.min(1, o.w/560, o.h/330);
    ctx.clearRect(0,0,o.w,o.h);
    for(const s of stars){ const p = proj(s[0],s[1],s[2]); if(p[3]<=0) continue; ctx.globalAlpha = clamp(.25+p[3]*.5,0,1); ctx.fillStyle = '#fff'; ctx.fillRect(p[0],p[1],s[3]*p[3],s[3]*p[3]); }
    ctx.globalAlpha = 1;
    const items = [{z:0, core:true}];
    rings.forEach((rg,ri)=>{
      ctx.beginPath();
      for(let i=0;i<=72;i++){ const q = ringPoint(rg, i/72*6.2832), p = proj(q[0],q[1],q[2]); if(i) ctx.lineTo(p[0],p[1]); else ctx.moveTo(p[0],p[1]); }
      ctx.strokeStyle = rg.fam ? 'rgba(255,201,60,.55)' : 'rgba(160,170,255,.3)'; ctx.lineWidth = rg.fam ? 1.6 : 1; ctx.stroke();
      rg.names.forEach((n,i)=>{ const q = ringPoint(rg, o.t*rg.sp + i/rg.names.length*6.2832), p = proj(q[0],q[1],q[2]); items.push({z:p[2], p, n, fam:rg.fam, c:COLORS[(i+ri*2)%COLORS.length]}); });
    });
    items.sort((a,b)=>b.z-a.z);
    for(const it of items){
      if(it.core){
        const R = 50*o.k, cx = o.w/2, cy = o.h/2;
        const g = ctx.createRadialGradient(cx,cy,R*.1,cx,cy,R*2.1); g.addColorStop(0,'rgba(255,201,60,.95)'); g.addColorStop(.3,'rgba(255,77,141,.55)'); g.addColorStop(1,'rgba(109,92,255,0)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx,cy,R*2.1,0,6.2832); ctx.fill();
        const g2 = ctx.createRadialGradient(cx-R*.3,cy-R*.35,R*.1,cx,cy,R); g2.addColorStop(0,'#fff3c4'); g2.addColorStop(.5,'#ffc93c'); g2.addColorStop(1,'#ff7a3d');
        ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(cx,cy,R,0,6.2832); ctx.fill();
        ctx.fillStyle = '#161a3a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = `800 ${Math.round(19*o.k)}px Unbounded, Rubik, sans-serif`; ctx.fillText('TIMUR', cx, cy+1);
        continue;
      }
      const s = it.p[3], fs = (it.fam?17:13)*s*Math.max(.8,o.k), far = clamp(1-(it.z+250)/600, .35, 1);
      ctx.font = `${it.fam?800:700} ${fs.toFixed(1)}px Rubik, sans-serif`;
      const tw = ctx.measureText(it.n).width, pw = tw+fs*1.3, ph = fs*1.9, x = it.p[0]-pw/2, y = it.p[1]-ph/2;
      ctx.globalAlpha = far;
      ctx.beginPath(); ctx.roundRect(x,y,pw,ph,ph/2); ctx.fillStyle = it.fam ? it.c : 'rgba(26,31,78,.92)'; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = it.fam ? '#fff' : it.c; ctx.stroke();
      ctx.fillStyle = it.fam ? '#161a3a' : '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(it.n, it.p[0], it.p[1]+fs*.06);
      ctx.globalAlpha = 1;
    }
    o.raf = requestAnimationFrame(frame);
  }
  o.raf = requestAnimationFrame(frame);
}

/* ---------- engine ---------- */
const GAMES = {};
let A = null;
function toast(text, color){ if(A) A.toasts.push({text, color:color||'#fff', t:0}); }
function burst(x, y, color, n){ if(!A) return; for(let i=0;i<(n||10);i++){ const a = rnd(0,6.283), v = rnd(40,220); A.parts.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,life:rnd(.3,.7),c:color}); } }
function arcadeStart(id){
  const st = arcadeState();
  if(!st.open){ sfx('bad'); const el = document.querySelector('.arc-status'); if(el){ el.classList.remove('nudge'); void el.offsetWidth; el.classList.add('nudge'); el.scrollIntoView({block:'center', behavior:reducedMotion()?'auto':'smooth'}); } return; }
  arcadeStop();
  const G = GAMES[id], el = document.createElement('div');
  el.id = 'arcStage';
  el.innerHTML = `<div class="arc-hud"><button class="arc-x" onclick="arcadeQuit()" aria-label="${t('arc_back')}">✕</button><b>${GAME_ART[id][0]} ${t('g_'+id)}</b>
      <span class="arc-score" id="arcScore">0</span><span class="arc-time" id="arcTime"></span></div>
    <div class="arc-wrap"><canvas id="arcCanvas"></canvas><div class="arc-over" id="arcOver" hidden></div></div>
    <div class="arc-pad">${G.pad.map(p=>`<button data-k="${p[0]}" aria-label="${p[0]}">${p[1]}</button>`).join('')}</div>`;
  document.body.appendChild(el); document.body.classList.add('arc-on');
  const cv = el.querySelector('canvas'), dpr = Math.min(2, devicePixelRatio||1);
  cv.width = W*dpr; cv.height = H*dpr;
  const ctx = cv.getContext('2d'); ctx.scale(dpr,dpr);
  A = {id, G, el, cv, ctx, keys:{}, px:W/2, py:H*.8, ptr:false, score:0, over:false, time:0, left:st.left, spent:0, toasts:[], parts:[], shake:0, s:{}};
  const KEYMAP = {ArrowLeft:'left',a:'left',A:'left',ArrowRight:'right',d:'right',D:'right',ArrowUp:'up',w:'up',W:'up',ArrowDown:'down',s:'down',S:'down',' ':'fire',Enter:'fire'};
  A.onKey = e=>{
    if(e.key==='Escape'){ arcadeQuit(); return; }
    const k = KEYMAP[e.key]; if(!k) return; e.preventDefault();
    const down = e.type==='keydown';
    if(down && !A.keys[k] && !A.over && G.key) G.key(A, k);
    A.keys[k] = down;
  };
  addEventListener('keydown', A.onKey); addEventListener('keyup', A.onKey);
  const pos = e=>{ const r = cv.getBoundingClientRect(); A.px = (e.clientX-r.left)/r.width*W; A.py = (e.clientY-r.top)/r.height*H; A.ptr = true; };
  cv.addEventListener('pointermove', e=>{
    if(!G.move){ pos(e); return; }
    const list = e.getCoalescedEvents ? e.getCoalescedEvents() : [];   // every finger sample, so fast swipes stay one line
    for(const ev of (list.length ? list : [e])){ if(!A) return; pos(ev); if(!A.over) G.move(A, A.px, A.py); }
  });
  cv.addEventListener('pointerdown', e=>{
    pos(e); A.down = true;
    if(G.move){ try{ cv.setPointerCapture(e.pointerId); }catch(_){} if(!A.over && G.down) G.down(A, A.px, A.py); }
    if(!A.over && G.tap) G.tap(A, A.px, A.py);
  });
  ['pointerup','pointercancel'].forEach(ev=>cv.addEventListener(ev, ()=>{ if(!A) return; A.down = false; if(!A.over && G.up) G.up(A); }));
  el.querySelectorAll('.arc-pad button').forEach(b=>{
    const k = b.dataset.k;
    b.addEventListener('pointerdown', e=>{ e.preventDefault(); A.ptr = false; if(!A.keys[k] && !A.over && G.key) G.key(A, k); A.keys[k] = true; b.classList.add('on'); });
    ['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev, ()=>{ if(A) A.keys[k] = false; b.classList.remove('on'); }));
  });
  G.init(A);
  A.last = performance.now(); A.raf = requestAnimationFrame(loop);
}
function flushTime(){ if(!A || A.spent<1) return; const n = Math.floor(A.spent); A.spent -= n; arcadeDay().used = (arcadeDay().used||0) + n; save(); }
function loop(now){
  if(!A) return;
  const a = A, dt = Math.min(.034, (now-a.last)/1000); a.last = now;
  if(!a.over){
    a.time += dt; a.G.update(a, dt);
    a.left -= dt; a.spent += dt;
    if(a.spent>=5) flushTime();
    if(a.left<=0 && !a.over) endGame(true);
  }
  const c = a.ctx;
  c.save();
  if(a.shake>0){ a.shake -= dt; c.translate(rnd(-4,4), rnd(-4,4)); }
  a.G.draw(a, c);
  for(const p of a.parts){ p.t += dt; p.x += p.vx*dt; p.y += p.vy*dt; p.vy += 300*dt; c.globalAlpha = clamp(1-p.t/p.life,0,1); c.fillStyle = p.c; c.fillRect(p.x-2,p.y-2,4,4); }
  a.parts = a.parts.filter(p=>p.t<p.life); c.globalAlpha = 1;
  a.toasts.forEach((o,i)=>{ o.t += dt; c.globalAlpha = clamp(1.6-o.t,0,1); c.font = '800 20px Rubik, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.lineWidth = 5; c.strokeStyle = 'rgba(10,12,40,.8)'; c.strokeText(o.text, W/2, 96+i*28-o.t*14); c.fillStyle = o.color; c.fillText(o.text, W/2, 96+i*28-o.t*14); });
  a.toasts = a.toasts.filter(o=>o.t<1.6); c.globalAlpha = 1;
  c.restore();
  a.hudT = (a.hudT||0) + dt;
  if(a.hudT>.2){ a.hudT = 0; const s = document.getElementById('arcScore'), tm = document.getElementById('arcTime'); if(s) s.textContent = a.score; if(tm){ tm.textContent = '⏱ '+fmtClock(a.left); tm.classList.toggle('low', a.left<60); } }
  a.raf = requestAnimationFrame(loop);
}
function recordBest(){ const b = arcadeData().best; if(A.score>(b[A.id]||0)){ b[A.id] = A.score; return true; } return false; }
function endGame(timeUp){
  if(!A || A.over) return;
  A.over = true; flushTime();
  const rec = recordBest(); save();
  sfx(rec ? 'level' : timeUp ? 'win' : 'bad'); if(rec) confettiBurst();
  const canAgain = !timeUp && arcadeState().open;
  const o = document.getElementById('arcOver'); o.hidden = false;
  o.innerHTML = `<div class="arc-card"><div class="celeb-ico">${timeUp?'⏰':rec?'🏆':'🏁'}</div><h3>${timeUp?t('arc_timeUp'):t('arc_over')}</h3>
    <p class="celeb-big">${A.score} ${t('arc_points')}</p><p>${rec ? '🎉 '+t('arc_new') : t('arc_best')+': '+(arcadeData().best[A.id]||0)}</p>
    <div class="wheel-actions">${canAgain?`<button class="btn spin-btn" onclick="arcadeStart('${A.id}')">${t('arc_again')}</button>`:''}
    <button class="btn ghost" onclick="arcadeQuit()">${t('arc_back')}</button></div></div>`;
}
function arcadeStop(){
  if(!A) return;
  cancelAnimationFrame(A.raf); flushTime();
  removeEventListener('keydown', A.onKey); removeEventListener('keyup', A.onKey);
  A.el.remove(); document.body.classList.remove('arc-on'); A = null;
}
function arcadeQuit(){ if(A && !A.over){ flushTime(); recordBest(); save(); } arcadeStop(); if(VIEW.name==='home') renderHome(); }

/* ---------- drawing helpers ---------- */
function bg(c, top, bottom){ const g = c.createLinearGradient(0,0,0,H); g.addColorStop(0,top); g.addColorStop(1,bottom); c.fillStyle = g; c.fillRect(0,0,W,H); }
function label(c, text, x, y, size, color, align){ c.font = `800 ${size}px Rubik, sans-serif`; c.textAlign = align||'center'; c.textBaseline = 'middle'; c.fillStyle = color||'#fff'; c.fillText(text, x, y); }
function hearts(c, n, x, y){ c.font = '18px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; for(let i=0;i<n;i++) c.fillText('❤️', x+i*22, y); }
function gem(c, x, y, w, h, color){
  c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(x+2,y+3,w,h);
  c.fillStyle = color; c.fillRect(x,y,w,h);
  c.fillStyle = 'rgba(255,255,255,.38)'; c.fillRect(x,y,w,Math.max(2,h*.22)); c.fillRect(x,y,Math.max(2,w*.14),h);
  c.fillStyle = 'rgba(0,0,0,.25)'; c.fillRect(x,y+h-Math.max(2,h*.2),w,Math.max(2,h*.2));
}
function floorGrid(c, off){
  c.strokeStyle = 'rgba(120,140,255,.16)'; c.lineWidth = 1; c.beginPath();
  for(let i=-8;i<=8;i++){ c.moveTo(W/2+i*18, 360); c.lineTo(W/2+i*150, H); }
  for(let j=0;j<9;j++){ const p = ((j+(off||0))%9)/9, y = 360+(H-360)*p*p; c.moveTo(0,y); c.lineTo(W,y); }
  c.stroke();
}

/* ============ 1 · Namensbrecher: the walls spell the family's names ============ */
const FONT = {A:'01110100011000111111100011000110001',B:'11110100011000111110100011000111110',D:'11110100011000110001100011000111110',E:'11111100001000011110100001000011111',
  H:'10001100011000111111100011000110001',I:'11111001000010000100001000010011111',J:'00111000100001000010000101001001100',L:'10000100001000010000100001000011111',
  M:'10001110111010110101100011000110001',N:'10001110011010110011100011000110001',O:'01110100011000110001100011000101110',R:'11110100011000111110101001001010001',
  S:'01111100001000001110000010000111110',T:'11111001000010000100001000010000100',U:'10001100011000110001100011000101110',V:'10001100011000110001100010101000100',
  W:'10001100011000110101101011101110001',Y:'10001100010101000100001000010000100'};
const WALLS = ['TIMUR'].concat(CREW.map(n=>n.toUpperCase()));
function buildWall(s){
  const name = WALLS[(s.level-1)%WALLS.length], cols = name.length*6-1;
  const bw = Math.min(22, Math.floor(448/cols)), bh = Math.max(10, Math.round(bw*.8)), x0 = (W-cols*bw)/2, y0 = 120;
  s.name = name; s.bricks = [];
  name.split('').forEach((ch,li)=>{ const g = FONT[ch] || FONT.O;
    for(let r=0;r<7;r++) for(let q=0;q<5;q++) if(g[r*5+q]==='1') s.bricks.push({x:x0+(li*6+q)*bw, y:y0+r*bh, w:bw-1, h:bh-1, c:COLORS[li%COLORS.length]}); });
  s.ball = {x:W/2, y:560, vx:0, vy:0, stuck:true}; s.speed = 300+s.level*18;
}
GAMES.bricks = {
  pad:[['left','◀'],['fire','●'],['right','▶']],
  init(a){ a.s = {level:1, lives:3, pad:W/2, pw:92}; buildWall(a.s); toast(t('arc_level')+' 1 · '+a.s.name, '#ffc93c'); },
  launch(a){ const s = a.s; if(s.ball.stuck){ s.ball.stuck = false; const an = rnd(-.5,.5); s.ball.vx = Math.sin(an)*s.speed; s.ball.vy = -Math.cos(an)*s.speed; sfx('tap'); } },
  key(a,k){ if(k==='fire' || k==='up') this.launch(a); },
  tap(a){ this.launch(a); },
  update(a,dt){
    const s = a.s, b = s.ball;
    if(a.keys.left){ s.pad -= 420*dt; a.ptr = false; } if(a.keys.right){ s.pad += 420*dt; a.ptr = false; }
    if(a.ptr) s.pad += (a.px-s.pad)*Math.min(1,dt*18);
    s.pad = clamp(s.pad, s.pw/2, W-s.pw/2);
    if(b.stuck){ b.x = s.pad; b.y = 578; return; }
    const steps = Math.ceil(s.speed*dt/4);
    for(let i=0;i<steps;i++){
      b.x += b.vx*dt/steps; b.y += b.vy*dt/steps;
      if(b.x<7){ b.x = 7; b.vx = Math.abs(b.vx); } if(b.x>W-7){ b.x = W-7; b.vx = -Math.abs(b.vx); }
      if(b.y<70){ b.y = 70; b.vy = Math.abs(b.vy); }
      if(b.vy>0 && b.y>583 && b.y<600 && Math.abs(b.x-s.pad)<s.pw/2+6){
        const an = clamp((b.x-s.pad)/(s.pw/2),-1,1)*1.05; b.vx = Math.sin(an)*s.speed; b.vy = -Math.cos(an)*s.speed; b.y = 583; sfx('tick');
      }
      for(let j=0;j<s.bricks.length;j++){ const k = s.bricks[j];
        if(b.x+6>k.x && b.x-6<k.x+k.w && b.y+6>k.y && b.y-6<k.y+k.h){
          const ox = Math.min(b.x+6-k.x, k.x+k.w-(b.x-6)), oy = Math.min(b.y+6-k.y, k.y+k.h-(b.y-6));
          if(ox<oy) b.vx = -b.vx; else b.vy = -b.vy;
          s.bricks.splice(j,1); a.score += 10; burst(k.x+k.w/2, k.y+k.h/2, k.c, 6); sfx('tick'); break;
        } }
      if(b.y>H+10){ s.lives--; sfx('bad'); a.shake = .25; if(s.lives<=0){ endGame(false); return; } s.ball = {x:s.pad,y:578,vx:0,vy:0,stuck:true}; return; }
      if(!s.bricks.length){ a.score += 100*s.level; s.level++; sfx('win'); buildWall(s); toast(t('arc_level')+' '+s.level+' · '+s.name, '#ffc93c'); return; }
    }
  },
  draw(a,c){
    const s = a.s; bg(c,'#141a4a','#2a1150'); floorGrid(c, 0);
    label(c, t('arc_level')+' '+s.level+' · '+s.name, W/2, 44, 18, '#ffc93c'); hearts(c, s.lives, 14, 44);
    for(const k of s.bricks) gem(c, k.x, k.y, k.w, k.h, k.c);
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(s.pad-s.pw/2+3, 593, s.pw, 14, 7); c.fill();
    const g = c.createLinearGradient(0,588,0,602); g.addColorStop(0,'#fff'); g.addColorStop(1,'#19c3f0'); c.fillStyle = g; c.beginPath(); c.roundRect(s.pad-s.pw/2, 588, s.pw, 14, 7); c.fill();
    const b = s.ball, bgd = c.createRadialGradient(b.x-2,b.y-2,1,b.x,b.y,7); bgd.addColorStop(0,'#fff'); bgd.addColorStop(1,'#ffc93c'); c.fillStyle = bgd; c.beginPath(); c.arc(b.x,b.y,7,0,6.2832); c.fill();
    if(b.stuck && a.time%1<.6) label(c, t('arc_tapStart'), W/2, 480, 16, 'rgba(255,255,255,.8)');
  }
};

/* ============ 2 · Turbo-Timur: a road that runs into the screen ============ */
const HZ = 250, K = 30;
function curveAt(p){ return clamp(Math.sin(p*.0042)*.9 + Math.sin(p*.0013+1.3)*.6, -1, 1); }
function drawCar(c, x, y, s, color, name){
  const w = 62*s, h = 40*s;
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.ellipse(x, y+2*s, w*.56, 7*s, 0, 0, 6.2832); c.fill();
  c.fillStyle = '#12142e'; c.fillRect(x-w/2-3*s, y-12*s, 9*s, 14*s); c.fillRect(x+w/2-6*s, y-12*s, 9*s, 14*s);
  c.fillStyle = color; c.beginPath(); c.roundRect(x-w/2, y-h*.62, w, h*.62, 7*s); c.fill();
  c.beginPath(); c.roundRect(x-w*.34, y-h, w*.68, h*.5, 7*s); c.fill();
  c.fillStyle = 'rgba(190,235,255,.9)'; c.beginPath(); c.roundRect(x-w*.27, y-h*.92, w*.54, h*.28, 4*s); c.fill();
  c.fillStyle = '#ff3355'; c.fillRect(x-w/2+3*s, y-h*.46, 10*s, 5*s); c.fillRect(x+w/2-13*s, y-h*.46, 10*s, 5*s);
  if(name && s>.22){ c.font = `800 ${Math.max(9,13*s)}px Rubik, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
    const tw = c.measureText(name).width+10*s; c.fillStyle = 'rgba(16,18,50,.85)'; c.beginPath(); c.roundRect(x-tw/2, y-h-20*s, tw, 16*s+2, 6*s); c.fill(); c.fillStyle = '#fff'; c.fillText(name, x, y-h-12*s+1); }
}
GAMES.race = {
  pad:[['left','◀'],['down','■'],['right','▶']],
  init(a){ a.s = {pos:0, speed:0, x:0, cars:[], signs:[], shields:3, next:120, nextSign:60, passed:0, flash:0, names:CREW.slice().sort(()=>Math.random()-.5), ni:0}; },
  update(a,dt){
    const s = a.s, dz_p = K/((560-HZ)/(H-HZ));
    const max = Math.abs(s.x)>1.05 ? 90 : 270+Math.min(90, s.pos/400);
    s.speed += ((a.keys.down ? 40 : max)-s.speed)*Math.min(1, dt*(s.speed>max?3:.9));
    let steer = (a.keys.right?1:0)-(a.keys.left?1:0);
    if(a.keys.left || a.keys.right) a.ptr = false;
    if(a.ptr) steer = clamp((a.px-W/2)/110, -1, 1);
    const cv = curveAt(s.pos);
    s.x = clamp(s.x + steer*1.7*dt - cv*(s.speed/270)*.75*dt, -1.5, 1.5);
    s.pos += s.speed*dt;
    if(s.pos>s.next){ s.next = s.pos + rnd(70,150) - Math.min(40, s.pos/500); s.cars.push({d:s.pos+590, lane:one([-.62,0,.62]), v:rnd(90,150), c:one(COLORS), n:s.names[s.ni++%s.names.length]}); }
    if(s.pos>s.nextSign){ s.nextSign = s.pos+rnd(160,260); s.signs.push({d:s.pos+590, side:one([-1,1]), n:one(['TIMUR'].concat(FAMILY)).toUpperCase()}); }
    for(const k of s.cars){
      k.d += k.v*dt; const dz = k.d-s.pos;
      if(!k.hit && Math.abs(dz-dz_p)<5 && Math.abs(k.lane-s.x*.8)<.27){
        k.hit = true; s.speed = 50; s.shields--; s.flash = .4; a.shake = .35; sfx('boom'); burst(W/2, 540, '#ff8a3d', 18);
        if(s.shields<=0){ endGame(false); return; }
      }
      if(!k.hit && !k.done && dz<dz_p-7){ k.done = true; s.passed++; toast(k.n+' '+t('arc_passed'), '#2fd19a'); sfx('coin'); }
    }
    s.cars = s.cars.filter(k=>k.d-s.pos>K/1.25 && !k.hit); s.signs = s.signs.filter(k=>k.d-s.pos>K/1.25);
    s.flash = Math.max(0, s.flash-dt);
    a.score = Math.floor(s.pos/10) + s.passed*50;
  },
  draw(a,c){
    const s = a.s, cv = curveAt(s.pos);
    const sky = c.createLinearGradient(0,0,0,HZ); sky.addColorStop(0,'#1b1464'); sky.addColorStop(.6,'#7b2a8f'); sky.addColorStop(1,'#ff7a59'); c.fillStyle = sky; c.fillRect(0,0,W,HZ);
    const sx = W/2 - cv*60; c.fillStyle = '#ffd36b'; c.beginPath(); c.arc(sx, HZ-34, 46, 0, 6.2832); c.fill();
    c.fillStyle = '#2a1257'; c.beginPath(); c.moveTo(0,HZ);
    for(let i=0;i<=12;i++){ const x = i*40 - ((cv*90+s.pos*.02)%40+40)%40; c.lineTo(x, HZ-18-((i*37)%29)); c.lineTo(x+20, HZ-6); } c.lineTo(W,HZ); c.fill();
    const center = p => W/2 + cv*(1-p)*(1-p)*230 - s.x*300*p*.8;
    for(let y=HZ; y<H; y+=2){
      const p = (y-HZ)/(H-HZ)+.0001, d = s.pos + K/p, band = Math.floor(d/9)%2, cx = center(p), rw = 300*p;
      c.fillStyle = band ? '#0d6b4f' : '#0f7d5c'; c.fillRect(0,y,W,2);
      c.fillStyle = band ? '#ff4d8d' : '#fff'; c.fillRect(cx-rw*1.08,y,rw*2.16,2);
      c.fillStyle = band ? '#3a3f66' : '#343960'; c.fillRect(cx-rw,y,rw*2,2);
      if(band){ c.fillStyle = '#ffe9a8'; c.fillRect(cx-rw*.34-rw*.015,y,rw*.03,2); c.fillRect(cx+rw*.34-rw*.015,y,rw*.03,2); }
    }
    const objs = s.cars.map(k=>({k, car:true})).concat(s.signs.map(k=>({k}))).sort((u,v)=>v.k.d-u.k.d);
    for(const o of objs){
      const p = K/(o.k.d-s.pos); if(p<.045 || p>1.3) continue;
      const y = HZ+(H-HZ)*p, cx = center(p);
      if(o.car) drawCar(c, cx+o.k.lane*300*p, y, p, o.k.c, o.k.n);
      else { const x = cx+o.k.side*300*p*1.45, w = 110*p, h = 46*p; c.fillStyle = '#c9cdf0'; c.fillRect(x-3*p, y-90*p, 6*p, 90*p);
        c.fillStyle = '#161a3a'; c.beginPath(); c.roundRect(x-w/2, y-90*p-h, w, h, 8*p); c.fill(); c.strokeStyle = '#19c3f0'; c.lineWidth = Math.max(1,3*p); c.stroke();
        if(p>.16){ c.font = `800 ${Math.max(7,20*p)}px Unbounded, Rubik, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#ffc93c'; c.fillText(o.k.n, x, y-90*p-h/2+1); } }
    }
    drawCar(c, W/2 + ((a.keys.right?1:0)-(a.keys.left?1:0))*4, 596, 1.25, '#ffc93c', 'TIMUR');
    if(s.flash>0){ c.fillStyle = `rgba(255,60,60,${s.flash})`; c.fillRect(0,0,W,H); }
    c.font = '18px sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; for(let i=0;i<s.shields;i++) c.fillText('🛡️', 14+i*24, 44);
    label(c, Math.round(s.speed)+' km/h', W-14, 44, 16, '#fff', 'right');
  }
};

/* ============ 3 · Himmelsflitzer: fly, dodge, collect the family's powers ============ */
GAMES.sky = {
  pad:[['left','◀'],['right','▶']],
  init(a){ a.s = {x:W/2, y:540, shots:[], foes:[], ebul:[], drops:[], lives:3, shield:0, dbl:0, fireT:0, spawnT:1, inv:0, scroll:0, clouds:[...Array(7)].map(()=>({x:rnd(0,W), y:rnd(0,H), s:rnd(.5,1.4)}))}; },
  hit(a){ const s = a.s; if(s.inv>0) return; if(s.shield>0){ s.shield--; sfx('tick'); } else { s.lives--; sfx('boom'); a.shake = .3; burst(s.x, s.y, '#ff8a3d', 16); } s.inv = 1.3; if(s.lives<=0) endGame(false); },
  update(a,dt){
    const s = a.s, lvl = 1+Math.floor(a.time/22);
    if(a.keys.left){ s.x -= 330*dt; a.ptr = false; } if(a.keys.right){ s.x += 330*dt; a.ptr = false; }
    if(a.ptr){ s.x += (a.px-s.x)*Math.min(1,dt*12); s.y += (clamp(a.py-40,330,590)-s.y)*Math.min(1,dt*10); }
    s.x = clamp(s.x, 24, W-24); s.inv = Math.max(0, s.inv-dt); s.dbl = Math.max(0, s.dbl-dt); s.scroll += dt;
    s.fireT -= dt; if(s.fireT<=0){ s.fireT = .24; if(s.dbl>0){ s.shots.push({x:s.x-12,y:s.y-20},{x:s.x+12,y:s.y-20}); } else s.shots.push({x:s.x,y:s.y-24}); }
    s.spawnT -= dt; if(s.spawnT<=0){ s.spawnT = Math.max(.35, 1.1-lvl*.08); const big = lvl>1 && Math.random()<.2;
      s.foes.push({x:rnd(40,W-40), y:-30, r:big?22:15, hp:big?3:1, v:big?70:rnd(100,150)+lvl*8, ph:rnd(0,6), big, sh:rnd(1,2.5)}); }
    for(const b of s.shots) b.y -= 520*dt; s.shots = s.shots.filter(b=>b.y>-20);
    for(const f of s.foes){
      f.y += f.v*dt; f.x += Math.sin(a.time*2+f.ph)*60*dt;
      if(f.big && lvl>2){ f.sh -= dt; if(f.sh<=0){ f.sh = 2.2; s.ebul.push({x:f.x, y:f.y+f.r, vx:(s.x-f.x)*.35, vy:210}); } }
      for(const b of s.shots){ if(!b.dead && Math.hypot(b.x-f.x,b.y-f.y)<f.r+5){ b.dead = true; f.hp--; if(f.hp<=0){ f.dead = true; a.score += f.big?40:10; burst(f.x,f.y,f.big?'#ff4d8d':'#19c3f0',12); sfx('shot');
        if(Math.random()<.16){ const r = Math.random(); s.drops.push(r<.25?{k:'shield',n:'Mila',c:'#ff4d8d',x:f.x,y:f.y}:r<.5?{k:'dbl',n:'Ali',c:'#19c3f0',x:f.x,y:f.y}:r<.68?{k:'heart',n:'Marina',c:'#ffc93c',x:f.x,y:f.y}:{k:'crew',n:one(FRIENDS),c:'#2fd19a',x:f.x,y:f.y}); } } } }
      if(!f.dead && Math.hypot(f.x-s.x,f.y-s.y)<f.r+16){ f.dead = true; burst(f.x,f.y,'#fff',10); this.hit(a); if(a.over) return; }
    }
    s.shots = s.shots.filter(b=>!b.dead); s.foes = s.foes.filter(f=>!f.dead && f.y<H+40);
    for(const b of s.ebul){ b.x += b.vx*dt; b.y += b.vy*dt; if(Math.hypot(b.x-s.x,b.y-s.y)<16){ b.dead = true; this.hit(a); if(a.over) return; } }
    s.ebul = s.ebul.filter(b=>!b.dead && b.y<H+20);
    for(const d of s.drops){ d.y += 115*dt; if(Math.hypot(d.x-s.x,d.y-s.y)<30){ d.dead = true; sfx('coin');
      if(d.k==='shield'){ s.shield = Math.min(3,s.shield+1); toast('Mila: 🛡️', d.c); } else if(d.k==='dbl'){ s.dbl = 9; toast('Ali: ⚡⚡', d.c); }
      else if(d.k==='heart'){ s.lives = Math.min(5,s.lives+1); toast('Marina: ❤️', d.c); } else { a.score += 100; toast(t('arc_hello')+' '+d.n+'! +100', d.c); } } }
    s.drops = s.drops.filter(d=>!d.dead && d.y<H+30);
    for(const cl of s.clouds){ cl.y += 40*cl.s*dt; if(cl.y>H+40){ cl.y = -40; cl.x = rnd(0,W); } }
  },
  draw(a,c){
    const s = a.s; bg(c,'#0b1a5c','#35a7e8');
    c.strokeStyle = 'rgba(255,255,255,.1)'; c.lineWidth = 1; c.beginPath(); for(let j=0;j<8;j++){ const y = ((j/8+s.scroll*.25)%1)*H; c.moveTo(0,y); c.lineTo(W,y); } c.stroke();
    c.fillStyle = 'rgba(255,255,255,.32)'; for(const cl of s.clouds){ c.beginPath(); c.ellipse(cl.x,cl.y,44*cl.s,16*cl.s,0,0,6.2832); c.ellipse(cl.x+22*cl.s,cl.y-10*cl.s,26*cl.s,14*cl.s,0,0,6.2832); c.fill(); }
    c.fillStyle = '#ffe9a8'; for(const b of s.shots) c.fillRect(b.x-2,b.y-9,4,14);
    c.fillStyle = '#ff4d8d'; for(const b of s.ebul){ c.beginPath(); c.arc(b.x,b.y,5,0,6.2832); c.fill(); }
    for(const f of s.foes){ c.fillStyle = f.big?'#7c2d92':'#2b2f66'; c.beginPath(); c.ellipse(f.x,f.y,f.r*1.3,f.r*.55,0,0,6.2832); c.fill();
      c.fillStyle = f.big?'#ff4d8d':'#19c3f0'; c.beginPath(); c.arc(f.x,f.y-f.r*.25,f.r*.6,Math.PI,0); c.fill(); c.fillStyle = '#ffc93c'; c.fillRect(f.x-f.r,f.y+1,f.r*2,3); }
    for(const d of s.drops){ c.fillStyle = d.c; c.beginPath(); c.roundRect(d.x-30,d.y-12,60,24,12); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 2; c.stroke(); label(c, d.n, d.x, d.y+1, 12, '#161a3a'); }
    if(s.inv<=0 || Math.floor(a.time*14)%2){
      c.save(); c.translate(s.x,s.y);
      c.fillStyle = 'rgba(0,0,0,.25)'; c.beginPath(); c.ellipse(8,26,26,7,0,0,6.2832); c.fill();
      c.fillStyle = '#fff'; c.beginPath(); c.moveTo(0,-28); c.lineTo(8,6); c.lineTo(0,20); c.lineTo(-8,6); c.fill();
      c.fillStyle = '#ffc93c'; c.beginPath(); c.moveTo(0,-6); c.lineTo(34,12); c.lineTo(34,18); c.lineTo(0,10); c.lineTo(-34,18); c.lineTo(-34,12); c.fill();
      c.fillStyle = '#ff4d8d'; c.beginPath(); c.moveTo(0,10); c.lineTo(13,24); c.lineTo(-13,24); c.fill();
      c.fillStyle = '#19c3f0'; c.beginPath(); c.ellipse(0,-10,4,8,0,0,6.2832); c.fill();
      if(s.shield>0){ c.strokeStyle = 'rgba(255,77,141,.9)'; c.lineWidth = 3; c.beginPath(); c.arc(0,0,40,0,6.2832); c.stroke(); }
      c.restore();
    }
    hearts(c, s.lives, 14, 44); if(s.dbl>0) label(c, '⚡ '+Math.ceil(s.dbl), W-14, 44, 16, '#19c3f0', 'right');
  }
};

/* ============ 4 · Kometenjagd: tap the comets, greet the balloons, leave the storm alone ============ */
GAMES.hunt = {
  pad:[],
  init(a){ a.s = {tg:[], lives:5, spawnT:.6, stars:[...Array(60)].map(()=>[rnd(0,W),rnd(0,400),rnd(.6,1.8)])}; },
  tap(a,x,y){
    const s = a.s; let best = null, bd = 1e9;
    for(const g of s.tg){ const d = Math.hypot(g.x-x,g.y-y); if(d<g.r+16 && d<bd){ bd = d; best = g; } }
    sfx('shot'); burst(x,y,'#fff',4);
    if(!best) return;
    best.dead = true;
    if(best.k==='storm'){ s.lives--; a.shake = .3; sfx('boom'); toast('⚡ −1', '#ff4d8d'); if(s.lives<=0) endGame(false); return; }
    if(best.k==='name'){ a.score += 30; toast(t('arc_hello')+' '+best.n+'! +30', best.c); sfx('coin'); burst(best.x,best.y,best.c,14); return; }
    a.score += best.k==='gold' ? 50 : 10; burst(best.x,best.y,best.k==='gold'?'#ffc93c':'#19c3f0',14);
  },
  update(a,dt){
    const s = a.s, lvl = 1+Math.floor(a.time/18);
    s.spawnT -= dt;
    if(s.spawnT<=0){ s.spawnT = Math.max(.4, 1.25-lvl*.09); const r = Math.random(), dir = Math.random()<.5?1:-1;
      if(r<.14) s.tg.push({k:'name', n:one(CREW), c:one(COLORS), x:rnd(60,W-60), y:H+30, vx:rnd(-14,14), vy:-rnd(55,85), r:27});
      else if(r<.26) s.tg.push({k:'storm', x:dir>0?-40:W+40, y:rnd(110,360), vx:dir*rnd(60,100), vy:0, r:26});
      else if(r<.38) s.tg.push({k:'gold', x:dir>0?-20:W+20, y:rnd(90,330), vx:dir*(rnd(250,320)+lvl*10), vy:rnd(-30,30), r:13, ph:rnd(0,6)});
      else s.tg.push({k:'comet', x:dir>0?-20:W+20, y:rnd(90,400), vx:dir*(rnd(110,170)+lvl*12), vy:0, r:19, ph:rnd(0,6)}); }
    for(const g of s.tg){
      g.x += g.vx*dt; g.y += g.vy*dt; if(g.ph!==undefined) g.y += Math.sin(a.time*3+g.ph)*40*dt;
      const out = g.x<-60 || g.x>W+60 || g.y<-60;
      if(out){ g.dead = true; if(g.k==='comet'){ s.lives--; toast(t('arc_missed'), '#ff8a3d'); sfx('bad'); if(s.lives<=0){ endGame(false); return; } } }
    }
    s.tg = s.tg.filter(g=>!g.dead);
  },
  draw(a,c){
    const s = a.s; bg(c,'#060a2e','#3a1d6e');
    for(const st of s.stars){ c.globalAlpha = .4+.5*Math.abs(Math.sin(a.time+st[0])); c.fillStyle = '#fff'; c.fillRect(st[0],st[1],st[2],st[2]); } c.globalAlpha = 1;
    c.fillStyle = '#fff6d1'; c.beginPath(); c.arc(396,96,34,0,6.2832); c.fill(); c.fillStyle = '#0a0f3a'; c.beginPath(); c.arc(410,88,30,0,6.2832); c.fill();
    c.fillStyle = '#17124a'; c.beginPath(); c.moveTo(0,H); for(let i=0;i<=8;i++) c.quadraticCurveTo(i*60+30, 470-((i*53)%60), i*60+60, 540); c.lineTo(W,H); c.fill();
    c.fillStyle = '#0d0a33'; c.beginPath(); c.moveTo(0,H); for(let i=0;i<=6;i++) c.quadraticCurveTo(i*80+40, 540-((i*31)%40), i*80+80, 590); c.lineTo(W,H); c.fill();
    for(const g of s.tg){
      if(g.k==='comet' || g.k==='gold'){ const col = g.k==='gold'?'#ffc93c':'#19c3f0', d = Math.sign(g.vx);
        const gr = c.createLinearGradient(g.x,g.y,g.x-d*g.r*4.5,g.y); gr.addColorStop(0,col); gr.addColorStop(1,'rgba(255,255,255,0)');
        c.fillStyle = gr; c.beginPath(); c.moveTo(g.x,g.y-g.r*.8); c.lineTo(g.x-d*g.r*4.5,g.y); c.lineTo(g.x,g.y+g.r*.8); c.fill();
        c.fillStyle = '#fff'; c.beginPath(); c.arc(g.x,g.y,g.r,0,6.2832); c.fill(); c.fillStyle = col; c.beginPath(); c.arc(g.x,g.y,g.r*.72,0,6.2832); c.fill(); }
      else if(g.k==='name'){ c.strokeStyle = 'rgba(255,255,255,.6)'; c.lineWidth = 1.5; c.beginPath(); c.moveTo(g.x,g.y+g.r); c.quadraticCurveTo(g.x+8,g.y+g.r+18,g.x,g.y+g.r+34); c.stroke();
        c.fillStyle = g.c; c.beginPath(); c.ellipse(g.x,g.y,g.r,g.r*1.18,0,0,6.2832); c.fill(); c.fillStyle = 'rgba(255,255,255,.4)'; c.beginPath(); c.ellipse(g.x-9,g.y-11,6,10,-.5,0,6.2832); c.fill();
        label(c, g.n, g.x, g.y+2, g.n.length>6?10:12, '#161a3a'); }
      else { c.fillStyle = '#4a4f7a'; c.beginPath(); c.arc(g.x-14,g.y,17,0,6.2832); c.arc(g.x+6,g.y-8,21,0,6.2832); c.arc(g.x+22,g.y+2,15,0,6.2832); c.fill();
        c.fillStyle = '#ffc93c'; c.beginPath(); c.moveTo(g.x+4,g.y+8); c.lineTo(g.x-6,g.y+28); c.lineTo(g.x+2,g.y+28); c.lineTo(g.x-3,g.y+44); c.lineTo(g.x+12,g.y+22); c.lineTo(g.x+4,g.y+22); c.lineTo(g.x+10,g.y+8); c.fill(); }
    }
    if(a.ptr){ c.strokeStyle = '#ff4d8d'; c.lineWidth = 2; c.beginPath(); c.arc(a.px,a.py,15,0,6.2832); c.moveTo(a.px-22,a.py); c.lineTo(a.px+22,a.py); c.moveTo(a.px,a.py-22); c.lineTo(a.px,a.py+22); c.stroke(); }
    hearts(c, s.lives, 14, 44);
  }
};

/* ============ 5 · Kristallturm: stack, turn, blast rows ============ */
const SHAPES = [[[0,0],[1,0],[2,0],[3,0]], [[0,0],[1,0],[0,1],[1,1]], [[0,0],[1,0],[2,0],[1,1]], [[0,0],[1,0],[2,0],[2,1]], [[0,0],[1,0],[2,0],[0,1]], [[1,0],[2,0],[0,1],[1,1]], [[0,0],[1,0],[1,1],[2,1]]];
const BC = 10, BR = 18, CELL = 27, BX = 22, BY = 104;
function newPiece(){ const i = rndi(0,6); return {i, cells:SHAPES[i].map(p=>p.slice()), x:3, y:0, c:COLORS[i]}; }
GAMES.blocks = {
  pad:[['left','◀'],['up','⟳'],['down','▼'],['right','▶'],['fire','⤓']],
  init(a){ a.s = {grid:[...Array(BR)].map(()=>Array(BC).fill(0)), cur:newPiece(), next:newPiece(), dropT:0, level:1, lines:0, rep:{}}; },
  fits(s, cells, x, y){ return cells.every(p=>{ const cx = x+p[0], cy = y+p[1]; return cx>=0 && cx<BC && cy<BR && (cy<0 || !s.grid[cy][cx]); }); },
  move(a, dx){ const s = a.s; if(this.fits(s, s.cur.cells, s.cur.x+dx, s.cur.y)){ s.cur.x += dx; sfx('tick'); } },
  rotate(a){ const s = a.s; if(s.cur.i===1) return; const pv = s.cur.cells[1], rot = s.cur.cells.map(p=>[pv[0]-(p[1]-pv[1]), pv[1]+(p[0]-pv[0])]);
    for(const k of [0,-1,1,-2,2]) if(this.fits(s, rot, s.cur.x+k, s.cur.y)){ s.cur.cells = rot; s.cur.x += k; sfx('tap'); return; } },
  lock(a){
    const s = a.s; s.cur.cells.forEach(p=>{ const y = s.cur.y+p[1]; if(y>=0) s.grid[y][s.cur.x+p[0]] = s.cur.c; });
    let n = 0;
    for(let r=BR-1;r>=0;r--) if(s.grid[r].every(Boolean)){ for(let q=0;q<BC;q++) burst(BX+q*CELL+13, BY+r*CELL+13, s.grid[r][q], 3); s.grid.splice(r,1); s.grid.unshift(Array(BC).fill(0)); n++; r++; }
    if(n){ a.score += [0,100,300,500,800][n]*s.level; s.lines += n; sfx(n>=4?'win':'ok'); const nl = 1+Math.floor(s.lines/8);
      if(nl>s.level){ s.level = nl; toast(t('arc_level')+' '+nl+' · '+CREW[(nl-2)%CREW.length], '#ffc93c'); } if(n>=4){ a.shake = .3; toast('💎💎💎💎', '#19c3f0'); } }
    else sfx('tick');
    s.cur = s.next; s.next = newPiece(); s.dropT = 0;
    if(!this.fits(s, s.cur.cells, s.cur.x, s.cur.y)) endGame(false);
  },
  step(a){ const s = a.s; if(this.fits(s, s.cur.cells, s.cur.x, s.cur.y+1)){ s.cur.y++; return true; } this.lock(a); return false; },
  key(a,k){ if(k==='left') this.move(a,-1); else if(k==='right') this.move(a,1); else if(k==='up') this.rotate(a); else if(k==='down'){ if(this.step(a)) a.score++; } else if(k==='fire'){ let n = 0; while(!a.over && this.step(a)) n++; a.score += n*2; } },
  tap(a){ this.rotate(a); },
  update(a,dt){
    const s = a.s;
    for(const k of ['left','right','down']){ if(a.keys[k]){ s.rep[k] = (s.rep[k]||0)+dt; if(s.rep[k]>.2){ s.rep[k] -= k==='down'?.05:.08; this.key(a,k); if(a.over) return; } } else s.rep[k] = 0; }
    s.dropT += dt; if(s.dropT > Math.max(.1, .75-(s.level-1)*.07)){ s.dropT = 0; this.step(a); }
  },
  draw(a,c){
    const s = a.s; bg(c,'#0b1338','#113b4a');
    c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.roundRect(BX-6,BY-6,BC*CELL+12,BR*CELL+12,12); c.fill();
    c.strokeStyle = 'rgba(255,255,255,.06)'; c.lineWidth = 1; c.beginPath(); for(let q=1;q<BC;q++){ c.moveTo(BX+q*CELL,BY); c.lineTo(BX+q*CELL,BY+BR*CELL); } for(let r=1;r<BR;r++){ c.moveTo(BX,BY+r*CELL); c.lineTo(BX+BC*CELL,BY+r*CELL); } c.stroke();
    for(let r=0;r<BR;r++) for(let q=0;q<BC;q++) if(s.grid[r][q]) gem(c, BX+q*CELL+1, BY+r*CELL+1, CELL-3, CELL-3, s.grid[r][q]);
    if(!a.over){ let gy = s.cur.y; while(this.fits(s, s.cur.cells, s.cur.x, gy+1)) gy++;
      c.globalAlpha = .22; s.cur.cells.forEach(p=>{ if(gy+p[1]>=0){ c.fillStyle = s.cur.c; c.fillRect(BX+(s.cur.x+p[0])*CELL+1, BY+(gy+p[1])*CELL+1, CELL-3, CELL-3); } }); c.globalAlpha = 1; }
    s.cur.cells.forEach(p=>{ if(s.cur.y+p[1]>=0) gem(c, BX+(s.cur.x+p[0])*CELL+1, BY+(s.cur.y+p[1])*CELL+1, CELL-3, CELL-3, s.cur.c); });
    const px = BX+BC*CELL+26;
    label(c, t('arc_level'), px, 120, 13, '#c3c7ee', 'left'); label(c, String(s.level), px, 146, 28, '#ffc93c', 'left');
    label(c, '▤', px, 196, 13, '#c3c7ee', 'left'); label(c, String(s.lines), px, 222, 24, '#fff', 'left');
    label(c, '➜', px, 280, 13, '#c3c7ee', 'left'); s.next.cells.forEach(p=>gem(c, px+p[0]*22, 300+p[1]*22, 20, 20, s.next.c));
    label(c, CREW[(s.level+CREW.length-2)%CREW.length], px, 400, 14, '#2fd19a', 'left');
    label(c, 'TIMUR', W/2, 60, 22, 'rgba(255,255,255,.14)');
  }
};

/* ============ 6 · Smoothie-Sturm: swipe the fruit, fill the blender by the recipe, keep off the cactus ============
   Original design for the swipe-to-slice genre: a sunset juice bar, a recipe in the corner and a blender
   that fills layer by layer with the juice of the fruit you cut. Made for fingers on a phone or tablet. */
const FRUITS = [
  {e:'🍉', c:'#ff4d6d', r:36}, {e:'🍊', c:'#ff9f1c', r:28}, {e:'🍎', c:'#e63946', r:27}, {e:'🍋', c:'#ffd60a', r:26},
  {e:'🍓', c:'#ff2e63', r:25}, {e:'🍍', c:'#ffc300', r:32}, {e:'🥝', c:'#8ac926', r:26}, {e:'🍑', c:'#ffad7a', r:27},
  {e:'🍌', c:'#ffe066', r:29}, {e:'🍇', c:'#9d4edd', r:28}, {e:'🥭', c:'#ffb703', r:28}];
const CACTUS = {e:'🌵', c:'#2d6a4f', r:30};
const GRAV = 720, MX = W-64, JT = H-156, JB = H-50, JTW = 74, JBW = 56;
const SPR = {};
function sprite(e, r){                                  // each emoji is drawn once into its own small canvas
  const key = e+r; if(SPR[key]) return SPR[key];
  const dpr = Math.min(2, devicePixelRatio||1), s = Math.ceil(r*2.4), cv = document.createElement('canvas');
  cv.width = cv.height = Math.ceil(s*dpr); const x = cv.getContext('2d'); x.scale(dpr,dpr);
  x.font = `${Math.round(r*1.8)}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`;
  x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText(e, s/2, s/2+r*.08);
  return SPR[key] = {cv, s};
}
function segDist(px, py, ax, ay, bx, by){
  const dx = bx-ax, dy = by-ay, l = dx*dx+dy*dy, k = l ? clamp(((px-ax)*dx+(py-ay)*dy)/l, 0, 1) : 0;
  return Math.hypot(px-(ax+dx*k), py-(ay+dy*k));
}
function mixHex(list){
  if(!list.length) return '#ffffff';
  const v = [0,0,0]; list.forEach(h=>{ for(let i=0;i<3;i++) v[i] += parseInt(h.substr(1+i*2,2),16); });
  return '#'+v.map(x=>Math.round(x/list.length).toString(16).padStart(2,'0')).join('');
}
function newRecipe(s){
  const lv = Math.min(3, 1+Math.floor(s.made/2));
  s.recipe = FRUITS.map((_,i)=>i).sort(()=>Math.random()-.5).slice(0,3).map(i=>({i, need:rndi(1, 1+lv), got:0}));
  s.layers = [];
}
function jarPath(c, dx){
  c.beginPath(); c.moveTo(MX-JTW/2+dx, JT); c.lineTo(MX+JTW/2+dx, JT); c.lineTo(MX+JBW/2+dx, JB); c.lineTo(MX-JBW/2+dx, JB); c.closePath();
}
GAMES.slice = {
  pad:[],
  init(a){
    a.s = {fr:[], halves:[], blobs:[], trail:[], lp:null, lives:3, waveT:1, made:0, blend:0, stroke:{n:0, last:0}, hint:4.5,
           stars:[...Array(40)].map(()=>[rnd(0,W), rnd(0,300), rnd(.6,1.6)])};
    newRecipe(a.s);
  },
  down(a,x,y){ const s = a.s; this.combo(a); s.lp = {x,y}; s.trail = [{x,y,t:a.time}]; },
  move(a,x,y){
    const s = a.s; if(!a.down) return;
    const p = s.lp; s.lp = {x,y}; s.trail.push({x,y,t:a.time});
    if(!p || Math.hypot(x-p.x, y-p.y)<2) return;
    const ang = Math.atan2(y-p.y, x-p.x);
    for(const f of s.fr) if(!f.cut && f.delay<=0 && segDist(f.x,f.y,p.x,p.y,x,y) < f.r*.92) this.cut(a, f, ang);
  },
  up(a){ a.s.lp = null; this.combo(a); },
  cut(a, f, ang){
    const s = a.s; f.cut = true;
    const nx = -Math.sin(ang), ny = Math.cos(ang);
    for(const side of [1,-1]) s.halves.push({spr:f.spr, x:f.x, y:f.y, vx:f.vx*.5+nx*side*rnd(70,130), vy:Math.min(f.vy,0)*.3+ny*side*rnd(60,110)-80,
      rot:0, vr:side*rnd(2,5), base:f.rot, cut:ang, side});
    burst(f.x, f.y, f.c, 14);
    if(f.k==='cactus'){
      s.lives--; a.shake = .35; sfx('boom'); toast(t('arc_ouch')+' ❤️ −1', '#ff4d8d');
      if(s.lives<=0) endGame(false);
      return;
    }
    sfx('slice');
    if(f.k==='gold'){ a.score += 30; toast(t('arc_hello')+' '+f.n+'! +30', '#ffc93c'); sfx('coin'); } else a.score += 10;
    s.stroke.n++; s.stroke.last = a.time;
    const q = !s.blend && s.recipe.find(r=>r.i===f.i && r.got<r.need);
    if(q){ q.got++; s.blobs.push({x0:f.x, y0:f.y, x:f.x, y:f.y, t:0, c:f.c}); }
  },
  combo(a){
    const s = a.s, n = s.stroke.n;
    if(n>=3){ const b = n*10; a.score += b; toast(t('arc_combo').replace('{n}', n)+' +'+b, '#19c3f0'); sfx('coin'); }
    s.stroke = {n:0, last:0};
  },
  launch(a, lvl){
    const s = a.s, n = a.time<9 ? 1 : Math.min(6, rndi(1, 2+Math.floor(lvl/2)));   // single fruits while he learns the swipe
    let cactus = 0;
    for(let i=0;i<n;i++){
      const roll = Math.random(); let k = 'fruit';
      if(a.time>6 && roll<Math.min(.22, .06+lvl*.025) && cactus<(lvl>3?2:1)){ k = 'cactus'; cactus++; }
      else if(roll>.955) k = 'gold';
      let fi = rndi(0, FRUITS.length-1);
      const open = s.recipe.filter(r=>r.got<r.need);
      if(open.length && Math.random()<.45) fi = one(open).i;          // the recipe fruit shows up often enough
      const F = k==='cactus' ? CACTUS : FRUITS[fi];
      const x = rnd(70, W-70), apex = rnd(100, 290), vy = -Math.sqrt(2*GRAV*(H+30-apex)), air = -2*vy/GRAV;
      s.fr.push({k, i:k==='cactus'?-1:fi, c:F.c, r:F.r, spr:sprite(F.e, F.r), x, y:H+30, vx:(rnd(90, W-90)-x)/air, vy,
        rot:rnd(0,6.28), vr:rnd(-3,3), delay:i*rnd(.1,.25), n:k==='gold'?one(CREW):null});
    }
  },
  update(a, dt){
    const s = a.s, lvl = 1+Math.floor(a.time/20);
    s.hint -= dt;
    s.waveT -= dt;
    if(s.waveT<=0){ s.waveT = Math.max(.85, 2.1-lvl*.13)+rnd(0,.5); this.launch(a, lvl); }
    for(const f of s.fr){
      if(f.delay>0){ f.delay -= dt; continue; }
      f.vy += GRAV*dt; f.x += f.vx*dt; f.y += f.vy*dt; f.rot += f.vr*dt;
      if(f.vy>0 && f.y>H+f.r+24){
        f.gone = true;
        if(f.k==='fruit' && !f.cut){ s.lives--; toast(t('arc_missed')+' ❤️ −1', '#ff8a3d'); sfx('bad'); if(s.lives<=0){ endGame(false); return; } }
      }
    }
    s.fr = s.fr.filter(f=>!f.cut && !f.gone);
    for(const h of s.halves){ h.vy += GRAV*dt; h.x += h.vx*dt; h.y += h.vy*dt; h.rot += h.vr*dt; }
    s.halves = s.halves.filter(h=>h.y<H+90);
    for(const b of s.blobs){                             // juice flies into the blender
      b.t = Math.min(1, b.t+dt/.5); const u = b.t, mx = (b.x0+MX)/2, my = Math.min(b.y0, JT)-130;
      b.x = (1-u)*(1-u)*b.x0 + 2*(1-u)*u*mx + u*u*MX; b.y = (1-u)*(1-u)*b.y0 + 2*(1-u)*u*my + u*u*(JT+6);
      if(u>=1){ b.done = true; s.layers.push(b.c); sfx('tick'); }
    }
    s.blobs = s.blobs.filter(b=>!b.done);
    if(!s.blend && !s.blobs.length && s.recipe.every(r=>r.got>=r.need)){
      s.blend = 1.4; s.made++; a.score += 60; sfx('level');
      toast('🥤 '+t('arc_smoothie')+' +60', '#2fd19a');
      if(s.lives<3){ s.lives++; toast('❤️ +1', '#ff4d8d'); }
    }
    if(s.blend>0){ s.blend -= dt; if(s.blend<=0){ s.blend = 0; newRecipe(s); } }
    if(s.stroke.n && a.time-s.stroke.last>.35) this.combo(a);
    s.trail = s.trail.filter(p=>a.time-p.t<.16);
  },
  draw(a, c){
    const s = a.s;
    bg(c, '#170b45', '#e0457b');
    for(const st of s.stars){ c.globalAlpha = .3+.4*Math.abs(Math.sin(a.time*.8+st[0])); c.fillStyle = '#fff'; c.fillRect(st[0], st[1], st[2], st[2]); }
    c.globalAlpha = 1;
    // the sun is sliced too: bands cut out of its lower half
    c.save(); c.beginPath(); c.rect(0, 0, W, 392);
    for(let i=0;i<7;i++){ const y = 392+i*22+i*1.6, gap = 3+i*1.6; c.rect(0, y+gap, W, 22-gap); }
    c.clip();
    const sg = c.createLinearGradient(0, 230, 0, 560); sg.addColorStop(0, '#ffe066'); sg.addColorStop(.55, '#ff9f1c'); sg.addColorStop(1, '#ff4d6d');
    c.fillStyle = sg; c.beginPath(); c.arc(W/2, 400, 150, 0, 6.2832); c.fill(); c.restore();
    // juice-bar counter + blender
    c.fillStyle = '#2b1660'; c.fillRect(0, H-34, W, 34); c.fillStyle = 'rgba(255,255,255,.14)'; c.fillRect(0, H-34, W, 3);
    const dx = s.blend>0 ? Math.sin(a.time*60)*2 : 0;
    c.save(); jarPath(c, dx); c.clip();
    const need = s.recipe.reduce((n,r)=>n+r.need, 0), lh = (JB-JT-10)/Math.max(1, need);
    if(s.blend>0){
      const top = JB-s.layers.length*lh;
      c.fillStyle = mixHex(s.layers); c.beginPath(); c.moveTo(MX-50, JB);
      for(let x=-50;x<=50;x+=5) c.lineTo(MX+x, top+Math.sin(x*.18+a.time*18)*4);
      c.lineTo(MX+50, JB); c.fill();
    } else s.layers.forEach((col,i)=>{ c.fillStyle = col; c.fillRect(MX-50, JB-(i+1)*lh, 100, lh+.5); });
    c.restore();
    jarPath(c, dx); c.fillStyle = 'rgba(255,255,255,.1)'; c.fill(); c.lineWidth = 2.5; c.strokeStyle = 'rgba(255,255,255,.75)'; c.stroke();
    c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(MX-JTW/2+8+dx, JT+10, 5, 70);
    c.fillStyle = '#ffc93c'; c.beginPath(); c.roundRect(MX-JTW/2-4+dx, JT-11, JTW+8, 12, 5); c.fill();
    c.fillStyle = '#ff4d8d'; c.beginPath(); c.roundRect(MX-36, JB, 72, 32, 10); c.fill();
    c.fillStyle = s.blend>0 ? '#2fd19a' : '#fff'; c.beginPath(); c.arc(MX, JB+16, 6, 0, 6.2832); c.fill();
    // fruit
    for(const f of s.fr){ if(f.delay>0) continue;
      if(f.k==='gold'){ c.strokeStyle = `rgba(255,201,60,${.6+.4*Math.sin(a.time*10)})`; c.lineWidth = 4; c.beginPath(); c.arc(f.x, f.y, f.r+8, 0, 6.2832); c.stroke(); }
      if(f.k==='cactus'){ c.fillStyle = 'rgba(255,40,80,.28)'; c.beginPath(); c.arc(f.x, f.y, f.r+10, 0, 6.2832); c.fill(); }
      c.save(); c.translate(f.x, f.y); c.rotate(f.rot); c.drawImage(f.spr.cv, -f.spr.s/2, -f.spr.s/2, f.spr.s, f.spr.s); c.restore();
      if(f.k==='gold'){ c.font = '800 12px Rubik, sans-serif'; const w = c.measureText(f.n).width+16;
        c.fillStyle = '#ffc93c'; c.beginPath(); c.roundRect(f.x-w/2, f.y+f.r+10, w, 20, 10); c.fill(); label(c, f.n, f.x, f.y+f.r+20, 12, '#161a3a'); }
    }
    for(const h of s.halves){ const R = h.spr.s/2;
      c.save(); c.translate(h.x, h.y); c.rotate(h.rot); c.rotate(h.cut);
      c.beginPath(); c.rect(-R, h.side>0 ? 0 : -R, 2*R, R); c.clip(); c.rotate(-h.cut); c.rotate(h.base);
      c.drawImage(h.spr.cv, -R, -R, 2*R, 2*R); c.restore(); }
    for(const b of s.blobs){ c.fillStyle = b.c; c.beginPath(); c.arc(b.x, b.y, 7, 0, 6.2832); c.fill(); }
    // blade trail
    const tr = s.trail;
    if(tr.length>1){ c.lineCap = 'round'; c.lineJoin = 'round';
      for(let pass=0; pass<2; pass++) for(let i=1;i<tr.length;i++){ const k = i/tr.length;
        c.strokeStyle = pass ? `rgba(255,255,255,${.5+.5*k})` : `rgba(120,230,255,${.35*k})`;
        c.lineWidth = pass ? 1.5+k*4 : 4+k*14; c.beginPath(); c.moveTo(tr[i-1].x, tr[i-1].y); c.lineTo(tr[i].x, tr[i].y); c.stroke(); } }
    // HUD: lives left, recipe right
    hearts(c, s.lives, 14, 44);
    const cw = 64; let cx = W-12-s.recipe.length*(cw+4)+4;
    for(const r of s.recipe){ const done = r.got>=r.need || s.blend>0;
      c.fillStyle = done ? 'rgba(47,209,154,.92)' : 'rgba(10,12,40,.6)'; c.beginPath(); c.roundRect(cx, 28, cw, 32, 16); c.fill();
      const sp = sprite(FRUITS[r.i].e, 11); c.drawImage(sp.cv, cx+3, 44-sp.s/2, sp.s, sp.s);
      label(c, done ? '✓' : r.got+'/'+r.need, cx+cw-19, 45, 14, done ? '#0b3a2a' : '#fff'); cx += cw+4; }
    if(s.hint>0){ c.globalAlpha = clamp(s.hint, 0, 1);
      c.fillStyle = 'rgba(10,12,40,.55)'; c.beginPath(); c.roundRect(40, 236, W-80, 74, 18); c.fill();
      label(c, '👆 '+t('arc_sliceHint'), W/2, 261, 17, '#fff'); label(c, t('arc_sliceHint2'), W/2, 288, 13, '#ffe9a8'); c.globalAlpha = 1; }
  }
};

Object.assign(window, {arcadeCfg, arcadeData, arcadeDay, arcadeState, renderArcade, arcadeMount, arcadeStart, arcadeStop, arcadeQuit, fmtClock, arcadeLive:()=>A, CREW_NAMES:['Timur'].concat(CREW)});
})();
