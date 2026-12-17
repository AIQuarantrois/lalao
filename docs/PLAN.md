# Lalao — plan de référence (source unique de vérité)

Dernière mise à jour : 2026-12-17. Tout agent (Claude, Codex) lit ce fichier et `docs/STATUS.md` avant d'agir.

## 1. Mission
Application d'apprentissage de la lecture, de l'écriture et du calcul pour enfants de **2 à 10 ans**, capable de rivaliser avec les meilleures apps du domaine (Khan Academy Kids, GraphoGame, Teach Your Monster to Read, Duolingo ABC) en UI, UX, pédagogie et performance. Projet à but non lucratif, budget minimal, **hors ligne ET en ligne** (PWA offline-first : tout fonctionne sans réseau; le réseau ne sert qu'aux mises à jour et à des fonctions optionnelles), sans compte, sans donnée d'enfant envoyée.

## 2. Décisions prises (ne pas les rediscuter sans raison)
- **Langues** : trois langues (français, anglais, malgache). Le malgache est préparé dans le code mais reste **caché** tant que le français et l'anglais ne sont pas validés (`LANGS.mg.enabled:true` pour l'ouvrir).
- **En ligne** : toute fonction réseau est optionnelle, ne transmet aucune donnée d'enfant et n'est jamais nécessaire pour jouer.
- **Âges** : trois parcours construits ensemble sur un moteur commun : 2-4 (sons, formes, quantités ≤ 5, motricité fine, tout en images et en voix), 5-7 (lecture de syllabes/mots simples, écriture de lettres/chiffres, calcul ≤ 20), 8-10 (lecture fluide, orthographe, phrases, additions/soustractions/tables, problèmes simples).
- **Engagement** : « irrésistible mais qui s'arrête ». Interdits : série à ne pas perdre, notification de rappel, coffre aléatoire conditionnel, tristesse du compagnon en cas d'absence, pub, achat, compte. Fin de session douce après 6-8 min.
- **Compagnons** (l'enfant en choisit un au début, modifiable) : Lémy (lémurien), Caméo (caméléon), Zébo (zébu), Fosy (fosa, dessiné mignon et jamais menaçant), Kely (tortue radiée). Noms provisoires. La tortue n'a pas de bras : les poses sont adaptées (pattes avant levées, tête rentrée pour dormir). Trois stades de croissance (bébé, enfant, adulte) liés à la maîtrise, pas au temps. 5 états : repos, fête, encouragement, salut, dodo.
- **Mondes** : 4 décors malgaches (allée des baobabs, rizières, plage, hauts plateaux), débloqués par étapes de maîtrise.
- **Collection** : environ 150 objets (12 par planche), en cadeau de fin de session.
- **Illustrations** : style kawaii plat, contours doux vert-brun (#17382C), fond magenta #FF00FF à retirer. Générées avec Codex (gpt-image) depuis `art/sheets.json`; pas d'API payante. Canva ne sert qu'aux essais.
- **Voix** : clips Piper provisoires; voix humaines enregistrées par le responsable via le mode guidé de l'espace adulte; pack exporté en `voix.json`.
- **Hébergement** : GitHub `AIQuarantrois/lalao` → Vercel `lalao-two.vercel.app` (déploiement auto sur `main`).

## 3. Normes de qualité (critères d'acceptation)
- **Performance** : premier affichage < 1,5 s sur Android d'entrée de gamme (CPU ralenti x4), 60 images/s, poids total hors ligne < 6 Mo (images chargées par monde, WebP), aucune librairie lourde, pas de dépendance externe au runtime.
- **UX enfant** : toute consigne en audio + geste/icône (jamais du texte seul), zones tactiles ≥ 64 px, actions principales dans la zone du pouce, aucun geste complexe, erreur sans punition (indice, jamais de son négatif), première réussite en moins de 30 s.
- **Accessibilité** : contraste AA, `prefers-reduced-motion`, bouton de coupure du son, aucun clignotement > 3/s, police Andika.
- **Vie privée** : tout en local (localStorage/IndexedDB), aucune requête externe, barrière parentale pour l'espace adulte.
- **Pédagogie** : difficulté adaptative visant ~80 % de réussite, maîtrise = ≥ 3 essais et ≥ 80 % sur les 5 derniers; progression par étapes; copie libre > calque pour l'écriture.

## 4. Répartition des rôles
| Acteur | Responsable de | Ne touche pas |
|---|---|---|
| **Claude** (session locale sur D:\lalao ou cloud) | Architecture, code du jeu, UX, contenu pédagogique, intégration des images, tests, performance, `docs/` | Génération des planches |
| **Codex** | Génération des planches (`art/sheets.json` → `assets-src/`), contrôle visuel de cohérence | `index.html`, `sw.js`, logique du jeu (sauf demande explicite) |
| **Responsable humain** | Décisions, validation visuelle et auditive, enregistrement des voix, tests avec enfants, commit/push | — |

Règles de coordination : une seule session écrit à la fois dans le dossier; chaque session lit `docs/STATUS.md` en entrant et le met à jour en sortant; commits petits et nommés; jamais de push sans demande du responsable.

## 5. Plan par phases
| Phase | Contenu | Qui | Critère de fin |
|---|---|---|---|
| 0 | Prototype FR/EN, PWA, Piper, enregistrement guidé, maquette, guide de prompts | fait | — |
| 1 | Fondations : jetons de design, structure en modules, contenu en fichiers de données, pipeline d'images (découpe, retrait du magenta, WebP), banc de perf (Playwright, CPU x4) | Claude | Un script produit des sprites optimisés depuis `assets-src/`; budget de perf mesuré |
| 1b (parallèle) | Planches : `perso-lemy-1` (validation), puis priorité A, B, C | Codex | Style cohérent validé par le responsable |
| 2 | Moteur : parcours de session (lire/compter/écrire), adaptatif, compagnon à sprites, monde, récompenses, collection, jour/soir/nuit, dodo | Claude | Tranche verticale jouable de bout en bout (1 compagnon, 1 monde, tranche 5-7) |
| 3 | Contenu par tranche d'âge, FR puis EN : 2-4, 5-7, 8-10 | Claude | Chaque tranche passe ses critères §3 |
| 4 | Espace parents : barrière, durée de jeu, suivi par son, voix | Claude | Aucune donnée sortante |
| 5 | Voix humaines intégrées (pack `voix.json`) | Responsable + Claude | Tous les sons FR/EN enregistrés |
| 6 | QA : téléphone Android réel, hors ligne, accessibilité, test avec 2-3 enfants, puis ouverture du malgache | Tous | Rapport de test, correctifs |

Principe : **livrer en tranches verticales** (un jeu complet de bout en bout, puis élargir), jamais 27 planches et 3 parcours à moitié finis.

## 6. Risques (par gravité)
1. **Volume** : 3 tranches d'âge × 2 langues × 5 personnages × 3 stades × 6 poses × ~150 objets × voix. Atténuation : moteur commun, contenu en données, jalons jouables à chaque phase.
2. **Aucune validation par des enfants** : « classe mondiale » est invérifiable sans test. Atténuation : protocole de test dès la tranche verticale.
3. **Voix humaines absentes** : le jeu de lecture dépend du son. Atténuation : mode guidé prêt; Piper provisoire.
4. **Cohérence visuelle** de la génération d'images entre poses et stades. Atténuation : une conversation par personnage, planches de 6 poses, contrôle humain avant intégration.

## 7. Mesures de succès (locales, sans envoi de données)
Première réussite < 30 s; session terminée > 80 % du temps; progression par son visible dans l'espace parents; test avant/après sur quelques enfants; retour parental qualitatif.

## 8. Niveaux d'effort recommandés
| Tâche | Acteur | Effort |
|---|---|---|
| Génération des planches (prompts fixes) | Codex | faible à moyen |
| Architecture, moteur, pédagogie, adaptatif | Claude | élevé |
| Intégration d'images, tests, corrections ponctuelles | Claude | moyen |
| Relectures de contenu, petites retouches | Claude / Codex | faible |
