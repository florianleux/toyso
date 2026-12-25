<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('characters.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">{{ t('characters.heading') }}</h1>
    <p class="mb-[35px] text-right text-body font-dm whitespace-pre-line">
      {{ t('characters.body') }}
    </p>

    <ImageGallery above-fold :artworks="artworks" order="shuffled" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import { CHARACTERS } from '@/constants/images'
import { resolveArtworks, coverImage } from '@/utils/collection'

const artworks = resolveArtworks(CHARACTERS, { links: true })

usePageMeta({
  title: t('characters.metaTitle'),
  description: t('characters.metaDescription'),
  keywords: t('characters.metaKeywords'),
  image: coverImage(CHARACTERS),
})
</script>
