import { describe, expect, it } from 'vitest'
import { clearCorners, spineColumn } from '../sketchbook-scan.ts'

// Image RGBA blanche (le papier), puis des pixels d'une autre teinte posés à la main
function image(width: number, height: number, pixels: [number, number][] = [], value = 128) {
  const data = new Uint8Array(width * height * 4).fill(255)
  for (const [x, y] of pixels) data.fill(value, (y * width + x) * 4, (y * width + x) * 4 + 3)
  return data
}

// Fond noir hors d'un quart de cercle de rayon r, dans le coin haut gauche
function blackCorner(r: number): [number, number][] {
  const pixels: [number, number][] = []
  for (let y = 0; y < r; y++)
    for (let x = 0; x < r; x++) if (Math.hypot(x - r, y - r) > r + 0.5) pixels.push([x, y])
  return pixels
}

describe('spineColumn', () => {
  it('trouve la colonne la plus sombre au centre', () => {
    const column = Array.from({ length: 10 }, (_, y): [number, number] => [47, y])
    expect(spineColumn(image(100, 10, column), 100, 10)).toBe(47)
  })

  it('ignore une colonne sombre hors de la bande centrale (bord du scan)', () => {
    const edge = Array.from({ length: 10 }, (_, y): [number, number] => [5, y])
    expect(spineColumn(image(100, 10, edge), 100, 10)).toBe(40)
  })
})

describe('clearCorners', () => {
  it('rend transparent le fond noir du coin et retrouve le rayon', () => {
    const data = image(200, 200, blackCorner(40), 0)
    const [topLeft, ...others] = clearCorners(data, 200, 200)
    expect(topLeft).toBeGreaterThan(35)
    expect(topLeft).toBeLessThan(45)
    expect(others).toEqual([0, 0, 0])
    expect(data[3]).toBe(0) // pixel du coin : transparent
    expect(data[(50 * 200 + 50) * 4 + 3]).toBe(255) // dans la page : opaque
  })

  it('garde un trait noir de dessin qui ne touche pas le fond du coin', () => {
    const ink = Array.from({ length: 20 }, (_, i): [number, number] => [30 + i, 30])
    const data = image(200, 200, ink, 0)
    expect(clearCorners(data, 200, 200)).toEqual([0, 0, 0, 0])
    expect(data[(30 * 200 + 30) * 4 + 3]).toBe(255)
  })

  it('ne détoure pas au-delà de la zone du coin (dessin noir à fond perdu)', () => {
    const bleed = Array.from({ length: 200 }, (_, x): [number, number] => [x, 0])
    const data = image(200, 200, bleed, 0)
    clearCorners(data, 200, 200, 50)
    expect(data[(0 * 200 + 100) * 4 + 3]).toBe(255) // milieu du bord haut : gardé
  })
})
