/* ============ Admin: daily overview · rewards desk · content switches ============ */
Object.assign(I18N, {
  tab_today:{de:'☀️ Heute',ru:'☀️ Сегодня',en:'☀️ Today'},
  tab_rewards:{de:'🎁 Belohnungen',ru:'🎁 Награды',en:'🎁 Rewards'},
  tab_content:{de:'🧩 Klassen & Fächer',ru:'🧩 Классы и предметы',en:'🧩 Grades & subjects'},
  ad_todayOf:{de:'Heute bei',ru:'Сегодня у',en:'Today with'},
  ad_practised:{de:'Min geübt',ru:'мин занятий',en:'min practised'},
  ad_gadget:{de:'Min Gadget verdient',ru:'мин гаджетов заработано',en:'gadget min earned'},
  ad_testsToday:{de:'Tests heute',ru:'тестов сегодня',en:'tests today'},
  ad_avg:{de:'Durchschnitt',ru:'в среднем',en:'average'},
  ad_mission:{de:'Tagesmission',ru:'Миссия дня',en:'Daily mission'},
  ad_noMission:{de:'Heute noch nicht gestartet.',ru:'Сегодня ещё не начата.',en:'Not started today.'},
  ad_nothingToday:{de:'Heute noch kein Test.',ru:'Сегодня тестов ещё не было.',en:'No test yet today.'},
  ad_week:{de:'Letzte 7 Tage',ru:'Последние 7 дней',en:'Last 7 days'},
  ad_pending:{de:'Wartet auf dich',ru:'Ждёт тебя',en:'Waiting for you'},
  ad_noPending:{de:'Keine offenen Wünsche.',ru:'Открытых запросов нет.',en:'No open requests.'},
  ad_fulfil:{de:'✓ Erledigt',ru:'✓ Выполнено',en:'✓ Done'},
  ad_paid:{de:'✓ Ausgezahlt',ru:'✓ Выплачено',en:'✓ Paid out'},
  ad_void:{de:'Streichen',ru:'Отменить',en:'Cancel it'},
  ad_voidConfirm:{de:'Diesen Gewinn wirklich streichen?',ru:'Действительно отменить этот приз?',en:'Really cancel this prize?'},
  ad_piggy:{de:'Im Sparschwein (noch nicht angefragt)',ru:'В копилке (ещё не запрошено)',en:'In the piggy bank (not requested yet)'},
  ad_weekMoney:{de:'Geld diese Woche gewonnen',ru:'Денег выиграно за неделю',en:'Money won this week'},
  ad_giveSpin:{de:'Dreh schenken',ru:'Подарить вращение',en:'Gift a spin'},
  ad_spinsOpen:{de:'Drehs bereit',ru:'вращений готово',en:'spins ready'},
  ad_rules:{de:'Regeln',ru:'Правила',en:'Rules'},
  ad_rwEnabled:{de:'Glücksrad aktiv',ru:'Колесо включено',en:'Wheel active'},
  ad_maxSpins:{de:'Höchstens so viele Test-Drehs pro Tag',ru:'Максимум вращений за тесты в день',en:'Max test spins per day'},
  ad_moneyCap:{de:'Geld-Limit pro Woche (€)',ru:'Лимит денег в неделю (€)',en:'Money limit per week (€)'},
  ad_prizes:{de:'Gewinne am Rad',ru:'Призы на колесе',en:'Prizes on the wheel'},
  ad_prizesHint:{de:'Die Zahlen sind Lose: je höher, desto häufiger. 0 = kommt in diesem Rad nicht vor. Silber = Mission oder 90 %, Gold = 100 % oder 7 Tage, Mega = 30 Tage.',
    ru:'Числа – это «билеты»: чем больше, тем чаще. 0 = в этом колесе не выпадает. Серебро = миссия или 90 %, золото = 100 % или 7 дней, мега = 30 дней.',
    en:'The numbers are tickets: higher means more often. 0 = never on that wheel. Silver = mission or 90 %, gold = 100 % or 7 days, mega = 30 days.'},
  ad_amount:{de:'Menge',ru:'Кол-во',en:'Amount'},
  ad_resetPrizes:{de:'Standard wiederherstellen',ru:'Вернуть стандарт',en:'Restore defaults'},
  ad_surpriseNote:{de:'Welche Überraschung war es? (er sieht den Text)',ru:'Какой был сюрприз? (он увидит текст)',en:'What was the surprise? (he will see the text)'},
  ad_history:{de:'Verlauf',ru:'История',en:'History'},
  ad_grades:{de:'Klassen',ru:'Классы',en:'Grades'},
  ad_subjects:{de:'Fächer',ru:'Предметы',en:'Subjects'},
  ad_homeGrade:{de:'Aktuelle Klasse (danach richtet sich die Tagesmission)',ru:'Текущий класс (по нему строится миссия дня)',en:'Current grade (the daily mission follows it)'},
  ad_contentNote:{de:'Was ausgeschaltet ist, verschwindet aus Tests, Lektionen, Mission und Abenteuer. Ergebnisse bleiben erhalten und kommen beim Einschalten zurück.',
    ru:'Выключенное исчезает из тестов, уроков, миссии и пути. Результаты сохраняются и возвращаются при включении.',
    en:'Whatever is switched off disappears from tests, lessons, mission and adventure. Results are kept and return when you switch it back on.'},
  ad_off14:{de:'Klassen 1–4 ausschalten',ru:'Выключить классы 1–4',en:'Switch off grades 1–4'},
  ad_allOn:{de:'Alles einschalten',ru:'Включить всё',en:'Switch everything on'},
  ad_on:{de:'an',ru:'вкл',en:'on'}, ad_off:{de:'aus',ru:'выкл',en:'off'},
  ad_counts:{de:'Tests · Lektionen',ru:'тесты · уроки',en:'tests · lessons'},
});

