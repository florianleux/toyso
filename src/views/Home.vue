<template>
  <div class="w-full flex items-center justify-center py-16">
    <div class="grid grid-cols-12 sm:gap-8 items-center w-full mx-auto">
      <div class="col-span-12 text-center md:text-left flex flex-col gap-[6vh]">
        <div>
          <div class="text-subtitle font-dm">{{ t('home.hello') }}</div>
          <h1 class="text-title text-center md:text-left text-highlight font-gasoek">
            florian leux
          </h1>
        </div>

        <div>
          <div class="text-subtitle font-dm text-center md:text-right">{{ t('home.alias') }}</div>

          <div class="text-title text-center md:text-right font-gasoek text-highlight"> toyso </div>
        </div>

        <p class="text-subtitle text-center font-dm">
          <RichText :text="t('home.jobs')" />
        </p>

        <p class="text-body text-center font-dm whitespace-pre-line">
          <RichText :text="t('home.cta')" />
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import RichText from '@/components/RichText.vue'
import { usePersonSchema } from '@/composables/useStructuredData'

// Add structured data for SEO
usePersonSchema()

usePageMeta({
  title: t('home.metaTitle'),
  description: t('home.metaDescription'),
  keywords: t('home.metaKeywords'),
})
</script>
