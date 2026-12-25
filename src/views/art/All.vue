<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('all.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">{{ t('all.heading') }}</h1>
    <p class="mb-[35px] text-right text-body font-dm whitespace-pre-line">
      <RichText :text="t('all.body')" />
    </p>

    <ImageGallery above-fold :artworks="artworks" order="shuffled" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import RichText from '@/components/RichText.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import { ALL_COLLECTIONS, ILLUSTRATIONS } from '@/constants/images'
import { resolveArtworks, coverImage } from '@/utils/collection'

const artworks = ALL_COLLECTIONS.flatMap((c) => resolveArtworks(c))

// SEO
usePageMeta({
  title: t('all.metaTitle'),
  description: t('all.metaDescription'),
  keywords: t('all.metaKeywords'),
  image: coverImage(ILLUSTRATIONS),
})
</script>
