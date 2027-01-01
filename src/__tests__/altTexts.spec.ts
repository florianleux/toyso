import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory, RouterView } from 'vue-router'
import { createHead } from '@unhead/vue/server'
import type { ArtworkCollection } from '../types/artwork'

const LANGS = ['fr', 'en'] as const
type Lang = (typeof LANGS)[number]

// La langue est lue une seule fois, à l'import d'i18n.ts : modules rechargés pour chaque langue
function setLang(lang: Lang) {
  vi.resetModules()
  vi.stubEnv('SSR', false)
  vi.stubGlobal('document', { documentElement: { lang, classList: { contains: () => false } } })
}

// Textes de chaque collection de constants/images.ts, tels que les galeries les affichent.
// Sans les carnets, qui gardent « Couverture du carnet… »
async function galleryAlts(lang: Lang) {
  setLang(lang)
  const catalogue = await import('../constants/images')
  const { resolveArtworks } = await import('../utils/collection')
  return Object.entries(catalogue)
    .filter((entry): entry is [string, ArtworkCollection] => !Array.isArray(entry[1]))
    .filter(([name]) => name !== 'SKETCHBOOKS')
    .map(([name, collection]) => ({ name, artworks: resolveArtworks(collection) }))
}

// Images et vidéos de la page, avec leur texte. Sans les placeholders, qui le répètent
async function pageMedia(lang: Lang, paths?: string[]) {
  setLang(lang)
  const { createAppRouter } = await import('../router')
  const { SITE_PATHS } = await import('../router/paths')
  const media = []
  for (const path of paths ?? SITE_PATHS) {
    const router = createAppRouter(createMemoryHistory())
    await router.push(path)
    const html = await renderToString(createSSRApp(RouterView).use(router).use(createHead()))
    for (const [element, src] of html.matchAll(/<(?:img|video)[^>]* src="([^"]*)"[^>]*>/g)) {
      if (src!.startsWith('/placeholders/')) continue
      media.push({ path, src: src!, alt: / (?:aria-label|alt)="([^"]*)"/.exec(element)?.[1] })
    }
  }
  return media
}

afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe.each(LANGS)('textes alternatifs du catalogue (%s)', (lang) => {
  it('chaque œuvre a une description de 150 caractères au plus, lue comme alt', async () => {
    for (const { name, artworks } of await galleryAlts(lang)) {
      for (const { fileName, description, alt } of artworks) {
        expect(description, `${name} ${fileName}`).toBeTruthy()
        expect(description!.length, `${name} ${fileName}`).toBeLessThanOrEqual(150)
        expect(alt, `${name} ${fileName}`).toBe(description)
      }
    }
  })

  it('deux œuvres d’une même collection ont des descriptions différentes', async () => {
    for (const { name, artworks } of await galleryAlts(lang)) {
      const descriptions = artworks.map(({ description }) => description)
      expect(new Set(descriptions).size, name).toBe(descriptions.length)
    }
  })
})

it('chaque description est traduite', async () => {
  const [fr, en] = [await galleryAlts('fr'), await galleryAlts('en')]
  fr.forEach(({ name, artworks }, i) =>
    artworks.forEach(({ fileName, alt }, j) =>
      expect(en[i]!.artworks[j]!.alt, `${name} ${fileName}`).not.toBe(alt)
    )
  )
})

it.each([
  {
    lang: 'fr',
    alts: [
      'Croquis : Un nageur flotte sur le dos dans une grande piscine Art déco',
      'Encrage : Un nageur flotte sur le dos dans une grande piscine Art déco',
      'Un nageur flotte sur le dos dans une grande piscine Art déco',
      'Timelapse : Un nageur flotte sur le dos dans une grande piscine Art déco',
    ],
  },
  {
    lang: 'en',
    alts: [
      'Sketch: A swimmer floats on their back in a large Art Deco pool',
      'Inking: A swimmer floats on their back in a large Art Deco pool',
      'A swimmer floats on their back in a large Art Deco pool',
      'Timelapse: A swimmer floats on their back in a large Art Deco pool',
    ],
  },
] as const)(
  '$lang : la page détail d’une illustration nomme chaque étape',
  async ({ lang, alts }) => {
    const media = await pageMedia(lang, ['/art/illustrations/molitor'])
    expect(media.map(({ alt }) => alt)).toEqual(alts)
  }
)

it.each(LANGS)('%s : les 4 médias d’une illustration ont des textes différents', async (lang) => {
  setLang(lang)
  const { ILLUSTRATIONS } = await import('../constants/images')
  const { detailPaths } = await import('../utils/collection')
  const paths = detailPaths(ILLUSTRATIONS)
  const media = await pageMedia(lang, paths)
  expect(paths.length).toBeGreaterThan(0)
  for (const path of paths) {
    const alts = media.filter((medium) => medium.path === path).map(({ alt }) => alt)
    expect(alts, path).toHaveLength(4)
    expect(new Set(alts).size, path).toBe(4)
  }
})

it.each(LANGS)('%s : seules les couvertures de carnet portent la signature', async (lang) => {
  const media = await pageMedia(lang)
  const signed = media.filter(({ alt }) => /Florian Leux/i.test(alt ?? ''))
  expect(signed.filter(({ src }) => !src.startsWith('/sketchbooks/'))).toEqual([])
  expect(signed).toHaveLength(15)
})

// Images hors du catalogue : écrans titres, vidéos de démo, L'épopée temporelle
it.each(LANGS)('%s : les médias d’une même page ont des textes différents', async (lang) => {
  const pages = ['/art/epopee-temporelle', '/dev/keynotes/lets-build-a-lighthouse']
  for (const path of [
    ...pages,
    '/dev/la-haute-tour',
    '/dev/ahoy',
    '/dev/refurbished',
    '/dev/iso-potager',
  ]) {
    const alts = (await pageMedia(lang, [path])).map(({ alt }) => alt)
    expect(alts.length, path).toBeGreaterThan(1)
    expect(new Set(alts).size, path).toBe(alts.length)
    for (const alt of alts) expect(alt, path).not.toMatch(/(slide|vote|démo|demo) \d|S02E06/)
  }
})
