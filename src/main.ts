import { createApp, nextTick } from 'vue'
import { createWebHistory } from 'vue-router'
import { createHead } from '@vueuse/head'
import App from './App.vue'
import { createAppRouter } from './router'
import './style.css'

const app = createApp(App)
const head = createHead()

const router = createAppRouter(createWebHistory())
app.use(router)
app.use(head)

// Monter vide #app : attendre le composant de la route, chargé à la demande, sinon le body
// écrit au build (STATIC_BODY_PATHS) disparaîtrait un instant. finally : si le chargement
// échoue, le header s'affiche quand même.
// Sans prerenderReady, le prérendu Netlify capturerait la page avant le rendu de la route
router
  .isReady()
  .finally(() => app.mount('#app'))
  .then(() => nextTick(() => (window.prerenderReady = true)))
