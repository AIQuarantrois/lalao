/* Contenu des 8-10 ans. Trois activités :
   « Mots »  : une image, on touche le bon mot écrit.
   « Écris » : on entend le mot, on touche les lettres dans l'ordre.
   « Calcul »: additions, soustractions, tables ; les questions sont tirées au hasard dans une famille (la maîtrise se mesure par famille). */
const MOTS8={ /* id:[image, mot FR, mot EN] — même banque que les 2-4 ans */
  banane:['img/mot-banane.webp','banane','banana'],coco:['img/mot-coco.webp','coco','coconut'],zebu:['img/mot-zebu.webp','zébu','zebu'],
  pomme:['img/mot-pomme.webp','pomme','apple'],mangue:['img/mot-mangue.webp','mangue','mango'],ananas:['img/mot-ananas.webp','ananas','pineapple'],
  papaye:['img/mot-papaye.webp','papaye','papaya'],litchi:['img/mot-litchi.webp','litchi','lychee'],tortue:['img/mot-tortue.webp','tortue','tortoise'],
  orange:['img/mot-orange.webp','orange','orange'],poisson:['img/mot-poisson.webp','poisson','fish'],abeille:['img/mot-abeille.webp','abeille','bee'],
  grenouille:['img/mot-grenouille.webp','grenouille','frog'],papillon:['img/mot-papillon.webp','papillon','butterfly'],
  cameleon:['img/mot-cameleon.webp','caméléon','chameleon'],lemurien:['img/mot-lemurien.webp','lémurien','lemur'],
  fraise:['img/mot-fraise.webp','fraise','strawberry'],
  peche:['img/mot-peche.webp','pêche','peach'],
  poire:['img/mot-poire.webp','poire','pear'],
  abricot:['img/mot-abricot.webp','abricot','apricot'],
  chat:['img/mot-chat.webp','chat','cat'],
  chien:['img/mot-chien.webp','chien','dog'],
  poule:['img/mot-poule.webp','poule','hen'],
  canard:['img/mot-canard.webp','canard','duck'],
  soleil:['img/mot-soleil.webp','soleil','sun'],
  lune:['img/mot-lune.webp','lune','moon'],
  fleur:['img/mot-fleur.webp','fleur','flower'],
  arbre:['img/mot-arbre.webp','arbre','tree'],
  maison:['img/mot-maison.webp','maison','house'],
  bateau:['img/mot-bateau.webp','bateau','boat'],
  ballon:['img/mot-ballon.webp','ballon','ball'],
  livre:['img/mot-livre.webp','livre','book']
};
const MOTS8_NEW=['fraise','peche','poire','abricot','chat','chien','poule','canard','soleil','lune','fleur','arbre','maison','bateau','ballon','livre']; /* lot 2 : paliers ajoutés après les 4 premiers */
const NUMW={fr:['onze','douze','treize','quatorze','quinze','seize','dix-sept','dix-huit','dix-neuf','vingt'],en:['eleven','twelve','thirteen','fourteen','fifteen','sixteen','seventeen','eighteen','nineteen','twenty']};
const OPW={fr:{'+':'plus','−':'moins','×':'fois'},en:{'+':'plus','−':'minus','×':'times'}};
const mots8Stages=l=>{const k=l==='fr'?1:2;const srt=a=>a.sort((x,y)=>MOTS8[x][k].length-MOTS8[y][k].length||MOTS8[x][k].localeCompare(MOTS8[y][k]));const grp=a=>[0,1,2,3].map(i=>a.slice(i*4,i*4+4));return grp(srt(Object.keys(MOTS8).filter(x=>!MOTS8_NEW.includes(x)))).concat(grp(srt([...MOTS8_NEW])))};
const CALC_STAGES=[['add5','sub5'],['add10','sub10'],['add20','sub20'],['mul2','mul5','mul10'],['mul34','mul6789']];
const CALC_LABELS={fr:{add5:'additions jusqu’à 5',sub5:'soustractions jusqu’à 5',add10:'additions jusqu’à 10',sub10:'soustractions jusqu’à 10',add20:'additions jusqu’à 20',sub20:'soustractions jusqu’à 20',mul2:'table de 2',mul5:'table de 5',mul10:'table de 10',mul34:'tables de 3 et 4',mul6789:'tables de 6 à 9'},
 en:{add5:'adding up to 5',sub5:'subtracting up to 5',add10:'adding up to 10',sub10:'subtracting up to 10',add20:'adding up to 20',sub20:'subtracting up to 20',mul2:'2 times table',mul5:'5 times table',mul10:'10 times table',mul34:'3 and 4 times tables',mul6789:'6 to 9 times tables'}};
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const numWord=n=>n===0?LANGS[LANG].zero:n<=10?LANGS[LANG].words[n-1]:(NUMW[LANG]||NUMW.fr)[n-11];

