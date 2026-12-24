export interface Artwork {
  fileName: string
  title: string
  ratio: 'portrait' | 'landscape'
  // Carnets : nombre de pages intérieures, rangées dans /<folderName>/<fileName>/1.webp, 2.webp…
  // (0.webp : la couverture du livre)
  // 0 = couverture seule, pas de page détail
  pages?: number
  // Œuvre visible dans la galerie seulement (ex. illustration sans croquis, encrage ni timelapse)
  noDetail?: boolean
  // Œuvre animée : la galerie lit /<folderName>/<fileName>.mp4, avec un bouton pause
  video?: boolean
}

export type AltKind =
  | 'illustration'
  | 'animation'
  | 'traditional'
  | 'study'
  | 'character'
  | 'sketchbook'
  | 'default'

export interface ArtworkCollection {
  folderName: string
  artworks: Artwork[]
  altKind: AltKind
  // Toutes les œuvres sont animées. La première garde aussi son .webp, l'image de partage de la
  // collection
  video?: boolean
  // Présents seulement pour les collections qui ont une page détail par œuvre
  detail?: {
    basePath: string
    routeName: string
  }
}

// Une œuvre prête à afficher : chemin du média, alt et lien déjà résolus par sa collection
export interface ResolvedArtwork extends Artwork {
  src: string
  alt: string
  to?: string
  // Œuvre indisponible : image grisée, ce message s'affiche au survol (ex. « Bientôt disponible »)
  banner?: string
}
