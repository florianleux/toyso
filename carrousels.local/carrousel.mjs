// Carrousel Instagram d'un carnet : node carrousels.local/carrousel.mjs 9
// Sort dans carrousels.local/<nom>/ : 01.jpg (couverture et textes), les doubles pages, puis une vidéo
// des doubles pages (Instagram ne lit pas les GIF animés). Même mise en page que les reels (reels.local/page.js)
import fs from 'node:fs'
import path from 'node:path'
import { execFileSync } from 'node:child_process'
import sharp from 'sharp'

const HERE = import.meta.dirname
// Format 5:4. Quadrillage de 20 × 16 carreaux, une ligne verticale au centre, sous la reliure
const WIDTH = 2160
const HEIGHT = 1728
const CELL = 108
const PAGE_W = 892
const PAGE_H = 1200
const TOP = (HEIGHT - PAGE_H) / 2
const COVER_X = CELL
const RED = '#d00408'
const DARK = '#1e293b'

// Dessins à montrer, dans l'ordre : numéros des pages de droite. À gauche, le verso du précédent
const BOOKS = {
  1: { name: 'patchole', year: '2017', drawings: [4, 12, 16, 36, 44, 72, 86, 14] },
  10: { name: 'monstres', year: '2018', drawings: [2, 40, 32, 18, 68, 86, 118, 88] },
  12: { name: "king's row", year: '2019', drawings: [2, 6, 28, 42, 48, 52, 74, 84] },
  13: { name: 'sh*t show', year: '2019', drawings: [32, 48, 104, 8, 92, 34, 112, 50] },
  9: { name: 'burger', year: '2016', drawings: [2, 6, 48, 8, 12, 58, 16, 50] },
}
const id = process.argv[2]
if (!BOOKS[id]) throw new Error(`Carnet ${id} absent de BOOKS (carrousel.mjs)`)
const { name, year, drawings } = BOOKS[id]
// « king's row » et « sh*t show » sont trop larges pour l'axe habituel : décalés d'un demi-carreau, sinon ils touchent le carnet
const TEXT_X = CELL * (['12', '13'].includes(id) ? 14.5 : 14)
const out = path.join(HERE, name.replace(/[^a-z0-9]+/g, '-'))
fs.mkdirSync(out, { recursive: true })

const svg = (body) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}">${body}</svg>`)
const grid = svg(`<rect width="100%" height="100%" fill="#fafafa"/>
  ${Array.from({ length: 21 }, (_, i) => `<rect x="${i * CELL - 2.5}" width="5" height="100%" fill="#dadde1"/>`).join('')}
  ${Array.from({ length: 17 }, (_, i) => `<rect y="${i * CELL - 2.5}" width="100%" height="5" fill="#d0d4d8"/>`).join('')}`)

// Lettres des polices du site en tracés (lettres.json) : sharp ne sait pas charger leurs fichiers
const letters = JSON.parse(fs.readFileSync(path.join(HERE, 'lettres.json')))
function text(string, font, size, line, color, spacing = 0) {
  let x = 0
  const paths = [...string].map((char) => {
    const [advance, d] = letters[font][char]
    const glyph = `<path transform="translate(${x})" d="${d}"/>`
    x += advance + spacing * 1000
    return glyph
  })
  const scale = size / 1000
  const left = TEXT_X - ((x - spacing * 1000) * scale) / 2
  return `<g fill="${color}" transform="translate(${left} ${line * CELL}) scale(${scale} ${-scale})">${paths.join('')}</g>`
}

// Carnet 1 : le zèbre et son verso sont inversés sur le site (14 = verso, 15 = dessin)
const real = (n) => (id === '1' && (n === 14 || n === 15) ? 29 - n : n)
const page = (n) => path.join(HERE, `../public/sketchbooks/${id}/${real(n)}.webp`)

