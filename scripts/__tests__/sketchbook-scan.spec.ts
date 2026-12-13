import { describe, expect, it } from 'vitest'
import { roundCorners, spineColumn } from '../sketchbook-scan.ts'

// Image RGBA unie, puis des pixels gris posés à la main
function image(width: number, height: number, gray: [number, number][] = []) {
  const data = new Uint8Array(width * height * 4).fill(255)
  for (const [x, y] of gray) data.fill(128, (y * width + x) * 4, (y * width + x) * 4 + 3)
  return data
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

describe('roundCorners', () => {
  it('rend transparent le blanc hors du bord arrondi', () => {
    // Trait du bord à 5 px du coin haut gauche, sur la diagonale : rayon 5·(2+√2) ≈ 17
    const data = image(100, 100, [[5, 5]])
    expect(roundCorners(data, 100, 100)).toEqual([17, 0, 0, 0])
    expect(data[3]).toBe(0) // pixel du coin : transparent
    expect(data[(10 * 100 + 10) * 4 + 3]).toBe(255) // dans la page : opaque
  })

  it('laisse un coin sans trait proche (dessin, pas le bord du papier)', () => {
    const data = image(100, 100, [[40, 40]])
    expect(roundCorners(data, 100, 100)).toEqual([0, 0, 0, 0])
    expect(data[3]).toBe(255)
  })
})
