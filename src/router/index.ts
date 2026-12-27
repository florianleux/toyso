import { nextTick } from 'vue'
import {
  createRouter,
  START_LOCATION,
  type NavigationHookAfter,
  type RouterHistory,
} from 'vue-router'
import { t } from '../i18n'
import { prefersReducedMotion } from '../utils/reducedMotion'

const Home = () => import('../views/Home.vue')
const Contact = () => import('../views/Contact.vue')
const ArtHome = () => import('../views/art/Home.vue')
const IllustrationDetail = () => import('../views/art/IllustrationDetail.vue')
const Illustrations = () => import('../views/art/Illustrations.vue')
const TraditionalDrawings = () => import('../views/art/TraditionalDrawings.vue')
const Animations = () => import('../views/art/Animations.vue')
const All = () => import('../views/art/All.vue')
const EpopeeTemporelle = () => import('../views/art/EpopeeTemporelle.vue')
const LaTableDesSavoirs = () => import('../views/art/LaTableDesSavoirs.vue')
const Emilien = () => import('../views/art/Emilien.vue')
const Studies = () => import('../views/art/Studies.vue')
const StudyDetail = () => import('../views/art/StudyDetail.vue')
const Characters = () => import('../views/art/Characters.vue')
const CharacterDetail = () => import('../views/art/CharacterDetail.vue')
const Sketchbooks = () => import('../views/art/Sketchbooks.vue')
const SketchbookDetail = () => import('../views/art/SketchbookDetail.vue')
const DevHome = () => import('../views/dev/Home.vue')
const Keynotes = () => import('../views/dev/Keynotes.vue')
const OnceUponATimeInFrontend = () => import('../views/dev/OnceUponATimeInFrontend.vue')
const LetsBuildbALighthouse = () => import('../views/dev/LetsBuildbALighthouse.vue')
const IsoPotager = () => import('../views/dev/IsoPotager.vue')
const LaHauteTour = () => import('../views/dev/LaHauteTour.vue')
const Ahoy = () => import('../views/dev/Ahoy.vue')
const Refurbished = () => import('../views/dev/Refurbished.vue')
const NotFound = () => import('../views/NotFound.vue')