// Pose les pages [numéro, x] sur le quadrillage, avec les deux ombres des reels. Les scans du
// carnet 1 n'ont pas tous la même largeur : ramenés à PAGE_W
async function compose(pages, extra, file) {
  const book = await sharp({ create: { width: WIDTH, height: HEIGHT, channels: 4, background: '#0000' } })
    .composite(await Promise.all(pages.map(async ([n, left]) => ({ input: await sharp(page(n)).resize(PAGE_W, PAGE_H, { fit: 'fill' }).toBuffer(), left, top: TOP }))))
    .png()
    .toBuffer()
  const shadow = async (offset, blur, opacity) => {
    // En deux temps : sharp applique linear avant extractChannel, et l'opacité serait perdue
    const shape = await sharp(book).extractChannel(3).png().toBuffer()
    const alpha = await sharp(shape).blur(blur).linear(opacity, 0).toColourspace('b-w').raw().toBuffer()
    const black = await sharp({ create: { width: WIDTH, height: HEIGHT, channels: 3, background: '#000' } })
      .joinChannel(alpha, { raw: { width: WIDTH, height: HEIGHT, channels: 1 } })
      .extract({ left: 0, top: 0, width: WIDTH, height: HEIGHT - offset })
      .png()
      .toBuffer()
    return { input: black, left: 0, top: offset }
  }
  await sharp(grid)
    .composite([await shadow(61, 44, 0.45), await shadow(10, 8.5, 0.35), { input: book }, ...extra])
    .jpeg({ quality: 93, chromaSubsampling: '4:4:4' })
    .toFile(path.join(out, file))
}

const files = ['01.jpg']
const nameSize = CELL / 0.62 // le « u » de Gasoek One fait 0,62 de la taille : un carreau de haut
await compose(
  [[0, COVER_X]],
  [
    {
      input: svg(
        text('CARNET', 'dm', 88, 5, DARK, 0.12) +
          text(name, 'gasoek', nameSize, 7, RED) +
          text(year, 'dm', 68, 8, DARK, 0.12) +
          text('toyso', 'gasoek', 74, 13, RED)
      ),
    },
    // Le dessin du sceau occupe 176 des 200 px de l'image : deux carreaux de haut
    { input: await sharp(path.join(HERE, '../public/sceau.webp')).resize(245).toBuffer(), left: TEXT_X - 123, top: 12 * CELL - 231 },
  ],
  files[0]
)

// Pli de la reliure : les deux pages s'assombrissent vers le milieu
const middle = WIDTH / 2
const fold = svg(`<defs>
    <linearGradient id="g"><stop offset="0" stop-opacity="0"/><stop offset="1" stop-opacity=".22"/></linearGradient>
    <linearGradient id="d"><stop offset="0" stop-opacity=".3"/><stop offset=".3" stop-opacity=".1"/><stop offset="1" stop-opacity="0"/></linearGradient>
  </defs>
  <rect x="${middle - 90}" y="${TOP}" width="90" height="${PAGE_H}" fill="url(#g)"/>
  <rect x="${middle}" y="${TOP}" width="130" height="${PAGE_H}" fill="url(#d)"/>`)
for (const [i, drawing] of drawings.entries()) {
  const file = `${String(i + 2).padStart(2, '0')}.jpg`
  // Carnet 13 : 91 et 92 forment une double page
  const left = id === '13' && drawing === 92 ? 91 : i ? drawings[i - 1] + 1 : 1
  await compose([[left, middle - PAGE_W], [drawing, middle]], [{ input: fold }], file)
  files.push(file)
}

// Vidéo : les doubles pages sans la couverture, 0,5 s chacune
execFileSync('ffmpeg', ['-y', '-v', 'error', '-framerate', '2', '-start_number', '2', '-i', path.join(out, '%02d.jpg'), '-vf', 'fps=30,tpad=stop_mode=clone:stop_duration=0.5,scale=1440:1152:flags=lanczos:out_color_matrix=bt709:out_range=tv,format=yuv420p', '-t', String(drawings.length * 0.5), '-c:v', 'libx264', '-crf', '16', '-preset', 'slow', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-movflags', '+faststart', path.join(out, `${files.length + 1}.mp4`)])
console.log(out)
