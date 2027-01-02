# 🚀 Guide SEO - florianleux.fr

**Statut** : ✅ En ligne
**Date** : Décembre 2026

---

## ✅ Ce qui a été implémenté

### SEO Technique
- ✅ Meta tags dynamiques sur toutes les pages (@unhead/vue)
- ✅ Structured Data (JSON-LD) - Person & Portfolio Schema
- ✅ Sitemap XML automatique, lastmod daté par git
- ✅ Texte des pages écrit dans le HTML au build, sauf `/contact`
- ✅ Robots.txt
- ✅ Français par défaut, anglais avec `?lang=en`, liés par hreflang (voir [l'ADR 0004](adr/0004-version-anglaise.md))
- ✅ Meta tags Open Graph + Twitter Cards
- ✅ Canonical URLs sur toutes les pages

### Contenu
- ✅ Page d'accueil : les deux noms, avec un lien vers `/dev`, `/art` et `/contact`
- ✅ "Florian Leux" dans le titre de chaque page, "Florian Leux (Toyso)" dans la description des pages `/art` et `/contact`
- ✅ Mots-clés ciblés : Bordeaux, développeur, illustrateur

### Mots-clés Cibles
- Nom/marque : `florian leux`, `toyso`
- Local : `développeur web bordeaux`, `illustrateur bordeaux`, `freelance bordeaux`
- Services : `développeur frontend`, `illustration digitale`, `direction artistique`

---

## 📋 À FAIRE MAINTENANT

### 1. Vérifier l'URL Instagram (2 min)

Dans `src/composables/useStructuredData.ts`, la liste `sameAs` donne à Google tes profils GitHub, LinkedIn et Instagram. L'URL Instagram porte encore un `TODO` : ouvre-la, corrige-la si besoin, puis retire le `TODO`.

### 2. Build et Deploy

Netlify construit le site quand la branche `production` avance : chaque jour vers 12h07, `.github/workflows/deploy.yml` l'amène au niveau de `main` s'il y a du nouveau. Pour publier tout de suite : `git push origin main:production`. Le build lance la commande de `netlify.toml` : lint, tests, puis build. Si l'un des trois échoue, rien n'est publié. Il n'y a pas de dossier à uploader.

Pour lancer les mêmes contrôles avant de pousser :

```bash
npm run lint && npm test && npm run build
```

Vérifie après déploiement :
- `https://florianleux.fr/sitemap.xml` accessible
- `https://florianleux.fr/robots.txt` accessible

### 3. Google Search Console (2 min)

La balise `google-site-verification` est déjà dans `index.html`. Ne la retire pas : Google s'en sert pour vérifier que le site est à toi.

1. Va sur https://search.google.com/search-console
2. Ouvre la propriété `florianleux.fr`
3. Dans "Sitemaps", vérifie que `sitemap.xml` est soumis, sinon ajoute-le

### 4. Créer les Backlinks (10 min)

**GitHub** :
- Édite ta bio
- Ajoute : `🌐 https://florianleux.fr`

**LinkedIn** :
- Mets à jour ton profil
- Section "Coordonnées" → Ajoute le site
- Dans ta description, mentionne ton pseudo "Toyso"

**Instagram (@toyso)** :
- Édite ton profil
- Site web : `https://florianleux.fr/art`
- Bio : Ajoute "(Florian Leux)" pour lier les identités

### 5. S'inscrire sur Malt.fr (30 min)

**Priorité #1 pour freelances en France !**

1. Crée ton profil sur https://malt.fr
2. Ajoute le lien vers florianleux.fr
3. Remplis ton profil (dev + illustration)
4. Mentionne tes deux casquettes

---

## 📅 Cette Semaine

### Google Analytics (optionnel, 20 min)

Si tu veux tracker les visiteurs :

```bash
npm install vue-gtag-next
```

1. Crée un compte sur https://analytics.google.com
2. Récupère ton Measurement ID (format : `G-XXXXXXXXXX`)
3. Dans `src/main.ts`, ajoute après les imports :

```typescript
import VueGtag from 'vue-gtag-next'

// ... après createApp
app.use(VueGtag, {
  property: {
    id: 'G-XXXXXXXXXX' // Ton ID ici
  }
})
```

### Textes alternatifs

L'`alt` d'une œuvre est son champ `description`, en français et en anglais, dans `src/constants/images.ts` : une phrase de 150 caractères au plus qui dit ce que montre l'image. Sur une slide, une vignette ou une capture d'écran, elle reprend aussi le texte écrit dessus.

- Page détail d'une illustration : l'étape (croquis, encrage, timelapse), suivie de la description
- Carnets : « Couverture du carnet de croquis… », sans description

`src/__tests__/altTexts.spec.ts` échoue si une description manque, dépasse 150 caractères ou sert deux fois dans une collection.

---

## 📈 Résultats Attendus

### 1-2 Semaines
- Position #1 sur "florian leux"
- Position #1 sur "toyso"
- Site indexé (10-20 pages)

### 1-3 Mois
- Top 30 sur "développeur bordeaux"
- Top 30 sur "illustrateur bordeaux"
- 50-100 impressions/mois
- Premiers visiteurs organiques

### 6-12 Mois
- Top 10 sur mots-clés locaux
- 100-300 visiteurs/mois
- Demandes de devis via Google

---

## 🛠️ Commandes Utiles

```bash
# Développement
npm run dev              # Serveur dev

# Build
npm run build            # Build production
npm run preview          # Preview du build

# Vérifications
npm run type-check       # Vérifier TypeScript
npm run lint             # Vérifier le code, sans le modifier
npm test                 # Lancer les tests

# Compter les URLs du sitemap après un build
grep -o '<url>' dist/sitemap.xml | wc -l
```

---

## 💡 Tips SEO

### Pour Ranker sur ton Nom
- ✅ Utilise "Florian Leux (Toyso)" exactement partout
- ✅ Ne sépare jamais les deux identités
- ✅ Répète naturellement dans le contenu

### Pour Bordeaux
- ✅ Mentionne "Bordeaux" sur chaque page importante
- ✅ "Basé à Bordeaux", "à Bordeaux", "freelance Bordeaux"
- ✅ Toujours associer services + ville

### Pour les Backlinks
- ✅ Qualité > Quantité
- ✅ Malt.fr = priorité absolue
- ✅ Clients satisfaits = demander un lien
- ✅ Partager sur réseaux sociaux avec lien

### Monitoring
- Vérifie Google Search Console chaque semaine
- Surveille l'indexation et les positions
- Ajuste selon les résultats

---

## ❓ FAQ

### Pourquoi les pages sont pré-rendues au build ?
LinkedIn, Slack, X et Facebook lisent le HTML brut sans exécuter le JS : sans pré-rendu, chaque partage affichait une carte générique sans image. Google exécute le JS, mais Search Console comptait 9 pages indexées sur 96 le 25/12/2026, quand seule `/art` avait son texte dans le HTML.

`npm run build-only` écrit donc une page `dist/<route>.html` par route du sitemap (voir `scripts/prerender.ts` et [l'ADR 0001](adr/0001-prerender-head-only.md)) :

- Le `<head>` contient le titre, la description, la canonical et les balises og
- Le body contient le texte et les liens de la page. Vue le remplace au montage, sans hydratation
- `/contact` garde un body vide : un texte tapé dans le formulaire avant le montage serait perdu
- Les galeries mélangées au hasard sont écrites aussi, mais cachées jusqu'au montage

Pour les robots IA et les aperçus de liens, l'extension Prerender de Netlify sert la page une fois le JS exécuté ([l'ADR 0002](adr/0002-netlify-prerender-body.md)). Ils reçoivent ainsi le texte de `/contact` et les pages en anglais.

- Une nouvelle page doit être ajoutée dans `src/router/paths.ts` (sitemap + pré-rendu)
- Le build échoue si une page sort sans titre, canonical ou og:image

Pour vérifier le site en ligne :

```bash
# Image de partage
curl -s https://florianleux.fr/art | grep og:image

# Texte écrit au build
curl -s https://florianleux.fr/art | grep -o "<h1.*</h1>"

# Extension Prerender : /contact n'a de <h1> que si elle répond
curl -s -A "GPTBot/1.0" https://florianleux.fr/contact | grep -o "<h1.*</h1>"
```

### D'où vient le lastmod du sitemap ?
Du dernier commit sur les fichiers de la page : sa vue (`src/views/…`) et les médias de `public/` qu'elle affiche. Le code partagé (components, composables, `images.ts`) ne date aucune page. `scripts/prerender.ts` écrit `dist/sitemap.xml` (voir [l'ADR 0003](adr/0003-sitemap-lastmod-git.md)).

