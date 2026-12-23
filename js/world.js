/* Monde, compagnon, parcours, cadeau, sommeil, sac.
   Fichier chargé AVANT le script de index.html : il ne définit que des fonctions et des données,
   appelées plus tard (accès aux globales P, LANG, app, show, startSession… au moment de l'appel). */
const WT={
 fr:{play:'Jouer',choose:'Choisis ton ami !',friend:"C'est mon ami",hi:n=>`Salut ! Moi, c'est ${n} !`,back:n=>`Coucou ! ${n} t'attendait !`,
     go_lire:'On va lire !',go_compter:'On va compter !',go_ecrire:'On va écrire !',go_trouver:'On va chercher !',go_formes:'Les formes !',go_mots:'On va lire des mots !',go_epeler:'On va écrire des mots !',go_calcul:'On va calculer !',gift:'Un cadeau pour toi !',tap:'Touche le cadeau',
     tomorrow:'À demain',newland:'Un nouveau pays t\'attend !',more:'Encore une fois',bag:'Mon sac',empty:'Pas encore',coucou:'Coucou !',swap:'Changer d\'ami',bravo:'Bravo !',allin:'Ton sac est plein !'},
 en:{play:'Play',choose:'Pick your friend!',friend:'This is my friend',hi:n=>`Hi! I'm ${n}!`,back:n=>`Hello! ${n} was waiting for you!`,
     go_lire:"Let's read!",go_compter:"Let's count!",go_ecrire:"Let's write!",go_trouver:"Let's find!",go_formes:'Shapes!',go_mots:"Let's read words!",go_epeler:"Let's spell!",go_calcul:"Let's do maths!",gift:'A gift for you!',tap:'Tap the gift',
     tomorrow:'See you tomorrow',newland:'A new land is waiting for you!',more:'Once more',bag:'My bag',empty:'Not yet',coucou:'Hello!',swap:'Change friend',bravo:'Great!',allin:'Your bag is full!'}
};
const WX=k=>{const t=WT[LANG]&&WT[LANG][k]!==undefined?WT[LANG][k]:WT.fr[k];return t};
/* Objets à collectionner (provisoires, emoji). La structure est prête pour des sprites. */
const GOODS=[
 {id:'hat1',e:'🎩',kind:'hat'},{id:'hat2',e:'👒',kind:'hat'},{id:'hat3',e:'🎀',kind:'hat'},{id:'hat4',e:'🌺',kind:'hat'},{id:'hat5',e:'👑',kind:'hat'},
 {id:'d1',e:'🌴',kind:'deco'},{id:'d2',e:'🦋',kind:'deco'},{id:'d3',e:'🌈',kind:'deco'},{id:'d4',e:'🍍',kind:'deco'},{id:'d5',e:'🥭',kind:'deco'},{id:'d6',e:'🐦',kind:'deco'},{id:'d7',e:'🌻',kind:'deco'}
];
const goodBy=id=>GOODS.find(g=>g.id===id);
const GS=g=>'img/obj/'+g.id+'.webp';
const GI=(g,c)=>`<img class="${c||'gi'}" src="${GS(g)}" alt="" draggable="false">`;
const DECO_SLOTS=[[60,'33%'],[12,'46%'],[76,'46%'],[28,'24%'],[48,'20%'],[82,'30%'],[20,'38%']];

const WORLDS=[['foret',0],['riziere',5],['plage',15],['plateaux',30]]; /* [id, items maîtrisés pour ouvrir] */
const nMastered=()=>Object.keys(P.hist).filter(mastered).length;
const worldOpen=id=>{const w=WORLDS.find(x=>x[0]===id);return !!w&&nMastered()>=w[1]};
const curWorld=()=>worldOpen(P.world)?P.world:'foret';
const applyWorld=()=>{document.body.dataset.w=curWorld()};
function pdata(){P.owned=P.owned||[];P.sessions=P.sessions||0;return P}
function petStage(){const n=Object.keys(P.hist).filter(mastered).length;return n>=30?3:n>=10?2:1}
function tod(){const h=new Date().getHours();return h>=6&&h<17?'jour':h>=17&&h<20?'soir':'nuit'}
function hatEmoji(){const g=P.hat&&goodBy(P.hat);return g?GS(g):''}
let PM=null;
function bindPet(sel,cls,mood){
  const el=typeof sel==='string'?document.querySelector(sel):sel; if(!el||!P.pet) return null;
  PM=Pet.mount(el,{kind:()=>P.pet,stage:petStage,hat:hatEmoji,cls,mood});
  return PM;
}
const petMood=(m,ms)=>{if(document.querySelector('#mate')){mood(m);if(ms)setTimeout(()=>{if(document.querySelector('#mate'))mood('idle')},ms)}else if(PM)PM(m,ms)};

