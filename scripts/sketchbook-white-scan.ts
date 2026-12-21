/**
 * Calculs sur les scans de carnet à fond blanc (couvercle du scanner fermé, papier blanc sur blanc),
 * sans fichier. Le bord du papier s'y voit à peine : on le mesure, puis on redresse la page.
 * Les scans sont des buffers bruts sharp. Mode d'emploi : .claude/skills/scans-carnet/SKILL.md.
 * Pour un scan sur fond noir : sketchbook-scan.ts.
 */

// Format de toutes les pages du site, celui du carnet 1
export const PAGE_WIDTH = 892
export const PAGE_HEIGHT = 1200
// Rayon des coins arrondis côté tranche, en px de page
const CORNER_RADIUS = 50
// Rogné sur chaque bord, en px de scan : l'arête du papier elle-même
const INSET = 4
// Blanc du papier scanné, couleur du canevas là où le scan s'arrête avant la page
const PAPER_WHITE = 252
// Largeur des bandes du scan où l'on cherche la reliure (gauche) et la tranche (droite)
export const SIDE_WIDTH = 460

// Droite y = a + b·x ; n : part des points à moins de 4 px
export interface Line {
  a: number
  b: number
  n: number
}
type Point = [number, number]

export interface Raw {
  data: Uint8Array
  width: number
  height: number
}

const mean = (values: number[]) => values.reduce((sum, v) => sum + v, 0) / values.length
export const median = (values: number[]) => values.toSorted((a, b) => a - b)[values.length >> 1]

// Droite robuste : pente médiane (Theil-Sen), puis moindres carrés sur les points proches.
// Un dessin qui touche le bord donne des points faux, qu'elle ignore
export function fitLine(points: Point[]): Line | null {
  if (points.length < 10) return null
  const slopes: number[] = []
  for (let i = 0; i < points.length; i++)
    for (let j = i + 15; j < points.length; j += 7)
      slopes.push((points[j][1] - points[i][1]) / (points[j][0] - points[i][0]))
  if (slopes.length === 0) return null
  let b = median(slopes)
  let a = median(points.map(([x, y]) => y - b * x))
  for (let pass = 0; pass < 3; pass++) {
    const near = points.filter(([x, y]) => Math.abs(y - a - b * x) < (pass ? 4 : 12))
    if (near.length < 8) break
    const mx = mean(near.map(([x]) => x))
    const my = mean(near.map(([, y]) => y))
    b =
      near.reduce((sum, [x, y]) => sum + (x - mx) * (y - my), 0) /
      near.reduce((sum, [x]) => sum + (x - mx) ** 2, 0)
    a = my - b * mx
  }
  const inliers = points.filter(([x, y]) => Math.abs(y - a - b * x) < 4)
  return { a, b, n: inliers.length / points.length }
}

export interface Edges {
  top: Line | null
  bottom: Line | null
}

// Bords haut et bas du papier. Haut : premier saut de gris net. Bas : l'ombre noire sous la page
export function findEdges({ data, width, height }: Raw): Edges {
  const grey = (x: number, y: number) => {
    let sum = 0
    for (let i = -8; i < 8; i++) sum += data[y * width + x + i]
    return sum / 16
  }
  const top: Point[] = []
  const bottom: Point[] = []
  for (let x = Math.round(width * 0.18); x < width * 0.85; x += 16) {
    for (let y = 20; y < 900; y++) {
      if (Math.abs(grey(x, y + 3) - grey(x, y - 3)) <= 9) continue
      let edge = y
      let strongest = 0
      for (let k = 0; k < 8; k++) {
        const jump = Math.abs(grey(x, y + k + 2) - grey(x, y + k - 2))
        if (jump > strongest) [strongest, edge] = [jump, y + k]
      }
      top.push([x, edge])
      break
    }
    for (let y = height - 4; y > height - 700 && y > 4; y--) {
      if (grey(x, y) >= 110) continue
      let edge = y
      while (edge > y - 60 && grey(x, edge - 1) < grey(x, edge) + 40 && grey(x, edge) < 140) edge--
      bottom.push([x, edge])
      break
    }
  }
  return { top: fitLine(top), bottom: fitLine(bottom) }
}

// Hauteur de la page en px de scan, au milieu ; null si un des deux bords n'est pas sûr
export function edgeHeight({ top, bottom }: Edges, width: number): number | null {
  if (!top || !bottom || top.n < 0.7 || bottom.n < 0.7) return null
  return bottom.a - top.a + (bottom.b - top.b) * (width / 2)
}

