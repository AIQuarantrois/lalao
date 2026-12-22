/* Espace parents : barrière parentale (calcul posé en toutes lettres) puis tableau de bord.
   Rien ne quitte l'appareil : l'export est un fichier que le parent enregistre lui-même. */
let GATE=null, parentsOK=false, pTab='suivi', pMsg='';
const GLOCK_MS=60000;
/* nombre → lettres (0-99) */
function numWords99(n,l){
  const fr=['zéro','un','deux','trois','quatre','cinq','six','sept','huit','neuf','dix','onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf'];
  const en=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen'];
  if(l==='en'){
    if(n<20) return en[n];
    const t=['','','twenty','thirty','forty','fifty','sixty','seventy','eighty','ninety'][Math.floor(n/10)];
    return n%10?t+'-'+en[n%10]:t;
  }
  if(n<20) return fr[n];
  const d=Math.floor(n/10), u=n%10;
  if(d===7) return 'soixante'+(u===1?' et onze':'-'+fr[10+u]);
  if(d===9) return 'quatre-vingt-'+fr[10+u];
  if(d===8) return u?'quatre-vingt-'+fr[u]:'quatre-vingts';
  const t=['','','vingt','trente','quarante','cinquante','soixante'][d];
  return u===0?t:u===1?t+' et un':t+'-'+fr[u];
}
function newGate(){
  const r=(a,b)=>a+Math.floor(Math.random()*(b-a+1)), k=r(0,2);
  let a,b,op,ans;
  if(k===0){a=r(23,48);b=r(24,49);op='+';ans=a+b}
  else if(k===1){a=r(61,95);b=r(24,48);op='−';ans=a-b}
  else{a=r(6,9);b=r(7,9);op='×';ans=a*b}
  const words={fr:{'+':'plus','−':'moins','×':'fois'},en:{'+':'plus','−':'minus','×':'times'}}[LANG==='en'?'en':'fr'];
  const l=LANG==='en'?'en':'fr';
  GATE={ans,txt:`${numWords99(a,l)} ${words[op]} ${numWords99(b,l)}`,val:'',tries:0};
}
function gateLocked(){return (P.gateLock||0)>Date.now()}
function gate(){
  const fr=LANG!=='en';
  if(gateLocked()){
    const s=Math.ceil((P.gateLock-Date.now())/1000);
    app.innerHTML=`<section class="adult gate"><header><button class="icon" id="back" aria-label="${U('home')}">${ico.home}</button><h1>${fr?'Espace parents':'Parents area'}</h1></header>
      <div class="note">${fr?`Trop d'erreurs. Réessayez dans ${s} s.`:`Too many mistakes. Try again in ${s} s.`}</div></section>`;
    $('#back').onclick=()=>show('home'); setTimeout(()=>{if(view==='gate')gate()},1000); return;
  }
  if(!GATE) newGate();
  app.innerHTML=`<section class="adult gate">
    <header><button class="icon" id="back" aria-label="${U('home')}">${ico.home}</button><h1>${ico.cle}${fr?'Espace parents':'Parents area'}</h1></header>
    <div class="note">${fr?'Cette zone est réservée aux adultes. Pour y entrer, résolvez ce calcul :':'This area is for adults. To enter, solve this sum:'}</div>
    <div class="gq">${GATE.txt}<span> = ?</span></div>
    <div class="gv" id="gv" aria-live="polite">${GATE.val||'&nbsp;'}</div>
    <div class="kp">${[1,2,3,4,5,6,7,8,9].map(n=>`<button data-k="${n}">${n}</button>`).join('')}<button data-k="del" aria-label="${fr?'Effacer':'Erase'}">⌫</button><button data-k="0">0</button><button data-k="ok" class="okk" aria-label="OK">${IC('valider')}</button></div>
    ${GATE.err?`<div class="msg">${fr?'Ce n\'est pas le bon résultat.':'That is not the right answer.'}</div>`:''}
  </section>`;
  $('#back').onclick=()=>{GATE=null;show('home')};
  document.querySelectorAll('.kp button').forEach(b=>b.onclick=()=>{
    const k=b.dataset.k; GATE.err=false;
    if(k==='del') GATE.val=GATE.val.slice(0,-1);
    else if(k==='ok'){
      if(+GATE.val===GATE.ans&&GATE.val!==''){GATE=null;parentsOK=true;pTab='suivi';pMsg='';return show('parents')}
      GATE.tries++; if(GATE.tries>=3){P.gateLock=Date.now()+GLOCK_MS;save();GATE=null;return gate()}
      const t=GATE.tries; newGate(); GATE.tries=t; GATE.err=true; return gate();
    }else if(GATE.val.length<3) GATE.val+=k;
    $('#gv').textContent=GATE.val||'\u00a0';
  });
}
/* ---------- Tableau de bord ---------- */
const PTABS=[['suivi','Suivi'],['enfant','Enfant'],['voix','Voix'],['donnees','Données']];
const TRNAME={lire:'Lire (lettres, syllabes)',compter:'Compter',ecrire:'Écrire (tracé)',trouver:'Trouve (images)',formes:'Formes et couleurs',mots:'Mots',epeler:'Écris les mots',calcul:'Calcul'};
function trackStats(t){
  const items=ITEMS.filter(i=>i.track===t&&i.stage>=fromOf(t)&&i.stage<maxStages(t));
  const m=items.filter(i=>mastered(i.id)).length;
  const played=items.filter(i=>P.hist[i.id]&&P.hist[i.id].n).length;
  const n=items.reduce((a,i)=>a+(P.hist[i.id]?P.hist[i.id].n:0),0), ok=items.reduce((a,i)=>a+(P.hist[i.id]?P.hist[i.id].ok:0),0);
  return {items,m,played,n,ok};
}
function pSuivi(){
  const tr=bandTracks();
  const rows=tr.map(t=>{const s=trackStats(t), pct=s.items.length?Math.round(100*s.m/s.items.length):0;
    return `<div class="prow"><div class="ptop"><b>${TRNAME[t]||t}</b><span>${s.m} / ${s.items.length} acquis</span></div>
      <div class="pbar"><i style="width:${pct}%"></i></div>
      <div class="psub">${s.n?`${s.n} essais, ${Math.round(100*s.ok/s.n)} % réussis du premier coup`:'pas encore joué'}</div></div>`}).join('');
  const weak=ITEMS.filter(i=>tr.includes(i.track)&&P.hist[i.id]&&P.hist[i.id].n>=3&&!mastered(i.id)).map(i=>({i,a:acc(i.id)})).filter(x=>x.a!==null).sort((a,b)=>a.a-b.a).slice(0,6);
  const nm=nMastered?nMastered():0;
  return `<div class="note">Tranche <b>${P.band.replace('-','–')} ans</b> · ${P.sessions||0} parcours terminés · ${P.rounds||0} questions jouées · ${nm} notions acquises.</div>
    <h2>Progression</h2>${rows}
    <h2>À retravailler</h2>${weak.length?`<div class="tw"><table><thead><tr><th>Notion</th><th>Activité</th><th>5 derniers</th></tr></thead><tbody>${weak.map(x=>`<tr><td><b>${x.i.text}</b></td><td>${TRNAME[x.i.track]||''}</td><td>${Math.round(100*x.a)} %</td></tr>`).join('')}</tbody></table></div><div class="note">Une notion est « acquise » quand elle a été réussie au moins ${MASTERY_MIN} fois avec ${Math.round(MASTERY_ACC*100)} % de réussite sur les 5 derniers essais. Rejouer ensemble 5 minutes ces notions suffit souvent.</div>`:'<div class="note">Rien à signaler pour l\'instant.</div>'}`;
}
function pEnfant(){
  return `<h2>Tranche d'âge</h2>
    <div class="packs" role="group">${BANDS.map(b=>`<button class="btn ${P.band===b?'on':''}" aria-pressed="${P.band===b}" data-act="band" data-id="${b}">${b.replace('-','–')} ans</button>`).join('')}</div>
    <div class="note">Les activités s'adaptent à la tranche. Changer de tranche ne perd pas la progression déjà acquise.</div>
    <h2>Compagnon</h2>
    <div class="packs" role="group">${Object.keys(PETS).map(k=>`<button class="btn ${P.pet===k?'on':''}" aria-pressed="${P.pet===k}" data-act="pet" data-id="${k}">${PETS[k]}</button>`).join('')}</div>
    <h2>Son</h2>
    <label class="chk"><input type="checkbox" id="pmute" ${P.mute?'checked':''}> Couper tous les sons du jeu</label>
    <div class="note">Langue actuelle : <b>${LANGS[LANG].name}</b>. Pour changer de langue, revenez à l'accueil.</div>
    <h2>Pour les tests</h2>
    <label class="chk"><input type="checkbox" id="unl" ${P.unlockAll?'checked':''}> Tout débloquer</label>`;
}
function pVoix(){
  const recItems=ITEMS.filter(i=>i.track==='lire'||i.track==='compter'), n=recItems.filter(i=>sons[i.id]).length;
  return `<h2>Votre voix dans le jeu</h2>
    <div class="note">Les voix actuelles sont des voix de synthèse provisoires. Votre voix, enregistrée ici, les remplace et rend le jeu bien plus chaleureux. ${n} / ${recItems.length} sons enregistrés sur cet appareil.</div>
    <button class="btn" id="pstudio" style="background:var(--ink);color:#fff;width:100%;justify-content:center;min-height:56px;font-size:18px">Ouvrir l'enregistrement des voix</button>`;
}
function pDonnees(){
  return `<h2>Vie privée</h2>
    <div class="note">Lalao ne demande aucun compte, n'affiche aucune publicité, n'a aucun achat et n'envoie <b>aucune donnée</b> : la progression et les voix restent dans cet appareil (stockage du navigateur). Désinstaller l'application ou vider les données du site les efface.</div>
    <h2>Progression</h2>
    <div class="packs"><button class="btn" id="pexp">Exporter la progression (fichier)</button>
      <button class="btn ${confirmReset?'rec':''}" id="preset">${confirmReset?'Confirmer la remise à zéro':'Remettre la progression à zéro'}</button></div>
    <div class="note">Exporter crée un fichier lisible (JSON) que vous gardez vous-même. La remise à zéro efface la progression, pas les voix ni le choix du compagnon.</div>`;
}
function parents(){
  if(!parentsOK) return show('gate');
  const y=window.scrollY;
  const body={suivi:pSuivi,enfant:pEnfant,voix:pVoix,donnees:pDonnees}[pTab]();
  app.innerHTML=`<section class="adult pspace">
    <header><button class="icon" id="back" aria-label="${U('home')}">${ico.home}</button><h1>Espace parents</h1></header>
    <div class="ptabs" role="tablist">${PTABS.map(([k,l])=>`<button role="tab" aria-selected="${pTab===k}" class="${pTab===k?'on':''}" data-tab="${k}">${l}</button>`).join('')}</div>
    <div class="pbody"><div class="msg" id="msg">${pMsg}</div>${body}</div>
  </section>`;
  window.scrollTo(0,y);
  $('#back').onclick=()=>{parentsOK=false;show('home')};
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{pTab=b.dataset.tab;pMsg='';parents()});
  document.querySelectorAll('[data-act="band"],[data-act="pet"]').forEach(b=>b.onclick=()=>{P[b.dataset.act]=b.dataset.id;save();parents()});
  const q=s=>document.querySelector(s);
  if(q('#pmute')) q('#pmute').onchange=e=>{P.mute=e.target.checked;save()};
  if(q('#unl')) q('#unl').onchange=e=>{P.unlockAll=e.target.checked;save()};
  if(q('#pstudio')) q('#pstudio').onclick=()=>show('studio');
  if(q('#pexp')) q('#pexp').onclick=()=>{try{download('lalao-progression.json',JSON.stringify({exporte:new Date().toISOString().slice(0,10),band:P.band,rounds:P.rounds,sessions:P.sessions,hist:P.hist},null,1));pMsg='Fichier créé.'}catch(e){pMsg='Export impossible ici.'}parents()};
  if(q('#preset')) q('#preset').onclick=()=>{ if(!confirmReset){confirmReset=true;parents();setTimeout(()=>{confirmReset=false;if(view==='parents')parents()},3500)} else {P.hist={};P.rounds=0;P.sessions=0;save();confirmReset=false;pMsg='Progression remise à zéro.';parents()} };
}
