/* ============ LEARN: subject worlds · timeline path · progress fill ============
   Loaded before app.js; everything here runs only when called.
   - one chip for the current class (the other classes open on tap)
   - every subject is a "world" with its own animated scene; tapping zooms into it
   - inside a world the lessons form a path; each card fills up with the progress made */

Object.assign(I18N, {
  classWord:{de:'Klasse',ru:'Класс',en:'Year'},
  otherClasses:{de:'Andere Klassen',ru:'Другие классы',en:'Other years'},
  worldsTitle:{de:'Deine Fächer-Welten',ru:'Твои миры предметов',en:'Your subject worlds'},
  worldsSub:{de:'Tippe auf eine Welt und tauche ein.',ru:'Нажми на мир и погружайся.',en:'Tap a world and dive in.'},
  allWorlds:{de:'Alle Welten',ru:'Все миры',en:'All worlds'},
  learnPath:{de:'Lernpfad',ru:'Путь',en:'Path'},
  lessonN:{de:'Lektion',ru:'Урок',en:'Lesson'},
  st_read:{de:'Lesen',ru:'Читать',en:'Read'},
  st_wb:{de:'Üben',ru:'Практика',en:'Practise'},
  st_test:{de:'Test',ru:'Тест',en:'Test'},
  continueLearn:{de:'Weiter lernen',ru:'Продолжить',en:'Keep going'},
  startLearn:{de:'Hier starten',ru:'Начать здесь',en:'Start here'},
  pctDone:{de:'geschafft',ru:'готово',en:'done'},
  worldDone:{de:'Welt gemeistert!',ru:'Мир пройден!',en:'World mastered!'},
  noTestsHere:{de:'Für diese Klasse gibt es hier noch keine Tests.',ru:'Для этого класса здесь пока нет тестов.',en:'No tests here for this year yet.'},
  typingWorld:{de:'Tipp-Trainer',ru:'Тренажёр печати',en:'Typing trainer'},
  typingWorldSub:{de:'10 Finger, blind und schnell',ru:'10 пальцев, вслепую и быстро',en:'10 fingers, fast and blind'},
});

const LEARN = {subj:null, grade:undefined, gopen:false, tab:'lessons'};

/* colours (a → b gradient) and the point the camera flies into (x%, y% of the tile) */
const SUBJ_THEME = {
  math:{a:'#5b4bff',b:'#19c3f0'}, german:{a:'#ff4d8d',b:'#ff8a3d'}, english:{a:'#1b2a6b',b:'#3d57c9'},
  franz:{a:'#2747b8',b:'#7f9cff'}, spanisch:{a:'#c2410c',b:'#f59e0b'}, russisch:{a:'#1e2a78',b:'#0057b7'}, ukrainisch:{a:'#0a3d91',b:'#2b8cff'}, arabisch:{a:'#7a0f1e',b:'#e03a3e'},
  info:{a:'#0f172a',b:'#0e7490',z:[50,38]}, sach:{a:'#0d9488',b:'#84cc16'}, bio:{a:'#15803d',b:'#65d46e'},
  physik:{a:'#4338ca',b:'#c026d3'}, chemie:{a:'#6d28d9',b:'#0891b2'}, geo:{a:'#0369a1',b:'#10b981'},
  geschichte:{a:'#92400e',b:'#d97706'}, politik:{a:'#1d4ed8',b:'#e11d48'}, musik:{a:'#be185d',b:'#7c3aed'},
  kunst:{a:'#ea580c',b:'#db2777'},
};
function subjTheme(s){ return SUBJ_THEME[s] || {a:'#6d5cff',b:'#19c3f0'}; }

