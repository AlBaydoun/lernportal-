/* YouTube helper for video research (no API key needed).
   node tools/yt.js search "query words" [max]      -> id | title | channel | length | views
   node tools/yt.js check ID [ID ...]               -> OK/BROKEN | id | title | channel  (oEmbed: 200 = embeddable)
   node tools/yt.js audit                            -> checks every video id used by the site (js/*.js)          */
const fs = require('fs'), path = require('path');
const UA = {'User-Agent':'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124 Safari/537.36','Accept-Language':'de-DE,de;q=0.9,en;q=0.8,ru;q=0.7'};
async function search(q, max=12){
  const r = await fetch('https://www.youtube.com/results?search_query='+encodeURIComponent(q), {headers:UA});
  const h = await r.text();
  const m = h.match(/var ytInitialData = (\{.*?\});<\/script>/s); if(!m) return [];
  const out=[]; (function w(o){ if(!o||typeof o!=='object') return;
    if(o.videoRenderer){ const v=o.videoRenderer; out.push({id:v.videoId, title:(v.title.runs||[]).map(r=>r.text).join(''),
      ch:v.ownerText?.runs?.[0]?.text||'', len:v.lengthText?.simpleText||'', views:v.viewCountText?.simpleText||''}); }
    for(const k in o) w(o[k]); })(JSON.parse(m[1]));
  return out.slice(0,max);
}
async function check(id){
  try{ const r = await fetch('https://www.youtube.com/oembed?format=json&url='+encodeURIComponent('https://www.youtube.com/watch?v='+id), {headers:UA});
    if(r.status!==200) return {id, ok:false, status:r.status};
    const j = await r.json(); return {id, ok:true, title:j.title, ch:j.author_name};
  }catch(e){ return {id, ok:false, status:'ERR '+e.message}; }
}
async function pool(items, n, fn){ const res=[]; let i=0; await Promise.all(Array.from({length:n}, async()=>{ while(i<items.length){ const k=i++; res[k]=await fn(items[k]); } })); return res; }
(async()=>{
  const [cmd, ...a] = process.argv.slice(2);
  if(cmd==='search'){ const max = /^\d+$/.test(a[a.length-1]||'') && a.length>1 ? +a.pop() : 12;
    (await search(a.join(' '), max)).forEach(v=>console.log([v.id,v.title,v.ch,v.len,v.views].join(' | '))); }
  else if(cmd==='check'){ (await pool(a, 6, check)).forEach(r=>console.log(r.ok?`OK | ${r.id} | ${r.title} | ${r.ch}`:`BROKEN(${r.status}) | ${r.id}`)); }
  else if(cmd==='audit'){
    const dir = path.join(__dirname,'..','js'); const ids = new Map();
    for(const f of fs.readdirSync(dir).filter(f=>f.endsWith('.js'))){
      const s = fs.readFileSync(path.join(dir,f),'utf8');
      for(const m of s.matchAll(/youtube\.com\/watch\?v=([\w-]{11})/g)){ if(!ids.has(m[1])) ids.set(m[1], new Set()); ids.get(m[1]).add(f); }
    }
    const list=[...ids.keys()]; const res = await pool(list, 8, check);
    const bad = res.filter(r=>!r.ok);
    console.log(`${list.length} ids checked, ${bad.length} broken`);
    bad.forEach(r=>console.log(`BROKEN(${r.status}) ${r.id}  in ${[...ids.get(r.id)].join(', ')}`));
  } else console.log('usage: search "q" [max] | check ID... | audit');
})();
