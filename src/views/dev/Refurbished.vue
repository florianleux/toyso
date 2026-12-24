<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">{{ t('refurbished.kicker') }}</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">Refurbished!</h1>

    <p class="mb-[35px] text-body font-dm">
      <RichText :text="t('refurbished.intro')" :links="{ game: 'https://refurbished.amat.io/' }" />
    </p>

    <p class="mb-[35px] text-right text-body font-dm">
      <RichText
        :text="t('refurbished.team')"
        :links="{ guillaume: 'https://github.com/GuillaumeAmat' }"
      />
    </p>

    <p class="mb-[35px] text-left text-body font-dm">{{ t('refurbished.credits') }}</p>

    <Video
      src="/refurbished/refurbished-gameplay.mp4"
      :alt="t('refurbished.alt')"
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
import { REFURBISHED_SCREENSHOTS } from '@/constants/images'
import { resolveArtworks } from '@/utils/collection'

const screenshots = resolveArtworks(REFURBISHED_SCREENSHOTS)

const META_IMAGE = '/refurbished/refurbished-reparation.webp'

usePageMeta({
  title: t('refurbished.metaTitle'),
  description: t('refurbished.metaDescription'),
  image: META_IMAGE,
})
</script>
