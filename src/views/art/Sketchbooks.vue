<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">j'aime remplir des</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">carnets</h1>

    <ImageGallery :image-rows="imageRows" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import { SKETCHBOOKS } from '@/constants/images'
import { useImageLayout } from '@/composables/useImageLayout'
import { pageUrls, resolveArtworks } from '@/utils/collection'

// Seuls les carnets avec des pages ont un lien : les autres, couverture seule, sont grisés et
// passent après (tri stable : l'ordre de images.ts est gardé dans chaque groupe)
const { imageRows } = useImageLayout(
  resolveArtworks(SKETCHBOOKS, { links: true })
    .map((carnet) =>
      carnet.to
        ? carnet
        : { ...carnet, banner: 'Bientôt disponible', alt: `${carnet.alt} (bientôt disponible)` }
    )
    .sort((a, b) => Number(!a.to) - Number(!b.to))
)

usePageMeta({
  title: 'Carnets de croquis',
  description: 'Carnets de croquis de Florian Leux (Toyso), à feuilleter page par page.',
  keywords: 'carnets de croquis, sketchbook, croquis, dessin, florian leux, toyso',
  // Partage : la couverture seule du premier carnet, pas celle de la grille et son grand cadre
  image: pageUrls(SKETCHBOOKS, SKETCHBOOKS.artworks[0]!)[0],
})
</script>
