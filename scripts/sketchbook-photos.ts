/**
 * Pages d'un carnet photographié au téléphone, deux pages par photo, sur un fond noir.
 *
 *   node scripts/sketchbook-photos.ts <id> <dossier de photos> [--boost doux|moyen|fort|aucun]
 *     [--only 3,12-20] [--output <dossier>]
 *
 * Photos prises dans l'ordre (tri par nom), numérotées à partir de 1 : --only et la configuration
 * parlent de ces numéros. La première double page donne les pages 1 et 2.
 * Couverture : couverture/recto.jpg et verso.jpg, ou `recto` et `verso` dans la configuration.
 * Le recto donne 0.webp, le verso la dernière page. Sans recto, 0.webp est tirée de l'image de la
 * grille si elle n'existe pas encore.
 * Configuration facultative : scripts/sketchbooks/<id>.json.
 * Chaque page : bords du papier suivis point par point (une page ouverte est bombée), remise à plat
 * en 892 × 1200, puis éclairage divisé par celui du papier, qui devient blanc.
 */
import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile } from 'node:fs/promises'
import { basename, join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import sharp from 'sharp'
import { savePages } from './carnets.ts'
import { fitLine, median, PAGE_HEIGHT as H, PAGE_WIDTH as W } from './sketchbook-white-scan.ts'

const BOOSTS = {
  aucun: [0, 250, 1],
  doux: [12, 246, 1.15],
  moyen: [28, 246, 1.3],
  fort: [45, 238, 1.5],
} as const

// Fond noir : moins clair que cette part de la clarté de la page sur la même ligne. Le flash éclaire
// aussi le fond, un seuil fixe ne suffit pas
const BACKGROUND = 0.45
// Saturation (max - min) / max : papier en dessous, carton kraft au-dessus
const KRAFT_SATURATION = 0.28
// Largeur maximale du carton qui dépasse en haut ou en bas d'une page, en px de photo
const STRIP = 40
// Couleur du carton une fois l'éclairage retiré, celle de la page 1 du carnet 9
const KRAFT = [186, 146, 96]
const CORNER_RADIUS = 50
// Arête d'une feuille posée sur une autre : montée de clarté, en part de celle du papier
const SHEET_EDGE = 0.02
// Creux plus sombre que cette part du papier, avec du papier clair de chaque côté : un trait à l'encre.
// L'ombre d'une feuille est plus pâle, et le fond noir n'a pas de papier derrière lui
const INK = 0.65

type Point = [number, number]
type Curve = (t: number) => number
interface Photo {
  name: string
  data: Buffer
  width: number
  height: number
}

// Numéros de photo. Les listes s'écrivent comme --only : « 3,12-20 »
interface Config {
  // Nombre de photos du dossier : une photo ajoutée ou retirée décale tous les numéros ci-dessous
  photos: number
  // Carnet fermé, quand ses photos sont mêlées aux autres
  recto?: number
  verso?: number
  // Doublons
  skip?: number[]
  // Quarts de tour horaires, en degrés : le carnet doit se lire reliure verticale, dessin à droite
  turn?: Partial<Record<'90' | '180' | '270', string>>
  // Quarts de tour des photos du sous-dossier couverture/, qui n'ont pas de numéro
  coverTurn?: { recto?: number; verso?: number }
  boost?: keyof typeof BOOSTS
  // Sous une lumière chaude, le papier dépasse KRAFT_SATURATION et les bords s'arrêtent trop tôt : à relever
  kraftSaturation?: number
  // Bord extérieur relu à l'œil, quand le script s'arrête sur une feuille du dessous ou sur un trait :
  // abscisse en haut et en bas de la photo tournée
  left?: Record<string, [number, number]>
  right?: Record<string, [number, number]>
  // Reliure relevée sur la photo tournée, quand le pli n'est pas là où le script le place
  spine?: Record<string, [number, number]>
  // Bords haut et bas relevés à l'œil, quand un aplat noir se confond avec le fond : points [x, y] de la
  // photo tournée, de gauche à droite. Par numéro de page, pas de photo
  edges?: Record<string, { top: Point[]; bottom: Point[] }>
  // Px de photo à retirer en plus en bas, quand une feuille du dessous y dépasse
  bottom?: Record<string, number>
  // Px à couper en bas de la photo tournée, quand un objet clair y dépasse du fond noir (bord de table)
  crop?: Record<string, number>
  // Pages peintes jusqu'aux bords, sans papier nu pour mesurer l'éclairage : il est pris sur une page
  // presque blanche, du même côté de la reliure et sous les mêmes lampes. { page peinte: page blanche }
  lightFrom?: Record<string, number>
  // Reflet des lampes sur l'encre, en part de la clarté du papier, retiré en plus. Par photos, quand
  // l'éclairage a changé en cours de série : { "44-61": 0.14 }
  glare?: Record<string, number>
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    boost: { type: 'string' },
    only: { type: 'string' },
    output: { type: 'string' },
  },
})
const [id, folder] = positionals
const configFile = resolve(import.meta.dirname, 'sketchbooks', `${id}.json`)
const config: Partial<Config> = existsSync(configFile)
  ? JSON.parse(await readFile(configFile, 'utf8'))
  : {}
