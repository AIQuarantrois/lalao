# Lalao

Jeu éducatif hors ligne pour jeunes enfants (5-6 ans). Disponible en **français** et en **anglais**. Le malagasy est prêt dans le code mais masqué, en attendant son ouverture.

Trois activités, avec un sélecteur de langue (FR / EN) sur l'accueil :

- **Lire** : l'enfant entend un son et touche la bonne lettre ou syllabe. En français, la voix dit la syllabe (« ma », « pa »). En anglais, elle dit un mot-clé (« sun ») et l'enfant choisit la lettre par laquelle il commence, car une voix de synthèse prononce mal un son isolé.
- **Compter** : il voit des objets (cadre de dix), les touche un à un en entendant le nombre, puis choisit le chiffre.
- **Écrire** : il regarde le tracé, le suit dans l'ordre, puis copie seul et compare au modèle.

Chaque activité progresse par étapes : l'étape suivante s'ouvre quand tous les éléments de l'étape en cours sont maîtrisés. La progression est séparée par langue.

C'est un site statique : un seul `index.html`, sans dépendance, sans serveur, sans compte, sans collecte de données. Il s'installe sur Android comme une application (PWA) et fonctionne ensuite sans connexion.

## Contenu du dépôt

| Fichier | Rôle |
|---|---|
| `index.html` | Tout le jeu (contenu, logique, styles) |
| `sw.js` | Service worker : met le jeu en cache pour le hors-ligne |
| `manifest.webmanifest`, `icons/` | Installation sur l'écran d'accueil |
| `fonts/` | Police Andika (SIL Open Font License) |
| `vercel.json` | En-têtes pour le service worker et le manifeste |
| `voix.json` | *(facultatif)* pack de voix enregistrées, chargé au premier lancement |

## Voix

Par ordre de priorité, le jeu utilise :

1. une **voix enregistrée** (espace adulte), si elle existe ;
2. la **voix de l'appareil** (synthèse intégrée à Android), dans la langue choisie ;
3. un **bip de test**, si aucune voix n'est disponible.

La qualité de la voix de l'appareil dépend du téléphone. Si l'espace adulte indique « aucune voix trouvée », installer les données vocales dans les réglages Android (Synthèse vocale).

Pour enregistrer ses propres voix : appui long (1,2 s) sur la roue dentée de l'accueil, puis « Enregistrer » ou « Importer ». « Exporter le pack de voix » crée un fichier à placer ici sous le nom `voix.json` pour le diffuser sur tous les appareils. Les voix sont rangées par langue.

## Modifier le contenu

Tout est en haut du script de `index.html`, dans l'objet `LANGS` : sons à lire, mots de nombres, lettres à écrire. Les tracés sont dans l'objet `GL` (cadre de 100 x 120).

**Ouvrir le malagasy :** passer `enabled:false` à `enabled:true` dans `LANGS.mg`.

## Déploiement

Le dépôt est relié à Vercel : chaque `git push` sur `main` redéploie le site. Réglages : framework « Other », pas de commande de build, répertoire de sortie à la racine.

Après une modification, changer le nom du cache (`V`) dans `sw.js` pour que les appareils déjà installés récupèrent la nouvelle version.

## Limites connues

- Les tracés d'écriture sont en script (bâtons et ronds). À valider avec la méthode enseignée à l'école.
- L'ordre des sons est une hypothèse de départ, à ajuster d'après les tests avec des enfants.
- En anglais, l'activité de lecture travaille le son initial des mots, pas encore les sons isolés.
- La copie libre n'est pas notée automatiquement : l'enfant compare lui-même avec le modèle.
- Testé en simulation seulement. Pas encore testé sur un téléphone Android réel ni avec des enfants, en particulier la qualité des voix de l'appareil.

## Voix pré-enregistrées (FR/EN)
`audio/` contient des clips générés avec Piper (voir `audio/CREDITS.txt` : FR = CC BY 4.0 SIWIS, EN = domaine public LJ Speech).
Ordre de lecture : voix enregistrée par l'adulte → clip `audio/` → voix de l'appareil → bip.
