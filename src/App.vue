<template>
  <div class="h-full">
    <div class="px-[5vw] py-[28px]">
      <!-- prevent : #contenu remplacerait le #page= du carnet dans l'URL -->
      <a
        href="#contenu"
        @click.prevent="main?.focus()"
        class="not-focus:sr-only absolute top-2 left-[5vw] px-4 py-1 rounded-md text-body bg-(--color-highlight) text-(--color-background)"
        >{{ t('header.skip') }}</a
      >
      <Header class="mb-[1vw]" />
      <main id="contenu" ref="main" tabindex="-1" class="outline-none">
        <router-view />
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useTemplateRef } from 'vue'
import Header from './components/Header.vue'
import { t } from './i18n'

const main = useTemplateRef('main')
</script>