const boostName = values.boost ?? config.boost ?? 'moyen'
if (!id || !/^\d+$/.test(id) || !folder || !(boostName in BOOSTS)) {
  console.error(
    'Usage : node scripts/sketchbook-photos.ts <id> <dossier> [--boost moyen] [--only 3,12-20] [--output <dossier>]'
  )
  process.exit(1)
}
const boost = BOOSTS[boostName as keyof typeof BOOSTS]
const publicDir = resolve(import.meta.dirname, '../public/sketchbooks')
const output = values.output ? resolve(values.output) : join(publicDir, id)

const inList = (list: string, n: number) =>
  list.split(',').some((part) => {
    const [first, last = first] = part.split('-').map(Number)
    return n >= first && n <= last
  })

const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))
const mean = (list: number[]) => list.reduce((sum, v) => sum + v, 0) / list.length

// Moindres carrés pondérés : coefficients de `basis` qui approchent `target`
function solve(basis: number[][], target: number[], weight: number[]): number[] {
  const n = basis[0].length
  const m = Array.from({ length: n }, () => new Array<number>(n + 1).fill(0))
  basis.forEach((row, k) => {
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n; j++) m[i][j] += weight[k] * row[i] * row[j]
      m[i][n] += weight[k] * row[i] * target[k]
    }
  })
  for (let i = 0; i < n; i++) {
    m[i][i] += 1e-9
    let pivot = i
    for (let r = i + 1; r < n; r++) if (Math.abs(m[r][i]) > Math.abs(m[pivot][i])) pivot = r
    ;[m[i], m[pivot]] = [m[pivot], m[i]]
    for (let r = 0; r < n; r++) {
      if (r === i) continue
      const factor = m[r][i] / m[i][i]
      for (let c = i; c <= n; c++) m[r][c] -= factor * m[i][c]
    }
  }
  return m.map((row, i) => row[n] / row[i])
}

// Couleur d'un point : moyenne de 5 px, contre le bruit
const sampler =
  ({ data, width, height }: Photo) =>
  (x: number, y: number) => {
    let r = 0
    let g = 0
    let b = 0
    for (let k = -2; k <= 2; k++) {
      const i =
        (clamp(Math.round(y), 0, height - 1) * width + clamp(Math.round(x) + k, 0, width - 1)) * 3
      r += data[i]
      g += data[i + 1]
      b += data[i + 2]
    }
    const max = Math.max(r, g, b) / 5
    return { max, saturation: (max - Math.min(r, g, b) / 5) / (max + 1) }
  }

// Milieu du carnet ouvert, sur les lignes où il se détache du fond
function findMiddle(photo: Photo) {
  const { width, height } = photo
  const at = sampler(photo)
  const middles: number[] = []
  for (let y = Math.round(height * 0.2); y < height * 0.8; y += 40) {
    const bright = Array.from({ length: width / 8 }, (_, k) => k * 8).filter(
      (x) => at(x, y).max > 90 && at(x + 24, y).max > 90
    )
    if (bright.length) middles.push((bright[0] + bright[bright.length - 1]) / 2)
  }
  if (!middles.length) throw new Error(`${photo.name} : trop sombre, carnet introuvable`)
  return Math.round(median(middles))
}

// Reliure : la droite où le papier jaunit le plus d'un coup, de gauche à droite. Le pli est plus jaune
// que la page de gauche, sauf en face de la deuxième de couverture en carton. Cherchée à mi-chemin des
// deux bords, sinon un dessin proche du pli l'attire ; la page de gauche, plus bombée, paraît un peu
// plus étroite
function findSpine(photo: Photo, left: Curve, right: Curve, kraft: 'left' | 'right' | null) {
  const { data, width, height } = photo
  const at = sampler(photo)
  const SHIFT = 35
  const middle = Math.round(left(height / 2) + 0.495 * (right(height / 2) - left(height / 2)))
  const from = middle - SHIFT - 70
  const to = middle + SHIFT + 70
  const sign = kraft === 'left' ? -1 : 1
  // Plafond, pour qu'un dessin coloré ne pèse pas plus que le pli. Le saut du carton est bien plus fort
  const cap = kraft ? 3 : 0.5
  const rows: Float32Array[] = []
  const ys: number[] = []
  for (let y = Math.round(height * 0.15); y < height * 0.85; y += 12) {
    const tint = (x: number) => {
      const i = (y * width + x) * 3
      return (data[i] - data[i + 2]) / (data[i] + data[i + 1] + data[i + 2] + 1)
    }
    const light = (x: number) => at(x, y).max
    const paper = median(Array.from({ length: 24 }, (_, k) => light(from + (k * (to - from)) / 24)))
    const row = new Float32Array(to - from)
    for (let x = from; x < to; x++) {
      // Un trait d'encre n'est pas un pli
      if (light(x - 10) < 0.75 * paper || light(x + 10) < 0.75 * paper) continue
      let diff = 0
      for (let k = 4; k < 16; k++) diff += tint(x + k) - tint(x - k)
      row[x - from] = clamp(sign * diff, 0, cap)
    }
    rows.push(row)
    ys.push(y)
  }
  // Les deux bords donnent l'inclinaison, à peu de chose près
  const tilt = (left(height) + right(height) - left(0) - right(0)) / 2
  let best = 0
  let line = { a: middle - tilt / 2, b: tilt / height }
  for (let lean = Math.round(tilt) - 30; lean <= tilt + 30; lean += 3)
    for (let x = from + 70; x < to - 70; x++) {
      let score = 0
      rows.forEach((row, k) => {
        score += row[Math.round(x + lean * (ys[k] / height - 0.5)) - from] ?? 0
      })
      if (score > best) [best, line] = [score, { a: x - lean / 2, b: lean / height }]
    }
  if (best === 0)
    console.warn(`${photo.name} : reliure pas trouvée, placée au milieu des deux bords`)
  return (y: number) => line.a + line.b * y
}

