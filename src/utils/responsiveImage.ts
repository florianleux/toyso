/**
 * Variantes réduites des images de public/, pour les afficher en vignette sans envoyer l'original HD.
 * Générées par scripts/resize-images.ts dans public/_sizes/ (non commité), listées dans
 * src/constants/image-widths.json (commité). L'original reste dans src : le sitemap date
 * les pages par leurs src (src/utils/prerender.ts), un fichier généré y serait « absent ».
 */

// 400 : grille sur ordinateur. 750 : mobile, et grille sur écran Retina. 900 : grands affichages
export const VARIANT_WIDTHS = [400, 750, 900]

export function variantPath(src: string, width: number): string {
  return `/_sizes/${width}${src}`
}

// widths : src/constants/image-widths.json, passé en paramètre pour que le script qui l'écrit
// n'importe pas l'ancien. Largeurs croissantes, la dernière est celle de l'original.
// Image absente : pas de variante, l'original seul
export function srcset(src: string, widths: Record<string, number[]>): string | undefined {
  return widths[src]
    ?.map((width, i, all) => `${i < all.length - 1 ? variantPath(src, width) : src} ${width}w`)
    .join(', ')
}
