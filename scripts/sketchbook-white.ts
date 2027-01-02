/**
 * Pages d'un carnet scanné sur fond blanc : public/sketchbooks/<id>/<n>.webp.
 * Mode d'emploi : .claude/skills/scans-carnet/SKILL.md. Scans sur fond noir : sketchbook-pages.ts.
 *
 *   node scripts/sketchbook-white.ts mesure <id> <dossier de scans>
 *   node scripts/sketchbook-white.ts pages <id> <dossier de scans> [--only 72,84,90-99]
 *   node scripts/sketchbook-white.ts planches <id>
 *
 * mesure   : trouve les bords du papier, écrit les bandes à relire à l'œil
 * pages    : redresse, complète, colore et écrit les pages
 * planches : planches de contrôle des pages écrites
 *
 * Réglages et corrections du carnet : scripts/sketchbooks/<id>.json.
 * Fichiers de travail, non commités : carnet-<id>.local/.
 */
import { existsSync } from 'node:fs'
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises'
import { join, resolve } from 'node:path'
import { parseArgs } from 'node:util'
import sharp from 'sharp'
import { savePages } from './carnets.ts'
import {
  edgeHeight,
  findEdges,
  findSides,
  median,
  PAGE_HEIGHT,
  PAGE_WIDTH,
  renderPage,
  SIDE_WIDTH,
  sideStrip,
  type Fix,
  type Measure,
} from './sketchbook-white-scan.ts'

// Contraste (niveau rendu noir, niveau rendu blanc) puis saturation
const BOOSTS = { doux: [12, 249, 1.15], moyen: [28, 245, 1.3], fort: [45, 240, 1.5] } as const

interface Config {
  // Numéros de scan à ignorer : doublons, scans d'un autre carnet
  skip?: string[]
  // En px de scan ; sans : la médiane des scans mesurés
  pageHeight?: number
  // Largeurs plausibles, en px de scan : hors de là, la mesure du scan est jugée fausse
  pageWidth?: [number, number]
  // Pages impaires scannées à l'endroit (les autres sont des versos, scannés tête en bas)
  upright?: number[]
  boost?: keyof typeof BOOSTS
  scans?: Record<string, Fix>
}

interface Scan {
  key: string
  file: string
}

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { only: { type: 'string' } },
})
const [command, id, folder] = positionals
if (!id || !/^\d+$/.test(id) || (command !== 'planches' && !folder)) {
  console.error('Usage : node scripts/sketchbook-white.ts mesure|pages|planches <id> [dossier]')
  process.exit(1)
}

const root = resolve(import.meta.dirname, '..')
const output = join(root, 'public/sketchbooks', id)
const work = join(root, `carnet-${id}.local`)
const measuresFile = join(work, 'mesures.json')
const configFile = join(root, 'scripts/sketchbooks', `${id}.json`)
const config: Config = existsSync(configFile) ? JSON.parse(await readFile(configFile, 'utf8')) : {}
const fixes = config.scans ?? {}
await mkdir(work, { recursive: true })

