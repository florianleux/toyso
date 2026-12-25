// Tables de choix du carnet 13 : node carrousels.local/table-sh-t-show.mjs. Numéro affiché = page du livre
import path from 'node:path'
import sharp from 'sharp'
const HERE = import.meta.dirname
const page = (n) => path.join(HERE, `../public/sketchbooks/13/${n}.webp`)
const W = 420, H = 565, GAP = 24, HEAD = 60, COLS = 5
async function table(list, file) {
  const o = []
  await Promise.all(list.map(async (n, i) => {
    const left = GAP + (i % COLS) * (W + GAP), top = GAP + Math.floor(i / COLS) * (H + HEAD + GAP)
    o.push({ input: Buffer.from(`<svg width="${W}" height="${HEAD}"><text x="${W / 2}" y="46" text-anchor="middle" font-family="Helvetica" font-weight="bold" font-size="46" fill="#d00408">${n}</text></svg>`), left, top })
    o.push({ input: await sharp(page(n)).resize(W, H).flatten({ background: '#e5e7eb' }).toBuffer(), left, top: top + HEAD })
  }))
  await sharp({ create: { width: GAP + COLS * (W + GAP), height: GAP + Math.ceil(list.length / COLS) * (H + HEAD + GAP), channels: 3, background: '#e5e7eb' } }).composite(o).jpeg({ quality: 88 }).toFile(path.join(HERE, file))
}
await table([48, 34, 104, 112, 32, 50, 94, 84, 26, 82, 114, 80, 8, 108, 42, 38, 76, 40, 12, 10], 'table-sh-t-show-proposition.jpg')
await table([91, 92, 60, 56, 96, 86, 18, 100, 30, 78, 58, 102, 90, 44, 52, 64, 20, 24, 68, 74], 'table-sh-t-show-autres.jpg')
