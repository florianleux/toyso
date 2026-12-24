<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('ahoy.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">Ahoy!</h1>

    <p class="mb-[35px] text-body font-dm">
      <RichText :text="t('ahoy.intro')" :links="{ game: 'https://ahoy.florianleux.fr/' }" />
    </p>

    <p class="mb-[35px] text-right text-body font-dm">{{ t('ahoy.opponents') }}</p>

    <p class="mb-[35px] text-left text-body font-dm">{{ t('ahoy.credits') }}</p>

    <Image
      :src="TITLE_IMAGE"
      :alt="t('ahoy.alt')"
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
import { AHOY_SCREENSHOTS } from '@/constants/images'
import { resolveArtworks } from '@/utils/collection'

const screenshots = resolveArtworks(AHOY_SCREENSHOTS)

const TITLE_IMAGE = '/ahoy/ahoy-accueil.webp'

usePageMeta({
  title: t('ahoy.metaTitle'),
  description: t('ahoy.metaDescription'),
  image: TITLE_IMAGE,
})
</script>
