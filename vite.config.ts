/// <reference types="vitest/config" />
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
// Le build SSR ne sert qu'au pré-rendu (scripts/prerender.ts), qui écrit aussi le sitemap : pas de public/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [vue(), vueDevTools(), tailwindcss()],
  build: {
    copyPublicDir: !isSsrBuild,
    // Un seul CSS, lié dans le head : un CSS de route chargé par le JS fait échouer la navigation
    // quand le prérendu Netlify bloque les CSS (option « Skip CSS files »), la page reste vide
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        // Licence de zinejs : ses termes doivent accompagner chaque copie servie au visiteur
        banner: (chunk) =>
          chunk.moduleIds.some((id) => id.includes('@zinejs/core'))
            ? '/*! @zinejs/core, PolyForm Noncommercial 1.0.0 : https://polyformproject.org/licenses/noncommercial/1.0.0 */'
            : '',
      },
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  // Par défaut, Vitest compile les composants pour le rendu serveur, sans leurs événements.
  // Les tests de src/views/ envoient un formulaire : leur ligne @vitest-environment les compile
  // pour le navigateur. Elle n'accepte qu'un nom, cherché dans vitest-environment-<nom>
  test: {
    alias: {
      'vitest-environment-client-sans-dom': fileURLToPath(
        new URL('./src/views/__tests__/clientEnvironment.ts', import.meta.url)
      ),
    },
  },
}))
