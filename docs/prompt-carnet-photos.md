# Prompt : importer un carnet photographié au téléphone

À coller dans une nouvelle session, après avoir rempli la première ligne. Mis à jour après le carnet 10
(64 photos, 123 pages, commit `e78a0f4`).

---

Importe un carnet photographié au téléphone sur le site, en local. Carnet : <ID>. Photos : <DOSSIER> (lecture seule).

## Départ

- Si <ID> ou <DOSSIER> est vide, demande-le. Le nom du dossier ne donne pas le numéro du carnet (« carnet 3 » était le carnet 10) : compare la couverture photographiée aux images de grille `public/sketchbooks/*.webp`, les autocollants suffisent. Si elle ne correspond pas à <ID>, demande-moi.
- Une photo = deux pages, carnet ouvert à plat sur fond noir. L'ordre des noms de fichiers est l'ordre des pages.
- Couverture : la première et la dernière photo du dossier (`recto` et `verso` dans la configuration), ou `couverture/recto.jpg` et `couverture/verso.jpg`.
- Si `public/sketchbooks/<ID>/` existe déjà, montre-moi ce qu'il contient avant d'y écrire. Ne touche ni aux images de grille `public/sketchbooks/*.webp`, ni à `temp/`.
- Les carnets 4, 5 et 7 sont plus étroits (environ 0,85 fois les proportions des autres). Le script les élargirait de 17 % : arrête-toi et demande-moi avant de les traiter.
- Lis en premier `scripts/sketchbook-photos.ts` et `scripts/sketchbooks/10.json`, qui sert d'exemple. Le skill `scans-carnet` décrit les scans USB : reprends ses contrôles et sa mise en ligne, pas ses commandes.

## Étapes

1. **Inventaire.** Fais une planche de vignettes numérotées de toutes les photos et regarde-la. Cherche les doublons, les doubles pages manquantes, les photos floues, sombres ou coupées par le cadre. Le fil de couture marque le milieu du carnet : il doit y avoir autant de doubles pages avant qu'après. Donne-moi la liste des photos à refaire.
2. **Sens des photos.** La page illustrée est toujours celle de droite. Le sens change plusieurs fois dans une série : note-le photo par photo. Certains dessins sont couchés sur leur page, c'est normal.
3. **Configuration.** Écris `scripts/sketchbooks/<ID>.json` :

   | Clé               | Contenu                                                                                                                                                                                    |
   | ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
   | `photos`          | nombre de photos du dossier, obligatoire. Une photo ajoutée ou retirée décale tous les numéros                                                                                             |
   | `recto`, `verso`  | numéros des photos de couverture                                                                                                                                                           |
   | `skip`            | doublons                                                                                                                                                                                   |
   | `turn`            | quart de tour horaire par photo : `{ "180": "6-14,16", "270": "1-5" }`                                                                                                                     |
   | `coverTurn`       | la même chose pour `couverture/` : `{ "recto": 270 }`                                                                                                                                      |
   | `left`, `right`   | bord extérieur relevé à la main : `{ "43": [242, 316] }`, abscisse en haut et en bas de la photo tournée                                                                                   |
   | `bottom`          | px de photo à retirer en plus en bas, quand une feuille du dessous y dépasse : `{ "41": 10 }`                                                                                              |
   | `spine`           | reliure relevée à la main, en haut et en bas de la photo tournée : `{ "27": [2036, 2073] }`                                                                                                |
   | `edges`           | bords haut et bas d'une page (numéro de page), en points `[x, y]`, quand un aplat noir touche le bord                                                                                      |
   | `crop`            | px à couper en bas de la photo tournée, quand le bord clair de la table y dépasse : `{ "13": 190 }`                                                                                        |
   | `lightFrom`       | pages peintes jusqu'aux bords, sans papier nu : numéro d'une page presque blanche, du même côté de la reliure et sous les mêmes lampes, dont l'éclairage sert de référence : `{ "8": 24 }` |
   | `glare`           | reflet des lampes sur l'encre, à retirer en plus sur une partie des photos quand l'éclairage a changé : `{ "44-61": 0.14 }`. Mesuré sur une page photographiée sous les deux éclairages    |
   | `kraftSaturation` | seuil papier / carton, 0.28 par défaut. À 0.4 pour le carnet 13, photographié sous une lumière chaude                                                                                      |

4. **Essai** sur 3 photos (début, milieu, fin), hors de `public/` :
   `node scripts/sketchbook-photos.ts <ID> <DOSSIER> --only 2,32,62 --output <dossier temporaire>`
   Montre-moi un avant / après et attends mon accord. Pour des pages colorées, montre aussi `--boost doux` et `moyen`.
