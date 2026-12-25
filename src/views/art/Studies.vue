<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('studies.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">{{ t('studies.heading') }}</h1>
    <p class="mb-[35px] text-right text-body font-dm whitespace-pre-line">
      {{ t('studies.body') }}
    </p>

    <ImageGallery above-fold :artworks="artworks" order="shuffled" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import { STUDIES } from '@/constants/images'
import { resolveArtworks, coverImage } from '@/utils/collection'

const artworks = resolveArtworks(STUDIES, { links: true })

usePageMeta({
  title: t('studies.metaTitle'),
  description: t('studies.metaDescription'),
  keywords: t('studies.metaKeywords'),
  image: coverImage(STUDIES),
})
</script>
