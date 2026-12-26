export interface Artwork {
  fileName: string
  title: string
  // Ce que montre l'image, lu comme alt : une phrase, 150 caractères au plus. Reprend le texte écrit
  // dessus. Obligatoire, sauf pour les carnets (« Couverture du carnet… »)
  description?: string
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

export interface ArtworkCollection {
  folderName: string
  artworks: Artwork[]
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
  // Œuvre indisponible : image grisée, ce message s'affiche dessus (ex. « Bientôt disponible »)
  banner?: string
}
