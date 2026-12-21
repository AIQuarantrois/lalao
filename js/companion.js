/* Compagnons : 5 personnages, 3 stades, 5 humeurs.
   Les dessins SVG ci-dessous sont PROVISOIRES. Dès que des sprites existent dans img/manifest.json
   (produits par tools/slice_sheet.py), ils remplacent automatiquement le SVG, sans changer le code du jeu. */
const CHARS={
  lemy:{name:'Lémy',label:'Lémurien'},
  cameo:{name:'Caméo',label:'Caméléon'},
  fosa:{name:'Fosy',label:'Fosa'},
  kely:{name:'Kely',label:'Tortue'},
  zebo:{name:'Zébo',label:'Zébu'}
};
const CHAR_IDS=Object.keys(CHARS);
const Pet=(function(){
  let SPR={};
  const MOOD_POSE={idle:'idle',happy:'wave',cheer:'cheer',oops:'oops',sleep:'sleep',wave:'wave',point:'oops',doute:'oops'};
  const STAGE_SCALE={1:.82,2:.92,3:1};
  function loadSprites(){return fetch('img/manifest.json').then(r=>r.ok?r.json():{}).then(j=>{SPR=j||{}}).catch(()=>{})}
  const eye=(x,y,r,m)=>m==='sleep'
    ?`<path d="M${x-r} ${y} Q${x} ${y+r*.9} ${x+r} ${y}" fill="none" stroke="#1b1b1b" stroke-width="4" stroke-linecap="round"/>`
    :`<circle cx="${x}" cy="${y}" r="${r}" fill="#1b1b1b"/><circle cx="${x+r*.35}" cy="${y-r*.35}" r="${r*.38}" fill="#fff"/>`;
  function mouth(m,y){
    if(m==='sleep') return `<path d="M92 ${y} Q100 ${y+4} 108 ${y}" fill="none" stroke="#1b1b1b" stroke-width="3.5" stroke-linecap="round"/>`;
    if(m==='cheer'||m==='happy') return `<path d="M84 ${y-4} Q100 ${y+22} 116 ${y-4} Z" fill="#7a1f2b" stroke="#1b1b1b" stroke-width="3.5" stroke-linejoin="round"/><path d="M92 ${y+9} Q100 ${y+17} 108 ${y+9} Q100 ${y+5} 92 ${y+9}" fill="#ff8aa0"/>`;
    if(m==='oops') return `<path d="M90 ${y+2} Q100 ${y+9} 110 ${y+2}" fill="none" stroke="#1b1b1b" stroke-width="3.5" stroke-linecap="round"/>`;
    return `<path d="M88 ${y} Q100 ${y+10} 112 ${y}" fill="none" stroke="#1b1b1b" stroke-width="3.5" stroke-linecap="round"/>`;
  }
  const brows=m=>m==='oops'?`<path d="M72 62 L88 66 M128 62 L112 66" stroke="#1b1b1b" stroke-width="3.5" stroke-linecap="round" fill="none"/>`:'';
  const cheeks=(y=96)=>`<ellipse cx="68" cy="${y}" rx="8" ry="5" fill="#ff8aa0" opacity=".55"/><ellipse cx="132" cy="${y}" rx="8" ry="5" fill="#ff8aa0" opacity=".55"/>`;
  const arms=c=>`<ellipse class="arm l" cx="52" cy="150" rx="11" ry="26" fill="${c}" transform="rotate(14 52 150)"/><ellipse class="arm r" cx="148" cy="150" rx="11" ry="26" fill="${c}" transform="rotate(-14 148 150)"/>`;
  const feet=c=>`<ellipse cx="76" cy="203" rx="22" ry="11" fill="${c}"/><ellipse cx="124" cy="203" rx="22" ry="11" fill="${c}"/>`;
  function art(kind,m){
    if(kind==='lemy'){const b='#9fa6ab',w='#f4efe6';
      return `<g class="tail"><path d="M150 180 C200 170 205 110 172 78" fill="none" stroke="#f6f2ea" stroke-width="22" stroke-linecap="round"/><path d="M150 180 C200 170 205 110 172 78" fill="none" stroke="#2a2d30" stroke-width="22" stroke-dasharray="13 13"/></g>
      <g class="body">${feet('#6e757a')}<ellipse cx="100" cy="148" rx="52" ry="58" fill="${b}"/><ellipse cx="100" cy="158" rx="34" ry="42" fill="${w}"/>${arms(b)}
      <circle cx="60" cy="48" r="16" fill="${b}"/><circle cx="140" cy="48" r="16" fill="${b}"/><circle cx="60" cy="48" r="8" fill="#f4b6c0"/><circle cx="140" cy="48" r="8" fill="#f4b6c0"/>
      <circle cx="100" cy="80" r="46" fill="${b}"/><ellipse cx="100" cy="92" rx="34" ry="30" fill="${w}"/>
      <ellipse cx="78" cy="76" rx="15" ry="19" fill="#2a2d30" transform="rotate(18 78 76)"/><ellipse cx="122" cy="76" rx="15" ry="19" fill="#2a2d30" transform="rotate(-18 122 76)"/>
      <g class="eyes">${m==='sleep'?`<path d="M70 78 Q79 86 88 78 M112 78 Q121 86 130 78" fill="none" stroke="#f4efe6" stroke-width="4" stroke-linecap="round"/>`:`<circle cx="79" cy="77" r="9" fill="#ffd34d"/><circle cx="121" cy="77" r="9" fill="#ffd34d"/><circle cx="79" cy="77" r="5" fill="#1b1b1b"/><circle cx="121" cy="77" r="5" fill="#1b1b1b"/><circle cx="81" cy="75" r="1.8" fill="#fff"/><circle cx="123" cy="75" r="1.8" fill="#fff"/>`}</g>
      <ellipse cx="100" cy="92" rx="9" ry="6.5" fill="#2a2d30"/>${mouth(m,102)}${brows(m)}</g>`}
    if(kind==='cameo'){const b='#7fc86a',d='#4fa24a',w='#d8f0a8';
      return `<g class="tail"><path d="M148 188 C196 196 214 150 184 140 C164 134 156 156 174 160" fill="none" stroke="${b}" stroke-width="18" stroke-linecap="round"/></g>
      <g class="body cham">${feet(d)}<ellipse cx="100" cy="148" rx="52" ry="58" fill="${b}"/><ellipse cx="100" cy="160" rx="32" ry="42" fill="${w}"/>
      <circle cx="74" cy="130" r="7" fill="#ffd04a"/><circle cx="126" cy="170" r="6" fill="#ff8aa0"/><circle cx="130" cy="124" r="5" fill="#6ec5ff"/><circle cx="72" cy="176" r="5" fill="#ffd04a"/>${arms(b)}
      <path d="M62 52 L74 22 L88 46 L100 14 L112 46 L126 22 L138 52 Z" fill="${d}"/><ellipse cx="100" cy="86" rx="52" ry="42" fill="${b}"/><ellipse cx="100" cy="100" rx="38" ry="24" fill="${w}"/>
      <circle cx="66" cy="62" r="23" fill="${b}" stroke="${d}" stroke-width="3"/><circle cx="134" cy="62" r="23" fill="${b}" stroke="${d}" stroke-width="3"/>
      <g class="eyes"><circle cx="66" cy="62" r="15" fill="#fff"/><circle cx="134" cy="62" r="15" fill="#fff"/>${m==='sleep'?`<path d="M54 62 Q66 72 78 62 M122 62 Q134 72 146 62" fill="none" stroke="#1b1b1b" stroke-width="4" stroke-linecap="round"/>`:`<circle cx="68" cy="63" r="8" fill="#1b1b1b"/><circle cx="136" cy="63" r="8" fill="#1b1b1b"/><circle cx="71" cy="60" r="3" fill="#fff"/><circle cx="139" cy="60" r="3" fill="#fff"/>`}</g>
      ${mouth(m,104)}${cheeks(104)}</g>`}
    if(kind==='fosa'){const b='#c98a55',d='#a6683a',w='#f3e0c4';
      return `<g class="tail"><path d="M146 190 C206 200 214 120 176 96" fill="none" stroke="${b}" stroke-width="20" stroke-linecap="round"/></g>
      <g class="body">${feet(d)}<ellipse cx="100" cy="148" rx="48" ry="58" fill="${b}"/><ellipse cx="100" cy="160" rx="30" ry="42" fill="${w}"/>${arms(b)}
      <path d="M58 58 L52 20 L84 44 Z" fill="${b}"/><path d="M142 58 L148 20 L116 44 Z" fill="${b}"/><path d="M60 52 L58 30 L76 44 Z" fill="#f4b6c0"/><path d="M140 52 L142 30 L124 44 Z" fill="#f4b6c0"/>
      <ellipse cx="100" cy="80" rx="46" ry="42" fill="${b}"/><ellipse cx="100" cy="96" rx="28" ry="22" fill="${w}"/>
      <g class="eyes">${eye(78,74,9,m)}${eye(122,74,9,m)}</g><ellipse cx="100" cy="90" rx="7" ry="5" fill="#d86a7a"/>${mouth(m,100)}${cheeks(92)}${brows(m)}</g>`}
    if(kind==='kely'){const sh='#5a4630',st='#f2c744',sk='#a9bf62';
      return `<g class="body">${feet(sk)}<ellipse cx="100" cy="140" rx="70" ry="62" fill="${sh}"/>
      <path d="M100 96 L100 190 M54 112 L146 168 M146 112 L54 168 M40 140 L160 140" stroke="${st}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="140" r="14" fill="${st}"/>
      <ellipse class="arm l" cx="44" cy="168" rx="13" ry="22" fill="${sk}" transform="rotate(20 44 168)"/><ellipse class="arm r" cx="156" cy="168" rx="13" ry="22" fill="${sk}" transform="rotate(-20 156 168)"/>
      <circle cx="100" cy="76" r="40" fill="${sk}"/><g class="eyes">${eye(84,70,8,m)}${eye(116,70,8,m)}</g>${mouth(m,92)}${cheeks(86)}${brows(m)}</g>`}
    /* zebo */
    const b='#b5795a',d='#8e5a42',c='#f3dcc3';
    return `<g class="tail"><path d="M148 170 C176 176 184 196 176 214" fill="none" stroke="${d}" stroke-width="7" stroke-linecap="round"/><ellipse cx="176" cy="216" rx="9" ry="14" fill="#4a2f23"/></g>
    <g class="body">${feet(d)}<ellipse cx="100" cy="148" rx="52" ry="58" fill="${b}"/><ellipse cx="100" cy="160" rx="34" ry="42" fill="${c}"/><ellipse cx="100" cy="104" rx="36" ry="30" fill="${d}"/>${arms(b)}
    <ellipse cx="46" cy="70" rx="26" ry="13" fill="${d}" transform="rotate(22 46 70)"/><ellipse cx="154" cy="70" rx="26" ry="13" fill="${d}" transform="rotate(-22 154 70)"/>
    <path d="M68 44 Q54 18 74 12 Q66 28 78 40 Z" fill="${c}" stroke="#d9bc9b" stroke-width="2"/><path d="M132 44 Q146 18 126 12 Q134 28 122 40 Z" fill="${c}" stroke="#d9bc9b" stroke-width="2"/>
    <circle cx="100" cy="82" r="46" fill="${b}"/><ellipse cx="100" cy="98" rx="30" ry="24" fill="${c}"/><ellipse cx="90" cy="94" rx="3.5" ry="5" fill="${d}"/><ellipse cx="110" cy="94" rx="3.5" ry="5" fill="${d}"/>
    <g class="eyes">${eye(76,70,8,m)}${eye(124,70,8,m)}</g>${mouth(m,106)}${cheeks()}${brows(m)}</g>`;
  }
  /* position du chapeau sur la tête du sprite : [centre x %, bas du chapeau y %, largeur %] — réglé à l'œil sur les poses idle */
  const HATPOS={lemy:[47,16,50],cameo:[54,15,48],fosa:[50,16,50],kely:[50,17,50],zebo:[54,13,50]};
  function svg(kind,mood,hatEmoji){
    const hat=hatEmoji?`<image href="${hatEmoji}" x="60" y="${kind==='cameo'?-4:kind==='kely'?10:2}" width="80" height="70"/>`:'';
    return `<svg viewBox="-10 -4 220 232" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${CHARS[kind].name}">${art(kind,mood)}${hat}</svg>`;
  }
  /* html(kind, stage, mood, hatEmoji) : renvoie le contenu d'un conteneur .pet */
  function html(kind,stage,mood,hatEmoji){
    const pose=MOOD_POSE[mood]||'idle', M=SPR[kind]&&(SPR[kind][stage]||SPR[kind]), sp=M&&(M[pose]||M.idle);
    const hp=HATPOS[kind]||HATPOS.lemy, hs=`--hx:${hp[0]}%;--hy:${hp[1]}%;--hw:${hp[2]}%`;
    const inner=sp?`<span class="spr"><img src="${sp}" alt="${CHARS[kind].name}" draggable="false" ${mood==='sleep'&&!M.sleep?'style="filter:brightness(.8) saturate(.8)"':''}>`+(hatEmoji?`<span class="hat" style="${hs}"><img src="${hatEmoji}" alt="" draggable="false"></span>`:'')+`</span>`:svg(kind,mood,hatEmoji);
    return `<div class="petin" style="--ps:${STAGE_SCALE[stage]||1}">${inner}</div>`;
  }
  /* mount(el, opts) : dessine le compagnon dans el; renvoie une fonction mood(m, durée) */
  function mount(el,o){
    const st=()=>o.stage();
    function set(m){el.className='pet '+(o.cls||'')+(m==='cheer'?' cheer':m==='oops'?' oops':m==='sleep'?' sleep':m==='happy'||m==='wave'?' wave':'');el.innerHTML=html(o.kind(),st(),m,o.hat());}
    let t=null;
    set(o.mood||'idle');
    return (m,ms)=>{clearTimeout(t);set(m);if(ms)t=setTimeout(()=>{if(el.isConnected)set('idle')},ms)};
  }
  return {loadSprites,html,mount};
})();
