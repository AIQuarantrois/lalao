# Lalao

Jeu éducatif hors ligne pour jeunes enfants (5-6 ans), en malagasy. Trois activités :

- **Lire** : l'enfant entend un son et touche la bonne lettre ou syllabe.
- **Compter** : il voit des objets (cadre de dix), les touche un à un, puis choisit le chiffre.
- **Écrire** : il regarde le tracé, le suit, puis copie seul et compare au modèle.

Chaque activité progresse par étapes : l'étape suivante s'ouvre quand tous les éléments de l'étape en cours sont maîtrisés.

C'est un site statique : un seul `index.html`, sans dépendance, sans serveur, sans compte, sans collecte de données. Il s'installe sur Android comme une application (PWA) et fonctionne ensuite sans connexion.

## Contenu du dépôt

| Fichier | Rôle |
|---|---|
| `index.html` | Tout le jeu (contenu, logique, styles) |
| `sw.js` | Service worker : met le jeu en cache pour le hors-ligne |
| `manifest.webmanifest`, `icons/` | Installation sur l'écran d'accueil |
| `fonts/` | Police Andika (SIL Open Font License) |
| `voix.json` | *(facultatif)* pack de voix chargé au premier lancement |

## Ajouter ou modifier le contenu

Les sons, nombres et signes à écrire sont définis en haut du script de `index.html` (objet `RAW`). Les tracés des lettres et chiffres sont dans l'objet `GL` (cadre de 100 x 120).

## Enregistrer les voix

Sans voix enregistrée, le jeu joue des bips de test.

1. Ouvrir le jeu installé, puis appui long (1,2 s) sur la roue dentée de l'accueil : espace adulte.
2. Enregistrer chaque son avec « Enregistrer », ou « Importer » un fichier audio.
3. Pour diffuser les voix sur d'autres appareils : « Exporter le pack de voix », puis placer le fichier téléchargé sous le nom `voix.json` à la racine de ce dépôt. Il se charge au premier lancement de chaque appareil.

Les voix restent sinon dans le navigateur de l'appareil où elles ont été enregistrées.

## Déploiement

Le dépôt est relié à Vercel : chaque `git push` sur `main` redéploie le site. Réglages : framework « Other », pas de commande de build, répertoire de sortie à la racine.

Après une modification, changer le nom du cache (`V`) dans `sw.js` pour que les appareils déjà installés récupèrent la nouvelle version.

## Limites connues

- Les tracés d'écriture sont en script (bâtons et ronds). À valider avec la méthode enseignée à l'école.
- L'ordre des sons est une hypothèse de départ, à ajuster d'après les tests avec des enfants.
- La copie libre n'est pas notée automatiquement : l'enfant compare lui-même avec le modèle.
- Testé en simulation. Pas encore testé sur un téléphone Android réel ni avec des enfants.
