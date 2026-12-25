// Répartition du carnet 13 en doubles pages : node carrousels.local/repartition-sh-t-show.mjs
import path from 'node:path'
import sharp from 'sharp'
const HERE = import.meta.dirname
const W = 230, H = 309, GAP = 22, HEAD = 40, TITLE = 70, COLS = 5
const PARTS = {
  'REEL I': [32, 48, 104, 8, 92, 50, 26, 114, 12],
  'REEL II': [34, 112, 94, 82, 84, 80, 38, 76, 40, 10],
  CARROUSEL: [32, 48, 104, 8, 92, 34, 112, 50],
}
const reels = [...PARTS['REEL I'], ...PARTS['REEL II']]
if (new Set(reels).size !== 19) throw new Error('Il faut 19 feuilles différentes (20 dessins avec 91)')
const label = (t, w, h, size, color) => Buffer.from(`<svg width="${w}" height="${h}"><text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-family="Helvetica" font-weight="bold" font-size="${size}" fill="${color}">${t}</text></svg>`)
const width = GAP + COLS * (2 * W + GAP)
const o = []
let y = 0
for (const [title, list] of Object.entries(PARTS)) {
  o.push({ input: label(title, width, TITLE, 44, '#1e293b'), left: 0, top: y })
  y += TITLE
  for (const [i, n] of list.entries()) {
    const left = GAP + (i % COLS) * (2 * W + GAP), top = y + Math.floor(i / COLS) * (HEAD + H + GAP)
    o.push({ input: label(n === 92 ? '91 | 92' : n, 2 * W, HEAD, 32, '#d00408'), left, top })
    for (const [k, p] of [n === 92 ? 91 : i ? list[i - 1] + 1 : 1, n].entries())
      o.push({ input: await sharp(path.join(HERE, `../public/sketchbooks/13/${p}.webp`)).resize(W, H, { fit: 'fill' }).flatten({ background: '#e5e7eb' }).toBuffer(), left: left + k * W, top: top + HEAD })
  }
  y += Math.ceil(list.length / COLS) * (HEAD + H + GAP)
}
await sharp({ create: { width, height: y, channels: 3, background: '#e5e7eb' } }).composite(o).jpeg({ quality: 88 }).toFile(path.join(HERE, 'repartition-sh-t-show.jpg'))
