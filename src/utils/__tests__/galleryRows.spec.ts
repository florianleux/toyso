import { afterEach, describe, expect, it, vi } from 'vitest'
import { galleryRows } from '../galleryRows'
import type { ResolvedArtwork } from '@/types/artwork'

// 'p1 l1' : un portrait puis un paysage
const arts = (names: string): ResolvedArtwork[] =>
  names.split(' ').map((name) => ({
    fileName: name,
    title: name,
    ratio: name.startsWith('l') ? 'landscape' : 'portrait',
    src: name,
    alt: name,
  }))

// Une ligne par chaîne, ':2' après une œuvre large de 2 colonnes
const layout = (...args: Parameters<typeof galleryRows>) =>
  galleryRows(...args).map((row) =>
    row.map(({ artwork, span }) => artwork.fileName + (span === 2 ? ':2' : '')).join(' ')
  )

describe('galleryRows, ordre donné', () => {
  it('remplit des lignes de 4 colonnes dans l’ordre, un paysage en prend 2', () => {
    expect(layout(arts('p1 p2 l1 p3 l2 l3'), 'given')).toEqual(['p1 p2 l1:2', 'p3 l2:2', 'l3:2'])
  })
})

describe('galleryRows, ordre alterné', () => {
  it('alterne 4 portraits et 2 paysages', () => {
    expect(layout(arts('l1 l2 p1 p2 p3 p4 p5 p6 p7 p8'), 'alternate')).toEqual([
      'p1 p2 p3 p4',
      'l1:2 l2:2',
      'p5 p6 p7 p8',
    ])
  })

  it('complète une ligne de portraits avec des paysages sur 1 colonne', () => {
    expect(layout(arts('p1 p2 l1 l2 l3 l4'), 'alternate')).toEqual(['p1 p2 l1 l2', 'l3:2 l4:2'])
  })

  it('complète une ligne de paysages avec des portraits', () => {
    expect(layout(arts('l1 p1 p2 p3 p4 p5 p6 p7'), 'alternate')).toEqual([
      'p1 p2 p3 p4',
      'l1:2 p5 p6',
      'p7',
    ])
  })

  it('range 4 par ligne une liste de portraits', () => {
    expect(layout(arts('p1 p2 p3 p4 p5 p6 p7 p8 p9'), 'alternate')).toEqual([
      'p1 p2 p3 p4',
      'p5 p6 p7 p8',
      'p9',
    ])
  })

  it('range par 4 puis par 2 une liste de paysages', () => {
    expect(layout(arts('l1 l2 l3 l4 l5 l6 l7'), 'alternate')).toEqual([
      'l1 l2 l3 l4',
      'l5:2 l6:2',
      'l7',
    ])
  })

  it('ne rend aucune ligne pour une liste vide', () => {
    expect(layout([], 'alternate')).toEqual([])
  })
})

describe('galleryRows, ordre mélangé', () => {
  afterEach(() => vi.restoreAllMocks())

  it('mélange, puis alterne, sans toucher à la liste reçue', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0)
    const artworks = arts('p1 p2 p3 p4 l1 l2')
    // Fisher-Yates avec un tirage toujours à 0 : chaque œuvre recule d'un rang
    expect(layout(artworks, 'shuffled')).toEqual(['p2 p3 p4 p1', 'l1:2 l2:2'])
    expect(artworks).toEqual(arts('p1 p2 p3 p4 l1 l2'))
  })
})

it.each(['alternate', 'shuffled', 'given'] as const)(
  'galleryRows, ordre %s : sort chaque œuvre une fois et une seule',
  (order) => {
    const names = 'p1 l1 p2 p3 l2 p4 p5 l3 p6 p7 l4'
    const rendered = galleryRows(arts(names), order)
      .flat()
      .map(({ artwork }) => artwork.fileName)
    expect(rendered.sort()).toEqual(names.split(' ').sort())
  }
)
