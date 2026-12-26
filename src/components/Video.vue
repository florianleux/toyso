<template>
  <!-- Avant le placeholder : cachée et hors du flux, elle garde la position du placeholder.
       preload="none" et pas d'autoplay : rien ne se télécharge avant que la vidéo approche
       du viewport. src reste dans le HTML : le sitemap date la page par ses médias.
       Sans lecture auto, Safari iOS ne charge que les métadonnées : canplay n'arriverait pas.
       controls toujours là : une lecture auto en boucle doit pouvoir être mise en pause -->
  <video
    ref="videoRef"
    :style="isLoading ? LOADING_STYLE : undefined"
    @[loadEvent]="handleLoad"
    controls
    preload="none"
    loop
    muted
    playsinline
    :aria-label="alt"
    :src="reducedMotion ? `${src}#t=1` : src"
    :class="$props.class"
  />
  <img
    :src="`/placeholders/placeholder-${ratio}.webp`"
    v-bind="PLACEHOLDER_SIZES[ratio]"
    data-no-lastmod
    v-show="isLoading"
    :alt
    :class="$props.class"
    loading="lazy"
  />
</template>

<script setup lang="ts">
import { ref, onBeforeUnmount, onMounted } from 'vue'
import { LOADING_STYLE, PLACEHOLDER_SIZES, useMediaLoading } from '@/composables/useMediaLoading'
import { prefersReducedMotion } from '@/utils/reducedMotion'

interface Props {
  ratio: 'portrait' | 'landscape'
  class?: string
  src: string
  alt: string
  autoplay?: boolean
}

const props = withDefaults(defineProps<Props>(), {
  autoplay: true,
})

const { isLoading, handleLoad } = useMediaLoading()
// « Réduire les animations » : pas de lecture auto. #t=1 montre l'image à 1 s : la première est
// blanche pour mascotte-apparition, et Safari iOS n'affiche rien avant lecture sans #t
const reducedMotion = prefersReducedMotion()
const startsAlone = props.autoplay && !reducedMotion
const loadEvent = startsAlone ? 'canplay' : 'loadedmetadata'
const videoRef = ref<HTMLVideoElement>()
let observer: IntersectionObserver | undefined

onMounted(() => {
  const video = videoRef.value!
  // Lecture auto : la vidéo démarre en approchant du viewport. Sinon, seule une image se charge,
  // la lecture attend les contrôles
  observer = new IntersectionObserver(
    ([entry], obs) => {
      if (!entry?.isIntersecting) return
      obs.disconnect()
      if (!startsAlone) {
        video.preload = 'metadata'
        return
      }
      // Lecture auto refusée (mode économie d'énergie) : la vidéo se charge quand même,
      // sinon le placeholder resterait affiché
      video.play().catch(() => {
        video.preload = 'auto'
      })
    },
    { rootMargin: '200px' }
  )
  observer.observe(video)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  if (videoRef.value) {
    videoRef.value.pause()
    videoRef.value.src = ''
    videoRef.value.load()
  }
})
</script>
