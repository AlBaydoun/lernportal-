/* ============ 🔎 Search + 📮 wishes ============
   Search every lesson (title + explanation) and test (title, description, questions)
   inside one subject or everywhere, in his class or in all classes.
   Respects the admin's content switches (switched-off classes/subjects never show).
   If something is missing he sends a wish → S.requests (synced, see mergeProgress),
   collected for the admin in the "📮 Wünsche" tab. */
Object.assign(I18N, {
  sr_ph:{de:'Suchen: Thema, Wort, Kapitel … z. B. „Hund“',ru:'Поиск: тема, слово, глава … напр. «собака»',en:'Search: topic, word, chapter … e.g. “dog”'},
  sr_inSubj:{de:'Nur in',ru:'Только в',en:'Only in'},
  sr_allSubj:{de:'Alle Fächer',ru:'Все предметы',en:'All subjects'},
  sr_myGrade:{de:'Meine Klasse',ru:'Мой класс',en:'My class'},
  sr_allGrades:{de:'Alle Klassen',ru:'Все классы',en:'All classes'},
  sr_lesson:{de:'Lektion',ru:'Урок',en:'Lesson'},
  sr_test:{de:'Test',ru:'Тест',en:'Test'},
  sr_inQ:{de:'kommt in einer Aufgabe vor',ru:'встречается в задании',en:'appears in a question'},
  sr_none:{de:'Dazu habe ich noch nichts gefunden.',ru:'Пока ничего не нашлось.',en:'Nothing found yet.'},
  sr_tryAll:{de:'In allen Klassen suchen',ru:'Искать во всех классах',en:'Search all classes'},
  sr_tryEvery:{de:'Überall suchen',ru:'Искать везде',en:'Search everywhere'},
  sr_topicHits:{de:'📌 Passt zum Thema',ru:'📌 Подходит к теме',en:'📌 Matching topics'},
  sr_wordHits:{de:'🔤 Das Wort kommt vor in …',ru:'🔤 Слово встречается в …',en:'🔤 The word appears in …'},
  sr_noTopic:{de:'Ein eigenes Thema dazu gibt es noch nicht.',ru:'Отдельной темы пока нет.',en:'There is no topic of its own yet.'},
  sr_count:{de:'Treffer',ru:'найдено',en:'results'},
  sr_more:{de:'Nicht das Richtige dabei?',ru:'Не то, что нужно?',en:'Not what you need?'},
  sr_wishBtn:{de:'📮 Thema wünschen',ru:'📮 Попросить тему',en:'📮 Ask for this topic'},
  sr_wishTitle:{de:'📮 Wunsch an Papa',ru:'📮 Просьба папе',en:'📮 Wish for dad'},
  sr_wishSub:{de:'Papa sieht deinen Wunsch und lässt das Thema dazubauen.',ru:'Папа увидит просьбу и попросит добавить тему.',en:'Dad sees your wish and gets the topic added.'},
  sr_topic:{de:'Welches Thema?',ru:'Какая тема?',en:'Which topic?'},
  sr_subject:{de:'Fach',ru:'Предмет',en:'Subject'},
  sr_grade:{de:'Klasse',ru:'Класс',en:'Class'},
  sr_why:{de:'Wofür brauchst du es?',ru:'Для чего?',en:'What is it for?'},
  sr_why_test:{de:'Test / Klassenarbeit',ru:'Контрольная / тест',en:'Test / class test'},
  sr_why_hw:{de:'Hausaufgabe',ru:'Домашнее задание',en:'Homework'},
  sr_why_class:{de:'Gerade im Unterricht',ru:'Сейчас на уроках',en:'We do it in class now'},
  sr_why_fun:{de:'Interessiert mich',ru:'Просто интересно',en:'I am curious'},
  sr_date:{de:'Wann ist der Test? (optional)',ru:'Когда тест? (необязательно)',en:'When is the test? (optional)'},
  sr_note:{de:'Was genau? (optional) – z. B. Seite im Buch, Stichwörter',ru:'Что именно? (необязательно) – напр. страница учебника',en:'What exactly? (optional) – e.g. book page, keywords'},
  sr_send:{de:'Wunsch abschicken',ru:'Отправить',en:'Send wish'},
  sr_sent:{de:'✅ Wunsch gespeichert! Papa sieht ihn im Admin-Bereich.',ru:'✅ Просьба сохранена! Папа увидит её.',en:'✅ Wish saved! Dad will see it.'},
  sr_mine:{de:'Meine Wünsche',ru:'Мои просьбы',en:'My wishes'},
  sr_st_open:{de:'⏳ wartet',ru:'⏳ ждёт',en:'⏳ waiting'},
  sr_st_done:{de:'✅ ist da!',ru:'✅ готово!',en:'✅ added!'},
  sr_st_no:{de:'✕ abgelehnt',ru:'✕ отклонено',en:'✕ declined'},
  tab_wishes:{de:'📮 Wünsche',ru:'📮 Просьбы',en:'📮 Wishes'},
  ad_wishHint:{de:'Hier landen alle Themen, die Timur in der Suche nicht gefunden und sich gewünscht hat. Kopiere die Liste und schick sie an Claude – dann werden die Themen dazugebaut. Danach auf „Erledigt“ tippen: Timur sieht dann „ist da!“.',
    ru:'Здесь все темы, которые Тимур не нашёл в поиске и попросил. Скопируй список и отправь Claude – темы добавят. Потом нажми «Готово».',
    en:'All topics Timur could not find in search and asked for. Copy the list and send it to Claude to get them added, then tap “Done” – Timur then sees “added!”.'},
  ad_wishNone:{de:'Noch keine Wünsche.',ru:'Просьб пока нет.',en:'No wishes yet.'},
  ad_wishCopy:{de:'📋 Offene Wünsche kopieren',ru:'📋 Скопировать открытые',en:'📋 Copy open wishes'},
  ad_wishCopied:{de:'✅ Kopiert – jetzt bei Claude einfügen.',ru:'✅ Скопировано.',en:'✅ Copied – paste it to Claude.'},
  ad_wishDone:{de:'✓ Erledigt',ru:'✓ Готово',en:'✓ Done'},
  ad_wishNo:{de:'✕ Ablehnen',ru:'✕ Отклонить',en:'✕ Decline'},
  ad_wishOpen:{de:'↩ Wieder öffnen',ru:'↩ Открыть снова',en:'↩ Reopen'},
  ad_wishSearched:{de:'gesucht',ru:'искал',en:'searched'},
});

