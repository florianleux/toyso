# Prompt : faire le carrousel Instagram d'un carnet

À coller dans une nouvelle session, après avoir rempli la première ligne. Écrit après les carrousels des carnets 9, 1, 10 et 12
(décembre 2026) ; le carnet 13 a suivi avec le même script.

---

Fais le carrousel Instagram d'un carnet. Carnet : <ID>. Nom affiché : <NOM>. Année : <ANNÉE>.

## Départ

- Le carnet doit déjà être sur le site : le script lit `public/sketchbooks/<ID>/<page>.webp`. Sinon, commence par `docs/prompt-carnet-photos.md`.
- Script : `carrousels.local/carrousel.mjs`. Il lit aussi `carrousels.local/lettres.json` (tracés des polices du site) et `public/sceau.webp`.
- Git ignore `carrousels.local/` (`*.local`), sauf `carrousel.mjs`, `lettres.json`, `table-sh-t-show.mjs` et `repartition-sh-t-show.mjs`, ajoutés avec `git add -f`. Les images rendues n'existent que sur mon Mac.
- `reels.local/carrousel.mjs` est un ancien brouillon, absent de git (ombre trop noire, vidéo incomplète). Ne t'en sers pas. Ne modifie rien d'autre dans `reels.local/`.
- Il faut `sharp` (déjà dans le projet) et `ffmpeg`. Chrome n'est pas nécessaire.

## Mise en page validée

- 10 médias au format 5:4 : 1 couverture, 8 doubles pages, 1 animation. Metricool refuse plus de 10 médias par carrousel, Instagram en accepte 20.
- Image 1 : carnet fermé à gauche, textes à droite (« CARNET », nom, année, sceau, « toyso »).
- Images 2 à 9 : carnet ouvert, un dessin choisi sur la page de droite, sans aucun texte.
- Média 10 : une animation des doubles pages seulement, sans la couverture, 0,5 s par double page. C'est un MP4, car Instagram n'accepte pas les GIF.
- Même quadrillage et mêmes ombres que les reels. La reliure tombe sur la ligne verticale du centre.
- Le sceau et « toyso » sont une ligne plus bas que dans le premier essai. Garde cette position.

## Étapes

1. **Table de choix.** Fais une planche numérotée de tous les dessins du carnet et montre-la-moi. `carrousels.local/table-sh-t-show.mjs` sert d'exemple : le numéro affiché y est celui de la page. Sur les tables des carnets 1, 10 et 12, il fallait multiplier le numéro par deux.
2. **Choix.** Je choisis 8 dessins, dans l'ordre. Si tu en proposes, prends les plus impactants, sans chercher un mélange équilibré de couleur et d'encre. Ne remets pas un dessin que j'ai déjà écarté des reels du même carnet.
3. **Configuration.** Ajoute une ligne à `BOOKS` : `<ID>: { name: '<nom>', year: '<année>', drawings: [...] }`. `drawings` contient les numéros des pages de droite. La page de gauche est le verso du dessin précédent, le script la choisit seul.
4. **Rendu.** Depuis la racine du projet : `node carrousels.local/carrousel.mjs <ID>`. Les fichiers sortent dans `carrousels.local/<nom>/`, de `01.jpg` à `09.jpg`, puis `10.mp4`. Un nouveau rendu écrase les fichiers du même nom : copie le dossier avant si je veux garder l'ancienne version.
5. **Contrôle.** Vérifie les points de la section suivante, puis envoie-moi une planche des images et l'animation.
6. **Publication**, après mon accord : `docs/prompt-metricool-musique.md`.

## Contrôle

- 9 JPEG de 2160 × 1728 et un MP4 de 1440 × 1152.
- L'animation dure 0,5 s par double page, soit 4 s pour 8 dessins : `ffprobe -v error -show_entries stream=duration,nb_frames -of csv carrousels.local/<nom>/10.mp4`. Extrais une image par double page et regarde-les : toutes présentes, dans l'ordre, sans la couverture.
- Le nom ne touche pas le carnet. « king's row » et « sh\*t show » étaient trop larges : leurs textes sont décalés d'un demi-carreau à droite (`TEXT_X`).
- Le dessin est bien à droite et son verso à gauche.

## Pièges déjà vus

- Carnet 1, pages 14 et 15 : le dessin et son verso sont inversés sur le site. Le script les remet dans l'ordre (`real`).
- Carnet 13, pages 91 et 92 : elles forment une seule illustration et restent face à face. Le script a une exception pour elles.
- Carnet 1 : les pages n'ont pas toutes la même largeur. Le script les ramène toutes à 892 × 1200.
- Ombre : `sharp` applique `linear` avant `extractChannel`, même écrits dans l'autre ordre. L'ombre se calcule donc en deux temps, sinon elle sort noire.
- Animation : ffmpeg sautait une image sur deux, puis perdait la dernière. Les options `-framerate 2`, `fps=30`, `tpad` et `-t` du script corrigent les deux : ne les enlève pas.
- La grille du profil Instagram est en 3:4 et peut rogner la couverture 5:4. Pas encore vérifié sur un post publié.

## Fin

- Donne-moi la planche, l'animation et les numéros des dessins retenus.
- Ne programme rien dans Metricool et ne commite rien sans mon accord.