const SUBJ_SCENE = {
  math:`<svg viewBox="0 0 120 90"><circle class="an m-c" cx="60" cy="46" r="27" fill="none" stroke="#ffc93c" stroke-width="3" stroke-linecap="round" stroke-dasharray="170"/>
    <path class="an m-t" d="M60 22L82 60H38Z" fill="rgba(255,255,255,.16)" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>
    <text class="an m-s s1" x="12" y="30">+</text><text class="an m-s s2" x="96" y="28">×</text><text class="an m-s s3" x="14" y="80">÷</text><text class="an m-s s4" x="96" y="80">π</text></svg>`,
  german:`<svg viewBox="0 0 120 90"><path d="M60 32C48 24 30 24 18 30V76C30 70 48 70 60 78Z" fill="#fff"/><path d="M60 32C72 24 90 24 102 30V76C90 70 72 70 60 78Z" fill="#ffe3ec"/>
    <path class="an g-flip" d="M60 32C72 24 90 24 102 30V76C90 70 72 70 60 78Z" fill="#fff"/>
    <path d="M26 42h24M26 50h24M26 58h16" stroke="#ff4d8d" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
    <text class="an g-l l1" x="34" y="24">A</text><text class="an g-l l2" x="58" y="20">ß</text><text class="an g-l l3" x="82" y="24">ä</text></svg>`,
  english:`<svg viewBox="0 0 120 90"><g opacity=".9"><rect width="120" height="90" fill="#fff"/><rect y="0.0" width="120" height="6.92" fill="#b22234"/><rect y="13.85" width="120" height="6.92" fill="#b22234"/><rect y="27.69" width="120" height="6.92" fill="#b22234"/><rect y="41.54" width="120" height="6.92" fill="#b22234"/><rect y="55.38" width="120" height="6.92" fill="#b22234"/><rect y="69.23" width="120" height="6.92" fill="#b22234"/><rect y="83.08" width="120" height="6.92" fill="#b22234"/><rect width="56" height="48.5" fill="#3c3b6e"/><g fill="#fff"><circle cx="6" cy="5" r="1.6"/><circle cx="15" cy="5" r="1.6"/><circle cx="24" cy="5" r="1.6"/><circle cx="33" cy="5" r="1.6"/><circle cx="42" cy="5" r="1.6"/><circle cx="51" cy="5" r="1.6"/><circle cx="10.5" cy="13" r="1.6"/><circle cx="19.5" cy="13" r="1.6"/><circle cx="28.5" cy="13" r="1.6"/><circle cx="37.5" cy="13" r="1.6"/><circle cx="46.5" cy="13" r="1.6"/><circle cx="6" cy="21" r="1.6"/><circle cx="15" cy="21" r="1.6"/><circle cx="24" cy="21" r="1.6"/><circle cx="33" cy="21" r="1.6"/><circle cx="42" cy="21" r="1.6"/><circle cx="51" cy="21" r="1.6"/><circle cx="10.5" cy="29" r="1.6"/><circle cx="19.5" cy="29" r="1.6"/><circle cx="28.5" cy="29" r="1.6"/><circle cx="37.5" cy="29" r="1.6"/><circle cx="46.5" cy="29" r="1.6"/><circle cx="6" cy="37" r="1.6"/><circle cx="15" cy="37" r="1.6"/><circle cx="24" cy="37" r="1.6"/><circle cx="33" cy="37" r="1.6"/><circle cx="42" cy="37" r="1.6"/><circle cx="51" cy="37" r="1.6"/><circle cx="10.5" cy="45" r="1.6"/><circle cx="19.5" cy="45" r="1.6"/><circle cx="28.5" cy="45" r="1.6"/><circle cx="37.5" cy="45" r="1.6"/><circle cx="46.5" cy="45" r="1.6"/></g></g>
    <g class="an e-b b1"><rect x="10" y="12" width="60" height="28" rx="11" fill="#fff"/><path d="M26 40l-5 11 16-11z" fill="#fff"/><text x="40" y="32" text-anchor="middle">Hello!</text></g>
    <g class="an e-b b2"><rect x="60" y="48" width="48" height="26" rx="11" fill="#ffc93c"/><path d="M94 74l7 9-18-9z" fill="#ffc93c"/><text x="84" y="66" text-anchor="middle">Hi!</text></g></svg>`,
  franz:`<svg viewBox="0 0 120 90"><g class="an f-fl"><rect x="18" y="18" width="28" height="56" rx="3" fill="#0055A4"/><rect x="46" y="18" width="28" height="56" fill="#fff"/><rect x="74" y="18" width="28" height="56" rx="3" fill="#EF4135"/></g>
    <path d="M60 12L49 78M60 12L71 78M52.500 58h15M55 42h10M44 78h32" stroke="#12142e" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <text class="an g-l l2 dark" x="84" y="14">oui!</text></svg>`,
  spanisch:`<svg viewBox="0 0 120 90"><rect x="14" y="16" width="92" height="58" rx="9" fill="#AA151B"/><rect x="14" y="31" width="92" height="28" fill="#F1BF00"/>
    <g class="an sp-sun"><circle cx="60" cy="45" r="9" fill="#fff"/><path d="M60 29v-6M60 67v-6M44 45h-6M82 45h-6M49 34l-4-4M75 60l-4-4M71 34l4-4M45 60l4-4" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>
    <text class="an g-l l1" x="18" y="12">¡Hola!</text></svg>`,
  russisch:`<svg viewBox="0 0 120 90"><defs><clipPath id="ruClip"><circle cx="60" cy="46" r="33"/></clipPath>
    <radialGradient id="ruSh" cx=".34" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></radialGradient></defs>
    <g clip-path="url(#ruClip)"><g class="an r-band">${[0,1,2].map(i=>`<g transform="translate(${27+i*66} 13)"><rect width="33.500" height="22.200" fill="#fff"/><rect y="22" width="33.500" height="22.200" fill="#0039A6"/><rect y="44" width="33.500" height="22.200" fill="#D52B1E"/>
      <rect x="33" width="33.500" height="33.200" fill="#0057B7"/><rect x="33" y="33" width="33.500" height="33.200" fill="#FFD700"/></g>`).join('')}</g>
    <g fill="none" stroke="rgba(255,255,255,.4)" stroke-width="1"><ellipse cx="60" cy="46" rx="12" ry="33"/><ellipse cx="60" cy="46" rx="24" ry="33"/><path d="M27 46h66"/></g>
    <circle cx="60" cy="46" r="33" fill="url(#ruSh)"/></g>
    <circle cx="60" cy="46" r="33" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2"/>
    <g class="an r-orb"><text x="60" y="11" text-anchor="middle">Я</text></g><g class="an r-orb o2"><text x="60" y="11" text-anchor="middle">Ї</text></g><g class="an r-orb o3"><text x="60" y="11" text-anchor="middle">Ж</text></g></svg>`,
  ukrainisch:`<svg viewBox="0 0 120 90"><g class="an f-fl"><rect x="20" y="22" width="80" height="50" rx="5" fill="#FFD700" stroke="#fff" stroke-width="2"/><path d="M21 47V27a4 4 0 0 1 4-4h70a4 4 0 0 1 4 4v20z" fill="#0057B7"/></g>
    <path d="M88 84V58" stroke="#2e9e4f" stroke-width="3.5" stroke-linecap="round"/><path d="M88 72c-7-1-10-5-10-9 6 0 9 3 10 9z" fill="#2e9e4f"/>
    <g class="an u-sun">${Array.from({length:12},(_,i)=>`<ellipse cx="88" cy="42" rx="3.4" ry="7.5" fill="#ffc400" transform="rotate(${i*30} 88 54)"/>`).join('')}</g><circle cx="88" cy="54" r="7" fill="#6b3e12"/>
    <text class="an g-l l1" x="10" y="16">Ї</text><text class="an g-l l2" x="52" y="14">Є</text><text class="an g-l l3" x="24" y="88">Ґ</text></svg>`,
  arabisch:`<svg viewBox="0 0 120 90"><g class="an f-fl"><rect x="20" y="20" width="80" height="52" rx="5" fill="#fff" stroke="#fff" stroke-width="2"/>
    <path d="M21 33V25a4 4 0 0 1 4-4h70a4 4 0 0 1 4 4v8z" fill="#ED1C24"/><path d="M21 59h78v8a4 4 0 0 1-4 4H25a4 4 0 0 1-4-4z" fill="#ED1C24"/>
    <path class="an a-cedar" fill="#00A651" d="M60 35l-3 3.9h1.8l-5.3 4.3h2.8l-7 4.8h3.8l-8.4 5.2h12.3v2.6h6v-2.6h12.3l-8.4-5.2h3.8l-7-4.8h2.8l-5.3-4.3h1.8z"/></g>
    <text class="an g-l l1 arl" x="12" y="16">ع</text><text class="an g-l l2 arl" x="104" y="16">ب</text><text class="an g-l l3 arl" x="106" y="88">ش</text></svg>`,
  vocab:`<div class="vo-deck"><i class="an d1">Wort</i><i class="an d2">слово</i><i class="an d3">word</i><i class="an d4" lang="ar" dir="rtl">كَلِمَة</i></div>`,
  info:`<div class="lap"><div class="lap-lid"><div class="lap-scr"><i></i><i></i><i></i><b>&lt;/&gt;</b></div></div><div class="lap-base"></div></div>`,
  sach:`<svg viewBox="0 0 120 90"><g fill="rgba(255,255,255,.45)"><circle cx="24" cy="24" r="3"/><circle cx="94" cy="20" r="2.500"/><circle cx="100" cy="62" r="3"/><circle cx="22" cy="70" r="2.500"/><circle cx="70" cy="78" r="2"/></g>
    <g class="an sa-m"><circle cx="54" cy="42" r="19" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="4"/><path d="M68 56l17 17" stroke="#fff" stroke-width="7" stroke-linecap="round"/>
    <path d="M54 31l3.400 7 7.600 1-5.500 5.300 1.300 7.600-6.800-3.600-6.800 3.600 1.300-7.600-5.500-5.300 7.600-1z" fill="#ffc93c"/></g></svg>`,
  bio:`<svg viewBox="0 0 120 90"><path d="M22 80H98" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>
    <g class="an b-plant"><path d="M60 80V34" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M60 60C44 58 35 48 35 37 49 37 60 46 60 60Z" fill="#eaffd0"/>
    <path d="M60 50C76 48 85 38 85 27 71 27 60 36 60 50Z" fill="#fff"/><circle cx="60" cy="28" r="9" fill="#ffc93c"/><circle cx="60" cy="28" r="3.500" fill="#ff8a3d"/></g>
    <g class="an b-fly"><path d="M0 0C-9-11-15-2 0 5 15-2 9-11 0 0Z" fill="#ff4d8d"/></g></svg>`,
  physik:`<svg viewBox="0 0 120 90"><path d="M22 14H98" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <g class="an p-l"><path d="M36 14V56" stroke="#fff" stroke-width="2"/><circle cx="36" cy="62" r="8" fill="#ffc93c"/></g>
    <path d="M52 14V56M68 14V56" stroke="#fff" stroke-width="2"/><circle cx="52" cy="62" r="8" fill="#fff"/><circle cx="68" cy="62" r="8" fill="#fff"/>
    <g class="an p-r"><path d="M84 14V56" stroke="#fff" stroke-width="2"/><circle cx="84" cy="62" r="8" fill="#19c3f0"/></g>
    <path class="an p-z" d="M106 30l-9 13h7l-4 12 13-17h-7l4-8z" fill="#ffc93c"/></svg>`,
  chemie:`<svg viewBox="0 0 120 90"><path d="M44 54h32l10 17a5 5 0 0 1-4 8H38a5 5 0 0 1-4-8z" fill="#2fd19a"/>
    <path d="M50 12h20M54 12v22L34 71a5 5 0 0 0 4 8h44a5 5 0 0 0 4-8L66 34V12" fill="rgba(255,255,255,.14)" stroke="#fff" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>
    <circle class="an c-b b1" cx="52" cy="68" r="3" fill="#fff"/><circle class="an c-b b2" cx="62" cy="72" r="4" fill="#fff"/><circle class="an c-b b3" cx="70" cy="66" r="2.500" fill="#fff"/></svg>`,
  geo:`<svg viewBox="0 0 120 90"><defs><clipPath id="geClip"><circle cx="60" cy="46" r="31"/></clipPath></defs><circle cx="60" cy="46" r="31" fill="#1479e0"/>
    <g clip-path="url(#geClip)"><g class="an ge-land" fill="#8df0a4">${[0,1].map(i=>`<g transform="translate(${i*124} 0)"><path d="M30 30q10-10 22-4 6 8-2 14-4 10-14 6-10-6-6-16z"/><path d="M62 52q12-6 18 4 2 12-8 16-12 0-10-20z"/><path d="M96 26q10-4 16 4-2 10-12 8-8-4-4-12z"/><path d="M110 56q8 0 10 8-6 8-12 2-2-6 2-10z"/></g>`).join('')}</g>
    <circle cx="60" cy="46" r="31" fill="url(#ruSh)"/></g>
    <ellipse class="an ge-ring" cx="60" cy="46" rx="46" ry="12" fill="none" stroke="#fff" stroke-width="1.600" stroke-dasharray="3 6"/>
    <g class="an ge-pin"><path d="M60 8c-5 0-9 4-9 9 0 7 9 15 9 15s9-8 9-15c0-5-4-9-9-9z" fill="#ff4d8d"/><circle cx="60" cy="17" r="3.500" fill="#fff"/></g></svg>`,
  geschichte:`<svg viewBox="0 0 120 90"><g class="an h-g"><path d="M42 14h36M42 78h36" stroke="#fff" stroke-width="5" stroke-linecap="round"/>
    <path d="M46 16C46 34 58 41 60 46 62 41 74 34 74 16Z" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"/>
    <path d="M46 76C46 58 58 51 60 46 62 51 74 58 74 76Z" fill="rgba(255,255,255,.22)" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"/>
    <path d="M52 18h16C68 30 61 36 60 40 59 36 52 30 52 18Z" fill="#ffc93c" opacity=".8"/><path d="M50 76C50 66 60 62 60 62S70 66 70 76Z" fill="#ffc93c"/>
    <path class="an h-s" d="M60 44V64" stroke="#ffc93c" stroke-width="2" stroke-dasharray="3 3"/></g></svg>`,
  politik:`<svg viewBox="0 0 120 90"><g class="an po-b"><rect x="46" y="6" width="28" height="32" rx="3" fill="#ffc93c"/><path d="M53 21l5 5 9-10" stroke="#161a3a" stroke-width="3.500" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>
    <rect x="28" y="44" width="64" height="36" rx="7" fill="#fff"/><rect x="43" y="42" width="34" height="6" rx="3" fill="#161a3a"/>
    <path d="M48 64h24" stroke="#c9cdf0" stroke-width="4" stroke-linecap="round"/></svg>`,
  musik:`<svg viewBox="0 0 120 90"><rect class="an mu-b b1" x="20" y="34" width="11" height="44" rx="5.500" fill="#fff"/><rect class="an mu-b b2" x="36" y="22" width="11" height="56" rx="5.500" fill="#ffc93c"/>
    <rect class="an mu-b b3" x="52" y="40" width="11" height="38" rx="5.500" fill="#fff"/><rect class="an mu-b b4" x="68" y="28" width="11" height="50" rx="5.500" fill="#19c3f0"/>
    <rect class="an mu-b b5" x="84" y="44" width="11" height="34" rx="5.500" fill="#fff"/><text class="an g-l l1" x="96" y="26">♪</text><text class="an g-l l3" x="12" y="24">♫</text></svg>`,
  kunst:`<svg viewBox="0 0 120 90"><path class="an k-s s1" d="M14 70C30 18 90 18 106 70" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="150"/>
    <path class="an k-s s2" d="M27 72C39 34 81 34 93 72" fill="none" stroke="#ffc93c" stroke-width="7" stroke-linecap="round" stroke-dasharray="112"/>
    <path class="an k-s s3" d="M40 74C47 50 73 50 80 74" fill="none" stroke="#19c3f0" stroke-width="7" stroke-linecap="round" stroke-dasharray="74"/>
    <g class="an k-br"><path d="M88 10l14 14-18 22-10-10z" fill="#fff"/><path d="M74 36l10 10-9 5-6-6z" fill="#161a3a"/></g></svg>`,
  wordgames:`<div class="wg-mini">${[['W',0,0],['O',1,0],['R',2,0],['T',3,0],['Я',1,1],['K',3,1],['ب',1,2],['A',3,2],['Ї',0,2]].map(([c,x,y],i)=>`<i class="an" style="--x:${x};--y:${y};--i:${i}">${c}</i>`).join('')}</div>`,
  typing:`<div class="kbd-mini">${'QWERTZ'.split('').map((c,i)=>`<i class="an" style="--i:${i}">${c}</i>`).join('')}<b class="an"></b></div>`,
};
function subjScene(s){ return `<div class="sc sc-${s}" aria-hidden="true">${SUBJ_SCENE[s] || `<span class="sc-emo an">${SUBJECT_ICON[s]||'✨'}</span>`}</div>`; }

