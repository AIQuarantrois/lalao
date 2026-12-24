/* Liste toutes les phrases que le jeu peut dire (FR, EN) et celles sans clip dans audio/index.json.
   Usage : (serveur sur :8123)  NODE_PATH=$(npm root -g) node tools/voix/liste.js [sortie.json]
   Sortie 1 s'il manque un clip : une phrase sans clip est lue par la voix de l'appareil, donc avec un autre timbre. */
const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('http://localhost:8123/index.html');await p.waitForTimeout(800);
const r=await p.evaluate(async()=>{const idx=await (await fetch('audio/index.json',{cache:'no-store'})).json(),out={};
 for(const l of enabledLangs()){LANG=l;build();const T=new Set(),add=t=>{if(t)T.add(t)};
  ITEMS.forEach(i=>{if(i.speak)return;add(i.spk);add(i.praise);if(i.track==='ecrire'&&!/^[0-9]$/.test(i.glyph))add(i.glyph)});
  Object.values(PHRASES[l]).flat().forEach(t=>t.includes('{nom}')?Object.values(PETS).forEach(n=>add(t.replace('{nom}',n))):add(t));
  Object.values(WS[l]).forEach(add);for(let n=0;n<=20;n++)add(numWord(n));Object.values(OPW[l]).forEach(add);
  out[l]={total:T.size,manque:[...T].filter(t=>!idx[l][t])}}
 return out});
for(const l in r)console.log(l,r[l].total,'phrases,',r[l].manque.length,'sans clip');
if(process.argv[2])fs.writeFileSync(process.argv[2],JSON.stringify(r));
await b.close();process.exit(Object.values(r).some(x=>x.manque.length)?1:0)})();
