# Carnets : ajouter des pages scannées

Les carnets se feuillettent sur `/art/sketchbooks/<id>` (zinejs). Chaque page est une image
`public/sketchbooks/<id>/<n>.webp` : `0.webp` est la couverture du livre, puis `1.webp`, `2.webp`…
les pages intérieures. La fiche du carnet (titre, année, nombre de pages, doubles pages) est dans
`src/constants/carnets.json`, lu par le site et par les scripts de pages, de reels et de carrousels.

**Scans sur fond blanc** (couvercle du scanner fermé, comme le carnet 9) : ce mode d'emploi ne
s'applique pas, y compris pour refaire une page. Suivre `.claude/skills/scans-carnet/SKILL.md`.

## En bref

1. Scanner les pages sur fond noir (voir « Scanner » ci-dessous). Pas de recadrage à faire.
2. Lancer le script :

   ```bash
   node scripts/sketchbook-pages.ts 2 --spread --cover scans/couverture.jpg scans/*.jpg
   ```

3. Le script écrit `pages` dans `src/constants/carnets.json`. Ajouter `title` et `year` s'ils manquent.
4. `npm run dev`, ouvrir `/art/sketchbooks/2` et feuilleter.

Un carnet à `pages: 0` est grisé dans la grille (« Bientôt disponible ») et n'a pas de page
détail. Dès qu'il a des pages, il devient cliquable, passe en tête de la grille et entre dans le
sitemap.

## Scanner

- **Fond noir** : un carton noir mat, plus grand que le carnet, posé dessus à la place du
  couvercle. Le script recadre au bord du papier et rend transparents les coins arrondis.
- **Carnet droit**, aligné sur le bord de la vitre : un carnet de travers laisse des triangles de
  fond noir le long des bords, que le script ne retire pas.
- **Réglages** : 300 dpi, couleur, JPEG en qualité maximale, corrections automatiques coupées
  (netteté, contraste, suppression du fond) pour garder les vraies couleurs des feutres.
- **Double page** (carnet ouvert à plat, une main sur la reliure pour limiter l'ombre du pli) : un
  seul scan. Le script coupe à la reliure.
- **Couverture** : un scan du carnet fermé, passé avec `--cover`. Une couverture noire ou très
  sombre se confond avec le fond : la scanner sur fond blanc et la recadrer à la main.
- **Page simple** : un scan par page.
- **Nommer les scans dans l'ordre** : `1.jpg`, `2.jpg`… `10.jpg`. Le script les trie par numéro
  (`2.jpg` passe avant `10.jpg`).
- jpg, png ou tiff : sharp lit tout. Les pages sortent à 1200 px de haut.
- **Tester d'abord sur 2 doubles pages** et les regarder dans le livre avant de scanner le reste.

## Ce que fait le script

`scripts/sketchbook-pages.ts <id> [--spread] [--cover couverture.jpg] scans…`

1. **Recadrage** : le fond noir autour du papier est retiré.
2. **Coupe à la reliure** (`--spread`) : la colonne la plus sombre en moyenne, entre 40 et 60 % de
   la largeur (l'ombre du pli). Gauche = page impaire, droite = page paire.
3. **Hauteur commune** : 1200 px, comme les pages du carnet 1. La largeur suit les proportions.
4. **Détourage des coins** : le fond noir resté dans les coins arrondis devient transparent, et le
   livre affiche la vraie forme des pages. Seulement à moins de 120 px de chaque coin : un dessin
   noir qui touche le bord plus loin est gardé. Détail en tête de `scripts/sketchbook-scan.ts`.
5. **WebP** qualité 80 (comme le reste du site), transparence sans perte.
6. **Numérotation à la suite** des pages déjà présentes : on peut ajouter des pages au fil des
   scans.

`--cover` écrit la couverture du livre en `0.webp`, même traitement.

Chaque ligne affichée donne le rayon détecté pour les 4 coins (haut gauche, haut droite, bas
gauche, bas droite). `0` = coin franc : côté reliure (normal), ou pas de fond noir dans le coin.

## Vérifier

- **Coupe décalée** (un dessin très sombre près du pli) : la page de gauche est trop large ou trop
  étroite. Couper ce scan à la main en deux pages simples, puis les passer sans `--spread`.
- **Coin resté noir** ou **bande noire le long d'un bord** : carnet de travers sur la vitre, ou
  carton pas assez noir (reflet). Rescanner droit, carton bien à plat.
- **Coin d'un dessin troué** : un aplat noir qui touche le coin est pris pour du fond. Rescanner
  ce coin sur fond blanc et couper la page à la main.
- **Ordre des vues** : le livre montre la couverture seule, puis les pages par deux (1-2, 3-4…).
  Une double page ajoutée après un nombre impair de pages serait coupée entre deux vues : le script
  prévient.
- **Refaire une page** : supprimer son `.webp` et ceux qui suivent, puis relancer avec les scans
  à partir de celle-là.

## Couverture de la grille (nouveau carnet)

Les 15 carnets ont déjà leur image de grille, `public/sketchbooks/<id>.webp`. Pour un 16e carnet :

- photo du carnet fermé, détourée (png transparent) ;
- recadrée au carnet (`sharp().trim()`) ;
- posée au centre d'un cadre transparent de 800 × 1009 px ;
- hauteur du carnet : 950 px pour un carnet large, 570 px (3/5) pour un carnet fin ;
- WebP qualité 80.

Puis ajouter le carnet à `src/constants/carnets.json`, sur une ligne, avec `"pages": 0`. Les scripts de pages
refusent un carnet sans fiche.

## Après

`npm run dev` et `npm run build` lancent `scripts/resize-images.ts`, qui crée les variantes réduites
de la couverture (`public/_sizes/`, non commité) et met à jour `src/constants/image-widths.json` : rien à faire à la
main.
