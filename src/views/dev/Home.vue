<template>
  <div class="mx-auto py-16 flex flex-col gap-[6vh]">
    <div>
      <div class="text-subtitle font-dm">{{ t('dev.kicker') }}</div>
      <h1 class="text-title text-highlight font-gasoek">{{ t('dev.heading') }}</h1>
    </div>
    <p class="text-left text-body font-dm">
      <RichText
        :text="t('dev.job')"
        :links="{
          linkedin: 'https://www.linkedin.com/in/florian-leux-255b9384/',
          github: 'https://github.com/florianleux',
        }"
      />
    </p>
    <p class="text-left sm:text-right text-body font-dm">
      <RichText :text="t('dev.stack')" />
    </p>
    <p class="text-left text-body font-dm">
      <RichText :text="t('dev.games')" />
    </p>
    <p class="text-left sm:text-right text-body font-dm">
      <RichText :text="t('dev.app')" />
    </p>
    <p class="text-left text-body font-dm">
      <RichText :text="t('dev.talks')" />
    </p>
    <p class="text-center text-subtitle font-dm whitespace-pre-line">
      <RichText :text="t('dev.cta')" />
    </p>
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
  title: t('dev.metaTitle'),
  description: t('dev.metaDescription'),
  keywords: t('dev.metaKeywords'),
})
</script>
