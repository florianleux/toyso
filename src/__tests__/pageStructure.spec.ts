import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'
import { createHead } from '@unhead/vue/server'
import { controlNames } from '../components/__tests__/accessibleNames'
import { prerender } from '../entry-server'
import { SITE_PATHS } from '../router/paths'
import indexHtml from '../../index.html?raw'

// La langue est lue une seule fois, à l'import d'i18n.ts : modules rechargés pour chaque langue
async function loadSite(lang: 'fr' | 'en') {
  vi.resetModules()
  vi.stubEnv('SSR', false)
  vi.stubGlobal('document', { documentElement: { lang, classList: { contains: () => false } } })
  const { default: App } = await import('../App.vue')
  const { createAppRouter } = await import('../router')
  return async (path: string) => {
    const router = createAppRouter(createMemoryHistory())
    await router.push(path)
    return renderToString(createSSRApp(App).use(router).use(createHead()))
  }
}

const count = (html: string, tag: string) => html.split(`<${tag}`).length - 1

// Contenu de la première balise de ce nom
const inside = (html: string, tag: string) =>
  new RegExp(`<${tag}[ >][\\s\\S]*?</${tag}>`).exec(html)?.[0] ?? ''

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('structure de page', () => {
  it('chaque page a un seul <main>, qui contient son <h1>', async () => {
    const renderPage = await loadSite('fr')
    for (const path of [...SITE_PATHS, '/404', '/art/characters/inconnu']) {
      const html = await renderPage(path)
      expect(count(html, 'main'), path).toBe(1)
      expect(count(html, 'h1'), path).toBe(1)
      expect(count(inside(html, 'main'), 'h1'), path).toBe(1)
    }
  })

  it.each([
    { lang: 'fr', name: 'Menu principal' },
    { lang: 'en', name: 'Main menu' },
  ] as const)('$lang : les liens du header sont dans un <nav> nommé', async ({ lang, name }) => {
    const header = inside(await (await loadSite(lang))('/'), 'header')
    const nav = inside(header, 'nav')
    expect(count(header, 'nav')).toBe(1)
    expect(/<nav[^>]* aria-label="([^"]*)"/.exec(nav)?.[1]).toBe(name)
    expect(controlNames(nav)).toEqual(controlNames(header))
  })

  it.each([
    { lang: 'fr', name: 'Aller au contenu' },
    { lang: 'en', name: 'Skip to content' },
  ] as const)('$lang : le premier lien de la page mène à <main>', async ({ lang, name }) => {
    const html = await (await loadSite(lang))('/')
    expect(controlNames(html)[0]).toBe(name)
    const target = /<a [^>]*?href="#([^"]+)"/.exec(html)?.[1]
    const main = /<main [^>]*>/.exec(html)![0]
    expect(main).toContain(` id="${target}"`)
    expect(main).toContain(' tabindex="-1"')
  })

  it.each([
    { lang: 'fr', suffix: ' (nouvel onglet)' },
    { lang: 'en', suffix: ' (new tab)' },
  ] as const)(
    '$lang : les liens externes annoncent le nouvel onglet, pas les autres',
    async ({ lang, suffix }) => {
      const renderPage = await loadSite(lang)
      for (const path of SITE_PATHS) {
        const links = (await renderPage(path)).match(/<a [\s\S]*?<\/a>/g)!
        for (const link of links) {
          const [name] = controlNames(link)
          expect(name!.endsWith(suffix), `${path} : ${name}`).toBe(link.includes('target="_blank"'))
        }
      }
    }
  )

  it('chaque page écrite au build a un seul id="app", celui d\'index.html', async () => {
    const { pages } = await prerender(indexHtml, () => new Date())
    for (const { file, html } of pages) {
      expect(html.split('id="app"').length - 1, file).toBe(1)
    }
  })

  it('le body de /art écrit au build contient aussi <main> et <nav>', async () => {
    const template = '<html><head></head><body><div id="app"></div></body></html>'
    const { pages, failures } = await prerender(template, () => new Date())
    expect(failures).toEqual([])
    const { html } = pages.find(({ file }) => file === 'art.html')!
    expect(count(html, 'main')).toBe(1)
    expect(count(html, 'nav')).toBe(1)
  })
})