export interface Measure {
  width: number
  height: number
  // Hauteur de page du carnet, en px de scan
  pageHeight: number
  top: Line
  bottom: Line
  // Bas mesuré, ou déduit du haut et de la hauteur du carnet (scan coupé, bord caché)
  bottomFound: boolean
  // Abscisses à mi-hauteur, -1 si rien trouvé
  left: number
  right: number
}

// Point du scan à `row` px sous le milieu de la page, dans le repère redressé
function straighten(m: Pick<Measure, 'width' | 'pageHeight' | 'top' | 'bottom'>) {
  const slope = (m.top.b + m.bottom.b) / 2
  const cx = m.width / 2
  const cy = m.top.a + m.top.b * cx + m.pageHeight / 2
  return { slope, cx, cy }
}

// Reliure à gauche (colonne la plus sombre) et tranche à droite (première arête franche en venant
// de l'intérieur). Un dessin à fond perdu trompe la tranche : à relire sur les bandes
export function findSides(raw: Raw, { top, bottom }: Edges, pageHeight: number): Measure {
  if (!top) throw new Error('bord haut introuvable')
  const { data, width, height } = raw
  const found = edgeHeight({ top, bottom }, width)
  const bottomFound = found !== null && Math.abs(found - pageHeight) < 25
  const base = { width, height, pageHeight, top, bottomFound }
  const line = bottomFound && bottom ? bottom : { ...top, a: top.a + pageHeight }
  const { slope, cx, cy } = straighten({ ...base, bottom: line })

  const ROWS = 60
  const profile = (x0: number) =>
    Array.from({ length: ROWS }, (_, r) => {
      const row = new Float32Array(SIDE_WIDTH)
      const start = 0.1 + (0.8 * r) / ROWS
      for (let u = 0; u < SIDE_WIDTH; u++) {
        let sum = 0
        let count = 0
        for (let q = 0; q < 20; q++) {
          const yr = cy + (start - 0.5) * pageHeight + q * 1.8
          const x = Math.round(x0 + u - slope * (yr - cy))
          const y = Math.round(yr + slope * (x - cx))
          if (x < 0 || x >= width || y < 0 || y >= height) continue
          sum += data[y * width + x]
          count++
        }
        row[u] = count ? sum / count : -1
      }
      return row
    })

  const rightRows = profile(width - SIDE_WIDTH)
  // Part des lignes où la colonne est une arête
  const score = new Float32Array(SIDE_WIDTH)
  for (let u = 6; u < SIDE_WIDTH - 6; u++) {
    let edges = 0
    let total = 0
    for (const row of rightRows) {
      if (row[u - 6] < 0 || row[u + 6] < 0) continue
      total++
      let sharpest = 0
      for (let j = -3; j <= 3; j++)
        sharpest = Math.max(sharpest, Math.abs(row[u + j] * 2 - row[u + j - 3] - row[u + j + 3]))
      if (sharpest > 5) edges++
    }
    score[u] = total > 20 ? edges / total : 0
  }
  let right = -1
  const first = score.findIndex((s) => s > 0.6)
  if (first >= 0) {
    let best = first
    for (let j = first; j < first + 8; j++) if (score[j] > score[best]) best = j
    right = width - SIDE_WIDTH + best
  }

  const leftRows = profile(0)
  const shade = (u: number) => {
    const values = leftRows.map((row) => row[u]).filter((v) => v >= 0)
    return values.length > 20 ? mean(values) : 255
  }
  let left = -1
  // Moins de 4 niveaux de creux : pas de reliure visible
  let deepest = 0
  for (let u = 12; u < SIDE_WIDTH - 12; u++) {
    const dip = Math.min(shade(u - 12), shade(u + 12)) - shade(u)
    if (dip > deepest) [deepest, left] = [dip, u]
  }
  if (deepest < 4) left = -1
  return { ...base, bottom: line, left, right }
}

