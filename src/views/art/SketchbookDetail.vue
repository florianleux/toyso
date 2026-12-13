<template>
  <div>
    <Breadcrumb :custom-label="label" />

    <div v-if="artwork?.pages">
      <div class="text-subtitle font-dm">feuilletez le</div>
      <h1 class="text-title mb-[3vw] text-highlight font-gasoek lowercase">{{ label }}</h1>

      <p class="text-body text-right font-dm mb-[3vh]">
        Cliquez sur le bord d'une page pour la tourner
      </p>

      <!-- Le livre s'ajuste dans ce cadre en gardant les proportions des pages.
           z-2 : au-dessus du calque du mode sombre, comme les img (style.css).
           drop-shadow : suit la forme du livre (pas le cadre), pour voir les bords des pages blanches.
           zinejs tourne la page sur n'importe quel bouton : seul le clic gauche lui parvient.
           outline-none : zinejs rend le cadre focusable, sans contour de focus autour -->
      <div
        ref="book"
        class="relative z-2 w-full h-[85vh] drop-shadow-[0_4px_14px_rgb(0_0_0/0.3)] outline-none"
        @pointerdown.capture="onlyPrimaryButton"
        @pointerup.capture="onlyPrimaryButton"
      />
      <p class="text-body text-right font-dm mt-[3vh]">
        <!-- Un seul carnet feuilletable : pas d'« autre carnet », le tirage retomberait sur lui -->
        <template v-if="nextRoute.params.id !== artwork.fileName">
          Feuilletez
          <router-link :to="nextRoute" class="text-marker cursor-pointer">
            un autre carnet
          </router-link>
          ou revenez
        </template>
        <template v-else>Revenez</template>
        à la liste des
        <router-link :to="{ name: 'sketchbooks' }" class="text-marker cursor-pointer">
          carnets
        </router-link>
      </p>
      <!-- Pré-rendu seulement (jamais dans le navigateur) : liste les pages pour que le sitemap
           date la route par elles -->
      <template v-if="IS_SSR">
        <img v-for="src in pages" :key="src" :src alt="" />
      </template>
    </div>

    <h1 v-else class="text-center text-subtitle font-dm mt-[5vw]">Carnet non trouvé</h1>
  </div>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, useTemplateRef, watch } from 'vue'
import type { Zine } from '@zinejs/core'
import { SKETCHBOOKS } from '@/constants/images'
import { pageUrls } from '@/utils/collection'
import { useArtworkDetail } from '@/composables/useArtworkDetail'
import Breadcrumb from '@/components/Breadcrumb.vue'

const { artwork, nextRoute } = useArtworkDetail(SKETCHBOOKS, (artwork) => ({
  title: artwork ? `Carnet de croquis n°${artwork.fileName}` : 'Carnet de croquis',
  description: 'Carnet de croquis feuilleté page par page, par Florian Leux (Toyso).',
  keywords: 'carnet de croquis, sketchbook, dessin, florian leux, toyso',
  // Partage : la couverture seule (0.webp), pas celle de la grille, centrée dans un grand cadre
  image: artwork && pageUrls(SKETCHBOOKS, artwork)[0],
}))

const IS_SSR = import.meta.env.SSR

const pages = computed(() => (artwork.value ? pageUrls(SKETCHBOOKS, artwork.value) : []))

const label = computed(() =>
  artwork.value ? artwork.value.title || `Carnet n°${artwork.value.fileName}` : 'Carnet'
)

const book = useTemplateRef('book')

function onlyPrimaryButton(event: PointerEvent) {
  if (event.button !== 0) event.stopImmediatePropagation()
}

let zine: Zine | undefined
// Numéro du dernier montage demandé : un montage dépassé (vue quittée, autre carnet) s'arrête
let mountId = 0

// Navigateur seulement : la lib touche window et WebGL, le pré-rendu ne la charge jamais
async function mountBook() {
  const id = ++mountId
  zine?.destroy()
  zine = undefined
  const current = artwork.value
  if (!book.value || !current?.pages) return
  const [{ Zine, ImageSource }, { silk }] = await Promise.all([
    import('@zinejs/core'),
    import('@zinejs/core/curls'),
  ])
  if (id !== mountId || !book.value) return
  zine = new Zine(book.value, {
    source: new ImageSource(pages.value, { preload: 2 }),
    spreadMode: 'cover',
    // Papier souple de carnet : pli en S tourné à la main, plutôt que cone (défaut), raide
    curl: silk,
    // Plus lent que les 500 ms par défaut : une page qu'on tourne à la main
    flipDuration: 800,
    // Clic n'importe où sur une moitié de page, pas seulement près du bord
    clickToFlip: 'half',
    // Sans zoom au double-clic, un clic tourne la page tout de suite (sinon 250 ms d'attente)
    zoom: { doubleClick: false },
    controls: false,
    // Clic droit : menu du navigateur, pas celui de zinejs (zoom, partage…)
    contextMenu: false,
  })
}

onMounted(mountBook)
// Passage d'un carnet à l'autre sans démonter la vue
watch(() => artwork.value?.fileName, mountBook, { flush: 'post' })
onBeforeUnmount(() => {
  mountId++
  zine?.destroy()
})
</script>
