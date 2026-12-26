<template>
  <div class="artwork-gallery" :class="{ 'is-hovering': isHovering, 'is-shuffled': order === 'shuffled' }">
    <div
      v-for="(row, rowIndex) in rows"
      :key="rowIndex"
      class="mb-[1vw] grid grid-cols-1 md:grid-cols-4 sm:grid-cols-2 gap-[1vw] items-center"
    >
      <component
        :is="artwork.to ? RouterLink : 'div'"
        v-for="({ artwork, span }, index) in row"
        :key="artwork.src"
        :to="artwork.to"
        :data-banner="artwork.banner"
        class="artwork-link"
        :class="{ 'sm:col-span-2': span === 2 }"
        @mouseenter="handleMouseEnter"
        @mouseleave="handleMouseLeave"
      >
        <Video
          v-if="artwork.video"
          :src="artwork.src"
          :alt="artwork.alt"
          :ratio="artwork.ratio"
          class="w-full h-auto object-cover"
        />
        <Image
          v-else
          :src="artwork.src"
          :alt="artwork.alt"
          :ratio="artwork.ratio"
          :lazy="!eagerRow || rowIndex > 0"
          :priority="eagerRow && rowIndex === 0 && index === 0"
          :sizes="SIZES[span]"
          class="w-full h-auto object-cover"
        />
      </component>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'
import Image from '@/components/Image.vue'
import Video from '@/components/Video.vue'
import type { ResolvedArtwork } from '@/types/artwork'
import { HOVER_DELAY_MS } from '@/constants/animations'
import { galleryRows, type GalleryOrder } from '@/utils/galleryRows'

const { artworks, order = 'alternate', aboveFold } = defineProps<{
  artworks: ResolvedArtwork[]
  order?: GalleryOrder
  // Première ligne visible à l'arrivée : ses images se chargent sans attendre
  aboveFold?: boolean
}>()

// Au build, la première ligne d'une galerie mélangée n'est pas celle que verra le visiteur : ses
// images ne doivent pas se télécharger depuis le HTML
const eagerRow = aboveFold && !(import.meta.env.SSR && order === 'shuffled')

// Une fois par montage, pas dans un computed : un nouveau mélange déplacerait les images
// sous les yeux du visiteur
const rows = galleryRows(artworks, order)

// Largeur des cases de la grille (1, 2 puis 4 colonnes), selon leur nombre de colonnes.
// Une case de 2 colonnes prend toute la ligne en 2 colonnes, la moitié en 4
const SIZES = {
  1: '(min-width: 768px) 25vw, (min-width: 640px) 50vw, 100vw',
  2: '(min-width: 768px) 50vw, 100vw',
}

const isHovering = ref(false)
const hoverTimeout = ref<number | null>(null)

const handleMouseEnter = () => {
  if (hoverTimeout.value) {
    clearTimeout(hoverTimeout.value)
  }

  hoverTimeout.value = window.setTimeout(() => {
    isHovering.value = true
  }, HOVER_DELAY_MS)
}

const handleMouseLeave = () => {
  if (hoverTimeout.value) {
    clearTimeout(hoverTimeout.value)
    hoverTimeout.value = null
  }

  isHovering.value = false
}

// Clean up timeout on component unmount to prevent memory leaks
onBeforeUnmount(() => {
  if (hoverTimeout.value) {
    clearTimeout(hoverTimeout.value)
    hoverTimeout.value = null
  }
})
</script>

<style scoped>
.artwork-link {
  position: relative;
  z-index: 2;
  /* 150 ms d'attente : traverser la galerie ou un espace entre deux images n'anime rien */
  transition:
    filter 500ms 150ms,
    transform 500ms ease-out 150ms;
}

.artwork-link:hover {
  filter: drop-shadow(0 5px 15px rgba(0, 0, 0, 0.5));
}

.artwork-link::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: var(--color-background);
  opacity: 0;
  transition: opacity 1000ms;
  pointer-events: none;
  z-index: 2;
}

/* Œuvre indisponible (data-banner) : image grisée, message au survol */
/* :deep : les img viennent du composant Image */
.artwork-link[data-banner] :deep(img) {
  filter: grayscale(0.5) opacity(0.85);
}

.artwork-link[data-banner]::before {
  content: attr(data-banner);
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  padding: 0.4em 0.9em;
  border-radius: 999px;
  background-color: rgb(0 0 0 / 0.7);
  color: #fff;
  font-family: var(--font-dm);
  font-size: clamp(14px, 1.4vw, 20px);
  white-space: nowrap;
  opacity: 0;
  transition: opacity 300ms;
  pointer-events: none;
  z-index: 3;
}

.artwork-link[data-banner]:hover::before {
  opacity: 1;
}

/* Écran tactile : pas de survol, le message reste affiché */
@media (hover: none) {
  .artwork-link[data-banner]::before {
    opacity: 1;
  }
}

.dark-mode .artwork-link::after {
  background-color: #000;
}

.artwork-gallery:has(.artwork-link:hover) .artwork-link {
  transform: scale(0.97);
}

.artwork-gallery:has(.artwork-link:hover) .artwork-link:hover {
  transform: scale(1);
}

.artwork-gallery.is-hovering:has(.artwork-link:hover) .artwork-link::after {
  opacity: 0.7;
}

.artwork-gallery.is-hovering:has(.artwork-link:hover) .artwork-link:hover::after {
  opacity: 0;
}
</style>
