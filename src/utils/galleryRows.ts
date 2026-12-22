import type { ResolvedArtwork } from '../types/artwork'

interface GalleryCell {
  artwork: ResolvedArtwork
  // Colonnes occupées, sur les 4 de la ligne
  span: 1 | 2
}

// alternate : une ligne de 4 portraits, puis une de 2 paysages
// shuffled : mélange la liste, puis alterne
// given : l'ordre de la liste, un paysage toujours sur 2 colonnes
export type GalleryOrder = 'alternate' | 'shuffled' | 'given'

export function galleryRows(
  artworks: readonly ResolvedArtwork[],
  order: GalleryOrder
): GalleryCell[][] {
  if (order === 'given') return givenRows(artworks)
  return alternateRows(order === 'shuffled' ? shuffle(artworks) : artworks)
}

// Mélange de Fisher-Yates, sans modifier le tableau d'origine
function shuffle(artworks: readonly ResolvedArtwork[]): ResolvedArtwork[] {
  const shuffled = [...artworks]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!]
  }
  return shuffled
}

function alternateRows(artworks: readonly ResolvedArtwork[]): GalleryCell[][] {
  const portraits = artworks.filter(({ ratio }) => ratio === 'portrait')
  const landscapes = artworks.filter(({ ratio }) => ratio === 'landscape')
  const rows: GalleryCell[][] = []
  while (portraits.length + landscapes.length > 0) {
    const portraitRow = rows.length % 2 === 0
    const wide = portraitRow ? [] : landscapes.splice(0, 2)
    const narrow = portraits.splice(0, 4 - 2 * wide.length)
    // Plus assez de portraits : des paysages finissent la ligne de portraits, sur 1 colonne
    if (portraitRow) narrow.push(...landscapes.splice(0, 4 - narrow.length))
    rows.push([
      ...wide.map((artwork) => ({ artwork, span: 2 as const })),
      ...narrow.map((artwork) => ({ artwork, span: 1 as const })),
    ])
  }
  return rows
}

// Garde l'ordre donné : un portrait prend 1 colonne, un paysage 2
function givenRows(artworks: readonly ResolvedArtwork[]): GalleryCell[][] {
  const rows: GalleryCell[][] = []
  let width = 4
  for (const artwork of artworks) {
    const span = artwork.ratio === 'landscape' ? 2 : 1
    if (width + span > 4) {
      rows.push([])
      width = 0
    }
    rows[rows.length - 1]!.push({ artwork, span })
    width += span
  }
  return rows
}