/* ---------- shared: one reward request row ---------- */
function pendingRewards(){ return gs().rewards.filter(r=>r.status==='claimed').sort((a,b)=>a.t-b.t); }
function rewardRow(r){
  return `<div class="rq-row">
    <span class="rw-ico">${prizeIcon(r)}</span>
    <div class="rq-txt"><b>${esc(prizeLabel(r))}</b><small>${new Date(r.t).toLocaleDateString('de-DE')} · ${t('tier_'+r.tier+'W')}</small></div>
    <button class="mini-btn" onclick="fulfilReward('${r.id}')">${r.type==='money' ? t('ad_paid') : t('ad_fulfil')}</button>
    <button class="mini-btn gray" onclick="voidReward('${r.id}')">${t('ad_void')}</button>
  </div>`;
}
function fulfilReward(id){
  const r = gs().rewards.find(x=>x.id===id); if(!r) return;
  if(r.type==='surprise'){ const n = prompt(t('ad_surpriseNote'), r.note||''); if(n===null) return; r.note = n.trim().slice(0,80); }
  r.status = 'done'; r.doneAt = Date.now(); r.doneDay = todayKey();
  save(); renderAdmin();
}
function voidReward(id){
  const r = gs().rewards.find(x=>x.id===id); if(!r) return;
  if(!confirm(t('ad_voidConfirm'))) return;
  r.status = 'void'; r.doneAt = Date.now(); save(); renderAdmin();
}
function giftSpin(tier){
  gs().spinLog.push({id:newId('s'), tier, reason:'gift', day:todayKey(), used:false});
  save(); renderAdmin();
}