function worldHtml(inner,mode){
  const owned=(P.owned||[]).map(goodBy).filter(g=>g&&g.kind==='deco').slice(0,DECO_SLOTS.length);
  return `<div class="wd ${mode||''}">${owned.map((g,i)=>`<span class="deco" style="left:${DECO_SLOTS[i][0]}%;bottom:${DECO_SLOTS[i][1]}">${GI(g,'gi')}</span>`).join('')}${inner}</div>`;
}

/* Décorations gagnées, posées sur l'accueil */
function homeDecos(){
  const o=(P.owned||[]).map(goodBy).filter(g=>g&&g.kind==='deco');
  return o.length?`<div class="hdeco" aria-hidden="true">${o.map(g=>`<i>${GI(g,'gi')}</i>`).join('')}</div>`:'';
}

/* ---------- Accueil : boutons ajoutés au monde de l'accueil (le gabarit est dans index.html) ---------- */
function bindHome(first){
  pdata();
  $('#play').onclick=()=>{ctx();startJourney()};
  $('#bagb').onclick=()=>show('bag');
  $('#replay').onclick=()=>{P.introDone=false;save();show('intro')};
  $('#mutehome').onclick=()=>{P.mute=!P.mute;save();$('#mutehome').innerHTML=P.mute?ico.muet:ico.son;stopSay()};
  /* un petit objet du monde au pied du compagnon (tiré au sort à chaque accueil) */
  {const ws=curWorld(),pool=[1,2,3,4].map(k=>`m-${ws}${k}`).concat(ws==='plage'?['coquillage']:[]);$('#buddy').style.setProperty('--obj',`url(../img/obj/${pool[Math.floor(Math.random()*pool.length)]}.webp)`)}
  $('#buddy').onclick=()=>{ctx();anim('fete');try{chime()}catch(e){}};
  if(first) setTimeout(()=>{if(document.querySelector('#play'))narr('tap_play')},900);
  window.homeIdle=setTimeout(()=>{ if(!document.querySelector('#play'))return; const pw=document.querySelector('.pw'); if(pw&&!pw.querySelector('.finger')) pw.insertAdjacentHTML('beforeend','<span class="finger fp">'+ico.main+'</span>'); anim('salue'); narr('tap_play') },10000);
}

/* ---------- Parcours : 3 étapes, puis cadeau ---------- */
const JLEN={lire:5,compter:4,ecrire:2,trouver:5,formes:5,mots:5,epeler:3,calcul:5};
let JSTOPS=[];
let J=null;
function startJourney(){JSTOPS=bandTracks().map(t=>[t,(P.band==='5-7'&&{mots:4,calcul:4}[t])||JLEN[t]||5]); J={i:0,stars:0,gained:0}; runStop()}
function runStop(){const [t,len]=JSTOPS[J.i]; startSession(t,{len,journey:true})}
function finishSession(){ /* appelé quand une série est terminée */
  if(!S.journey) return show('end');
  J.stars+=S.stars; J.i++;
  if(J.i>=JSTOPS.length) return show('gift');
  interlude(JSTOPS[J.i][0]);
}
function interlude(t){
  app.innerHTML=`<section class="inter" style="display:flex;flex-direction:column">${worldHtml(`<div class="bois bubble">${WX('go_'+t)}</div><div class="pet big" id="pet"></div>`)}</section>`;
  bindPet('#pet','big','cheer')('cheer',1400); try{chime();narr('go_'+t)}catch(e){}
  setTimeout(()=>{if(view==='inter'||document.querySelector('.inter'))runStop()},1500);
}
function bindBar(){
  const h=$('#help'),m=$('#mute'); if(!h) return;
  h.onclick=()=>{ctx();narr('inst_'+S.track)};
  m.onclick=()=>{P.mute=!P.mute;save();m.innerHTML=P.mute?ico.muet:ico.son;stopSay()};
}
function journeyMarks(){return !S||!S.journey||!J?'':`<div class="jmark" aria-hidden="true">${JSTOPS.map((s,k)=>`<b class="${k<J.i?'ok':k===J.i?'now':''}">${k<J.i?IC('valider'):({lire:'a',compter:'1',ecrire:ico.crayon,trouver:'<img src="img/mot-banane.webp" alt="">',formes:'▲',mots:'Ab',epeler:ico.crayon,calcul:'+'})[s[0]]}</b>`).join('<em></em>')}</div>`}

