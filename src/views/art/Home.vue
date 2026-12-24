<template>
  <div class="mx-auto py-16 flex flex-col gap-[6vh]">
    <div>
      <div class="text-subtitle font-dm">{{ t('art.kicker') }}</div>
      <h1 class="text-title text-highlight font-gasoek">{{ t('art.heading') }}</h1>
    </div>
    <p class="text-left text-body font-dm">
      <RichText :text="t('art.intro')" />
    </p>

    <ImageGallery :artworks="artworks" order="given" />

    <section>
      <h2 class="text-subtitle mb-[2vh] text-highlight font-gasoek">{{ t('art.gamesHeading') }}</h2>
      <p class="text-left text-body font-dm">
        <RichText :text="t('art.games')" />
      </p>
    </section>

    <section class="text-left sm:text-right">
      <h2 class="text-subtitle mb-[2vh] text-highlight font-gasoek">{{
        t('art.charactersHeading')
      }}</h2>
      <p class="text-body font-dm">
        <RichText :text="t('art.characters')" />
      </p>
    </section>

    <section>
      <h2 class="text-subtitle mb-[2vh] text-highlight font-gasoek">{{ t('art.toolsHeading') }}</h2>
      <p class="text-left text-body font-dm">
        <RichText :text="t('art.tools')" />
      </p>
    </section>

    <section class="text-left sm:text-right">
      <h2 class="text-subtitle mb-[2vh] text-highlight font-gasoek">{{ t('art.webHeading') }}</h2>
      <p class="text-body font-dm">
        <RichText :text="t('art.web')" />
      </p>
    </section>

    <p class="text-center text-subtitle font-dm whitespace-pre-line">
      <RichText :text="t('art.cta')" />
    </p>

    <p class="text-center text-body font-dm">
      <RichText :text="t('art.more')" />
    </p>
  </div>
</template>

<script setup lang="ts">
import { usePageMeta } from '@/composables/usePageMeta'
import { t } from '@/i18n'
import RichText from '@/components/RichText.vue'
import { usePersonSchema, usePortfolioSchema } from '@/composables/useStructuredData'
import ImageGallery from '@/components/ImageGallery.vue'
import { ILLUSTRATIONS } from '@/constants/images'
import { resolveArtworks } from '@/utils/collection'

// Une ligne de 4 portraits, puis une de 2 paysages
const SELECTION = ['molitor', 'game-night', 'abyss', 'morning-hunt', 'gladiator', 'legacy']
const illustrations = resolveArtworks(ILLUSTRATIONS, { links: true })
const artworks = SELECTION.flatMap(
  (name) => illustrations.find(({ fileName }) => fileName === name) ?? []
)

// Add structured data for SEO
usePersonSchema()
usePortfolioSchema()

usePageMeta({
  title: t('art.metaTitle'),
  description: t('art.metaDescription'),
  keywords: t('art.metaKeywords'),
  image: '/illustrations/legacy.webp',
})
</script>
