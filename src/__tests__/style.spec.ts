import { describe, expect, it } from 'vitest'
import postcss, { type Rule } from 'postcss'
import { parse } from 'vue/compiler-sfc'
import imageGallery from '@/components/ImageGallery.vue?raw'
import { colorOf, lowestContrast, siteCss } from './siteCss'

// Déclarations des règles qui ont exactement ce sélecteur : { outline: '3px solid red' }
const declarations = (css: string, selector: string) => {
  const found: Record<string, string> = {}
  postcss.parse(css).walkRules((rule: Rule) => {
    if (rule.selector === selector) rule.walkDecls(({ prop, value }) => void (found[prop] = value))
  })
  return found
}

describe('contour de focus', () => {
  it('fait 3px au clavier, sans règle pour le focus au clic', async () => {
    const css = await siteCss()
    expect(declarations(css, ':focus-visible').outline).toMatch(/^3px solid /)
    expect(declarations(css, ':focus')).toEqual({})
  })

  it.each([
    { where: 'sur la page', aboveOverlay: false },
    { where: 'sur une galerie, au-dessus du calque du mode sombre', aboveOverlay: true },
  ])('a un contraste de 3 au moins $where, en clair et en sombre', async ({ aboveOverlay }) => {
    const css = await siteCss()
    const { outline } = declarations(css, ':focus-visible')
    const color = colorOf(css, /var\((.+)\)$/.exec(outline!)![1]!)
    expect(lowestContrast(css, color, { aboveOverlay })).toBeGreaterThanOrEqual(3)
  })
})

it('un titre plus large que son bloc passe à la ligne au milieu du mot', async () => {
  const css = await siteCss(['text-title'])
  expect(declarations(css, '.text-title')['overflow-wrap']).toBe('break-word')
})

it("le message d'une œuvre indisponible est visible sans survol", () => {
  const css = parse(imageGallery)
    .descriptor.styles.map(({ content }) => content)
    .join('')
  const banner = declarations(css, '.artwork-link[data-banner]::before')
  expect(banner.content).toBe('attr(data-banner)')
  expect(banner.opacity).toBeUndefined()
  expect(css).not.toContain('[data-banner]:hover')
})
