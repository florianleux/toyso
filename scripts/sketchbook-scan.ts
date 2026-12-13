/**
 * Calculs sur les scans de carnet, sans fichier : testés dans scripts/__tests__.
 * Les images sont des buffers RGBA bruts (4 octets par pixel), comme les donne sharp `.raw()`.
 */

// Pixel plus clair que ça sur ses trois canaux : du blanc (papier ou fond du scanner)
const WHITE = 240
// Trait du bord à plus de MAX_U px du coin, sur la diagonale : ce n'est plus le bord mais un
// dessin (crayon près du coin). Le coin est alors laissé tel quel. 25 px = rayon de 85 px au plus
const MAX_U = 25

function darkness(data: Uint8Array, width: number, x: number, y: number): number {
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
    for (let y = 0; y < height; y++) sum += darkness(data, width, x, y)
    if (sum < bestSum) [best, bestSum] = [x, sum]
  }
  return best
}

// Coins arrondis réels des pages : le fond blanc du scanner autour devient transparent.
// Pour chaque coin, on avance sur la diagonale jusqu'au trait gris du bord du papier (distance u).
// Le bord est un quart de cercle de rayon r : u = r(√2-1)/√2 en pas de diagonale, d'où
// r = u·(2+√2). Tout ce qui est hors de ce cercle, dans le coin, devient transparent (bord adouci
// sur 1 px). Coin côté reliure : déjà sombre (ombre du pli), u < 2, laissé tel quel.
// Modifie `data` et rend le rayon de chaque coin (0 = laissé tel quel) :
// haut gauche, haut droite, bas gauche, bas droite
export function roundCorners(data: Uint8Array, width: number, height: number): number[] {
  const corners = [
    [0, 0, 1, 1],
    [width - 1, 0, -1, 1],
    [0, height - 1, 1, -1],
    [width - 1, height - 1, -1, -1],
  ] as const
  return corners.map(([cx, cy, dx, dy]) => {
    let u = 0
    while (u <= MAX_U && darkness(data, width, cx + dx * u, cy + dy * u) >= WHITE) u++
    if (u > MAX_U || u < 2) return 0
    const r = u * (2 + Math.SQRT2)
    // Centre du cercle, à r du coin sur chaque axe
    const ox = cx + dx * r
    const oy = cy + dy * r
    for (let v = 0; v < Math.ceil(r); v++) {
      for (let w = 0; w < Math.ceil(r); w++) {
        const x = cx + dx * w
        const y = cy + dy * v
        const outside = Math.hypot(x - ox, y - oy) - r
        const i = (y * width + x) * 4 + 3
        data[i] = Math.min(data[i]!, Math.round(255 * Math.min(1, Math.max(0, 0.5 - outside))))
      }
    }
    return Math.round(r)
  })
}
