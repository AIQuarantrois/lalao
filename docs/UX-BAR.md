# Barre de qualité UI/UX de Lalao

But : savoir objectivement si un écran est à la hauteur de Khan Academy Kids, Teach Your Monster to Read, Duolingo ABC, GraphoGame.
Ce document sert de **grille de contrôle avant chaque livraison**. « Aucune erreur dans la console » ne suffit jamais.

Légende des vérifications :
- **Auto** : mesurée par `tools/audit/audit.js` (rapport `report.json`).
- **Captures** : jugée par moi sur les planches de contact (`tools/audit/sheet.py`), à 3 formats (téléphone 390×800, tablette 820×1180, ordinateur 1440×900).
- **Humain** : seul un test sur un vrai appareil, idéalement avec un enfant, peut la valider. Je ne la déclare jamais « validée » moi-même.

## A. Identité et cohérence (captures)
1. Un seul langage graphique : bois peint, contour brun, crème. Aucun élément « plat » ou « système » à côté.
2. **Aucun emoji système** à l'écran (Auto). Les emojis changent d'aspect selon l'appareil.
3. Chaque écran a une **identité immédiate** : un titre, un personnage ou un logo visible sans rien toucher.
4. Un compagnon est présent sur chaque écran de jeu et de fin (sauf espace parents).
5. Les icônes d'un même rôle sont toujours les mêmes (retour = maison, aide = « ? », son = haut-parleur).

## B. Mise en page (Auto + captures)
6. Aucun bandeau vide de plus de **35 %** de la hauteur de l'écran (Auto, `gapPct`).
7. Le contenu utile occupe au moins **45 %** de la largeur sur téléphone, et le contenu principal garde une taille cohérente sur tablette et ordinateur (captures) : pas de petit bloc perdu dans un grand décor.
8. Rien n'est coupé ni débordant à aucun des 3 formats. Pas de défilement horizontal.
9. Une seule action principale évidente par écran (le plus gros élément, en couleur vive).

## C. Gestes et lisibilité (Auto)
10. Cibles tactiles : **≥ 64 px** côté enfant, ≥ 44 px côté parents (Auto, `smallTargets`).
11. Texte ≥ 14 px côté enfant (Auto, `tinyText`). Le sens ne repose jamais sur le texte seul : image + voix.
12. Contraste suffisant du texte sur les cartes (WCAG AA) (captures).
13. Utilisable à **une seule main** sur téléphone : les actions principales sont dans la moitié basse ou le centre.

## D. Vie, retour et récompense (Humain, plus quelques contrôles Auto)
14. Retour sonore **et** visuel à chaque toucher en moins de 100 ms.
15. Les compagnons réagissent à chaque événement (bonne réponse, erreur, attente) : mouvement, pas seulement image fixe.
16. Chaque transition d'écran est animée (pas de saut sec).
17. Récompense à chaque réussite : son, mouvement, progrès visible, et une **fin** (pas de boucle infinie).
18. Aucun mécanisme manipulateur : pas de série à entretenir, pas de rappel, pas de perte, pas de compagnon triste.

## E. Voix et sons (Humain)
19. Voix humaine chaleureuse et constante (pas de synthèse) pour tout ce qui est dit à l'enfant.
20. Chaque consigne est dite **et** montrée (geste animé).
21. Musique ou ambiance légère, coupable en un geste, jamais pendant la voix.

## F. Performance perçue (Humain, banc de performance en fin de projet)
22. Premier affichage < 1,5 s sur Android bas de gamme, 60 images/s, poids hors ligne < ~6 Mo.

## Procédure à chaque livraison visuelle
1. Lancer le serveur local, puis `node tools/audit/audit.js <dossier>` et `python3 tools/audit/sheet.py <dossier>`.
2. Regarder les 3 planches de contact. Noter chaque critère A à C : ✔ / ✘ / ?.
3. Annoncer à l'utilisateur **les échecs en premier**, et les critères D, E, F comme « à valider sur appareil ».
4. Ne jamais écrire « terminé » ou « validé » pour un critère Humain.
