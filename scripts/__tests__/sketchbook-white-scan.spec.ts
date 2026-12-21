import { describe, expect, it } from 'vitest'
import {
  fitLine,
  PAGE_HEIGHT,
  PAGE_WIDTH,
  quadTransform,
  renderPage,
  type Measure,
} from '../sketchbook-white-scan.ts'

describe('fitLine', () => {
  it('ignore un dessin qui touche le bord sur un quart de la page', () => {
    const line = fitLine(
      Array.from({ length: 100 }, (_, i) => [i * 16, i < 25 ? 900 : 300 + i * 16 * 0.01])
    )
    expect(line?.a).toBeCloseTo(300, 0)
    expect(line?.b).toBeCloseTo(0.01, 3)
    expect(line?.n).toBeCloseTo(0.75, 2)
  })

  it('rend null sans assez de points', () => {
    expect(fitLine([[0, 0]])).toBeNull()
  })
})

describe('quadTransform', () => {
  it('envoie les quatre coins du carré sur ceux du quadrilatère', () => {
    const toScan = quadTransform([
      [10, 20],
      [110, 25],
      [105, 220],
      [8, 210],
    ])
    const corners = [toScan(0, 0), toScan(1, 0), toScan(1, 1), toScan(0, 1)].flat()
    const expected = [10, 20, 110, 25, 105, 220, 8, 210]
    corners.forEach((value, i) => expect(value).toBeCloseTo(expected[i], 6))
  })
})

describe('renderPage', () => {
  // Page de 446 × 600 px de scan, coupée à 500 px : le bas manque
  const width = 500
  const height = 500
  const measure: Measure = {
    width,
    height,
    pageHeight: 600,
    top: { a: 0, b: 0, n: 1 },
    bottom: { a: 600, b: 0, n: 1 },
    bottomFound: false,
    left: 0,
    right: 446,
  }
  const data = new Uint8Array(width * height * 3).fill(200)
  // Trait noir à mi-hauteur de la page, dans la moitié gauche
  for (let y = 295; y < 305; y++) data.fill(0, y * width * 3, (y * width + 200) * 3)
  const render = (rotate: boolean) =>
    renderPage({ data, width, height }, measure, {
      side: { left: 0 },
      rotate,
      roundLeft: rotate,
      fix: { refine: false },
    })
  const pixel = (page: Buffer, x: number, y: number) => page[(y * PAGE_WIDTH + x) * 4]

  it("complète le bas en blanc sans étirer l'image", () => {
    const { page, missing } = render(false)
    expect(missing[2]).toBe(96)
    expect(pixel(page, 600, PAGE_HEIGHT - 60)).toBe(252)
    // Le trait reste à mi-hauteur : l'échelle n'a pas bougé
    expect(pixel(page, 200, PAGE_HEIGHT / 2)).toBeLessThan(20)
    expect(pixel(page, 600, PAGE_HEIGHT / 2)).toBe(200)
  })

  it('remet un verso à l’endroit et arrondit ses coins à gauche', () => {
    const { page } = render(true)
    expect(pixel(page, 600, 60)).toBe(252)
    expect(pixel(page, 692, PAGE_HEIGHT / 2)).toBeLessThan(20)
    expect(page[3]).toBe(0)
    expect(page[(PAGE_WIDTH - 1) * 4 + 3]).toBe(255)
  })
})
