/* ============ GAME LAYER ============
   Daily mission · XP & ranks · prize wheel · rewards · Blitz · sounds · content switches.
   Loaded before app.js; everything here runs only when called. */

Object.assign(I18N, {
  appSub:{de:'Realschule Lise Meitner · Paderborn',ru:'Realschule Lise Meitner · Падерборн',en:'Realschule Lise Meitner · Paderborn'},
  nav_today:{de:'Heute',ru:'Сегодня',en:'Today'},
  nav_learn:{de:'Lernen',ru:'Учёба',en:'Learn'},
  nav_map:{de:'Abenteuer',ru:'Путь',en:'Adventure'},
  nav_rewards:{de:'Belohnungen',ru:'Награды',en:'Rewards'},
  hello:{de:'Hallo',ru:'Привет',en:'Hi'},
  lvl:{de:'Level',ru:'Уровень',en:'Level'},
  streakDays:{de:'Tage in Folge',ru:'дней подряд',en:'day streak'},
  practisedToday:{de:'Min geübt',ru:'мин занятий',en:'min practised'},
  gadgetCore:{de:'Gadget-Zeit heute',ru:'Время гаджетов сегодня',en:'Gadget time today'},
  bonusToday:{de:'Bonus heute',ru:'Бонус сегодня',en:'Bonus today'},
  missionTitle:{de:'Deine Mission heute',ru:'Твоя миссия на сегодня',en:'Your mission today'},
  missionSub:{de:'Drei Schritte, ein Thema. Jeder Schritt zündet ein Elektron.',ru:'Три шага, одна тема. Каждый шаг зажигает электрон.',en:'Three steps, one topic. Each step lights an electron.'},
  ms_read:{de:'Lektion lesen',ru:'Прочитать урок',en:'Read the lesson'},
  ms_practice:{de:'Übungsheft schaffen',ru:'Пройти тетрадь',en:'Finish the workbook'},
  ms_test:{de:'Test bestehen',ru:'Сдать тест',en:'Pass the test'},
  ms_readHint:{de:'Erklärung lesen, Video ansehen',ru:'Прочитай объяснение, посмотри видео',en:'Read the explanation, watch the video'},
  ms_practiceHint:{de:'mindestens 60 % – beliebig oft',ru:'минимум 60 % – сколько угодно раз',en:'at least 60 % – as often as you like'},
  ms_testHint:{de:'mindestens 50 % – zählt für Gadget-Zeit',ru:'минимум 50 % – идёт в счёт времени',en:'at least 50 % – counts for gadget time'},
  ms_go:{de:'Los',ru:'Старт',en:'Go'},
  ms_done:{de:'Geschafft',ru:'Готово',en:'Done'},
  ms_allDone:{de:'Mission geschafft! Dein Atomkern ist geladen.',ru:'Миссия выполнена! Ядро заряжено.',en:'Mission complete! Your core is charged.'},
  ms_none:{de:'Heute ist kein Test mehr frei. Frag Papa nach neuen Versuchen oder übe in den Lektionen.',ru:'Сегодня свободных тестов нет. Попроси у папы новые попытки или занимайся по урокам.',en:'No test is free today. Ask dad for new attempts or practise in the lessons.'},
  moreToday:{de:'Auch heute dran',ru:'Ещё на сегодня',en:'Also up today'},
  moreSub:{de:'Zwei andere Fächer – freiwillig, bringt XP und Gadget-Zeit.',ru:'Два других предмета – по желанию, дают XP и время.',en:'Two other subjects – optional, earns XP and gadget time.'},
  weekTitle:{de:'Deine Woche',ru:'Твоя неделя',en:'Your week'},
  wheel:{de:'Glücksrad',ru:'Колесо удачи',en:'Prize wheel'},
  wheelSpins:{de:'Drehs bereit',ru:'вращений готово',en:'spins ready'},
  wheelNone:{de:'Kein Dreh bereit – schaffe deine Mission oder hol 90 % in einem Test.',ru:'Вращений нет – выполни миссию или набери 90 % в тесте.',en:'No spin ready – finish your mission or score 90 % in a test.'},
  wheelOff:{de:'Das Glücksrad macht gerade Pause.',ru:'Колесо удачи сейчас на паузе.',en:'The prize wheel is paused right now.'},
  spinNow:{de:'Drehen',ru:'Крутить',en:'Spin'},
  spinAgain:{de:'Nochmal drehen',ru:'Крутить ещё',en:'Spin again'},
  youWon:{de:'Du hast gewonnen',ru:'Ты выиграл',en:'You won'},
  toRewards:{de:'Zu meinen Belohnungen',ru:'К моим наградам',en:'To my rewards'},
  tier_silverW:{de:'Silber-Dreh',ru:'Серебряное вращение',en:'Silver spin'},
  tier_goldW:{de:'Gold-Dreh',ru:'Золотое вращение',en:'Gold spin'},
  tier_megaW:{de:'Mega-Dreh',ru:'Мега-вращение',en:'Mega spin'},
  blitz:{de:'Blitz-Runde',ru:'Блиц-раунд',en:'Blitz round'},
  blitzSub:{de:'60 Sekunden Kopfrechnen',ru:'60 секунд устного счёта',en:'60 seconds of mental maths'},
  blitzBest:{de:'Rekord',ru:'Рекорд',en:'Best'},
  blitzOver:{de:'Zeit um!',ru:'Время вышло!',en:'Time is up!'},
  blitzRight:{de:'richtig',ru:'верно',en:'correct'},
  blitzNew:{de:'Neuer Rekord!',ru:'Новый рекорд!',en:'New record!'},
  combo:{de:'Serie',ru:'Серия',en:'Combo'},
  piggy:{de:'Sparschwein',ru:'Копилка',en:'Piggy bank'},
  piggyPay:{de:'Auszahlen lassen',ru:'Попросить выплату',en:'Ask for payout'},
  piggyEmpty:{de:'Noch leer – Geld gewinnst du am Glücksrad.',ru:'Пока пусто – деньги выигрываются на колесе.',en:'Still empty – you win money on the wheel.'},
  rwMine:{de:'Meine Gewinne',ru:'Мои выигрыши',en:'My prizes'},
  rwNoneYet:{de:'Noch keine Gewinne. Dein erster Dreh wartet nach der Mission.',ru:'Выигрышей пока нет. Первое вращение ждёт после миссии.',en:'No prizes yet. Your first spin waits after the mission.'},
  rwRedeem:{de:'Einlösen',ru:'Использовать',en:'Redeem'},
  mEarned:{de:'Verdient gesamt',ru:'Заработано всего',en:'Earned in total'},
  mPaid:{de:'Ausgezahlt',ru:'Выплачено',en:'Paid out'},
  mBalance:{de:'Kontostand',ru:'На счёте',en:'Balance'},
  mAsked:{de:'angefragt',ru:'запрошено',en:'requested'},
  mStatement:{de:'Kontoauszug',ru:'Выписка',en:'Statement'},
  mWin:{de:'Gewinn am Glücksrad',ru:'Выигрыш на колесе',en:'Won on the wheel'},
  mPayout:{de:'Von Papa ausgezahlt',ru:'Папа выплатил',en:'Paid out by dad'},
  rwWaiting:{de:'Wartet auf Papa',ru:'Ждёт папу',en:'Waiting for dad'},
  rwDone:{de:'Erledigt',ru:'Выполнено',en:'Done'},
  rwInternet:{de:'Internet-Zeit',ru:'времени в интернете',en:'internet time'},
  rwJoker:{de:'Joker: ein Extra-Versuch',ru:'Джокер: одна доп. попытка',en:'Joker: one extra attempt'},
  rwSurprise:{de:'Überraschung von Papa',ru:'Сюрприз от папы',en:'Surprise from dad'},
  rwHow:{de:'So bekommst du Drehs',ru:'Как получить вращения',en:'How to earn spins'},
  rwHow1:{de:'Tagesmission geschafft → Silber-Dreh',ru:'Миссия дня выполнена → серебряное вращение',en:'Daily mission done → silver spin'},
  rwHow2:{de:'Test mit 90 % oder mehr → Silber-Dreh',ru:'Тест на 90 % и выше → серебряное вращение',en:'Test at 90 % or more → silver spin'},
  rwHow3:{de:'Test mit 100 % → Gold-Dreh mit größeren Gewinnen',ru:'Тест на 100 % → золотое вращение с призами крупнее',en:'Test at 100 % → gold spin with bigger prizes'},
  rwHow4:{de:'7 Tage in Folge → Gold-Dreh · 30 Tage → Mega-Dreh',ru:'7 дней подряд → золотое · 30 дней → мега-вращение',en:'7-day streak → gold spin · 30 days → mega spin'},
  jokerUse:{de:'Joker einsetzen',ru:'Использовать джокер',en:'Use a joker'},
  jokerHave:{de:'Für einen gesperrten Test',ru:'Для закрытого теста',en:'For a locked test'},
  spinEarned:{de:'Dreh gewonnen!',ru:'Вращение получено!',en:'Spin earned!'},
  levelUp:{de:'Level geschafft!',ru:'Новый уровень!',en:'Level up!'},
  newRank:{de:'Dein Rang',ru:'Твой ранг',en:'Your rank'},
  learnTests:{de:'Tests',ru:'Тесты',en:'Tests'},
  learnLessons:{de:'Lektionen',ru:'Уроки',en:'Lessons'},
  soundOn:{de:'Ton an',ru:'Звук вкл.',en:'Sound on'},
  soundOff:{de:'Ton aus',ru:'Звук выкл.',en:'Sound off'},
  streakBonus:{de:'Serien-Bonus',ru:'Бонус за серию',en:'Streak bonus'},
  pairHint:{de:'Tippe links, dann rechts – so verbindest du die Paare.',ru:'Нажми слева, потом справа – так соединяются пары.',en:'Tap left, then right – that links a pair.'},
  orderHint:{de:'Tippe die Karten in der richtigen Reihenfolge an.',ru:'Нажимай карточки в правильном порядке.',en:'Tap the cards in the right order.'},
  orderReset:{de:'Neu anfangen',ru:'Начать заново',en:'Start over'},
  gradeOff:{de:'Diese Klasse ist gerade ausgeschaltet.',ru:'Этот класс сейчас выключен.',en:'This grade is switched off right now.'},
  subj_musik:{de:'Musik',ru:'Музыка',en:'Music'},
  subj_kunst:{de:'Kunst',ru:'Искусство',en:'Art'},
});

