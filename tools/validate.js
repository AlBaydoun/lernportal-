/* Content validator.  Run:  node tools/validate.js   (from the lernportal folder)
   Loads every data file the way the browser does and checks all tests, lessons and help texts. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..', 'js');
const base = ['i18n','helplib','helplib2','helplib3','videos','videos2','gen','gen2','data_g1to3','data_lang','data_lessons',
  'data_math','data_german','data_english','data_other','data_info','data_g6to10_core','data_g6to10_sub','data_levels','pack'];
const packs = fs.readdirSync(root).filter(f=>/^pack_.*\.js$/.test(f)).sort().map(f=>f.replace(/\.js$/,''));
const only = process.argv[2];                       // optional: validate just one pack file
const ctx = vm.createContext({console, Math, JSON, Date, Object, Array, String, Number, Set, Map, RegExp, parseInt, parseFloat, isNaN});
let loadErr = 0;
for(const f of base.concat(packs)){
  try{ vm.runInContext(fs.readFileSync(path.join(root, f+'.js'), 'utf8'), ctx, {filename:f+'.js'}); }
  catch(e){
    if(only && f!==only && packs.includes(f)){ console.log('note: skipped, does not load yet:', f+'.js'); continue; }   // a sibling pack still being written
    loadErr++; console.log('LOAD ERROR', f+'.js:', e.message, (e.stack||'').split('\n').slice(0,3).join(' | ')); }
}
if(loadErr){ console.log('FAILED: files do not load'); process.exit(1); }
const G = vm.runInContext(`({HELP, LESSONS, VIDEOS, VIDEO_ALIAS, EXTRA_TESTS,
  OLD:[...TESTS_G1_3, ...TESTS_MATH, ...TESTS_GERMAN, ...TESTS_ENGLISH, ...TESTS_OTHER, ...TESTS_INFO, ...TESTS_CORE_HIGH, ...TESTS_SUBJ_HIGH, ...TESTS_LANG, ...LEVEL_TESTS]})`, ctx);
const SUBJECTS = ['math','german','english','franz','spanisch','russisch','arabisch','ukrainisch','info','sach','bio','physik','chemie','geo','geschichte','politik','musik','kunst'];
const TYPES = ['num','text','div','mc','tf','match','order'];
const errs = [], warns = [];
const E = (id,m)=>errs.push(id+': '+m), W = (id,m)=>warns.push(id+': '+m);
const tri = o => o && typeof o.de==='string' && o.de && typeof o.ru==='string' && o.ru && typeof o.en==='string' && o.en;
const ids = new Set(); const perLesson = {};
function checkQ(id, q, strict){
  if(!q || !TYPES.includes(q.t)) return E(id, 'bad question type '+(q&&q.t));
  if(typeof q.q!=='string' || !q.q.trim()) E(id, 'empty question text');
  if(!q.tr || !q.tr.ru || !q.tr.en) (strict?E:W)(id, 'missing tr.ru/tr.en: '+String(q.q).slice(0,40));
  if(!q.h || !G.HELP[q.h]) (strict?E:W)(id, 'h key without HELP text: '+q.h);
  else if(strict && !G.LESSONS[q.h]) E(id, 'h key without lesson row: '+q.h);
  if(q.h) perLesson[q.h] = (perLesson[q.h]||0)+1;
  const pts = q.pts||1;
  if(q.t==='num'){ if(typeof q.a!=='number' || !isFinite(q.a)) E(id, 'num answer is not a number: '+q.q.slice(0,40)); }
  if(q.t==='text'){ if(!Array.isArray(q.a) || !q.a.length || q.a.some(x=>typeof x!=='string'||!x)) E(id, 'text answer must be a non-empty array of strings: '+q.q.slice(0,40)); }
  if(q.t==='div'){ if(!q.a || typeof q.a.q!=='number' || typeof q.a.r!=='number') E(id, 'div answer needs {q,r}'); if(pts!==2) E(id, 'div needs pts:2'); }
  if(q.t==='mc'){
    if(!Array.isArray(q.opts) || q.opts.length<(strict?3:2)) E(id, 'mc needs more options: '+q.q.slice(0,40));
    else { if(new Set(q.opts.map(String)).size!==q.opts.length) E(id, 'mc duplicate options: '+q.q.slice(0,40)+' '+JSON.stringify(q.opts));
           if(!Number.isInteger(q.a) || q.a<0 || q.a>=q.opts.length) E(id, 'mc answer index out of range: '+q.q.slice(0,40)); }
  }
  if(q.t==='tf'){ if(typeof q.a!=='boolean') E(id, 'tf answer must be true/false: '+q.q.slice(0,40)); }
  if(q.t==='match'){
    if(!Array.isArray(q.pairs) || q.pairs.length<3) E(id, 'match needs >=3 pairs');
    else { if(new Set(q.pairs.map(p=>p[1])).size!==q.pairs.length) E(id, 'match right sides must be unique: '+q.q.slice(0,40));
           if(new Set(q.pairs.map(p=>p[0])).size!==q.pairs.length) E(id, 'match left sides must be unique: '+q.q.slice(0,40));
           if(pts!==q.pairs.length) E(id, 'match pts must equal number of pairs: '+q.q.slice(0,40)); }
  }
  if(q.t==='order'){
    if(!Array.isArray(q.items) || q.items.length<3) E(id, 'order needs >=3 items');
    else if(new Set(q.items).size!==q.items.length) E(id, 'order items must be unique: '+q.q.slice(0,40));
  }
}
function checkTest(x, strict){
  const id = x.id || '(no id)';
  if(ids.has(id)) E(id, 'duplicate test id'); ids.add(id);
  if(!SUBJECTS.includes(x.subject)) E(id, 'unknown subject '+x.subject);
  if(!(x.grade>=1 && x.grade<=10)) E(id, 'bad grade');
  if(!tri(x.title)) E(id, 'title needs de/ru/en');
  if(!tri(x.desc)) E(id, 'desc needs de/ru/en');
  if(!x.icon) E(id, 'missing icon');
  const runs = x.genTest ? 6 : 1;
  for(let i=0;i<runs;i++){
    let qs;
    try{ qs = x.genTest ? x.gen() : x.qs; }catch(e){ E(id, 'gen() throws: '+e.message); return; }
    if(!Array.isArray(qs) || qs.length<6) { E(id, 'needs at least 6 questions, has '+(qs&&qs.length)); return; }
    qs.forEach(q=>checkQ(id, q, strict));
  }
}
G.OLD.forEach(x=>checkTest(x, false));
const packTests = only ? G.EXTRA_TESTS : G.EXTRA_TESTS;
packTests.forEach(x=>checkTest(x, true));
Object.entries(G.LESSONS).forEach(([k,l])=>{
  if(!G.HELP[k]) E('lesson '+k, 'no HELP text');
  else if(!tri(G.HELP[k])) E('lesson '+k, 'HELP needs de/ru/en');
  if(!SUBJECTS.includes(l.subject)) E('lesson '+k, 'unknown subject '+l.subject);
  if(!perLesson[k]) W('lesson '+k, 'no question uses this lesson (no workbook)');
  else if(perLesson[k]<4) W('lesson '+k, 'only '+perLesson[k]+' question(s) for the workbook');
});
Object.entries(G.VIDEOS).forEach(([k,v])=>{
  ['de','ru','en'].forEach(l=>(v[l]||[]).forEach(e=>{ if(!Array.isArray(e) || !/[?&]v=[\w-]{11}/.test(e[1]||'')) E('video '+k, 'bad entry '+JSON.stringify(e)); }));
});
const filt = a => only ? a.filter(s=>true) : a;
console.log('tests:', G.OLD.length, '+', G.EXTRA_TESTS.length, 'pack  | lessons:', Object.keys(G.LESSONS).length, ' | help texts:', Object.keys(G.HELP).length, ' | video topics:', Object.keys(G.VIDEOS).length);
if(warns.length) console.log('\nWARNINGS ('+warns.length+')\n'+[...new Set(filt(warns))].slice(0,60).join('\n'));
if(errs.length){ console.log('\nERRORS ('+errs.length+')\n'+[...new Set(errs)].join('\n')); process.exit(1); }
console.log('\nOK – no errors');
