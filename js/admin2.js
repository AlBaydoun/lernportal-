/* ============ Admin: daily overview · rewards desk · content switches ============ */
Object.assign(I18N, {
  tab_today:{de:'☀️ Heute',ru:'☀️ Сегодня',en:'☀️ Today'},
  tab_rewards:{de:'🎁 Belohnungen',ru:'🎁 Награды',en:'🎁 Rewards'},
  tab_content:{de:'🧩 Klassen & Fächer',ru:'🧩 Классы и предметы',en:'🧩 Grades & subjects'},
  ad_todayOf:{de:'Heute bei',ru:'Сегодня у',en:'Today with'},
  ad_practised:{de:'Min geübt',ru:'мин занятий',en:'min practiced'},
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
  ad_money:{de:'Geldkonto',ru:'Денежный счёт',en:'Money account'},
  ad_moneyAsk:{de:'möchte Geld ausgezahlt bekommen',ru:'просит выплату',en:'asks for a payout'},
  ad_payAmount:{de:'Betrag (€), auch ein Teil möglich',ru:'Сумма (€), можно часть',en:'Amount (€), part is fine'},
  ad_payBook:{de:'💶 Auszahlung eintragen',ru:'💶 Записать выплату',en:'💶 Record payout'},
  ad_payNote:{de:'Notiz (optional)',ru:'Заметка',en:'Note (optional)'},
  ad_payOver:{de:'Das ist mehr als der Kontostand. Trotzdem eintragen (Vorschuss)?',ru:'Это больше остатка. Всё равно записать (аванс)?',en:'That is more than the balance. Record it anyway (advance)?'},
  ad_payHist:{de:'Auszahlungen',ru:'Выплаты',en:'Payouts'},
  ad_payUndo:{de:'rückgängig',ru:'отменить',en:'undo'},
  ad_payUndoQ:{de:'Diese Auszahlung rückgängig machen? Der Betrag kommt zurück auf den Kontostand.',ru:'Отменить эту выплату? Сумма вернётся на счёт.',en:'Undo this payout? The amount goes back to the balance.'},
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
function pendingRewards(){ return gs().rewards.filter(r=>r.status==='claimed' && r.type!=='money').sort((a,b)=>a.t-b.t); }
/* everything waiting for the admin: prize requests + an open money request */
function pendingCount(){ return pendingRewards().length + (moneyAcct().req ? 1 : 0); }
/* 💶 the money account card: request, balance, book any amount, history with undo */
function moneyCard(compact){
  const a = moneyAcct();
  const hist = a.pays.slice().sort((x,y)=>y.t-x.t).slice(0, compact?3:12).map(p=>`<div class="rq-row">
      <span class="rw-ico">💶</span><div class="rq-txt"><b>−${fmtEuro(p.amount)}</b><small>${new Date(p.t).toLocaleDateString('de-DE')}${p.note?' · '+esc(p.note):''}</small></div>
      <button class="mini-btn gray" onclick="if(confirm(t('ad_payUndoQ'))){voidPayout('${p.id}');renderAdmin();}">${t('ad_payUndo')}</button></div>`).join('');
  return `<div class="money-card ${a.req?'asked':''}">
    ${a.req ? `<p class="mc-ask">🙋 <b>${esc(currentUserName())}</b> ${t('ad_moneyAsk')}: <b>${fmtEuro(a.req.amount)}</b> <small>(${new Date(a.req.t).toLocaleDateString('de-DE')})</small></p>`:''}
    <div class="stat-grid">
      ${statBox('🐷', fmtEuro(a.balance), t('mBalance'))}
      ${statBox('📈', fmtEuro(a.earned), t('mEarned'))}
      ${statBox('💶', fmtEuro(a.paid), t('mPaid'))}
    </div>
    <div class="adj-form" style="margin-top:10px">
      <input type="text" inputmode="decimal" id="payAmt" value="${a.balance>0 ? String(a.req ? Math.min(a.req.amount, a.balance) : a.balance).replace('.',',') : ''}" placeholder="${t('ad_payAmount')}" style="max-width:120px">
      <input type="text" id="payNote" placeholder="${t('ad_payNote')}" style="min-width:140px">
      <button class="mini-btn" onclick="adminPay()">${t('ad_payBook')}</button>
    </div>
    ${hist ? `<h4 style="margin:12px 0 4px">${t('ad_payHist')}</h4>${hist}` : ''}
  </div>`;
}
function adminPay(){
  const v = +(document.getElementById('payAmt').value||'').replace(',','.');
  const note = document.getElementById('payNote').value||'';
  if(!(v>0)) return;
  if(v > moneyAcct().balance + 0.001 && !confirm(t('ad_payOver'))) return;
  if(recordPayout(v, note)) renderAdmin();
}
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
  <h3 style="margin-top:18px">${t('ad_pending')} ${pendingCount()?`<span class="pill o">${pendingCount()}</span>`:''}</h3>
  ${pend.length ? pend.map(rewardRow).join('') : (moneyAcct().req ? '' : `<p class="hint">${t('ad_noPending')}</p>`)}
  ${moneyAcct().req ? moneyCard(true) : ''}
  <h3 style="margin-top:18px">⚛️ ${t('ad_mission')} ${m && m.paid ? `<span class="pill g">✓</span>`:''}</h3>
  ${mission}
  <h3 style="margin-top:18px">📝 ${t('ad_testsToday')}</h3>
  ${rs.length ? `<table class="res-table"><tbody>${rs.slice().reverse().map(r=>`<tr class="clickable" onclick="showResultDetail(${r.id})">
      <td>${esc(r.testTitle)}</td><td><span class="pill ${r.pct>=80?'g':r.pct>=50?'o':'r'}">${r.pct}%</span></td>
      <td>${r.pts}/${r.max}</td><td>${fmtTime(r.durationSec)}</td></tr>`).join('')}</tbody></table>` : `<p class="hint">${t('ad_nothingToday')}</p>`}
  <h3 style="margin-top:18px">📅 ${t('ad_week')} <small style="font-weight:600;color:var(--a-mute,#888)">(${t('min')} · ${t('tests')})</small></h3>
  <div class="wkb-row">${week}</div>`;
}

/* ---------- 🎁 Belohnungen ---------- */
function adminRewards(){
  const cfg = settings().rewards;
  const all = gs().rewards.slice().sort((a,b)=>b.t-a.t);
  const pend = pendingRewards();
  const stTxt = {won:'🎁', claimed:'⏳ '+t('rwWaiting'), done:'✓ '+t('rwDone'), void:'✕ '+t('ad_void')};
  return `<h3>${t('ad_pending')} ${pend.length?`<span class="pill o">${pend.length}</span>`:''}</h3>
  ${pend.length ? pend.map(rewardRow).join('') : `<p class="hint">${t('ad_noPending')}</p>`}
  <h3 style="margin-top:18px">💶 ${t('ad_money')} · ${esc(currentUserName())}</h3>
  ${moneyCard(false)}
  <div class="stat-grid" style="margin-top:14px">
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
function adminContentBase(){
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
  <h3>${t('ad_grades')} <small style="font-weight:600;color:var(--a-mute,#888)">(${t('ad_counts')})</small></h3>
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

/* ---------- 🕹️ Spielhalle: rules, today's play time, records ---------- */
Object.assign(I18N, {
  ad_deck:{de:'Leitstand',ru:'Пульт управления',en:'Control deck'},
  tab_arcade:{de:'🕹️ Spielhalle',ru:'🕹️ Игровой зал',en:'🕹️ Arcade'},
  aa_today:{de:'Spielhalle heute',ru:'Игровой зал сегодня',en:'Arcade today'},
  aa_state_open:{de:'offen',ru:'открыт',en:'open'}, aa_state_locked:{de:'gesperrt',ru:'закрыт',en:'locked'},
  aa_state_used:{de:'Zeit aufgebraucht',ru:'время вышло',en:'time used up'}, aa_state_off:{de:'ausgeschaltet',ru:'выключен',en:'switched off'},
  aa_earned:{de:'Min verdient',ru:'мин заработано',en:'min earned'},
  aa_played:{de:'Min gespielt',ru:'мин сыграно',en:'min played'},
  aa_left:{de:'Min übrig',ru:'мин осталось',en:'min left'},
  aa_gift:{de:'Spielzeit schenken (nur heute)',ru:'Подарить время игры (только сегодня)',en:'Gift play time (today only)'},
  aa_giftNote:{de:'Geschenkte Minuten gelten auch, wenn die Bedingungen heute nicht erfüllt sind.',ru:'Подаренные минуты действуют, даже если условия сегодня не выполнены.',en:'Gifted minutes count even if today’s conditions are not met.'},
  aa_giftNow:{de:'heute geschenkt',ru:'подарено сегодня',en:'gifted today'},
  aa_enabled:{de:'Spielhalle aktiv',ru:'Игровой зал включён',en:'Arcade active'},
  aa_needMission:{de:'Tagesmission muss geschafft sein',ru:'Миссия дня должна быть выполнена',en:'Daily mission must be finished'},
  aa_minTests:{de:'Mindestens so viele Tests am Tag',ru:'Минимум тестов в день',en:'At least this many tests a day'},
  aa_minAvg:{de:'Mindest-Tagesschnitt (%)',ru:'Минимальный средний результат (%)',en:'Minimum daily average (%)'},
  aa_minutes:{de:'Spielzeit pro Tag (Min)',ru:'Время игры в день (мин)',en:'Play time per day (min)'},
  aa_bonusAt:{de:'Bonus ab Tagesschnitt (%)',ru:'Бонус при среднем от (%)',en:'Bonus from a daily average of (%)'},
  aa_bonusMin:{de:'Bonus-Minuten',ru:'Бонусные минуты',en:'Bonus minutes'},
  aa_records:{de:'Rekorde',ru:'Рекорды',en:'Records'},
  aa_typing:{de:'Tipp-Trainer',ru:'Тренажёр печати',en:'Typing trainer'},
  aa_wgRounds:{de:'Runden gespielt',ru:'сыграно раундов',en:'rounds played'},
  aa_wgXp:{de:'XP heute aus Wortspielen',ru:'XP сегодня из игр со словами',en:'XP today from word games'},
  aa_wgNote:{de:'Die Wortspiele sind immer offen und kosten keine Spielzeit – sie zählen als Lernen. Pro Tag bringen sie höchstens 120 XP.',ru:'Игры со словами открыты всегда и не тратят игровое время – это учёба. В день они дают не больше 120 XP.',en:'The word games are always open and cost no play time – they count as learning. They give at most 120 XP a day.'},
  aa_stages:{de:'Stufen geschafft',ru:'ступеней пройдено',en:'stages passed'},
  aa_wpm:{de:'Wörter/Min (Bestwert)',ru:'слов/мин (рекорд)',en:'words/min (best)'},
  aa_rain:{de:'Wortregen-Rekord',ru:'рекорд «Дождя слов»',en:'word rain record'},
  aa_note:{de:'Die Zeit läuft nur, während ein Spiel wirklich läuft. Der Tipp-Trainer ist immer offen und kostet keine Spielzeit.',ru:'Время идёт только пока игра действительно запущена. Тренажёр печати открыт всегда и не тратит игровое время.',en:'Time only runs while a game is actually running. The typing trainer is always open and costs no play time.'},
});
function adminArcade(){
  const c = arcadeCfg(), st = arcadeState(), d = arcadeDay(), best = arcadeData().best;
  const ty = (S.typing||{}), done = Object.values(ty.done||{}).filter(x=>x && x.stars>0);
  const state = !c.enabled ? ['r', t('aa_state_off')] : st.open ? ['g', t('aa_state_open')] : st.budget>0 ? ['o', t('aa_state_used')] : ['r', t('aa_state_locked')];
  const num = (k, min, max, step)=>`<label>${t('aa_'+k)} <input type="number" min="${min}" max="${max}" step="${step||1}" value="${c[k]}" onchange="setArcadeRule('${k}', this.value)"></label>`;
  return `<h3>${t('aa_today')} · ${esc(currentUserName())} <span class="pill ${state[0]}">${state[1]}</span></h3>
  <div class="stat-grid">
    ${statBox('🎟️', Math.round(st.budget/60), t('aa_earned'))}
    ${statBox('🕹️', Math.round(st.used/60), t('aa_played'))}
    ${statBox('⏳', Math.ceil(st.left/60), t('aa_left'))}
  </div>
  ${st.checks.map(x=>`<div class="rq-row"><span class="rw-ico">${x.ok?'✅':'⬜'}</span><div class="rq-txt"><b>${esc(x.label)}</b><small>${esc(x.now)}</small></div></div>`).join('')}
  <h3 style="margin-top:18px">🎁 ${t('aa_gift')}</h3>
  <div class="sw-row">
    ${[5,10,20,30].map(n=>`<button class="mini-btn" onclick="giftArcade(${n})">+ ${n} ${t('min')}</button>`).join('')}
    ${d.gift ? `<span class="pill g" style="align-self:center">${d.gift} ${t('min')} ${t('aa_giftNow')}</span>` : ''}
  </div>
  <p class="hint">${t('aa_giftNote')}</p>
  <h3 style="margin-top:18px">${t('ad_rules')}</h3>
  <div class="rule-grid">
    <label><input type="checkbox" ${c.enabled?'checked':''} onchange="setArcadeRule('enabled', this.checked)"> ${t('aa_enabled')}</label>
    <label><input type="checkbox" ${c.needMission?'checked':''} onchange="setArcadeRule('needMission', this.checked)"> ${t('aa_needMission')}</label>
    ${num('minTests',0,10)}${num('minAvg',0,100,5)}${num('minutes',0,120,5)}${num('bonusAt',0,100,5)}${num('bonusMin',0,60,5)}
  </div>
  <p class="hint">${t('aa_note')}</p>
  <h3 style="margin-top:18px">🏆 ${t('aa_records')}</h3>
  <table class="res-table"><tbody>${['slice','bricks','race','sky','hunt','blocks'].map(g=>`<tr><td>${t('g_'+g)}</td><td><b>${best[g]||0}</b> ${t('arc_points')}</td></tr>`).join('')}</tbody></table>
  <h3 style="margin-top:18px">⌨️ ${t('aa_typing')}</h3>
  <div class="stat-grid">
    ${statBox('⭐', done.length+' / 20', t('aa_stages'))}
    ${statBox('⚡', Math.max(0, ...done.map(x=>x.wpm||0)), t('aa_wpm'))}
    ${statBox('🌧️', ty.rain||0, t('aa_rain'))}
  </div>
  ${typeof WGAMES!=='undefined' ? (()=>{ const w = S.wg||{}, pl = w.plays||{}, be = w.best||{}, tot = Object.values(pl).reduce((a,b)=>a+b, 0), xpToday = (w.xp||{})[todayKey()]||0;
    return `<h3 style="margin-top:18px">🧩 ${t('wg_title')}</h3>
    <div class="stat-grid">${statBox('🎮', tot, t('aa_wgRounds'))}${statBox('⚡', xpToday+' / 120', t('aa_wgXp'))}</div>
    <table class="res-table"><tbody>${Object.keys(WGAMES).map(g=>`<tr><td>${t('g_'+g)}</td><td>${pl[g]||0} ×</td><td><b>${be[g]||0}</b> ${t('arc_points')}</td></tr>`).join('')}</tbody></table>
    <p class="hint">${t('aa_wgNote')}</p>`; })() : ''}`;
}
function setArcadeRule(k, v){
  const c = arcadeCfg();
  if(k==='enabled' || k==='needMission') c[k] = !!v;
  else { const n = Math.round(Number(v)); if(!isFinite(n) || n<0) return; c[k] = Math.min(k==='minTests' ? 10 : k==='minutes' ? 120 : k==='bonusMin' ? 60 : 100, n); }
  touchSettings(); renderAdmin();
}
function giftArcade(n){
  const d = arcadeDay(); d.gift = Math.min(180, (d.gift||0) + n);
  save(); renderAdmin();
}

/* Klassen & Fächer also carries the words-of-the-day switches */
function adminContent(){ return adminContentBase() + (typeof adminVocabBlock==='function' ? adminVocabBlock() : '') + (typeof adminCoachBlock==='function' ? adminCoachBlock() : ''); }
