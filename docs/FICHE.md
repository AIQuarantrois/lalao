# Lalao — fiche du jeu

Version 0.1, à valider. Ce qui est marqué **(proposé)** n'est pas encore décidé.

## 1. Promesse

Un enfant apprend à lire, écrire et compter en s'occupant d'un ami dans un Madagascar de livre illustré.
Sans compte, sans donnée envoyée, hors ligne, sur un téléphone Android modeste.
Langues : français et anglais, puis malgache.

## 2. Principes

1. **L'enfant agit.** Il touche, trace, déplace. Il ne regarde pas des animations qu'il ne peut pas passer.
2. **Un objectif par écran**, une seule consigne à la fois.
3. **L'histoire sert l'apprentissage.** Un personnage ou un objet sans rôle est retiré.
4. **L'erreur est sans punition** : on réécoute, puis un indice, puis la réponse montrée et refaite.
5. **La récompense vient de ce qu'on a fait**, jamais du hasard payant, d'une série ou d'un rappel.
6. **La séance a une fin.** Le compagnon dit au revoir ; rien ne pousse à continuer.
7. **On adapte avec la réussite**, pas avec l'âge seul : l'adulte choisit le point de départ.

## 3. Les enfants

| | 2-4 ans | 5-7 ans | 8-10 ans |
|---|---|---|---|
| Lecture | Ne lit pas | Apprend à lire | Lit |
| Geste | Toucher ; pas de geste précis | Toucher, glisser, tracer | Tout |
| Séance **(proposé)** | 3 à 5 min | 5 à 10 min | 10 min |
| Consignes | Voix et démonstration | Voix, mot écrit court | Texte et voix |
| Réponses à l'écran | 2 | 3 | 3 ou 4 |

Repère pour l'espace adulte : l'OMS déconseille l'écran avant 2 ans et conseille au plus 1 h par jour de 2 à 4 ans.

### Contenu par tranche **(proposé)**

| | 2-4 ans | 5-7 ans | 8-10 ans |
|---|---|---|---|
| Langue | Écouter et reconnaître : animaux, objets, couleurs | Lettres, sons, syllabes, mots simples | Mots, phrases, comprendre un court texte |
| Nombres | 1 à 3, puis 5 : autant, plus, moins | 1 à 20, petites additions et retraits | Calculs jusqu'à 100 et plus, tables, problèmes |
| Geste et écriture | Suivre un chemin, relier | Lettres et chiffres | Mots et phrases |

Aujourd'hui le jeu ne couvre qu'une partie de la colonne 5-7 ans (et Compter 1 à 3 pour les 2-4 ans).

## 4. Parcours

1. **Premier lancement** (avec l'adulte) : langue, âge, compagnon.
2. **Accueil** : le monde en cours, le compagnon, trois lieux à toucher (lire, compter, écrire).
3. **Activité** : 5 à 10 essais courts. Le compagnon donne la consigne et réagit.
4. **Fin** : bravo, un cadeau (objet de collection), « on continue » ou « à demain ».
5. **Collection** : les objets gagnés, à poser ou à faire porter au compagnon.
6. **Espace adulte** (appui long) : âge, compagnon, progrès lisibles, voix, réglages.

## 5. Règles d'interface

- **Sans lecture obligatoire** avant 8 ans : chaque bouton a une image, chaque consigne a une voix, réécoutable.
- **Zones tactiles** : au moins 2 cm de côté pour les 2-4 ans (environ 120 px CSS), jamais moins de 64 px ailleurs, bien espacées.
- **Placement** : actions de l'enfant dans les deux tiers bas ; rien d'important collé aux bords.
- **Réaction** à tout toucher en moins de 100 ms (image et son).
- **Gestes** : toucher d'abord. Pas de double toucher ni de pincement. L'appui long est réservé à l'adulte.
- **Navigation** : un seul bouton retour, au même endroit ; aucun cul-de-sac.
- **Accessibilité** : contraste suffisant, jamais la couleur seule pour donner une information, animations réduites si le téléphone le demande, jeu possible son coupé pour l'adulte qui teste.
- **Cohérence** : mêmes boutons, mêmes sons, même style sur tous les écrans.

## 6. Direction artistique

**Livre illustré, mignon. La référence est Lémy** (`assets-src/perso-lemy-1.png`) : formes rondes et dodues,
contour sombre épais et doux, ombrage moelleux, petites textures, grands yeux brillants pour tout ce qui vit.

- Les décors ont la **même finition** que les personnages : arbres ronds, couleurs chaudes mais moins criardes,
  petits détails à découvrir. Pas de grands aplats vides.
- Le décor reste plus calme que ce qu'on doit toucher.
- Toute nouvelle image est générée avec Lémy en image de référence, puis comparée côte à côte avec lui.

### Les 4 mondes

| Monde | Décor | Habitants **(proposé)** |
|---|---|---|
| Allée des baobabs | baobabs ronds, terre rouge, fleurs | fosa (joueur, pas menaçant), sifaka |
| Rizières | rizières en terrasses, ferme, zébus, canards | grenouille |
| Côte | cocotiers, ravinala, pirogue, lagon | tortue radiée |
| Hauts plateaux | maisons traditionnelles en briques, marché, jacarandas | caméléon |

Compagnons : Lémy (lémurien), Caméo (caméléon), Zébo (zébu), en 3 stades avec **un détail visible par stade**.

Un habitant n'entre que s'il a un rôle (donner un indice, se faire compter, apporter le cadeau).

**Authenticité.** Chaque élément malgache est vérifié par une personne qui connaît le pays, avec une photo de
référence. Attention aux *fady* (interdits), qui changent selon les régions ; le crocodile est à valider avant
tout dessin. Pas de décor « Afrique générique » : ni savane, ni girafe, ni éléphant.

## 7. Voix et sons

- Le compagnon parle : consignes, encouragements courts, au revoir. Jamais de reproche.
- Voix Piper provisoires. Pour la version publique, une voix humaine enregistrée est préférable, surtout pour les sons des lettres.
- Sons brefs et doux. Pas de musique en boucle par défaut **(proposé)**.

## 8. Technique et budgets

- Site statique, sans dépendance ni serveur, installable (PWA), hors ligne après le premier lancement.
- Premier affichage sous 1,5 s et 60 images par seconde sur un Android d'entrée de gamme.
- Poids total sous 6 Mo ; par monde, images sous 500 Ko **(proposé)**.
- Originaux dans `assets-src/`, images publiées en WebP dans `img/` (`node tools/decoupe.js`).
- Aucune publicité, aucun traceur.

## 9. Périmètre de la version 1

**Dedans** : les 3 tranches, les 3 activités, **les 4 mondes**, les 3 compagnons,
environ 30 objets **(proposé)**, fin de séance et collection, français et anglais.

**Après** : les objets suivants jusqu'à environ 150, le malgache.

Ordre de fabrication **(proposé)** : les baobabs d'abord, entièrement, testés avec des enfants ;
les trois autres mondes reprennent ensuite le même modèle.

## 10. Critères de qualité avant publication

- Test avec au moins un enfant par tranche, idéalement 3 à 5 en tout, sur un vrai téléphone.
- L'enfant de la tranche visée lance une activité et la termine **sans aide lue**.
- Aucun blocage observé ; l'enfant sait revenir à l'accueil.
- Budgets de la section 8 mesurés, pas estimés.
- Contenu en lecture et calcul relu par un enseignant.
- Éléments malgaches validés (section 6).

## 11. À trancher

1. Qui valide l'authenticité malgache et le contenu scolaire ?
2. Écriture en script ou en cursive, selon l'école visée ?
3. Quels enfants pour les tests ?
