<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('onceUponATime.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">Once upon a time in frontend</h1>

    <p class="mb-[35px] text-body font-dm">{{ t('onceUponATime.intro') }}</p>

    <p class="mb-[35px] text-right text-body font-dm">{{ t('onceUponATime.story') }}</p>

    <p class="mb-[35px] text-left text-body font-dm">{{ t('onceUponATime.event') }}</p>

    <ImageGallery :artworks="artworks" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import { ONCE_UPON_A_TIME_IN_FRONTEND } from '@/constants/images'
import { resolveArtworks, coverImage } from '@/utils/collection'

const artworks = resolveArtworks(ONCE_UPON_A_TIME_IN_FRONTEND)

usePageMeta({
  title: t('onceUponATime.metaTitle'),
  description: t('onceUponATime.metaDescription'),
  image: coverImage(ONCE_UPON_A_TIME_IN_FRONTEND),
})
</script>
