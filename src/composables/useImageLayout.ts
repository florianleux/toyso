import { computed } from 'vue'
import type { Artwork } from '@/types/artwork'

interface PortraitRow<T extends Artwork = Artwork> {
  type: 'portrait'
  images: T[]
}

interface LandscapeRowItem<T extends Artwork = Artwork> {
  type: 'landscape' | 'portrait'
  image?: T
  images?: T[]
}

interface LandscapeRow<T extends Artwork = Artwork> {
  type: 'landscape'
  items: LandscapeRowItem<T>[]
}

export type ImageRow<T extends Artwork = Artwork> = PortraitRow<T> | LandscapeRow<T>

// Mélange de Fisher-Yates, sans modifier le tableau d'origine
export function shuffle<T>(array: readonly T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j]!, shuffled[i]!]
  }
  return shuffled
}

export function useImageLayout<T extends Artwork = Artwork>(illustrations: T[]) {
  const imageRows = computed<ImageRow<T>[]>(() => {
    const portraitIllustrations = illustrations.filter((img) => img.ratio === 'portrait')
    const landscapeIllustrations = illustrations.filter((img) => img.ratio === 'landscape')

    const rows: ImageRow<T>[] = []
    let portraitIndex = 0
    let landscapeIndex = 0

    const totalImages = illustrations.length
    let processedImages = 0

    while (processedImages < totalImages) {
      if (rows.length % 2 === 0) {
        const portraitRow = createPortraitRow(
          portraitIllustrations,
          landscapeIllustrations,
          portraitIndex,
          landscapeIndex,
          totalImages,
          processedImages
        )

        portraitIndex = portraitRow.newPortraitIndex
        landscapeIndex = portraitRow.newLandscapeIndex
        processedImages = portraitRow.newProcessedImages

        if (portraitRow.images.length > 0) {
          rows.push({ type: 'portrait', images: portraitRow.images })
        }
      } else {
        const landscapeRow = createLandscapeRow(
          portraitIllustrations,
          landscapeIllustrations,
          portraitIndex,
          landscapeIndex,
          totalImages,
          processedImages
        )

        portraitIndex = landscapeRow.newPortraitIndex
        landscapeIndex = landscapeRow.newLandscapeIndex
        processedImages = landscapeRow.newProcessedImages

        if (landscapeRow.items.length > 0) {
          rows.push({ type: 'landscape', items: landscapeRow.items })
        }
      }
    }

    return rows
  })

  return { imageRows }
}

function createPortraitRow<T extends Artwork>(
  portraitIllustrations: T[],
  landscapeIllustrations: T[],
  portraitIndex: number,
  landscapeIndex: number,
  totalImages: number,
  processedImages: number
) {
  const portraitRow: T[] = []

  for (let i = 0; i < 4 && processedImages < totalImages; i++) {
    if (portraitIndex < portraitIllustrations.length) {
      portraitRow.push(portraitIllustrations[portraitIndex]!)
      portraitIndex++
      processedImages++
    } else if (landscapeIndex < landscapeIllustrations.length) {
      portraitRow.push(landscapeIllustrations[landscapeIndex]!)
      landscapeIndex++
      processedImages++
    }
  }

  return {
    images: portraitRow,
    newPortraitIndex: portraitIndex,
    newLandscapeIndex: landscapeIndex,
    newProcessedImages: processedImages,
  }
}

function createLandscapeRow<T extends Artwork>(
  portraitIllustrations: T[],
  landscapeIllustrations: T[],
  portraitIndex: number,
  landscapeIndex: number,
  totalImages: number,
  processedImages: number
) {
  const landscapeRow: LandscapeRowItem<T>[] = []

  for (let i = 0; i < 2 && processedImages < totalImages; i++) {
    if (landscapeIndex < landscapeIllustrations.length) {
      landscapeRow.push({
        type: 'landscape',
        image: landscapeIllustrations[landscapeIndex]!,
      })
      landscapeIndex++
      processedImages++
    } else {
      const portraits: T[] = []
      for (
        let j = 0;
        j < 2 && portraitIndex < portraitIllustrations.length && processedImages < totalImages;
        j++
      ) {
        portraits.push(portraitIllustrations[portraitIndex]!)
        portraitIndex++
        processedImages++
      }

      if (portraits.length > 0) {
        landscapeRow.push({
          type: 'portrait',
          images: portraits,
        })
      }
    }
  }

  return {
    items: landscapeRow,
    newPortraitIndex: portraitIndex,
    newLandscapeIndex: landscapeIndex,
    newProcessedImages: processedImages,
  }
}

// Garde l'ordre donné, sans alterner portraits et paysages comme useImageLayout : lignes de 4
// colonnes remplies dans l'ordre, un portrait prend 1 colonne, un paysage 2
export function orderedRows<T extends Artwork>(artworks: T[]): ImageRow<T>[] {
  const rows: LandscapeRow<T>[] = []
  let width = 4
  for (const artwork of artworks) {
    const span = artwork.ratio === 'landscape' ? 2 : 1
    if (width + span > 4) {
      rows.push({ type: 'landscape', items: [] })
      width = 0
    }
    rows[rows.length - 1]!.items.push(
      span === 2 ? { type: 'landscape', image: artwork } : { type: 'portrait', images: [artwork] }
    )
    width += span
  }
  return rows
}
