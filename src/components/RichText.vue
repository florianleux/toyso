<template>
  <template v-for="({ text, to }, i) in parts" :key="i">
    <template v-if="!to">{{ text }}</template>
    <a
      v-else-if="typeof to === 'string'"
      :href="to"
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="t('link.newTab', { label: text })"
      class="text-marker cursor-pointer"
      >{{ text }}</a
    >
    <router-link v-else :to="to" class="text-marker cursor-pointer">{{ text }}</router-link>
  </template>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { RouteLocationRaw } from 'vue-router'
import { t } from '@/i18n'

const props = defineProps<{
  // Texte traduit, avec ses liens écrits [libellé](cible)
  text: string
  // Cibles qui ne sont pas un nom de route : une chaîne est une URL externe
  links?: Record<string, RouteLocationRaw>
}>()

const parts = computed(() =>
  [...props.text.matchAll(/\[(.+?)\]\((.+?)\)|[^[]+/g)].map(([plain, label, target]) =>
    label && target
      ? { text: label, to: props.links?.[target] ?? { name: target } }
      : { text: plain, to: undefined }
  )
)
</script>
