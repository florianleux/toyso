<template>
  <div>
    <Breadcrumb :custom-label="artwork?.title" />

    <div v-if="artwork">
      <div class="text-subtitle font-dm">{{ t('character.kicker') }}</div>
      <h1 class="text-title mb-[3vw] text-highlight font-gasoek lowercase">
        {{ artwork.title }}
      </h1>

      <div class="grid grid-cols-1 gap-[16px]" :key="artwork.fileName">
        <div>
          <Image
            class="max-w-[min(100%,1000px)] max-h-[85vh] mx-auto"
            :src="`/characters/${artwork.fileName}.webp`"
            :alt="artworkAlt"
            :ratio="artwork.ratio"
          />
        </div>
      </div>
      <p class="text-body text-right font-dm mt-[3vw]">
        <RichText :text="t('character.more')" :links="{ next: nextRoute }" />
      </p>
    </div>

    <h1 v-else class="text-center text-subtitle font-dm mt-[5vw]">{{ t('character.notFound') }}</h1>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CHARACTERS } from '@/constants/images'
import { altText } from '@/utils/collection'
import { useArtworkDetail } from '@/composables/useArtworkDetail'
import { t } from '@/i18n'
import RichText from '@/components/RichText.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import Image from '@/components/Image.vue'

const { artwork, nextRoute } = useArtworkDetail(CHARACTERS, (artwork) => ({
  title: artwork
    ? t('character.metaTitle', { title: artwork.title })
    : t('character.metaTitleNotFound'),
  description: artwork
    ? t('character.metaDescription', { title: artwork.title })
    : t('character.metaDescriptionNotFound'),
  keywords: t('character.metaKeywords', {
    title: artwork?.title || t('character.metaTitleNotFound'),
  }),
}))

const artworkAlt = computed(() => (artwork.value ? altText(CHARACTERS, artwork.value) : ''))
</script>
