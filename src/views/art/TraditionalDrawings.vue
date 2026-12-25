<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('traditional.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">{{ t('traditional.heading') }}</h1>
    <p class="mb-[35px] text-right text-body font-dm whitespace-pre-line">
      {{ t('traditional.body') }}
    </p>

    <ImageGallery above-fold :artworks="artworks" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import { TRADITIONAL_DRAWINGS } from '@/constants/images'
import { resolveArtworks, coverImage } from '@/utils/collection'

const artworks = resolveArtworks(TRADITIONAL_DRAWINGS)

usePageMeta({
  title: t('traditional.metaTitle'),
  description: t('traditional.metaDescription'),
  keywords: t('traditional.metaKeywords'),
  image: coverImage(TRADITIONAL_DRAWINGS),
})
</script>
