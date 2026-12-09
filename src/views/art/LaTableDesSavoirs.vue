<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">j'ai conçu la mascotte de</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">La Table des Savoirs</h1>

    <p class="mb-[35px] text-body font-dm">
      La
      <a href="https://latabledessavoirs.fr" target="_blank" class="text-marker cursor-pointer"
        >plateforme de quiz</a
      >
      du streamer Emilien.
    </p>

    <p class="mb-[35px] text-right text-body font-dm">
      Et ses déclinaisons par thèmes de culture générale.
    </p>

    <h2 class="text-subtitle font-dm mb-[2vw]">les thèmes</h2>
    <ImageGallery :image-rows="themeRows" />

    <h2 class="text-subtitle text-right font-dm my-[2vw]">les positions</h2>
    <ImageGallery :image-rows="positionRows" />

    <h2 class="text-subtitle font-dm my-[2vw]">les recherches</h2>
    <ImageGallery :image-rows="rechercheRows" />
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
import { useImageLayout } from '@/composables/useImageLayout'
import { coverImage, resolveArtworks } from '@/utils/collection'

const { imageRows: themeRows } = useImageLayout(resolveArtworks(LA_TABLE_DES_SAVOIRS_THEMES))
const { imageRows: positionRows } = useImageLayout(resolveArtworks(LA_TABLE_DES_SAVOIRS_POSITIONS))
const { imageRows: rechercheRows } = useImageLayout(
  resolveArtworks(LA_TABLE_DES_SAVOIRS_RECHERCHES)
)

usePageMeta({
  title: 'La Table des Savoirs, mascotte pour Emilien',
  description:
    'Mascotte conçue par Florian Leux (Toyso) pour La Table des Savoirs, la plateforme de quiz du streamer Emilien, et ses déclinaisons par thèmes de culture générale.',
  keywords:
    'mascotte, character design, la table des savoirs, quiz, culture générale, emilien, florian leux, toyso',
  image: coverImage(LA_TABLE_DES_SAVOIRS_THEMES),
})
</script>