// Bord mesuré tous les 4 px, lissé, prolongé en droite là où les coins arrondis le cachent
function edgeCurve(points: Point[]): Curve {
  const smooth = points.map(([t], i) => {
    // Fenêtre centrée, réduite aux extrémités : la page plonge vers la reliure
    const half = clamp(Math.min(i, points.length - 1 - i), 2, 12)
    const near = points.slice(Math.max(0, i - half), i + half + 1)
    const middle = median(near.map(([, v]) => v))
    return [t, mean(near.map(([, v]) => v).filter((v) => Math.abs(v - middle) < 6))] as Point
  })
  const extend = (part: Point[]) => {
    const [a, b] = solve(
      part.map(([t]) => [1, t / 1000]),
      part.map(([, v]) => v),
      part.map(() => 1)
    )
    return (t: number) => a + (b * t) / 1000
  }
  const before = extend(smooth.slice(0, 40))
  const after = extend(smooth.slice(-40))
  const first = smooth[0][0]
  const last = smooth[smooth.length - 1][0]
  const step = (last - first) / (smooth.length - 1)
  return (t) => {
    if (t <= first) return before(t)
    if (t >= last) return after(t)
    const k = (t - first) / step
    const i = Math.min(smooth.length - 2, Math.floor(k))
    return smooth[i][1] + (smooth[i + 1][1] - smooth[i][1]) * (k - i)
  }
}

// Quatre bords -> fonction (u, v) dans [0, 1]² vers un point de la photo (surface de Coons : les bords
// suivent les courbes mesurées)
function surface(leftX: Curve, rightX: Curve, topY: Curve, bottomY: Curve, middle: number) {
  const meet = (sideX: (y: number) => number, edgeY: (x: number) => number): Point => {
    let y = middle
    for (let k = 0; k < 8; k++) y = edgeY(sideX(y))
    return [sideX(y), y]
  }
  const tl = meet(leftX, topY)
  const tr = meet(rightX, topY)
  const br = meet(rightX, bottomY)
  const bl = meet(leftX, bottomY)
  const mix = (a: number, b: number, t: number) => a + (b - a) * t
  const toPhoto = (u: number, v: number): Point => {
    const tx = mix(tl[0], tr[0], u)
    const bx = mix(bl[0], br[0], u)
    const ly = mix(tl[1], bl[1], v)
    const ry = mix(tr[1], br[1], v)
    const x =
      mix(tx, bx, v) +
      mix(leftX(ly), rightX(ry), u) -
      mix(mix(tl[0], tr[0], u), mix(bl[0], br[0], u), v)
    const y =
      mix(topY(tx), bottomY(bx), v) +
      mix(ly, ry, u) -
      mix(mix(tl[1], tr[1], u), mix(bl[1], br[1], u), v)
    return [x, y]
  }
  return { toPhoto, corners: [tl, tr, br, bl] }
}

// Tranche du carnet : une droite. Un accroc ou une poussière du fond n'y compte pas
function straightened(points: Point[]): Curve {
  const line = fitLine(points)
  return line ? (t) => line.a + line.b * t : edgeCurve(points)
}

// Bord de la page elle-même : les feuilles du dessous dépassent, en escalier. C'est la dernière arête
// claire après une ombre, en venant du dehors, qui suit tout le côté
function topSheet(photo: Photo, stack: Curve, side: 'left' | 'right'): Curve {
  const at = sampler(photo)
  const dir = side === 'left' ? 1 : -1
  // Les feuilles dépassent peu à droite, et le dessin y est souvent près du bord
  const REACH = side === 'left' ? 190 : 110
  const ys: number[] = []
  for (let y = Math.round(photo.height * 0.14); y < photo.height * 0.86; y += 4) ys.push(y)
  const lights: number[][] = []
  const rows = ys.map((y) => {
    const start = stack(y)
    const light = Array.from({ length: REACH + 8 }, (_, u) =>
      mean([-8, -4, 0, 4, 8].map((d) => at(start + dir * (u - 4), y + d).max))
    )
    const paper = median(light)
    lights.push(light.map((v) => v / paper))
    // Montée de clarté sur 6 px, en part de celle du papier
    return Float32Array.from({ length: REACH }, (_, u) =>
      u < 3 ? 0 : (light[u + 7] - light[u + 1]) / paper
    )
  })
  const near = (row: Float32Array, u: number, reach: number) => {
    let best = clamp(Math.round(u), 0, REACH - 1)
    for (let k = -reach; k <= reach; k++) {
      const v = clamp(Math.round(u) + k, 0, REACH - 1)
      if (row[v] > row[best]) best = v
    }
    return best
  }
  const share = (u: number, lean: number) =>
    mean(
      rows.map((row, k) =>
        row[near(row, u + lean * (k / rows.length - 0.5), 3)] > SHEET_EDGE ? 1 : 0
      )
    )
  const isInk = (light: number[], v: number) => {
    const near = light.slice(Math.max(0, v - 20), v + 8)
    const low = Math.min(...near)
    return low < INK && Math.max(...near.slice(0, near.indexOf(low)), 0) > 0.9
  }
  for (let u = REACH - 40; u > 8; u -= 2) {
    const leans = Array.from({ length: 31 }, (_, k) => (k - 15) * 4)
    const shares = leans.map((lean) => share(u, lean))
    if (Math.max(...shares) < 0.6) continue
    // Le seuil est passé juste avant l'arête : meilleure droite dans les 10 px qui suivent
    let best = { score: 0, u, lean: 0 }
    for (let v = u; v > u - 10; v--)
      for (const lean of leans) {
        const score = share(v, lean)
        if (score > best.score) best = { score, u: v, lean }
      }
    const edge = rows.map((row, k) => near(row, best.u + best.lean * (k / rows.length - 0.5), 6))
    if (mean(edge.map((v, k) => (isInk(lights[k], v) ? 1 : 0))) > 0.5) continue
    return edgeCurve(edge.map((v, k): Point => [ys[k], stack(ys[k]) + dir * v]))
  }
  return stack
}