/* ---------- global settings (admin) ---------- */
const DEFAULT_PRIZES = [
  {id:'t10', type:'time',  amount:10,  w:{silver:30, gold:4,  mega:0}},
  {id:'t15', type:'time',  amount:15,  w:{silver:22, gold:14, mega:0}},
  {id:'t30', type:'time',  amount:30,  w:{silver:8,  gold:24, mega:18}},
  {id:'t60', type:'time',  amount:60,  w:{silver:0,  gold:8,  mega:24}},
  {id:'m05', type:'money', amount:0.5, w:{silver:16, gold:8,  mega:0}},
  {id:'m1',  type:'money', amount:1,   w:{silver:8,  gold:18, mega:10}},
  {id:'m2',  type:'money', amount:2,   w:{silver:2,  gold:10, mega:20}},
  {id:'m5',  type:'money', amount:5,   w:{silver:0,  gold:2,  mega:14}},
  {id:'jok', type:'joker', amount:1,   w:{silver:8,  gold:6,  mega:4}},
  {id:'sur', type:'surprise', amount:1, w:{silver:2,  gold:6,  mega:10}},
  {id:'xp',  type:'xp',    amount:60,  w:{silver:4,  gold:0,  mega:0}},
];
function settings(){
  if(!ROOT.settings) ROOT.settings = {};
  const s = ROOT.settings;
  if(!Array.isArray(s.disabledGrades)) s.disabledGrades = [];
  if(!Array.isArray(s.disabledSubjects)) s.disabledSubjects = [];
  if(!s.homeGrade) s.homeGrade = 5;
  if(!s.rewards) s.rewards = {};
  const r = s.rewards;
  if(r.enabled===undefined) r.enabled = true;
  if(!r.maxSpinsPerDay) r.maxSpinsPerDay = 3;
  if(r.moneyWeeklyCap===undefined) r.moneyWeeklyCap = 5;
  if(!Array.isArray(r.prizes) || !r.prizes.length) r.prizes = JSON.parse(JSON.stringify(DEFAULT_PRIZES));
  return s;
}
function touchSettings(){ settings().updatedAt = Date.now(); save(); }
function gradeOn(g){ return !settings().disabledGrades.includes(g); }
function subjOn(s){ return !settings().disabledSubjects.includes(s); }
function testOn(x){ return !!x && gradeOn(x.grade) && subjOn(x.subject); }
function lessonOn(l){ return !!l && gradeOn(l.grade) && subjOn(l.subject); }
function activeGrades(){ return GRADES.filter(gradeOn); }
function homeGrade(){
  const g = settings().homeGrade;
  if(gradeOn(g)) return g;
  const act = activeGrades();
  return act.length ? act.reduce((a,b)=>Math.abs(b-g)<Math.abs(a-g)?b:a) : g;
}

/* ---------- per-user game state ---------- */
function gs(){
  if(typeof S.xp!=='number') S.xp = 0;
  if(!Array.isArray(S.spinLog)) S.spinLog = [];
  if(!Array.isArray(S.rewards)) S.rewards = [];
  if(!S.missions) S.missions = {};
  if(!S.blitz) S.blitz = {best:0};
  if(!S.streakPaid) S.streakPaid = {};
  return S;
}
function reducedMotion(){ return !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches); }

