<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('illustrations.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">{{ t('illustrations.heading') }}</h1>
    <p class="mb-[35px] text-right text-body font-dm whitespace-pre-line">
      {{ t('illustrations.body') }}
    </p>

    <ImageGallery above-fold :artworks="artworks" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import { ILLUSTRATIONS } from '@/constants/images'
import { resolveArtworks, coverImage } from '@/utils/collection'

const artworks = resolveArtworks(ILLUSTRATIONS, { links: true })

usePageMeta({
  title: t('illustrations.metaTitle'),
  description: t('illustrations.metaDescription'),
  keywords: t('illustrations.metaKeywords'),
  image: coverImage(ILLUSTRATIONS),
})
</script>