function buildGrands(L,ITEMS,TR){
  const fr=L==='fr', k=fr?1:2;
  const push=(key,stages,labels,make)=>{
    TR[key]={key,stages:stages.map((arr,si)=>({label:labels[si],items:arr.map(v=>{const it=make(v);it.track=key;it.stage=si;ITEMS.push(it);return it})}))};
  };
  const lab=['mots courts','mots moyens','mots longs','mots difficiles','mots courts 2','mots moyens 2','mots longs 2','mots difficiles 2'];
  push('mots',mots8Stages(L),lab,id=>{const m=MOTS8[id];return {id:L+'/mw:'+id,text:m[k],img:m[0],spk:m[k],praise:m[k],say:'« '+m[k]+' »'}});
  push('epeler',mots8Stages(L),lab,id=>{const m=MOTS8[id];return {id:L+'/sp:'+id,text:m[k],img:m[0],word:m[k],spk:m[k],praise:m[k],say:'« '+m[k]+' »'}});
  push('calcul',CALC_STAGES,CALC_STAGES.map((_,i)=>'calcul '+(i+1)),id=>{
    const it={id:L+'/ca:'+id,skill:id,text:CALC_LABELS[L][id],say:CALC_LABELS[L][id]};
    it.speak=()=>speakExpr(S&&S.q); return it;
  });
}
/* Une question de calcul dans une famille. */
function makeQ(skill){
  let a,b,op,ans;
  switch(skill){
    case 'add5': a=rnd(1,4); b=rnd(1,5-a); op='+'; break;
    case 'sub5': a=rnd(2,5); b=rnd(1,a-1); op='−'; break;
    case 'add10': a=rnd(1,8); b=rnd(1,10-a); op='+'; break;
    case 'sub10': a=rnd(3,10); b=rnd(1,a-1); op='−'; break;
    case 'add20': do{a=rnd(2,18); b=rnd(2,20-a)}while(a+b<=10); op='+'; break;
    case 'sub20': a=rnd(11,20); b=rnd(2,Math.min(9,a-1)); op='−'; break;
    case 'mul2': a=2; b=rnd(2,10); op='×'; break;
    case 'mul5': a=5; b=rnd(2,10); op='×'; break;
    case 'mul10': a=10; b=rnd(2,10); op='×'; break;
    case 'mul34': a=rnd(3,4); b=rnd(2,10); op='×'; break;
    default: a=rnd(6,9); b=rnd(2,10); op='×';
  }
  if(op==='×'&&Math.random()<.5) [a,b]=[b,a];
  ans=op==='+'?a+b:op==='−'?a-b:a*b;
  return {a,b,op,ans,text:`${a} ${op} ${b} = ?`};
}
function calcOptions(q,target){
  const c=[1,-1,2,-2,3,-3,q.a,-q.a,q.b,-q.b,...(q.op==='×'?[10,-10]:[])].map(d=>q.ans+d).filter(v=>v>=0&&v!==q.ans);
  const pick=shuffle([...new Set(c)]).slice(0,2);
  return shuffle([{id:target.id,text:String(q.ans)},...pick.map(v=>({id:'x'+v,text:String(v)}))]);
}
async function speakExpr(q){
  if(!q) return;
  for(const piece of [numWord(q.a),(OPW[LANG]||OPW.fr)[q.op],numWord(q.b)]){ if(P.mute||view!=='game'||S.q!==q) return; await speakTts(piece); }
}
/* Épeler : l'image, des cases, des lettres à toucher dans l'ordre. */
function spellHtml(){
  const w=[...S.target.word];
  const extra=shuffle([...'abcdefghijklmnoprstuv'].filter(c=>!w.includes(c))).slice(0,3);
  S.spell={word:w,pos:0,wrongs:0,bank:shuffle([...w,...extra])};
  return `<div class="picbig"><img src="${S.target.img}" alt=""></div>
    <div class="slots" id="slots">${w.map(()=>'<span class="slot"></span>').join('')}</div>
    <div class="letters" id="letters">${S.spell.bank.map((c,i)=>`<button class="lk" data-i="${i}">${c}</button>`).join('')}</div>`;
}
function bindSpell(){
  document.querySelectorAll('.lk').forEach(b=>b.onclick=()=>{
    if(S.lock||b.classList.contains('used')) return;
    const sp=S.spell, want=sp.word[sp.pos], got=S.spell.bank[b.dataset.i];
    if(got===want){
      b.classList.add('used'); document.querySelectorAll('.slot')[sp.pos].textContent=got; document.querySelectorAll('.slot')[sp.pos].classList.add('ok');
      sp.pos++; try{note(660,0,.15,.18)}catch(e){}
      document.querySelectorAll('.lk.hint').forEach(x=>x.classList.remove('hint'));
      if(sp.pos===sp.word.length) spellWin();
    }else{
      if(!S.missed){S.missed=true;rec(S.target.id,false)}
      sp.wrongs++; b.classList.add('wrong'); setTimeout(()=>b.classList.remove('wrong'),400); petMood('oops',1000);
      if(sp.wrongs>=2) document.querySelectorAll('.lk').forEach(x=>{if(!x.classList.contains('used')&&S.spell.bank[x.dataset.i]===want) x.classList.add('hint')});
    }
  });
}
function spellWin(){
  const t=S.target, session=S; S.lock=true; clearTimeout(S.timer); clearTimeout(S.idleT); chime(); spark(document.querySelector('.prompt'));
  if(!S.missed){rec(t.id,true);S.stars++;S.flags[S.n]='s'} else S.flags[S.n]='d';
  P.rounds++; save(); S.n++; $('#prog').innerHTML=progHtml(); petMood('cheer',1500);
  $('.prompt').insertAdjacentHTML('beforeend',`<div class="bois praise" role="status">${U('bravo')}</div>`);
  setTimeout(()=>{if(view==='game'&&S===session) speakTts(t.praise)},380);
  setTimeout(()=>{if(view==='game'&&S===session) nextRound()},2100);
}
/* Phrases à générer (outil de voix). */
function grandsPhrases(){
  const out={fr:new Set(),en:new Set()};
  for(const l of ['fr','en']){const k=l==='fr'?1:2;Object.values(MOTS8).forEach(m=>out[l].add(m[k]));NUMW[l].forEach(n=>out[l].add(n));Object.values(OPW[l]).forEach(o=>out[l].add(o))}
  return {fr:[...out.fr],en:[...out.en]};
}
