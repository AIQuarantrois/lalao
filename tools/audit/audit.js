/* Audit UX : captures de tous les écrans sur 3 formats + mesures automatiques contre docs/UX-BAR.md.
   Usage : (serveur sur :8123)  NODE_PATH=$(npm root -g) node tools/audit/audit.js <dossier_sortie>
   Sortie : <dossier>/<format>/<NN-ecran>.png et <dossier>/report.json */
const {chromium}=require('playwright'); const fs=require('fs'); const path=require('path');
const OUT=process.argv[2]||'audit-out'; const URL=process.env.URL||'http://localhost:8123/index.html';
const FORMATS={phone:{width:390,height:800},tablet:{width:820,height:1180},desktop:{width:1440,height:900}};
const base=(band,extra={})=>({hist:{},v:2,band,pet:'lemy',introDone:true,seen:{lire:1,compter:1,ecrire:1,trouver:1,formes:1,mots:1,epeler:1,calcul:1},owned:[],...extra});
const SCREENS=[
 {id:'01-depart',     prof:null, run:async p=>{await p.evaluate(()=>{P.introDone=false;show('home')})}},
 {id:'02-intro',      prof:base('5-7'), run:async p=>{await p.evaluate(()=>show('intro'));await p.click('#start',{force:true});await p.waitForTimeout(4500)}},
 {id:'03-age',        prof:{introDone:true,hist:{},v:2}, run:async p=>{await p.evaluate(()=>show('home'))}},
 {id:'04-compagnon',  prof:{introDone:true,hist:{},v:2,band:'5-7'}, run:async p=>{await p.evaluate(()=>show('home'))}},
 {id:'05-accueil-24', prof:base('2-4'), run:async p=>{await p.evaluate(()=>show('home'))}},
 {id:'06-accueil-57', prof:base('5-7'), run:async p=>{await p.evaluate(()=>show('home'))}},
 {id:'07-accueil-810',prof:base('8-10'),run:async p=>{await p.evaluate(()=>show('home'))}},
 {id:'08-consigne',   prof:base('5-7',{seen:{}}), run:async p=>{await p.evaluate(()=>startSession('lire'))}},
 {id:'09-lire',       prof:base('5-7'), run:async p=>{await p.evaluate(()=>startSession('lire'))}},
 {id:'10-compter',    prof:base('5-7'), run:async p=>{await p.evaluate(()=>startSession('compter'))}},
 {id:'11-ecrire',     prof:base('5-7'), run:async p=>{await p.evaluate(()=>startSession('ecrire'))}},
 {id:'12-trouver',    prof:base('2-4'), run:async p=>{await p.evaluate(()=>startSession('trouver'))}},
 {id:'13-formes',     prof:base('2-4'), run:async p=>{await p.evaluate(()=>startSession('formes'))}},
 {id:'14-mots',       prof:base('8-10'),run:async p=>{await p.evaluate(()=>startSession('mots'))}},
 {id:'15-epeler',     prof:base('8-10'),run:async p=>{await p.evaluate(()=>startSession('epeler'))}},
 {id:'16-calcul',     prof:base('8-10'),run:async p=>{await p.evaluate(()=>startSession('calcul'))}},
 {id:'17-fin',        prof:base('5-7'), run:async p=>{await p.evaluate(()=>{startSession('lire');S.stars=3;S.n=S.len;end()})}},
 {id:'18-cadeau',     prof:base('5-7'), run:async p=>{await p.evaluate(()=>{J={i:0,stars:3,gained:2};gift()})}},
 {id:'19-sac',        prof:base('5-7'), run:async p=>{await p.evaluate(()=>show('bag'))}},
 {id:'20-sommeil',    prof:base('5-7'), run:async p=>{await p.evaluate(()=>show('sleep'))}},
 {id:'21-barriere',   prof:base('5-7'), adult:true, run:async p=>{await p.evaluate(()=>{GATE=null;show('gate')})}},
 {id:'22-parents',    prof:base('5-7'), adult:true, run:async p=>{await p.evaluate(()=>{parentsOK=true;show('parents')})}},
];
const EMOJI=/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{23E9}-\u{23FF}]/u;
async function measure(p,adult){return p.evaluate(({adult,emojiSrc})=>{
  const vw=innerWidth,vh=innerHeight, vis=e=>{const r=e.getBoundingClientRect(),s=getComputedStyle(e);return r.width>2&&r.height>2&&s.visibility!=='hidden'&&s.display!=='none'&&+s.opacity>.05&&r.bottom>0&&r.top<vh};
  const app=document.getElementById('app');
  const els=[...app.querySelectorAll('button,img,svg,h1,h2,canvas,.mate,.logo,.bois,.tile,.sign,.pick,.frame,.picbig,.expr')].filter(vis).filter(e=>!e.closest('svg')||e.tagName==='svg');
  const rects=els.map(e=>e.getBoundingClientRect()).filter(r=>r.width*r.height>600);
  /* plus grand bandeau horizontal vide, en part de la hauteur (zone utile centrée : on ignore les bords extrêmes de 2 %) */
  const ys=rects.map(r=>[Math.max(0,r.top),Math.min(vh,r.bottom)]).sort((a,b)=>a[0]-b[0]);
  let gap=0,cur=0; for(const [a,b] of ys){ if(a>cur) gap=Math.max(gap,a-cur); cur=Math.max(cur,b)} gap=Math.max(gap,vh-cur);
  const xs=rects.map(r=>[Math.max(0,r.left),Math.min(vw,r.right)]).sort((a,b)=>a[0]-b[0]);
  let cover=0,c2=0; for(const [a,b] of xs){ if(b>c2){cover+=b-Math.max(a,c2);c2=b} }
  const small=[...app.querySelectorAll('button,.tile,.sign,.pick,[role=tab]')].filter(vis).map(e=>{const r=e.getBoundingClientRect();return {t:(e.id||e.className||e.tagName).toString().slice(0,24),w:Math.round(r.width),h:Math.round(r.height)}}).filter(x=>Math.min(x.w,x.h)<(adult?44:64));
  const txt=app.innerText||''; const emo=[...txt.matchAll(new RegExp(emojiSrc,'gu'))].map(m=>m[0]);
  const tiny=[...app.querySelectorAll('*')].filter(e=>e.children.length===0&&e.textContent.trim()&&vis(e)).map(e=>({s:parseFloat(getComputedStyle(e).fontSize),t:e.textContent.trim().slice(0,20)})).filter(x=>x.s<(adult?13:14));
  const hasChar=!!app.querySelector('.mate,.buddy,.pet,.logo,.modele img,.picbig');
  return {gapPct:Math.round(100*gap/vh),widthCoverPct:Math.round(100*cover/vw),smallTargets:small,emoji:emo,tinyText:tiny.slice(0,5),hasCharacter:hasChar,errs:window.__errs||[]}
 },{adult,emojiSrc:EMOJI.source})}
