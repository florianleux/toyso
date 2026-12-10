/**
 * Génère une variante 900 px de chaque .webp de public/ plus large que ça, dans public/_sizes/
 * (non commité), et écrit src/constants/image-widths.json : la largeur de chaque original réduit,
 * lue par Image.vue pour son srcset. Lancé avant `vite dev` et `vite build`.
 * Une variante plus récente que son original n'est pas régénérée.
 */
import { mkdir, readdir, readFile, rename, stat, writeFile } from 'node:fs/promises'
import { dirname, resolve, sep } from 'node:path'
import sharp from 'sharp'
import { VARIANT_WIDTH, variantPath } from '../src/utils/responsiveImage.ts'

const rootDir = resolve(import.meta.dirname, '..')
const publicDir = resolve(rootDir, 'public')
const manifestFile = resolve(rootDir, 'src/constants/image-widths.json')

// Les placeholders s'affichent en entier pendant le chargement : pas de vignette
const SKIPPED_DIRS = ['_sizes', 'placeholders']

const sources = (await readdir(publicDir, { recursive: true }))
  .filter((file) => file.endsWith('.webp') && !SKIPPED_DIRS.includes(file.split(sep)[0]!))
  .map((file) => `/${file.split(sep).join('/')}`)

const widths: Record<string, number> = {}
let generated = 0

await Promise.all(
  sources.map(async (src) => {
    const original = `${publicDir}${src}`
    const { width } = await sharp(original).metadata()
    if (!width || width <= VARIANT_WIDTH) return

    const variant = `${publicDir}${variantPath(src)}`
    const originalStats = await stat(original)
    const variantTime = await stat(variant).then(
      (stats) => stats.mtimeMs,
      () => 0
    )
    if (variantTime < originalStats.mtimeMs) {
      // animated : sans lui, une animation réduite ne garde que sa première image
      const resized = await sharp(original, { animated: true })
        .resize({ width: VARIANT_WIDTH })
        .webp({ quality: 75, effort: 6 })
        .toBuffer()
      // Original déjà très compressé : la variante ne ferait rien gagner, l'original reste seul
      if (resized.length >= originalStats.size) return
      await mkdir(dirname(variant), { recursive: true })
      await writeFile(variant, resized)
      generated++
    }
    widths[src] = width
  })
)

// Clés triées : le fichier commité ne change que si une image change
const sorted = Object.fromEntries(Object.entries(widths).sort(([a], [b]) => a.localeCompare(b)))
const manifest = `${JSON.stringify(sorted, null, 2)}\n`
// `npm run build` lance vue-tsc en parallèle, qui lit ce fichier : pas de réécriture s'il
// n'a pas changé, sinon un renommage atomique, jamais un fichier à moitié écrit
if (manifest !== (await readFile(manifestFile, 'utf8').catch(() => ''))) {
  await writeFile(`${manifestFile}.tmp`, manifest)
  await rename(`${manifestFile}.tmp`, manifestFile)
}
console.log(
  `Images : ${Object.keys(sorted).length} variantes ${VARIANT_WIDTH} px, ${generated} régénérées`
)
