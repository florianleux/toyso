# Prompt : faire le reel 3D d'un carnet

À coller dans une nouvelle session, après avoir rempli la première ligne. Écrit après les carnets 9, 1, 10 et 12, rendus
sur une machine distante, et « Sh\*t show » (carnet 13), rendu sur le Mac (décembre 2026).

---

Fais le reel 3D du carnet <ID>. Nom du fichier : <NOM>. Le carnet tourne fermé, s'ouvre, montre ses dessins, se referme, et la vidéo boucle.

## Où est le code

Dans `reels.local/carnet-3d/`. Git ignore ce dossier (`*.local`), sauf `scene.js`, `rendu.mjs` et les deux fichiers `package`, ajoutés avec `git add -f`. Le fond et les vidéos n'existent que sur mon Mac. Sur une autre machine, lance `npm install` dans ce dossier et refais `fond/` (étape 2).

| Fichier         | Contenu                                                                                 |
| --------------- | --------------------------------------------------------------------------------------- |
| `scene.js`      | scène three.js : dessins, forme du carnet, lumière, mouvement, défilement du fond       |
| `rendu.mjs`     | capture par Chrome sans fenêtre, puis encodage `ffmpeg` dans `reels.local/<nom>-3d.mp4` |
| `fond/`         | images du fond, `001.jpg` à `520.jpg`, en 1080 × 1920                                   |
| `essai.html`    | page d'essai écrite par `node rendu.mjs essai`, avec une seule image de fond, donc fixe |
| `node_modules/` | `three`, installé par `npm install` dans ce dossier. `esbuild` vient du projet          |

Le code des quatre premiers carnets est dans les fichiers du projet Claude « Gestion Instagram Toyso », `carnet-3d/source/` : un dossier `carnet-<ID>` par carnet et les scripts Python cités plus bas. Leurs chemins `/tmp/w/...` sont ceux de la machine distante.

## Départ

- Le carnet doit être sur le site : la scène lit `public/sketchbooks/<ID>/<page>.webp`. Sinon, commence par `prompt-carnet-photos.md`.
- Reprends la sélection validée pour les reels classiques (`BOOKS` dans `reels.local/reel.mjs`) : tous les dessins de la partie I, puis ceux de la partie II. Si elle n'existe pas, suis d'abord `prompt-carnet-reels.md`.
- Lis `scene.js` et `rendu.mjs` en entier.
- `scene.js`, `rendu.mjs` et `fond/` sont réglés pour le carnet 13. Copie le dossier avant de les changer pour un autre carnet.

## Étapes

1. **Fond.** Cherche des vidéos sur Mixkit et montre-moi le carnet, fermé et ouvert, posé sur une image de chacune. Attends mon choix avant tout rendu.
2. **Images du fond.** Télécharge le clip choisi et découpe-le en images. Pour les tournesols (clip horizontal en 3840 × 2160) :

   ```bash
   ffmpeg -i fond-4881-2160.mp4 -vf "crop=1215:2160:1680:0,scale=1080:1920:flags=lanczos,gblur=sigma=1.2,eq=saturation=1.12:gamma=1.1" -frames:v 520 -q:v 2 fond/%03d.jpg
   ```

   `1680` est le bord gauche du cadrage vertical, à choisir pour chaque clip.

3. **Configuration** (section suivante).
4. **Essai.** `node reels.local/carnet-3d/rendu.mjs essai`, puis ouvre `essai.html` dans le navigateur de l'app. `await draw(<secondes>)` affiche un instant : regarde le carnet fermé, l'ouverture, chaque dessin et la fermeture.
5. **Rendu.** Chrome ne démarre pas dans ton bac à sable. Donne-moi la commande, je la lance dans Terminal :

   ```bash
   node ~/code/perso/toyso/reels.local/carnet-3d/rendu.mjs
   ```

   La vidéo du même nom est écrasée.

6. **Contrôle**, puis montre-moi la vidéo.
7. **Drive.** Après mon accord, la vidéo va dans mon Drive, dossier `Instagram` > `reel`. Ton connecteur accepte 7,4 Mo et refuse 8,8 Mo, et ces vidéos pèsent de 18 à 43 Mo : demande-moi de la glisser dans le dossier. Ne la réencode pas sans me prévenir.

La vidéo n'a pas de son. Ne programme rien dans Metricool avant que la musique soit ajoutée et que je te le demande.

## Configuration d'un nouveau carnet

Dans `rendu.mjs` :

- `PAGES` : le numéro du carnet à la fin du chemin.
- `output` : le nom de la vidéo.

Dans `scene.js` :

- `DRAW` : les pages de droite, dans l'ordre. Le verso d'un dessin `n` est la page `n + 1`.
- `BACK` : l'exception du carnet 13, à remettre à `d => d + 1`. Les pages 91 et 92 y forment un seul dessin : 91 remplace le verso du dessin placé juste avant 92, le 8.
- Les pages du dos de couverture, intérieur puis extérieur, à trois endroits : la liste des textures, la boucle du filtre et la dernière feuille.

  | Carnet | Intérieur | Extérieur |
  | ------ | --------- | --------- |
  | 1      | 90        | 91        |
  | 9      | 116       | 117       |
  | 10     | 122       | 123       |
  | 12     | 120       | 121       |
  | 13     | 118       | 119       |

- Le filtre de la couverture (voir les réglages) et, au besoin, la couleur du dos (`#d29a58`).
- `IMAGES` : le nombre d'images dans `fond/`.

