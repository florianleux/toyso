import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createHead } from '@unhead/vue/server'
import { createMemoryHistory, RouterView } from 'vue-router'
import { controlNames } from './accessibleNames'
import ImageGallery from '../ImageGallery.vue'
import { CHARACTERS, ILLUSTRATIONS, STUDIES } from '@/constants/images'
import { createAppRouter } from '@/router'
import type { ResolvedArtwork } from '@/types/artwork'
import { detailPaths } from '@/utils/collection'

const art = (
  fileName: string,
  ratio: ResolvedArtwork['ratio'],
  extra: Partial<ResolvedArtwork> = {}
): ResolvedArtwork => ({
  fileName,
  title: fileName,
  ratio,
  src: `/test/${fileName}.webp`,
  alt: fileName,
  ...extra,
})

// Balise ouvrante de chaque vignette, dans l'ordre de la page
async function tiles(props: InstanceType<typeof ImageGallery>['$props']) {
  const router = createAppRouter(createMemoryHistory())
  const html = await renderToString(createSSRApp(() => h(ImageGallery, props)).use(router))
  return html
    .split(/(?=<(?:a|div)[^>]*artwork-link)/)
    .slice(1)
    .map((tile) => ({
      tag: tile.match(/^<[^>]*>/)![0],
      // Le média réel, rendu avant son placeholder
      media: tile.match(/<(?:img|video)[^>]*>/)![0],
      alt: tile.match(/alt="([^"]*)"/)![1],
      sizes: tile.match(/sizes="([^"]*)"/)?.[1],
    }))
}

describe('ImageGallery', () => {
  it('donne 2 colonnes et des images plus larges aux paysages d’une ligne de paysages', async () => {
    const [portrait, landscape] = await tiles({
      artworks: [art('p1', 'portrait'), art('l1', 'landscape')],
      order: 'given',
    })
    expect(portrait!.tag).not.toContain('sm:col-span-2')
    expect(portrait!.sizes).toBe('(min-width: 768px) 25vw, (min-width: 640px) 50vw, 100vw')
    expect(landscape!.tag).toContain('sm:col-span-2')
    expect(landscape!.sizes).toBe('(min-width: 768px) 50vw, 100vw')
  })

  it('charge sans attendre la première ligne visible à l’arrivée, la première image d’abord', async () => {
    const artworks = ['p1', 'p2', 'p3', 'p4', 'p5'].map((name) => art(name, 'portrait'))
    const attrs = async (aboveFold: boolean) =>
      (await tiles({ artworks, order: 'given', aboveFold })).map(({ media }) => [
        media.includes('loading="lazy"'),
        media.includes('fetchpriority="high"'),
      ])

    expect(await attrs(true)).toEqual([
      [false, true],
      [false, false],
      [false, false],
      [false, false],
      [true, false],
    ])
    expect(await attrs(false)).toEqual(artworks.map(() => [true, false]))
  })

  it('alterne portraits et paysages quand la vue ne donne pas d’ordre', async () => {
    const rendered = await tiles({ artworks: [art('l1', 'landscape'), art('p1', 'portrait')] })
    expect(rendered.map(({ alt }) => alt)).toEqual(['p1', 'l1'])
  })

  it('met un lien et un bandeau aux œuvres qui en ont', async () => {
    const [linked, banner] = await tiles({
      artworks: [
        art('p1', 'portrait', { to: '/art/p1' }),
        art('p2', 'portrait', { banner: 'Bientôt disponible' }),
      ],
    })
    expect(linked!.tag).toMatch(/^<a .*href="\/art\/p1"/)
    expect(linked!.tag).not.toContain('data-banner')
    expect(banner!.tag).toMatch(/^<div .*data-banner="Bientôt disponible"/)
  })

  it('affiche une œuvre animée en vidéo avec son texte et ses contrôles, à sa place', async () => {
    const [before, video, after] = await tiles({
      artworks: [
        art('p1', 'portrait'),
        art('p2', 'portrait', { src: '/test/p2.mp4', video: true }),
        art('p3', 'portrait'),
      ],
    })
    expect(before!.media).toMatch(/^<img .*src="\/test\/p1.webp"/)
    expect(video!.media).toMatch(/^<video .*src="\/test\/p2.mp4"/)
    expect(video!.media).toContain(' aria-label="p2"')
    expect(video!.media).toMatch(/ controls[ >]/)
    expect(after!.media).toMatch(/^<img .*src="\/test\/p3.webp"/)
  })

  it.each([
    { path: '/art/studies', collection: STUDIES },
    { path: '/art/illustrations', collection: ILLUSTRATIONS },
    { path: '/art/characters', collection: CHARACTERS },
  ])(
    '$path : chaque lien a un nom avant le chargement des images',
    async ({ path, collection }) => {
      const router = createAppRouter(createMemoryHistory())
      await router.push(path)
      const html = await renderToString(createSSRApp(RouterView).use(router).use(createHead()))
      const names = controlNames(html)
      expect(names.length).toBeGreaterThanOrEqual(detailPaths(collection).length)
      expect(names).not.toContain('')
    }
  )
})
