/* Coach + book validator.  Run from the lernportal folder:
     node tools/validate_coach.js                 all coach_*.js and pack_buch_*.js
     node tools/validate_coach.js coach_math5a    only this file's steps (other unfinished files are skipped)
   Checks every COACH step and every BOOKS chapter. Must end with "OK – no errors". */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..', 'js');
const base = ['i18n','helplib','helplib2','helplib3','videos','videos2','gen','gen2','data_g1to3','data_lang','data_lessons',
  'data_math','data_german','data_english','data_other','data_info','data_g6to10_core','data_g6to10_sub','data_levels','pack'];
const all = fs.readdirSync(root).map(f=>f.replace(/\.js$/,''));
const packs = all.filter(f=>/^pack_/.test(f)).sort(), coaches = all.filter(f=>/^coach_/.test(f)).sort();
const only = process.argv[2];
const ctx = vm.createContext({console, Math, JSON, Date, Object, Array, String, Number, Set, Map, RegExp, parseInt, parseFloat, isNaN});
const owner = {};                                    // lesson key -> file that defined its coach
let loadErr = 0;
for(const f of base.concat(packs, coaches)){
  if(only && coaches.includes(f) && f!==only) continue;
  const before = base.includes(f) ? null : new Set(vm.runInContext('Object.keys(COACH)', ctx));
  try{ vm.runInContext(fs.readFileSync(path.join(root, f+'.js'), 'utf8'), ctx, {filename:f+'.js'}); }
  catch(e){
    if(only && f!==only && !base.includes(f)){ console.log('note: skipped, does not load yet:', f+'.js'); continue; }
    loadErr++; console.log('LOAD ERROR', f+'.js:', e.message, (e.stack||'').split('\n').slice(0,3).join(' | '));
  }
  if(before) vm.runInContext('Object.keys(COACH)', ctx).forEach(k=>{ if(!before.has(k)) owner[k] = f; });
}
if(loadErr){ console.log('FAILED: files do not load'); process.exit(1); }
const G = vm.runInContext('({HELP, LESSONS, COACH, BOOKS})', ctx);
const errs = [], warns = [];
const E = (id,m)=>errs.push(id+': '+m), W = (id,m)=>warns.push(id+': '+m);
const dr = o => o && typeof o.de==='string' && o.de.trim() && typeof o.ru==='string' && o.ru.trim();
const STD = ['mc','tf','num','text','match','order','div'], FREE = ['say','reveal','flash'];
const TYPES = STD.concat(FREE, ['gap','sort','mark','spell','line']);
const cnt = {};
function checkStep(id, s){
  if(!s || !TYPES.includes(s.t)) return E(id, 'unknown step type '+(s&&s.t));
  cnt[s.t] = (cnt[s.t]||0)+1;
  const head = String(s.q||s.de||s.w||'').slice(0,46);
  if(s.hint && !dr(s.hint)) E(id, 'hint needs de + ru: '+head);
  if(s.why && !dr(s.why)) E(id, 'why needs de + ru: '+head);
  if(['mc','tf','num','text','gap','mark','line'].includes(s.t) && !s.why) E(id, s.t+' needs why:{de,ru}: '+head);
  if(!FREE.includes(s.t) && s.t!=='spell'){
    if(s.t!=='gap' && s.t!=='sort' && s.t!=='mark' && s.t!=='line' && (typeof s.q!=='string' || !s.q.trim())) E(id, s.t+' needs q');
    if(s.q && (!s.tr || !s.tr.ru)) E(id, 'q needs tr.ru: '+head);
  }
  if(s.t==='say'){ if(!dr(s)) E(id, 'say needs de + ru'); else if(s.de.length>460) W(id, 'say card is long ('+s.de.length+' chars): '+head); if(s.ex && !dr(s.ex)) E(id, 'say.ex needs de + ru'); }
  if(s.t==='reveal'){ if(!dr(s.title)) E(id, 'reveal needs title de + ru'); if(!Array.isArray(s.lines) || s.lines.length<2 || s.lines.length>7) E(id, 'reveal needs 2–7 lines'); else s.lines.forEach(l=>{ if(!dr(l)) E(id, 'reveal line needs de + ru'); }); }
  if(s.t==='num'){ if(typeof s.a!=='number' || !isFinite(s.a)) E(id, 'num answer not a number: '+head); else if(Math.abs(s.a*1000-Math.round(s.a*1000))>1e-6) E(id, 'num answer has too many decimals: '+s.a); }
  if(s.t==='text'){ if(!Array.isArray(s.a) || !s.a.length || s.a.some(x=>typeof x!=='string'||!x)) E(id, 'text answer must be an array of strings: '+head); }
  if(s.t==='div'){ if(!s.a || typeof s.a.q!=='number' || typeof s.a.r!=='number') E(id, 'div answer needs {q,r}'); }
  if(s.t==='mc'){
    if(!Array.isArray(s.opts) || s.opts.length<3 || s.opts.length>4) E(id, 'mc needs 3–4 options: '+head);
    else { if(new Set(s.opts.map(String)).size!==s.opts.length) E(id, 'mc duplicate options: '+head+' '+JSON.stringify(s.opts));
           if(!Number.isInteger(s.a) || s.a<0 || s.a>=s.opts.length) E(id, 'mc answer index out of range: '+head); }
  }
  if(s.t==='tf' && typeof s.a!=='boolean') E(id, 'tf answer must be true/false: '+head);
  if(s.t==='match'){
    if(!Array.isArray(s.pairs) || s.pairs.length<3 || s.pairs.length>5) E(id, 'match needs 3–5 pairs: '+head);
    else if(new Set(s.pairs.map(p=>p[0])).size!==s.pairs.length || new Set(s.pairs.map(p=>p[1])).size!==s.pairs.length) E(id, 'match sides must be unique: '+head);
  }
  if(s.t==='order'){ if(!Array.isArray(s.items) || s.items.length<3 || s.items.length>7) E(id, 'order needs 3–7 items: '+head); else if(new Set(s.items).size!==s.items.length) E(id, 'order items must be unique: '+head); }
  if(s.t==='gap'){
    const ans = String(s.s||'').split(/\{([^}]*)\}/).filter((_,i)=>i%2===1);
    if(!ans.length || ans.some(a=>!a.trim())) E(id, 'gap needs s with at least one {answer}: '+head);
    if(ans.length>5) E(id, 'gap: at most 5 gaps: '+String(s.s).slice(0,40));
    if(!s.typed){
      const extra = s.extra||[];
      if(extra.some(x=>ans.includes(x))) E(id, 'gap: extra word equals an answer: '+String(s.s).slice(0,40));
      if(ans.length+extra.length<3) E(id, 'gap needs at least 3 chips (answers + extra): '+String(s.s).slice(0,40));
      if(new Set(ans).size!==ans.length && ans.length>1) W(id, 'gap: same word in two gaps is fine, but check it is intended: '+String(s.s).slice(0,40));
    }
  }
  if(s.t==='sort'){
    if(!Array.isArray(s.cats) || s.cats.length<2 || s.cats.length>4 || new Set(s.cats).size!==s.cats.length) E(id, 'sort needs 2–4 unique cats');
    else if(!Array.isArray(s.items) || s.items.length<4 || s.items.length>12) E(id, 'sort needs 4–12 items');
    else {
      if(s.items.some(it=>!Array.isArray(it) || typeof it[0]!=='string' || !Number.isInteger(it[1]) || it[1]<0 || it[1]>=s.cats.length)) E(id, 'sort item must be [label, catIndex]');
      else { if(new Set(s.items.map(it=>it[0])).size!==s.items.length) E(id, 'sort labels must be unique');
             s.cats.forEach((c,i)=>{ if(!s.items.some(it=>it[1]===i)) E(id, 'sort: no item for category '+c); }); }
    }
    if(!s.q || !s.tr || !s.tr.ru) E(id, 'sort needs q + tr.ru');
  }
  if(s.t==='mark'){
    const toks = (String(s.s||'').match(/\[[^\]]+\][^\s\[]*|[^\s\[]+/g)||[]).map(x=>/^\[\*/.test(x));
    if(!toks.some(Boolean)) E(id, 'mark needs at least one [*target]: '+String(s.s).slice(0,40));
    if(!toks.some(x=>!x)) E(id, 'mark needs words that are not targets: '+String(s.s).slice(0,40));
    if(!s.q || !s.tr || !s.tr.ru) E(id, 'mark needs q + tr.ru');
  }
  if(s.t==='flash'){ if(!Array.isArray(s.cards) || s.cards.length<3 || s.cards.length>10 || s.cards.some(c=>!Array.isArray(c) || !c[0] || !c[1])) E(id, 'flash needs 3–10 cards [front, back]'); }
  if(s.t==='spell'){ if(typeof s.w!=='string' || s.w.length<3 || s.w.length>14) E(id, 'spell word must have 3–14 characters: '+s.w); if(!dr(s.clue)) E(id, 'spell needs clue de + ru: '+s.w); }
  if(s.t==='line'){
    if(!(s.min<s.max) || typeof s.a!=='number' || s.a<s.min || s.a>s.max) E(id, 'line needs min < max and a inside');
    else { const n = (s.max-s.min)/(s.tick||(s.max-s.min)/10); if(Math.abs(n-Math.round(n))>1e-6 || n>20 || n<2) E(id, 'line: tick must divide the range into 2–20 parts'); if(s.labels && s.labels.length!==Math.round(n)+1) E(id, 'line: labels must have '+(Math.round(n)+1)+' entries'); }
    if(!s.q || !s.tr || !s.tr.ru) E(id, 'line needs q + tr.ru');
  }
}
let nLessons = 0, nSteps = 0;
Object.entries(G.COACH).forEach(([key, steps])=>{
  if(only && owner[key]!==only) return;
  const id = 'coach '+key;
  nLessons++;
  if(!G.LESSONS[key]) E(id, 'no lesson with this key');
  if(!Array.isArray(steps) || steps.length<6) return E(id, 'needs at least 6 steps, has '+(steps&&steps.length));
  if(steps.length>16) W(id, 'very long: '+steps.length+' steps');
  const first = typeof steps[0]==='function' ? null : steps[0];
  if(!first || (first.t!=='say' && first.t!=='reveal')) W(id, 'should start with a say or reveal step');
  let graded = 0; const kinds = new Set();
  steps.forEach(s=>{
    const runs = typeof s==='function' ? 6 : 1;
    for(let i=0;i<runs;i++){
      let x; try{ x = typeof s==='function' ? s() : s; }catch(e){ E(id, 'generated step throws: '+e.message); return; }
      checkStep(id, x); nSteps += i===0 ? 1 : 0;
      if(i===0 && x && !FREE.includes(x.t)){ graded++; kinds.add(x.t); }
    }
  });
  if(graded<4) E(id, 'needs at least 4 steps where he answers something, has '+graded);
  if(kinds.size<3) W(id, 'only '+kinds.size+' kinds of exercises – mix more types');
});
G.BOOKS.forEach(b=>{
  const id = 'book '+b.id;
  if(!b.id || !b.subject || !b.grade || !b.title || !b.pub) E(id, 'needs id, subject, grade, title, pub');
  if(!Array.isArray(b.color) || b.color.length!==2) E(id, 'needs color:[c1,c2]');
  if(!b.src) W(id, 'no src (where the chapter list comes from)');
  if(!Array.isArray(b.chapters) || b.chapters.length<3) return E(id, 'needs chapters');
  const seen = new Set();
  b.chapters.forEach(ch=>{
    if(!dr(ch.title)) E(id, 'chapter '+ch.n+' needs title de + ru');
    if(!Array.isArray(ch.lessons) || !ch.lessons.length) W(id, 'chapter '+ch.n+' has no lessons');
    (ch.lessons||[]).forEach(k=>{
      const l = G.LESSONS[k];
      if(!l) E(id, 'chapter '+ch.n+': unknown lesson '+k);
      else if(l.subject!==b.subject) E(id, 'chapter '+ch.n+': lesson '+k+' belongs to subject '+l.subject);
      if(seen.has(k)) W(id, 'lesson '+k+' is in two chapters (only the first counts)'); seen.add(k);
    });
  });
  const rest = Object.values(G.LESSONS).filter(l=>l.subject===b.subject && l.grade===b.grade && !seen.has(l.key)).map(l=>l.key);
  if(rest.length) W(id, rest.length+' lesson(s) of this class are in no chapter: '+rest.join(', '));
});
console.log('coach lessons:', nLessons, '| steps:', nSteps, '| by type:', JSON.stringify(cnt), '| books:', G.BOOKS.length);
if(warns.length) console.log('\nWARNINGS ('+warns.length+')\n'+[...new Set(warns)].slice(0,80).join('\n'));
if(errs.length){ console.log('\nERRORS ('+errs.length+')\n'+[...new Set(errs)].join('\n')); process.exit(1); }
console.log('\nOK – no errors');
