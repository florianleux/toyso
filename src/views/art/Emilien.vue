<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('emilien.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">Emilien</h1>

    <p class="mb-[20px] text-body font-dm">
      <RichText
        :text="t('emilien.channels')"
        :links="{ twitch: 'https://www.twitch.tv/emilien' }"
      />
    </p>
    <p class="mb-[35px] text-left sm:text-right text-body font-dm">
      <RichText :text="t('emilien.mascot')" />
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
import { EMILIEN } from '@/constants/images'
import { coverImage, resolveArtworks } from '@/utils/collection'

const artworks = resolveArtworks(EMILIEN)

usePageMeta({
  title: t('emilien.metaTitle'),
  description: t('emilien.metaDescription'),
  keywords: t('emilien.metaKeywords'),
  image: coverImage(EMILIEN),
})
</script>
