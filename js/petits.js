/* Contenu des 2-4 ans : tout en images, rien à lire. Deux activités.
   « Trouve » : on entend « Où est la banane ? », on touche la bonne image (banque de mots, docs/MOTS.md).
   « Formes » : couleurs, formes, puis les deux ensemble (« Touche le rond rouge. »). */
const MOTS={ /* id:[image, nom FR, nom EN] */
  banane:['img/mot-banane.webp','la banane','the banana'],mangue:['img/mot-mangue.webp','la mangue','the mango'],
  pomme:['img/mot-pomme.webp','la pomme','the apple'],poisson:['img/mot-poisson.webp','le poisson','the fish'],
  ananas:['img/mot-ananas.webp',"l'ananas",'the pineapple'],papillon:['img/mot-papillon.webp','le papillon','the butterfly'],
  tortue:['img/mot-tortue.webp','la tortue','the tortoise'],grenouille:['img/mot-grenouille.webp','la grenouille','the frog'],
  orange:['img/mot-orange.webp',"l'orange",'the orange'],papaye:['img/mot-papaye.webp','la papaye','the papaya'],
  litchi:['img/mot-litchi.webp','le litchi','the lychee'],zebu:['img/zebo1/oops.webp','le zébu','the zebu'],
  abeille:['img/mot-abeille.webp',"l'abeille",'the bee'],coco:['img/mot-coco.webp','la noix de coco','the coconut'],
  cameleon:['img/cameo1/idle.webp','le caméléon','the chameleon'],lemurien:['img/lemy1/idle.webp','le lémurien','the lemur'],
  fraise:['img/mot-fraise.webp',"la fraise",'the strawberry'],
  peche:['img/mot-peche.webp',"la pêche",'the peach'],
  poire:['img/mot-poire.webp',"la poire",'the pear'],
  abricot:['img/mot-abricot.webp',"l'abricot",'the apricot'],
  chat:['img/mot-chat.webp',"le chat",'the cat'],
  chien:['img/mot-chien.webp',"le chien",'the dog'],
  poule:['img/mot-poule.webp',"la poule",'the hen'],
  canard:['img/mot-canard.webp',"le canard",'the duck'],
  soleil:['img/mot-soleil.webp',"le soleil",'the sun'],
  lune:['img/mot-lune.webp',"la lune",'the moon'],
  fleur:['img/mot-fleur.webp',"la fleur",'the flower'],
  arbre:['img/mot-arbre.webp',"l'arbre",'the tree'],
  maison:['img/mot-maison.webp',"la maison",'the house'],
  bateau:['img/mot-bateau.webp',"le bateau",'the boat'],
  ballon:['img/mot-ballon.webp',"le ballon",'the ball'],
  livre:['img/mot-livre.webp',"le livre",'the book']
};
const TROUVER_STAGES=[['banane','mangue','pomme','poisson'],['ananas','papillon','tortue','grenouille'],['orange','papaye','litchi','zebu'],['abeille','coco','cameleon','lemurien'],
  ['fraise','peche','poire','abricot'],['chat','chien','poule','canard'],['soleil','lune','fleur','arbre'],['maison','bateau','ballon','livre']];
const TROUVER_LABELS=['fruits et animaux 1','fruits et animaux 2','fruits et animaux 3','fruits et animaux 4','fruits 2','animaux de la maison','nature','objets'];

const COL={rouge:['#e0412a','red'],bleu:['#2f6fb2','blue'],jaune:['#f2b51d','yellow'],vert:['#2b8a57','green'],orange:['#f08a24','orange'],violet:['#8a4fb0','purple']};
const FORM={rond:['circle'],carre:['square'],triangle:['triangle']};
const NEUTRE='#d9c7a5';
const FR_NOM={rond:'rond',carre:'carré',triangle:'triangle'}, EN_NOM={rond:'circle',carre:'square',triangle:'triangle'};
const shapeSvg=(f,c)=>`<svg viewBox="0 0 100 100" aria-hidden="true">${f==='rond'?`<circle cx="50" cy="50" r="40"`:f==='carre'?`<rect x="12" y="12" width="76" height="76" rx="10"`:`<polygon points="50,10 92,86 8,86" stroke-linejoin="round"`} fill="${c}" stroke="#3d1c05" stroke-width="5"/></svg>`;
const FORMES_STAGES=[['rouge','bleu','jaune'],['vert','orange','violet'],['rond','carre','triangle'],['rond-rouge','carre-bleu','triangle-jaune','rond-vert']];
const FORMES_LABELS=['couleurs 1','couleurs 2','formes','formes et couleurs'];

function buildPetits(LANGKEY,ITEMS,TR){
  const fr=LANGKEY==='fr';
  const push=(key,stages,labels,make)=>{
    TR[key]={key,stages:stages.map((arr,si)=>({label:labels[si],items:arr.map(v=>{
      const it=make(v); it.track=key; it.stage=si; ITEMS.push(it); return it})}))};
  };
  push('trouver',TROUVER_STAGES,TROUVER_LABELS,id=>{
    const m=MOTS[id], nom=fr?m[1]:m[2];
    return {id:LANGKEY+'/m:'+id,text:`<img src="${m[0]}" alt="">`,label:nom,spk:fr?`Où est ${nom} ?`:`Where is ${nom}?`,praise:fr?`C'est ${nom} !`:`It's ${nom}!`,say:'« '+nom+' »'};
  });
  push('formes',FORMES_STAGES,FORMES_LABELS,id=>{
    let svg,q,p,lab;
    if(COL[id]){svg=shapeSvg('rond',COL[id][0]);const n=fr?id:COL[id][1];q=fr?`Touche le ${n}.`:`Touch the ${n} one.`;p=fr?`C'est le ${n} !`:`It's ${n}!`;lab=n}
    else if(FORM[id]){svg=shapeSvg(id,NEUTRE);const n=fr?FR_NOM[id]:EN_NOM[id];q=fr?`Touche le ${n}.`:`Touch the ${n}.`;p=fr?`C'est le ${n} !`:`It's the ${n}!`;lab=n}
    else{const [f,c]=id.split('-');svg=shapeSvg(f,COL[c][0]);const n=fr?`${FR_NOM[f]} ${c}`:`${COL[c][1]} ${EN_NOM[f]}`;q=fr?`Touche le ${n}.`:`Touch the ${n}.`;p=fr?`C'est le ${n} !`:`It's the ${n}!`;lab=n}
    return {id:LANGKEY+'/f:'+id,text:svg,label:lab,spk:q,praise:p,say:'« '+lab+' »'};
  });
}
/* Toutes les phrases à enregistrer / générer (utilisé par l'outil de voix). */
function petitsPhrases(){const out={fr:[],en:[]};for(const l of ['fr','en']){const I=[],T={};buildPetits(l,I,T);I.forEach(i=>out[l].push(i.spk,i.praise))}return out}