/* ---------- Cadeau ---------- */
function drawGift(){
  const free=GOODS.filter(g=>!P.owned.includes(g.id));
  if(!free.length) return null;
  return free[Math.floor(Math.random()*free.length)];
}
function gift(){
  pdata(); P.sessions++;
  const nOpen=WORLDS.filter(([id])=>worldOpen(id)).length, newW=nOpen>(P.wSeen||1);
  if(newW){P.world=WORLDS[nOpen-1][0];applyWorld()} P.wSeen=nOpen; save();
  if(newW) setTimeout(()=>narr('newland'),600);
  app.innerHTML=`<section class="gift" style="display:flex;flex-direction:column">${worldHtml(`
    <div class="bois bubble">${newW?WX('newland'):WX('gift')}</div>
    ${newW?`<div class="wunlock" aria-hidden="true" style="background-image:url(img/monde-${P.world}-flou.webp)"><img class="lk-c" src="img/ic-cadenas.webp" alt=""><img class="lk-o" src="img/ic-cadenas-ouvert.webp" alt=""></div>`:''}
    <div class="stars" aria-label="${J?J.stars:0} ★">${starsHtml(J?J.stars:0)}</div>
    <div class="pet big" id="pet"></div>
    <button class="giftbox" id="box" aria-label="${WX('tap')}"><img src="img/obj/cadeau.webp" alt="" draggable="false"></button>
    <div class="row2" id="acts" hidden></div>`)}</section>`;
  bindPet('#pet','big','cheer')('cheer',1400); setTimeout(()=>narr('gift'),500);
  $('#box').onclick=()=>{
    ctx(); const g=drawGift(); const box=$('#box');
    box.outerHTML=g?`<div class="reveal" aria-label="${g.e}"><img class="rv-open" src="img/obj/cadeau-ouvert.webp" alt="" draggable="false"><span class="rv-item">${GI(g,'gi')}</span></div>`:`<div class="bois bubble">${WX('allin')}</div>`;
    if(g){P.owned.push(g.id); if(g.kind==='hat') P.hat=g.id; save();}
    petMood('cheer',1800); try{jingle();confetti()}catch(e){}
    if(g&&g.kind==='hat') bindPet('#pet','big','cheer')('cheer',1800);
    const a=$('#acts'); a.hidden=false;
    a.innerHTML=`<button class="big2 pri" id="sl">${WX('tomorrow')} ${IC('lune')}</button><button class="big2" id="mo">${WX('more')}</button>`;
    $('#sl').onclick=()=>{narr('tomorrow');show('sleep')}; $('#mo').onclick=()=>startJourney();
  };
}

/* ---------- Sommeil ---------- */
function sleep(){
  app.innerHTML=`<section class="sleepv" style="display:flex;flex-direction:column">${worldHtml(`
    <div class="zzz" aria-hidden="true">z z z</div><div class="pet big" id="pet"></div>`,'nuit')}</section>`;
  bindPet('#pet','big','sleep'); document.body.classList.add('nuit');
  const w=document.querySelector('.sleepv');
  w.onclick=()=>{ctx();w.onclick=null;petMood('wave',1400);try{chime();narr('coucou')}catch(e){}
    document.querySelector('.zzz').outerHTML=`<div class="bois bubble">${WX('coucou')}</div>`; setTimeout(()=>show('home'),1500)};
}

