/* Garde-fous du moteur : maîtrise honnête et voix coupée quand on quitte.
   Usage : (serveur sur :8123)  NODE_PATH=$(npm root -g) node tools/audit/regles.js   (~20 s) */
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']});let ko=0;
const t=(n,ok,d)=>{if(!ok)ko++;console.log(ok?'OK  ':'ECHEC',n,ok?'':JSON.stringify(d))};
const mk=async(band,x={})=>{const p=await b.newPage({viewport:{width:390,height:800}});await p.goto('http://localhost:8123/index.html');
 await p.evaluate(o=>localStorage.setItem('jm.p',JSON.stringify(o)),{hist:{},v:3,band,pet:'lemy',introDone:true,seen:{lire:1,trouver:1,compter:1},owned:[],rounds:50,...x});await p.reload();await p.waitForTimeout(900);return p};
await Promise.all([
 (async()=>{const p=await mk('5-7');const r=await p.evaluate(async()=>{startSession('lire');await wait(9600);const id=S.target.id;document.querySelector('.tile.hint').click();const a={h:P.hist[id]||null,s:S.stars};
   startSession('lire');await wait(300);const j=S.target.id;document.querySelector(`.tile[data-id="${j}"]`).click();return {a,b:{h:P.hist[j],s:S.stars}}});
  t('réponse montrée après attente : ni maîtrise ni étoile',!r.a.h&&r.a.s===0,r);t('réponse trouvée seul : comptée',r.b.h&&r.b.h.ok===1&&r.b.s===1,r)})(),
 (async()=>{const p=await mk('5-7',{v:2,hist:{'fr/a':{n:3,ok:3,last:[1,1,1]},'fr/i':{n:3,ok:1,last:[0,0,1]}}});const r=await p.evaluate(()=>{const o=[mastered('fr/a'),mastered('fr/i')];P.hist['fr/o']={n:3,ok:3,last:[1,1,1]};o.push(mastered('fr/o'));P.hist['fr/o'].last.push(1);o.push(mastered('fr/o'));return o});
  t('anciens acquis conservés, nouvelle règle à 4 réussites',JSON.stringify(r)==='[true,false,false,true]',r)})(),
 (async()=>{const p=await mk('2-4');const r=await p.evaluate(async()=>{let dev=0;speechSynthesis.speak=()=>{dev++};const c=[];for(const d of [355,380,700]){startSession('trouver');const c0=window.curA;await wait(d);const a=window.curA;document.querySelector('#back').click();await wait(500);c.push(a===c0?'pas lancé':a.paused)}return {c,dev}});
  t('voix coupée en quittant',r.c.every(x=>x===true)&&r.dev===0,r)})()]);
await b.close();process.exit(ko?1:0)})();
