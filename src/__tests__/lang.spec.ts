import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'
import { createHead, renderHeadToString } from '@vueuse/head'
import html from '../../index.html?raw'
import pageLang from '../../netlify/edge-functions/lang'
import RichText from '../components/RichText.vue'
import { buildPageHead } from '../composables/usePageMeta'
import en from '../locales/en'
import fr from '../locales/fr'
import { createAppRouter } from '../router'

// On exécute le script d'index.html lui-même, pas une copie
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(([, code]) => code!)
  .find((code) => code.includes('lang='))!

function visit(search: string, cookie = '', webdriver = false) {
  const document = { cookie, documentElement: { lang: 'fr' } }
  new Function('location', 'document', 'navigator', script)({ search }, document, { webdriver })
  return document.documentElement.lang
}

describe("script de langue d'index.html", () => {
  it('français sans choix ni cookie', () => {
    expect(visit('')).toBe('fr')
  })

  it('lit le cookie', () => {
    expect(visit('', 'a=1; lang=en')).toBe('en')
  })

  it("?lang= l'emporte sur le cookie", () => {
    expect(visit('?x=1&lang=fr', 'lang=en')).toBe('fr')
  })

  it('prérendu Netlify : ?lang= seulement, pas le cookie', () => {
    expect(visit('', 'lang=en', true)).toBe('fr')
    expect(visit('?lang=en', '', true)).toBe('en')
  })

  it('ignore une langue inconnue', () => {
    expect(visit('?lang=french')).toBe('fr')
  })
})

describe('fonction edge', () => {
  // Le head tel que le build l'écrit : la fonction y cherche la canonical
  async function frenchHead() {
    const head = createHead()
    head.push(buildPageHead({ title: 'Art', description: 'Art' }, '/art'))
    return (await renderHeadToString(head)).headTags
  }

  async function request(
    path: string,
    { country = '', region = '', saved = '', agent = 'browser' } = {}
  ) {
    const set = vi.fn()
    const response = await pageLang(
      new Request(`https://florianleux.fr${path}`, {
        headers: { 'netlify-agent-category': agent },
      }),
      {
        geo: { country: { code: country }, subdivision: { code: region } },
        cookies: { get: () => saved || undefined, set },
        next: async () => new Response(await frenchHead(), { status: 404 }),
      }
    )
    return { cookie: set.mock.calls[0]?.[0], response }
  }

  it.each(['US', 'DE', 'JP'])('%s : anglais, pour la session', async (country) => {
    const { cookie } = await request('/', { country })
    expect(cookie).toEqual({ name: 'lang', value: 'en', path: '/' })
  })

  it.each(['FR', 'BE', 'SN', 'RE', ''])('%s : français', async (country) => {
    expect((await request('/', { country })).cookie).toBeUndefined()
  })

  it('Canada : français au Québec seulement', async () => {
    const quebec = await request('/', { country: 'CA', region: 'QC' })
    const ontario = await request('/', { country: 'CA', region: 'ON' })
    expect(quebec.cookie).toBeUndefined()
    expect(ontario.cookie.value).toBe('en')
  })

  it('ne touche pas à un choix déjà fait', async () => {
    expect((await request('/', { country: 'US', saved: 'fr' })).cookie).toBeUndefined()
  })

  it('robots : ni pays ni cookie', async () => {
    const { cookie, response } = await request('/', { country: 'US', agent: 'crawler' })
    expect(cookie).toBeUndefined()
    expect(response).toBeUndefined()
    expect((await request('/?lang=en', { agent: 'crawler' })).cookie).toBeUndefined()
  })

  it.each(['fr', 'en'])('?lang=%s : choix gardé un an, malgré le pays', async (asked) => {
    const { cookie } = await request(`/art?lang=${asked}`, { country: 'US', saved: 'en' })
    expect(cookie.value).toBe(asked)
    expect(cookie.expires - Date.now()).toBeGreaterThan(364 * 24 * 60 * 60 * 1000)
  })

  it('?lang=en : canonical anglaise dans le HTML, même pour Googlebot', async () => {
    const { response } = await request('/art?lang=en', { agent: 'crawler' })
    expect(response!.status).toBe(404)
    const canonical = '<link rel="canonical" href="https://florianleux.fr/art'
    expect(await response!.text()).toBe(
      (await frenchHead()).replace(`${canonical}"`, `${canonical}?lang=en"`)
    )
    expect(await frenchHead()).toContain(`${canonical}"`)
  })
})

// Chemin de chaque texte : { home: { hello } } donne home.hello
const flatten = (node: object, path = ''): [string, string][] =>
  Object.entries(node).flatMap(([key, value]) =>
    typeof value === 'string' ? [[path + key, value]] : flatten(value, `${path}${key}.`)
  )

describe('textes', () => {
  const french = new Map(flatten(fr))
  const english = new Map(flatten(en))
  const tokens = (text: string) => (text.match(/\]\(.+?\)|\{\w+\}/g) ?? []).sort()

  it('mêmes liens et mêmes valeurs dans les deux langues', () => {
    for (const [key, text] of french) {
      expect(tokens(english.get(key)!), key).toEqual(tokens(text))
    }
  })

  it('chaque clé lue par t() existe', () => {
    const sources = import.meta.glob(['../**/*.{vue,ts}', '!../**/__tests__/**'], {
      query: '?raw',
      import: 'default',
      eager: true,
    }) as Record<string, string>
    const keys = Object.values(sources).flatMap((code) =>
      [...code.matchAll(/'([a-zA-Z]+\.[a-zA-Z.]+)'/g)].map(([, key]) => key!)
    )
    const pages = new Set(Object.keys(fr))
    const read = keys.filter((key) => pages.has(key.split('.')[0]!))
    expect(read.length).toBeGreaterThan(150)
    expect(read.filter((key) => !french.has(key))).toEqual([])
  })
})

describe('RichText', () => {
  it('rend les liens internes, externes et ceux passés par la vue', async () => {
    const text = 'Voir [un](contact), [deux](site) ou [trois](next).'
    const links = { site: 'https://example.com', next: { name: 'art' } }
    const app = createSSRApp(() => h(RichText, { text, links }))
    const rendered = await renderToString(app.use(createAppRouter(createMemoryHistory())))
    expect(rendered).toContain('href="/contact"')
    expect(rendered).toContain('href="https://example.com" target="_blank"')
    expect(rendered).toContain('aria-label="deux (nouvel onglet)"')
    expect(rendered).toContain('href="/art"')
    expect(rendered.replace(/<[^>]*>/g, '')).toBe('Voir un, deux ou trois.')
  })
})
