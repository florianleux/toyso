# 0004 — Version anglaise avec ?lang=en et un cookie

Date : 2026-12-24 · Statut : accepté · Complète : [0001](0001-prerender-head-only.md), [0002](0002-netlify-prerender-body.md)

## Contexte

Le site n'existait qu'en français. Il faut une version anglaise, ouverte par une query ou un bouton du header, et affichée d'office aux visiteurs hors des pays francophones. Googlebot visite depuis les États-Unis : une détection par pays qui le concerne remplacerait les pages françaises par l'anglais dans l'index.

## Décision

- **Choix de la langue** : le script en ligne d'`index.html` lit `?lang=`, puis le cookie `lang`, sinon prend le français. Il pose `<html lang>`, que lit `src/i18n.ts`. La fonction edge garde `?lang=` un an dans le cookie : Safari efface au bout de 7 jours un cookie écrit en JS.
- **Bouton** : un disque au drapeau de l'autre langue, lien vers `?lang=en` ou `?lang=fr`. La page se recharge, donc la langue ne change jamais en cours de route et `t()` marche aussi hors des composants.
- **Pays** : `netlify/edge-functions/lang.ts` pose un cookie de session `lang=en` hors des pays francophones (Canada : le Québec compte comme francophone). Elle ne pose de cookie qu'aux user-agents que Netlify classe `browser`, donc pas aux robots. Si elle plante, la page s'affiche sans détection (`onError: 'bypass'`).
- **Textes** : vue-i18n, dans `src/locales/fr.ts` et `en.ts`. `en` a le type de `fr` : une clé oubliée fait échouer le type-check. `RichText.vue` rend les liens écrits `[libellé](cible)`. Les titres d'œuvres sont traduits dans `images.ts` avec `tr(fr, en)`.
- **SEO** : la canonical anglaise est l'URL avec `?lang=en`. La fonction edge l'écrit dans le HTML servi, pour les robots aussi : Google déconseille de changer en JS la canonical du HTML d'origine. Chaque page liste ses deux versions en hreflang, `x-default` pointe vers l'anglais.

## Alternatives écartées

- **Redirection vers `?lang=en`** : un aller-retour de plus à la première visite, et la query à recopier sur tous les liens internes.
- **Pages anglaises pré-rendues au build** : 105 fichiers de plus et une réécriture d'URL. L'extension Prerender rend déjà `?lang=en` pour les robots qui n'exécutent pas le JS.
- **Langue du navigateur** : la demande porte sur le pays.

## Conséquences

- Le HTML brut de `?lang=en`, canonical mise à part, est en français jusqu'au chargement du JS. Sur `/art`, dont le body est écrit au build, `style.css` cache ce body aux visiteurs en anglais.
- Un francophone à l'étranger voit l'anglais à sa première visite, jusqu'à ce qu'il clique sur « fr ».
- La détection et le cookie ne marchent que sur Netlify. En local, utiliser `?lang=en` : la langue tient jusqu'au rechargement d'une page sans cette query.
- Le navigateur du prérendu Netlify ignore le cookie (`navigator.webdriver`) : gardé d'une capture à l'autre, il ferait servir l'anglais sur une URL française.
- Changer de langue recharge la page. Le formulaire de contact garde son brouillon dans `sessionStorage`.
- Après un déploiement, vérifier que les robots reçoivent la bonne langue : `curl -s -A "GPTBot/1.0" https://florianleux.fr/art | grep -o "<html[^>]*>"` doit donner `lang="fr"`, et avec `?lang=en`, `lang="en"`. Avec `-A "Googlebot"`, la canonical de `/art?lang=en` doit finir par `?lang=en`.
