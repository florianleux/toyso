import { createApp } from 'vue'
import { createWebHistory } from 'vue-router'
import { createHead } from '@unhead/vue/client'
import App from './App.vue'
import { createAppRouter } from './router'
import './style.css'

const app = createApp(App)
const head = createHead({
  hooks: {
    // Le prérendu Netlify capture la page dès que prerenderReady vaut true. Le head s'écrit environ
    // 10 ms après le montage : capturée avant, une page anglaise garderait le titre français du build
    'dom:rendered': () => {
      window.prerenderReady = true
    },
  },
})

const router = createAppRouter(createWebHistory())
app.use(router)
app.use(head)

// Monter vide #app : attendre le composant de la route, chargé à la demande, sinon le body
// écrit au build (STATIC_BODY_PATHS) disparaîtrait un instant. finally : si le chargement
// échoue, le header s'affiche quand même
router.isReady().finally(() => app.mount('#app'))
