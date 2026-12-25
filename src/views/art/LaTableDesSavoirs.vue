<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('tableDesSavoirs.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">La Table des Savoirs</h1>

    <p class="mb-[35px] text-body font-dm">
      <RichText
        :text="t('tableDesSavoirs.body')"
        :links="{ site: 'https://latabledessavoirs.fr' }"
      />
    </p>

    <ImageGallery above-fold :artworks="artworks" order="given" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import RichText from '@/components/RichText.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import {
  LA_TABLE_DES_SAVOIRS_POSITIONS,
  LA_TABLE_DES_SAVOIRS_RECHERCHES,
  LA_TABLE_DES_SAVOIRS_THEMES,
} from '@/constants/images'
import { coverImage, resolveArtworks } from '@/utils/collection'

// Ordre strict : positions, thèmes, recherches
const artworks = [
  ...resolveArtworks(LA_TABLE_DES_SAVOIRS_POSITIONS),
  ...resolveArtworks(LA_TABLE_DES_SAVOIRS_THEMES),
  ...resolveArtworks(LA_TABLE_DES_SAVOIRS_RECHERCHES),
]

usePageMeta({
  title: t('tableDesSavoirs.metaTitle'),
  description: t('tableDesSavoirs.metaDescription'),
  keywords: t('tableDesSavoirs.metaKeywords'),
  image: coverImage(LA_TABLE_DES_SAVOIRS_POSITIONS),
})
</script>
