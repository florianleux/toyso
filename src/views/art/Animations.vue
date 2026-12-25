<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('animations.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">{{ t('animations.heading') }}</h1>
    <p class="mb-[35px] text-right text-body font-dm whitespace-pre-line">
      {{ t('animations.body') }}
    </p>

    <ImageGallery above-fold :artworks="artworks" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import { ANIMATIONS } from '@/constants/images'
import { resolveArtworks, coverImage } from '@/utils/collection'

const artworks = resolveArtworks(ANIMATIONS)

usePageMeta({
  title: t('animations.metaTitle'),
  description: t('animations.metaDescription'),
  keywords: t('animations.metaKeywords'),
  image: coverImage(ANIMATIONS),
})
</script>
