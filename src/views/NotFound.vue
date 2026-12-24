<template>
  <div class="mx-auto py-16 flex flex-col gap-[6vh]">
    <div>
      <div class="text-subtitle font-dm">{{ t('notFound.kicker') }}</div>
      <h1 class="text-title text-highlight font-gasoek">{{ t('notFound.heading') }}</h1>
    </div>

    <p class="text-left sm:text-center text-body font-dm">
      {{ t('notFound.body') }}
    </p>

    <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <router-link :to="{ name: 'home' }" class="text-marker cursor-pointer text-body font-dm">
        {{ t('notFound.home') }}
      </router-link>
      <span class="hidden sm:inline text-body font-dm">•</span>
      <router-link :to="{ name: 'art' }" class="text-marker cursor-pointer text-body font-dm">
        {{ t('notFound.art') }}
      </router-link>
      <span class="hidden sm:inline text-body font-dm">•</span>
      <router-link :to="{ name: 'dev' }" class="text-marker cursor-pointer text-body font-dm">
        {{ t('notFound.dev') }}
      </router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'

usePageMeta({
  title: t('notFound.metaTitle'),
  description: t('notFound.metaDescription'),
  noindex: true,
})
</script>