/* ---------- progress ---------- */
let LT_INDEX = null;                       // lesson key → ids of the tests that practise it
function lessonTests(key){
  if(!LT_INDEX){
    LT_INDEX = {};
    ALL_TESTS.forEach(x=>{
      if(x.levelOnly) return;
      let topics = []; try { topics = topicsFor(x); } catch(e){}
      topics.forEach(k=>{ (LT_INDEX[k] = LT_INDEX[k] || []).push(x.id); });
    });
  }
  return LT_INDEX[key] || [];
}
let BEST_CACHE = null, BEST_N = -1;
function bestMap(){
  if(BEST_CACHE && BEST_N===S.results.length) return BEST_CACHE;
  BEST_CACHE = {}; BEST_N = S.results.length;
  S.results.forEach(r=>{ if(r.practice) return; if(!(r.testId in BEST_CACHE) || r.pct>BEST_CACHE[r.testId]) BEST_CACHE[r.testId] = r.pct; });
  return BEST_CACHE;
}
/* a lesson is "made" in three thirds: read it · practise in the workbook · pass a test on it */
function lessonProgress(key){
  const read = lessonsDone()[key] ? 1 : 0;
  const ids = lessonTests(key).filter(id=>testOn(testById(id)));
  if(!ids.length) return {p:read, read, wb:null, test:null};
  const wb = Math.min(100, Math.max((S.wb||{})[key]||0, ((S.coach||{})[key]||{}).best||0))/100;   // workbook or step-by-step training
  const bm = bestMap();
  const test = Math.max(0, ...ids.map(id=>bm[id]||0))/100;
  return {p:(read+wb+test)/3, read, wb, test};
}
function learnGrade(){
  let g = LEARN.grade;
  if(g===undefined || (g!==0 && !gradeOn(g))) g = LEARN.grade = homeGrade();
  return g;
}
function subjLessons(subj, grade){ return Object.values(LESSONS).filter(l=>l.subject===subj && gradeOn(l.grade) && (grade===0 || l.grade===grade)); }
function subjTests(subj, grade){ return ALL_TESTS.filter(x=>x.subject===subj && !x.levelOnly && gradeOn(x.grade) && (grade===0 || x.grade===grade)); }
function subjProgress(subj, grade){
  const ls = subjLessons(subj, grade), ts = subjTests(subj, grade);
  if(ls.length) return ls.reduce((s,l)=>s+lessonProgress(l.key).p,0)/ls.length;
  if(ts.length){ const bm = bestMap(); return ts.reduce((s,x)=>s+(bm[x.id]||0),0)/ts.length/100; }
  return 0;
}
function learnSubjects(grade){ return SUBJECT_ORDER.filter(s=>subjOn(s) && (subjLessons(s,grade).length || subjTests(s,grade).length)); }

