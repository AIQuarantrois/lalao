# STATUS — journal de passation entre agents

Lire `docs/PLAN.md` d'abord. Chaque agent ajoute une entrée en haut en terminant son travail.

## 2026-12-19 (Claude, session cloud) — introduction et consignes sonores
- Fait : introduction du jeu (écran Lalao → 3 icônes lire/compter/écrire → écouter/regarder/toucher, voix + animation, bouton passer ; rejouable par ❓ à l'accueil), consigne parlée + démo animée à la 1re entrée dans chaque activité, voix sur transitions/cadeau/sommeil, confettis + jingle à l'ouverture du cadeau, fondu entre écrans.
- 40 clips Piper ajoutés (`audio/*/say_*.mp3`, textes dans `js/say.js`). À réenregistrer avec le mode guidé quand voix humaines disponibles. `sw.js` v13.
- Reste : bouton « son coupé », banc de perf, contenu 2-4 / 8-10, espace parents.

## 2026-12-19 (Claude, session cloud) — tranche verticale
- Fait : choix du compagnon (5), accueil « monde » (jour/soir/nuit), parcours 3 étapes (lire 5 / compter 4 / écrire 2), cadeau (12 objets provisoires : chapeaux portés, décors posés dans le monde), écran de sommeil, sac. Compagnon réactif en jeu (joie / oups).
- Fichiers : `js/companion.js` (SVG provisoires + interface sprites via `img/manifest.json`), `js/world.js`, `css/shell.css`; `index.html` branché; `sw.js` v11.
- Sprites : quand `img/manifest.json` contiendra `{ "lemy": {"1": {"idle":"img/perso/lemy1/idle.webp", ...}}}`, ils remplacent les SVG sans changer le code.
- Testé (Playwright 390×800) : parcours complet, persistance, 0 erreur console. Non testé : appareil réel, perf throttlée, tests enfants.
- Reste : banc de perf, contenu 2-4 et 8-10, espace parents + barrière parentale, collection étendue (sprites), voix humaines.

## 2026-12-19 (Claude, session cloud)
- Fait : `tools/slice_sheet.py` (découpe d'une planche sur fond uni — magenta ou rose, détecté automatiquement — en sprites WebP transparents, retrait des poches de fond, ordre de lecture, manifeste). Testé sur un échantillon Canva (5 poses OK).
- Usage : `python tools/slice_sheet.py assets-src/perso-lemy-1.png --out img/perso/lemy1 --names idle,cheer,oops,wave,sleep,avatar`
- Reste : tranche verticale du moteur (compagnon à sprites, monde, session, collection) avec SVG provisoires; banc de perf.

## 2026-12-17 (Claude, session cloud) — mise à jour
- Ajout de Fosy (fosa) et Kely (tortue) : 33 planches dans `art/sheets.json`. Langues : 3, malgache caché. App offline + online (optionnel).

## 2026-12-17 (Claude, session cloud)
- Fait : plan consolidé (`docs/PLAN.md`), `art/sheets.json` (27 planches), `art/CODEX.md`, `guide-images/`, maquette `maquette/`.
- Reste : générer `perso-lemy-1` (Codex) → validation; phase 1 (fondations) côté Claude.
- Attention : `assets-src/` est vide; ne pas modifier `index.html` pendant que Codex génère.
