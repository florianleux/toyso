<template>
  <div class="mx-auto py-16 flex flex-col gap-[6vh]">
    <div>
      <div class="text-subtitle font-dm">je suis</div>
      <h1 class="text-title text-highlight font-gasoek">illustrateur freelance à Bordeaux</h1>
    </div>
    <p class="text-left text-body font-dm">
      Je m'appelle Florian Leux, mais je suis aussi connu sous le nom de Toyso. Je réalise des
      <router-link :to="{ name: 'illustrations' }" class="text-marker cursor-pointer"
        >illustrations</router-link
      >
      pour des univers très différents : jeux de société, livres et jeux vidéo, mais aussi YouTube,
      Twitch et le web. Je dessine aussi bien sur papier qu'en numérique, à Bordeaux ou à distance.
    </p>

    <ImageGallery :image-rows="imageRows" />

    <section>
      <h2 class="text-subtitle mb-[2vh] text-highlight font-gasoek"
        >je peux illustrer des jeux et des livres...</h2
      >
      <p class="text-left text-body font-dm">
        J'ai illustré un projet de jeu de société, ainsi qu'un jeu vidéo web que j'ai moi-même conçu
        et développé. Je propose également mes services pour l'illustration de livres.
      </p>
    </section>

    <section class="text-left sm:text-right">
      <h2 class="text-subtitle mb-[2vh] text-highlight font-gasoek"
        >...concevoir des personnages...</h2
      >
      <p class="text-body font-dm">
        J'invente des
        <router-link :to="{ name: 'characters' }" class="text-marker cursor-pointer"
          >personnages</router-link
        >
        dans des styles variés. Vous croiserez par exemple un forgeron, un robot pirate et une
        pieuvre à la fête de la bière.
      </p>
    </section>

    <section>
      <h2 class="text-subtitle mb-[2vh] text-highlight font-gasoek"
        >...dessiner sur papier ou sur tablette...</h2
      >
      <p class="text-left text-body font-dm">
        En numérique, je travaille sur Procreate. En
        <router-link :to="{ name: 'traditional-drawings' }" class="text-marker cursor-pointer"
          >dessin traditionnel</router-link
        >, j'utilise des feutres à alcool et de l'encre, comme pour mes animaux samouraïs. Je
        remplis aussi des
        <router-link :to="{ name: 'sketchbooks' }" class="text-marker cursor-pointer"
          >carnets de croquis</router-link
        >, que vous pouvez feuilleter en ligne.
      </p>
    </section>

    <section class="text-left sm:text-right">
      <h2 class="text-subtitle mb-[2vh] text-highlight font-gasoek"
        >...et créer pour YouTube, Twitch et le web&nbsp;!</h2
      >
      <p class="text-body font-dm">
        Pour
        <router-link :to="{ name: 'emilien' }" class="text-marker cursor-pointer"
          >Emilien</router-link
        >, champion des 12 Coups de midi devenu streamer, j'ai créé des vignettes YouTube, des
        écrans d'attente Twitch et la mascotte de son site de quiz,
        <router-link :to="{ name: 'la-table-des-savoirs' }" class="text-marker cursor-pointer"
          >La Table des Savoirs</router-link
        >. J'ai également illustré un passage de L'épopée temporelle, la saga audio du youtubeur
        <router-link :to="{ name: 'epopee-temporelle' }" class="text-marker cursor-pointer"
          >Cyprien</router-link
        >.
      </p>
    </section>

    <p class="text-center text-subtitle font-dm">
      Vous avez un projet en tête ? <br />
      N'hésitez pas à
      <router-link :to="{ name: 'contact' }" class="text-marker cursor-pointer"
        >me contacter</router-link
      >
    </p>

    <p class="text-center text-body font-dm">
      Vous pouvez aussi parcourir mes
      <router-link :to="{ name: 'studies' }" class="text-marker cursor-pointer"
        >planches d'études</router-link
      >, mes
      <router-link :to="{ name: 'animations' }" class="text-marker cursor-pointer"
        >animations 2D</router-link
      >
      ou
      <router-link :to="{ name: 'all' }" class="text-marker cursor-pointer"
        >toutes mes créations</router-link
      >
      réunies au même endroit.
    </p>
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { usePersonSchema, usePortfolioSchema } from '@/composables/useStructuredData'
import ImageGallery from '@/components/ImageGallery.vue'
import { ILLUSTRATIONS } from '@/constants/images'
import { orderedRows } from '@/composables/useImageLayout'
import { resolveArtworks } from '@/utils/collection'

// Une ligne de 4 portraits, puis une de 2 paysages
const SELECTION = ['molitor', 'game-night', 'abyss', 'morning-hunt', 'gladiator', 'legacy']
const illustrations = resolveArtworks(ILLUSTRATIONS, { links: true })
const imageRows = orderedRows(
  SELECTION.flatMap((name) => illustrations.find(({ fileName }) => fileName === name) ?? [])
)

// Add structured data for SEO
usePersonSchema()
usePortfolioSchema()

usePageMeta({
  title: 'Illustrateur freelance à Bordeaux – portfolio',
  description:
    'Florian Leux (Toyso), illustrateur freelance à Bordeaux : jeux de société, livres, jeux vidéo, YouTube, Twitch et web, en numérique ou en traditionnel.',
  keywords:
    'florian leux, toyso, illustrateur bordeaux, illustration digitale, illustration livre, illustration jeu de société, character design, direction artistique bordeaux',
  image: '/illustrations/legacy.webp',
})
</script>
