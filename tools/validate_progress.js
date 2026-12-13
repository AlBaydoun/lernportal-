/* PROGRESS SAFETY TEST – run before every release:  node tools/validate_progress.js
   1. Loads the whole site (all scripts from index.html) with a browser storage that already holds
      a full save from an OLDER version, exactly like Timur's device after an update.
   2. Checks every field of his progress is still there and unchanged after the new code started.
   3. Checks that cloud/sync merging (mergeProgress) keeps every field – also fields it doesn't know.
   4. Checks a protected "before-update" snapshot was taken.                                        */
const fs=require('fs'),vm=require('vm'),path=require('path');
process.chdir(path.join(__dirname,'..'));
const html=fs.readFileSync('index.html','utf8');
const srcs=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
const ver=(srcs.find(s=>s.startsWith('js/app.js'))||'').replace(/.*v=/,'');
const b64e=s=>Buffer.from(s,'binary').toString('base64'), b64d=s=>Buffer.from(s,'base64').toString('binary');
let errs=0; const fail=m=>{ errs++; console.log('ERROR',m); };

/* a full save as an older release would have written it (every field the site uses + one "future" field) */
const DATA = {
  results:[{id:1,test:'m5-1',score:9,max:10,date:'2026-12-01'},{id:2,test:'i5-computer',score:7,max:8,date:'2026-12-02'}],
  attempts:{'m5-1':2,'i5-computer':1}, extra:{'2026-12-01':15}, adj:[{day:'2026-12-01',min:10,note:'Bonus'}],
  days:{'2026-12-01':40,'2026-12-02':25}, levels:{math:3}, lessonsSeen:{infoComputer:'2026-12-02'}, mode:'today',
  xp:1234, spinLog:[{id:'s1',used:true}], rewards:[{id:'r1',status:'claimed',t:5}],
  missions:{'2026-12-02':{test:'i5-computer',done:{l:true,w:true,t:false},paid:false}},
  blitz:{best:31}, streakPaid:{w49:true}, champShown:true, wb:{math:12},
  arcade:{days:{'2026-12-02':{used:20,gift:5}},best:{slice:880}},
  typing:{done:{s1:{stars:3,wpm:21}},rain:44},
  vocab:{next:12,days:{'2026-12-02':[1,2,3]},known:{w1:2},quiz:{w1:1}},
  wg:{lang:'ru',help:'de',src:'bank',topic:'',best:{balloon:120},plays:{balloon:4},xp:{'2026-12-02':60}},
  coach:{infoComputer:{best:3,runs:2,day:'2026-12-02'}},
  vseen:{XJkc0yMMxBc:'2026-12-02'},
  payouts:[{id:'p1',t:7,day:'2026-12-03',amount:2.5,note:''}],
  payReqs:[{id:'q1',t:6,amount:2.5,status:'done'}],
  requests:[{id:'w1',t:8,topic:'Der Hund',subject:'german',grade:5,why:'test',status:'open',upd:8}],
  futureFieldFromLaterRelease:{level:7, list:['a','b'], on:true},
};
const OLD_ROOT = {v:2, lang:'ru', adminPw:'h1', activeUser:'timur', appVer:'20261101',
  settings:{updatedAt:5, grades:{1:false}}, users:{timur:{name:'Timur', pw:'h2', created:'2026-09-01', data:JSON.parse(JSON.stringify(DATA))}}};

const store = {}; const encRoot = r => b64e(unescape(encodeURIComponent(JSON.stringify(r))));
const el = () => ({style:{},classList:{add(){},remove(){},toggle(){},contains:()=>false},setAttribute(){},appendChild(){},addEventListener(){},querySelector:()=>null,querySelectorAll:()=>[],getContext:()=>null,innerHTML:'',textContent:''});
const ctx={console:{log(){},warn(){},error(){},info(){}},btoa:b64e,atob:b64d,TextEncoder,TextDecoder,crypto:require('crypto').webcrypto,
  document:{getElementById:()=>el(),querySelector:q=>/app\.js/.test(q)?{src:'http://x/js/app.js?v='+ver}:el(),querySelectorAll:()=>[],addEventListener(){},createElement:el,body:el(),documentElement:el(),visibilityState:'visible'},
  localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},
  navigator:{storage:{persist:()=>Promise.resolve(true)}},location:{search:'',hash:'',href:'http://x/'},setTimeout(){},setInterval(){},clearInterval(){},clearTimeout(){},
  addEventListener(){},matchMedia:()=>({matches:false,addEventListener(){}}),speechSynthesis:{getVoices:()=>[]},fetch:()=>Promise.reject(new Error('offline')),
  requestAnimationFrame(){},innerWidth:400,innerHeight:800};
ctx.window=ctx; vm.createContext(ctx);
/* write the old save with the site's own encoder */
store['lernportal_v1'] = encRoot(OLD_ROOT);            // same encoding as enc() in js/app.js

