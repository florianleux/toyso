import { describe, expect, it } from 'vitest'
import { srcset, variantPath } from '../responsiveImage'

describe('variantPath', () => {
  it('range chaque largeur dans un dossier miroir de public/', () => {
    expect(variantPath('/studies/a.webp', 400)).toBe('/_sizes/400/studies/a.webp')
  })
})

describe('srcset', () => {
  const widths = { '/studies/a.webp': [400, 900, 2388] }

  it("propose les variantes et l'original, chacun avec sa vraie largeur", () => {
    expect(srcset('/studies/a.webp', widths)).toBe(
      '/_sizes/400/studies/a.webp 400w, /_sizes/900/studies/a.webp 900w, /studies/a.webp 2388w'
    )
  })

  it("n'en propose aucun pour une image sans variante : l'original seul, pas de 404", () => {
    expect(srcset('/traditional/worker.webp', widths)).toBeUndefined()
  })
})
