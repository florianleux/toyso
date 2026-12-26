import { expect, it } from 'vitest'
import { prerender } from '../entry-server'
import { SITE_PATHS } from '../router/paths'
import { routeFile } from '../utils/prerender'

it('écrit le contenu de chaque page dans son HTML, sauf /contact', async () => {
  const template = '<head></head><body><div id="app"></div></body>'
  const { pages } = await prerender(template, () => new Date())
  const html = (path: string) => pages.find(({ file }) => file === routeFile(path))!.html

  expect(SITE_PATHS.filter((path) => !html(path).includes('<h1'))).toEqual(['/contact'])

  // Les 91 pages du carnet et sa couverture ne se téléchargent pas depuis le HTML
  const scans = html('/art/sketchbooks/1').match(/<img[^>]*\/sketchbooks\/1\/[^>]*>/g)!
  expect(scans).toHaveLength(92)
  expect(scans.every((img) => img.includes('loading="lazy"'))).toBe(true)

  // Galerie mélangée : cachée jusqu'au montage, aucune image demandée avant
  expect(html('/art/characters')).toContain('is-shuffled')
  expect(html('/art/characters')).not.toContain('fetchpriority="high"')
})