/* ---------- class chip: only the current class shows, the rest open on tap ---------- */
function gradeChip(){
  const g = learnGrade();
  const others = activeGrades().filter(x=>x!==g);
  const label = g===0 ? `✨ ${t('allGrades')}` : `${GRADE_ICON[g]} ${t('classWord')} ${g}`;
  return `<div class="grade-pick ${LEARN.gopen?'open':''}">
    <button class="gp-cur" onclick="toggleGrades()" aria-expanded="${LEARN.gopen}">${label}<span class="gp-caret" aria-hidden="true">▾</span></button>
    ${LEARN.gopen ? `<div class="gp-more"><small>${t('otherClasses')}</small>
      ${others.map(x=>`<button class="gtab" onclick="setLearnGrade(${x})">${GRADE_ICON[x]} ${t('gradeShort')} ${x}</button>`).join('')}
      ${g!==0 ? `<button class="gtab" onclick="setLearnGrade(0)">✨ ${t('allGrades')}</button>` : ''}</div>` : ''}
  </div>`;
}
function toggleGrades(){ sfx('tap'); LEARN.gopen = !LEARN.gopen; renderHome(true); }
function setLearnGrade(g){ sfx('tap'); LEARN.grade = g; LEARN.gopen = false; renderHome(true); }
function setLearnTab(tab){ LEARN.tab = tab; S.mode = tab; save(); renderHome(true); }