5. **Tout le carnet**, en 8 parts parallèles avec `--only 1-8`, `9-16`, etc. (environ une minute). Avec `--only`, les photos de `couverture/` ne sont pas traitées : dans ce cas, lance une fois le script sans `--only` (environ 5 minutes).
6. **Contrôle.** `node scripts/sketchbook-white.ts planches <ID>` écrit dans `carnet-<ID>.local/` les planches des pages et de leurs bords. Regarde-les toutes. Supprime ce dossier à la fin.
7. **Mise en ligne locale.** Un passage complet écrit `pages` dans `src/constants/carnets.json`. Avec `--only` ou `--output`, le script affiche seulement le nombre : écris-le dans la fiche quand toutes les parts sont finies. Ajoute aussi `title`, `titleEn` s'il diffère, `year`, et `spreads` si un dessin occupe deux pages face à face (`[[91, 92]]`).

## Messages du script

- « photo à refaire » : la page sort du cadre. Le script ne complète pas ce qui manque. Ajoute la photo à ma liste. Ne la mets pas dans `skip` : ses deux pages disparaîtraient et les suivantes changeraient de numéro.
- « trop sombre, carnet introuvable » : photo noire ou sans flash, à refaire.
- « reliure pas trouvée » : la page est écrite avec une reliure estimée. Ouvre-la en grand.
- « couverture couchée » : corrige `turn` ou `coverTurn`.
- « N photos dans le dossier » : revérifie tous les numéros de la configuration avant de changer `photos`.

## Qualité attendue

- Papier blanc comme un scan, encre noire neutre, lavis pâles conservés. Compare à la photo, surtout les pages au crayon pâle : elles sortent plus claires.
- Aucun fond noir, carton, point de couture ou liseré d'une feuille du dessous au bord.
- Aucun dessin coupé. Ouvre en grand chaque page dont le dessin approche d'un bord ou de la reliure.
- Largeur naturelle entre 865 et 919. Le script l'affiche sans prévenir quand elle en sort : relis les logs.
  - Une page large et sa voisine étroite (914 et 847) : reliure mal placée, un dessin est coupé.
  - Des pages de gauche entre 857 et 864 vers la fin du carnet : la page est bombée, c'est acceptable si ses bords sont bons.
  - Tout le carnet hors limites : format différent, arrête-toi et demande-moi.
- Une page n'est jamais étirée pour cacher un manque.

## Pièges déjà vus

- Liseré au bord extérieur : le script s'est arrêté sur une feuille du dessous. Relève le bord sur la photo et mets-le dans `left` ou `right`.
- Cadre au crayon pâle près du bord : il peut être pris pour le bord de la feuille. Même correction.
- Grand aplat noir qui touche un bord : il se confond avec le fond et la page sort déformée, en bandes décalées. Relève ses bords haut et bas dans `edges` (carnet 13, pages 91 et 92).
- Lumière chaude d'un côté : le papier est pris pour du carton, le bord droit s'arrête trop tôt et la reliure tombe à côté du pli. Relève `kraftSaturation`, puis vérifie le pli sur chaque photo et corrige-le avec `spine`.
- Ombre ou trait gris dans un coin : regarde la photo avant de corriger, il y est souvent déjà (coin plié, ombre de la main).
- Petits points gris près de la reliure : perforations du papier. Tolérés s'ils sont très pâles, à signaler.

## Si tu modifies le script

Un réglage dans le JSON passe avant une modification du script. Si le script doit changer, régénère le carnet 10 dans un dossier temporaire (photos : `~/Downloads/carnet 3`) et compare aux 124 images commitées : une page dont le dessin a bougé est une régression. Si ces photos n'y sont plus, dis-le-moi.

## Fin

- Lance en parallèle `npm run type-check`, `npx eslint scripts src/constants` et `npm test`.
- Feuillette `/art/sketchbooks/<ID>` en dev, en largeur bureau et mobile : couverture, début, milieu, fin. Ajouter `#page=61` à l'adresse ouvre directement la page 60.
- Donne-moi le nombre de pages, les défauts restants et les photos à refaire.
- Ne commite et ne pousse rien sans mon accord. `npm run build` échoue tant que les images ne sont pas commitées : lance-le après le commit, avant de pousser.

## Ensuite : les reels

Dès que le carnet est poussé, enchaîne sur ses reels dans la même session, sans attendre que je les demande.

1. Reels classiques : suis `prompt-carnet-reels.md`. Commence par me montrer la sélection de dessins.
2. Reel 3D : suis `prompt-carnet-reel-3d.md`. Propose-moi les fonds en même temps que la sélection.

Mes validations prévues dans ces deux documents restent obligatoires. L'import est terminé quand les vidéos sont dans mon Drive.
