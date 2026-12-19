/* Monde, compagnon, parcours, cadeau, sommeil, sac.
   Fichier chargé AVANT le script de index.html : il ne définit que des fonctions et des données,
   appelées plus tard (accès aux globales P, LANG, app, show, startSession… au moment de l'appel). */
const WT={
 fr:{play:'Jouer',choose:'Choisis ton ami !',friend:"C'est mon ami",hi:n=>`Salut ! Moi, c'est ${n} !`,back:n=>`Coucou ! ${n} t'attendait !`,
     go_lire:'On va lire !',go_compter:'On va compter !',go_ecrire:'On va écrire !',gift:'Un cadeau pour toi !',tap:'Touche le cadeau',
     tomorrow:'À demain',more:'Encore une fois',bag:'Mon sac',empty:'Pas encore',coucou:'Coucou !',swap:'Changer d\'ami',bravo:'Bravo !',allin:'Ton sac est plein !'},
 en:{play:'Play',choose:'Pick your friend!',friend:'This is my friend',hi:n=>`Hi! I'm ${n}!`,back:n=>`Hello! ${n} was waiting for you!`,
     go_lire:"Let's read!",go_compter:"Let's count!",go_ecrire:"Let's write!",gift:'A gift for you!',tap:'Tap the gift',
     tomorrow:'See you tomorrow',more:'Once more',bag:'My bag',empty:'Not yet',coucou:'Hello!',swap:'Change friend',bravo:'Great!',allin:'Your bag is full!'}
};
const WX=k=>{const t=WT[LANG]&&WT[LANG][k]!==undefined?WT[LANG][k]:WT.fr[k];return t};
/* Objets à collectionner (provisoires, emoji). La structure est prête pour des sprites. */
const GOODS=[
 {id:'hat1',e:'🎩',kind:'hat'},{id:'hat2',e:'👒',kind:'hat'},{id:'hat3',e:'🎀',kind:'hat'},{id:'hat4',e:'🌺',kind:'hat'},{id:'hat5',e:'👑',kind:'hat'},
 {id:'d1',e:'🌴',kind:'deco'},{id:'d2',e:'🦋',kind:'deco'},{id:'d3',e:'🌈',kind:'deco'},{id:'d4',e:'🍍',kind:'deco'},{id:'d5',e:'🥭',kind:'deco'},{id:'d6',e:'🐦',kind:'deco'},{id:'d7',e:'🌻',kind:'deco'}
];
const goodBy=id=>GOODS.find(g=>g.id===id);
const DECO_SLOTS=[[60,'33%'],[12,'46%'],[76,'46%'],[28,'24%'],[48,'20%'],[82,'30%'],[20,'38%']];

function pdata(){P.owned=P.owned||[];P.sessions=P.sessions||0;return P}
function petStage(){const n=Object.keys(P.hist).filter(mastered).length;return n>=30?3:n>=10?2:1}
function tod(){const h=new Date().getHours();return h>=6&&h<17?'jour':h>=17&&h<20?'soir':'nuit'}
function hatEmoji(){const g=P.hat&&goodBy(P.hat);return g?g.e:''}
let PM=null;
function bindPet(sel,cls,mood){
  const el=typeof sel==='string'?document.querySelector(sel):sel; if(!el||!P.pet) return null;
  PM=Pet.mount(el,{kind:()=>P.pet.kind,stage:petStage,hat:hatEmoji,cls,mood});
  return PM;
}
const petMood=(m,ms)=>{if(PM)PM(m,ms)};