/* ---------- overview: the worlds ---------- */
function nextLessonHint(grade){
  let started = null, fresh = null;
  for(const s of learnSubjects(grade)){
    for(const l of orderedLessons(s, grade)){
      const p = lessonProgress(l.key).p;
      if(p>0 && p<0.995 && !started) started = l;
      if(p===0 && !fresh) fresh = l;
    }
    if(started) break;
  }
  return started ? {l:started, fresh:false} : fresh ? {l:fresh, fresh:true} : null;
}
function ringSVG(p, size){
  const r = 15.5, c = 2*Math.PI*r;
  return `<svg class="ring" viewBox="0 0 36 36" width="${size}" height="${size}" aria-hidden="true"><circle cx="18" cy="18" r="${r}" class="ring-bg"/>
    <circle cx="18" cy="18" r="${r}" class="ring-fg" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c*(1-p)).toFixed(1)}" transform="rotate(-90 18 18)"/></svg>`;
}
function renderWorlds(){
  const grade = learnGrade();
  const subs = learnSubjects(grade);
  const hint = nextLessonHint(grade);
  let html = `<div class="learn-head"><div><h1 class="page-title">${t('worldsTitle')}</h1><p class="sec-sub" style="margin:4px 0 0">${t('worldsSub')}</p></div>${gradeChip()}</div>`;
  if(typeof searchBarHTML==='function') html += searchBarHTML();
  if(hint){
    const th = subjTheme(hint.l.subject), p = lessonProgress(hint.l.key).p;
    html += `<button class="resume" style="--a:${th.a};--b:${th.b};--p:${p.toFixed(3)}" onclick="LEARN.subj='${hint.l.subject}';openLesson('${hint.l.key}')">
      <span class="resume-fill" aria-hidden="true"></span>
      <span class="resume-ico" aria-hidden="true">${SUBJECT_ICON[hint.l.subject]}</span>
      <span class="resume-txt"><small>${hint.fresh?t('startLearn'):t('continueLearn')} · ${t('subj_'+hint.l.subject)}</small><b>${esc(lessonTitle(hint.l.key))}</b></span>
      <span class="resume-go">${hint.fresh ? '▶' : Math.round(p*100)+'%'}</span></button>`;
  }
  html += bookShelf(grade);
  html += `<div class="worlds">`;
  subs.forEach((s,i)=>{
    const th = subjTheme(s), p = subjProgress(s, grade);
    const nl = subjLessons(s, grade).length, nt = subjTests(s, grade).length;
    html += `<button class="portal ${p>=0.995?'full':''}" style="--a:${th.a};--b:${th.b};--i:${i}" onclick="enterSubject('${s}',this)" aria-label="${t('subj_'+s)}">
      ${subjScene(s)}
      <span class="portal-foot"><b>${t('subj_'+s)}</b>
        <small>${nl ? nl+' '+t('lessonsWord') : ''}${nl&&nt?' · ':''}${nt ? nt+' '+t('tests') : ''}</small>
        <span class="portal-bar"><i style="transform:scaleX(${p.toFixed(3)})"></i></span></span>
      <span class="portal-pct">${p>=0.995 ? '✓' : Math.round(p*100)+'%'}</span></button>`;
  });
  if(typeof openVocab==='function' && vocabCfg().enabled && VOCAB.length){
    html += `<button class="portal portal-vocab" style="--a:#134e4a;--b:#14b8a6;--i:${subs.length}" onclick="openVocab()" aria-label="${t('vo_title')}">
      ${subjScene('vocab')}<span class="portal-foot"><b>🗣️ ${t('vo_title')}</b><small>${t('vo_todaySub')}</small>
      <span class="portal-bar"><i style="transform:scaleX(${vocabProgress().toFixed(3)})"></i></span></span></button>`;
  }
  if(typeof openWordGames==='function' && WORDBANK.length){
    html += `<button class="portal portal-wg" style="--a:#7c2d92;--b:#f59e0b;--i:${subs.length}" onclick="openWordGames()" aria-label="${t('wg_title')}">
      ${subjScene('wordgames')}<span class="portal-foot"><b>🧩 ${t('wg_title')}</b><small>${t('wg_worldSub')}</small></span></button>`;
  }
  if(typeof openTyping==='function'){
    html += `<button class="portal portal-type" style="--a:#111634;--b:#3b2fb3;--i:${subs.length}" onclick="openTyping()" aria-label="${t('typingWorld')}">
      ${subjScene('typing')}<span class="portal-foot"><b>⌨️ ${t('typingWorld')}</b><small>${t('typingWorldSub')}</small>
      <span class="portal-bar"><i style="transform:scaleX(${typingProgress().toFixed(3)})"></i></span></span></button>`;
  }
  html += `</div>`;
  if(!subs.length) html += `<p class="soft-note">${t('gradeOff')}</p>`;
  return html;
}