interface OuterEdge {
  outer: Curve
  kraft: boolean
  pageSaturation: number
}

// Clarté de la page le long d'une ligne ou d'une colonne : 75e centile
const level = (from: number, to: number, value: (t: number) => number) => {
  const list = Array.from({ length: 60 }, (_, k) => value(from + ((to - from) * k) / 60))
  return list.toSorted((p, q) => p - q)[45]
}
// Première position, en venant du dehors, où la page dure au moins 10 px
const scan = (start: number, end: number, test: (t: number) => boolean) => {
  const dir = Math.sign(end - start)
  for (let t = start; t !== end; t += dir) {
    let k = 0
    while (k < 10 && test(t + k * dir)) k++
    if (k === 10) return t
  }
  return null
}
const collect = (from: number, to: number, find: (t: number) => number | null) => {
  const points: Point[] = []
  for (let t = Math.round(from); t < to; t += 4) {
    const v = find(t) ?? points.at(-1)?.[1]
    if (v !== undefined) points.push([t, v])
  }
  return points
}

const isPageAt =
  (at: ReturnType<typeof sampler>, kraft: boolean) => (x: number, y: number, threshold: number) => {
    const { max, saturation } = at(x, y)
    return max > threshold && (kraft || saturation < (config.kraftSaturation ?? KRAFT_SATURATION))
  }

// Bord extérieur d'une page, du haut en bas. `inner` : milieu approximatif du carnet
function outerEdge(
  photo: Photo,
  side: 'left' | 'right',
  inner: number,
  canBeKraft: boolean
): OuterEdge {
  const { width, height } = photo
  const isLeft = side === 'left'
  const at = sampler(photo)
  const saturations: number[] = []
  for (let k = 0; k < 900; k++) {
    const x = inner + (isLeft ? -1 : 1) * width * (0.03 + 0.38 * ((k % 30) / 30))
    saturations.push(at(x, height * (0.2 + (0.6 * Math.floor(k / 30)) / 30)).saturation)
  }
  const pageSaturation = median(saturations)
  // Le carton n'est qu'en deuxième et troisième de couverture : ailleurs, c'est un dessin brun
  const kraft = canBeKraft && pageSaturation > 0.22
  const isPage = isPageAt(at, kraft)
  const outerStart = isLeft ? 5 : width - 6
  const stack = straightened(
    collect(height * 0.2, height * 0.8, (y) => {
      const threshold =
        BACKGROUND * level(inner, isLeft ? width * 0.12 : width * 0.88, (x) => at(x, y).max)
      return scan(outerStart, Math.round(inner), (x) => isPage(x, y, threshold))
    })
  )
  const outer = topSheet(photo, stack, side)
  if (Math.abs(outer(height / 2) - outerStart) < 3)
    throw new Error(
      `${photo.name} : page coupée à ${isLeft ? 'gauche' : 'droite'}, photo à refaire`
    )
  return { outer, kraft, pageSaturation }
}

// Ligne brisée, prolongée au-delà de ses deux bouts
function polyline(points: Point[]): Curve {
  return (t) => {
    const next = points.findIndex(([x]) => x >= t)
    const i = next < 0 ? points.length - 1 : Math.max(1, next)
    const [[x0, y0], [x1, y1]] = [points[i - 1], points[i]]
    return y0 + ((y1 - y0) * (t - x0)) / (x1 - x0)
  }
}

