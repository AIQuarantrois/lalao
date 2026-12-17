/* Prépare les images du jeu à partir des originaux de assets-src/ :
   retire le magenta, découpe une case d'une planche, redimensionne, écrit du WebP dans img/.
   Usage : node tools/decoupe.js   (il faut Edge ou Chrome, aucune dépendance) */
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const {spawn}=require('child_process');
const root=path.resolve(__dirname,'..');
const JOBS=[
  {src:'monde-foret-v3.png',out:'monde-foret.webp',width:720,q:0.72},
  {src:'monde-foret-v3.png',out:'monde-foret-flou.webp',width:360,q:0.6,blur:2}, /* derrière les jeux */
  {src:'perso-lemy-1.png',out:'lemy.webp',cell:[0,0],height:420,q:0.85},  /* case 1 : debout */
  {src:'perso-lemy-1.png',out:'lemy-cheer.webp',cell:[1,0],height:420,q:0.85}, /* case 2 : bravo */
  {src:'perso-lemy-1.png',out:'lemy-oops.webp',cell:[2,0],height:420,q:0.85}   /* case 3 : essaie encore, explique */
  ,{src:'perso-lemy-1.png',out:'lemy-wave.webp',cell:[0,1],height:420,q:0.85}  /* case 4 : salut */
  ,{src:'ui-bois-v1.png',out:'ui-carte.webp',rect:[20,100,720,820],width:320,q:0.85}
  ,{src:'ui-bois-v1.png',out:'ui-bulle.webp',rect:[745,75,765,390],width:520,q:0.85}
  ,{src:'ui-bois-v1.png',out:'ui-bouton.webp',rect:[890,480,490,495],width:220,q:0.85}
];
const browser=['C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Microsoft/Edge/Application/msedge.exe','C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome'].find(f=>fs.existsSync(f));
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

/* Exécutée dans la page. */
async function traiter(j){
  const im=new Image(); im.src='/assets-src/'+j.src; await im.decode();
  const canvas=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
  let sx=0,sy=0,sw=im.width,sh=im.height;
  if(j.cell){sw=im.width/3; sh=im.height/2; sx=j.cell[0]*sw; sy=j.cell[1]*sh;}
  if(j.rect) [sx,sy,sw,sh]=j.rect;
  let c=canvas(sw,sh), g=c.getContext('2d',{willReadFrequently:true}); g.drawImage(im,sx,sy,sw,sh,0,0,sw,sh);
  if(j.cell||j.rect){
    /* Fond magenta approximatif : transparence progressive, puis on retire le reflet magenta des bords. */
    const d=g.getImageData(0,0,sw,sh), p=d.data; let x0=sw,y0=sh,x1=0,y1=0;
    for(let i=0;i<p.length;i+=4){
      const m=Math.min(p[i],p[i+2])-p[i+1];
      if(m>60){ const a=Math.max(0,Math.min(1,(190-m)/130)); p[i+3]=Math.round(255*a); p[i]-=m*(1-a); p[i+2]-=m*(1-a); }
      if(p[i+3]>20){const x=(i/4)%sw,y=Math.floor(i/4/sw); x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y);}
    }
    g.putImageData(d,0,0);
    const t=canvas(x1-x0+1,y1-y0+1); t.getContext('2d').drawImage(c,-x0,-y0); c=t;
  }
  const k=j.width?j.width/c.width:j.height/c.height, o=canvas(Math.round(c.width*k),Math.round(c.height*k));
  const og=o.getContext('2d'); og.imageSmoothingQuality='high'; if(j.blur) og.filter='blur('+j.blur+'px)';
  const b=(j.blur||0)*3; og.drawImage(c,-b,-b,o.width+2*b,o.height+2*b); /* débord : évite un liseré transparent */
  return {w:o.width,h:o.height,data:o.toDataURL('image/webp',j.q).split(',')[1]};
}

(async()=>{
  const srv=http.createServer((q,r)=>{
    const f=path.join(root,path.normalize(decodeURIComponent(q.url)));
    if(q.url==='/'){r.writeHead(200,{'Content-Type':'text/html'});return r.end('<!DOCTYPE html>')}
    fs.readFile(f,(e,d)=>{if(e){r.writeHead(404);return r.end()} r.writeHead(200,{'Content-Type':'image/png'});r.end(d)});
  });
  await new Promise(r=>srv.listen(0,'127.0.0.1',r));
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'decoupe-'));
  const br=spawn(browser,['--headless=new','--remote-debugging-port=9334','--user-data-dir='+dir,'--no-first-run','about:blank']);
  try{
    let t; for(let i=0;i<50&&!t;i++){await sleep(200); try{t=(await (await fetch('http://127.0.0.1:9334/json')).json()).find(x=>x.type==='page')}catch(e){}}
    const ws=new WebSocket(t.webSocketDebuggerUrl); await new Promise(r=>ws.onopen=r);
    let id=0; const wait={};
    ws.onmessage=m=>{const d=JSON.parse(m.data); if(d.id) wait[d.id](d)};
    const send=(method,params)=>new Promise(r=>{wait[++id]=r;ws.send(JSON.stringify({id,method,params}))});
    await send('Page.navigate',{url:'http://127.0.0.1:'+srv.address().port+'/'}); await sleep(800);
    fs.mkdirSync(path.join(root,'img'),{recursive:true});
    for(const j of JOBS){
      const res=(await send('Runtime.evaluate',{expression:`(${traiter})(${JSON.stringify(j)})`,awaitPromise:true,returnByValue:true})).result;
      if(res.exceptionDetails) throw new Error(res.exceptionDetails.exception.description);
      const v=res.result.value, buf=Buffer.from(v.data,'base64');
      fs.writeFileSync(path.join(root,'img',j.out),buf);
      console.log(j.out,v.w+'x'+v.h,Math.round(buf.length/1024)+' Ko');
    }
    ws.close();
  } finally { br.kill(); srv.closeAllConnections(); srv.close(); }
})();