/* fly into a world: the tile grows from where it sits until it covers the screen */
function enterSubject(s, el){
  if(LEARN.busy) return;
  const go = ()=>{ LEARN.subj = s; LEARN.busy = false; S.mode = LEARN.tab; save(); renderHome(); };
  if(!el || reducedMotion()){ sfx('tap'); go(); return; }
  LEARN.busy = true; sfx('whoosh');
  el.classList.add('entering');
  const r = el.getBoundingClientRect(), th = subjTheme(s), z = th.z || [50,42];
  const fly = document.createElement('div');
  fly.className = 'portal-fly';
  fly.style.cssText = `left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;--a:${th.a};--b:${th.b};transform-origin:${z[0]}% ${z[1]}%`;
  fly.innerHTML = subjScene(s);
  fly.firstElementChild.classList.add('play');
  document.body.appendChild(fly);
  const ox = r.left + r.width*z[0]/100, oy = r.top + r.height*z[1]/100;
  const scale = Math.max(innerWidth/r.width, innerHeight/r.height) * (s==='info' ? 3.4 : 2.3);
  const open = s==='info' ? 420 : 160;                         // the laptop opens first
  setTimeout(()=>{
    fly.style.transform = `translate(${innerWidth/2-ox}px,${innerHeight/2-oy}px) scale(${scale.toFixed(2)})`;
    fly.classList.add('go');
  }, open);
  setTimeout(()=>{ go(); fly.classList.add('out'); }, open+520);
  setTimeout(()=>fly.remove(), open+820);
}
function leaveSubject(){ sfx('tap'); LEARN.subj = null; renderHome(); }