/* ---------- sound (tiny WebAudio synth, no files) ---------- */
let AC = null;
function muted(){ try{ return localStorage.getItem('lp_mute')==='1'; }catch(e){ return false; } }
function toggleMute(){
  try{ localStorage.setItem('lp_mute', muted()?'0':'1'); }catch(e){}
  updateSoundBtn(); if(!muted()) sfx('tap');
}
function updateSoundBtn(){
  const b = document.getElementById('soundBtn'); if(!b) return;
  b.textContent = muted() ? '🔇' : '🔊';
  b.title = muted() ? t('soundOff') : t('soundOn');
  b.setAttribute('aria-label', b.title);
}
function tone(freq, start, dur, type, vol){
  const o = AC.createOscillator(), g = AC.createGain();
  o.type = type||'sine'; o.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, AC.currentTime+start);
  g.gain.exponentialRampToValueAtTime(vol||0.12, AC.currentTime+start+0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, AC.currentTime+start+dur);
  o.connect(g); g.connect(AC.destination);
  o.start(AC.currentTime+start); o.stop(AC.currentTime+start+dur+0.02);
}
function sfx(name){
  if(muted()) return;
  try{
    AC = AC || new (window.AudioContext||window.webkitAudioContext)();
    if(AC.state==='suspended') AC.resume();
    if(name==='ok'){ tone(660,0,.12,'triangle'); tone(990,.09,.18,'triangle'); }
    else if(name==='bad'){ tone(196,0,.22,'sawtooth',.06); }
    else if(name==='tap'){ tone(520,0,.05,'triangle',.05); }
    else if(name==='tick'){ tone(880,0,.03,'square',.03); }
    else if(name==='win'){ [523,659,784,1047].forEach((f,i)=>tone(f,i*.11,.22,'triangle')); }
    else if(name==='whoosh'){ const o = AC.createOscillator(), g = AC.createGain(); o.type='sine'; o.frequency.setValueAtTime(180, AC.currentTime); o.frequency.exponentialRampToValueAtTime(900, AC.currentTime+.5);
      g.gain.setValueAtTime(.0001, AC.currentTime); g.gain.exponentialRampToValueAtTime(.07, AC.currentTime+.2); g.gain.exponentialRampToValueAtTime(.0001, AC.currentTime+.6); o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime+.65); }
    else if(name==='slice'){ const o = AC.createOscillator(), g = AC.createGain(), n = AC.currentTime; o.type = 'triangle';
      o.frequency.setValueAtTime(1600, n); o.frequency.exponentialRampToValueAtTime(380, n+.1);
      g.gain.setValueAtTime(.0001, n); g.gain.exponentialRampToValueAtTime(.06, n+.01); g.gain.exponentialRampToValueAtTime(.0001, n+.13);
      o.connect(g); g.connect(AC.destination); o.start(n); o.stop(n+.15); }
    else if(name==='shot'){ tone(880,0,.05,'square',.04); tone(440,.03,.07,'square',.03); }
    else if(name==='boom'){ tone(110,0,.18,'sawtooth',.07); tone(70,.05,.22,'sawtooth',.06); }
    else if(name==='coin'){ tone(988,0,.06,'square',.04); tone(1319,.06,.14,'square',.04); }
    else if(name==='level'){ [392,523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.09,.25,'triangle')); }
  }catch(e){}
}

/* ---------- XP & ranks ---------- */
const RANKS = [
  {i:'✨', de:'Funke',     ru:'Искра',      en:'Spark'},
  {i:'🔥', de:'Flamme',    ru:'Пламя',      en:'Flame'},
  {i:'⚡', de:'Blitz',     ru:'Молния',     en:'Lightning'},
  {i:'☄️', de:'Komet',     ru:'Комета',     en:'Comet'},
  {i:'🚀', de:'Rakete',    ru:'Ракета',     en:'Rocket'},
  {i:'⚛️', de:'Reaktor',   ru:'Реактор',    en:'Reactor'},
  {i:'🌟', de:'Stern',     ru:'Звезда',     en:'Star'},
  {i:'💥', de:'Supernova', ru:'Сверхновая', en:'Supernova'},
  {i:'🌌', de:'Galaxie',   ru:'Галактика',  en:'Galaxy'},
  {i:'👑', de:'Meitner-Meister', ru:'Мастер Мейтнер', en:'Meitner Master'},
];
function levelOf(xp){ return Math.floor((Math.sqrt(1+8*xp/120)-1)/2)+1; }
function xpAt(level){ return 120*(level-1)*level/2; }
function rankOf(level){ return RANKS[Math.min(RANKS.length-1, Math.floor((level-1)/3))]; }
let PENDING_CELEB = [];
function addXP(n){
  if(!n || n<=0) return 0;
  const before = levelOf(gs().xp);
  S.xp += Math.round(n);
  const after = levelOf(S.xp);
  if(after > before){
    grantSpin(after%5===0 ? 'gold' : 'silver', 'level');
    PENDING_CELEB.push({kind:'level', level:after});
  }
  save();
  return Math.round(n);
}

