<template>
  <Breadcrumb />
  <div class="mx-auto py-16 flex flex-col gap-[6vh]">
    <div>
      <div class="text-subtitle font-dm">{{ t('keynotes.kicker') }}</div>
      <h1 class="text-title text-highlight font-gasoek">{{ t('keynotes.heading') }}</h1>
    </div>
    <p class="text-left text-body font-dm">{{ t('keynotes.intro') }}</p>
    <p class="text-left sm:text-right text-body font-dm">
      <RichText :text="t('keynotes.onceUponATime')" />
    </p>
    <p class="text-left text-body font-dm">
      <RichText :text="t('keynotes.lighthouse')" />
    </p>
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import RichText from '@/components/RichText.vue'
import { ONCE_UPON_A_TIME_IN_FRONTEND } from '@/constants/images'
import { coverImage } from '@/utils/collection'
import Breadcrumb from '@/components/Breadcrumb.vue'

usePageMeta({
  title: t('keynotes.metaTitle'),
  description: t('keynotes.metaDescription'),
  image: coverImage(ONCE_UPON_A_TIME_IN_FRONTEND),
})
</script>
