/* Garde-fou : les règles paysage ne doivent jamais s'appliquer en portrait (et inversement).
   Usage : node tools/audit/layout.js [url]   -> code 1 en cas d'échec */
const {chromium}=require('playwright');
(async()=>{
  const url=process.argv[2]||'http://localhost:8123/index.html';
  const b=await chromium.launch(); let bad=0;
  const base={hist:{},v:2,band:'5-7',pet:'lemy',introDone:true,seen:{lire:1,compter:1,ecrire:1,mots:1,calcul:1},owned:['d1']};
  const checks=[
    ['accueil','.scene',()=>show('home')],
    ['depart','.intro .wd',()=>{P.introDone=false;show('home')}],
    ['cadeau','.gift .wd',()=>{J={i:0,stars:3,gained:1};gift()}],
    ['sac','.bag',()=>show('bag')],
    ['jeu','.game',()=>startSession('lire')],
    ['parents','.adult.pspace',()=>{parentsOK=true;show('parents')}],
  ];
  for(const [w,h,land] of [[390,800,false],[360,740,false],[820,1180,false],[1440,900,true],[844,390,true]]){
    const p=await b.newPage({viewport:{width:w,height:h}}); await p.goto(url);
    for(const [n,sel,run] of checks){
      await p.evaluate(s=>localStorage.setItem('jm.p',JSON.stringify(s)),base); await p.reload(); await p.waitForTimeout(500);
      await p.evaluate(run); await p.waitForTimeout(500);
      const d=await p.evaluate(s=>{const e=document.querySelector(s);return e?getComputedStyle(e).display:null},sel);
      const grid=d==='grid';
      // en portrait : aucun de ces conteneurs ne doit être une grille, sauf la page parents à partir de 760 px
      const expectGrid = n==='parents' ? w>=760 : n==='accueil' ? true /* 5-7 ans : grille aussi en portrait (cinq activités) */ : land;
      const ok = d!==null && (n==='accueil'||n==='depart'||n==='cadeau'||n==='sac'||n==='jeu'||n==='parents' ? grid===expectGrid : true);
      if(!ok){bad++;console.log('FAIL',w+'x'+h,n,'display='+d,'attendu grille='+expectGrid)}
    }
    await p.close();
  }
  console.log(bad?bad+' échec(s)':'layout OK'); await b.close(); process.exit(bad?1:0);
})();
