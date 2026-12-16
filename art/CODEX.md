# Génération des illustrations (à lire par l'agent qui génère les images)

Source des prompts : `art/sheets.json` (liste d'objets : `id`, `title`, `file`, `prio`, `prompt`).

Règles :
1. Générer chaque planche avec l'outil de génération d'image, en utilisant le champ `prompt` **tel quel**, sans le reformuler.
2. Dans une même conversation/session, garder le même personnage pour `perso-<nom>-1`, `-2`, `-3` (même visage, mêmes couleurs).
3. Sauvegarder l'image en PNG pleine résolution dans `assets-src/<file>` (nom exact du champ `file`).
4. Commencer par `prio` = "A", dans l'ordre de la liste, et s'arrêter après `perso-lemy-1` pour validation avant de continuer.
5. Vérifier : fond magenta uni (#FF00FF) sauf pour les `monde-*`, aucun texte, même personnage dans les 6 cases, marges vides entre les dessins. Sinon régénérer.
6. Ne pas modifier d'autres fichiers du dépôt.
