<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('isoPotager.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">Iso-Potager</h1>

    <p class="mb-[35px] text-body font-dm">
      <RichText
        :text="t('isoPotager.intro')"
        :links="{ game: 'https://potager.florianleux.fr/' }"
      />
    </p>

    <p class="mb-[35px] text-right text-body font-dm">{{ t('isoPotager.credits') }}</p>

    <Video
      src="/iso-potager/potager-construction.mp4"
      :alt="t('isoPotager.alt')"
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
import Video from '@/components/Video.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import { ISO_POTAGER_SCREENSHOTS } from '@/constants/images'
import { resolveArtworks } from '@/utils/collection'

const screenshots = resolveArtworks(ISO_POTAGER_SCREENSHOTS)

usePageMeta({
  title: t('isoPotager.metaTitle'),
  description: t('isoPotager.metaDescription'),
  image: '/iso-potager/potager-titre.webp',
})
</script>
