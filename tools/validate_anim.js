/* Checks the 🎨 animated-video lists (js/anim_*.js).
   node tools/validate_anim.js            -> structure check
   node tools/validate_anim.js --online   -> plus oEmbed check of every id (embeddable?)  */
const fs=require('fs'),vm=require('vm'),path=require('path');
const root=path.join(__dirname,'..'); process.chdir(root);
const html=fs.readFileSync('index.html','utf8');
let srcs=[...html.matchAll(/<script src="([^"?]+)/g)].map(m=>m[1]);
fs.readdirSync('js').filter(f=>/^anim_.*\.js$/.test(f)).forEach(f=>{ if(!srcs.includes('js/'+f)) srcs.push('js/'+f); });
const el=()=>({style:{},classList:{add(){},remove(){},toggle(){},contains:()=>false},setAttribute(){},appendChild(){},addEventListener(){},querySelector:()=>null,querySelectorAll:()=>[],getContext:()=>null});
const ctx={console:{log(){},warn(){},error(){},info(){}},btoa:s=>Buffer.from(s,'binary').toString('base64'),atob:s=>Buffer.from(s,'base64').toString('binary'),document:{getElementById:()=>el(),querySelector:()=>el(),querySelectorAll:()=>[],addEventListener(){},createElement:el,body:el(),documentElement:el()},localStorage:{getItem:()=>null,setItem(){}},navigator:{storage:{persist:()=>Promise.resolve(true)}},location:{search:'',hash:''},setTimeout(){},setInterval(){},addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}}),speechSynthesis:{getVoices:()=>[]},fetch:()=>Promise.reject()};
ctx.window=ctx; vm.createContext(ctx);
let errs=[], warn=[];
for(const s of srcs){ try{ vm.runInContext(fs.readFileSync(s,'utf8'),ctx,{filename:s}); }catch(e){ errs.push(s+' does not load: '+e.message); } }
const {VIDEOS_ANIM:A, LESSONS:L, VIDEOS:V} = vm.runInContext('({VIDEOS_ANIM,LESSONS,VIDEOS})',ctx);
const ids=new Set(); let n=0;
for(const k in A){
  if(!L[k]) errs.push(`${k}: no such lesson key`);
  const own=new Set(); const v=V[k]||{}; Object.values(v).flat().forEach(x=>{ const m=(x[1]||'').match(/v=([\w-]{11})/); if(m) own.add(m[1]); });
  const seen=new Set();
  for(const l in A[k]){
    if(!['de','ru','en','ar','uk'].includes(l)) errs.push(`${k}: unknown language "${l}"`);
    for(const e of A[k][l]){
      if(!Array.isArray(e)||e.length!==2||typeof e[0]!=='string'){ errs.push(`${k}/${l}: entry must be [title,url]`); continue; }
      const m=e[1].match(/^https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})$/);
      if(!m){ errs.push(`${k}/${l}: bad url ${e[1]}`); continue; }
      if(seen.has(m[1])) errs.push(`${k}: duplicate id ${m[1]}`); seen.add(m[1]);
      if(own.has(m[1])) warn.push(`${k}: ${m[1]} is already in the normal video list`);
      ids.add(m[1]); n++;
    }
  }
}
const lessons=Object.keys(L), covered=lessons.filter(k=>A[k]);
console.log(`${Object.keys(A).length} lessons with animated videos (${covered.length}/${lessons.length} of all lessons), ${n} entries, ${ids.size} unique ids`);
warn.forEach(w=>console.log('WARN',w)); errs.forEach(e=>console.log('ERROR',e));
(async()=>{
  if(process.argv.includes('--online')){
    const UA={'User-Agent':'Mozilla/5.0'}; const list=[...ids]; let i=0, bad=0;
    await Promise.all(Array.from({length:8},async()=>{ while(i<list.length){ const id=list[i++];
      try{ const r=await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id),{headers:UA});
        if(r.status!==200){ bad++; console.log('ERROR not embeddable',id,r.status); } }catch(e){ console.log('WARN network',id); } } }));
    console.log(`online: ${list.length-bad}/${list.length} embeddable`); if(bad) errs.push('x');
  }
  console.log(errs.length ? `${errs.length} errors` : 'OK – no errors'); process.exit(errs.length?1:0);
})();
