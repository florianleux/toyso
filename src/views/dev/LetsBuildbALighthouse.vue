<template>
  <Breadcrumb />

  <div class="mx-auto">
    <div class="text-subtitle font-dm">ma keynote</div>
    <h1 class="text-title mb-[5vw] text-highlight font-gasoek">Let's build a Lighthouse</h1>

    <p class="mb-[35px] text-body font-dm">
      Une conférence immersive et interactive sur le score Lighthouse et les performances web. Le
      public joue le role d'un équipage de pirates chargé d'améliorer le score Lighthouse de
      <a
        href="https://blackmarket.florianleux.fr/"
        target="_blank"
        class="text-marker cursor-pointer"
        >BlackMarket</a
      >, un site parodique de BackMarket au score Lighthouse catastrophique.
    </p>

    <p class="mb-[35px] text-right text-body font-dm">
      Pour cela il doivent pour chaque métrique composant le score Lighthouse, voter via une
      <a
        href="https://pirate-crew.florianleux.fr/"
        target="_blank"
        class="text-marker cursor-pointer"
        >application web de vote</a
      >
      développée pour l'occasion quel patch ils veulent appliquer. En fonction du vote, le phare,
      allégorie du score lighthouse, se met à jour et les slides suivantes se concentrent sur le
      patch choisi.
    </p>

    <p class="mb-[35px] text-left text-body font-dm"
      >Chaque occurence de cette présentation est unique, car le contenu des slides est directement
      déterminé par les 5 votes du public.
    </p>

    <p class="mb-[35px] text-right text-body font-dm">
      Cette conférence a été présentée pour la première fois lors de l'édition 2026 de la BackCon,
      la convention technique interne annuelle de Back Market, en anglais devant un public de 75
      personnes.
    </p>

    <ImageGallery :image-rows="slideRows" />

    <div class="grid grid-cols-1 md:grid-cols-2 gap-[1vw] my-[1vw]">
      <div v-for="demo in demos" :key="demo.src" class="relative w-full aspect-[16/9]">
        <Video
          :src="demo.src"
          :alt="demo.alt"
          ratio="landscape"
          class="absolute inset-0 w-full h-full object-cover"
        />
      </div>
    </div>
    <ImageGallery :image-rows="voteRows" />
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import Breadcrumb from '@/components/Breadcrumb.vue'
import ImageGallery from '@/components/ImageGallery.vue'
import Video from '@/components/Video.vue'
import { LETS_BUILD_A_LIGHTHOUSE_SLIDES, LETS_BUILD_A_LIGHTHOUSE_VOTES } from '@/constants/images'
import { useImageLayout } from '@/composables/useImageLayout'
import { resolveArtworks, coverImage } from '@/utils/collection'

const { imageRows: slideRows } = useImageLayout(resolveArtworks(LETS_BUILD_A_LIGHTHOUSE_SLIDES))
const { imageRows: voteRows } = useImageLayout(resolveArtworks(LETS_BUILD_A_LIGHTHOUSE_VOTES))

// Démos en MP4 : les GIF d'origine pesaient 42 Mo, 7 fois plus
const demos = [
  {
    src: '/lets-build-a-lighthouse/lighthouse-anim-01.mp4',
    alt: "Let's build a Lighthouse - démo 1",
  },
  {
    src: '/lets-build-a-lighthouse/lighthouse-anim-02.mp4',
    alt: "Let's build a Lighthouse - démo 2",
  },
]

usePageMeta({
  title: "Let's build a Lighthouse – keynote web perf",
  description:
    'Conférence interactive de Florian Leux sur le score Lighthouse et les performances web, dans une thématique pirate. Le public décide du contenu.',
  image: coverImage(LETS_BUILD_A_LIGHTHOUSE_SLIDES),
})
</script>