/* ---------- ☀️ Heute ---------- */
function adminToday(){
  gs();
  const k = todayKey();
  const rs = S.results.filter(r=>resultDay(r)===k);
  const avg = rs.length ? Math.round(rs.reduce((s,r)=>s+r.pct,0)/rs.length) : 0;
  const m = (S.missions||{})[k];
  const lvl = levelOf(S.xp), rank = rankOf(lvl);
  const pend = pendingRewards();
  const bonus = bonusMinutesFor(k);
  const step = (ok, label, sub)=>`<div class="rq-row"><span class="rw-ico">${ok?'✅':'⬜'}</span><div class="rq-txt"><b>${label}</b><small>${esc(sub||'')}</small></div></div>`;
  let mission = `<p class="hint">${t('ad_noMission')}</p>`;
  if(m){
    const test = testById(m.test);
    mission = (m.lesson ? step(m.done.l, t('ms_read'), lessonTitle(m.lesson)) + step(m.done.w, t('ms_practice'), lessonTitle(m.lesson)) : '')
      + step(m.done.t, t('ms_test'), test ? test.title.de : m.test);
  }
  let week = '';
  for(let i=6;i>=0;i--){
    const d = new Date(); d.setDate(d.getDate()-i);
    const dk = dayKeyOf(d), mins = Math.floor((S.days[dk]||0)/60);
    const n = S.results.filter(r=>resultDay(r)===dk).length;
    week += `<div class="wkb"><div class="wkb-bar"><i style="height:${Math.min(100, mins/60*100)}%"></i></div>
      <b>${mins}</b><small>${fmtDayLabel(dk).split(',')[0].slice(0,2)} · ${n}</small></div>`;
  }
  return `<h3>${t('ad_todayOf')} ${esc(currentUserName())} · ${fmtDayLabel(k)}</h3>
  <div class="stat-grid">
    ${statBox('⏱', Math.floor((S.days[k]||0)/60), t('ad_practised'))}
    ${statBox('🎮', gadgetMinutesFor(k)+(bonus?' +'+bonus:''), t('ad_gadget')+' / '+DAILY_CAP)}
    ${statBox('📝', rs.length, t('ad_testsToday')+(rs.length?' · '+t('ad_avg')+' '+avg+'%':''))}
    ${statBox('🔥', dayStreak(), t('streakDays'))}
    ${statBox(rank.i, t('lvl')+' '+lvl, S.xp+' XP · '+rank.de)}
  </div>
  <h3 style="margin-top:18px">${t('ad_pending')} ${pend.length?`<span class="pill o">${pend.length}</span>`:''}</h3>
  ${pend.length ? pend.map(rewardRow).join('') : `<p class="hint">${t('ad_noPending')}</p>`}
  <h3 style="margin-top:18px">⚛️ ${t('ad_mission')} ${m && m.paid ? `<span class="pill g">✓</span>`:''}</h3>
  ${mission}
  <h3 style="margin-top:18px">📝 ${t('ad_testsToday')}</h3>
  ${rs.length ? `<table class="res-table"><tbody>${rs.slice().reverse().map(r=>`<tr class="clickable" onclick="showResultDetail(${r.id})">
      <td>${esc(r.testTitle)}</td><td><span class="pill ${r.pct>=80?'g':r.pct>=50?'o':'r'}">${r.pct}%</span></td>
      <td>${r.pts}/${r.max}</td><td>${fmtTime(r.durationSec)}</td></tr>`).join('')}</tbody></table>` : `<p class="hint">${t('ad_nothingToday')}</p>`}
  <h3 style="margin-top:18px">📅 ${t('ad_week')} <small style="font-weight:600;color:#888">(${t('min')} · ${t('tests')})</small></h3>
  <div class="wkb-row">${week}</div>`;
}

