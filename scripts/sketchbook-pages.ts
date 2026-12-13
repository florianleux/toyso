/**
 * Ajoute des pages scannées à un carnet : public/sketchbooks/<id>/<n>.webp, à la suite des pages
 * déjà là. Mode d'emploi : docs/carnets.md.
 *
 *   node scripts/sketchbook-pages.ts <id> [--spread] [--cover couverture.jpg] scan1.jpg scan2.jpg…
 *
 * Scans sur fond noir : le script recadre au bord du papier et détoure les coins.
 * --spread : chaque scan est une double page, coupée en deux à la reliure.
 * --cover  : la couverture du livre, écrite en 0.webp.
 * Les scans sont pris dans l'ordre de leur nom (2.jpg avant 10.jpg).
 */
import { mkdir, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import sharp from 'sharp'
import { clearCorners, spineColumn } from './sketchbook-scan.ts'

// Hauteur de toutes les pages du site, celle des pages du carnet 1
const PAGE_HEIGHT = 1200

const { values, positionals } = parseArgs({
  allowPositionals: true,
  options: { spread: { type: 'boolean' }, cover: { type: 'string' } },
})
const [id, ...scans] = positionals
if (!id || (scans.length === 0 && !values.cover)) {
  console.error('Usage : node scripts/sketchbook-pages.ts <id> [--spread] [--cover img] scans…')
  process.exit(1)
}

// Écart toléré avec le noir pur pour le fond : un carton noir mat scanné reste un peu gris
const BACKGROUND_THRESHOLD = 60

const dir = resolve(import.meta.dirname, '../public/sketchbooks', id)
await mkdir(dir, { recursive: true })

// Scan recadré au bord du papier : le fond noir autour est retiré
async function load(scan: string) {
  const { data, info } = await sharp(scan)
    .trim({ background: '#000000', threshold: BACKGROUND_THRESHOLD })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  return { data, width: info.width, height: info.height }
}

type Scan = Awaited<ReturnType<typeof load>>

// Écrit une page : hauteur commune, coins détourés, webp comme le reste du site
async function writePage(
  { data, width, height }: Scan,
  left: number,
  pageWidth: number,
  n: number
) {
  const page = await sharp(data, { raw: { width, height, channels: 4 } })
    .extract({ left, top: 0, width: pageWidth, height })
    .resize({ height: PAGE_HEIGHT })
    .raw()
    .toBuffer({ resolveWithObject: true })
  const info = page.info
  const radii = clearCorners(page.data, info.width, info.height)
  await sharp(page.data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .webp({ quality: 80, alphaQuality: 100, effort: 6 })
    .toFile(`${dir}/${n}.webp`)
  console.log(`${n}.webp  ${info.width}×${info.height}  coins ${radii.join(' ')}`)
}

if (values.cover) {
  const cover = await load(values.cover)
  await writePage(cover, 0, cover.width, 0)
}

const existing = (await readdir(dir)).map((file) => Number.parseInt(file)).filter((n) => n > 0)
let n = Math.max(0, ...existing)
// Le livre montre la couverture seule, puis les pages par deux : 1-2, 3-4… Une double page
// ajoutée après un nombre impair de pages serait coupée entre deux vues
if (values.spread && n % 2 === 1) console.warn(`Attention : ${n} pages déjà là, nombre impair`)

const sorted = scans.toSorted((a, b) => a.localeCompare(b, undefined, { numeric: true }))
for (const file of sorted) {
  const scan = await load(file)
  if (!values.spread) {
    await writePage(scan, 0, scan.width, ++n)
    continue
  }
  const spine = spineColumn(scan.data, scan.width, scan.height)
  await writePage(scan, 0, spine, ++n)
  await writePage(scan, spine, scan.width - spine, ++n)
}

console.log(`\n${n} pages : mettre pages: ${n} au carnet ${id} dans src/constants/images.ts`)
