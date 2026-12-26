<template>
  <header>
    <nav :aria-label="t('header.nav')" class="flex justify-between items-center pt-[8px]">
      <div class="flex items-center gap-[3vw] sm:gap-4">
        <router-link :to="{ name: 'home' }">
          <img
            src="/sceau.webp"
            data-no-lastmod
            :alt="t('header.logo')"
            width="200"
            height="200"
            class="w-[100px] min-w-[100px] max-[359px]:w-[60px] max-[359px]:min-w-[60px] hover:scale-110 transition-transform duration-500 logo-header"
          />
        </router-link>
        <span class="hidden md:block mr-[5vw] text-body font-gasoek"
          >florian <br />
          leux</span
        >
        <router-link
          :to="{ name: 'art' }"
          :aria-label="t('breadcrumb.art')"
          class="flex items-center gap-1 hover:scale-120 transition-all hover:text-[var(--color-highlight)]"
        >
          <span class="hidden md:inline text-body font-gasoek">art</span>
          <Palette :size="36" :stroke-width="1.8" class="md:ml-[5px] translate-y-[3px]" />
        </router-link>
        <span class="hidden md:block text-body font-gasoek mx-[1vw]"> & </span>
        <router-link
          :to="{ name: 'dev' }"
          :aria-label="t('breadcrumb.dev')"
          class="flex items-center gap-1 hover:scale-120 transition-all hover:text-[var(--color-highlight)]"
        >
          <span class="hidden md:inline text-body font-gasoek">dev</span>
          <CodeXml :size="36" :stroke-width="1.8" class="md:ml-[5px] translate-y-[3px]" />
        </router-link>
      </div>

      <div class="flex items-center gap-[3vw] sm:gap-4">
        <a
          href="https://www.linkedin.com/in/florian-leux-255b9384/"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="t('link.newTab', { label: 'LinkedIn' })"
          :title="t('link.newTab', { label: 'LinkedIn' })"
          class="hidden sm:block"
        >
          <Linkedin
            :size="36"
            :stroke-width="1.8"
            class="hover:cursor-pointer hover:scale-150 transition-all text-[var(--color-text)] hover:text-[var(--color-highlight)]"
          />
        </a>
        <a
          href="https://github.com/florianleux"
          target="_blank"
          rel="noopener noreferrer"
          :aria-label="t('link.newTab', { label: 'GitHub' })"
          :title="t('link.newTab', { label: 'GitHub' })"
          class="hidden sm:block"
        >
          <Github
            :size="36"
            :stroke-width="1.8"
            class="hover:cursor-pointer hover:scale-150 transition-all text-[var(--color-text)] hover:text-[var(--color-highlight)]"
          />
        </a>
        <router-link
          :to="{ name: 'contact' }"
          :aria-label="t('header.contact')"
          :title="t('header.contact')"
        >
          <Mail
            :size="36"
            :stroke-width="1.8"
            class="hover:cursor-pointer hover:scale-150 transition-all text-[var(--color-text)] hover:text-[var(--color-highlight)]"
          />
        </router-link>
        <!-- Lien et non bouton : la langue se choisit au chargement de la page (index.html).
             img : passe au-dessus du calque du mode sombre (style.css), qui inverserait le drapeau.
             Zoom sur l'img : sur le lien, il la ramènerait sous le calque -->
        <a
          :href="`${route.path}?lang=${otherLang.code}`"
          :lang="otherLang.code"
          :hreflang="otherLang.code"
          :aria-label="otherLang.label"
          :title="otherLang.label"
        >
          <img
            :src="`/flags/${otherLang.code}.svg`"
            data-no-lastmod
            alt=""
            width="32"
            height="32"
            class="size-[32px] min-w-[32px] rounded-full hover:scale-150 transition-all"
          />
        </a>
        <button
          ref="darkModeButton"
          @click="handleToggle"
          class="hover:cursor-pointer hover:scale-150 transition-all text-[var(--color-text)] hover:text-[var(--color-highlight)]"
          :aria-label="t(isDark ? 'header.light' : 'header.dark')"
          :title="t(isDark ? 'header.light' : 'header.dark')"
        >
          <Transition name="icon-rotate" mode="out-in">
            <Sun v-if="isDark" key="sun" :size="36" :stroke-width="1.8" />
            <Moon v-else key="moon" :size="36" :stroke-width="1.8" />
          </Transition>
        </button>
      </div>
    </nav>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useRoute } from 'vue-router'
import { Sun, Moon, Mail, Linkedin, Github, Palette, CodeXml } from 'lucide-vue-next'
import { useDarkMode } from '@/composables/useDarkMode'
import { lang, t } from '@/i18n'

const { isDark, toggleWithAnimation } = useDarkMode()
const darkModeButton = ref<HTMLElement>()
const route = useRoute()

// Écrit dans la langue proposée, pour qui ne lit pas celle de la page
const otherLang =
  lang === 'fr'
    ? { code: 'en', label: 'English version' }
    : { code: 'fr', label: 'Version française' }

const handleToggle = () => {
  if (darkModeButton.value) {
    toggleWithAnimation(darkModeButton.value)
  }
}
</script>

<style scoped>
.icon-rotate-enter-active,
.icon-rotate-leave-active {
  transition: all 0.3s ease;
}

.icon-rotate-enter-from {
  transform: rotate(-180deg);
  opacity: 0;
}

.icon-rotate-leave-to {
  transform: rotate(180deg);
  opacity: 0;
}
</style>