/* ---------- 🎁 Belohnungen ---------- */
function adminRewards(){
  const cfg = settings().rewards;
  const all = gs().rewards.slice().sort((a,b)=>b.t-a.t);
  const pend = pendingRewards();
  const piggy = all.filter(r=>r.type==='money' && r.status==='won').reduce((s,r)=>s+r.amount,0);
  const stTxt = {won:'🎁', claimed:'⏳ '+t('rwWaiting'), done:'✓ '+t('rwDone'), void:'✕ '+t('ad_void')};
  return `<h3>${t('ad_pending')} ${pend.length?`<span class="pill o">${pend.length}</span>`:''}</h3>
  ${pend.length ? pend.map(rewardRow).join('') : `<p class="hint">${t('ad_noPending')}</p>`}
  <div class="stat-grid" style="margin-top:14px">
    ${statBox('🐷', fmtEuro(piggy), t('ad_piggy'))}
    ${statBox('💶', fmtEuro(moneyThisWeek()), t('ad_weekMoney')+' / '+fmtEuro(cfg.moneyWeeklyCap))}
    ${statBox('🎡', spinsOpen().length, t('ad_spinsOpen'))}
  </div>
  <h3 style="margin-top:18px">${t('ad_giveSpin')}</h3>
  <div class="sw-row">
    <button class="mini-btn" onclick="giftSpin('silver')">+ ${t('tier_silverW')}</button>
    <button class="mini-btn" onclick="giftSpin('gold')">+ ${t('tier_goldW')}</button>
    <button class="mini-btn" onclick="giftSpin('mega')">+ ${t('tier_megaW')}</button>
  </div>
  <h3 style="margin-top:18px">${t('ad_rules')}</h3>
  <div class="rule-grid">
    <label><input type="checkbox" ${cfg.enabled?'checked':''} onchange="setRewardRule('enabled', this.checked)"> ${t('ad_rwEnabled')}</label>
    <label>${t('ad_maxSpins')} <input type="number" min="1" max="10" value="${cfg.maxSpinsPerDay}" onchange="setRewardRule('maxSpinsPerDay', this.value)"></label>
    <label>${t('ad_moneyCap')} <input type="number" min="0" max="100" step="0.5" value="${cfg.moneyWeeklyCap}" onchange="setRewardRule('moneyWeeklyCap', this.value)"></label>
  </div>
  <h3 style="margin-top:18px">${t('ad_prizes')}</h3>
  <p class="hint">${t('ad_prizesHint')}</p>
  <table class="res-table prize-table"><thead><tr><th></th><th>${t('ad_amount')}</th><th>${t('tier_silverW')}</th><th>${t('tier_goldW')}</th><th>${t('tier_megaW')}</th></tr></thead><tbody>
    ${cfg.prizes.map((p,i)=>`<tr><td>${prizeIcon(p)} ${esc(prizeLabel(p))}</td>
      <td>${(p.type==='time'||p.type==='money'||p.type==='xp') ? `<input type="number" min="0" step="${p.type==='money'?0.5:5}" value="${p.amount}" onchange="setPrize(${i},'amount',this.value)">` : '–'}</td>
      ${['silver','gold','mega'].map(tr=>`<td><input type="number" min="0" max="99" value="${(p.w||{})[tr]||0}" onchange="setPrize(${i},'${tr}',this.value)"></td>`).join('')}</tr>`).join('')}
  </tbody></table>
  <button class="mini-btn gray" style="margin-top:8px" onclick="resetPrizes()">${t('ad_resetPrizes')}</button>
  <h3 style="margin-top:18px">${t('ad_history')}</h3>
  ${all.length ? `<table class="res-table"><tbody>${all.slice(0,30).map(r=>`<tr><td>${new Date(r.t).toLocaleDateString('de-DE')}</td>
      <td>${prizeIcon(r)} ${esc(prizeLabel(r))}</td><td>${t('tier_'+r.tier+'W')}</td><td>${stTxt[r.status]||r.status}</td></tr>`).join('')}</tbody></table>` : `<p class="hint">–</p>`}`;
}
function setRewardRule(k, v){
  const cfg = settings().rewards;
  if(k==='enabled') cfg.enabled = !!v;
  else { const n = Number(v); if(!isFinite(n) || n<0) return; cfg[k] = k==='maxSpinsPerDay' ? Math.max(1, Math.round(n)) : n; }
  touchSettings(); renderAdmin();
}
function setPrize(i, field, v){
  const p = settings().rewards.prizes[i]; const n = Number(v);
  if(!p || !isFinite(n) || n<0) return;
  if(field==='amount'){ if(n>0) p.amount = n; }
  else { p.w = p.w || {}; p.w[field] = Math.round(n); }
  touchSettings(); renderAdmin();
}
function resetPrizes(){ settings().rewards.prizes = JSON.parse(JSON.stringify(DEFAULT_PRIZES)); touchSettings(); renderAdmin(); }