## Choix du fond

| Carnet         | Clip Mixkit               | Boucle du fond               |
| -------------- | ------------------------- | ---------------------------- |
| 9, burger      | 1178, herbes au vent      | fondu de 0,9 s               |
| 1, patchole    | 1168, bougainvilliers     | raccord entre images proches |
| 10, monstres   | 1181, frangipanier        | aller-retour                 |
| 12, king's row | 1186, fleurs roses        | aller-retour                 |
| 13, sh\*t show | 4881, champ de tournesols | aller-retour                 |

- Ce que je valide : un plan fixe ou presque, lumineux, avec du ciel bleu et des plantes qui bougent un peu. Un fond différent par carnet.
- Déjà refusés : un ciel qui bouge trop, les feuilles sur ciel bleu (1185), la piscine (1265), la montgolfière (4055), le manège (4099), les palmiers (4621), les branches (52419).
- Licence : la page du clip doit contenir `data-license="videoFree"`. N'utilise pas les clips `videoRestricted` (« Restricted License »), il y en a beaucoup. Les pages de liste donnent aussi la licence de chaque clip dans leur JSON-LD.
- Mixkit renvoie une erreur 429 quand on enchaîne les pages. Arrête-toi et attends, ne contourne pas le blocage.
- Fichiers : `https://assets.mixkit.co/videos/<id>/<id>-1080.mp4`, `-360` pour les essais. La version `-2160` du clip 4881 existe : elle permet de recadrer un clip horizontal en vertical sans l'agrandir.
- Stabilité : `mo.py <ids>` mesure le mouvement de caméra, bon vers 1 ou moins. Au-delà, vérifie avec `dr.py` et corrige avec `stab.py`. Le frangipanier dérivait d'environ 110 px : corrigé, cadre resserré de 9 %.

## Boucle

Le carnet revient exactement à son état de départ. Le fond doit boucler aussi.

- **Aller-retour**, dans le code du Mac : le fond avance pendant la moitié de la vidéo, puis revient. La fonction `fond` de `scene.js` ralentit pendant 0,8 s aux deux demi-tours et fond deux images voisines, ce qui évite les à-coups. 520 images suffisent pour 34 s à la vitesse normale. Avec moins d'images, le fond avance plus lentement.
- **Fondu de 0,9 s** et **raccord court**, dans `bg.py` : seulement dans le code des premiers carnets. Le fondu dédouble les plantes quand elles bougent. Le raccord demande deux images presque identiques, que `seam.py` cherche.

L'aller-retour se voit sur un sujet qui a un sens de marche (eau qui coule, passants, fumée). Choisis un autre clip dans ce cas.

## Réglages validés

Ne les change pas sans me le demander.

| Réglage    | Valeur                                                                                             |
| ---------- | -------------------------------------------------------------------------------------------------- |
| Format     | vertical, 1080 × 1920, 30 images par seconde, sans son                                             |
| Rythme     | ouverture à 1,5 s, première page tournée à 3,2 s, puis une toutes les 1,6 s, fermeture en 1,4 s    |
| Durée      | 35,7 s pour 20 feuilles, 34,1 s pour 19 (carnet 13, dont une double page)                          |
| Carnet     | dos agrafé souple et arrondi, pages jamais arquées, échelle 0,93                                   |
| Rotation   | oblique quand le carnet est fermé, aucune tant qu'il est ouvert                                    |
| Lumière    | hémisphère 2,4 et directionnelle 1,7. À 1,9, les pages étaient surexposées                         |
| Couverture | `brightness(1.16) saturate(1.3)`. Carnets déjà clairs : 1,03 et 1,2 (10), 0,98 et 1,2 (13)         |
| Fond       | flou très léger et couleurs un peu plus vives. À régler pour chaque clip, voir les valeurs dessous |

Couleurs du fond : saturation 1,35 et gamma 1,08 en général, saturation 1,08 pour les bougainvilliers, gamma 1,25 pour le frangipanier, saturation 1,12 et gamma 1,1 pour les tournesols. Flou `gblur` de 2,2 pour les quatre premiers carnets, 1,2 pour les tournesols.

## Contrôle

- `ffprobe` : 1080 × 1920, 30 images par seconde, durée attendue (1023 images pour le carnet 13, 1071 pour 20 feuilles).
- Une planche à une image par seconde :

  ```bash
  ffmpeg -i sh-t-show-3d.mp4 -vf "fps=1,scale=216:-1,tile=9x4" -frames:v 1 planche.png
  ```

  Tous les dessins doivent y être, dans l'ordre validé. Aucune page n'en traverse une autre.

- Boucle : compare la première et la dernière image. L'écart peut être un peu plus grand dans la vidéo compressée que dans les images d'origine.
- Couverture : le titre reste lisible et ses couleurs ne sont pas brûlées.

## Pièges déjà vus

- `esbuild` ne trouve pas `three` par son nom, à cause du `.pnp.cjs` à la racine : `scene.js` l'importe par un chemin relatif.
- « Chrome s'est arrêté » : normal si c'est toi qui as lancé le rendu. Dans mon Terminal, lis la fin du message.
- Dans le navigateur de l'app, recharger `essai.html` peut garder l'ancienne page : ferme l'onglet et rouvre-le.

## Fin

- Donne-moi la durée, le poids et les défauts restants.
- Ne commite et ne pousse rien sans mon accord.
