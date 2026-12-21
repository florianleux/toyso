---
name: scans-carnet
description: Prépare les scans d'un carnet de croquis et l'ajoute au site. À utiliser quand l'utilisateur a de nouveaux scans de carnet (clé USB, dossier), veut refaire ou rescanner une page, ou changer le contraste et la saturation d'un carnet.
---

# Scans de carnet

Un carnet = `public/sketchbooks/<id>/0.webp` (couverture) puis `1.webp`, `2.webp`… Toutes les pages
font 892 × 1200, le format du carnet 1.

Regarder deux scans avant de commencer :

- **fond noir** autour du papier : suivre `docs/carnets.md`, pas cette page ;
- **fond blanc**, un scan par page (couvercle fermé) : continuer ici.

Règle de fond : **une page n'est jamais étirée**. Ce qui manque au scan devient du canevas blanc à
l'échelle réelle, avec un raccord fondu. `scripts/sketchbook-white.ts` le fait.

## 1. Inventaire

Les scans restent où ils sont, en lecture seule. Faire une planche de vignettes numérotées de tout le
dossier et la regarder : couverture en premier, quatrième de couverture en dernier, puis repérer les
doublons, les pages oubliées et les scans d'un autre carnet (vérifier aussi les dates des fichiers).

Demander l'`id` du carnet s'il n'est pas donné. Il existe déjà dans `SKETCHBOOKS`
(`src/constants/images.ts`), à `pages: 0`.

Créer `scripts/sketchbooks/<id>.json` ; `9.json` sert d'exemple :

```json
{ "skip": ["0058"], "upright": [117], "boost": "moyen", "scans": {} }
```

- `skip` : numéros de scan à ignorer.
- `upright` : pages **impaires** scannées à l'endroit. Le script tourne les autres de 180°, car les
  versos sont scannés tête en bas. La quatrième de couverture est souvent à l'endroit.

Fini quand chaque scan du dossier est soit une page à sa place, soit dans `skip`.

## 2. Mesurer

```bash
node scripts/sketchbook-white.ts mesure <id> <dossier>
```

Regarder **toutes** les planches `carnet-<id>.local/bords-droite-*.png`. Le repère rouge doit être sur
le bord du papier, juste avant les tranches des autres pages. La règle bleue donne l'abscisse en px de
scan. Un dessin qui touche le bord trompe souvent la détection : sur le carnet 9, un scan sur quatre
était à corriger.

Corrections, par numéro de scan, dans `scans` :

| Clé | Quand |
| --- | --- |
| `right` | repère rouge mal placé. Peut dépasser la largeur du scan si la page en sort |
| `refine: false` | `right` est exact, ou le script glisse vers un trait du dessin |
| `left` | couverture ou page dont la reliure se lit sur `bords-gauche-*.png` |
| `width` | ni reliure ni page voisine comparable (couverture) |
| `bottomInset: 14` | ombre du scanner restée sous la page |
| `tinted: true` | papier teinté ou dessin à fond perdu, sur une page incomplète |
| `canvasFrom` | carton incomplet : zone `[x0, y0, x1, y1]` du scan qui donne la couleur du canevas |

« Reliure pas sûre » et « bas déduit » sont normaux : le script prend la largeur des pages voisines et
la hauteur du carnet. Reporter dans le JSON les valeurs `pageHeight` et `pageWidth` affichées, pour
que le résultat ne bouge plus. Si la largeur naturelle s'éloigne de plus de 3 % de 892, le carnet n'a
pas le format du carnet 1 et serait déformé : s'arrêter et demander.

Relancer `mesure` après chaque correction. Fini quand le repère rouge est juste sur toutes les bandes.

## 3. Écrire les pages

Une à deux minutes pour 120 pages. En parts parallèles :

```bash
D=<dossier>; for r in 0-29 30-59 60-89 90-119; do node scripts/sketchbook-white.ts pages <id> "$D" --only $r & done; wait
node scripts/sketchbook-white.ts planches <id>
```

Contrôler dans `carnet-<id>.local/` :

- `planche-*.png` : ordre, sens des versos, cadrage ;
- `liseres-*.png` : les 24 px de chaque bord ; une ligne sombre continue est une ombre du scanner ;
- chaque page annoncée « manque … » : l'ouvrir en grand. Un raccord visible se corrige avec `tinted`.
  Un **dessin** coupé ne se récupère qu'en rescannant : en donner la liste à l'utilisateur.

Fini quand les pages « manque » ont toutes été ouvertes et que les défauts restants sont listés.

## 4. Couleurs

`boost` : `doux`, `moyen` (celui des carnets 1 et 9) ou `fort` ; sans la clé, couleurs du scan. Montrer
à l'utilisateur un avant / après de pages colorées, avec au moins un grand aplat : `moyen` y change la
teinte (framboise vers rouge vif, bleu vers bleu électrique). C'est lui qui choisit.

Le filtre part toujours des scans : relancer `pages` ne le cumule pas. Le carnet 1 a été filtré
directement sur ses `.webp` : ne pas le refiltrer.

## 5. Mettre sur le site

1. `src/constants/images.ts` : `pages:` au nombre affiché par le script.
2. `npm test`, puis feuilleter `/art/sketchbooks/<id>` en dev, aussi en largeur mobile.
3. Commiter `public/sketchbooks/<id>/`, `scripts/sketchbooks/<id>.json` et `images.ts`, quand
   l'utilisateur le demande. `npm run build` échoue tant que les images ne sont pas commitées : le
   sitemap est daté par git.

## Refaire une page

Remplacer le scan en gardant son numéro, retirer sa correction du JSON, puis :

```bash
node scripts/sketchbook-white.ts mesure <id> <dossier>
node scripts/sketchbook-white.ts pages <id> <dossier> --only 72,84
```

Le dossier doit contenir tous les scans du carnet : la numérotation et les largeurs en dépendent.
`git status` ne doit montrer que les pages demandées.