// Bande redressée et contrastée d'un côté du scan, à l'échelle 1 en largeur : le bord s'y lit à l'œil
export function sideStrip({ data, width, height }: Raw, m: Measure, x0: number, rows: number) {
  const { slope, cx, cy } = straighten(m)
  const strip = Buffer.alloc(SIDE_WIDTH * rows * 3)
  for (let j = 0; j < rows; j++)
    for (let u = 0; u < SIDE_WIDTH; u++) {
      let sum = 0
      let count = 0
      for (let z = 0; z < 9; z++) {
        const yr = cy - m.pageHeight / 2 + ((j + z / 9) / rows) * m.pageHeight
        const x = Math.round(x0 + u - slope * (yr - cy))
        const y = Math.round(yr + slope * (x - cx))
        if (x < 0 || x >= width || y < 0 || y >= height) continue
        sum += data[y * width + x]
        count++
      }
      const grey = count ? Math.max(0, (sum / count - 255) * 2.5 + 255) : 0
      // Magenta : hors du scan
      strip.set(count ? [grey, grey, grey] : [255, 0, 255], (j * SIDE_WIDTH + u) * 3)
    }
  return strip
}

// Correction manuelle d'un scan, lue dans scripts/sketchbooks/<id>.json
export interface Fix {
  // Bords relus à l'œil, en px de scan. `right` peut dépasser la largeur : page plus large que le scan
  left?: number
  right?: number
  width?: number
  // false : `right` est exact, ne pas chercher l'arête autour
  refine?: boolean
  // Rogné en bas, pour une ombre restée sous la page
  bottomInset?: number
  // Papier teinté ou dessin à fond perdu : le raccord avec le canevas n'éclaircit pas le papier
  tinted?: boolean
  // Rectangle du scan [x0, y0, x1, y1] qui donne la couleur du canevas (carton)
  canvasFrom?: [number, number, number, number]
}

// Affine le bord droit : le décalage et l'inclinaison qui suivent le mieux l'arête du papier
function refineRight({ data, width, height }: Raw, m: Measure, start: number) {
  const ROWS = 48
  const { slope, cy } = straighten(m)
  const at = (q: number) => 0.08 + (0.84 * q) / ROWS - 0.5
  const rows = Array.from({ length: ROWS }, (_, q) => {
    const y0 = cy + at(q) * m.pageHeight
    const row = new Float32Array(141)
    for (let u = -70; u <= 70; u++) {
      let sum = 0
      let count = 0
      for (let e = 0; e < 12; e++) {
        const y = Math.round(y0 + e * 2)
        const x = Math.round(start + u - slope * (y - cy))
        if (x < 0 || x >= width || y < 0 || y >= height) continue
        const i = (y * width + x) * 3
        sum += (data[i] + data[i + 1] + data[i + 2]) / 3
        count++
      }
      row[u + 70] = count ? sum / count : NaN
    }
    return row
  })
  let best = -1
  let found = { right: start, tilt: 0 }
  for (let tilt = -40; tilt <= 40; tilt += 2)
    for (let offset = -14; offset <= 14; offset++) {
      let score = 0
      rows.forEach((row, q) => {
        const u = Math.round(offset + tilt * at(q)) + 70
        const edge = Math.abs(2 * row[u] - row[u - 3] - row[u + 3])
        if (edge > 2) score += Math.min(edge, 12)
      })
      score -= Math.abs(tilt) * 0.15 + Math.abs(offset) * 0.3
      if (score > best) [best, found] = [score, { right: start + offset, tilt }]
    }
  return found
}

// Carré unité -> quadrilatère (haut gauche, haut droite, bas droite, bas gauche)
export function quadTransform([p0, p1, p2, p3]: [Point, Point, Point, Point]) {
  const dx1 = p1[0] - p2[0]
  const dx2 = p3[0] - p2[0]
  const ex = p0[0] - p1[0] + p2[0] - p3[0]
  const dy1 = p1[1] - p2[1]
  const dy2 = p3[1] - p2[1]
  const ey = p0[1] - p1[1] + p2[1] - p3[1]
  const det = dx1 * dy2 - dx2 * dy1
  const g = (ex * dy2 - dx2 * ey) / det
  const h = (dx1 * ey - ex * dy1) / det
  return (u: number, v: number): Point => {
    const q = g * u + h * v + 1
    return [
      ((p1[0] - p0[0] + g * p1[0]) * u + (p3[0] - p0[0] + h * p3[0]) * v + p0[0]) / q,
      ((p1[1] - p0[1] + g * p1[1]) * u + (p3[1] - p0[1] + h * p3[1]) * v + p0[1]) / q,
    ]
  }
}

export interface PageOptions {
  // En px de scan : la reliure si elle est sûre, sinon la largeur de la page
  side: { left: number } | { width: number }
  // Verso : scanné tête en bas
  rotate: boolean
  roundLeft: boolean
  fix: Fix
}

