/* Word-bank validator.  Run:  node tools/validate_words.js [n]   (n = only check js/wordbank_data<n>.js, the others are still loaded for duplicates)
   Format: tools/WORDS_GUIDE.md. Must end with "OK – no errors". */
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..', 'js');
const only = process.argv[2];
const files = fs.readdirSync(root).filter(f=>/^wordbank_data\d+\.js$/.test(f)).sort();
const all = []; const ctx = vm.createContext({console, addWords(list){ list.forEach(x=>all.push(Object.assign({__f:ctx.__file}, x))); }});
for(const f of files){ ctx.__file = f;
  try{ vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'), ctx, {filename:f}); }
  catch(e){ if(only && f!=='wordbank_data'+only+'.js'){ console.log('note: skipped, does not load yet:', f); continue; } console.log('LOAD ERROR', f, e.message); process.exit(1); } }
const TOPICS = ['tiere','essen','obst','schule','zuhause','kleidung','koerper','technik','natur','wetter','stadt','sport','berufe','farben'];
const AR = /[؀-ۿ]/, LAT = /[A-Za-z]/, CYR = /[Ѐ-ӿ]/, HARAKAT = /[ً-ْ]/;
const UK_ONLY = /[іїєґ]/, RU_ONLY = /[ыэъё]/;
const errs = [], warns = []; const E = (w,m)=>errs.push((w.id||'?')+' ['+w.__f+']: '+m), W = (w,m)=>warns.push((w.id||'?')+': '+m);
const seen = {id:new Set(), e:new Set(), de:new Set(), en:new Set()}, perTopic = {};
const str = x => typeof x==='string' && x.trim().length>0;
const isEmoji = s => /\p{Extended_Pictographic}/u.test(s);
all.forEach(w=>{
  const mine = !only || w.__f==='wordbank_data'+only+'.js';
  const dup = (k, v)=>{ if(seen[k].has(v)){ if(mine) E(w, 'duplicate '+k+': '+v); } seen[k].add(v); };
  dup('id', w.id); dup('e', w.e); dup('de', w.de); dup('en', w.en);
  if(!mine) return;
  perTopic[w.topic] = (perTopic[w.topic]||0)+1;
  if(!str(w.id) || !/^[a-z0-9-]+$/.test(w.id)) E(w, 'id must be lowercase ascii');
  if(!TOPICS.includes(w.topic)) E(w, 'unknown topic '+w.topic);
  ['e','de','en','ru','uk','ar','tl'].forEach(k=>{ if(!str(w[k])) E(w, 'missing '+k); });
  if(str(w.e)){ if(!isEmoji(w.e)) E(w, 'e is not an emoji'); if([...w.e.replace(/️/g,'')].length>2) W(w, 'emoji is a sequence: '+w.e); if(/‍/.test(w.e)) W(w, 'emoji uses ZWJ: '+w.e); }
  if(str(w.de)){
    const m = w.de.match(/^(der|die|das) (.+)$/);
    if(m){ if(!/^[A-ZÄÖÜ]/.test(m[2])) E(w, 'German noun must be capitalised: '+w.de); }
    else if(/^[A-ZÄÖÜ]/.test(w.de)) E(w, 'German noun needs der/die/das: '+w.de);
    if(/[^A-Za-zÄÖÜäöüß \-]/.test(w.de)) E(w, 'de has odd characters: '+w.de);
  }
  if(str(w.en) && (/[^a-z \-']/.test(w.en) || /^(a|an|the) /.test(w.en))) E(w, 'en must be lowercase, no article: '+w.en);
  if(str(w.ru)){ if(!CYR.test(w.ru) || LAT.test(w.ru)) E(w, 'ru must be Cyrillic only'); if(UK_ONLY.test(w.ru)) E(w, 'ru contains Ukrainian letters: '+w.ru); if(w.ru!==w.ru.toLowerCase()) E(w, 'ru must be lowercase'); if(/́/.test(w.ru)) E(w, 'ru: no stress marks'); }
  if(str(w.uk)){ if(!CYR.test(w.uk) || LAT.test(w.uk)) E(w, 'uk must be Cyrillic only'); if(RU_ONLY.test(w.uk)) E(w, 'uk contains Russian-only letters (ы э ъ ё): '+w.uk); if(w.uk!==w.uk.toLowerCase()) E(w, 'uk must be lowercase'); }
  if(str(w.ar)){ if(!AR.test(w.ar) || LAT.test(w.ar)) E(w, 'ar must be Arabic only'); if(!HARAKAT.test(w.ar)) E(w, 'ar needs harakat'); if(/^ال|^ال/.test(w.ar.replace(/[ً-ْ]/g,''))) E(w, 'ar must be indefinite (no ال)'); }
  if(str(w.tl) && (AR.test(w.tl) || !LAT.test(w.tl))) E(w, 'tl must be Latin');
  ['de','en','ru','uk','ar'].forEach(k=>{ if(str(w[k]) && /,|;|\//.test(w[k])) E(w, k+' must be ONE word/phrase, no lists: '+w[k]); });
});
console.log('words:', all.length, '| per topic:', JSON.stringify(perTopic));
if(warns.length) console.log('\nWARNINGS ('+warns.length+')\n'+warns.join('\n'));
if(errs.length){ console.log('\nERRORS ('+errs.length+')\n'+errs.slice(0,80).join('\n')); process.exit(1); }
console.log('\nOK – no errors');
