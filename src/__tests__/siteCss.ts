import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { compile } from 'tailwindcss'

// CSS du site, avec celui que Tailwind génère pour ces classes
export async function siteCss(classes: string[] = []) {
  const { resolve } = createRequire(import.meta.url)
  const read = (path: string) => readFileSync(path, 'utf8')
  const { build } = await compile(read(resolve('../style.css')), {
    loadStylesheet: async (id) => {
      const path = resolve(`${id}/index.css`)
      return { path, base: '', content: read(path) }
    },
  })
  return build(classes)
}

// Couleur d'une variable de style.css, en [rouge, vert, bleu]
export const colorOf = (css: string, variable: string) =>
  new RegExp(`${variable}: #(..)(..)(..);`)
    .exec(css)!
    .slice(1)
    .map((hex) => parseInt(hex, 16))

// Formule de contraste des WCAG
const luminance = (color: number[]) => {
  const [r, g, b] = color.map((value) =>
    value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4
  )
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}
const contrast = (a: number[], b: number[]) => {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (light! + 0.05) / (dark! + 0.05)
}

// Plus petit contraste d'une couleur sur le fond du site et les lignes de sa grille, en clair et en
// sombre : le mode sombre inverse les couleurs de l'écran, sauf celles des éléments placés
// au-dessus de son calque (aboveOverlay)
export const lowestContrast = (
  css: string,
  color: number[],
  { opacity = 1, aboveOverlay = false } = {}
) =>
  Math.min(
    ...['--color-background', '--color-grid-line', '--color-grid-line-alt'].flatMap((variable) => {
      const background = colorOf(css, variable)
      const shown = color.map((value, i) => value * opacity + background[i]! * (1 - opacity))
      const invert = (rgb: number[]) => rgb.map((value) => 255 - value)
      return [
        contrast(shown, background),
        contrast(aboveOverlay ? shown : invert(shown), invert(background)),
      ]
    })
  )