/* ---------- Sac ---------- */
function bag(){
  pdata();
  app.innerHTML=`<section class="bag"><div style="display:flex;gap:12px;align-items:center;align-self:stretch"><button class="icon" id="back" aria-label="${U('home')}">${ico.home}</button><h1>${WX('bag')}</h1></div>
    <div class="pet big" id="pet"></div>
    <div class="wgrid">${WORLDS.map(([id])=>`<button data-w="${id}" aria-label="${id}" class="${worldOpen(id)?(curWorld()===id?'on':''):'lock'}" style="background-image:url(img/monde-${id}-flou.webp)"></button>`).join('')}</div>
    <div class="bagg">${GOODS.map(g=>{const has=P.owned.includes(g.id);return `<button data-id="${g.id}" class="${has?(P.hat===g.id?'on':''):'empty'}" ${has?'':'aria-label="'+WX('empty')+'"'}>${GI(g,has?'gi':'gi sil')}</button>`}).join('')}</div>
    <button class="big2" id="swap">${WX('swap')}</button></section>`;
  bindPet('#pet','big','idle');
  $('#back').onclick=()=>show('home');
  $('#swap').onclick=()=>{P.pet=null;save();show('home')};
  document.querySelectorAll('.wgrid button:not(.lock)').forEach(b=>b.onclick=()=>{P.world=b.dataset.w;save();applyWorld();show('bag')});
  document.querySelectorAll('.bagg button:not(.empty)').forEach(b=>b.onclick=()=>{
    const g=goodBy(b.dataset.id); if(g.kind==='hat'){P.hat=P.hat===g.id?null:g.id;save();show('bag')} else petMood('cheer',900);
  });
}

/* ---------- Introduction du jeu (première fois) : présente Lalao, pas un compagnon ---------- */
let introRun=0;
const sayMin=async(k,min)=>{await Promise.all([narr(k),wait(min)])};
function intro(){
  const my=++introRun, live=()=>my===introRun&&document.querySelector('.intro');
  app.innerHTML=`<section class="intro">${worldHtml(`
    <div class="logo" id="logo"><span>Lalao</span></div>
    <div class="buddy" id="intro-buddy" aria-hidden="true">${petHtml('lemy','wave')}</div>
    <div class="trio3" id="trio3" aria-hidden="true"><div class="ic r">a</div><div class="ic g">1</div><div class="ic b">${ico.crayon}</div></div>
    <div class="how" id="how" aria-hidden="true"><span>${IC('oreille')}</span><span>${ico.oeil}</span><span>${ico.main}</span></div>
    <button class="okbtn" id="start" aria-label="Jouer">${ico.play}</button>
    <button class="skip" id="skip" aria-label="Passer">${ico.passer}</button>`,'jour')}</section>`;
  const go=()=>{introRun++;stopSay();P.introDone=true;save();show('home')};
  $('#skip').onclick=go;
  $('#start').onclick=async()=>{
    ctx(); $('#start').remove(); const L=$('#logo'), T=$('#trio3'), H=$('#how');
    L.classList.add('on'); try{jingle()}catch(e){}
    await sayMin('intro1',1800); if(!live()) return;
    T.classList.add('on'); const ics=[...T.children];
    for(const [i,ic] of ics.entries()){ic.classList.add('hi'); await wait(i?900:300); if(!live())return}
    await sayMin('intro2',3000); if(!live()) return;
    ics.forEach(x=>x.classList.remove('hi')); T.classList.remove('on'); H.classList.add('on');
    [...H.children].forEach((s,i)=>setTimeout(()=>s.classList.add('hi'),i*1100));
    await sayMin('intro3',3600); if(!live()) return;
    await wait(500); if(live()) go();
  };
}
function jingle(){[523,659,784,1047].forEach((f,i)=>note(f,i*.12,.3,.18))}