function worldHtml(inner,mode){
  const owned=(P.owned||[]).map(goodBy).filter(g=>g&&g.kind==='deco').slice(0,DECO_SLOTS.length);
  return `<div class="world ${mode||tod()}"><div class="sky" aria-hidden="true">
    <div class="stars-bg"></div><div class="sun"></div><div class="land"></div>
    <svg class="cloud" style="left:6%;top:10%" viewBox="0 0 80 30" aria-hidden="true"><path d="M10 26 Q0 26 4 18 Q8 10 18 14 Q22 2 38 6 Q50 0 58 12 Q76 10 76 22 Q76 26 70 26Z" fill="#fff" opacity=".85"/></svg>
    <svg class="cloud" style="left:52%;top:20%;width:70px" viewBox="0 0 80 30" aria-hidden="true"><path d="M10 26 Q0 26 4 18 Q8 10 18 14 Q22 2 38 6 Q50 0 58 12 Q76 10 76 22 Q76 26 70 26Z" fill="#fff" opacity=".7"/></svg>
    <svg class="baobab" viewBox="0 0 120 150" aria-hidden="true"><path d="M44 148 C50 128 42 112 40 92 C38 72 46 58 44 46 L76 46 C74 58 82 72 80 92 C78 112 70 128 78 148 Z" fill="#9a6a45"/><path d="M52 140 C56 110 52 80 54 50 M68 140 C66 110 70 80 66 50" stroke="#7d5232" stroke-width="3" fill="none" opacity=".6"/><g stroke="#8a5a3a" stroke-width="6" stroke-linecap="round" fill="none"><path d="M60 48 L24 26"/><path d="M60 48 L96 24"/><path d="M60 48 L60 18"/></g><g fill="#3f9a50"><ellipse cx="22" cy="20" rx="22" ry="11"/><ellipse cx="60" cy="10" rx="24" ry="11"/><ellipse cx="98" cy="18" rx="22" ry="11"/></g><g fill="#58b565"><ellipse cx="20" cy="16" rx="14" ry="6"/><ellipse cx="60" cy="6" rx="15" ry="6"/><ellipse cx="98" cy="14" rx="14" ry="6"/></g></svg>
    
    ${owned.map((g,i)=>`<span class="deco" style="left:${DECO_SLOTS[i][0]}%;bottom:${DECO_SLOTS[i][1]}">${g.e}</span>`).join('')}
  </div>${inner}</div>`;
}

/* ---------- Choix du compagnon ---------- */
let pickKind=null;
function welcome(){
  if(!P.introDone) return intro();
  pickKind=null; setTimeout(()=>{if(document.querySelector('.pick'))say('choose')},400);
  app.innerHTML=`<section class="pick"><h1>${WX('choose')}</h1>
    <div class="cards">${CHAR_IDS.map(k=>`<button class="card" data-k="${k}" aria-label="${CHARS[k].name}"><div class="pet" id="pk-${k}"></div>${CHARS[k].name}</button>`).join('')}</div>
    <button class="okbtn" id="ok" disabled>${WX('friend')}</button></section>`;
  const moods={};
  CHAR_IDS.forEach(k=>{moods[k]=Pet.mount(document.getElementById('pk-'+k),{kind:()=>k,stage:()=>2,hat:()=>'',mood:'idle'})});
  document.querySelectorAll('.card').forEach(c=>c.onclick=()=>{
    ctx(); pickKind=c.dataset.k;
    document.querySelectorAll('.card').forEach(x=>x.classList.toggle('on',x===c));
    moods[pickKind]('cheer',1400); $('#ok').disabled=false; try{chime();say('n_'+pickKind)}catch(e){}
  });
  $('#ok').onclick=()=>{if(!pickKind)return; P.pet={kind:pickKind}; pdata(); save(); P.first=true; show('home')};
}

/* ---------- Accueil ---------- */
function home(){
  if(!P.introDone) return intro();
  if(!P.pet) return welcome();
  pdata();
  const first=P.first; P.first=false; save();
  const n=CHARS[P.pet.kind].name;
  app.innerHTML=`<section class="home2" style="flex:1;display:flex;flex-direction:column">
    ${worldHtml(`
      <div class="topr"><button class="icon" id="replay" aria-label="?">❓</button><button class="icon" id="mutehome" aria-label="Son">${P.mute?'🔇':'🔊'}</button><button class="icon" id="bagb" aria-label="${WX('bag')}">🎒</button></div>
      <div class="bubble" id="bub">${first?WX('hi')(n):WX('back')(n)}</div>
      <div class="pet big" id="pet" role="img" aria-label="${n}"></div>
      <div class="pw"><button class="playbtn hop" id="play" aria-label="${WX('play')}">${ico.play}</button>${first?'<span class="finger fp">👆</span>':''}</div>
      <div class="free">
        <button data-t="lire" aria-label="${U('lire')}">a</button>
        <button data-t="compter" aria-label="${U('compter')}">1</button>
        <button data-t="ecrire" aria-label="${U('ecrire')}">${ico.pencil.replace(/width="\d+"/,'width="26"').replace(/height="\d+"/,'height="26"')}</button>
      </div>`)}
    <div class="homefoot">
      <div class="langs">${enabledLangs().map(l=>`<button class="chip ${l===LANG?'on':''}" data-lang="${l}" aria-label="${LANGS[l].name}">${LANGS[l].label}</button>`).join('')}</div>
      <div class="gearwrap"><button id="gear" aria-label="Espace adulte, appui long">${ico.gear}</button><span>Espace adulte : appui long</span></div>
    </div></section>`;
  const m=bindPet('#pet','big','wave'); m('wave',2200);
  if(first) setTimeout(()=>{if(document.querySelector('#play'))say('tap_play')},900);
  $('#replay').onclick=()=>{P.introDone=false;show('intro')};
  $('#play').onclick=()=>{ctx();startJourney()};
  $('#bagb').onclick=()=>show('bag');
  $('#mutehome').onclick=()=>{P.mute=!P.mute;save();$('#mutehome').textContent=P.mute?'🔇':'🔊';stopSay()};
  window.homeIdle=setTimeout(()=>{ if(!document.querySelector('#play'))return; const pw=document.querySelector('.pw'); if(pw&&!pw.querySelector('.finger')) pw.insertAdjacentHTML('beforeend','<span class="finger fp">👆</span>'); petMood('wave',2000); say('tap_play') },10000);
  document.querySelectorAll('.free button').forEach(b=>b.onclick=()=>{ctx();startSession(b.dataset.t)});
  $('#pet').onclick=()=>{ctx();petMood('cheer',1200);try{chime()}catch(e){}};
  document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
  const g=$('#gear'); let hold=null;
  const stop=()=>{g.classList.remove('holding'); if(hold){clearTimeout(hold);hold=null}};
  g.addEventListener('pointerdown',()=>{g.classList.add('holding');hold=setTimeout(()=>{hold=null;show('studio')},1200)});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>g.addEventListener(ev,stop));
  g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')show('studio')});
  g.addEventListener('contextmenu',e=>e.preventDefault());
}

