/* Hors ligne : tout le jeu est mis en cache au premier lancement.
   Changer V à chaque nouvelle version publiée pour forcer la mise à jour. */
const V='lalao-v19';
const SHELL=['img/lemy1/idle.webp','img/lemy1/cheer.webp','img/lemy1/oops.webp','img/lemy1/wave.webp','img/lemy1/sleep.webp','img/lemy1/head.webp','img/lemy2/idle.webp','img/lemy2/cheer.webp','img/lemy2/oops.webp','img/lemy2/wave.webp','img/lemy2/sleep.webp','img/lemy2/head.webp','img/lemy3/idle.webp','img/lemy3/cheer.webp','img/lemy3/oops.webp','img/lemy3/wave.webp','img/lemy3/sleep.webp','img/lemy3/head.webp','css/shell.css','js/companion.js','js/say.js','js/world.js','img/manifest.json','img/cameo.webp','img/cameo-cheer.webp','img/cameo-oops.webp','img/cameo-wave.webp','img/zebo.webp','img/zebo-cheer.webp','img/zebo-dodo.webp','img/zebo-tete.webp','./','index.html','manifest.webmanifest','fonts/andika-400.woff2','fonts/andika-700.woff2','icons/icon-192.png','icons/icon-512.png','img/monde-foret.webp','img/monde-foret-flou.webp','img/ui-carte.webp','img/ui-bulle.webp','img/ui-bouton.webp','img/lemy.webp','img/lemy-cheer.webp','img/lemy-oops.webp','img/lemy-wave.webp','voix.json','audio/index.json'];
self.addEventListener('install',e=>{
  e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{}))).then(()=>fetch('audio/index.json').then(r=>r.json()).then(j=>Promise.all(Object.values(j).flatMap(m=>Object.values(m)).map(f=>c.add('audio/'+f).catch(()=>{})))).catch(()=>{}))).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET') return;
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(res=>{
    if(res.ok&&new URL(e.request.url).origin===location.origin){const cp=res.clone();caches.open(V).then(c=>c.put(e.request,cp))}
    return res;
  }).catch(()=>caches.match('index.html'))));
});
