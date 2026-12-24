<template>
  <div>
    <Breadcrumb :custom-label="artwork?.title" />

    <div v-if="artwork">
      <div class="text-subtitle font-dm">{{ t('study.kicker') }}</div>
      <h1 class="text-title mb-[3vw] text-highlight font-gasoek lowercase">
        {{ artwork.title }}
      </h1>

      <div class="grid grid-cols-1 gap-[16px]" :key="artwork.fileName">
        <div>
          <Image
            class="w-full max-w-[1000px] mx-auto h-full object-cover"
            :src="`/studies/${artwork.fileName}.webp`"
            :alt="artworkAlt"
            :ratio="artwork.ratio"
          />
        </div>
      </div>
      <p class="text-body text-right font-dm mt-[3vh]">
        <RichText :text="t('study.more')" :links="{ next: nextRoute }" />
      </p>
    </div>

    <h1 v-else class="text-center text-subtitle font-dm mt-[5vw]">{{ t('study.notFound') }}</h1>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { STUDIES } from '@/constants/images'
import { altText } from '@/utils/collection'
import { useArtworkDetail } from '@/composables/useArtworkDetail'
import { t } from '@/i18n'
import RichText from '@/components/RichText.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import Image from '@/components/Image.vue'

const { artwork, nextRoute } = useArtworkDetail(STUDIES, (artwork) => ({
  title: artwork ? t('study.metaTitle', { title: artwork.title }) : t('study.metaTitleNotFound'),
  description: artwork
    ? t('study.metaDescription', { title: artwork.title })
    : t('study.metaDescriptionNotFound'),
  keywords: t('study.metaKeywords', { title: artwork?.title || t('study.metaTitleNotFound') }),
}))

const artworkAlt = computed(() => (artwork.value ? altText(STUDIES, artwork.value) : ''))
</script>
