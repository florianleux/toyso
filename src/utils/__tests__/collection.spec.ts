import { describe, expect, it } from 'vitest'
import type { ArtworkCollection } from '../../types/artwork'
import { detailPaths, pageUrls, randomOtherRoute } from '../collection'

const carnets: ArtworkCollection = {
  folderName: 'sketchbooks',
  altKind: 'sketchbook',
  detail: { basePath: '/art/sketchbooks', routeName: 'sketchbook' },
  artworks: [
    { fileName: '1', title: '', ratio: 'portrait', pages: 91 },
    { fileName: '2', title: '', ratio: 'portrait', pages: 0 },
  ],
}

describe('pageUrls', () => {
  it('liste la couverture (0) puis les pages, dans le dossier du carnet', () => {
    expect(pageUrls(carnets, { fileName: '4', title: '', ratio: 'portrait', pages: 3 })).toEqual([
      '/sketchbooks/4/0.webp',
      '/sketchbooks/4/1.webp',
      '/sketchbooks/4/2.webp',
      '/sketchbooks/4/3.webp',
    ])
  })

  it("ne renvoie rien pour un carnet qui n'a que sa couverture", () => {
    expect(pageUrls(carnets, { fileName: '2', title: '', ratio: 'portrait', pages: 0 })).toEqual([])
  })
})

describe('detailPaths', () => {
  it("n'ouvre pas de page détail pour un carnet réduit à sa couverture", () => {
    expect(detailPaths(carnets)).toEqual(['/art/sketchbooks/1'])
  })

  it("n'ouvre pas de page détail pour une œuvre noDetail", () => {
    const illustrations: ArtworkCollection = {
      folderName: 'illustrations',
      altKind: 'illustration',
      detail: { basePath: '/art/illustrations', routeName: 'illustration' },
      artworks: [
        { fileName: 'abyss', title: 'Abyss', ratio: 'portrait' },
        { fileName: 'ebibi', title: 'Ebibi', ratio: 'portrait', noDetail: true },
      ],
    }
    expect(detailPaths(illustrations)).toEqual(['/art/illustrations/abyss'])
  })
})

describe('randomOtherRoute', () => {
  it('ne tire jamais un carnet réduit à sa couverture', () => {
    for (let i = 0; i < 20; i++) {
      expect(randomOtherRoute(carnets, '1').params.id).toBe('1')
    }
  })
})