// Une page de la photo -> surface à plat
function flatten(
  photo: Photo,
  spine: Curve,
  { outer, kraft }: OuterEdge,
  side: 'left' | 'right',
  trim: number,
  fixed?: { top: Point[]; bottom: Point[] }
) {
  const { height } = photo
  const isLeft = side === 'left'
  const middle = Math.round(height / 2)
  const inner = spine(middle)
  const at = sampler(photo)
  const isPage = isPageAt(at, kraft)
  // Loin de l'arrondi du coin (170 px) et de la reliure (6 px)
  const [x0, x1] = isLeft ? [outer(middle) + 170, inner - 6] : [inner + 6, outer(middle) - 170]
  const edge = (start: number) => {
    const dir = Math.sign(middle - start)
    const columns: { x: number; any: number; paper: number }[] = []
    for (let x = Math.round(x0); x < x1; x += 4) {
      const threshold = BACKGROUND * level(height * 0.2, height * 0.8, (y) => at(x, y).max)
      const any = scan(start, middle, (y) => at(x, y).max > threshold)
      if (any === null) continue
      columns.push({ x, any, paper: scan(any, middle, (y) => isPage(x, y, threshold)) ?? middle })
    }
    // Le bord de la photo coupe la page : ce qui manque ne se devine pas
    if (columns.filter(({ any }) => any === start).length > columns.length * 0.05)
      throw new Error(`${photo.name} : page coupée en ${dir > 0 ? 'haut' : 'bas'}, photo à refaire`)
    // Carton qui dépasse derrière la page : une bande mince et régulière. Plus épais, c'est un dessin
    // coloré qui touche le bord, à garder
    const strips = columns.map(({ any, paper }) => Math.abs(paper - any)).toSorted((a, b) => a - b)
    const strip = Math.min(strips[strips.length >> 2], STRIP)
    return edgeCurve(
      columns.map(({ x, any, paper }) => [
        x,
        Math.abs(paper - any) > strip + 15 ? any + dir * strip : paper,
      ])
    )
  }
  const top = fixed ? polyline(fixed.top) : edge(5)
  const bottom = fixed ? polyline(fixed.bottom) : edge(height - 6)

  const IN = 5
  const leftX = (y: number) => (isLeft ? outer(y) + IN + 3 : spine(y) + 14)
  const rightX = (y: number) => (isLeft ? spine(y) - 8 : outer(y) - IN - 3)
  // Les feuilles du dessous dépassent aussi un peu en haut et en bas
  const topY = (x: number) => top(x) + 2 * IN
  const bottomY = (x: number) => bottom(x) - 2 * IN - trim
  const { toPhoto, corners } = surface(leftX, rightX, topY, bottomY, middle)
  const [tl, tr, br, bl] = corners
  const size = [rightX(middle) - leftX(middle), bl[1] / 2 + br[1] / 2 - tl[1] / 2 - tr[1] / 2]
  return { toPhoto, size, corners }
}

// Carnet fermé -> quatre bords droits, dans la même convention que flatten. Le carton est plus saturé
// que le fond noir et bien plus clair : un seuil fixe suffit
function flattenCover({ data, width, height }: Photo) {
  const isCover = (x: number, y: number) => {
    const i = (y * width + x) * 3
    return data[i] > 95 && data[i] - data[i + 2] > 25
  }
  const share = (n: number, test: (k: number) => boolean) => {
    let hits = 0
    for (let k = 0; k < n; k += 8) if (test(k)) hits++
    return (hits * 8) / n
  }
  const range = (n: number, test: (t: number) => boolean) => {
    const list = Array.from({ length: n }, (_, t) => t).filter(test)
    return [list[0], list[list.length - 1]]
  }
  const [x0, x1] = range(width, (x) => share(height, (y) => isCover(x, y)) > 0.3)
  const [y0, y1] = range(height, (y) => share(width, (x) => isCover(x, y)) > 0.2)
  if (x0 === undefined || y0 === undefined) throw new Error('couverture introuvable')
  // Première position, en venant du dehors, où le carton dure 12 px
  const scan = (from: number, dir: number, test: (t: number) => boolean) => {
    for (let t = from; Math.abs(t - from) < 300; t += dir) {
      let k = 0
      while (k < 12 && test(t + k * dir)) k++
      if (k === 12) return t
    }
    return null
  }
  const curve = (from: number, to: number, find: (t: number) => number | null) => {
    const points: Point[] = []
    const inset = (to - from) * 0.08
    for (let t = Math.round(from + inset); t < to - inset; t += 4) {
      const v = find(t) ?? points.at(-1)?.[1]
      if (v !== undefined) points.push([t, v])
    }
    return edgeCurve(points)
  }
  const M = 60
  const left = curve(y0, y1, (y) => scan(Math.max(0, x0 - M), 1, (x) => isCover(x, y)))
  const right = curve(y0, y1, (y) => scan(Math.min(width - 1, x1 + M), -1, (x) => isCover(x, y)))
  const top = curve(x0, x1, (x) => scan(Math.max(0, y0 - M), 1, (y) => isCover(x, y)))
  const bottom = curve(x0, x1, (x) => scan(Math.min(height - 1, y1 + M), -1, (y) => isCover(x, y)))
  // Tranche et dos usés : plus de marge que pour une page
  const IN = 16
  const middle = Math.round((y0 + y1) / 2)
  const { toPhoto, corners } = surface(
    (y) => left(y) + IN,
    (y) => right(y) - IN,
    (x) => top(x) + IN,
    (x) => bottom(x) - IN,
    middle
  )
  const [tl, tr, br, bl] = corners
  return { toPhoto, size: [right(middle) - left(middle), (bl[1] + br[1] - tl[1] - tr[1]) / 2] }
}

// Page à plat, RGB flottant, 9 échantillons par pixel
function resample({ data, width, height }: Photo, toPhoto: (u: number, v: number) => Point) {
  const page = new Float32Array(W * H * 3)
  const N = 3
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++)
      for (let k = 0; k < N * N; k++) {
        const [sx, sy] = toPhoto(
          (x + ((k % N) + 0.5) / N) / W,
          (y + (Math.floor(k / N) + 0.5) / N) / H
        )
        const fx = clamp(sx, 0, width - 2)
        const fy = clamp(sy, 0, height - 2)
        const ix = fx | 0
        const iy = fy | 0
        const ax = fx - ix
        const ay = fy - iy
        const i = (iy * width + ix) * 3
        const j = i + width * 3
        for (let c = 0; c < 3; c++)
          page[(y * W + x) * 3 + c] +=
            ((data[i + c] * (1 - ax) + data[i + 3 + c] * ax) * (1 - ay) +
              (data[j + c] * (1 - ax) + data[j + 3 + c] * ax) * ay) /
            (N * N)
      }
  return page
}

