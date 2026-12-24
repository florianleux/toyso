import { afterEach, describe, expect, it, vi } from 'vitest'
import { nextTick, watch } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { createAppRouter } from '..'

// Les tests n'ont pas de DOM : un faux document suit l'élément qui a le focus
async function openSite(path: string, { fails = false } = {}) {
  const router = createAppRouter(createMemoryHistory())
  // Page affichée : flush post s'exécute quand Vue a fini le rendu, comme <router-view>
  let shown = ''
  watch(router.currentRoute, (route) => (shown = route.path), { flush: 'post' })

  const main = {
    readOnFocus: '',
    focus: vi.fn<(options?: FocusOptions) => void>(() => {
      // Comme dans un navigateur : rien ne se passe si l'élément a déjà le focus
      if (page.activeElement === main) return
      page.activeElement = main
      main.readOnFocus = shown
    }),
    blur: () => {
      if (page.activeElement === main) page.activeElement = 'body'
    },
  }
  const page = {
    activeElement: 'body' as unknown,
    querySelector: (selector: string) => (selector === 'main' ? main : null),
  }
  vi.stubGlobal('document', page)

  if (fails) {
    router.onError(() => {})
    const removeGuard = router.beforeEach(() => {
      throw new Error('chargement impossible')
    })
    await router.push(path).catch(() => {})
    removeGuard()
  } else {
    await router.push(path)
  }
  await nextTick()
  return { router, page, main }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('focus au changement de page', () => {
  it.each([
    { from: '/dev', to: '/dev/keynotes' },
    { from: '/art/characters/ant', to: '/art/characters/cars' },
  ])(
    '$from puis $to : le focus passe sur <main>, nouveau contenu affiché',
    async ({ from, to }) => {
      const { router, page, main } = await openSite(from)
      page.activeElement = 'lien cliqué'
      await router.push(to)
      await nextTick()
      expect(page.activeElement).toBe(main)
      expect(main.readOnFocus).toBe(to)
    }
  )

  it('au premier chargement, le focus ne bouge pas', async () => {
    const { page } = await openSite('/dev')
    expect(page.activeElement).toBe('body')
  })

  it.each(['/', '/dev'])(
    'premier chargement en échec : un clic vers %s déplace le focus',
    async (to) => {
      const { router, page, main } = await openSite('/art', { fails: true })
      expect(page.activeElement).toBe('body')
      await router.push(to)
      await nextTick()
      expect(page.activeElement).toBe(main)
    }
  )

  it('même chemin, seul #page= change : le focus reste sur le livre', async () => {
    const { router, page } = await openSite('/art/sketchbooks/10')
    page.activeElement = 'livre'
    await router.push({ hash: '#page=5' })
    await nextTick()
    expect(router.currentRoute.value.hash).toBe('#page=5')
    expect(page.activeElement).toBe('livre')
  })

  it('une navigation remplacée par une autre ne déplace pas le focus', async () => {
    const { router, main } = await openSite('/')
    await Promise.all([router.push('/dev'), router.push('/art')])
    await nextTick()
    expect(main.focus).toHaveBeenCalledTimes(1)
    expect(main.readOnFocus).toBe('/art')
  })

  it('le focus ne fait pas défiler la page, retour arrière compris', async () => {
    const { router, main } = await openSite('/dev')
    await router.push('/dev/keynotes')
    router.back()
    await vi.waitFor(() => expect(main.readOnFocus).toBe('/dev'))
    expect(main.focus.mock.calls).toEqual([[{ preventScroll: true }], [{ preventScroll: true }]])
  })
})
