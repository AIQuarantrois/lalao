# STATUS — journal de passation entre agents

Lire `docs/PLAN.md` d'abord. Chaque agent ajoute une entrée en haut en terminant son travail.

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
