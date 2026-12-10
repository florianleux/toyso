<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">j'ai conçu la mascotte de</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">La Table des Savoirs</h1>

    <p class="mb-[35px] text-body font-dm">
      J'ai conçu la mascotte de La Table des Savoirs, le
      <a
        href="https://latabledessavoirs.fr"
        target="_blank"
        rel="noopener noreferrer"
        class="text-marker cursor-pointer"
        >site de quiz</a
      >
      d'Emilien, champion historique des 12 Coups de midi devenu streamer. Le site est aussi décliné
      en émission mensuelle sur Twitch.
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
import { orderedRows } from '@/composables/useImageLayout'
import { coverImage, resolveArtworks } from '@/utils/collection'

// Ordre strict : positions, thèmes, recherches
const imageRows = orderedRows([
  ...resolveArtworks(LA_TABLE_DES_SAVOIRS_POSITIONS),
  ...resolveArtworks(LA_TABLE_DES_SAVOIRS_THEMES),
  ...resolveArtworks(LA_TABLE_DES_SAVOIRS_RECHERCHES),
])

usePageMeta({
  title: "La Table des Savoirs, mascotte du quiz d'Emilien",
  description:
    'Mascotte du site de quiz La Table des Savoirs, créée par Florian Leux (Toyso) pour Emilien, champion des 12 Coups de midi devenu streamer.',
  keywords:
    'la table des savoirs, latabledessavoirs, emilien, émilien 12 coups de midi, les 12 coups de midi, streamer, quiz, culture générale, mascotte, character design, florian leux, toyso',
  image: coverImage(LA_TABLE_DES_SAVOIRS_POSITIONS),
})
</script>
