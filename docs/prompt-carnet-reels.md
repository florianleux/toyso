# Prompt : faire les reels classiques d'un carnet

À coller dans une nouvelle session, après avoir rempli la première ligne. Mis à jour après « Sh\*t show »
(carnet 13, deux reels). Le carnet est déjà sur le site : sinon, commence par `prompt-carnet-photos.md`.

---

Fais les reels Instagram du carnet <ID> : le livre du site se feuillette sur le quadrillage. Titre : <TITRE>. Année : <ANNÉE>.

## Où est le script

Dans `reels.local/`, sur mon Mac. Ce dossier est ignoré par git (`*.local`) : le script n'est ni versionné ni sauvegardé. S'il n'y est plus, dis-le-moi avant de le réécrire.

| Fichier              | Contenu                                                                     |
| -------------------- | --------------------------------------------------------------------------- |
| `reel.mjs`           | carnets et dessins (`BOOKS`), rythme, capture par Chrome, encodage `ffmpeg` |
| `page.js`            | mise en page : quadrillage, textes, sceau, ombre, taille du livre           |
| `<titre>-<reel>.mp4` | vidéos rendues, par exemple `sh-t-show-1.mp4`                               |

Le script lit le site construit dans `dist/` et ne modifie pas le site. Il avance l'horloge de la page image par image : la vidéo reste fluide même si la capture est lente.

## Départ

- Si le titre ou l'année manque, demande-les-moi. N'invente pas de titre.
- Lis `reel.mjs` et `page.js` en entier.
- Vérifie que `dist/art/sketchbooks/<ID>.html` et `dist/sketchbooks/<ID>/` existent et sont à jour. Sinon, il faut `npm run build`, qui échoue tant que les images du carnet ne sont pas commitées.
- Travaille seulement dans `~/code/perso`.

## Étapes

1. **Planche.** Fais une planche numérotée de toutes les pages de droite (les paires) et regarde-la. Repère les dessins en couleur, les encrages terminés, les croquis et les versos.
2. **Sélection.** Propose deux reels de 10 dessins, sans doublon entre les deux, dans un montage : une ligne par reel, dans l'ordre, avec les numéros de page. J'enlève, j'ajoute et je remplace. Refais le montage complet après chaque série de corrections et attends mon accord.
3. **Configuration.** Ajoute le carnet à `BOOKS` :

   ```js
   13: {
     name: 'sh*t show',
     year: '2019',
     reels: [
       [32, 48, 104, 8, 92, 50, 26, 114, 12],
       [34, 112, 94, 82, 84, 80, 38, 76, 40, 10],
     ],
   },
   ```

   Les numéros sont ceux des pages de droite. Chaque feuille est déplacée avec son verso : à gauche d'un dessin, on voit le verso du dessin précédent. « partie I » et « partie II » s'ajoutent seules quand il y a plusieurs reels.

4. **Rendu.** Chrome ne démarre pas dans ton bac à sable. Donne-moi la commande, je la lance dans Terminal :

   ```bash
   node ~/code/perso/toyso/reels.local/reel.mjs 13
   ```

   Sans numéro, le script refait tous les carnets et écrase leurs vidéos. Compte environ 40 secondes par reel.

5. **Contrôle.** Vérifie chaque mp4 (voir plus bas), puis montre-le-moi.
6. **Drive.** Après mon accord, dépose les vidéos dans mon Drive, dossier `Instagram` > `reel`, sans changer le partage. Compare la taille de chaque fichier déposé à l'original.

Les vidéos n'ont pas de son. Ne programme rien dans Metricool avant que la musique soit ajoutée et que je te le demande.

## Choix des dessins

- Commence chaque reel par deux dessins qui marquent, puis alterne couleur et encrage ou gris.
- Les encrages terminés comptent, même si un trait de crayon orange se voit encore.
- Écarte les croquis et les recherches. Un verso où l'encre a traversé peut ressembler à un dessin pâle : ouvre la page en grand avant de la proposer.
- Si deux pages forment un seul dessin, dis-le-moi. Pour 91-92 du carnet 13, `realPage` met la page 91 à la place du verso du dessin précédent. Ce cas est écrit pour ce carnet et suppose que 92 suit 8 dans la liste.

## Réglages validés

Ne les change pas sans me le demander.

| Réglage    | Valeur                                                                      |
| ---------- | --------------------------------------------------------------------------- |
| Format     | vertical, 1080 × 1920, 30 images par seconde                                |
| Rythme     | couverture 2 s, puis par dessin 0,8 s pour tourner et 0,6 s d'arrêt         |
| Fin        | retour à la couverture en 0,8 s, puis 0,8 s d'arrêt                         |
| Durée      | 17,6 s pour 10 dessins, 16,2 s pour 9                                       |
| Fond       | quadrillage du site deux fois plus serré, visible sur toute l'image         |
| Livre      | ouvert en entier, au centre, avec une ombre portée marquée                  |
| Haut       | « CARNET », titre en rouge, année en petit                                  |
| Bas        | « partie I » deux lignes sous le livre, puis le sceau et « toyso » en rouge |
| Alignement | bas des textes et du sceau posés sur les lignes horizontales                |
| Tailles    | le « u » du titre fait un carreau de haut, le sceau en fait deux            |

Si la mise en page change, montre-moi une seule capture avant de relancer un rendu.

## Contrôle

- `ffprobe` : 1080 × 1920, 30 images par seconde, durée attendue. `ffmpeg -v error -i <fichier> -f null -` ne doit rien afficher.
- Une image par dessin, en planche :

  ```bash
  ffmpeg -ss 3.1 -i sh-t-show-2.mp4 -vf "select='not(mod(n,42))',scale=270:-1,tile=5x2" -fps_mode vfr -frames:v 1 planche.png
  ```

  L'ordre doit suivre la sélection validée. Regarde aussi le titre, l'année, la partie, et la première et la dernière image : le livre y est fermé.

- Aucun élément du site ne doit se voir autour du livre, comme le drapeau du menu.

## Messages du script

- « Pas de carnet <ID> feuilletable dans dist/ » : le site construit ne contient pas ce carnet, relance le build.
- « pages paires de 2 à N, sans doublon » : un numéro impair, absent ou répété dans `BOOKS`.
- « Double page N : le livre est à … » : un clic n'a pas tourné la page. Relance ce carnet seul.
- « Chrome s'est arrêté » : normal si c'est toi qui as lancé le script. Dans mon Terminal, lis la fin du message.

## Pièges déjà vus

- Carnet 1 : le zèbre et son verso sont inversés sur le site (14 = verso, 15 = dessin). `realPage` les échange pour la vidéo. Si le site est corrigé, retire cet échange.
- Drive : ton connecteur a refusé un fichier de 8,8 Mo et accepté 7,4 Mo. Au-dessus, garde l'original dans `reels.local/` et dépose une copie réencodée en deux passes à 3050 kb/s (environ 6,8 Mo pour 17,6 s), ou demande-moi de glisser l'original dans le dossier.
- L'interface d'Instagram peut couvrir « toyso » et le bas du sceau. Pas encore vérifié : rappelle-moi de regarder l'aperçu avant de publier.

## Fin

- Donne-moi le lien du dossier Drive, la durée de chaque reel et les défauts restants.
- Ne commite et ne pousse rien sans mon accord.
