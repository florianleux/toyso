import { existsSync, readdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { leftPage, readCarnets, withPages } from '../carnets.ts'

const carnets = readCarnets()

describe('leftPage', () => {
  const carnet = { id: '13', pages: 119, spreads: [[91, 92]] as [number, number][] }

  it('donne le verso du dessin précédent', () => {
    expect(leftPage(carnet, 50, 8)).toBe(9)
  })
  it('donne la page 1 avant le premier dessin', () => {
    expect(leftPage(carnet, 32)).toBe(1)
  })
  it('garde une double page face à face, quel que soit le dessin précédent', () => {
    expect(leftPage(carnet, 92, 8)).toBe(91)
    expect(leftPage(carnet, 92, 40)).toBe(91)
    expect(leftPage(carnet, 92)).toBe(91)
  })
})

describe('withPages', () => {
  const json = '[\n  { "id": "1", "pages": 0 },\n  { "id": "11", "title": "A", "pages": 5 }\n]\n'

  it('change un seul carnet', () => {
    expect(withPages(json, '1', 91)).toBe(json.replace('"pages": 0', '"pages": 91'))
    expect(withPages(json, '11', 7)).toBe(json.replace('"pages": 5', '"pages": 7'))
  })
  it('refuse un carnet sans fiche', () => {
    expect(() => withPages(json, '2', 3)).toThrow('Carnet 2 absent')
  })
})

describe('carnets.json', () => {
  it.each(carnets)('carnet $id : pages comme dans public/sketchbooks/', ({ id, pages }) => {
    const dir = resolve(import.meta.dirname, '../../public/sketchbooks', id)
    const files = existsSync(dir) ? readdirSync(dir).filter((file) => /^\d+\.webp$/.test(file)) : []
    const expected = pages ? Array.from({ length: pages + 1 }, (_, n) => `${n}.webp`) : []
    expect(files.sort()).toEqual(expected.sort())
  })
})
