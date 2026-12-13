/**
 * Ajoute des pages scannées à un carnet : public/sketchbooks/<id>/<n>.webp, à la suite des pages
 * déjà là. Mode d'emploi : docs/carnets.md.
 *
 *   node scripts/sketchbook-pages.ts <id> [--spread] [--cover couverture.jpg] scan1.jpg scan2.jpg…
 *
 * --spread : chaque scan est une double page, coupée en deux à la reliure.
 * --cover  : la couverture du livre, écrite en 0.webp.
 * Les scans sont pris dans l'ordre de leur nom (2.jpg avant 10.jpg).
 */
import { mkdir, readdir } from 'node:fs/promises'
import { resolve } from 'node:path'
import { parseArgs } from 'node:util'
import sharp from 'sharp'
import { roundCorners, spineColumn } from './sketchbook-scan.ts'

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

const dir = resolve(import.meta.dirname, '../public/sketchbooks', id)
await mkdir(dir, { recursive: true })

// Écrit une page : coins détourés, hauteur commune, webp comme le reste du site
async function writePage(image: sharp.Sharp, n: number) {
  const { data, info } = await image
    .resize({ height: PAGE_HEIGHT })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true })
  const radii = roundCorners(data, info.width, info.height)
  await sharp(data, { raw: { width: info.width, height: info.height, channels: 4 } })
    .webp({ quality: 80, alphaQuality: 100, effort: 6 })
    .toFile(`${dir}/${n}.webp`)
  console.log(`${n}.webp  ${info.width}×${info.height}  coins ${radii.join(' ')}`)
}

if (values.cover) await writePage(sharp(values.cover), 0)

const existing = (await readdir(dir)).map((file) => Number.parseInt(file)).filter((n) => n > 0)
let n = Math.max(0, ...existing)
// Le livre montre la couverture seule, puis les pages par deux : 1-2, 3-4… Une double page
// ajoutée après un nombre impair de pages serait coupée entre deux vues
if (values.spread && n % 2 === 1) console.warn(`Attention : ${n} pages déjà là, nombre impair`)

const sorted = scans.toSorted((a, b) => a.localeCompare(b, undefined, { numeric: true }))
for (const scan of sorted) {
  if (!values.spread) {
    await writePage(sharp(scan), ++n)
    continue
  }
  const { data, info } = await sharp(scan).ensureAlpha().raw().toBuffer({ resolveWithObject: true })
  const spine = spineColumn(data, info.width, info.height)
  const { width, height } = info
  await writePage(sharp(scan).extract({ left: 0, top: 0, width: spine, height }), ++n)
  await writePage(sharp(scan).extract({ left: spine, top: 0, width: width - spine, height }), ++n)
}

console.log(`\n${n} pages : mettre pages: ${n} au carnet ${id} dans src/constants/images.ts`)