/* ---------- Parcours : 3 étapes, puis cadeau ---------- */
const JSTOPS=[['lire',5],['compter',4],['ecrire',2]];
let J=null;
function startJourney(){J={i:0,stars:0,gained:0}; runStop()}
function runStop(){const [t,len]=JSTOPS[J.i]; startSession(t,{len,journey:true})}
function finishSession(){ /* appelé quand une série est terminée */
  if(!S.journey) return show('end');
  J.stars+=S.stars; J.i++;
  if(J.i>=JSTOPS.length) return show('gift');
  interlude(JSTOPS[J.i][0]);
}
function interlude(t){
  app.innerHTML=`<section class="inter" style="display:flex;flex-direction:column">${worldHtml(`<div class="bubble">${WX('go_'+t)}</div><div class="pet big" id="pet"></div>`)}</section>`;
  bindPet('#pet','big','cheer')('cheer',1400); try{chime();say('go_'+t)}catch(e){}
  setTimeout(()=>{if(view==='inter'||document.querySelector('.inter'))runStop()},1500);
}
function bindBar(){
  const h=$('#help'),m=$('#mute'); if(!h) return;
  h.onclick=()=>{ctx();say('inst_'+S.track)};
  m.onclick=()=>{P.mute=!P.mute;save();m.textContent=P.mute?'🔇':'🔊';stopSay()};
}
function journeyMarks(){return !S||!S.journey||!J?'':`<div class="jmark" aria-hidden="true">${JSTOPS.map((s,k)=>`<b class="${k<J.i?'ok':k===J.i?'now':''}">${k<J.i?'✓':({lire:'a',compter:'1',ecrire:'✎'})[s[0]]}</b>`).join('<em></em>')}</div>`}

/* ---------- Cadeau ---------- */
function drawGift(){
  const free=GOODS.filter(g=>!P.owned.includes(g.id));
  if(!free.length) return null;
  return free[Math.floor(Math.random()*free.length)];
}
function gift(){
  pdata(); P.sessions++; save();
  app.innerHTML=`<section class="gift" style="display:flex;flex-direction:column">${worldHtml(`
    <div class="bubble">${WX('gift')}</div>
    <div class="stars" aria-label="${J?J.stars:0} ★">${Array.from({length:J?J.stars:0},()=>ico.star).join('')}</div>
    <div class="pet big" id="pet"></div>
    <button class="giftbox" id="box" aria-label="${WX('tap')}">🎁</button>
    <div class="row2" id="acts" hidden></div>`)}</section>`;
  bindPet('#pet','big','cheer')('cheer',1400); setTimeout(()=>say('gift'),500);
  $('#box').onclick=()=>{
    ctx(); const g=drawGift(); const box=$('#box');
    box.outerHTML=g?`<div class="reveal" aria-label="${g.e}">${g.e}</div>`:`<div class="bubble">${WX('allin')}</div>`;
    if(g){P.owned.push(g.id); if(g.kind==='hat') P.hat=g.id; save();}
    petMood('cheer',1800); try{jingle();confetti()}catch(e){}
    if(g&&g.kind==='hat') bindPet('#pet','big','cheer')('cheer',1800);
    const a=$('#acts'); a.hidden=false;
    a.innerHTML=`<button class="big2 pri" id="sl">${WX('tomorrow')} 🌙</button><button class="big2" id="mo">${WX('more')}</button>`;
    $('#sl').onclick=()=>{say('tomorrow');show('sleep')}; $('#mo').onclick=()=>startJourney();
  };
}

