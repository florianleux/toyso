/**
 * Variantes réduites des images de public/, pour les afficher en vignette sans envoyer l'original HD.
 * Générées par scripts/resize-images.ts dans public/_sizes/ (non commité), listées dans
 * src/constants/image-widths.json (commité). L'original reste dans src : le sitemap date
 * les pages par leurs src (src/utils/prerender.ts), un fichier généré y serait « absent ».
 */

export const VARIANT_WIDTH = 900

export function variantPath(src: string): string {
  return `/_sizes/${VARIANT_WIDTH}${src}`
}

// widths : src/constants/image-widths.json, passé en paramètre pour que le script qui l'écrit
// n'importe pas l'ancien. Image absente : pas de variante, l'original seul
export function srcset(src: string, widths: Record<string, number>): string | undefined {
  const width = widths[src]
  return width ? `${variantPath(src)} ${VARIANT_WIDTH}w, ${src} ${width}w` : undefined
}