// Flou gaussien approché : trois moyennes glissantes par axe
function blur(src: Float32Array, w: number, h: number, radius: number) {
  let from = src
  for (let pass = 0; pass < 6; pass++) {
    const to = new Float32Array(w * h)
    const horizontal = pass % 2 === 0
    const [lines, length] = horizontal ? [h, w] : [w, h]
    const index = (line: number, k: number) => (horizontal ? line * w + k : k * w + line)
    for (let line = 0; line < lines; line++) {
      let sum = 0
      let count = 0
      for (let k = 0; k < Math.min(radius, length); k++)
        [sum, count] = [sum + from[index(line, k)], count + 1]
      for (let k = 0; k < length; k++) {
        if (k + radius < length) [sum, count] = [sum + from[index(line, k + radius)], count + 1]
        if (k - radius - 1 >= 0) [sum, count] = [sum - from[index(line, k - radius - 1)], count - 1]
        to[index(line, k)] = sum / count
      }
    }
    from = to
  }
  return from
}

// Couleur du papier nu en tout point : une surface lisse par canal, ajustée sur le papier visible
// (les dessins, plus sombres, sortent du calcul), puis corrigée localement près de la reliure
function paperField(page: Float32Array, kraft: boolean, side: 'left' | 'right') {
  const CELL = 8
  const cells: { basis: number[]; color: number[] }[] = []
  const basisAt = (x: number, y: number) => {
    const u = (2 * x) / W - 1
    const v = (2 * y) / H - 1
    const terms: number[] = []
    for (let i = 0; i <= 4; i++) for (let j = 0; i + j <= 4; j++) terms.push(u ** i * v ** j)
    return terms
  }
  for (let y = CELL; y < H - CELL; y += CELL)
    for (let x = CELL; x < W - CELL; x += CELL) {
      const color = [0, 0, 0]
      for (let j = 0; j < 4; j++)
        for (let i = 0; i < 4; i++)
          for (let c = 0; c < 3; c++) color[c] += page[((y + j) * W + x + i) * 3 + c] / 16
      cells.push({ basis: basisAt(x + 2, y + 2), color })
    }
  const saturation = (c: number[]) => (Math.max(...c) - Math.min(...c)) / Math.max(...c)
  const basis = cells.map((cell) => cell.basis)
  let weight: number[] = cells.map(({ color }) => (kraft || saturation(color) < 0.24 ? 1 : 0))
  let fit: number[][] = []
  const dot = (a: number[], b: number[]) => a.reduce((sum, v, i) => sum + v * b[i], 0)
  for (let pass = 0; pass < 14; pass++) {
    fit = [0, 1, 2].map((c) =>
      solve(
        basis,
        cells.map(({ color }) => color[c]),
        weight
      )
    )
    // De plus en plus strict : garde ce qui est aussi clair que la surface
    const low = 0.8 + 0.15 * Math.min(1, pass / 9)
    weight = cells.map(({ color, basis: b }) => {
      const ratios = color.map((v, c) => v / dot(fit[c], b))
      return Math.min(...ratios) > low && Math.max(...ratios) < 1.25 ? 1 : 0.0005
    })
  }
  const field = new Float32Array(W * H * 3)
  const mask = new Float32Array(W * H)
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const b = basisAt(x, y)
      const i = y * W + x
      let min = 9
      let max = 0
      for (let c = 0; c < 3; c++) {
        field[i * 3 + c] = Math.max(20, dot(fit[c], b))
        const ratio = page[i * 3 + c] / field[i * 3 + c]
        min = Math.min(min, ratio)
        max = Math.max(max, ratio)
      }
      mask[i] = min > 0.92 && max < 1.15 && max - min < 0.07 ? 1 : 0
    }
  const RADIUS = 14
  const density = blur(mask, W, H, RADIUS)
  for (let c = 0; c < 3; c++) {
    const ratio = mask.map((m, i) => (m ? page[i * 3 + c] / field[i * 3 + c] : 0))
    const local = blur(ratio, W, H, RADIUS)
    // Sans papier autour (aplat), la surface lisse seule
    for (let i = 0; i < W * H; i++) field[i * 3 + c] *= (local[i] + 0.05) / (density[i] + 0.05)
  }
  if (!kraft) whitenFold(page, field, mask, side)
  return { field, paper: mask.reduce((sum, m) => sum + m, 0) / (W * H) }
}

// Coins arrondis du côté de la tranche : transparents
function cornerAlpha(side: 'left' | 'right', x: number, y: number) {
  const ex = (side === 'left' ? x : W - 1 - x) + 0.5
  const ey = Math.min(y, H - 1 - y) + 0.5
  const outside =
    ex < CORNER_RADIUS && ey < CORNER_RADIUS
      ? Math.hypot(ex - CORNER_RADIUS, ey - CORNER_RADIUS) - CORNER_RADIUS
      : -1
  return Math.round(255 * clamp(0.5 - outside, 0, 1))
}

