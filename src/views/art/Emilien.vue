<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">j'ai créé les visuels du streamer</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">Emilien</h1>

    <p class="mb-[20px] text-body font-dm">
      J'ai réalisé les visuels des chaînes YouTube et
      <a
        href="https://www.twitch.tv/emilien"
        target="_blank"
        rel="noopener noreferrer"
        class="text-marker cursor-pointer"
        >Twitch</a
      >
      d'Emilien, champion historique des 12 Coups de midi devenu streamer.
    </p>
    <p class="mb-[35px] text-left sm:text-right text-body font-dm">
      J'ai aussi conçu la mascotte de
      <router-link :to="{ name: 'la-table-des-savoirs' }" class="text-marker cursor-pointer"
        >La Table des Savoirs</router-link
      >, son site de quiz décliné en émission mensuelle sur Twitch.
    </p>

    <ImageGallery :image-rows="imageRows" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import { EMILIEN } from '@/constants/images'
import { orderedRows } from '@/composables/useImageLayout'
import { coverImage, resolveArtworks } from '@/utils/collection'

const imageRows = orderedRows(resolveArtworks(EMILIEN))

usePageMeta({
  title: "Vignettes YouTube et écrans Twitch d'Emilien",
  description:
    "Direction artistique, vignettes YouTube et écrans d'attente Twitch créés par Florian Leux (Toyso) pour Emilien, champion des 12 Coups de midi devenu streamer.",
  keywords:
    "emilien, émilien 12 coups de midi, streamer, twitch, youtube, vignette youtube, miniature youtube, écran d'attente twitch, direction artistique, la table des savoirs, zevent, florian leux, toyso",
  image: coverImage(EMILIEN),
})
</script>
