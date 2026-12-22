import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { Artwork, ArtworkCollection } from '@/types/artwork'
import { detailPath, findArtwork, imageUrl, randomOtherRoute } from '@/utils/collection'
import { usePageMeta, type PageMeta } from '@/composables/usePageMeta'

/**
 * Page détail d'une œuvre : lookup par `:id`, lien vers une autre œuvre et méta SEO.
 * `meta` reçoit l'œuvre (ou undefined si introuvable) et rend les textes propres à la collection ;
 * l'image de partage est celle de l'œuvre, sauf si `meta` en donne une autre.
 */
export function useArtworkDetail(
  collection: ArtworkCollection,
  meta: (artwork: Artwork | undefined) => PageMeta
) {
  const route = useRoute()

  // Une œuvre sans page détail compte comme introuvable, même si on tape son URL
  const artwork = computed(() => {
    const found = findArtwork(collection, route.params.id)
    return found && detailPath(collection, found) ? found : undefined
  })

  const nextRoute = computed(() => randomOtherRoute(collection, route.params.id))

  usePageMeta(() => ({
    image: artwork.value && imageUrl(collection, artwork.value),
    ...meta(artwork.value),
  }))

  return { artwork, nextRoute }
}
