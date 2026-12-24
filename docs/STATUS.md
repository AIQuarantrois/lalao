# STATUS — journal de passation entre agents

Lire `docs/PLAN.md` d'abord. Chaque agent ajoute une entrée en haut en terminant son travail.

## 2026-12-20 (Claude, session cloud) — contenu 2-4 ans
- Fait : 2 nouvelles activités pour les 2-4 ans, tout en images et en voix (`js/petits.js`) : **Trouve** (« Où est la banane ? », 16 mots de la banque lot 1 en 4 étapes de 4 ; 2 images aux tout premiers tours, puis 3) et **Formes** (couleurs, formes, formes+couleurs ; SVG). **Compter** passe à 1-5 (2 étapes). Parcours 2-4 = compter → trouve → formes.
- Voix : 122 clips Piper ajoutés (question + félicitation par item, FR/EN, `audio/*/p_*.mp3`) + consignes `inst_trouver`, `inst_formes` et `newland` (« Un nouveau pays t'attend ! »). Provisoires, à réenregistrer.
- Moteur : `buildPetits()` appelé par `build()`; items avec `praise`; `ACTIVITIES` étendu. `sw.js` v22.
- Non fait : lignes d'enregistrement dans l'espace adulte pour ces 2 activités (seules leurs stats y apparaissent) ; sons d'animaux ; essai avec un enfant de 2-4 ans ; pomme avec visage (reste) ; litchi/coco/orange/banane = reconnaissance seulement.
- Reste : contenu 8-10 ans, espace parents, banc de perf.

## 2026-12-20 (Claude, session cloud) — 4 mondes
- Fait : décors rizière, plage, plateaux (Codex, style identique à la forêt) intégrés : `img/monde-<id>.webp` (720 px) + `-flou.webp`. Le fond du corps de page suit `body[data-w]` (accueil/cadeau/sommeil = image nette, jeux = flou).
- Règle d'ouverture (`WORLDS` dans `js/world.js`) : forêt 0, rizière 5, plage 15, plateaux 30 items maîtrisés. À la fin d'un parcours, si un pays s'ouvre : « Un nouveau pays t'attend ! » et on y part. Choix manuel depuis le sac (miniatures, 🔒 si fermé). `sw.js` v21.
- Manque : clip voix « Un nouveau pays t'attend ! » (texte seul pour l'instant), seuils à régler avec des enfants.
- `.vercelignore` : assets-src, art, docs, tools ne sont plus publiés (ils restent dans Git).

## 2026-12-19 (Claude, session cloud) — 5 compagnons × 3 stades découpés
- Fait : planches Caméo, Zébo, Fosy, Kely (stades 1-3) découpées en `img/<perso><stade>/{idle,cheer,oops,wave,sleep,head}.webp` ; `img/manifest.json` complet (15 jeux de 6 sprites). Choix du compagnon : grille 3+2 avec les vrais visuels. `sw.js` v20.
- `tools/slice_sheet.py` : nouvelle option `--grid CxR` (cases égales) ; utilisée pour Zébo-3 et Fosy-3 où la détection automatique perdait une pose. Fosy-3 : deux dessins touchent le bord de leur case, à surveiller (queue possiblement rognée).
- Zébo stade 1 : poses « debout » et « salut » de la planche ont une patte en trop ; remplacées par la pose « explique » (idle, wave, oops).
- Les anciens fichiers `img/lemy*.webp`, `cameo*.webp`, `zebo*.webp` ne sont plus utilisés par le jeu mais restent pour `maquette/`.
- Reste : `assets-src/` (~30 Mo) hors Git, croissance peu visible entre stades, mondes 2-4, contenu 2-4 / 8-10.

## 2026-12-19 (Claude, session cloud) — Lémy : 3 stades découpés
- Fait : `assets-src/perso-lemy-{1,2,3}.png` découpés avec `tools/slice_sheet.py` en `img/lemy{1,2,3}/{idle,cheer,oops,wave,sleep,head}.webp` (6 sprites par stade, ~180 Ko/stade). `img/manifest.json` : Lémy par stade ; le jeu choisit le stade selon les items maîtrisés (<10 : 1, <30 : 2, sinon 3). Lémy dort enfin avec sa vraie pose.
- Constat : la différence visuelle entre stades est faible (plutôt proportions) ; l'échelle du sprite grandit un peu (82/92/100 %). À durcir dans le prompt si on veut une vraie évolution.
- Écran de sommeil : assombrissement via `body.nuit`.
- Reste : Caméo et Zébo 3 stades + poses sleep, Fosy/Kely, `assets-src/` hors Git.