for(const s of srcs){ const f=s.replace(/\?.*$/,''); if(!fs.existsSync(f)) continue;
  try{ vm.runInContext(fs.readFileSync(f,'utf8'),ctx,{filename:f}); }catch(e){ fail(`${f} crashed while loading: ${e.message}`); } }

const R = vm.runInContext('ROOT',ctx);
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const d = R.users && R.users.timur && R.users.timur.data;
if(!d) fail('Timur’s account is gone after the update');
else for(const k of Object.keys(DATA)) if(!same(d[k],DATA[k])) fail(`field "${k}" changed or lost after the update`);
if(R.adminPw!=='h1') fail('admin password changed by the update');
if(!same(R.settings,OLD_ROOT.settings)) fail('admin settings changed by the update');
/* the stored copy (what survives a reload) must hold the same data */
const back = vm.runInContext(`parseRoot(localStorage.getItem(LS_KEY))`,ctx);
if(!back || !same(back.users.timur.data, d)) fail('saved copy differs from the loaded progress');
const snaps = vm.runInContext('readBackups()',ctx);
if(!snaps.some(b=>/^before-update/.test(b.r))) fail('no "before-update" snapshot was taken');

/* sync merge must keep everything, both directions, and be stable */
const merge = vm.runInContext('mergeProgress',ctx), blank = vm.runInContext('blankProgress()',ctx);
const m1 = merge(JSON.parse(JSON.stringify(DATA)), blank), m2 = merge(blank, JSON.parse(JSON.stringify(DATA))), m3 = merge(DATA, DATA);
for(const k of Object.keys(DATA)){
  if(!same(m1[k],DATA[k])) fail(`mergeProgress(local, empty) changed "${k}"`);
  if(!same(m2[k],DATA[k])) fail(`mergeProgress(empty, remote) changed "${k}"`);
  if(!same(m3[k],DATA[k])) fail(`mergeProgress(x, x) changed "${k}"`);
}
/* money account: earned − paid = balance; a partial payout lowers only the balance */
vm.runInContext(`S.rewards=[{id:'a',type:'money',amount:12,status:'won',t:1},{id:'b',type:'money',amount:8,status:'won',t:2},{id:'c',type:'money',amount:5,status:'void',t:3}];S.payouts=[];S.payReqs=[];`,ctx);
let A = vm.runInContext('moneyAcct()',ctx);
if(A.earned!==20 || A.paid!==0 || A.balance!==20) fail(`money before payout: ${JSON.stringify([A.earned,A.paid,A.balance])}`);
vm.runInContext(`askPayout=askPayout; (function(){ const a=moneyAcct(); S.payReqs.push({id:'q',t:5,amount:a.balance,status:'open'}); })(); recordPayout('10','Taschengeld')`,ctx);
A = vm.runInContext('moneyAcct()',ctx);
if(A.earned!==20 || A.paid!==10 || A.balance!==10 || A.req) fail(`money after paying 10 of 20: earned ${A.earned}, paid ${A.paid}, balance ${A.balance}, open request ${!!A.req}`);
/* undo on one device + merge with the other device keeps the undo */
const dev1 = JSON.parse(JSON.stringify(vm.runInContext('S',ctx))), dev2 = JSON.parse(JSON.stringify(dev1));
dev1.payouts[0].void = true;
const mm = merge(dev2, dev1);
if(!mm.payouts[0].void) fail('undoing a payout on one device is lost when syncing');
/* passwords: a fresh device (starting password) must not win over a changed one, and vice versa */
{
  const D = vm.runInContext('DEFAULT_ADMIN_HASH',ctx), mr = vm.runInContext('mergeRoot',ctx);
  const fresh = {adminPw:D, users:{}}, changed = {adminPw:'h-changed', users:{}};
  if(mr(fresh, changed).adminPw!=='h-changed') fail('fresh device keeps the starting admin password instead of the changed one');
  if(mr(changed, fresh).adminPw!=='h-changed') fail('a fresh device overwrites the changed admin password');
  const newer = {adminPw:'h-new', adminPwAt:5, users:{}};
  if(mr(changed, newer).adminPw!=='h-new') fail('a newer admin password change does not reach the other device');
}
/* wishes: marking one done on the admin device survives a sync with the child's device */
{
  const A = {requests:[{id:'w9',t:1,topic:'x',status:'open',upd:1}]}, B = {requests:[{id:'w9',t:1,topic:'x',status:'done',upd:5}]};
  if(merge(A,B).requests[0].status!=='done' || merge(B,A).requests[0].status!=='done') fail('a finished wish turns back to open after syncing');
}
console.log(`progress fields checked: ${Object.keys(DATA).length} · version ${ver} · snapshots: ${snaps.map(b=>b.r).join(', ')}`);
console.log(errs ? `${errs} errors` : 'OK – progress survives the update and every sync');
process.exit(errs?1:0);
