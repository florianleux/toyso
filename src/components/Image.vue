<template>
  <!-- Avant le placeholder : caché et hors du flux, il garde la position du placeholder.
       srcset et sizes avant src : posé en premier, src lancerait le téléchargement de l'original -->
  <img
    :srcset="srcset(src, IMAGE_WIDTHS)"
    :sizes
    :loading="lazy ? 'lazy' : undefined"
    :decoding="lazy ? 'async' : undefined"
    :fetchpriority="priority ? 'high' : undefined"
    :style="isLoading ? LOADING_STYLE : undefined"
    @load="handleLoad"
    :alt
    :src
    :class="$props.class"
  />
  <img
    :src="`/placeholders/placeholder-${ratio}.webp`"
    v-bind="PLACEHOLDER_SIZES[ratio]"
    data-no-lastmod
    v-show="isLoading"
    :alt
    :class="$props.class"
  />
</template>

<script setup lang="ts">
import { LOADING_STYLE, PLACEHOLDER_SIZES, useMediaLoading } from '@/composables/useMediaLoading'
import IMAGE_WIDTHS from '@/constants/image-widths.json'
import { srcset } from '@/utils/responsiveImage'

defineProps<{
  ratio: 'portrait' | 'landscape'
  class?: string
  src: string
  alt: string
  // Image sous la ligne de flottaison (galeries) : chargée en approchant du viewport
  lazy?: boolean
  // Plus grande image visible à l'arrivée : téléchargée avant les autres
  priority?: boolean
  // Largeur affichée, pour choisir entre les variantes et l'original. Sans : 100vw
  sizes?: string
}>()

const { isLoading, handleLoad } = useMediaLoading()
</script>
