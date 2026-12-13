# Carnets : ajouter des pages scannées

Les carnets se feuillettent sur `/art/sketchbooks/<id>` (zinejs). Chaque page est une image
`public/sketchbooks/<id>/<n>.webp` : `0.webp` est la couverture du livre, puis `1.webp`, `2.webp`…
les pages intérieures. Le nombre de pages est dans `src/constants/images.ts` (`SKETCHBOOKS`).

## En bref

1. Scanner les pages (voir « Scanner » ci-dessous), les recadrer au bord du papier.
2. Lancer le script :

   ```bash
   node scripts/sketchbook-pages.ts 2 --spread scans/*.jpg
   ```

3. Dans `src/constants/images.ts`, mettre `pages:` au nombre affiché à la fin du script.
4. `npm run dev`, ouvrir `/art/sketchbooks/2` et feuilleter.

Un carnet à `pages: 0` est grisé dans la grille (« Bientôt disponible ») et n'a pas de page
détail. Dès qu'il a des pages, il devient cliquable, passe en tête de la grille et entre dans le
sitemap.

## Scanner

- **Recadrer au bord du papier**, sans marge de scanner autour. Le fond blanc du scanner qui reste
  dans les coins arrondis est détouré par le script, pas une bande de fond le long d'un côté.
- **Fond du scanner blanc** (couvercle fermé). Les coins sont détectés grâce au trait gris du bord
  du papier, qui se voit sur fond blanc.
- **Double page** (carnet ouvert à plat) : un seul scan, recadré aux bords extérieurs des deux
  pages. Le script coupe à la reliure.
- **Page simple** : un scan par page.
- **Nommer les scans dans l'ordre** : `1.jpg`, `2.jpg`… `10.jpg`. Le script les trie par numéro
  (`2.jpg` passe avant `10.jpg`).
- jpg, png ou tiff : sharp lit tout. Pas besoin d'une grande résolution : les pages sortent à
  1200 px de haut.

## Ce que fait le script

`scripts/sketchbook-pages.ts <id> [--spread] [--cover couverture.jpg] scans…`

1. **Coupe à la reliure** (`--spread`) : la colonne la plus sombre en moyenne, entre 40 et 60 % de
   la largeur (l'ombre du pli). Gauche = page impaire, droite = page paire.
2. **Hauteur commune** : 1200 px, comme les pages du carnet 1. La largeur suit les proportions.
3. **Détourage des coins** : les coins arrondis réels du papier sont gardés. Le blanc du scanner
   au-delà devient transparent, et le livre affiche la vraie forme des pages. Détail du calcul en
   tête de `scripts/sketchbook-scan.ts`.
4. **WebP** qualité 80 (comme le reste du site), transparence sans perte.
5. **Numérotation à la suite** des pages déjà présentes : on peut ajouter des pages au fil des
   scans.

`--cover` écrit la couverture du livre en `0.webp`, même traitement.

Chaque ligne affichée donne le rayon détecté pour les 4 coins (haut gauche, haut droite, bas
gauche, bas droite). `0` = coin laissé tel quel : côté reliure (normal), ou pas de bord trouvé
près du coin.

## Vérifier

- **Coupe décalée** (un dessin très sombre près du pli) : la page de gauche est trop large ou trop
  étroite. Couper ce scan à la main en deux pages simples, puis les passer sans `--spread`.
- **Coin resté blanc** (`0` sur un coin extérieur) : le recadrage a laissé une marge, ou le bord
  du papier est trop pâle. Recadrer plus serré et relancer.
- **Ordre des vues** : le livre montre la couverture seule, puis les pages par deux (1-2, 3-4…).
  Une double page ajoutée après un nombre impair de pages serait coupée entre deux vues : le script
  prévient.
- **Refaire une page** : supprimer son `.webp` et ceux qui suivent, puis relancer avec les scans
  à partir de celle-là.

## Couverture de la grille (nouveau carnet)

Les 11 carnets ont déjà leur image de grille, `public/sketchbooks/<id>.webp`. Pour un 12e carnet :

- photo du carnet fermé, détourée (png transparent) ;
- recadrée au carnet (`sharp().trim()`) ;
- posée au centre d'un cadre transparent de 800 × 1009 px ;
- hauteur du carnet : 950 px pour un carnet large, 570 px (3/5) pour un carnet fin ;
- WebP qualité 80.

Puis ajouter le carnet à `SKETCHBOOKS` dans `src/constants/images.ts`.

## Après

`npm run dev` et `npm run build` lancent `scripts/resize-images.ts`, qui crée les variantes 900 px
(`public/_sizes/`, non commité) et met à jour `src/constants/image-widths.json` : rien à faire à la
main.