// Contre la reliure, le papier plie : il est jauni ou ombré par bandes verticales plus étroites que le
// flou de paperField. Couleur du papier relue colonne par colonne, par tranches de hauteur, sur les
// lignes où le papier est nu juste après le pli : ailleurs, c'est un dessin qui va jusqu'à la reliure
function whitenFold(
  page: Float32Array,
  field: Float32Array,
  mask: Float32Array,
  side: 'left' | 'right'
) {
  const DEPTH = 36
  const STEP = 60
  const REACH = 110
  const stops = H / STEP + 1
  const beside = side === 'left' ? W - 1 - DEPTH - 24 : DEPTH + 24
  for (let d = 0; d < DEPTH; d++) {
    const x = side === 'left' ? W - 1 - d : d
    for (let c = 0; c < 3; c++) {
      const gains = Array.from({ length: stops }, (_, s) => {
        const list: number[] = []
        for (let y = Math.max(0, s * STEP - REACH); y < Math.min(H, s * STEP + REACH); y += 2) {
          if (!mask[y * W + beside]) continue
          const i = (y * W + x) * 3 + c
          list.push(page[i] / field[i])
        }
        if (list.length < 20) return 1
        list.sort((p, q) => p - q)
        return clamp(list[Math.floor(list.length * 0.7)], 0.6, 1.1)
      })
      const fade = Math.min(1, (DEPTH - d) / 10)
      for (let y = 0; y < H; y++) {
        const s = Math.floor(y / STEP)
        const gain = gains[s] + (gains[s + 1] - gains[s]) * (y / STEP - s)
        field[(y * W + x) * 3 + c] *= 1 + (gain - 1) * fade
      }
    }
  }
}

// Éclairage d'une page relevé sur une autre photo. Deux photos n'ont pas la même exposition : la page
// d'en face, visible sur les deux, donne le rapport
async function borrowedField(from: number, facing: Float32Array) {
  const spread = (page: number) => spreads[(page - 1) >> 1].n
  const isLeft = (page: number) => page % 2 === 1
  const source = await open(spread(from))
  const fieldOf = (side: 'left' | 'right') => {
    const edge = source[side]
    const page = isLeft(from) === (side === 'left') ? from : isLeft(from) ? from + 1 : from - 1
    const trim = config.bottom?.[spread(from)] ?? 0
    const { toPhoto } = flatten(source.photo, source.spine, edge, side, trim, config.edges?.[page])
    return paperField(resample(source.photo, toPhoto), edge.kraft, side).field
  }
  const field = fieldOf(isLeft(from) ? 'left' : 'right')
  const other = fieldOf(isLeft(from) ? 'right' : 'left')
  const gain = [0, 1, 2].map((c) => {
    const at = (list: Float32Array) =>
      median(Array.from({ length: (W * H) / 64 }, (_, k) => list[k * 192 + c]))
    return at(facing) / at(other)
  })
  return Float32Array.from({ length: field.length }, (_, k) => {
    return field[k] * gain[k % 3]
  })
}

async function writePage(
  photo: Photo,
  spine: Curve,
  edge: OuterEdge,
  side: 'left' | 'right',
  n: number,
  trim: number,
  facing: OuterEdge,
  glare: number
) {
  const { kraft, pageSaturation } = edge
  const { toPhoto, size, corners } = flatten(photo, spine, edge, side, trim, config.edges?.[n])
  const page = resample(photo, toPhoto)
  const own = paperField(page, kraft, side)
  const from = config.lightFrom?.[n]
  let { field } = own
  if (from) {
    if (from % 2 !== n % 2)
      throw new Error(
        `lightFrom : les pages ${n} et ${from} ne sont pas du même côté de la reliure`
      )
    const other = side === 'left' ? 'right' : 'left'
    const { toPhoto: facingToPhoto } = flatten(photo, spine, facing, other, trim)
    const { field: facingField } = paperField(resample(photo, facingToPhoto), facing.kraft, other)
    field = await borrowedField(from, facingField)
  }
  const pixels = Buffer.alloc(W * H * 4)
  const [black, white, saturation] = kraft ? BOOSTS.aucun : boost
  // Voile de l'objectif : l'encre la plus noire n'est pas à 0, et la division la teinterait en bleu
  const veil = [0, 1, 2].map((c) => {
    const inks = Array.from({ length: (W * H) / 16 }, (_, k) => page[k * 48 + c]).sort(
      (p, q) => p - q
    )
    const papers = Array.from({ length: (W * H) / 64 }, (_, k) => field[k * 192 + c])
    return kraft ? 0 : Math.min(inks[Math.round(inks.length * 0.003)], 0.22 * median(papers))
  })
  for (let y = 0; y < H; y++)
    for (let x = 0; x < W; x++) {
      const i = y * W + x
      for (let c = 0; c < 3; c++) {
        const lit = (page[i * 3 + c] - veil[c]) / Math.max(10, field[i * 3 + c] - veil[c])
        const flat = kraft ? lit : (lit - glare) / (1 - glare)
        const value = kraft ? flat * KRAFT[c] : ((flat * 250 - black) * 255) / (white - black)
        pixels[i * 4 + c] = clamp(Math.round(value), 0, 255)
      }
      pixels[i * 4 + 3] = cornerAlpha(side, x, y)
    }
  await sharp(pixels, { raw: { width: W, height: H, channels: 4 } })
    .modulate({ saturation })
    .webp({ quality: 80, alphaQuality: 100, effort: 6 })
    .toFile(join(output, `${n}.webp`))
  const natural = Math.round((size[0] / size[1]) * H)
  console.log(
    `${n}.webp  saturation ${pageSaturation.toFixed(2)}  ${kraft ? 'carton' : `papier visible ${Math.round(own.paper * 100)} %`}  largeur naturelle ${natural}  coins ${corners.map((p) => p.map(Math.round).join(',')).join(' ')}`
  )
}

