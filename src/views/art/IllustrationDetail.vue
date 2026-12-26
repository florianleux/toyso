<template>
  <div>
    <Breadcrumb :custom-label="artwork?.title" />

    <div v-if="artwork">
      <div class="text-subtitle font-dm">{{ t('illustration.kicker') }}</div>
      <h1 class="text-title mb-[5vw] text-highlight font-gasoek lowercase">
        {{ artwork.title }}
      </h1>

      <div
        class="grid grid-cols-1 lg:grid-cols-4 md:grid-cols-2 gap-[16px]"
        :key="artwork.fileName"
      >
        <div>
          <Image
            :sizes="SIZES"
            class="w-full h-full object-cover"
            :src="`/sketches/${artwork.fileName}.webp`"
            :alt="t('alt.sketch', { description })"
            :ratio="artwork.ratio"
          />
        </div>

        <div>
          <Image
            :sizes="SIZES"
            class="w-full h-full object-cover"
            :src="`/inkings/${artwork.fileName}.webp`"
            :alt="t('alt.inking', { description })"
            :ratio="artwork.ratio"
          />
        </div>
        <div>
          <Image
            :sizes="SIZES"
            class="w-full h-full object-cover"
            :src="`/illustrations/${artwork.fileName}.webp`"
            :alt="description"
            :ratio="artwork.ratio"
          />
        </div>
        <div>
          <Video
            class="w-full h-full object-cover"
            :src="`/timelapses/${artwork.fileName}.mp4`"
            :alt="t('alt.timelapse', { description })"
            :ratio="artwork.ratio"
            autoplay
            loop
            muted
          />
        </div>
      </div>
      <p class="text-body text-right font-dm mt-[5vw]">
        <RichText :text="t('illustration.more')" :links="{ next: nextRoute }" />
      </p>
    </div>

    <h1 v-else class="text-center text-subtitle font-dm mt-[5vw]">{{
      t('illustration.notFound')
    }}</h1>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ILLUSTRATIONS } from '@/constants/images'
import { altText } from '@/utils/collection'
import { useArtworkDetail } from '@/composables/useArtworkDetail'
import { t } from '@/i18n'
import RichText from '@/components/RichText.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import Image from '@/components/Image.vue'
import Video from '@/components/Video.vue'

// Largeur des cases de la grille : 1, 2 puis 4 colonnes
const SIZES = '(min-width: 1024px) 25vw, (min-width: 768px) 50vw, 100vw'

const { artwork, nextRoute } = useArtworkDetail(ILLUSTRATIONS, (artwork) => ({
  title: artwork
    ? t('illustration.metaTitle', { title: artwork.title })
    : t('illustration.metaTitleNotFound'),
  description: artwork
    ? t('illustration.metaDescription', { title: artwork.title })
    : t('illustration.metaDescriptionNotFound'),
  keywords: t('illustration.metaKeywords', {
    title: artwork?.title || t('illustration.metaTitleNotFound'),
  }),
}))

// Chaque étape décrit la même image : son nom les distingue
const description = computed(() => (artwork.value ? altText(artwork.value) : ''))
</script>
