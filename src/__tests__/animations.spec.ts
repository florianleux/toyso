import { beforeAll, describe, expect, it } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory, RouterView } from 'vue-router'
import { createHead } from '@unhead/vue/server'
import { prerender } from '../entry-server'
import { createAppRouter } from '../router'
import type { PrerenderResult } from '../utils/prerender'

const PUBLIC_FILES = Object.keys(import.meta.glob(['/public/animations/*', '/public/ahoy/*']))

const ANIMATIONS = [
  {
    file: 'sorcerer',
    alt: 'Dans une forêt, un sorcier frappe le sol de son bâton et disparaît, son chapeau retombe par terre',
  },
  {
    file: 'feur',
    alt: 'Un poing s&#39;ouvre sur le mot « feur » écrit dans la paume',
  },
  {
    file: 'glurp',
    alt: 'Un bonhomme tient un burger, le lance en l&#39;air et l&#39;avale d&#39;un coup',
  },
  {
    file: 'hand',
    alt: 'Une main dessinée au trait bleu s&#39;ouvre doigt par doigt, puis se referme',
  },
  {
    file: 'hey',
    alt: 'Un bonhomme souriant lève la main pour saluer, puis la remet sur sa hanche',
  },
  {
    file: 'mascotte-croquis',
    alt: 'Un livre ouvert à lunettes, un buzzer sur la tête, prend son élan et saute de joie',
  },
  {
    file: 'mascotte-apparition',
    alt: 'Un livre ouvert à lunettes arrive en courant, fait un clin d&#39;œil et le signe de la victoire, un cœur s&#39;envole',
  },
].map(({ file, alt }) => ({
  tag: 'video',
  src: `/animations/${file}.mp4`,
  alt,
  controls: true,
}))

// Seule capture animée de /dev/ahoy
const ANIMATED_DESK = {
  tag: 'video',
  src: '/ahoy/ahoy-bureau-anime.mp4',
  alt: 'Le bureau de pirate change de décor autour des parchemins : os et lueur verte, flammes, plumes et œuf, puis sabre',
  controls: true,
}

const bySrc = (a: { src: string }, b: { src: string }) => a.src.localeCompare(b.src)

// Médias du dossier affichés par la page, en image ou en vidéo
async function media(path: string, folder = 'animations') {
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  const html = await renderToString(createSSRApp(RouterView).use(router).use(createHead()))
  return [...html.matchAll(/<(img|video)[^>]* src="([^"]*)"[^>]*>/g)]
    .map(([element, tag, src]) => ({
      tag: tag!,
      src: src!,
      alt: / (?:aria-label|alt)="([^"]*)"/.exec(element)?.[1],
      controls: / controls[ >]/.test(element),
    }))
    .filter(({ src }) => src.startsWith(`/${folder}/`))
}

describe('animations des galeries', () => {
  it('/art/animations : 7 vidéos avec contrôles et texte, dans l’ordre de la collection', async () => {
    expect(await media('/art/animations')).toEqual(ANIMATIONS)
  })

  // Galerie mélangée au hasard : seul l'ordre change
  it('/art/all : les 7 mêmes vidéos', async () => {
    expect((await media('/art/all')).sort(bySrc)).toEqual([...ANIMATIONS].sort(bySrc))
  })

  it('/dev/ahoy : le bureau animé est la seule vidéo, les autres captures sont des images', async () => {
    const screenshots = await media('/dev/ahoy', 'ahoy')
    expect(screenshots.filter(({ tag }) => tag === 'video')).toEqual([ANIMATED_DESK])
    expect(screenshots.filter(({ tag }) => tag === 'img')).toHaveLength(9)
  })

  it('chaque vidéo existe dans public/', () => {
    for (const { src } of [...ANIMATIONS, ANIMATED_DESK])
      expect(PUBLIC_FILES).toContain(`/public${src}`)
  })
})

describe('pré-rendu des pages avec animations', () => {
  let result: PrerenderResult
  beforeAll(async () => {
    // Seules les animations viennent d'être commitées
    result = await prerender('<head></head><div id="app"></div>', (file) =>
      file.startsWith('public/animations/')
        ? new Date('2026-12-24T12:00:00Z')
        : new Date('2025-01-01T12:00:00Z')
    )
  })

  it.each([
    { path: '/art/animations', lastmod: '2026-12-24T12:00:00.000Z' },
    { path: '/art/all', lastmod: '2026-12-24T12:00:00.000Z' },
    { path: '/art/illustrations', lastmod: '2025-01-01T12:00:00.000Z' },
  ])('$path est datée par ses médias dans le sitemap', ({ path, lastmod }) => {
    expect(result.sitemap).toContain(
      `<loc>https://florianleux.fr${path}</loc><lastmod>${lastmod}</lastmod>`
    )
  })

  it('l’image de partage de /art/animations est une image de public/', () => {
    const { html } = result.pages.find(({ file }) => file === 'art/animations.html')!
    const image = /property="og:image" content="https:\/\/florianleux\.fr([^"]*)"/.exec(html)![1]
    expect(image).toMatch(/\.webp$/)
    expect(PUBLIC_FILES).toContain(`/public${image}`)
  })
})