// Historique injecté : le navigateur passe createWebHistory, le pré-rendu createMemoryHistory
export function createAppRouter(history: RouterHistory) {
  const router = createRouter({
    history,
    routes: [
      {
        path: '/',
        name: 'home',
        component: Home,
      },
      {
        path: '/contact',
        name: 'contact',
        component: Contact,
        meta: { breadcrumb: t('breadcrumb.contact') },
      },
      {
        path: '/art',
        name: 'art',
        component: ArtHome,
        meta: { breadcrumb: t('breadcrumb.art') },
      },
      {
        path: '/art/illustrations',
        name: 'illustrations',
        component: Illustrations,
        meta: { breadcrumb: t('breadcrumb.illustrations'), parent: 'art' },
      },
      {
        path: '/art/traditional-drawings',
        name: 'traditional-drawings',
        component: TraditionalDrawings,
        meta: { breadcrumb: t('breadcrumb.traditional'), parent: 'art' },
      },
      {
        path: '/art/illustrations/:id',
        name: 'illustration',
        component: IllustrationDetail,
        meta: { breadcrumb: t('breadcrumb.detail'), parent: 'illustrations' },
      },
      {
        path: '/art/animations',
        name: 'animations',
        component: Animations,
        meta: { breadcrumb: t('breadcrumb.animations'), parent: 'art' },
      },
      {
        path: '/art/all',
        name: 'all',
        component: All,
        meta: { breadcrumb: t('breadcrumb.all'), parent: 'art' },
      },
      {
        path: '/art/epopee-temporelle',
        name: 'epopee-temporelle',
        component: EpopeeTemporelle,
        meta: { breadcrumb: t('breadcrumb.epopee'), parent: 'art' },
      },
      {
        path: '/art/la-table-des-savoirs',
        name: 'la-table-des-savoirs',
        component: LaTableDesSavoirs,
        meta: { breadcrumb: 'La Table des Savoirs', parent: 'art' },
      },
      {
        path: '/art/emilien',
        name: 'emilien',
        component: Emilien,
        meta: { breadcrumb: 'Emilien', parent: 'art' },
      },
      {
        path: '/art/studies',
        name: 'studies',
        component: Studies,
        meta: { breadcrumb: t('breadcrumb.studies'), parent: 'art' },
      },
      {
        path: '/art/studies/:id',
        name: 'study',
        component: StudyDetail,
        meta: { breadcrumb: t('breadcrumb.detail'), parent: 'studies' },
      },
      {
        path: '/art/characters',
        name: 'characters',
        component: Characters,
        meta: { breadcrumb: t('breadcrumb.characters'), parent: 'art' },
      },
      {
        path: '/art/characters/:id',
        name: 'character',
        component: CharacterDetail,
        meta: { breadcrumb: t('breadcrumb.detail'), parent: 'characters' },
      },
      {
        path: '/art/sketchbooks',
        name: 'sketchbooks',
        component: Sketchbooks,
        meta: { breadcrumb: t('breadcrumb.sketchbooks'), parent: 'art' },
      },
      {
        path: '/art/sketchbooks/:id',
        name: 'sketchbook',
        component: SketchbookDetail,
        meta: { breadcrumb: t('breadcrumb.sketchbook'), parent: 'sketchbooks' },
      },
      {
        path: '/dev',
        name: 'dev',
        component: DevHome,
        meta: { breadcrumb: t('breadcrumb.dev') },
      },
      {
        path: '/dev/keynotes',
        name: 'keynotes',
        component: Keynotes,
        meta: { breadcrumb: t('breadcrumb.keynotes'), parent: 'dev' },
      },
      {
        path: '/dev/keynotes/once-upon-a-time-in-frontend',
        name: 'once-upon-a-time-in-frontend',
        component: OnceUponATimeInFrontend,
        meta: { breadcrumb: 'Once upon a time in frontend', parent: 'keynotes' },
      },
      {
        path: '/dev/keynotes/lets-build-a-lighthouse',
        name: 'lets-build-a-lighthouse',
        component: LetsBuildbALighthouse,
        meta: { breadcrumb: "Let's build a Lighthouse", parent: 'keynotes' },
      },
      {
        path: '/dev/la-haute-tour',
        name: 'la-haute-tour',
        component: LaHauteTour,
        meta: { breadcrumb: 'La Haute Tour', parent: 'dev' },
      },
      {
        path: '/dev/ahoy',
        name: 'ahoy',
        component: Ahoy,
        meta: { breadcrumb: 'Ahoy!', parent: 'dev' },
      },
      {
        path: '/dev/refurbished',
        name: 'refurbished',
        component: Refurbished,
        meta: { breadcrumb: 'Refurbished!', parent: 'dev' },
      },
      {
        path: '/dev/iso-potager',
        name: 'iso-potager',
        component: IsoPotager,
        meta: { breadcrumb: 'Iso-Potager', parent: 'dev' },
      },
      {
        path: '/:pathMatch(.*)*',
        name: 'not-found',
        component: NotFound,
      },
    ],
    scrollBehavior(to, from, savedPosition) {
      if (savedPosition) {
        return savedPosition
      } else {
        return { top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' }
      }
    },
  })

  // Le lecteur d'écran lit le nouveau contenu
  const focusMain: NavigationHookAfter = async (to, from, failure) => {
    // Même chemin : le carnet change #page= dans l'URL, le focus reste sur le livre
    const samePath = from !== START_LOCATION && to.path === from.path
    if (failure || samePath) return
    await nextTick()
    const main = document.querySelector('main')
    // Sans blur, focus() ne fait rien si <main> a gardé le focus du changement de page précédent
    main?.blur()
    // preventScroll : le défilement revient à scrollBehavior
    main?.focus({ preventScroll: true })
  }
  // Une fois la première navigation finie, même en échec : le chargement ne déplace pas le focus
  const listen = () => router.afterEach(focusMain)
  router.isReady().then(listen, listen)

  return router
}
