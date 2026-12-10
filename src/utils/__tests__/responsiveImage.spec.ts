import { describe, expect, it } from 'vitest'
import { srcset, variantPath } from '../responsiveImage'

describe('variantPath', () => {
  it('range la variante 900 px dans un dossier miroir de public/', () => {
    expect(variantPath('/studies/a.webp')).toBe('/_sizes/900/studies/a.webp')
  })
})

describe('srcset', () => {
  const widths = { '/studies/a.webp': 2388 }

  it("propose la variante 900 px et l'original avec sa vraie largeur", () => {
    expect(srcset('/studies/a.webp', widths)).toBe(
      '/_sizes/900/studies/a.webp 900w, /studies/a.webp 2388w'
    )
  })

  it("n'en propose aucun pour une image sans variante : l'original seul, pas de 404", () => {
    expect(srcset('/traditional/worker.webp', widths)).toBeUndefined()
  })
})