// Page redressée au format du site, RGBA. Jamais étirée : ce qui manque au scan reste en canevas.
// `missing` : px de scan manquants à gauche, à droite et en bas
export function renderPage(raw: Raw, m: Measure, { side, rotate, roundLeft, fix }: PageOptions) {
  const { data, width, height } = raw
  const { slope, cy } = straighten(m)
  const start = fix.right ?? m.right
  const { right, tilt } =
    fix.refine === false ? { right: start, tilt: 0 } : refineRight(raw, m, start)
  const lean = -slope + tilt / m.pageHeight
  const left = 'left' in side ? side.left : right - side.width

  const corner = (line: Line, inset: number, x0: number): Point => {
    const a = line.a + inset
    const x = (x0 + lean * (a - cy)) / (1 - lean * line.b)
    return [x, a + line.b * x]
  }
  const bottomInset = -(fix.bottomInset ?? INSET)
  const p0 = corner(m.top, INSET, left)
  const p1 = corner(m.top, INSET, right - INSET)
  const p2 = corner(m.bottom, bottomInset, right - INSET)
  const p3 = corner(m.bottom, bottomInset, left)
  const toScan = quadTransform([p0, p1, p2, p3])
  const source = (px: number, py: number) => {
    const u = px / PAGE_WIDTH
    const v = py / PAGE_HEIGHT
    return rotate ? toScan(1 - u, 1 - v) : toScan(u, v)
  }

  const over = [
    -Math.min(p0[0], p3[0]),
    Math.max(p1[0], p2[0]) - width,
    Math.max(p2[1], p3[1]) - height,
  ]
  const cut = [over[0] > -1, over[1] > -3, over[2] > -3]
  const canvas = fix.canvasFrom ? averageColor(raw, fix.canvasFrom) : [252, 252, 252]

  const page = Buffer.alloc(PAGE_WIDTH * PAGE_HEIGHT * 4)
  // Distance, en px de page, au bord du scan du côté où il manque un morceau
  const distance = new Float32Array(PAGE_WIDTH * PAGE_HEIGHT)
  const SAMPLES = 3
  for (let y = 0; y < PAGE_HEIGHT; y++)
    for (let x = 0; x < PAGE_WIDTH; x++) {
      const [mx, my] = source(x + 0.5, y + 0.5)
      distance[y * PAGE_WIDTH + x] =
        (Math.min(
          cut[0] ? mx - 1 : 1e4,
          cut[1] ? width - 3 - mx : 1e4,
          cut[2] ? height - 3 - my : 1e4
        ) *
          PAGE_HEIGHT) /
        m.pageHeight
      let r = 0
      let g = 0
      let b = 0
      let inside = 0
      for (let j = 0; j < SAMPLES; j++)
        for (let k = 0; k < SAMPLES; k++) {
          const fx = x + (k + 0.5) / SAMPLES
          const fy = y + (j + 0.5) / SAMPLES
          const ex = roundLeft ? fx : PAGE_WIDTH - fx
          const ey = Math.min(fy, PAGE_HEIGHT - fy)
          if (
            ex > CORNER_RADIUS ||
            ey > CORNER_RADIUS ||
            Math.hypot(ex - CORNER_RADIUS, ey - CORNER_RADIUS) <= CORNER_RADIUS
          )
            inside++
          const [sx, sy] = source(fx, fy)
          if (sx < 1 || sy < 1 || sx > width - 3 || sy > height - 3) {
            r += canvas[0]
            g += canvas[1]
            b += canvas[2]
            continue
          }
          // Interpolation bilinéaire
          const ix = sx | 0
          const iy = sy | 0
          const ax = sx - ix
          const ay = sy - iy
          const i0 = (iy * width + ix) * 3
          const i1 = i0 + width * 3
          const w0 = (1 - ax) * (1 - ay)
          const w1 = ax * (1 - ay)
          const w2 = (1 - ax) * ay
          const w3 = ax * ay
          r += data[i0] * w0 + data[i0 + 3] * w1 + data[i1] * w2 + data[i1 + 3] * w3
          g += data[i0 + 1] * w0 + data[i0 + 4] * w1 + data[i1 + 1] * w2 + data[i1 + 4] * w3
          b += data[i0 + 2] * w0 + data[i0 + 5] * w1 + data[i1 + 2] * w2 + data[i1 + 5] * w3
        }
      const n = SAMPLES * SAMPLES
      page.set([r / n, g / n, b / n, (inside / n) * 255], (y * PAGE_WIDTH + x) * 4)
    }
  if (cut.some(Boolean)) feather(page, distance, canvas, !fix.tinted)
  return { page, missing: over.map((px) => Math.max(0, Math.round(px))) }
}

