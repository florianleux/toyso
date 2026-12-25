<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('sketchbooks.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">{{ t('sketchbooks.heading') }}</h1>

    <ImageGallery above-fold :artworks="artworks" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import { SKETCHBOOKS } from '@/constants/images'
import { pageUrls, resolveArtworks } from '@/utils/collection'

// Seuls les carnets avec des pages ont un lien : les autres, couverture seule, sont grisés et
// passent après (tri stable : l'ordre de images.ts est gardé dans chaque groupe)
const artworks = resolveArtworks(SKETCHBOOKS, { links: true })
  .map((carnet) =>
    carnet.to
      ? carnet
      : {
          ...carnet,
          banner: t('sketchbooks.soon'),
          alt: t('sketchbooks.soonAlt', { alt: carnet.alt }),
        }
  )
  .sort((a, b) => Number(!a.to) - Number(!b.to))

usePageMeta({
  title: t('sketchbooks.metaTitle'),
  description: t('sketchbooks.metaDescription'),
  keywords: t('sketchbooks.metaKeywords'),
  image: pageUrls(SKETCHBOOKS, SKETCHBOOKS.artworks[0]!)[0],
})
</script>