/* ---------- spins ---------- */
function newId(p){ return p+Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function grantSpin(tier, reason){
  if(!settings().rewards.enabled) return false;
  gs().spinLog.push({id:newId('s'), tier, reason, day:todayKey(), used:false});
  if(S.spinLog.length>300) S.spinLog = S.spinLog.slice(-300);
  save(); return true;
}
function spinsOpen(){ return gs().spinLog.filter(s=>!s.used); }
function testSpinsToday(){ return gs().spinLog.filter(s=>s.day===todayKey() && s.reason==='test').length; }
const TIER_RANK = {silver:1, gold:2, mega:3};
function nextSpin(){ return spinsOpen().sort((a,b)=>TIER_RANK[b.tier]-TIER_RANK[a.tier])[0] || null; }

/* ---------- streak bonuses ---------- */
function checkStreakBonus(){
  if(typeof dayStreak!=='function') return;
  const st = dayStreak(); if(st<3) return;
  const d = new Date(); d.setDate(d.getDate()-(st-1));
  const startKey = dayKeyOf(d);
  [[3,'silver'],[7,'gold'],[14,'gold'],[30,'mega'],[60,'mega'],[100,'mega']].forEach(([m,tier])=>{
    const k = m+':'+startKey;
    if(st>=m && !gs().streakPaid[k]){
      S.streakPaid[k] = todayKey();
      if(grantSpin(tier,'streak')) PENDING_CELEB.push({kind:'streak', days:m, tier});
    }
  });
  save();
}

/* ---------- daily mission ---------- */
function seededRand(str){
  let h = 2166136261;
  for(let i=0;i<str.length;i++){ h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return function(){ h += 0x6D2B79F5; let x = Math.imul(h ^ h>>>15, 1|h); x ^= x + Math.imul(x ^ x>>>7, 61|x); return ((x ^ x>>>14)>>>0)/4294967296; };
}
const CORE_SUBJ = ['math','german','english'];
const FOCUS_BY_DAY = ['other','math','german','english','math','german','english'];   // Sunday = the other subjects
function playableTests(){ return ALL_TESTS.filter(x=>!x.levelOnly && testOn(x) && attemptsLeft(x.id)>0); }
function testScore(x, rand, focus){
  const g = homeGrade();
  let s = rand();
  if(x.grade===g) s += 4; else if(Math.abs(x.grade-g)===1) s += 1.5;
  if(focus==='other' ? !CORE_SUBJ.includes(x.subject) : x.subject===focus) s += 2.2;
  const b = bestPct(x.id);
  if(b===null) s += 2; else if(b<80) s += 1.2;
  return s;
}
function pickMissionTest(rand, avoid){
  const focus = FOCUS_BY_DAY[new Date().getDay()];
  const pool = playableTests().filter(x=>x.id!==avoid);
  if(!pool.length) return null;
  return pool.map(x=>({x, s:testScore(x, rand, focus)})).sort((a,b)=>b.s-a.s)[0].x;
}
function pickMoreTests(rand, mainTest){
  const used = new Set([mainTest.subject]);
  const out = [];
  playableTests().filter(x=>x.id!==mainTest.id)
    .map(x=>({x, s:testScore(x, rand, null)})).sort((a,b)=>b.s-a.s)
    .forEach(o=>{ if(out.length<2 && !used.has(o.x.subject)){ used.add(o.x.subject); out.push(o.x.id); } });
  return out;
}
function missionLessonFor(test){
  const topics = topicsFor(test).filter(k=>lessonExists(k) && workbookFor(k).length);
  if(!topics.length) return null;
  const seen = lessonsDone();
  return topics.find(k=>!seen[k]) || topics[0];
}
function missionToday(){
  gs();
  const day = todayKey();
  let m = S.missions[day];
  if(!m){
    const rand = seededRand(day+':'+ROOT.activeUser);
    const test = pickMissionTest(rand, null);
    if(!test) return null;
    m = S.missions[day] = {test:test.id, lesson:missionLessonFor(test), done:{l:false,w:false,t:false}, paid:false, more:pickMoreTests(rand, test)};
    Object.keys(S.missions).sort().slice(0,-40).forEach(k=>delete S.missions[k]);
    save();
  }
  if(!m.done.t){                      // test no longer playable → swap in a fresh one
    const cur = testById(m.test);
    if(!cur || !testOn(cur) || attemptsLeft(m.test)<=0){
      const nt = pickMissionTest(seededRand(day+':swap:'+m.test), m.test);
      if(nt){ m.test = nt.id; if(!m.done.l && !m.done.w) m.lesson = missionLessonFor(nt); save(); }
    }
  }
  if(!m.lesson){ m.done.l = true; m.done.w = true; }   // topic without a lesson: only the test counts
  return m;
}
function missionEvent(kind, ref, pct){
  const m = (gs().missions||{})[todayKey()]; if(!m) return;
  if(kind==='lesson' && ref===m.lesson) m.done.l = true;
  if(kind==='wb' && ref===m.lesson && pct>=60){ m.done.w = true; m.done.l = true; }
  if(kind==='test' && ref===m.test && pct>=50) m.done.t = true;
  if(m.done.l && m.done.w && m.done.t && !m.paid){
    m.paid = true;
    addXP(60);
    grantSpin('silver','mission');
    PENDING_CELEB.push({kind:'mission'});
  }
  save();
}

/* ---------- prizes ---------- */
function mondayKey(d){ const x = new Date(d); const wd = (x.getDay()+6)%7; x.setDate(x.getDate()-wd); return dayKeyOf(x); }
function moneyThisWeek(){
  const wk = mondayKey(new Date());
  return gs().rewards.filter(r=>r.type==='money' && mondayKey(new Date(r.t))===wk).reduce((s,r)=>s+r.amount,0);
}
function bonusMinutesFor(day){
  return gs().rewards.filter(r=>r.type==='time' && r.status==='done' && r.doneDay===day).reduce((s,r)=>s+r.amount,0);
}
function prizePool(tier){
  const cfg = settings().rewards;
  let list = cfg.prizes.filter(p=>((p.w||{})[tier]||0)>0);
  if(moneyThisWeek() >= cfg.moneyWeeklyCap) list = list.filter(p=>p.type!=='money');
  if(!list.length) list = [{id:'xp', type:'xp', amount:60, w:{silver:1,gold:1,mega:1}}];
  return list;
}
function fmtEuro(n){ return Number(n).toLocaleString('de-DE',{style:'currency',currency:'EUR'}); }
function prizeIcon(p){ return {time:'🌐', money:'💶', joker:'🃏', surprise:'🎁', xp:'⚡'}[p.type] || '🎁'; }
function prizeShort(p){
  if(p.type==='time') return '+'+p.amount+' Min';
  if(p.type==='money') return fmtEuro(p.amount).replace(',00','');
  if(p.type==='joker') return 'Joker';
  if(p.type==='surprise') return '???';
  return '+'+p.amount+' XP';
}
function prizeLabel(p){
  if(p.type==='time') return '+'+p.amount+' '+t('min')+' '+t('rwInternet');
  if(p.type==='money') return fmtEuro(p.amount);
  if(p.type==='joker') return t('rwJoker');
  if(p.type==='surprise') return t('rwSurprise') + (p.note ? ': '+p.note : '');
  return '+'+p.amount+' XP';
}

/* ---------- the wheel ---------- */
const WHEEL_COLORS = ['#ff4d8d','#6d5cff','#19c3f0','#ffc93c','#2fd19a','#ff8a3d','#4f7cff','#e85fd0','#18b9a0','#ffae1f','#9468ff','#3aa2ff'];
let WHEEL = {rot:0, busy:false, segs:[], spin:null};
function polar(cx,cy,r,deg){ const a=(deg-90)*Math.PI/180; return [cx+r*Math.cos(a), cy+r*Math.sin(a)]; }
function wheelSVG(segs){
  const n = segs.length, a = 360/n;
  let h = '';
  segs.forEach((p,i)=>{
    const [x1,y1] = polar(160,160,150,i*a), [x2,y2] = polar(160,160,150,(i+1)*a);
    h += n===1 ? `<circle cx="160" cy="160" r="150" fill="${WHEEL_COLORS[0]}"/>`
      : `<path d="M160 160 L${x1.toFixed(1)} ${y1.toFixed(1)} A150 150 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)} Z" fill="${WHEEL_COLORS[i%WHEEL_COLORS.length]}"/>`;
    h += `<g transform="rotate(${i*a+a/2} 160 160)">
        <text x="160" y="50" text-anchor="middle" font-size="24">${prizeIcon(p)}</text>
        <text x="160" y="76" text-anchor="middle" class="wheel-lab">${esc(prizeShort(p))}</text>
      </g>`;
  });
  return `<svg viewBox="0 0 320 320" class="wheel-svg" id="wheelSvg" style="transform:rotate(${WHEEL.rot}deg)" aria-hidden="true">
    <circle cx="160" cy="160" r="158" fill="#12142e"/>${h}
    <circle cx="160" cy="160" r="150" fill="none" stroke="#12142e" stroke-width="6"/>
    <circle cx="160" cy="160" r="30" fill="#12142e"/><circle cx="160" cy="160" r="19" fill="#ffc93c"/>
  </svg>`;
}
function openWheel(){
  const sp = nextSpin();
  if(!sp || !settings().rewards.enabled){
    showModal(`<button class="close-x" onclick="closeModal()">✕</button>
      <div class="celebrate"><div class="celeb-ico">🎡</div><h3>${t('wheel')}</h3>
      <p>${settings().rewards.enabled ? t('wheelNone') : t('wheelOff')}</p>
      <div class="wheel-actions"><button class="btn primary" onclick="closeModal()">${t('ok')}</button></div></div>`, 'wheel-modal');
    return;
  }
  WHEEL.spin = sp; WHEEL.busy = false; WHEEL.rot = WHEEL.rot % 360;
  WHEEL.segs = prizePool(sp.tier).slice(0,12);
  showModal(`<button class="close-x" onclick="closeWheel()">✕</button>
    <div class="wheel-head"><span class="tier-chip tc-${sp.tier}">${t('tier_'+sp.tier+'W')}</span>
      <small id="wheelLeft">${spinsOpen().length} ${t('wheelSpins')}</small></div>
    <div class="wheel-stage"><div class="wheel-pointer"></div>${wheelSVG(WHEEL.segs)}</div>
    <div id="wheelOut" class="wheel-out"><button class="btn spin-btn" id="spinBtn" onclick="spinWheel()">${t('spinNow')}</button></div>`, 'wheel-modal');
}
function closeWheel(){ if(WHEEL.busy) return; closeModal(); if(VIEW.name==='home') renderHome(); }
function spinWheel(){
  if(WHEEL.busy || !WHEEL.spin) return;
  const sp = WHEEL.spin, segs = WHEEL.segs;
  WHEEL.busy = true;
  // decide the prize and store it BEFORE the animation – closing the tab cannot lose it
  const total = segs.reduce((s,p)=>s+(p.w[sp.tier]||1),0);
  let x = Math.random()*total, idx = segs.length-1;
  for(let i=0;i<segs.length;i++){ x -= (segs[i].w[sp.tier]||1); if(x<=0){ idx = i; break; } }
  const p = segs[idx];
  sp.used = true; sp.usedAt = Date.now();
  const rw = {id:newId('r'), t:Date.now(), day:todayKey(), type:p.type, amount:p.amount, tier:sp.tier,
              status: p.type==='xp' ? 'done' : 'won'};
  gs().rewards.push(rw);
  if(p.type==='xp') addXP(p.amount);
  save(); backupNow('reward');
  const a = 360/segs.length;
  const target = 360 - (idx*a + a/2) + (Math.random()-0.5)*a*0.5;
  const reduce = reducedMotion();
  WHEEL.rot = WHEEL.rot - (WHEEL.rot%360) + 360*(reduce?1:6) + target;
  const svg = document.getElementById('wheelSvg');
  const btn = document.getElementById('spinBtn'); if(btn) btn.disabled = true;
  let ticks = 0;
  const tk = setInterval(()=>{ if(++ticks>26) clearInterval(tk); else sfx('tick'); }, 150);
  if(svg){
    svg.style.transition = `transform ${reduce?0.6:4.6}s cubic-bezier(0.12, 0.78, 0.1, 1)`;
    svg.style.transform = `rotate(${WHEEL.rot}deg)`;
  }
  setTimeout(()=>{
    clearInterval(tk); WHEEL.busy = false; WHEEL.spin = null;
    sfx('win'); confettiBurst();
    updateTabbar();
    const more = spinsOpen().length;
    const cnt = document.getElementById('wheelLeft'); if(cnt) cnt.textContent = more+' '+t('wheelSpins');
    const out = document.getElementById('wheelOut'); if(!out) return;
    out.innerHTML = `<div class="prize-card tc-${sp.tier}">
        <div class="prize-ico">${prizeIcon(rw)}</div>
        <small>${t('youWon')}</small><b>${esc(prizeLabel(rw))}</b></div>
      <div class="wheel-actions">
        ${more ? `<button class="btn spin-btn" onclick="openWheel()">${t('spinAgain')} (${more})</button>` : ''}
        <button class="btn ghost" onclick="closeModal();navTo('rewards')">${t('toRewards')}</button></div>`;
  }, reduce?700:4750);
}

/* ---------- rewards inventory ---------- */
function jokersOpen(){ return gs().rewards.filter(r=>r.type==='joker' && r.status==='won'); }
function useJoker(testId){
  const j = jokersOpen()[0]; if(!j) return;
  j.status = 'done'; j.doneAt = Date.now(); j.doneDay = todayKey();
  j.note = (testById(testId)||{title:{de:testId}}).title.de;
  S.extra[testId] = (S.extra[testId]||0)+1; save();
  closeModal(); sfx('win'); startTest(testId);
}
function claimReward(id){
  const r = gs().rewards.find(x=>x.id===id); if(!r || r.status!=='won') return;
  r.status = 'claimed'; r.claimedAt = Date.now(); save(); sfx('tap'); renderHome();
}
/* ---------- 💶 money account: everything won − everything paid out = balance ----------
   A payout can be any amount (part of the balance). "Verdient gesamt" never goes down.
   Old saves: money prizes marked "done" before this existed count as paid (unless
   a payout already covers them, r.inPayout); prizes marked "claimed" count as a request. */
function moneyAcct(){
  const g = gs();
  if(!Array.isArray(g.payouts)) g.payouts = [];
  if(!Array.isArray(g.payReqs)) g.payReqs = [];
  const r2 = n => Math.round(n*100)/100;
  const wins = g.rewards.filter(r=>r.type==='money' && r.status!=='void');
  const earned = r2(wins.reduce((s,r)=>s+(+r.amount||0),0));
  const legacyPaid = wins.filter(r=>r.status==='done' && !r.inPayout).reduce((s,r)=>s+(+r.amount||0),0);
  const pays = g.payouts.filter(p=>!p.void);
  const paid = r2(legacyPaid + pays.reduce((s,p)=>s+(+p.amount||0),0));
  const balance = r2(earned - paid);
  const legacyAsked = wins.filter(r=>r.status==='claimed');
  const open = g.payReqs.filter(q=>q.status==='open').sort((a,b)=>b.t-a.t)[0];
  const req = open || (legacyAsked.length ? {id:'legacy', t:legacyAsked[0].claimedAt||legacyAsked[0].t,
    amount:r2(legacyAsked.reduce((s,r)=>s+(+r.amount||0),0)), legacy:true} : null);
  return {earned, paid, balance, req, pays, wins};
}
function askPayout(){
  const a = moneyAcct(); if(a.balance<=0 || a.req) return;
  gs().payReqs.push({id:newId('q'), t:Date.now(), amount:a.balance, status:'open'});
  save(); sfx('tap'); rerender();
}
function claimMoney(){ askPayout(); }          // old name, kept for safety
/* admin: book a payout of any amount; closes an open request */
function recordPayout(amount, note){
  amount = Math.round((+String(amount).replace(',','.')||0)*100)/100;
  if(!(amount>0)) return false;
  const g = gs(); moneyAcct();
  const id = newId('p');
  g.payouts.push({id, t:Date.now(), day:todayKey(), amount, note:(note||'').slice(0,80)});
  g.payReqs.forEach(q=>{ if(q.status==='open'){ q.status='done'; q.doneAt=Date.now(); } });
  g.rewards.forEach(r=>{ if(r.type==='money' && r.status==='claimed'){ r.status='done'; r.doneAt=Date.now(); r.inPayout=id; } });
  save(); return true;
}
function voidPayout(id){
  const p = (gs().payouts||[]).find(x=>x.id===id); if(!p) return;
  p.void = true; p.voidAt = Date.now(); save();
}
function moneyStatement(n){
  const a = moneyAcct();
  const rows = a.wins.map(r=>({t:r.t, amt:+r.amount, txt:t('mWin')}))
    .concat(a.pays.map(p=>({t:p.t, amt:-p.amount, txt:t('mPayout')+(p.note?' · '+p.note:'')})))
    .sort((x,y)=>y.t-x.t).slice(0, n||15);
  return rows.map(x=>`<div class="mst-row ${x.amt<0?'out':'in'}"><small>${new Date(x.t).toLocaleDateString('de-DE')}</small>
    <span>${esc(x.txt)}</span><b>${x.amt<0?'−':'+'}${fmtEuro(Math.abs(x.amt))}</b></div>`).join('');
}
function renderRewards(){
  const all = gs().rewards.slice().sort((a,b)=>b.t-a.t);
  const acct = moneyAcct();
  const open = all.filter(r=>r.type!=='money' && r.status==='won');
  const waiting = all.filter(r=>r.type!=='money' && r.status==='claimed');
  const done = all.filter(r=>r.status==='done' && r.type!=='xp' && r.type!=='money').slice(0,12);
  const spins = spinsOpen().length;
  const item = (r, action)=>`<div class="rw-item st-${r.status}">
      <span class="rw-ico">${prizeIcon(r)}</span>
      <div class="rw-txt"><b>${esc(prizeLabel(r))}</b><small>${new Date(r.t).toLocaleDateString('de-DE')} · ${t('tier_'+r.tier+'W')}</small></div>
      ${action}</div>`;
  return `<div class="rw-page">
    <h1 class="page-title">${t('nav_rewards')}</h1>
    <div class="rw-hero">
      <button class="wheel-tile ${spins?'ready':''}" onclick="openWheel()">
        <span class="wt-wheel" aria-hidden="true">🎡</span>
        <span class="wt-txt"><b>${t('wheel')}</b><small>${spins} ${t('wheelSpins')}</small></span>
      </button>
      <div class="piggy-tile">
        <span class="pg-ico" aria-hidden="true">🐷</span>
        <div class="pg-txt"><small>${t('piggy')} · ${t('mBalance')}</small><b>${fmtEuro(acct.balance)}</b>
          <span class="pg-sub">${t('mEarned')} ${fmtEuro(acct.earned)} · ${t('mPaid')} ${fmtEuro(acct.paid)}</span>
          ${acct.req?`<em>${fmtEuro(acct.req.amount)} ${t('mAsked')} · ${t('rwWaiting')}</em>`:''}</div>
        ${acct.balance>0 && !acct.req ? `<button class="btn mini" onclick="askPayout()">${t('piggyPay')}</button>` : ''}
      </div>
    </div>
    ${!acct.earned ? `<p class="soft-note">${t('piggyEmpty')}</p>`
      : `<h2 class="sec-title">💶 ${t('mStatement')}</h2><div class="m-statement">${moneyStatement(15)}</div>`}
    <h2 class="sec-title">${t('rwMine')}</h2>
    ${!all.filter(r=>r.type!=='xp' && r.type!=='money').length ? `<p class="soft-note">${t('rwNoneYet')}</p>` : ''}
    <div class="rw-list">
      ${open.map(r=>item(r, r.type==='joker'
          ? `<span class="rw-tag">${t('jokerHave')}</span>`
          : `<button class="btn mini" onclick="claimReward('${r.id}')">${t('rwRedeem')}</button>`)).join('')}
      ${waiting.map(r=>item(r, `<span class="rw-tag wait">${t('rwWaiting')}</span>`)).join('')}
      ${done.map(r=>item(r, `<span class="rw-tag ok">✓ ${t('rwDone')}</span>`)).join('')}
    </div>
    <h2 class="sec-title">${t('rwHow')}</h2>
    <ul class="how-list"><li>${t('rwHow1')}</li><li>${t('rwHow2')}</li><li>${t('rwHow3')}</li><li>${t('rwHow4')}</li></ul>
  </div>`;
}

/* ---------- the hub: "Heute" ---------- */
function atomSVG(done, mins){
  const C = 2*Math.PI*46, pct = Math.min(1, mins/DAILY_CAP);
  const reduce = reducedMotion();
  const path = 'M 20 120 a 100 40 0 1 0 200 0 a 100 40 0 1 0 -200 0';
  const orbits = [0,60,120].map((rot,i)=>{
    const on = done[i];
    return `<g transform="rotate(${rot} 120 120)">
      <ellipse cx="120" cy="120" rx="100" ry="40" class="orbit ${on?'on':''}"/>
      <circle r="${on?9:6}" class="electron ${on?'on':''}" ${reduce?'cx="220" cy="120"':''}>
        ${reduce?'':`<animateMotion dur="${(on?4.2:7.5)+i*1.1}s" repeatCount="indefinite" path="${path}" begin="-${i*1.9}s"/>`}
      </circle></g>`;
  }).join('');
  return `<svg class="atom ${done.every(Boolean)?'charged':''}" viewBox="0 0 240 240" role="img" aria-label="${t('gadgetCore')}: ${mins} / ${DAILY_CAP} ${t('min')}">
    ${orbits}
    <circle cx="120" cy="120" r="56" class="core-bg"/>
    <circle cx="120" cy="120" r="46" class="core-track"/>
    <circle cx="120" cy="120" r="46" class="core-ring" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-pct)).toFixed(1)}" transform="rotate(-90 120 120)"/>
    <text x="120" y="126" text-anchor="middle" class="core-num">${mins}</text>
    <text x="120" y="145" text-anchor="middle" class="core-lab">/ ${DAILY_CAP} ${t('min')}</text>
  </svg>`;
}
function weekStrip(){
  const names = {de:['So','Mo','Di','Mi','Do','Fr','Sa'], ru:['Вс','Пн','Вт','Ср','Чт','Пт','Сб'], en:['Su','Mo','Tu','We','Th','Fr','Sa']}[LANG] || [];
  let h = '';
  for(let i=6;i>=0;i--){
    const d = new Date(); d.setDate(d.getDate()-i);
    const k = dayKeyOf(d);
    const mins = Math.floor((S.days[k]||0)/60);
    const tests = S.results.filter(r=>resultDay(r)===k).length;
    const lvl = (mins>=20 || tests>=2) ? 3 : (mins>=8 || tests>=1) ? 2 : mins>=1 ? 1 : 0;
    h += `<div class="wk-day ${i===0?'today':''} l${lvl}" title="${mins} ${t('min')} · ${tests} ${t('tests')}">
      <span class="wk-dot">${(S.missions[k]||{}).paid ? '⚛' : ''}</span><small>${names[d.getDay()]}</small></div>`;
  }
  return `<div class="week-strip" aria-label="${t('weekTitle')}">${h}</div>`;
}
function renderToday(){
  gs(); checkStreakBonus();
  const m = missionToday();
  const lvl = levelOf(S.xp), rank = rankOf(lvl);
  const base = xpAt(lvl), next = xpAt(lvl+1);
  const streak = (typeof dayStreak==='function') ? dayStreak() : 0;
  const mins = gadgetToday();
  const bonus = bonusMinutesFor(todayKey());
  const done = m ? [m.done.l, m.done.w, m.done.t] : [false,false,false];
  const dateStr = new Date().toLocaleDateString(LANG==='ru'?'ru-RU':LANG==='en'?'en-GB':'de-DE', {weekday:'long', day:'numeric', month:'long'});
  let mission = `<p class="soft-note">${t('ms_none')}</p>`, more = '';
  if(m){
    const test = testById(m.test);
    const steps = [];
    if(m.lesson){
      steps.push({k:'l', ico:'📖', title:t('ms_read'), sub:lessonTitle(m.lesson), hint:t('ms_readHint'), go:`openLesson('${m.lesson}')`});
      steps.push({k:'w', ico:'✏️', title:t('ms_practice'), sub:lessonTitle(m.lesson), hint:t('ms_practiceHint'), go:`startWorkbook('${m.lesson}')`});
    }
    steps.push({k:'t', ico:test?test.icon:'🎯', title:t('ms_test'), sub:test?(test.title[LANG]||test.title.de):'', hint:t('ms_testHint'), go:`startTest('${m.test}')`});
    const firstOpen = steps.findIndex(s=>!m.done[s.k]);
    mission = `<ol class="mission">${steps.map((s,i)=>{
      const ok = m.done[s.k], cur = i===firstOpen;
      return `<li class="ms-step ${ok?'ok':''} ${cur?'cur':''}">
        <span class="ms-num">${ok?'✓':i+1}</span>
        <span class="ms-ico" aria-hidden="true">${s.ico}</span>
        <div class="ms-txt"><b>${s.title}</b><span>${esc(s.sub)}</span><small>${s.hint}</small></div>
        ${ok ? `<span class="ms-ok">${t('ms_done')}</span>` : `<button class="btn ${cur?'go':'ghost'} mini" onclick="${s.go}">${t('ms_go')} ▸</button>`}
      </li>`; }).join('')}</ol>
      ${m.paid ? `<div class="ms-all">⚛️ ${t('ms_allDone')}</div>` : ''}`;
    const extra = (m.more||[]).map(testById).filter(x=>x && testOn(x));
    if(extra.length) more = `<section><h2 class="sec-title">${t('moreToday')}</h2><p class="sec-sub">${t('moreSub')}</p>
      <div class="more-row">${extra.map(x=>{
        const b = bestPct(x.id), left = attemptsLeft(x.id);
        return `<button class="more-card" onclick="startTest('${x.id}')" ${left<=0?'disabled':''}>
          <span class="mc-ico" aria-hidden="true">${x.icon}</span>
          <span class="mc-txt"><small>${t('subj_'+x.subject)} · ${t('gradeShort')} ${x.grade}</small><b>${esc(x.title[LANG]||x.title.de)}</b></span>
          <span class="mc-end">${b!==null ? b+'%' : (left<=0?'🔒':'▸')}</span></button>`; }).join('')}</div></section>`;
  }
  const spins = spinsOpen().length;
  const piggy = moneyAcct().balance;
  return `<div class="hub">
    <section class="hub-top">
      <div class="core-wrap">${atomSVG(done, mins)}
        <div class="core-cap">${t('gadgetCore')}${bonus?` · <b>+${bonus} ${t('min')} ${t('bonusToday')}</b>`:''}</div></div>
      <div class="hub-info">
        <p class="eyebrow">${esc(dateStr)}</p>
        <h1>${t('hello')}, ${esc(currentUserName())}!</h1>
        <div class="rank-row">
          <span class="rank-badge">${rank.i} ${t('lvl')} ${lvl} · ${rank[LANG]||rank.de}</span>
          <div class="xpbar" title="XP"><i style="transform:scaleX(${((S.xp-base)/(next-base)).toFixed(3)})"></i></div>
          <small>${S.xp-base} / ${next-base} XP</small>
        </div>
        <div class="stat-pills">
          <span class="pill-stat"><b>🔥 ${streak}</b> ${t('streakDays')}</span>
          <span class="pill-stat"><b>⏱ ${Math.floor((S.days[todayKey()]||0)/60)}</b> ${t('practisedToday')}</span>
        </div>
        ${weekStrip()}
      </div>
    </section>
    <section>
      <h2 class="sec-title">${t('missionTitle')}</h2>
      <p class="sec-sub">${t('missionSub')}</p>
      ${mission}
    </section>
    <section class="hub-grid">
      <button class="tile tile-wheel ${spins?'ready':''}" onclick="openWheel()">
        <span class="tile-ico" aria-hidden="true">🎡</span><b>${t('wheel')}</b><small>${spins} ${t('wheelSpins')}</small></button>
      <button class="tile tile-blitz" onclick="startBlitz()">
        <span class="tile-ico" aria-hidden="true">⚡</span><b>${t('blitz')}</b><small>${t('blitzBest')}: ${S.blitz.best||0}</small></button>
      <button class="tile tile-piggy" onclick="navTo('rewards')">
        <span class="tile-ico" aria-hidden="true">🐷</span><b>${fmtEuro(piggy)}</b><small>${t('piggy')}</small></button>
      ${(typeof vocabCfg==='function' && vocabCfg().enabled && VOCAB.length) ? `<button class="tile tile-vocab" onclick="openVocabRound(vocabToday(),0,{today:true})">
        <span class="tile-ico" aria-hidden="true">🗣️</span><b>${t('vo_today')}</b><small>${vocabToday().length} ${t('vo_words')}${vd0()}</small></button>` : ''}
    </section>
    ${more}
  </div>`;
}
function vd0(){ const q = ((S.vocab||{}).quiz||{})[todayKey()]; return q===undefined ? '' : ' · 🎯 '+q+'%'; }
function showPendingCelebrations(){
  if(!PENDING_CELEB.length || !$('#modalWrap').classList.contains('hidden')) return;
  const c = PENDING_CELEB.shift();
  let body = '';
  if(c.kind==='level'){
    const r = rankOf(c.level);
    body = `<div class="celeb-ico">${r.i}</div><h3>${t('levelUp')}</h3>
      <p class="celeb-big">${t('lvl')} ${c.level}</p><p>${t('newRank')}: <b>${r[LANG]||r.de}</b></p>
      <p class="celeb-spin">🎡 ${t('spinEarned')}</p>`;
    sfx('level');
  } else if(c.kind==='mission'){
    body = `<div class="celeb-ico">⚛️</div><h3>${t('ms_allDone')}</h3><p class="celeb-spin">🎡 ${t('spinEarned')} · +60 XP</p>`;
    sfx('win');
  } else if(c.kind==='streak'){
    body = `<div class="celeb-ico">🔥</div><h3>${t('streakBonus')}</h3><p class="celeb-big">${c.days} ${t('streakDays')}</p>
      <p class="celeb-spin">🎡 ${t('tier_'+c.tier+'W')}</p>`;
    sfx('win');
  }
  confettiBurst();
  showModal(`<div class="celebrate">${body}
    <div class="wheel-actions"><button class="btn spin-btn" onclick="closeModal();openWheel()">🎡 ${t('wheel')}</button>
    <button class="btn ghost" onclick="closeModal();showPendingCelebrations()">${t('ok')}</button></div></div>`, 'celebrate-modal');
}

/* ---------- tab bar ---------- */
function updateTabbar(){
  const bar = document.getElementById('tabbar'); if(!bar) return;
  const show = (LOGGED_IN || (typeof ADMIN_OK!=='undefined' && ADMIN_OK)) && (VIEW.name==='home' || VIEW.name==='lesson');
  bar.hidden = !show;
  document.body.classList.toggle('has-tabbar', show);
  if(!show) return;
  const mode = S.mode || 'today';
  const cur = (mode==='lessons' || mode==='training') ? 'training' : mode;
  const arcBtn = bar.querySelector('[data-mode="arcade"]');
  if(arcBtn && typeof arcadeState==='function'){ const on = arcadeCfg().enabled; arcBtn.hidden = !on; if(on) arcBtn.classList.toggle('tb-locked', !arcadeState().open); }
  bar.querySelectorAll('button').forEach(b=>{
    const on = VIEW.name==='home' && b.dataset.mode===cur;
    b.classList.toggle('active', on);
    if(on) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current');
    const badge = b.querySelector('.tb-badge');
    if(badge){ const n = spinsOpen().length; badge.hidden = !n; badge.textContent = n; }
  });
}
function navTo(mode){
  sfx('tap');
  if(mode==='training'){
    if(VIEW.name==='home' && (S.mode==='lessons' || S.mode==='training')) LEARN.subj = null;   // second tap: back to all worlds
    mode = LEARN.tab;
  }
  if(typeof arcadeStop==='function') arcadeStop();
  VIEW = {name:'home', grade:VIEW.grade, lgrade:VIEW.lgrade}; SES = null;
  setMode(mode);
}

/* ---------- Blitz: 60 s mental maths ---------- */
let BL = null;
function blitzQuestion(){
  const g = homeGrade();
  const pool = g>=5 ? [qMental5, qMental5, qTimes, qTimesDiv] : g>=3 ? [qMental, qTimes, qTimesDiv] : [qAdd100, qSub100, qBridge];
  const q = pick(pool)();
  return {text:q.q.replace(/^[^:]*:\s*/,'').replace(/\s*=\s*\?.*$/,''), a:q.a};
}
function startBlitz(){
  sfx('tap');
  BL = {score:0, combo:0, bestCombo:0, q:blitzQuestion(), over:false};
  VIEW = {name:'blitz'}; updateTabbar();
  $('#app').innerHTML = `<div class="blitz">
    <div class="blitz-top"><button class="back-link" onclick="endBlitz(true)" aria-label="${t('cancelTest')}">✕</button>
      <div class="blitz-score"><b id="blScore">0</b><small>${t('blitzRight')}</small></div>
      <div class="blitz-combo" id="blCombo"></div></div>
    <div class="blitz-bar"><i id="blBar"></i></div>
    <div class="blitz-q" id="blQ"></div>
    <input id="blIn" class="blitz-in" type="text" inputmode="numeric" autocomplete="off" placeholder="?" aria-label="${t('yourAnswer')}">
    <p class="soft-note">${t('blitzSub')} · Enter ↵</p>
  </div>`;
  const inp = $('#blIn');
  inp.addEventListener('keydown', e=>{ if(e.key==='Enter') blitzAnswer(); });
  blitzPaint(); inp.focus();
  requestAnimationFrame(()=>requestAnimationFrame(()=>{ const b = $('#blBar'); if(b){ b.style.transition = 'transform 60s linear'; b.style.transform = 'scaleX(0)'; } }));
  BL.timer = setTimeout(()=>endBlitz(false), 60000);
}
function blitzPaint(){
  const q = $('#blQ'); if(!q) return;
  q.textContent = BL.q.text + ' = ?';
  q.classList.remove('pop','wrong'); void q.offsetWidth; q.classList.add('pop');
  $('#blScore').textContent = BL.score;
  $('#blCombo').textContent = BL.combo>=3 ? `🔥 ${t('combo')} ×${BL.combo}` : '';
}
function blitzAnswer(){
  if(!BL || BL.over) return;
  const inp = $('#blIn'); const v = inp.value.trim(); if(v==='') return;
  const right = normNum(v)===BL.q.a;
  if(right){ BL.score++; BL.combo++; BL.bestCombo = Math.max(BL.bestCombo, BL.combo); sfx('ok'); }
  else { BL.combo = 0; sfx('bad'); }
  inp.value = ''; BL.q = blitzQuestion(); blitzPaint();
  if(!right){ const q=$('#blQ'); q.classList.remove('pop'); void q.offsetWidth; q.classList.add('wrong'); }
  inp.focus();
}
function endBlitz(cancel){
  if(!BL) return;
  clearTimeout(BL.timer); BL.over = true;
  const b = BL; BL = null;
  if(cancel){ goHome(); return; }
  const record = b.score > (gs().blitz.best||0);
  if(record) S.blitz.best = b.score;
  const xp = addXP(b.score*3 + (record?20:0));
  save();
  goHome();
  if(record) confettiBurst();
  sfx(record?'level':'win');
  showModal(`<div class="celebrate"><div class="celeb-ico">⚡</div><h3>${t('blitzOver')}</h3>
    <p class="celeb-big">${b.score} ${t('blitzRight')}</p>
    ${record?`<p class="celeb-spin">🏆 ${t('blitzNew')}</p>`:`<p>${t('blitzBest')}: ${S.blitz.best}</p>`}
    <p>+${xp} XP${b.bestCombo>=3?` · 🔥 ${t('combo')} ×${b.bestCombo}`:''}</p>
    <div class="wheel-actions"><button class="btn spin-btn" onclick="closeModal();startBlitz()">${t('retry')}</button>
    <button class="btn ghost" onclick="closeModal();showPendingCelebrations()">${t('ok')}</button></div></div>`, 'celebrate-modal');
}

/* ---------- hooks called by app.js ---------- */
function onLessonOpened(key, firstTime){
  if(firstTime) addXP(15);
  missionEvent('lesson', key, 100);
}
function onWorkbookDone(key, pts, max){
  const pct = max ? Math.round(pts/max*100) : 0;
  const xp = addXP(pts*3);
  if(!S.wb) S.wb = {};
  S.wb[key] = Math.max(S.wb[key]||0, pct);                 // best workbook score fills the lesson card
  missionEvent('wb', key, pct);
  return xp;
}
/* returns {xp, spin} for the result screen */
function onTestDone(res){
  const out = {xp: addXP(res.pts*10 + (res.pct===100?30:0)), spin:null};
  if(res.pct>=90 && testSpinsToday() < settings().rewards.maxSpinsPerDay){
    const tier = res.pct===100 ? 'gold' : 'silver';
    if(grantSpin(tier,'test')) out.spin = tier;
  }
  missionEvent('test', res.testId, res.pct);
  return out;
}

/* ---------- brand mark: a small atom (Lise Meitner was a nuclear physicist) ---------- */
const ATOM_MARK = `<svg class="atom-mark" viewBox="0 0 48 48" aria-hidden="true">
  <g fill="none" stroke-width="2.4">
    <ellipse cx="24" cy="24" rx="21" ry="8.5" stroke="#19c3f0"/>
    <ellipse cx="24" cy="24" rx="21" ry="8.5" stroke="#ff4d8d" transform="rotate(60 24 24)"/>
    <ellipse cx="24" cy="24" rx="21" ry="8.5" stroke="#ffc93c" transform="rotate(120 24 24)"/>
  </g><circle cx="24" cy="24" r="5.5" fill="#ffc93c"/></svg>`;
