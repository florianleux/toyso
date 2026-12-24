<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('lighthouse.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">Let's build a Lighthouse</h1>

    <p class="mb-[35px] text-body font-dm">
      <RichText
        :text="t('lighthouse.intro')"
        :links="{ blackmarket: 'https://blackmarket.florianleux.fr/' }"
      />
    </p>

    <p class="mb-[35px] text-right text-body font-dm">
      <RichText
        :text="t('lighthouse.votes')"
        :links="{ vote: 'https://pirate-crew.florianleux.fr/' }"
      />
    </p>

    <p class="mb-[35px] text-left text-body font-dm">{{ t('lighthouse.unique') }}</p>

    <p class="mb-[35px] text-right text-body font-dm">{{ t('lighthouse.event') }}</p>

    <ImageGallery :artworks="slides" />

    <div class="grid grid-cols-1 md:grid-cols-2 gap-[1vw] my-[1vw]">
      <div v-for="demo in demos" :key="demo.src" class="relative w-full aspect-[16/9]">
        <Video
          :src="demo.src"
          :alt="demo.alt"
          ratio="landscape"
          class="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>
    <ImageGallery :artworks="votes" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import RichText from '@/components/RichText.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import Video from '@/components/Video.vue'
import { LETS_BUILD_A_LIGHTHOUSE_SLIDES, LETS_BUILD_A_LIGHTHOUSE_VOTES } from '@/constants/images'
import { resolveArtworks, coverImage } from '@/utils/collection'

const slides = resolveArtworks(LETS_BUILD_A_LIGHTHOUSE_SLIDES)
const votes = resolveArtworks(LETS_BUILD_A_LIGHTHOUSE_VOTES)

// Démos en MP4 : les GIF d'origine pesaient 42 Mo, 7 fois plus
const demos = [
  {
    src: '/lets-build-a-lighthouse/lighthouse-anim-01.mp4',
    alt: t('lighthouse.demoAlt', { n: 1 }),
  },
  {
    src: '/lets-build-a-lighthouse/lighthouse-anim-02.mp4',
    alt: t('lighthouse.demoAlt', { n: 2 }),
  },
]

usePageMeta({
  title: t('lighthouse.metaTitle'),
  description: t('lighthouse.metaDescription'),
  image: coverImage(LETS_BUILD_A_LIGHTHOUSE_SLIDES),
})
</script>
