/**
 * Génère des variantes réduites (VARIANT_WIDTHS) des .webp de public/ plus larges, dans
 * public/_sizes/ (non commité), et écrit src/constants/image-widths.json : les largeurs disponibles
 * de chaque image, lues par Image.vue pour son srcset. Lancé avant `vite dev` et `vite build`.
 * Une variante plus récente que son original n'est pas régénérée.
 */
import { mkdir, readdir, readFile, rename, stat, writeFile } from 'node:fs/promises'
import { dirname, resolve, sep } from 'node:path'
import sharp from 'sharp'
import { VARIANT_WIDTHS, variantPath } from '../src/utils/responsiveImage.ts'

const rootDir = resolve(import.meta.dirname, '..')
const publicDir = resolve(rootDir, 'public')
const manifestFile = resolve(rootDir, 'src/constants/image-widths.json')

// Les placeholders s'affichent en entier pendant le chargement : pas de vignette
const SKIPPED_DIRS = ['_sizes', 'placeholders']

// Pages des carnets : zinejs les affiche sans srcset. Les couvertures, elles, vont dans une galerie
const SKETCHBOOK_PAGE = /^sketchbooks\/\d+\//

const sources = (await readdir(publicDir, { recursive: true }))
  .map((file) => file.split(sep).join('/'))
  .filter(
    (file) =>
      file.endsWith('.webp') &&
      !SKIPPED_DIRS.includes(file.split('/')[0]!) &&
      !SKETCHBOOK_PAGE.test(file)
  )
  .map((file) => `/${file}`)

const widths: Record<string, number[]> = {}
let generated = 0

// Vrai si la variante existe à la fin : déjà à jour, ou générée ici
async function makeVariant(src: string, width: number): Promise<boolean> {
  const original = `${publicDir}${src}`
  const variant = `${publicDir}${variantPath(src, width)}`
  const originalStats = await stat(original)
  const variantTime = await stat(variant).then(
    (stats) => stats.mtimeMs,
    () => 0
  )
  if (variantTime >= originalStats.mtimeMs) return true

  // animated : sans lui, une animation réduite ne garde que sa première image
  const resized = await sharp(original, { animated: true })
    .resize({ width })
    .webp({ quality: 75, effort: 6 })
    .toBuffer()
  // Original déjà très compressé : la variante ne ferait rien gagner
  if (resized.length >= originalStats.size) return false
  await mkdir(dirname(variant), { recursive: true })
  await writeFile(variant, resized)
  generated++
  return true
}

await Promise.all(
  sources.map(async (src) => {
    const { width: originalWidth } = await sharp(`${publicDir}${src}`).metadata()
    if (!originalWidth) return

    const variants: number[] = []
    for (const width of VARIANT_WIDTHS) {
      if (width < originalWidth && (await makeVariant(src, width))) variants.push(width)
    }
    if (variants.length > 0) widths[src] = [...variants, originalWidth]
  })
)

// Clés triées : le fichier commité ne change que si une image change
const sorted = Object.fromEntries(Object.entries(widths).sort(([a], [b]) => a.localeCompare(b)))
// Une image par ligne, pour des diffs lisibles
const lines = Object.entries(sorted).map(
  ([src, list]) => `  ${JSON.stringify(src)}: [${list.join(', ')}]`
)
const manifest = `{\n${lines.join(',\n')}\n}\n`
// `npm run build` lance vue-tsc en parallèle, qui lit ce fichier : pas de réécriture s'il
// n'a pas changé, sinon un renommage atomique, jamais un fichier à moitié écrit
if (manifest !== (await readFile(manifestFile, 'utf8').catch(() => ''))) {
  await writeFile(`${manifestFile}.tmp`, manifest)
  await rename(`${manifestFile}.tmp`, manifestFile)
}
console.log(
  `Images : ${lines.length} avec variantes (${VARIANT_WIDTHS.join(', ')} px), ${generated} variantes générées`
)