// Carnet fermé : bords droits, couleurs de la photo
async function writeCover(shot: Photo, side: 'left' | 'right', n: number) {
  const { toPhoto, size } = flattenCover(shot)
  if (size[0] > size[1])
    throw new Error(`${shot.name} : couverture couchée, la tourner avec turn ou coverTurn`)
  const page = resample(shot, toPhoto)
  const pixels = Buffer.alloc(W * H * 4)
  for (let i = 0; i < W * H; i++) {
    for (let c = 0; c < 3; c++) pixels[i * 4 + c] = Math.round(page[i * 3 + c])
    pixels[i * 4 + 3] = cornerAlpha(side, i % W, Math.floor(i / W))
  }
  await sharp(pixels, { raw: { width: W, height: H, channels: 4 } })
    .webp({ quality: 80, alphaQuality: 100, effort: 6 })
    .toFile(join(output, `${n}.webp`))
  console.log(`${n}.webp  couverture  largeur naturelle ${Math.round((size[0] / size[1]) * H)}`)
}

const turnOf = (n: number) =>
  Number(Object.entries(config.turn ?? {}).find(([, list]) => inList(list, n))?.[0] ?? 0)

async function load(file: string, turn: number, crop = 0): Promise<Photo> {
  const { data, info } = await sharp(file)
    .autoOrient()
    .rotate(turn)
    .removeAlpha()
    .toColourspace('srgb')
    .raw()
    .toBuffer({ resolveWithObject: true })
  const height = info.height - crop
  return {
    name: basename(file),
    data: data.subarray(0, height * info.width * 3),
    width: info.width,
    height,
  }
}

await mkdir(output, { recursive: true })
const photos = (await readdir(folder))
  .filter((file) => !file.startsWith('.') && /\.(jpe?g|png|webp|tiff?)$/i.test(file))
  .toSorted((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((file, i) => ({ file: join(folder, file), n: i + 1 }))
if (existsSync(configFile) && config.photos !== photos.length)
  throw new Error(
    `${photos.length} photos dans le dossier, photos: ${config.photos} dans ${id}.json. Vérifier les numéros du fichier, puis corriger ce nombre`
  )
const spreads = photos.filter(
  ({ n }) => n !== config.recto && n !== config.verso && !config.skip?.includes(n)
)
const wanted = (n: number) => !values.only || inList(values.only, n)

// Une couverture du sous-dossier n'a pas de numéro : elle est faite quand --only est absent
const cover = (name: 'recto' | 'verso') => {
  const n = config[name]
  if (n !== undefined) {
    if (!photos[n - 1]) throw new Error(`${name}: ${n} dans ${id}.json, mais pas de photo ${n}`)
    return wanted(n) ? { file: photos[n - 1].file, turn: turnOf(n), crop: config.crop?.[n] } : null
  }
  const file = join(folder, 'couverture', `${name}.jpg`)
  return existsSync(file) && !values.only
    ? { file, turn: config.coverTurn?.[name] ?? 0, crop: 0 }
    : null
}
const hasVerso = Boolean(config.verso) || existsSync(join(folder, 'couverture/verso.jpg'))
const count = spreads.length * 2 + (hasVerso ? 1 : 0)

const recto = cover('recto')
const verso = cover('verso')
if (recto) await writeCover(await load(recto.file, recto.turn, recto.crop), 'right', 0)
else if (!values.only && !existsSync(join(output, '0.webp'))) {
  const grid = await sharp(join(publicDir, `${id}.webp`))
    .trim()
    .toBuffer()
  await sharp(grid)
    .resize(W, H, { fit: 'fill' })
    .webp({ quality: 80, alphaQuality: 100, effort: 6 })
    .toFile(join(output, '0.webp'))
  console.log(`0.webp  tirée de l'image de la grille ${id}.webp`)
}
if (verso) await writeCover(await load(verso.file, verso.turn, verso.crop), 'left', count)

// Photo ouverte, avec ses bords et sa reliure
async function open(n: number) {
  const photo = await load(photos[n - 1].file, turnOf(n), config.crop?.[n])
  const middle = findMiddle(photo)
  const left = outerEdge(photo, 'left', middle, n === spreads[0].n)
  const right = outerEdge(photo, 'right', middle, n === spreads.at(-1)?.n)
  for (const [edge, fix] of [
    [left, config.left?.[n]],
    [right, config.right?.[n]],
  ] as const)
    if (fix) edge.outer = (y) => fix[0] + ((fix[1] - fix[0]) * y) / photo.height
  const kraft = left.kraft ? 'left' : right.kraft ? 'right' : null
  const fold = config.spine?.[n]
  const spine = fold
    ? (y: number) => fold[0] + ((fold[1] - fold[0]) * y) / photo.height
    : findSpine(photo, left.outer, right.outer, kraft)
  return { photo, left, right, spine }
}

for (const [k, { file, n }] of spreads.entries()) {
  if (!wanted(n)) continue
  const { photo, left, right, spine } = await open(n)
  console.log(
    `photo ${n}  ${basename(file)}  reliure ${Math.round(spine(0))} à ${Math.round(spine(photo.height))}`
  )
  const trim = config.bottom?.[n] ?? 0
  const glare = Object.entries(config.glare ?? {}).find(([list]) => inList(list, n))?.[1] ?? 0
  await writePage(photo, spine, left, 'left', 2 * k + 1, trim, right, glare)
  await writePage(photo, spine, right, 'right', 2 * k + 2, trim, left, glare)
}
// Un essai ou une partie du carnet ne le publie pas
if (values.only || values.output)
  console.log(`\n${count} pages : pages: ${count} au carnet ${id} dans src/constants/carnets.json`)
else savePages(id, count)