- Un build sur un dépôt git superficiel échoue : les dates seraient fausses
- Un média fixe d'un composant partagé (logo, placeholder) porte `data-no-lastmod`, sinon il date toutes les pages qui l'affichent
- En local, un fichier modifié pas encore commité date sa page à l'heure du build

### Dois-je créer un blog ?
**Optionnel.** Priorités :
1. Google Search Console (10x impact)
2. Backlinks Malt/LinkedIn/GitHub (8x)
3. Nouveau travaux réguliers (5x)
4. Blog technique (2x)

Un blog peut aider, mais ce n'est pas critique au début.

### Quand aurai-je des résultats ?
- **Indexation** : 1-2 semaines après soumission sitemap
- **Ranking nom** : Immédiat (#1 dès indexation)
- **Ranking local** : 1-3 mois pour positions stables
- **Trafic significatif** : 3-6 mois

Le SEO demande de la patience !

### Que faire pour toyso.fr ?
Quand tu l'auras, 2 options :
1. **Redirection 301** vers florianleux.fr/art (recommandé)
2. **Site séparé** focus art uniquement

La redirection concentre l'autorité SEO sur un seul domaine.

---

## 🎯 Checklist Déploiement

- [x] Build fonctionne
- [x] Sitemap généré
- [x] Robots.txt présent
- [x] sitemap.xml accessible en ligne
- [x] robots.txt accessible en ligne
- [x] Test responsive mobile (voir [l'audit](responsive-audit.md))
- [x] Google Search Console configuré
- [ ] URL Instagram vérifiée
- [ ] Sitemap soumis

Après déploiement :
- [ ] Backlinks GitHub/LinkedIn/Instagram
- [ ] Inscription Malt.fr
- [ ] Premier post sur LinkedIn avec lien
- [ ] Premier post Instagram avec lien

---

## 📞 Ressources

### Outils Gratuits
- [Google Search Console](https://search.google.com/search-console) - Indispensable
- [Google Analytics](https://analytics.google.com) - Tracking visiteurs
- [PageSpeed Insights](https://pagespeed.web.dev) - Performance
- [Schema Validator](https://validator.schema.org) - Valider structured data
- [Open Graph Checker](https://www.opengraph.xyz) - Tester partage social

### Plateformes Freelance
- [Malt.fr](https://malt.fr) - Priorité #1 en France
- [Comet.co](https://comet.co) - Tech freelancers
- [Codeur.com](https://codeur.com) - Tous secteurs

---

*Dernière mise à jour : Décembre 2026*