/* ---------- inside a world ---------- */
function stepChip(ico, label, v){
  if(v===null) return '';
  const cls = v>=0.995 ? 'on' : v>0 ? 'half' : '';
  return `<i class="${cls}">${ico} ${label}${v>0 && v<0.995 ? ' '+Math.round(v*100)+'%' : ''}${v>=0.995?' ✓':''}</i>`;
}
/* his real school book for this subject and class, if one is registered (js/pack_buch_*.js) */
function bookFor(subj, grade){ return (typeof BOOKS!=='undefined' && BOOKS.find(b=>b.subject===subj && (grade===0 || b.grade===grade))) || null; }
/* lessons in the order he meets them: book chapters first, then everything else */
function orderedLessons(subj, grade){
  const ls = subjLessons(subj, grade), book = bookFor(subj, grade);
  if(!book) return ls;
  const by = {}; ls.forEach(l=>{ by[l.key] = l; });
  const out = [], used = {};
  book.chapters.forEach(ch=>(ch.lessons||[]).forEach(k=>{ if(by[k] && !used[k]){ used[k] = true; out.push(by[k]); } }));
  ls.forEach(l=>{ if(!used[l.key]) out.push(l); });
  return out;
}
function tlRow(l, pr, i, cur, grade){
  const done = pr.p>=0.995, hasVid = !!videosForLesson(l.key);
  const cb = (typeof coachBest==='function') ? coachBest(l.key) : null;
  return `<li class="tl-item ${done?'done':''} ${cur?'cur':''} ${pr.p>0?'started':''}" style="--p:${pr.p.toFixed(3)};--i:${Math.min(i,14)}">
      <span class="tl-node" aria-hidden="true">${done?'✓':i+1}</span>
      <button class="tl-card" onclick="openLesson('${l.key}')">
        <span class="tl-fill" aria-hidden="true"></span>
        <span class="tl-top"><small>${t('lessonN')} ${i+1}${grade===0?' · '+t('gradeShort')+' '+l.grade:''}${hasVid?' · 🎬':''}${cb!==null?' · '+'★'.repeat(coachStars(cb)):''}</small><b class="tl-pct">${done?'★ 100%':Math.round(pr.p*100)+'%'}</b></span>
        <span class="tl-title">${esc(lessonTitle(l.key))}</span>
        <span class="tl-steps">${stepChip('📖',t('st_read'),pr.read)}${stepChip('✏️',t('st_wb'),pr.wb)}${stepChip('🎯',t('st_test'),pr.test)}</span>
      </button></li>`;
}
function renderPath(subj, grade){
  const ls = orderedLessons(subj, grade);
  if(!ls.length) return `<p class="soft-note">${t('noLessons')}</p>`;
  let firstOpen = -1;
  const rows = ls.map((l,i)=>{ const pr = lessonProgress(l.key); if(firstOpen<0 && pr.p<0.995) firstOpen = i; return {l, pr, i}; });
  const book = bookFor(subj, grade);
  if(!book) return `<ol class="tl">${rows.map(r=>tlRow(r.l, r.pr, r.i, r.i===firstOpen, grade)).join('')}</ol>`;
  const by = {}; rows.forEach(r=>{ by[r.l.key] = r; });
  const used = {};
  const group = (n, small, title, rs, ci)=>{
    const made = rs.filter(r=>r.pr.p>=0.995).length, open = rs.some(r=>r.i===firstOpen) || LEARN.chap===subj+':'+ci;
    return `<details class="chap ${made===rs.length?'full':''}" ${open?'open':''} ontoggle="if(this.open) LEARN.chap='${subj}:${ci}'">
      <summary><span class="chap-n" aria-hidden="true">${n}</span><span class="chap-t"><small>${small}</small><b>${esc(title)}</b></span>
        <span class="chap-c">${made}/${rs.length}</span></summary>
      <ol class="tl">${rs.map(r=>tlRow(r.l, r.pr, r.i, r.i===firstOpen, grade)).join('')}</ol></details>`;
  };
  let html = `<div class="book-strip"><span class="book-mini" style="--c1:${book.color?book.color[0]:'#6d5cff'};--c2:${book.color?book.color[1]:'#19c3f0'}" aria-hidden="true"></span>
    <span><small>${t('bk_fits')}</small><b>${esc(book.title)}</b><i>${esc(book.pub||'')}${book.ed?' · '+esc(book.ed):''}</i></span></div>`;
  book.chapters.forEach((ch,ci)=>{
    const rs = (ch.lessons||[]).map(k=>by[k]).filter(r=>r && !used[r.l.key]);
    if(!rs.length) return;
    rs.forEach(r=>{ used[r.l.key] = true; });
    html += group(ch.n!==undefined ? ch.n : ci+1, t(book.unitWord==='unit'?'bk_unit':'bk_chapter')+' '+(ch.n!==undefined ? ch.n : ci+1), (ch.title && (ch.title[LANG]||ch.title.de)) || '', rs, ci);
  });
  const rest = rows.filter(r=>!used[r.l.key]);
  if(rest.length) html += group('+', t('bk_more'), t('subj_'+subj), rest, 'x');
  return html + `<p class="book-note">${t('bk_note')}</p>`;
}
/* the shelf on the worlds page: one tile per school book */
function bookShelf(grade){
  if(typeof BOOKS==='undefined') return '';
  const bs = BOOKS.filter(b=>(grade===0 || b.grade===grade) && subjOn(b.subject) && gradeOn(b.grade) && subjLessons(b.subject, b.grade).length);
  if(!bs.length) return '';
  return `<section class="shelf"><h2>📚 ${t('bk_shelf')}</h2><p class="sec-sub">${t('bk_shelfSub')}</p><div class="shelf-row">${bs.map((b,i)=>{
    const p = subjProgress(b.subject, b.grade);
    return `<button class="bookcard" style="--c1:${b.color?b.color[0]:'#6d5cff'};--c2:${b.color?b.color[1]:'#19c3f0'};--i:${i}" onclick="LEARN.tab='lessons';enterSubject('${b.subject}')">
      <span class="bk-spine" aria-hidden="true"></span>
      <span class="bk-sub">${t('subj_'+b.subject)}</span>
      <b class="bk-title">${esc(b.title)}</b>
      <span class="bk-pub">${esc(b.pub||'')}</span>
      <span class="bk-bar"><i style="transform:scaleX(${p.toFixed(3)})"></i></span>
      <span class="bk-pct">${Math.round(p*100)}%</span></button>`; }).join('')}</div></section>`;
}
function renderTestCards(subj, grade){
  const tests = subjTests(subj, grade);
  if(!tests.length) return `<p class="soft-note">${t('noTestsHere')}</p>`;
  const bm = bestMap();
  return `<div class="tk-grid">${tests.map((x,i)=>{
    const left = attemptsLeft(x.id), best = (x.id in bm) ? bm[x.id] : null, locked = left<=0;
    return `<div class="tk-card ${locked?'locked':''} ${best!==null&&best>=90?'top':''} ${best>0&&best<100?'has':''}" style="--p:${((best||0)/100).toFixed(3)};--i:${Math.min(i,14)}" role="button" tabindex="0"
        onclick="startTest('${x.id}')" onkeydown="if(event.key==='Enter')startTest('${x.id}')">
      <span class="tl-fill" aria-hidden="true"></span>
      <span class="tk-ico" aria-hidden="true">${x.icon}</span>
      <span class="tl-top"><small>${grade===0?t('gradeShort')+' '+x.grade+' · ':''}${x.genTest?'🎲 '+t('newTest'):''}</small><b class="tl-pct">${best!==null ? best+'%' : ''}</b></span>
      <span class="tl-title">${esc(x.title[LANG]||x.title.de)}</span>
      <span class="tk-desc">${esc(x.desc[LANG]||x.desc.de)}</span>
      <span class="tk-foot"><span class="tk-stars">${best!==null ? starsFor(best) : ''}</span>
        <span class="tk-att">${locked ? '🔒 '+t('locked') : left+' × '+t('attemptsLeft')}</span></span>
      <button class="tk-info" onclick="event.stopPropagation();openTopicInfo('${x.id}')">${t('explanation')} &amp; 🎬</button>
    </div>`; }).join('')}</div>`;
}
function renderWorld(subj){
  const grade = learnGrade(), th = subjTheme(subj);
  const p = subjProgress(subj, grade);
  const ls = subjLessons(subj, grade), ts = subjTests(subj, grade);
  const tab = (LEARN.tab==='training' || !ls.length) ? 'training' : 'lessons';
  const made = ls.filter(l=>lessonProgress(l.key).p>=0.995).length;
  return `<div class="world" style="--a:${th.a};--b:${th.b}">
    <section class="world-hero">
      <button class="back-link" onclick="leaveSubject()">◂ ${t('allWorlds')}</button>
      <div class="wh-row">
        <div class="wh-txt"><p class="eyebrow">${learnGrade()===0?t('allGrades'):t('classWord')+' '+grade}</p><h1>${t('subj_'+subj)}</h1>
          <div class="wh-stats">${ringSVG(p, 54)}<div><b>${Math.round(p*100)}% ${t('pctDone')}</b>
            <small>${ls.length ? made+' / '+ls.length+' '+t('lessonsWord') : ''}${ls.length&&ts.length?' · ':''}${ts.length ? ts.length+' '+t('tests') : ''}</small></div></div></div>
        <div class="wh-scene">${subjScene(subj)}</div>
      </div>
    </section>
    <div class="world-bar">
      <div class="seg">
        ${ls.length ? `<button class="seg-btn ${tab==='lessons'?'active':''}" onclick="setLearnTab('lessons')">🧭 ${t('learnPath')}</button>` : ''}
        <button class="seg-btn ${tab==='training'?'active':''}" onclick="setLearnTab('training')">🎯 ${t('learnTests')}</button>
      </div>${gradeChip()}
    </div>
    ${typeof searchBarHTML==='function' ? searchBarHTML() : ''}
    ${tab==='lessons' ? renderPath(subj, grade) : renderTestCards(subj, grade)}
  </div>`;
}
function lessonHeadHTML(key, inMission){
  const l = LESSONS[key], th = subjTheme(l.subject), pr = lessonProgress(key);
  return `<div class="lesson-head themed" style="--a:${th.a};--b:${th.b}">
    <div><small>${t('subj_'+l.subject)} · ${t('gradeShort')} ${l.grade}${inMission?' · ⚛️ '+t('missionTitle'):''}</small>
      <h2>${esc(lessonTitle(key))}</h2>
      <div class="lesson-meter" style="--p:${pr.p.toFixed(3)}"><span class="tl-fill"></span></div>
      <span class="tl-steps">${stepChip('📖',t('st_read'),pr.read)}${stepChip('✏️',t('st_wb'),pr.wb)}${stepChip('🎯',t('st_test'),pr.test)}</span></div>
    ${subjScene(l.subject)}</div>`;
}
document.addEventListener('click', e=>{
  if(LEARN.gopen && !e.target.closest('.grade-pick')){ LEARN.gopen = false; if(VIEW.name==='home') renderHome(true); }
});
function renderLearn(){
  if(LEARN.subj && (!subjOn(LEARN.subj) || !learnSubjects(learnGrade()).includes(LEARN.subj))) LEARN.subj = null;
  return LEARN.subj ? renderWorld(LEARN.subj) : renderWorlds();
}
