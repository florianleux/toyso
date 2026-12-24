<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('hauteTour.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">La Haute Tour</h1>

    <p class="mb-[35px] text-body font-dm">
      <RichText
        :text="t('hauteTour.intro')"
        :links="{ game: 'https://lahautetour.florianleux.fr/' }"
      />
    </p>

    <p class="mb-[35px] text-right text-body font-dm">{{ t('hauteTour.multiplayer') }}</p>

    <p class="mb-[35px] text-left text-body font-dm">{{ t('hauteTour.credits') }}</p>

    <Image
      :src="TITLE_IMAGE"
      :alt="t('hauteTour.alt')"
      ratio="landscape"
      class="w-full h-auto object-cover mb-[1vw]"
    />

    <ImageGallery :artworks="screenshots" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import RichText from '@/components/RichText.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import Image from '@/components/Image.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import { LA_HAUTE_TOUR_SCREENSHOTS } from '@/constants/images'
import { resolveArtworks } from '@/utils/collection'

const screenshots = resolveArtworks(LA_HAUTE_TOUR_SCREENSHOTS)

const TITLE_IMAGE = '/la-haute-tour/haute-tour-titre.webp'

usePageMeta({
  title: t('hauteTour.metaTitle'),
  description: t('hauteTour.metaDescription'),
  image: TITLE_IMAGE,
})
</script>