/* ---------- Sommeil ---------- */
function sleep(){
  app.innerHTML=`<section class="sleepv" style="display:flex;flex-direction:column">${worldHtml(`
    <div class="zzz" aria-hidden="true">z z z</div><div class="pet big" id="pet"></div>`,'nuit')}</section>`;
  bindPet('#pet','big','sleep');
  const w=document.querySelector('.sleepv');
  w.onclick=()=>{ctx();w.onclick=null;petMood('wave',1400);try{chime();say('coucou')}catch(e){}
    document.querySelector('.zzz').outerHTML=`<div class="bubble">${WX('coucou')}</div>`; setTimeout(()=>show('home'),1500)};
}

/* ---------- Sac ---------- */
function bag(){
  pdata();
  app.innerHTML=`<section class="bag"><div style="display:flex;gap:12px;align-items:center;align-self:stretch"><button class="icon" id="back" aria-label="${U('home')}">${ico.home}</button><h1>${WX('bag')}</h1></div>
    <div class="pet big" id="pet"></div>
    <div class="bagg">${GOODS.map(g=>{const has=P.owned.includes(g.id);return `<button data-id="${g.id}" class="${has?(P.hat===g.id?'on':''):'empty'}" ${has?'':'aria-label="'+WX('empty')+'"'}>${has?g.e:'?'}</button>`}).join('')}</div>
    <button class="big2" id="swap">${WX('swap')}</button></section>`;
  bindPet('#pet','big','idle');
  $('#back').onclick=()=>show('home');
  $('#swap').onclick=()=>{P.pet=null;save();show('home')};
  document.querySelectorAll('.bagg button:not(.empty)').forEach(b=>b.onclick=()=>{
    const g=goodBy(b.dataset.id); if(g.kind==='hat'){P.hat=P.hat===g.id?null:g.id;save();show('bag')} else petMood('cheer',900);
  });
}

/* ---------- Introduction du jeu (première fois) : présente Lalao, pas un compagnon ---------- */
let introRun=0;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const sayMin=async(k,min)=>{await Promise.all([say(k),wait(min)])};
function intro(){
  const my=++introRun, live=()=>my===introRun&&document.querySelector('.intro');
  app.innerHTML=`<section class="intro">${worldHtml(`
    <div class="logo" id="logo">Lalao</div>
    <div class="trio3" id="trio3" aria-hidden="true"><div class="ic r">a</div><div class="ic g">1</div><div class="ic b">${ico.pencil}</div></div>
    <div class="how" id="how" aria-hidden="true"><span>👂</span><span>👀</span><span>👆</span></div>
    <button class="okbtn" id="start">▶</button>
    <button class="skip" id="skip" aria-label="Passer">⏭</button>`,'jour')}</section>`;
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
   lire:`<div class="dm"><div class="dear">${ico.ear}</div><div class="dt"><b>a</b><b class="ok">i</b><b>o</b></div><span class="finger f1">👆</span></div>`,
   compter:`<div class="dm"><div class="dc"><i>1</i><i>2</i><i>3</i></div><div class="dt"><b>2</b><b class="ok">3</b><b>4</b></div><span class="finger f2">👆</span></div>`,
   ecrire:`<div class="dm"><svg viewBox="0 0 60 80" class="dw"><path d="M30 8 L30 68" pathLength="1"/></svg><span class="finger f3">👆</span></div>`}[t];
  app.innerHTML=`<section class="instr">${worldHtml(`
    <div class="pet sm2" id="pet"></div>${demo}
    <button class="okbtn" id="go" aria-label="OK">▶</button>`)}</section>`;
  bindPet('#pet','sm2','idle');
  $('#go').onclick=next;
  say('inst_'+t).then(()=>wait(900)).then(()=>{if(my===introRun)next()});
}

function confetti(){
  const host=document.querySelector('.world'); if(!host||matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const cols=['#e0412a','#f2b51d','#2b8a57','#2f6fb2','#fff'];
  for(let i=0;i<36;i++){const c=document.createElement('i');c.className='cf';c.style.cssText=`left:${Math.random()*100}%;background:${cols[i%5]};animation-delay:${Math.random()*.4}s;animation-duration:${1.6+Math.random()*1.2}s`;host.appendChild(c);setTimeout(()=>c.remove(),3400)}
}