(async()=>{
  fs.mkdirSync(OUT,{recursive:true}); const b=await chromium.launch({args:['--autoplay-policy=no-user-gesture-required']}); const report={};
  for(const [fk,vp] of Object.entries(FORMATS)){
    fs.mkdirSync(path.join(OUT,fk),{recursive:true});
    const ctx=await b.newContext({viewport:vp}); const p=await ctx.newPage(); const errs=[];
    p.on('pageerror',e=>errs.push(e.message)); p.on('response',r=>{if(r.status()>=400&&!r.url().includes('voix'))errs.push(r.status()+' '+r.url())});
    await p.goto(URL);
    for(const s of SCREENS){
      await p.evaluate(pr=>{localStorage.clear();if(pr)localStorage.setItem('jm.p',JSON.stringify(pr))},s.prof);
      await p.reload(); await p.waitForTimeout(500);
      try{ await s.run(p); await p.waitForTimeout(1300);
        await p.screenshot({path:path.join(OUT,fk,s.id+'.png')});
        (report[fk]=report[fk]||{})[s.id]=await measure(p,!!s.adult);
      }catch(e){(report[fk]=report[fk]||{})[s.id]={error:String(e).slice(0,160)}}
    }
    report[fk]._pageErrors=errs; await ctx.close();
  }
  fs.writeFileSync(path.join(OUT,'report.json'),JSON.stringify(report,null,1)); await b.close(); console.log('ok');
})();
