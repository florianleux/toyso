import { ref } from 'vue'

// Média réel pendant son chargement : invisible et hors du flux, le placeholder tient sa place.
// Pas display: none, comme le ferait v-show : un média lazy en display: none ne croise jamais
// le viewport, donc ne se charge jamais. Sans top ni left, il reste à sa position statique.
// Taille nulle : sans parent positionné, w-full lui donnerait la largeur du viewport, décalée
// de la marge de la page, et la page déborderait à l'horizontale
export const LOADING_STYLE = {
  position: 'absolute',
  visibility: 'hidden',
  width: 0,
  height: 0,
} as const

// Taille des fichiers public/placeholders/placeholder-*.webp, en attributs width et height :
// le placeholder tient sa hauteur avant d'être téléchargé. Sans, la galerie fait 0 px au premier
// rendu, toutes ses images lazy sont dans le viewport et se chargent d'un coup
export const PLACEHOLDER_SIZES = {
  portrait: { width: 1668, height: 2388 },
  landscape: { width: 2388, height: 1668 },
} as const

export function useMediaLoading() {
  const isLoading = ref(true)

  function handleLoad() {
    isLoading.value = false
  }

  return { isLoading, handleLoad }
}