// Scans dans l'ordre de leur numéro : le premier est la couverture, page 0
async function listScans(): Promise<Scan[]> {
  return (await readdir(folder))
    .filter((file) => !file.startsWith('.') && /\.(jpe?g|png|tiff?)$/i.test(file))
    .toSorted((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((file) => ({ key: /(\d+)\.\w+$/.exec(file)?.[1] ?? file, file: join(folder, file) }))
    .filter(({ key }) => !config.skip?.includes(key))
}

async function load(file: string, grey: boolean) {
  const image = grey ? sharp(file).greyscale() : sharp(file).removeAlpha().toColourspace('srgb')
  const { data, info } = await image.raw().toBuffer({ resolveWithObject: true })
  return { data, width: info.width, height: info.height }
}

// Traite les éléments par lots, pour ne pas garder tous les scans en mémoire
async function inBatches<T, R>(items: T[], size: number, run: (item: T, i: number) => Promise<R>) {
  const results: R[] = []
  for (let i = 0; i < items.length; i += size)
    results.push(
      ...(await Promise.all(items.slice(i, i + size).map((item, j) => run(item, i + j))))
    )
  return results
}

const label = (text: string, width: number) =>
  Buffer.from(
    `<svg width="${width}" height="18"><text x="3" y="14" font-size="14" font-family="Arial">${text}</text></svg>`
  )

interface Tile {
  title: string
  image: Buffer
}

// Planches de vignettes titrées, `perSheet` par fichier
async function writeSheets(
  name: string,
  tiles: Tile[],
  cols: number,
  w: number,
  h: number,
  perSheet: number
) {
  for (let k = 0; k * perSheet < tiles.length; k++) {
    const group = tiles.slice(k * perSheet, (k + 1) * perSheet)
    const file = join(work, `${name}-${k + 1}.png`)
    await sharp({
      create: {
        width: cols * (w + 8),
        height: Math.ceil(group.length / cols) * (h + 26),
        channels: 3,
        background: '#8cf',
      },
    })
      .composite(
        group.flatMap(({ title, image }, i) => {
          const left = (i % cols) * (w + 8)
          const top = Math.floor(i / cols) * (h + 26)
          return [
            { input: label(title, w), left, top },
            { input: image, left, top: top + 18 },
          ]
        })
      )
      .png()
      .toFile(file)
    console.log(file)
  }
}

const STRIP_HEIGHT = 110

// Bande d'un côté, graduée en px de scan ; le bord trouvé est marqué en rouge
async function stripTile(strip: Buffer, x0: number, edge: number) {
  const ticks: string[] = []
  for (let x = Math.ceil(x0 / 50) * 50; x < x0 + SIDE_WIDTH; x += 50)
    ticks.push(
      `<path d="M${x - x0} 0v8" stroke="#00f"/><text x="${x - x0 + 2}" y="10" font-size="10" fill="#00f" font-family="Arial">${x}</text>`
    )
  if (edge >= 0)
    ticks.push(`<path d="M${edge - x0} 14v14M${edge - x0} 96v14" stroke="#f00" stroke-width="2"/>`)
  const overlay = `<svg width="${SIDE_WIDTH}" height="${STRIP_HEIGHT}">${ticks.join('')}</svg>`
  return sharp(strip, { raw: { width: SIDE_WIDTH, height: STRIP_HEIGHT, channels: 3 } })
    .composite([{ input: Buffer.from(overlay) }])
    .png()
    .toBuffer()
}

type Measures = Record<string, Measure>

const rightOf = (key: string, m: Measure) => fixes[key]?.right ?? m.right

// Intervalle des largeurs plausibles : celui du carnet, ou la médiane des scans à 28 px près
function widthRange(measures: Measures): [number, number] {
  if (config.pageWidth) return config.pageWidth
  const middle = median(
    Object.entries(measures)
      .filter(([key, m]) => m.left > 0 && rightOf(key, m) > 0)
      .map(([key, m]) => rightOf(key, m) - m.left)
  )
  return [middle - 28, middle + 28]
}

function measuredWidth(key: string, m: Measure, [min, max]: [number, number]): number | null {
  const width = rightOf(key, m) - m.left
  return m.left > 0 && width > min && width < max ? width : null
}

async function measure() {
  const scans = await listScans()
  const edges = await inBatches(scans, 6, async ({ file }) => {
    const raw = await load(file, true)
    return { ...findEdges(raw), width: raw.width }
  })
  const heights = edges.map((e) => edgeHeight(e, e.width)).filter((h) => h !== null)
  const pageHeight = config.pageHeight ?? Math.round(median(heights))

  const measures: Measures = {}
  const strips = await inBatches(scans, 6, async ({ key, file }, i) => {
    if (!edges[i].top)
      throw new Error(
        `Scan ${key} : bord haut introuvable. Page d'un autre carnet ? L'ajouter à skip`
      )
    const raw = await load(file, true)
    const m = findSides(raw, edges[i], pageHeight)
    measures[key] = m
    const x0 = m.width - SIDE_WIDTH
    return {
      left: await stripTile(sideStrip(raw, m, 0, STRIP_HEIGHT), 0, fixes[key]?.left ?? m.left),
      right: await stripTile(sideStrip(raw, m, x0, STRIP_HEIGHT), x0, rightOf(key, m)),
    }
  })
  await writeFile(measuresFile, JSON.stringify(measures))

  const range = widthRange(measures)
  const doubtful = scans.map(({ key }) => {
    const m = measures[key]
    const problems: string[] = []
    if (measuredWidth(key, m, range) === null)
      problems.push('reliure pas sûre, largeur des pages voisines')
    if (!m.bottomFound) problems.push('bas déduit')
    if (fixes[key]) problems.push('corrigé')
    return problems.length ? `${key}  ${problems.join(' ; ')}` : null
  })
  const tiles = (side: 'left' | 'right') =>
    strips.map((strip, i) => ({ title: `p. ${i}  scan ${scans[i].key}`, image: strip[side] }))
  await writeSheets('bords-gauche', tiles('left'), 4, SIDE_WIDTH, STRIP_HEIGHT, 48)
  await writeSheets('bords-droite', tiles('right'), 4, SIDE_WIDTH, STRIP_HEIGHT, 48)
  const natural = Math.round((((range[0] + range[1]) / 2) * PAGE_HEIGHT) / pageHeight)
  console.log(doubtful.filter(Boolean).join('\n'))
  console.log(`\n${scans.length} scans, page de ${range.join(' à ')} × ${pageHeight} px`)
  console.log(`largeur naturelle ${natural} px pour ${PAGE_WIDTH} au format du site`)
}

// Couleurs renforcées, transparence intacte
async function boosted(page: Buffer) {
  const raw = { width: PAGE_WIDTH, height: PAGE_HEIGHT, channels: 4 } as const
  if (!config.boost) return sharp(page, { raw })
  const [black, white, saturation] = BOOSTS[config.boost]
  const gain = 255 / (white - black)
  const offset = -black * gain
  const levels = await sharp(page, { raw })
    .linear([gain, gain, gain, 1], [offset, offset, offset, 0])
    .png()
    .toBuffer()
  return sharp(levels).modulate({ saturation })
}

async function writePages() {
  const scans = await listScans()
  if (!existsSync(measuresFile)) throw new Error(`Lancer d'abord : mesure ${id} ${folder}`)
  const measures: Measures = JSON.parse(await readFile(measuresFile, 'utf8'))
  const range = widthRange(measures)
  const only = values.only?.split(',').map((part) => part.split('-').map(Number))
  const wanted = (page: number) =>
    !only || only.some(([first, last = first]) => page >= first && page <= last)
  await mkdir(output, { recursive: true })

  // Largeur mesurée, sinon la moyenne des 4 pages sûres les plus proches, du même côté du carnet
  const sure = scans
    .map(({ key }, page) => ({ page, width: measuredWidth(key, measures[key], range) }))
    .filter((s): s is { page: number; width: number } => s.width !== null)
  const nearbyWidth = (page: number) => {
    const near = sure
      .filter((s) => s.page % 2 === page % 2)
      .toSorted((a, b) => Math.abs(a.page - page) - Math.abs(b.page - page))
      .slice(0, 4)
    if (near.length === 0) throw new Error(`Page ${page} : aucune largeur sûre, mesurer les bords`)
    return near.reduce((sum, s) => sum + s.width, 0) / near.length
  }

  await inBatches(scans, 2, async ({ key, file }, page) => {
    if (!wanted(page)) return
    const fix = fixes[key] ?? {}
    const m = measures[key]
    if (rightOf(key, m) < 0) throw new Error(`Scan ${key} : bord droit introuvable, le corriger`)
    const left = fix.left ?? (measuredWidth(key, m, range) === null ? undefined : m.left)
    const width = fix.width ?? (left === undefined ? nearbyWidth(page) : undefined)
    const side = width === undefined ? { left: left! } : { width }
    const odd = page % 2 === 1
    const { page: pixels, missing } = renderPage(await load(file, false), m, {
      side,
      rotate: odd && !config.upright?.includes(page),
      roundLeft: odd,
      fix,
    })
    await (await boosted(pixels))
      .webp({ quality: 80, alphaQuality: 100, effort: 6 })
      .toFile(join(output, `${page}.webp`))
    const [missingLeft, missingRight, missingBottom] = missing
    // Le tour de la reliure manque souvent : seuls les gros manques peuvent couper un dessin
    const note = missing.some((px) => px > 20)
      ? `  manque ${missingLeft} g, ${missingRight} d, ${missingBottom} b`
      : ''
    console.log(`${page}.webp  scan ${key}${note}`)
  })
  const count = scans.length - 1
  // Une partie du carnet ne le publie pas
  if (only)
    console.log(
      `\n${count} pages : pages: ${count} au carnet ${id} dans src/constants/carnets.json`
    )
  else savePages(id, count)
}

async function writeContactSheets() {
  const pages = (await readdir(output))
    .filter((file) => /^\d+\.webp$/.test(file))
    .toSorted((a, b) => Number.parseInt(a) - Number.parseInt(b))
  const read = (file: string) => sharp(join(output, file))
  const thumbs = await inBatches(pages, 8, async (file) => ({
    title: file,
    image: await read(file).resize(200, 269).flatten({ background: '#777' }).png().toBuffer(),
  }))
  await writeSheets('planche', thumbs, 12, 200, 269, 60)
  // Les 24 px de chaque bord, étalés : une ombre ou un liseré du scanner s'y voit
  const E = 24
  const borders = await inBatches(pages, 8, async (file) => {
    const strips = [
      { left: 0, top: 0, width: PAGE_WIDTH, height: E },
      { left: 0, top: PAGE_HEIGHT - E, width: PAGE_WIDTH, height: E },
      { left: 0, top: 0, width: E, height: PAGE_HEIGHT },
      { left: PAGE_WIDTH - E, top: 0, width: E, height: PAGE_HEIGHT },
    ]
    const input = await Promise.all(
      strips.map(async (box, i) => {
        const strip = await read(file).extract(box).flatten({ background: '#f0f' }).png().toBuffer()
        return sharp(strip)
          .rotate(i > 1 ? 90 : 0)
          .resize(270, E, { fit: 'fill' })
          .png()
          .toBuffer()
      })
    )
    const image = await sharp({
      create: { width: 548, height: 51, channels: 3, background: '#8cf' },
    })
      .composite(
        input.map((strip, i) => ({ input: strip, left: i > 1 ? 278 : 0, top: (i % 2) * 27 }))
      )
      .png()
      .toBuffer()
    return { title: `${file} : haut, bas | gauche, droite`, image }
  })
  await writeSheets('liseres', borders, 4, 548, 51, 80)
}

const commands: Record<string, () => Promise<void>> = {
  mesure: measure,
  pages: writePages,
  planches: writeContactSheets,
}
if (!commands[command]) throw new Error(`Commande inconnue : ${command}`)
await commands[command]()
