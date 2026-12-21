/* Garde-fou : les 5 compagnons doivent s'afficher avec leurs sprites peints (img/manifest.json), jamais en dessin SVG de repli.
   Usage : node tools/audit/sprites.js [http://localhost:8123/index.html]   (échoue avec code 1 si un compagnon est en SVG) */
const {chromium}=require('playwright');
(async()=>{
  const url=process.argv[2]||'http://localhost:8123/index.html';
  const b=await chromium.launch(); const p=await b.newPage({viewport:{width:390,height:800}});
  await p.goto(url); let bad=0;
  for(const pet of ['lemy','cameo','fosa','kely','zebo']){
    await p.evaluate(pet=>localStorage.setItem('jm.p',JSON.stringify({hist:{},v:2,band:'5-7',pet,introDone:true,seen:{lire:1},owned:[]})),pet);
    await p.reload(); await p.waitForTimeout(1200);
    const r=await p.evaluate(()=>({svg:document.querySelectorAll('#buddy svg').length,img:document.querySelectorAll('#buddy img').length}));
    const ok=r.img>0&&r.svg===0; if(!ok) bad++;
    console.log((ok?'OK  ':'FAIL')+' '+pet+' '+JSON.stringify(r));
  }
  await b.close(); process.exit(bad?1:0);
})();
