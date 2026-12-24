import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory, RouterView } from 'vue-router'
import { createHead } from '@vueuse/head'
import type { ZineOptions } from '@zinejs/core'

// Le livre ne se monte que dans le navigateur. Sans DOM : on garde les onMounted de la page pour
// les lancer à la main, et un faux Zine note les options qu'il reçoit
const browser = vi.hoisted(() => ({
  mountedHooks: [] as (() => unknown)[],
  zineOptions: undefined as ZineOptions | undefined,
}))

vi.mock('vue', async (importOriginal) => ({
  ...(await importOriginal<typeof import('vue')>()),
  onMounted: (hook: () => unknown) => browser.mountedHooks.push(hook),
  useTemplateRef: () => ({ value: {} }),
}))

vi.mock('@zinejs/core', () => ({
  ImageSource: class {},
  Zine: class {
    constructor(_book: unknown, options: ZineOptions) {
      browser.zineOptions = options
    }
    on() {}
  },
}))

// La langue est lue une seule fois, à l'import d'i18n.ts : modules rechargés pour chaque langue
async function openSketchbook(lang: string) {
  vi.resetModules()
  vi.stubEnv('SSR', false)
  vi.stubGlobal('document', { documentElement: { lang } })
  const { createAppRouter } = await import('../router')
  const router = createAppRouter(createMemoryHistory())
  await router.push('/art/sketchbooks/9')
  const html = await renderToString(createSSRApp(RouterView).use(router).use(createHead()))
  return {
    html,
    mountBook: async () => {
      await Promise.all(browser.mountedHooks.map((hook) => hook()))
      return browser.zineOptions!
    },
  }
}

afterEach(() => {
  browser.mountedHooks = []
  browser.zineOptions = undefined
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('carnet à feuilleter', () => {
  it.each([
    { lang: 'fr', name: 'Carnet n°9' },
    { lang: 'en', name: 'Sketchbook no. 9' },
  ])('$lang : le livre est un groupe qui porte le nom du carnet', async ({ lang, name }) => {
    const { html } = await openSketchbook(lang)
    const [book] = /<div[^>]* role="group"[^>]*>/.exec(html) ?? []
    expect(book).toContain(` aria-label="${name}"`)
  })

  it.each([
    {
      lang: 'fr',
      hint: "Cliquez sur le bord d'une page pour la tourner, ou utilisez les flèches du clavier",
    },
    { lang: 'en', hint: 'Click the edge of a page to turn it, or use the arrow keys' },
  ])('$lang : la consigne parle du clic et du clavier', async ({ lang, hint }) => {
    const { html } = await openSketchbook(lang)
    expect(html.replace(/&#39;/g, "'")).toContain(hint)
  })

  it.each([
    {
      lang: 'fr',
      kind: 'livre à feuilleter',
      page: 'Page 3 sur 117',
      pan: 'Glissez pour vous déplacer',
    },
    { lang: 'en', kind: 'flipbook', page: 'Page 3 of 117', pan: 'Drag to move' },
  ])('$lang : zinejs annonce « $kind » et « $page »', async ({ lang, kind, page, pan }) => {
    const { strings } = await (await openSketchbook(lang)).mountBook()
    expect(strings?.roledescription).toBe(kind)
    expect(strings?.pageAnnounce?.(3, 117)).toBe(page)
    expect(strings?.panHint).toBe(pan)
  })

  // Sur mobile, le livre dépasse de son cadre, qui le coupe : le contour doit être sur le cadre
  it('le contour de focus au clavier est sur le cadre du livre, pas sur le livre', async () => {
    const { html } = await openSketchbook('fr')
    const [, frame, book] = /<div class="([^"]*)"><div role="group"[^>]* class="([^"]*)"/.exec(
      html
    )!
    expect(frame).toMatch(/(^| )has-focus-visible:outline-3( |$)/)
    expect(book).toMatch(/(^| )outline-none( |$)/)
  })
})
