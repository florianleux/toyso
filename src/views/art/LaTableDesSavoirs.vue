<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">j'ai conçu la mascotte de</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">La Table des Savoirs</h1>

    <p class="mb-[35px] text-body font-dm">
      J'ai conçu la mascotte de La Table des Savoirs, la
      <a
        href="https://latabledessavoirs.fr"
        target="_blank"
        rel="noopener noreferrer"
        class="text-marker cursor-pointer"
        >plateforme de quiz</a
      >
      d'Emilien, champion historique des 12 Coups de midi devenu streamer, puis je l'ai déclinée
      pour chaque thème de culture générale, et même pour Noël.
    </p>

    <ImageGallery :image-rows="imageRows" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import {
  LA_TABLE_DES_SAVOIRS_POSITIONS,
  LA_TABLE_DES_SAVOIRS_RECHERCHES,
  LA_TABLE_DES_SAVOIRS_THEMES,
} from '@/constants/images'
import type { ImageRow } from '@/composables/useImageLayout'
import { coverImage, resolveArtworks } from '@/utils/collection'
import type { ResolvedArtwork } from '@/types/artwork'

// Ordre strict (positions, thèmes, recherches) sans trou entre les groupes : useImageLayout
// alterne portraits et paysages et casserait cet ordre. Lignes de 4 colonnes remplies dans
// l'ordre, un portrait prend 1 colonne, un paysage 2.
const artworks = [
  ...resolveArtworks(LA_TABLE_DES_SAVOIRS_POSITIONS),
  ...resolveArtworks(LA_TABLE_DES_SAVOIRS_THEMES),
  ...resolveArtworks(LA_TABLE_DES_SAVOIRS_RECHERCHES),
]
const imageRows: ImageRow<ResolvedArtwork>[] = []
let width = 4
for (const artwork of artworks) {
  const span = artwork.ratio === 'landscape' ? 2 : 1
  if (width + span > 4) {
    imageRows.push({ type: 'landscape', items: [] })
    width = 0
  }
  const row = imageRows[imageRows.length - 1] as Extract<
    ImageRow<ResolvedArtwork>,
    { type: 'landscape' }
  >
  row.items.push(
    span === 2 ? { type: 'landscape', image: artwork } : { type: 'portrait', images: [artwork] }
  )
  width += span
}

usePageMeta({
  title: "La Table des Savoirs, mascotte du quiz d'Emilien",
  description:
    'Mascotte du site de quiz La Table des Savoirs, créée par Florian Leux (Toyso) pour Emilien, champion des 12 Coups de midi devenu streamer.',
  keywords:
    'la table des savoirs, latabledessavoirs, emilien, émilien 12 coups de midi, les 12 coups de midi, streamer, quiz, culture générale, mascotte, character design, florian leux, toyso',
  image: coverImage(LA_TABLE_DES_SAVOIRS_POSITIONS),
})
</script>
