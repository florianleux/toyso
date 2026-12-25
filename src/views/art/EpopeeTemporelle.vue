<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('epopee.kicker') }}</div>
    <div class="text-title mb-[5vw] text-highlight font-gasoek">Cyprien</div>
    <div class="text-subtitle text-right font-dm">{{ t('epopee.middle') }}</div>
    <h1 class="text-title text-right text-highlight font-gasoek">{{ t('epopee.heading') }}</h1>
    <div class="text-right text-body font-dm my-[2vw]">
      <RichText :text="t('epopee.episode')" :links="{ episode: EPISODE }" />
    </div>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-[1vw]">
      <div class="col-span-1 relative w-full aspect-[16/9]">
        <Image
          :src="ILLUSTRATION"
          sizes="(min-width: 768px) 50vw, 100vw"
          :alt="t('epopee.alt')"
          :ratio="`landscape`"
          class="absolute inset-0 w-full h-full object-cover"
        />
      </div>
      <div class="col-span-1 relative w-full aspect-[16/9]">
        <Video
          :src="`/epopee-temporelle/epopee-temporelle.mp4`"
          :alt="`L'épopée temporelle -- S02E06 -- Cyprien`"
          :ratio="`landscape`"
          :autoplay="false"
          class="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import RichText from '@/components/RichText.vue'
import Breadcrumb from '@/components/Breadcrumb.vue'
import Image from '@/components/Image.vue'
import Video from '@/components/Video.vue'

const ILLUSTRATION = '/epopee-temporelle/epopee-temporelle.webp'
const EPISODE = 'https://youtu.be/wRpCUd16FEU?list=PLBMP1TQgImqwEUXyyxDGTsgpPmSGi5v6w&t=364'

usePageMeta({
  title: t('epopee.metaTitle'),
  description: t('epopee.metaDescription'),
  keywords: t('epopee.metaKeywords'),
  image: ILLUSTRATION,
})
</script>
