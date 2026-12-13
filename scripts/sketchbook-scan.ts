/**
 * Calculs sur les scans de carnet, sans fichier : testés dans scripts/__tests__.
 * Les images sont des buffers RGBA bruts (4 octets par pixel), comme les donne sharp `.raw()`.
 * Les scans sont faits sur fond noir (carton noir posé sur le carnet) : voir docs/carnets.md.
 */

// Pixel plus sombre que ça sur ses trois canaux : le fond noir du scan
const DARK = 80
// Pixel plus clair que ça : du papier. Entre les deux : le bord du papier, en partie transparent
const PAPER = 200
// Taille de la zone de chaque coin où le fond est détouré, en px sur une page de 1200 px de haut.
// Les coins du carnet 1 ont un rayon de 85 px au plus. Plus loin, un trait noir qui touche le coin
// est un dessin, pas le fond
const CORNER_BOX = 120

function lightness(data: Uint8Array, width: number, x: number, y: number): number {
  const i = (y * width + x) * 4
  return Math.min(data[i]!, data[i + 1]!, data[i + 2]!)
}

// Colonne de la reliure d'une double page : la plus sombre en moyenne (l'ombre du pli court sur
// toute la hauteur), cherchée dans la bande centrale, entre 40 et 60 % de la largeur.
// ponytail: un dessin très sombre collé au pli peut la décaler, couper à la main si c'est le cas
export function spineColumn(data: Uint8Array, width: number, height: number): number {
  let best = Math.floor(width / 2)
  let bestSum = Infinity
  for (let x = Math.floor(width * 0.4); x < Math.ceil(width * 0.6); x++) {
    let sum = 0
    for (let y = 0; y < height; y++) sum += lightness(data, width, x, y)
    if (sum < bestSum) [best, bestSum] = [x, sum]
  }
  return best
}

// Coins arrondis réels des pages : le fond noir qui reste dans les coins après le recadrage
// devient transparent. Depuis chaque coin, on remplit de proche en proche les pixels sombres
// (le fond) sans sortir de la zone du coin. Le papier les arrête. Les pixels du bord du papier,
// à moitié sur le fond, deviennent en partie transparents (bord adouci).
// Modifie `data` et rend, pour chaque coin, le rayon de l'arrondi déduit de la surface détourée
// (0 = coin franc, côté reliure par exemple) : haut gauche, haut droite, bas gauche, bas droite
export function clearCorners(
  data: Uint8Array,
  width: number,
  height: number,
  box = CORNER_BOX
): number[] {
  const corners = [
    [0, 0],
    [width - 1, 0],
    [0, height - 1],
    [width - 1, height - 1],
  ] as const
  return corners.map(([cx, cy]) => {
    const inBox = (x: number, y: number) =>
      x >= 0 &&
      y >= 0 &&
      x < width &&
      y < height &&
      Math.abs(x - cx) < box &&
      Math.abs(y - cy) < box
    const cleared = new Set<number>()
    const stack: [number, number][] = [[cx, cy]]
    while (stack.length > 0) {
      const [x, y] = stack.pop()!
      const key = y * width + x
      if (!inBox(x, y) || cleared.has(key) || lightness(data, width, x, y) >= DARK) continue
      cleared.add(key)
      data[key * 4 + 3] = 0
      stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1])
    }
    // Bord adouci : un pixel voisin du fond est transparent à proportion de sa noirceur
    for (const key of cleared) {
      const x = key % width
      const y = Math.floor(key / width)
      for (const [nx, ny] of [
        [x + 1, y],
        [x - 1, y],
        [x, y + 1],
        [x, y - 1],
      ] as const) {
        if (!inBox(nx, ny) || cleared.has(ny * width + nx)) continue
        const t = (lightness(data, width, nx, ny) - DARK) / (PAPER - DARK)
        const i = (ny * width + nx) * 4 + 3
        data[i] = Math.min(data[i]!, Math.round(255 * Math.min(1, Math.max(0, t))))
      }
    }
    // Surface hors d'un quart de cercle de rayon r, dans son carré : r²(1 - π/4)
    return Math.round(Math.sqrt(cleared.size / (1 - Math.PI / 4)))
  })
}