/* ---------- index ---------- */
function srNorm(s){
  return String(s||'').toLowerCase().replace(/ß/g,'ss').normalize('NFD').replace(/[̀-ͯ]/g,'')
    .replace(/ё/g,'е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
}
/* "Hunde", "Hundes", "dogs" also find "Hund"/"dog" */
function srStem(w){
  if(w.length<=4) return w;
  for(const e of ['innen','ungen','en','er','es','e','s','n']) if(w.endsWith(e) && w.length-e.length>=4) return w.slice(0,-e.length);
  return w;
}
let SR_INDEX = null;
function srTxt(o){ return o ? [o.de, o.ru, o.en].filter(Boolean).join(' ') : ''; }
function srBuild(){
  const items = [];
  Object.values(LESSONS).forEach(l=>{
    const h = (typeof HELP!=='undefined' && HELP[l.key]) || null;
    items.push({kind:'lesson', id:l.key, subject:l.subject, grade:l.grade,
      head: srNorm(srTxt(l.title)), body: srNorm(h ? srTxt(h) : ''), qs:''});
  });
  ALL_TESTS.forEach(x=>{
    if(x.levelOnly) return;
    let qs = '';
    try{ if(Array.isArray(x.qs)) qs = x.qs.map(q=>[q.q, q.tr && srTxt(q.tr), Array.isArray(q.opts)?q.opts.join(' '):''].join(' ')).join(' '); }catch(e){}
    items.push({kind:'test', id:x.id, subject:x.subject, grade:x.grade,
      head: srNorm(srTxt(x.title)), body: srNorm(srTxt(x.desc)), qs: srNorm(qs)});
  });
  SR_INDEX = items;
}
const SR = {q:'', all:false, allGrades:false};
function srGrade(){ return (typeof learnGrade==='function') ? learnGrade() : homeGrade(); }
function srSearch(q){
  if(!SR_INDEX) srBuild();
  const words = srNorm(q).split(' ').filter(w=>w.length>=2).map(srStem);
  if(!words.length) return [];
  const g = srGrade(), subj = SR.all ? null : LEARN.subj;
  const out = [];
  SR_INDEX.forEach(it=>{
    if(subj && it.subject!==subj) return;
    if(!gradeOn(it.grade) || (typeof subjOn==='function' && !subjOn(it.subject))) return;
    if(!SR.allGrades && g!==0 && it.grade!==g) return;
    let score = 0, inQ = false, inHead = true;
    for(const w of words){
      if(it.head.includes(w)) score += it.head.split(' ').some(x=>x.startsWith(w)) ? 12 : 8;
      else if(it.body.includes(w)){ score += 4; inHead = false; }
      else if(it.qs.includes(w)){ score += 1; inQ = true; inHead = false; }
      else return;                                     // every word must appear somewhere
    }
    if(it.grade===g) score += 2;
    if(it.kind==='lesson') score += 1;
    out.push({it, score, inQ, topic: inHead, words});
  });
  return out.sort((a,b)=>b.score-a.score).slice(0, 40);
}

/* ---------- UI: the bar sits at the top of "Lernen" and inside every subject ---------- */
function searchBarHTML(){
  const s = LEARN.subj;
  return `<div class="sr-box">
    <div class="sr-field"><span aria-hidden="true">🔎</span>
      <input id="srInp" type="search" autocomplete="off" placeholder="${t('sr_ph')}" value="${esc(SR.q)}" oninput="srInput(this.value)">
      ${SR.q ? `<button class="sr-x" onclick="srClear()" aria-label="✕">✕</button>` : ''}</div>
    <div class="sr-scope">
      ${s ? `<button class="sr-chip ${!SR.all?'on':''}" onclick="srScope('all',false)">${t('sr_inSubj')} ${t('subj_'+s)}</button>
             <button class="sr-chip ${SR.all?'on':''}" onclick="srScope('all',true)">${t('sr_allSubj')}</button>` : ''}
      <button class="sr-chip ${!SR.allGrades?'on':''}" onclick="srScope('allGrades',false)">${t('sr_myGrade')}${srGrade()?' '+srGrade():''}</button>
      <button class="sr-chip ${SR.allGrades?'on':''}" onclick="srScope('allGrades',true)">${t('sr_allGrades')}</button>
      ${myWishes().length ? `<button class="sr-chip wish" onclick="openMyWishes()">📮 ${t('sr_mine')} (${myWishes().length})</button>` : ''}
    </div>
    <div id="srRes">${SR.q ? srResultsHTML() : ''}</div>
  </div>`;
}
let SR_T = 0;
function srInput(v){
  SR.q = v; clearTimeout(SR_T);
  SR_T = setTimeout(()=>{
    const box = document.getElementById('srRes'); if(box) box.innerHTML = SR.q.trim() ? srResultsHTML() : '';
    const x = document.querySelector('.sr-field .sr-x');
    if(!!SR.q !== !!x){ const f = document.querySelector('.sr-field'); if(f && !x) f.insertAdjacentHTML('beforeend', `<button class="sr-x" onclick="srClear()" aria-label="✕">✕</button>`); else if(x && !SR.q) x.remove(); }
  }, 160);
}
function srClear(){ SR.q = ''; renderHome(true); }
function srScope(k, v){ SR[k] = v; sfx('tap'); renderHome(true); setTimeout(()=>{ const i = document.getElementById('srInp'); if(i && SR.q){ i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }, 0); }
/* a short piece of the text around the word, so he sees how it is used */
function srSnippet(it, words){
  let raw = '';
  if(it.kind==='lesson') raw = (typeof helpText==='function' ? helpText(it.id) : '') || '';
  else { const x = testById(it.id); try{ raw = (x.qs||[]).map(q=>(q.tr&&q.tr[LANG])||q.q).join(' · '); }catch(e){} }
  raw = String(raw).replace(/\s+/g,' ');
  const low = raw.split('').map(c=>(c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace('ё','е')[0])||' ').join('');   // same length as raw
  let pos = -1; for(const w of words){ pos = low.indexOf(w); if(pos>=0) break; }
  if(pos<0) return '';
  const a = Math.max(0, pos-45), b = Math.min(raw.length, pos+70);
  return (a?'… ':'') + raw.slice(a, b).trim() + (b<raw.length?' …':'');
}
function srResultsHTML(){
  const res = srSearch(SR.q);
  const bm = (typeof bestMap==='function') ? bestMap() : {};
  const row = ({it, inQ, topic, words})=>{
    const th = subjTheme(it.subject), snip = topic ? '' : srSnippet(it, words);
    const sn = snip ? `<em class="sr-snip">${esc(snip)}</em>` : '';
    if(it.kind==='lesson'){
      const p = lessonProgress(it.id).p;
      return `<button class="sr-item ${topic?'topic':''}" style="--a:${th.a};--b:${th.b}" onclick="LEARN.subj='${it.subject}';openLesson('${it.id}')">
        <span class="sr-ico" aria-hidden="true">${SUBJECT_ICON[it.subject]||'📘'}</span>
        <span class="sr-txt"><small>📖 ${t('sr_lesson')} · ${t('subj_'+it.subject)} · ${t('gradeShort')} ${it.grade}</small><b>${esc(lessonTitle(it.id))}</b>${sn}</span>
        <span class="sr-end">${p>0 ? Math.round(p*100)+'%' : '▸'}</span></button>`;
    }
    const x = testById(it.id); if(!x) return '';
    return `<button class="sr-item ${topic?'topic':''}" style="--a:${th.a};--b:${th.b}" onclick="startTest('${it.id}')">
      <span class="sr-ico" aria-hidden="true">${x.icon||'🎯'}</span>
      <span class="sr-txt"><small>🎯 ${t('sr_test')} · ${t('subj_'+it.subject)} · ${t('gradeShort')} ${it.grade}${inQ?' · '+t('sr_inQ'):''}</small><b>${esc(x.title[LANG]||x.title.de)}</b>${sn}</span>
      <span class="sr-end">${(it.id in bm) ? bm[it.id]+'%' : '▸'}</span></button>`;
  };
  const top = res.filter(r=>r.topic), word = res.filter(r=>!r.topic);
  let html = '';
  if(top.length) html += `<p class="sr-count">${t('sr_topicHits')} · ${top.length}</p><div class="sr-list">${top.map(row).join('')}</div>`;
  const wishFirst = !top.length;
  const wishBox = (msg)=>{
    const widen = [];
    if(!SR.allGrades) widen.push(`<button class="sr-chip" onclick="srScope('allGrades',true)">🔭 ${t('sr_tryAll')}</button>`);
    if(LEARN.subj && !SR.all) widen.push(`<button class="sr-chip" onclick="srScope('all',true)">🌍 ${t('sr_tryEvery')}</button>`);
    return `<div class="sr-wish ${wishFirst?'empty':''}"><p>${msg}</p>
      <div class="sr-wish-row">${widen.join('')}<button class="btn mini" onclick="openWish()">${t('sr_wishBtn')}</button></div></div>`;
  };
  if(wishFirst) html += wishBox(res.length ? t('sr_noTopic') : t('sr_none'));
  if(word.length) html += `<p class="sr-count">${t('sr_wordHits')} · ${word.length}</p><div class="sr-list">${word.map(row).join('')}</div>`;
  if(!wishFirst) html += wishBox(t('sr_more'));
  return html;
}
/* ---------- 📮 wishes ---------- */
function myWishes(){ if(!Array.isArray(S.requests)) S.requests = []; return S.requests; }
function openWish(){
  sfx('tap');
  const g = srGrade() || homeGrade(), subj = LEARN.subj || '';
  const subs = SUBJECT_ORDER.filter(s=>typeof subjOn!=='function' || subjOn(s));
  showModal(`<button class="close-x" onclick="closeModal()">✕</button>
    <h3>${t('sr_wishTitle')}</h3><p class="hint">${t('sr_wishSub')}</p>
    <div class="wish-form">
      <label>${t('sr_topic')}<input id="wTopic" type="text" maxlength="120" value="${esc(SR.q.trim())}"></label>
      <div class="wish-two">
        <label>${t('sr_subject')}<select id="wSubj"><option value="">–</option>${subs.map(s=>`<option value="${s}" ${s===subj?'selected':''}>${t('subj_'+s)}</option>`).join('')}</select></label>
        <label>${t('sr_grade')}<select id="wGrade">${GRADES.map(x=>`<option ${x===g?'selected':''}>${x}</option>`).join('')}</select></label>
      </div>
      <label>${t('sr_why')}<select id="wWhy">${['test','hw','class','fun'].map(k=>`<option value="${k}">${t('sr_why_'+k)}</option>`).join('')}</select></label>
      <label>${t('sr_date')}<input id="wDate" type="date"></label>
      <label>${t('sr_note')}<textarea id="wNote" rows="2" maxlength="300"></textarea></label>
      <button class="btn" onclick="sendWish()">📮 ${t('sr_send')}</button>
      <p id="wMsg" class="hint" style="font-weight:800"></p>
    </div>`, 'wish');
  setTimeout(()=>{ const i = document.getElementById('wTopic'); if(i && !i.value) i.focus(); }, 50);
}
function sendWish(){
  const v = id=>(document.getElementById(id)||{}).value||'';
  const topic = v('wTopic').trim();
  if(!topic){ document.getElementById('wTopic').focus(); return; }
  myWishes().push({id:newId('w'), t:Date.now(), topic:topic.slice(0,120), subject:v('wSubj'), grade:+v('wGrade')||null,
    why:v('wWhy'), date:v('wDate'), note:v('wNote').trim().slice(0,300), searched:SR.q.trim().slice(0,120), status:'open', upd:Date.now()});
  save(); sfx('win');
  document.querySelector('.wish-form').innerHTML = `<p style="font-weight:800;font-size:1.05rem">${t('sr_sent')}</p>
    <button class="btn" onclick="closeModal();renderHome(true)">OK</button>`;
}
function wishStatus(w){ return w.status==='done' ? t('sr_st_done') : w.status==='no' ? t('sr_st_no') : t('sr_st_open'); }
function openMyWishes(){
  sfx('tap');
  const list = myWishes().slice().sort((a,b)=>b.t-a.t);
  showModal(`<button class="close-x" onclick="closeModal()">✕</button><h3>📮 ${t('sr_mine')}</h3>
    <div class="wish-list">${list.map(w=>`<div class="wish-row st-${w.status}">
      <div><b>${esc(w.topic)}</b><small>${w.subject?t('subj_'+w.subject)+' · ':''}${w.grade?t('gradeShort')+' '+w.grade+' · ':''}${new Date(w.t).toLocaleDateString('de-DE')}</small></div>
      <span class="wish-st">${wishStatus(w)}</span></div>`).join('')}</div>
    <button class="btn ghost" style="margin-top:12px" onclick="closeModal();openWish()">${t('sr_wishBtn')}</button>`);
}

/* ---------- admin: 📮 every user's wishes ---------- */
function allWishes(){
  const out = [];
  Object.entries(ROOT.users).forEach(([uid,u])=>{
    ((u.data||{}).requests||[]).forEach(w=>out.push({uid, name:u.name, w}));
  });
  return out.sort((a,b)=>(a.w.status==='open'?0:1)-(b.w.status==='open'?0:1) || b.w.t-a.w.t);
}
function openWishCount(){ try{ return allWishes().filter(x=>x.w.status==='open').length; }catch(e){ return 0; } }
function setWish(uid, id, st){
  const w = (((ROOT.users[uid]||{}).data||{}).requests||[]).find(x=>x.id===id); if(!w) return;
  w.status = st; w.upd = Date.now(); save(); renderAdmin();
}
function wishLine(name, w){
  return `• ${w.topic}${w.subject?' – '+t('subj_'+w.subject):''}${w.grade?', Klasse '+w.grade:''}${w.why?' ('+t('sr_why_'+w.why)+')':''}`
    + `${w.date?', Test am '+new Date(w.date).toLocaleDateString('de-DE'):''}${w.note?' – '+w.note:''}${name?' ['+name+']':''}`;
}
function copyWishes(){
  const open = allWishes().filter(x=>x.w.status==='open');
  const txt = 'Bitte diese Themen ins Lernportal einbauen:\n' + open.map(x=>wishLine(Object.keys(ROOT.users).length>1?x.name:'', x.w)).join('\n');
  const done = ()=>{ const m = document.getElementById('wishCopyMsg'); if(m) m.textContent = t('ad_wishCopied'); };
  try{ navigator.clipboard.writeText(txt).then(done, ()=>prompt('', txt)); }catch(e){ prompt('', txt); }
}
function adminWishes(){
  const list = allWishes();
  if(!list.length) return `<h3>${t('tab_wishes')}</h3><p class="hint">${t('ad_wishHint')}</p><p class="hint">${t('ad_wishNone')}</p>`;
  const open = list.filter(x=>x.w.status==='open').length;
  return `<h3>${t('tab_wishes')} ${open?`<span class="pill o">${open}</span>`:''}</h3>
  <p class="hint">${t('ad_wishHint')}</p>
  ${open ? `<div style="margin:10px 0"><button class="mini-btn" onclick="copyWishes()">${t('ad_wishCopy')}</button> <span id="wishCopyMsg" class="hint" style="font-weight:800"></span></div>` : ''}
  ${list.map(({uid,name,w})=>`<div class="rq-row wish-adm st-${w.status}">
    <span class="rw-ico">${w.status==='done'?'✅':w.status==='no'?'✕':'📮'}</span>
    <div class="rq-txt"><b>${esc(w.topic)}</b>
      <small>${esc(name)} · ${w.subject?t('subj_'+w.subject)+' · ':''}${w.grade?t('gradeShort')+' '+w.grade+' · ':''}${w.why?t('sr_why_'+w.why)+' · ':''}${w.date?'📅 '+new Date(w.date).toLocaleDateString('de-DE')+' · ':''}${new Date(w.t).toLocaleDateString('de-DE')}</small>
      ${w.note?`<small>📝 ${esc(w.note)}</small>`:''}${w.searched && w.searched!==w.topic?`<small>🔎 ${t('ad_wishSearched')}: „${esc(w.searched)}“</small>`:''}</div>
    ${w.status==='open'
      ? `<button class="mini-btn" onclick="setWish('${uid}','${w.id}','done')">${t('ad_wishDone')}</button><button class="mini-btn gray" onclick="setWish('${uid}','${w.id}','no')">${t('ad_wishNo')}</button>`
      : `<button class="mini-btn gray" onclick="setWish('${uid}','${w.id}','open')">${t('ad_wishOpen')}</button>`}
  </div>`).join('')}`;
}