## 2026-12-19 (Claude, session cloud) — FUSION des deux lignes de travail
- Constat : `main` (tranche verticale : compagnon, parcours, intro, consignes) et `etape-1-socle-moteur` (style bois, vrais sprites, tranches d'âge, « Compter vivant ») avaient divergé. Fusion faite : **base = branche** (vrais visuels, âges, compter vivant) + reports de main.
- Repris de main : introduction du jeu (avant le choix d'âge), consigne parlée + démo la 1re fois pour Lire/Écrire, parcours en 3 étapes selon la tranche d'âge (bouton Jouer), cadeau/confettis, sommeil, sac (chapeaux/décors), bouton son coupé (🔊), bouton ? (consigne), relance après 9 s, doigt vers Jouer, 40 clips `say_*` (`js/say.js`, fonction `narr()`).
- Compagnons : 5 ids (`lemy,cameo,fosa,kely,zebo`), migration de `lemur/cham/zebu`. Sprites réels via `img/manifest.json` (Lémy, Caméo, Zébo) ; Fosy et Kely restent des dessins provisoires (à générer). Les poses manquantes retombent sur `idle`.
- Décor : l'image `monde-foret` du corps de page remplace mon décor dessiné ; l'écran de sommeil l'assombrit.
- Règle : **une seule session écrit dans `index.html`** (cloud). La session locale ne génère que des images/docs.
- Reste : planches enfant/adulte de Lémy (déjà dans `assets-src/`, à découper), Fosy/Kely, mondes 2-4, `assets-src/` trop lourd (14 Mo) à revoir, contenu 2-4 et 8-10, banc de perf.

## 2026-12-17 (Claude, session locale) — maquette du parcours
- Fait : `maquette/parcours.html` (8 écrans cliquables : titre ▶, présentation, choix de l'ami, âge confié à l'adulte, accueil, mission « les mangues de Lémy » en 5 défis, cadeau, au revoir). Le jeu n'est pas modifié. Poussée sur la branche.
- Ajouts : panier avec reprise et vidage, retour, bouton vert dont l'aide s'efface, espace adulte (appui long) avec trois réglages (automatique, toujours, une seule fois).
- Transitions parlées à chaque changement d'écran et après chaque réussite (`DIT` dans la maquette : 28 moments, 118 phrases, à enregistrer un jour avec une vraie voix). Poussé sur la branche.
- Retours appliqués (poussé sur la branche) : moins de « moi », plus de « touche », « le plus de mangues », panier en osier dessiné, relances sans geste (deux au plus), triangle ▶ recentré ; 136 phrases.
- Banque de mots dans docs/MOTS.md : **lot 1 validé** (8 fruits, 8 animaux). Codex a généré les cinq planches ; lot 1 découpé dans img/mot-*.webp et Caméo dans img/cameo*.webp (pas encore utilisés par le jeu). Point parasite de lemy-wave corrigé, cache lalao-v17.
- À refaire : Zébo n'a pas de bosse (description renforcée dans art/sheets.json, choix du responsable : on garde les quatre poses réussies (img/zebo, zebo-cheer, zebo-dodo, zebo-tete) ; les poses 1 et 4 de la planche ont une patte en trop, ne pas les utiliser ; les 16 mots du lot 1 ont tous leur image). Caméo gardé tel quel (choix du responsable). À noter : pomme avec visage, contrairement aux autres fruits. Litchi, coco, orange (deux morceaux) et banane (régime) : reconnaissance seulement, pas pour compter.
- Maquette : jeu « Trouve le fruit » (8 fruits, 5 questions, 2, 3 ou 4 images selon l'âge choisi, l'erreur nomme le fruit touché), 4e carte « Fruits » à l'accueil. Testé dans le navigateur aux trois âges ; à essayer avec un enfant.
- Après essai sur téléphone (poussé sur la branche) : vraie introduction (les fruits apparaissent, bouton vert), titre à bouton vert avec main, panier à places fixes (on voit lequel part), fruit différent à chaque mission (mangue, pomme, papaye, ananas), cadeau qu'on quitte quand on veut, sommeil retardé, reprise avec réveil, durée minimale de chaque phrase.
- Idées à cadrer : banque de mots (fruits et animaux de Madagascar) pour des jeux écouter/lire/écrire, progression syllabique inspirée de la méthode Boscher (sans en copier le contenu).
- À valider par le responsable avant tout code dans le jeu. Voix de l'appareil, mangues dessinées dans la maquette (provisoires).

## 2026-12-17 (Claude, session locale) — « Compter » vivant (étape 1)
- Fait : le compagnon se présente, donne la consigne à voix haute, félicite, fait recommencer (4 variantes par moment, `PHRASES` dans `index.html`, FR et EN); mouvements; Lémy salue (`img/lemy-wave.webp`); le nombre n'est plus dit avant la réponse; le « Bravo » ne cache plus les cartes. Cache `lalao-v16`. Poussé sur la branche (`main` inchangé).
- Voix : synthèse de l'appareil, provisoire (vraies voix à l'étape 4).
- Vérifié (navigateur, voix remplacée par un journal) : parties complètes FR et EN; 3 tailles d'écran; une partie de Lire.
- Non vérifié : rendu réel de la voix sur téléphone, essai avec un enfant.
- Suite : pause « fatigué ? », musique, vraies voix, essai avec un enfant, puis Lire et Écrire.

## 2026-12-17 (Claude, session locale) — branche `etape-1-socle-moteur`
Remplace les « Reste » et « Attention » plus bas (`assets-src/` n'est plus vide).
- Fait sur la branche : tranches d'âge (2-4, 5-7, 8-10) et choix du compagnon; accueil, écran de jeu et style bois; Lémy (3 poses) et décor intégrés en WebP; `tools/decoupe.js` (découpe des images); `docs/FICHE.md` (v0.1, à valider). Cache `lalao-v15`.
- Fait aujourd'hui : `origin/main` fusionné dans la branche, puis branche poussée sur GitHub (`main` inchangé).
- Partiel : les 2-4 ans n'ont que Compter 1 à 3; les autres compagnons sont des dessins provisoires.
- Reste (phase 1) : jetons de design, découpage en modules, contenu en fichiers de données, banc de perf. Aucun test automatisé.
- Vérifié (copie fraîche de GitHub, navigateur 375x812, gestes simulés) : une partie complète de Lire, Compter et Écrire en français, 5-7 ans, sans erreur JS; rechargement hors ligne; `tools/decoupe.js` redonne les mêmes images.
- Constaté : seuls 3 compagnons sur 5 sont proposés (Fosy et Kely absents).
- Non vérifié : téléphone réel, son à l'oreille, anglais, 2-4 et 8-10 ans, espace adulte, performance, validation des planches de Lémy non consignée.
- `assets-src/` (7 PNG, 14 Mo) est maintenant dans Git. Revoir ce stockage avant les 33 planches (poids du dépôt, mise en ligne par Vercel si fusion dans `main`).
- Attention : `maquette/style-bois.html` est **hors Git**, donc absent de GitHub.
- À corriger : `README.md` annonce 5-6 ans, le plan 2-10 ans.

## 2026-12-17 (Claude, session cloud) — mise à jour
- Ajout de Fosy (fosa) et Kely (tortue) : 33 planches dans `art/sheets.json`. Langues : 3, malgache caché. App offline + online (optionnel).

## 2026-12-17 (Claude, session cloud)
- Fait : plan consolidé (`docs/PLAN.md`), `art/sheets.json` (27 planches), `art/CODEX.md`, `guide-images/`, maquette `maquette/`.
- Reste : générer `perso-lemy-1` (Codex) → validation; phase 1 (fondations) côté Claude.
- Attention : `assets-src/` est vide; ne pas modifier `index.html` pendant que Codex génère.

## 2026-12-20 — Contenu 8-10 ans
- `js/grands.js` : 3 activités pour la tranche 8-10 (remplacent lire/compter/écrire pour cette tranche) : **Mots** (image → bon mot écrit), **Écris** (on entend le mot, on touche les lettres dans l'ordre, 16 mots), **Calcul** (additions/soustractions ≤10 puis ≤20, tables ×2/5/10, ×3-4, ×6-9 ; question aléatoire par famille, énoncé lu à voix haute).
- Consignes `inst_mots/epeler/calcul` + démos animées ; 61 clips Piper (provisoires) FR/EN ; `sw.js` v23.
- Testé Playwright (parcours complet, 0 erreur). Non testé : téléphone réel, enfants, anglais, difficulté des tables.
- Images dédiées zébu, caméléon, lémurien (planche Codex `mots-grands-1`), sw v24.

## 2026-12-20 — Enrichissement 5-7 ans
- 5-7 ans reçoivent aussi **Mots** (2 premiers paliers : mots courts) et **Calcul** (famille additions/soustractions ≤10, palier 1). Parcours 5-7 : lire, compter, écrire, mots (4 tours), calcul (4 tours). Pas d'« Écris » (épeler) en 5-7 : l'écriture reste le tracé. sw v25.
- Testé Playwright (sessions mots/calcul en 5-7, 0 erreur). Le parcours complet avec tracé réel n'est pas automatisé. Difficulté à valider avec des enfants de 5-7 ans (soustraction ≤10 peut être dure pour 5 ans).

## 2026-12-20 — Palier facile du calcul (≤5)
- Nouveau palier 0 du calcul : additions/soustractions ≤5. 5-7 ans : paliers 0 et 1 (≤5 puis ≤10). 8-10 ans : démarrent au palier 1 (`START` / `fromOf` dans index.html), donc ne voient pas le palier ≤5.
- Mauvaises réponses de calcul resserrées (±1 à ±3, opérandes ; ±10 seulement pour les multiplications). sw v26.

## 2026-12-20 — Espace parents + barrière parentale
- `js/parents.js` : le bouton engrenage (appui long 1,2 s ou clavier) ouvre une **barrière** : calcul posé en toutes lettres (addition/soustraction à 2 chiffres, ou produit 6-9 × 7-9), pavé numérique ; 3 erreurs = blocage 60 s ; l'accès se referme en quittant l'espace.
- Espace parents : onglets **Suivi** (progression par activité de la tranche, notions à retravailler), **Enfant** (tranche, compagnon, son coupé, tout débloquer), **Voix** (ouvre l'ancien « studio » d'enregistrement, renommé « Voix et réglages »), **Données** (vie privée, export JSON de la progression, remise à zéro).
- Limite : barrière = dissuasion, pas de la sécurité. Un enfant de 10 ans motivé peut la franchir. Interface parents en français seulement. sw v27.

## 2026-12-20 — Icônes et intro en bois peint
- Planches Codex `icones-ui-1` (12 glyphes crème) et `intro-ui-1` (plaque, 3 tuiles, 2 boutons ronds) découpées en `img/ic-*.webp` et `img/ui-plaque|tuile-*|bouton-grand|bouton-creme.webp`.
- Remplacés : emojis 🔊🔇🎒❓👂, croix de retour (maintenant maison), engrenage, étoiles, bouton jouer, intro (titre sur plaque, tuiles a/1/crayon, bouton lancer, bouton passer).
- Accueil à 5 activités (5-7 ans) sur deux rangées compactes au lieu d'une carte coupée.
- Restent en emoji : 👀 (intro) et 👆 (main des démos) : il faut des icônes œil, main, crayon. Espace parents : icônes sombres inchangées volontairement (lisibilité sur fond clair). sw v29.

## 2026-12-20 — Icônes 2 (œil, main, crayon…)
- Planche `icones-ui-2` découpée : `ic-oeil|main|crayon|coeur|soleil|lune|plus|moins`. Remplacés : 👀 et 👆 (intro, démos de consigne, doigt d'aide de l'accueil), crayon de la tuile bleue. Panneaux de démo en bois.
- Non utilisés pour l'instant : cœur, soleil, lune, plus, moins. Le crayon bleu SVG des cartes d'activité reste (le crème serait invisible sur la carte crème). sw v30.

## 2026-12-20 — Barre de qualité UX et audit
- `docs/UX-BAR.md` (22 critères, procédure), `tools/audit/` (captures 22 écrans × 3 formats + mesures), rapport `docs/AUDIT-2026-12-20.md`.
- Constat : 8 échecs, dont mise en page « téléphone seulement » sur tablette/ordinateur, écran de départ sans identité, compagnon petit et déconnecté, cibles < 64 px. Corrections à faire dans cet ordre (voir l'audit).

## 2026-12-21 — Objets du sac et boîte cadeau
- Planche `objets-sac-1` (16 objets, fond magenta) découpée par cellules de grille en `img/obj/` : hat1-5 (haut-de-forme, chapeau de paille, nœud, hibiscus, couronne), d1-7 (palmier, papillon, arc-en-ciel, ananas, mangue, oiseau, tournesol), `cadeau`, `cadeau-ouvert`, `etincelle`, `coquillage` (284 Ko).
- Remplacés : emoji du sac, chapeaux sur le compagnon (sprites et repli SVG), décors du monde, boîte cadeau fermée/ouverte avec l'objet qui en sort. Plus aucun emoji visible dans le jeu côté enfant.
- Non utilisés pour l'instant : `etincelle`, `coquillage`.
- Corrigé : boucle d'animation de l'ardoise qui lançait une erreur après avoir quitté l'écran (existait avant). sw v35.
- Décision : le découpeur automatique trouvait 13 sprites sur 16 (étincelles détachées) ; découpe par grille pour cette planche.

## 2026-12-21 — Correction : compagnons plats en production
- Cause : `tools/slice_sheet.py` écrivait `manifest.json` dans le dossier de sortie ; en découpant les icônes dans `img/`, il a écrasé `img/manifest.json` (celui que le jeu lit pour les sprites des compagnons). Depuis les commits `cb7393a` et `a69c6bc`, le jeu affichait le dessin SVG de repli au lieu des sprites peints. Mes tests ne le voyaient pas : aucun ne vérifiait le type d'image.
- Correctif : manifeste restauré (5 compagnons × 3 stades) ; le découpeur écrit désormais `slice-last.json` quand la sortie est `img/` ; garde-fou `tools/audit/sprites.js` (échoue si un compagnon est en SVG) ; chapeaux repositionnés sur la tête des vrais sprites (`HATPOS` dans `companion.js`), masqués sur l'écran de choix. sw v36.

## 2026-12-21 — `fit()` remplacé par des unités fluides (CSS pur)
- Supprimés : la fonction JS `fit()` (écouteurs resize/orientationchange), la propriété `zoom`, la classe `body.land`, la variable `--k`.
- Ajouté : `--u` = `clamp(1px, min(100vw/420, 100vh/820), 2px)` (portrait) ou `min(100vw/1000, …)` en paysage (`@media (min-aspect-ratio:5/4)`). Toutes les valeurs > 2 px de `shell.css` et du `<style>` de `index.html` (≈230) sont en `calc(N * var(--u))`. Les filets de 1-2 px restent fixes. La grille paysage du jeu est dans la media query, avec la même spécificité qu'avant (`body:not(.l)`).
- Vérifié : audit 22 écrans × 3 formats, tests g8/g57/m57/par et `sprites.js` sans erreur ; rendu identique à la version `zoom`.
- Source : guides `responsive-design` et `form-factor-adaptation` de Modern Web Guidance (consultés en local, télémétrie coupée). Constat : `zoom` est désormais standard ; le gain réel est l'absence de JS, une mise à l'échelle sans saut, et plus de calculs de coordonnées faussés par `zoom`.
- Restent en px fixes : quelques styles en ligne dans les gabarits JS (parents.js, world.js).

## 2026-12-21 — Accueil paysage
- Accueil en grille à deux colonnes en paysage : compagnon grand à gauche ; panneaux d'activités, bouton Jouer et rangée sac/son/aide à droite ; langues et espace parents en pied. Écrans bas (≤ 520 px de haut, téléphone couché) : trois colonnes (compagnon, panneaux, Jouer + icônes) ; bouton Jouer visible avec 5 activités. Étiquette « appui long » masquée sous 700 px de haut.
- Mesuré à 1440×900, 1024×640, 800×360 et 844×390, pour 2-4, 5-7 et 8-10 ans : plus de défilement, sauf 7 px au pied de l'écran 800×360 (5-7 ans, cinq panneaux). sw v38.
- Reste en colonne étroite en paysage : écrans de départ, âge, choix du compagnon, sac, cadeau, sommeil, espace parents.

## 2026-12-21 — Écrans de choix et de récompense en paysage
- Départ : compagnon à gauche, titre et bouton Jouer à droite (le bouton Jouer sortait de l'écran sur téléphone couché : corrigé). Âge et compagnon : cartes plus grandes, les cinq compagnons sur une ligne, puces de langue sous les cartes au lieu de flotter par-dessus (elles les chevauchaient sur écran bas). Cadeau : compagnon à gauche, bulle/étoiles/cadeau à droite, boîte plus grande. Sac : compagnon + mondes à gauche, objets à droite (5 colonnes, cases de 64 px sur écran bas). Sommeil : compagnon plus grand.
- Mesuré à 1440×900, 1024×640, 844×390 : plus de défilement, sauf le sac sur téléphone couché (68 px, accepté pour garder des cibles de 64 px). sw v39.
- Reste en colonne étroite : espace parents (barrière, suivi).

## 2026-12-21 — Cercles de comptage à 64 px
- Cadre des dix ronds : bordure 8 u au lieu de 16 u, écart 3 u, largeur = conteneur + 24 u (plafonnée à 420 u), centré. Taille mesurée des ronds : 65 px à 360 px de large, 68 px à 375, 71 px à 390, 78 à 113 px sur tablette/ordinateur. En dessous de 360 px de large (320 px : 57 px) la barre n'est pas tenue : cinq colonnes ne le permettent pas. sw v40.

## 2026-12-21 — Espace parents en deux colonnes
- À partir de 760 px de large : menu vertical (Suivi, Enfant, Voix, Données) à gauche, contenu à droite ; les lignes de progression passent sur deux colonnes ; la barrière affiche le calcul à gauche et le clavier à droite. Sous 760 px : inchangé (une colonne). `parents.js` : section `.pspace` + conteneur `.pbody`. sw v41.

## 2026-12-21 — Correctif : écrans de choix et de récompense cassés en portrait
- Cause : une accolade fermante de trop fermait la media query paysage avant le bloc « écrans de choix et de récompense » (commit `01ed2b0`). Ces règles s'appliquaient donc aussi en portrait : départ, âge, compagnon, cadeau et sac étaient en disposition paysage sur téléphone et tablette. Mes tests de ce commit ne regardaient que le paysage.
- Correctif : accolade retirée ; garde-fou `tools/audit/layout.js` (vérifie que les grilles paysage ne s'appliquent pas en portrait et inversement, 5 formats). Vérifié : 9 échecs sur la version cassée, 0 sur la corrigée. Exposé en prod entre `01ed2b0` (08:37) et ce correctif (08:51) : 14 minutes. sw v42.

## 2026-12-21 — Audit complet relancé
- Rapport `docs/AUDIT-2026-12-21.md` : 0 cible < 64 px, 0 emoji côté enfant, 0 erreur de console ; régression portrait trouvée et corrigée (voir plus haut). Parents : deux colonnes seulement à partir de 1000 px. sw v43.

## 2026-12-21 — Accueil 5-7 ans : compagnon agrandi
- Portrait, cinq activités : panneaux compacts, compagnon à gauche (largeur ≈ 20 vh) et bouton Jouer à droite, icônes sac/son/aide puis pied de page dessous ; l'étiquette « Espace parents : appui long » passe à gauche de l'engrenage (pied de page 64 px au lieu de 90-112). Hauteur du compagnon à 390×800 : 207 px (avant : 120). Mesuré 360×740, 375×667, 390×800, 412×915, 820×1180 : aucun défilement. Paysage inchangé. `layout.js` : l'accueil 5-7 ans est désormais attendu en grille en portrait. sw v44.

## 2026-12-21 — Sac : silhouettes à la place des « ? »
- Les objets pas encore gagnés apparaissent en silhouette sombre (même sprite, `brightness(0)`, opacité 32 %) sur une case claire à bordure pointillée ; l'étiquette d'accessibilité « Pas encore » est conservée. Aucun mécanisme de manque ajouté : le cadeau reste inconditionnel et tiré au hasard. Restent en emoji : 🔒 sur les mondes verrouillés (pas d'icône cadenas dans les planches). sw v45.

## Icônes UI 3 (cadenas, clé, flèche)
- `assets-src/icones-ui-3.png` découpée en `img/ic-cadenas`, `ic-cadenas-ouvert`, `ic-cle`, `ic-fleche` (.webp, 256 px max).
- Émoji 🔒 des mondes verrouillés du sac remplacé par `ic-cadenas.webp` (plus aucun émoji côté enfant).
- Cadenas ouvert, clé et flèche : en stock, non utilisés (idée : cadenas ouvert à l'ouverture d'un monde).
- sw `lalao-v46`. layout.js et sprites.js OK.

## Ouverture d'un monde : cadenas ouvert
- Écran cadeau, quand un nouveau monde s'ouvre : vignette du monde (`monde-<id>-flou`) avec cadenas fermé qui vibre puis cadenas ouvert qui apparaît (1,6 s). Reduced-motion : cadenas ouvert direct.
- Paysage court (≤520 px de haut) : vignette réduite (80×34) pour ne pas déborder. sw `lalao-v47`.

## Coquillage dans le monde plage
- Accueil, monde plage : `img/obj/coquillage.webp` posé au pied du compagnon (`body[data-w=plage] .buddy::after`, décoratif, sans clic). Vérifié portrait + paysage. sw `lalao-v48`.

## Étincelles sur les bonnes réponses
- `spark(el)` (world.js) : 6 étincelles (`img/obj/etincelle.webp`) jaillissent de la tuile choisie (choix) ou de l'invite (épeler). Coupé si reduced-motion. Écriture non couverte. sw `lalao-v49`.

## Flèche et clé
- `ico.fleche` sur le bouton « continuer » des consignes d'activité (remplace le triangle « jouer »). `ico.cle` devant le titre de la barrière parentale. Toutes les icônes UI de la planche 3 sont maintenant utilisées. sw `lalao-v50`.

## Studio de voix refait
- Avant : une seule page de ~13 300 px (106 lignes d'enregistrement + tableaux). Maintenant : 4 onglets (Enfant, Voix, Suivi par son, Copie et réglages), réutilisant le gabarit de l'espace parents (onglets latéraux ≥760 px).
- Onglet Voix : étapes repliables (`<details>`) avec compteur enregistrés/total ; seule la première étape incomplète de chaque piste est ouverte ; lignes sur une ligne ≥760 px. Hauteur 390 px : ~2 700 px ; bureau ~2 000 px.
- Testé : onglets, tranche d'âge, déblocage, dépliage, lancement de l'enregistrement guidé. Enregistrement micro réel non testé. sw `lalao-v51`.

## Consignes : démonstration agrandie
- `.instr` a sa propre unité `--u` (plafond 3 px au lieu de 2) : panneau de démo 266→460–550 px sur tablette/bureau, jusqu'à 552 px en 1920×1080. Téléphone portrait inchangé (266 px).
- Paysage court (≤520 px) : compagnon / démo / bouton sur une ligne ; corrige un débordement de 107 px (bouton hors écran). sw `lalao-v52`.

## Cercles de comptage < 360 px
- 5 colonnes de 64 px exigent ≥336 px de large : impossible à 320 px. Essayé : cadre en 2 colonnes de 5 → cercles 66 px mais la page défile (768 px pour 640) et les réponses sortent de l'écran : rejeté.
- Retenu : à ≤345 px, cadre resserré (bordure 4u, écart 1u) → 62 px à 320 px (57 avant). ≥360 px : 65 px et plus. Écart de 2 px à 320 px assumé. sw `lalao-v53`.

## Audit complet du 21/12 (après étincelles, flèche/clé, studio, consignes, cercles)
- 23 écrans × 3 formats : 1 régression trouvée (roue des réglages 51×64 px sur l'accueil téléphone, écrasée par son libellé en ligne) → `#gear{flex:none;min-width:64u}`. Réaudit : 0 cible <64 px, 0 emoji, 0 texte minuscule, 0 erreur JS. layout.js et sprites.js OK. sw `lalao-v54`.
- Limites inchangées : mesures automatiques + captures, pas d'appareil réel, pas d'enfant ; critères humains non évalués ; cercles de comptage 62 px à 320 px.

## Objets des mondes (planche objets-mondes-1)
- 16 objets découpés par cellules → `img/obj/m-<monde><1-4>.webp` (324 Ko) : forêt (fruit de baobab, fougère, champignon, gousse de tamarin), rizières (épis, grenouille, libellule, panier de riz), plage (étoile de mer, crabe, noix de coco, pirogue), plateaux (aloès, caillou, caméléon, fleur).
- Accueil : un objet du monde courant, tiré au sort à chaque affichage (plage : + coquillage), au pied du compagnon via `--obj` (url relative à la feuille CSS : `../img/obj/…`). Décoratif, sans clic. Vérifié dans les 4 mondes, portrait + paysage sans erreur JS. sw `lalao-v55`.
- Idée non faite : les mêmes objets comme récompenses collectables dans le sac.

## Décision (22/12) : objets des mondes = décor seulement
- Les 16 objets `m-<monde><n>` ne deviennent pas des récompenses collectables. Pas de nouvelle mécanique de collection (cohérent avec PLAN §2).

## Mots lot 2 (16 nouveaux mots)
- Planche `mots-grands-2` découpée en `img/mot-<id>.webp` (16 fichiers). Ajoutés à `MOTS` (petits.js), `MOTS8` (grands.js), 4 paliers « Trouve » et 4 paliers « Mots/Écris » ; FR + EN. [Corrigé le 23/12 : le test a vu 14 questions du lot 2 toutes activités confondues, il ne prouve pas que les 16 mots sont passés en jeu.] 5–7 ans inchangés, g57 et layout OK. sw `lalao-v56`.
- Limites : aucun fichier audio pour ces mots (voix de l'appareil), alors que le lot 1 a des clips : la voix change en cours de jeu ; pas de test enfant ; l'ordre de difficulté des nouveaux paliers (tri par longueur) n'est pas validé ; l'enregistrement guidé compte maintenant plus de sons.

## Confettis illustrés
- Planche `confettis-1` (pétales, feuilles, étoiles, papillon, plume, cœur, perle) → `img/obj/cf1..16.webp` (64 px, 64 Ko). `confetti()` les utilise à la place des carrés de couleur ; arrêt « réduire les animations » inchangé. sw `lalao-v57`.

## Lot 1 « fiabiliser » (après la revue UI/UX du 23/12)
- **Maîtrise honnête** : dès que la réponse est montrée (attente de 9 s, aide), la question ne compte plus et ne donne pas d'étoile (sauf les 2 premières questions guidées : étoile oui, maîtrise non). Il faut 4 réussites au lieu de 3 (3 pour épeler/tracer). Images : 3 choix au lieu de 2 dès 2 réussites sur un mot. Acquis antérieurs conservés (`h.m`, migration `P.v=3`).
- **Voix** : `hush()` coupe aussi les fichiers audio (avant : seulement la voix de l'appareil) ; plus de voix sur l'accueil après avoir quitté.
- **Étoiles** dorées (`ic-etoile-or.webp`) ; **compagnon** sur toutes les fins de série, mise en page paysage.
- **Décorations gagnées visibles sur l'accueil** (`.hdeco`). Exception : 5–7 ans sur téléphone de moins de 700 px de haut (pas la place).
- Trouvés en route : l'interlude affichait « undefined » pour Trouve/Formes/Mots/Écris/Calcul ; emojis 🍌 ✎ ✓ dans le fil du parcours (non couvert par audit.js, le « 0 emoji » des rapports était donc incomplet). Corrigés.
- Garde ajoutée : `tools/audit/regles.js`. sw `lalao-v58`.
- Reste : léger défilement de l'accueil à 360×640 (79 px en 2-4 ans, 17 px en 5-7 ans), antérieur à ce lot.

## Lot 2 « une seule voix » (24/12)
- 192 clips Piper ajoutés (98 FR, 94 EN) : phrases du compagnon dans « Compter », 16 mots du lot 2 (question, félicitation, mot), annonces d'interlude, question de l'âge. Toutes les phrases recensées ont un clip.
- L'écran de l'âge parle (`narr('age')`). « Bravo, champion ! » devient « Bravo, bien joué ! » (neutre pour tous les enfants).
- Outils : `tools/voix/liste.js` (garde : échoue s'il manque un clip ; à relancer après tout ajout de texte) et `tools/voix/generer.py`.
- Voix toujours provisoires : contrôle par transcription automatique seulement, aucune écoute humaine. 30 clips mal reconnus ont été refaits. Encore douteux en FR : « chat », « chien », « pêche » isolés et « Youpi ! » (à enregistrer en premier).
- sw `lalao-v59`.
