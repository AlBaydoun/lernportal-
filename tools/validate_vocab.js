/* Vocabulary validator.  Run:  node tools/validate_vocab.js [part]   e.g.  node tools/validate_vocab.js 2
   Checks every entry registered with addVocab([...]) in js/vocab_data*.js. */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..', 'js');
const only = process.argv[2];
const files = fs.readdirSync(root).filter(f=>/^vocab_data\d+\.js$/.test(f)).sort();
const all = []; const ctx = vm.createContext({console, addVocab(list){ list.forEach(x=>all.push(Object.assign({__f:ctx.__file}, x))); }});
for(const f of files){ ctx.__file = f; try{ vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'), ctx, {filename:f}); }catch(e){ console.log('LOAD ERROR', f, e.message); process.exit(1); } }
const AR = /[؀-ۿ]/, LAT = /[A-Za-z]/, CYR = /[Ѐ-ӿ]/, HARAKAT = /[ً-ْ]/;
const CATS = ['schule','aufgaben','mathe','familie','koerper','zeit','gefuehle','essen','zuhause','verben','natur','wetter','stadt','sport','adjektive','technik','sprache','erdkunde','bio','physik','geschichte','berufe','reisen','charakter','bindewoerter','saetze','denken','geometrie'];
const errs = []; const E = (w,m)=>errs.push((w.id||'?')+' ['+w.__f+']: '+m);
const ids = new Set(), des = new Set(), perSet = {};
const str = x => typeof x==='string' && x.trim().length>0;
all.forEach(w=>{
  if(only && w.__f!=='vocab_data'+only+'.js') { ids.add(w.id); des.add(w.de); return; }
  if(!str(w.id)) E(w,'missing id'); else if(ids.has(w.id)) E(w,'duplicate id'); ids.add(w.id);
  if(!Number.isInteger(w.set) || w.set<1 || w.set>30) E(w,'set must be 1..30'); else perSet[w.set] = (perSet[w.set]||0)+1;
  if(!CATS.includes(w.cat)) E(w,'unknown cat '+w.cat);
  ['de','ru','en','ar','tl'].forEach(k=>{ if(!str(w[k])) E(w,'missing '+k); });
  if(str(w.de) && des.has(w.de)) E(w,'German word already used: '+w.de); des.add(w.de);
  if(str(w.ru) && !CYR.test(w.ru)) E(w,'ru has no Cyrillic');
  if(str(w.ar)){ if(!AR.test(w.ar)) E(w,'ar has no Arabic letters'); if(LAT.test(w.ar)) E(w,'ar contains Latin letters'); if(!HARAKAT.test(w.ar)) E(w,'ar needs vowel marks (harakat)'); }
  if(str(w.tl) && (AR.test(w.tl) || !LAT.test(w.tl))) E(w,'tl must be a Latin transliteration');
  ['def','ex'].forEach(k=>{
    const o = w[k]; if(!o){ E(w,'missing '+k); return; }
    ['de','ru','en','ar'].forEach(l=>{ if(!str(o[l])) E(w,k+'.'+l+' missing'); });
    if(str(o.ru) && !CYR.test(o.ru)) E(w,k+'.ru has no Cyrillic');
    if(str(o.ar) && !AR.test(o.ar)) E(w,k+'.ar has no Arabic');
    const max = k==='def' ? 170 : 120;
    ['de','ru','en','ar'].forEach(l=>{ if(str(o[l]) && o[l].length>max) E(w,k+'.'+l+' too long ('+o[l].length+' > '+max+')'); });
  });
  if(!str(w.exTl) || AR.test(w.exTl)) E(w,'exTl (Latin transliteration of ex.ar) missing');
  if(!str(w.defTl) || AR.test(w.defTl)) E(w,'defTl (Latin transliteration of def.ar) missing');
});
Object.entries(perSet).forEach(([s,n])=>{ if(n!==7) errs.push('set '+s+': has '+n+' words, needs exactly 7'); });
console.log('words:', all.length, '| sets:', Object.keys(perSet).length);
if(errs.length){ console.log('\nERRORS ('+errs.length+')\n'+errs.slice(0,80).join('\n')); process.exit(1); }
console.log('\nOK – no errors');