function averageColor({ data, width }: Raw, [x0, y0, x1, y1]: [number, number, number, number]) {
  const sum = [0, 0, 0]
  for (let y = y0; y < y1; y++)
    for (let x = x0; x < x1; x++)
      for (let c = 0; c < 3; c++) sum[c] += data[(y * width + x) * 3 + c]
  return sum.map((total) => total / ((x1 - x0) * (y1 - y0)))
}

const smooth = (value: number) => {
  const t = Math.min(1, Math.max(0, value))
  return t * t * (3 - 2 * t)
}

// Raccord fondu entre le scan et le canevas : l'ombre du papier s'éclaircit sur 70 px (`lighten`),
// le trait s'efface sur 5 px
function feather(page: Buffer, distance: Float32Array, canvas: number[], lighten: boolean) {
  const SHADE = 70
  const INK = 5
  const CELL_X = 4
  const CELL_Y = 12
  const cols = Math.ceil(PAGE_WIDTH / CELL_X)
  const rows = Math.ceil(PAGE_HEIGHT / CELL_Y)
  const source = Buffer.from(page)
  const clamp = (value: number, max: number) => Math.min(max, Math.max(0, value))

  // Clarté locale du papier : 85e centile dans une fenêtre étroite et haute, car l'ombre suit la reliure
  const paper = new Float32Array(cols * rows)
  if (lighten)
    for (let j = 0; j < rows; j++)
      for (let k = 0; k < cols; k++) {
        const values: number[] = []
        for (
          let y = Math.max(0, j * CELL_Y - 40);
          y < Math.min(PAGE_HEIGHT, j * CELL_Y + 52);
          y += 3
        )
          for (let x = k * CELL_X; x < Math.min(PAGE_WIDTH, (k + 1) * CELL_X); x += 2) {
            if (distance[y * PAGE_WIDTH + x] <= 1) continue
            const i = (y * PAGE_WIDTH + x) * 4
            values.push(Math.min(source[i], source[i + 1], source[i + 2]))
          }
        values.sort((a, b) => a - b)
        paper[j * cols + k] = values.length ? values[Math.floor(values.length * 0.85)] : 0
      }
  // Cellule sans papier visible (aplat, trait épais) : la valeur de ses voisines
  const blurred = new Float32Array(cols * rows)
  for (let j = 0; j < rows; j++)
    for (let k = 0; k < cols; k++) {
      const near: number[] = []
      for (let dj = -3; dj <= 3; dj++)
        for (let dk = -1; dk <= 1; dk++) {
          const value = paper[clamp(j + dj, rows - 1) * cols + clamp(k + dk, cols - 1)]
          if (value > 150) near.push(value)
        }
      blurred[j * cols + k] = near.length ? mean(near) : PAPER_WHITE
    }
  const paperAt = (x: number, y: number) => {
    const fx = clamp(x / CELL_X - 0.5, cols - 1.001)
    const fy = clamp(y / CELL_Y - 0.5, rows - 1.001)
    const i = (fy | 0) * cols + (fx | 0)
    const ax = fx - (fx | 0)
    const ay = fy - (fy | 0)
    return (
      (blurred[i] * (1 - ax) + blurred[i + 1] * ax) * (1 - ay) +
      (blurred[i + cols] * (1 - ax) + blurred[i + cols + 1] * ax) * ay
    )
  }

  for (let y = 0; y < PAGE_HEIGHT; y++)
    for (let x = 0; x < PAGE_WIDTH; x++) {
      const d = distance[y * PAGE_WIDTH + x]
      if (d > SHADE) continue
      const i = (y * PAGE_WIDTH + x) * 4
      const gain = lighten
        ? 1 + (Math.max(1, PAPER_WHITE / paperAt(x, y)) - 1) * (1 - smooth(d / SHADE))
        : 1
      const ink = smooth(d / INK)
      for (let c = 0; c < 3; c++)
        page[i + c] = canvas[c] + (Math.min(255, source[i + c] * gain) - canvas[c]) * ink
    }
}