/* ---------- 🧩 Klassen & Fächer ---------- */
function adminContent(){
  const s = settings();
  const cnt = f => ALL_TESTS.filter(x=>!x.levelOnly && f(x)).length + ' · ' + Object.values(LESSONS).filter(f).length;
  const sw = (on, label, sub, click)=>`<button class="sw ${on?'on':'off'}" onclick="${click}" aria-pressed="${on}">
      <b>${label}</b><small>${sub}</small><span class="sw-state">${on?t('ad_on'):t('ad_off')}</span></button>`;
  const subjects = SUBJECT_ORDER.filter(sj=>ALL_TESTS.some(x=>x.subject===sj) || Object.values(LESSONS).some(l=>l.subject===sj));
  return `<h3>${t('tab_content')}</h3>
  <p class="hint">${t('ad_contentNote')}</p>
  <div class="sw-row" style="margin:12px 0">
    <button class="mini-btn" onclick="setGradesOff([1,2,3,4])">${t('ad_off14')}</button>
    <button class="mini-btn gray" onclick="allContentOn()">${t('ad_allOn')}</button>
  </div>
  <h3>${t('ad_grades')} <small style="font-weight:600;color:#888">(${t('ad_counts')})</small></h3>
  <div class="sw-grid">${GRADES.map(g=>sw(gradeOn(g), GRADE_ICON[g]+' '+t('gradeShort')+' '+g, cnt(x=>x.grade===g), `toggleGrade(${g})`)).join('')}</div>
  <h3 style="margin-top:18px">${t('ad_subjects')}</h3>
  <div class="sw-grid">${subjects.map(sj=>sw(subjOn(sj), SUBJECT_ICON[sj]+' '+t('subj_'+sj), cnt(x=>x.subject===sj), `toggleSubject('${sj}')`)).join('')}</div>
  <h3 style="margin-top:18px">${t('ad_homeGrade')}</h3>
  <select class="sel-test" style="max-width:220px" onchange="setHomeGrade(this.value)">
    ${GRADES.map(g=>`<option value="${g}" ${s.homeGrade===g?'selected':''}>${t('gradeShort')} ${g}</option>`).join('')}</select>`;
}
function toggleIn(arr, v){ const i = arr.indexOf(v); if(i>=0) arr.splice(i,1); else arr.push(v); }
function toggleGrade(g){
  const s = settings();
  if(gradeOn(g) && activeGrades().length<=1) return;          // never switch off the last grade
  toggleIn(s.disabledGrades, g); touchSettings(); renderAdmin();
}
function toggleSubject(sj){ toggleIn(settings().disabledSubjects, sj); touchSettings(); renderAdmin(); }
function setGradesOff(list){
  const s = settings();
  list.forEach(g=>{ if(!s.disabledGrades.includes(g)) s.disabledGrades.push(g); });
  if(!activeGrades().length) s.disabledGrades = s.disabledGrades.filter(g=>g!==s.homeGrade);
  touchSettings(); renderAdmin();
}
function allContentOn(){ const s = settings(); s.disabledGrades = []; s.disabledSubjects = []; touchSettings(); renderAdmin(); }
function setHomeGrade(v){ const g = Number(v); if(GRADES.includes(g)){ settings().homeGrade = g; touchSettings(); renderAdmin(); } }