/* ---------- Consigne d'une activité (la première fois) ---------- */
function instruct(t,cb){
  P.seen=P.seen||{}; P.seen[t]=1; save();
  const my=++introRun; let done=false; const next=()=>{if(done)return;done=true;introRun++;stopSay();cb()};
  const demo={
   lire:`<div class="dm"><div class="dear">${ico.ear}</div><div class="dt"><b>a</b><b class="ok">i</b><b>o</b></div><span class="finger f1">${ico.main}</span></div>`,
   compter:`<div class="dm"><div class="dc"><i>1</i><i>2</i><i>3</i></div><div class="dt"><b>2</b><b class="ok">3</b><b>4</b></div><span class="finger f2">${ico.main}</span></div>`,
   ecrire:`<div class="dm"><svg viewBox="0 0 60 80" class="dw"><path d="M30 8 L30 68" pathLength="1"/></svg><span class="finger f3">${ico.main}</span></div>`,
   trouver:`<div class="dm"><div class="dear">${ico.ear}</div><div class="dt dti"><b><img src="img/mot-pomme.webp" alt=""></b><b class="ok"><img src="img/mot-banane.webp" alt=""></b></div><span class="finger f1">${ico.main}</span></div>`,
   mots:`<div class="dm"><div class="picbig"><img src="img/mot-banane.webp" alt=""></div><div class="dt"><b>pomme</b><b class="ok">banane</b></div><span class="finger f1">${ico.main}</span></div>`,
   epeler:`<div class="dm"><div class="dear">${ico.ear}</div><div class="dt"><b class="ok">c</b><b class="ok">o</b><b>t</b></div><span class="finger f1">${ico.main}</span></div>`,
   calcul:`<div class="dm"><div class="dt"><b>3 + 4</b><b class="ok">7</b></div><span class="finger f2">${ico.main}</span></div>`,
   formes:`<div class="dm"><div class="dear">${ico.ear}</div><div class="dt dti"><b>${shapeSvg('carre','#2f6fb2')}</b><b class="ok">${shapeSvg('rond','#e0412a')}</b></div><span class="finger f1">${ico.main}</span></div>`}[t];
  app.innerHTML=`<section class="instr">${worldHtml(`
    <div class="pet sm2" id="pet"></div>${demo}
    <button class="okbtn" id="go" aria-label="OK">${ico.fleche}</button>`)}</section>`;
  bindPet('#pet','sm2','idle');
  $('#go').onclick=next;
  narr('inst_'+t).then(()=>wait(900)).then(()=>{if(my===introRun)next()});
}

/* Étincelles autour d'un élément (bonne réponse) */
function spark(el){
  if(!el||matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const r=el.getBoundingClientRect(), n=6;
  for(let i=0;i<n;i++){
    const a=Math.PI*2*i/n+Math.random()*.5, d=Math.max(r.width,r.height)*.5+14, e=document.createElement('img');
    e.src='img/obj/etincelle.webp'; e.alt=''; e.className='spk'; e.draggable=false;
    e.style.cssText=`left:${r.left+r.width/2}px;top:${r.top+r.height/2}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px;animation-delay:${i*.03}s`;
    document.body.appendChild(e); setTimeout(()=>e.remove(),1000);
  }
}
function confetti(){
  const host=document.querySelector('.world'); if(!host||matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  for(let i=0;i<36;i++){const c=document.createElement('i');c.className='cf';c.style.cssText=`left:${Math.random()*100}%;background-image:url(img/obj/cf${1+i%16}.webp);animation-delay:${Math.random()*.4}s;animation-duration:${1.6+Math.random()*1.2}s`;host.appendChild(c);setTimeout(()=>c.remove(),3400)}
}

/* Si l'enfant ne touche plus : on rejoue le son, on montre la bonne tuile, le compagnon fait signe. */
function armIdle(){
  clearTimeout(S.idleT);
  S.idleT=setTimeout(()=>{ if(view==='game'&&!S.lock){ play(S.target.id); hintTile(); petMood('wave',1500); armIdle() } },9000);
}

/* ---------- Adaptation à la taille de l'écran : le jeu est dessiné pour ~420x820, on l'agrandit sur tablette/ordinateur ---------- */
