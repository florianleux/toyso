// Filme les carnets du site. Tous : node reels.local/reel.mjs. Un seul : node reels.local/reel.mjs 9
// Lit le site construit (dist/). Mise en page : page.js. Sort un mp4 vertical par reel dans reels.local/.
// L'horloge de la page est pilotée image par image : la vidéo est fluide même si la capture est lente.
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'

const HERE = import.meta.dirname
const DIST = path.join(HERE, '../dist')
const HOST = 'http://toyso.test'
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const FPS = 30
// Réglages du rythme, en secondes. Une page met 0,8 s à tourner (flipDuration du site)
const START = 2 // couverture au début
const END = 0.8 // couverture à la fin
const TURN = 0.8
const HOLD = 0.6

// Carnets à filmer : titre et année affichés, puis les reels. Un reel = les dessins à montrer, dans
// l'ordre : numéros des pages de droite (les paires). La feuille entière est déplacée, son verso la
// suit
const BOOKS = {
  1: {
    name: 'patchole',
    year: '2017',
    reels: [
      [4, 18, 14, 50, 10, 72, 86, 38, 8, 6],
      [42, 36, 12, 80, 16, 70, 64, 44, 2, 46],
    ],
  },
  9: {
    name: 'burger',
    year: '2016',
    reels: [
      [2, 6, 48, 68, 114, 84, 20, 4, 58, 54],
      [50, 8, 12, 110, 80, 16, 88, 62, 78, 64],
    ],
  },
  10: {
    name: 'monstres',
    year: '2018',
    reels: [
      [26, 18, 68, 90, 40, 30, 2, 4, 44, 104],
      [42, 118, 88, 58, 62, 74, 86, 56, 16, 12],
    ],
  },
  12: {
    name: "king's row",
    year: '2019',
    reels: [
      [84, 86, 42, 34, 100, 88, 28, 108, 94, 36],
      [68, 72, 48, 90, 40, 106, 76, 32, 52, 74],
    ],
  },
  13: {
    name: 'sh*t show',
    year: '2019',
    reels: [
      [32, 48, 104, 8, 92, 50, 26, 114, 12],
      [34, 112, 94, 82, 84, 80, 38, 76, 40, 10],
    ],
  },
  14: {
    name: 'ariane',
    year: '2019',
    reels: [[66, 88, 30, 52, 82, 92, 64, 94, 86, 62]],
  },
  8: {
    name: 'kawaii',
    year: '2016',
    reels: [
      [24, 8, 62, 28, 96, 10, 38, 48, 90, 4],
      [92, 84, 88, 80, 2, 34, 44, 86, 32, 64],
    ],
  },
  15: {
    name: 'lucmau',
    year: '2018',
    reels: [
      [16, 42, 38, 30, 54, 40, 2, 8, 22, 48],
      [26, 46, 34, 32, 120, 14, 72, 6, 44, 10],
    ],
  },
}

const only = process.argv[2]
if (only && !BOOKS[only]) throw new Error(`Carnet ${only} absent de BOOKS (reel.mjs)`)
const ids = only ? [only] : Object.keys(BOOKS)

// Feuilles d'un carnet, désignées par leur page de droite
function sheetsOf(id) {
  const pages = fs.readdirSync(`${DIST}/sketchbooks/${id}`).length
  return Array.from({ length: Math.floor((pages - 2) / 2) }, (_, i) => 2 + i * 2)
}
// Tout vérifier avant de filmer : une erreur au dernier carnet ferait perdre l'attente
for (const id of ids) {
  if (!fs.existsSync(`${DIST}/art/sketchbooks/${id}.html`))
    throw new Error(`Pas de carnet ${id} feuilletable dans dist/. Lancer npm run build ?`)
  const sheets = sheetsOf(id)
  for (const drawings of BOOKS[id].reels)
    if (new Set(drawings).size !== drawings.length || drawings.some((p) => !sheets.includes(p)))
      throw new Error(`Carnet ${id} : pages paires de 2 à ${sheets.at(-1)}, sans doublon`)
}

// Page du carnet à servir à la place de la page n du livre : les dessins du reel, puis les autres
function realPage(n, id, drawings) {
  const shown = [...drawings, ...sheetsOf(id).filter((p) => !drawings.includes(p))]
  const page = n < 2 || n >= 2 + shown.length * 2 ? n : shown[(n - (n % 2)) / 2 - 1] + (n % 2)
  // Carnet 13 : 91 et 92 forment une double page, 91 remplace le verso du dessin placé avant 92 (8)
  if (id === '13' && page === 9 && drawings[drawings.indexOf(8) + 1] === 92) return 91
  // Carnet 1 : le zèbre et son verso sont inversés sur le site (14 = verso, 15 = dessin)
  return id === '1' && (page === 14 || page === 15) ? 29 - page : page
}

const WIDTH = 540
const HEIGHT = 960
const SCALE = 2
const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
}

// Remplace l'horloge avant le chargement du site. __tick avance le temps d'une image
const CLOCK = `(() => {
  const raf = window.requestAnimationFrame.bind(window)
  const start = Date.now() - performance.now()
  let now = performance.now(), id = 0
  const queue = new Map()
  performance.now = () => now
  Date.now = () => start + now
  window.requestAnimationFrame = (f) => (queue.set(++id, f), id)
  window.cancelAnimationFrame = (i) => queue.delete(i)
  window.__tick = async (ms) => {
    now += ms
    for (const a of document.getAnimations()) {
      if (a.playState !== 'running' && a.playState !== 'paused') continue
      a.pause()
      const time = Number(a.currentTime ?? 0) + ms
      if (time >= a.effect.getComputedTiming().endTime) a.finish()
      else a.currentTime = time
    }
    const callbacks = [...queue.values()]
    queue.clear()
    callbacks.forEach((f) => f(now))
    await new Promise((done) => raf(done))
  }
})()`

const sleep = (ms) => new Promise((done) => setTimeout(done, ms))

async function openChrome(id, drawings) {
  const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'reel-'))
  const child = spawn(
    CHROME,
    [
      '--headless=new',
      '--remote-debugging-pipe',
      `--user-data-dir=${profile}`,
      '--no-first-run',
      '--hide-scrollbars',
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] }
  )
  let log = ''
  let buffer = ''
  let count = 0
  let sessionId
  const waiting = new Map()
  child.stderr.on('data', (d) => (log += d))
  child.stdio[3].on('error', () => {})
  child.on('exit', (code) => {
    for (const { ko } of waiting.values())
      ko(new Error(`Chrome s'est arrêté (${code})\n${log.slice(-1500)}`))
  })
  const raw = (method, params = {}, session) =>
    new Promise((ok, ko) => {
      const n = ++count
      const timer = setTimeout(() => ko(new Error(`${method} : pas de réponse`)), 30000)
      waiting.set(n, {
        ok: (r) => (clearTimeout(timer), ok(r)),
        ko: (e) => (clearTimeout(timer), ko(e)),
      })
      child.stdio[3].write(JSON.stringify({ id: n, method, params, sessionId: session }) + '\0')
    })
  const send = (method, params) => raw(method, params, sessionId)

  // Sert dist/ à la page. Toute autre adresse est bloquée
  function serve({ requestId, request }) {
    const url = new URL(request.url)
    if (url.origin !== HOST)
      return send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' })
    const pathname = decodeURIComponent(url.pathname).replace(
      new RegExp(`^/sketchbooks/${id}/(\\d+)\\.webp$`),
      (_, n) => `/sketchbooks/${id}/${realPage(Number(n), id, drawings)}.webp`
    )
    let file = path.join(DIST, path.normalize(pathname))
    if (!path.extname(file)) file += '.html'
    if (!fs.existsSync(file))
      return send('Fetch.fulfillRequest', { requestId, responseCode: 404 })
    return send('Fetch.fulfillRequest', {
      requestId,
      responseCode: 200,
      responseHeaders: [
        { name: 'content-type', value: TYPES[path.extname(file)] ?? 'application/octet-stream' },
      ],
      body: fs.readFileSync(file).toString('base64'),
    })
  }

  child.stdio[4].setEncoding('utf8').on('data', (d) => {
    buffer += d
    let end
    while ((end = buffer.indexOf('\0')) >= 0) {
      const message = JSON.parse(buffer.slice(0, end))
      buffer = buffer.slice(end + 1)
      if (message.id) {
        const call = waiting.get(message.id)
        waiting.delete(message.id)
        if (message.error) call.ko(new Error(message.error.message))
        else call.ok(message.result)
      } else if (message.method === 'Fetch.requestPaused') {
        // Une requête annulée par la page (navigation) n'attend plus de réponse
        serve(message.params).catch(() => {})
      }
    }
  })

  const { targetInfos } = await raw('Target.getTargets')
  const { targetId } = targetInfos.find((t) => t.type === 'page')
  sessionId = (await raw('Target.attachToTarget', { targetId, flatten: true })).sessionId
  await send('Page.enable')
  await send('Fetch.enable', { patterns: [{ urlPattern: '*' }] })
  await send('Page.addScriptToEvaluateOnNewDocument', { source: CLOCK })

  const run = async (expression) => {
    const r = await send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    })
    if (r.exceptionDetails)
      throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
    return r.result.value
  }
  const close = async () => {
    const gone = new Promise((done) => child.once('exit', done))
    child.kill()
    await gone
    fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
  }
  return { send, run, close }
}

async function film({ send, run }, id, drawings, part, output) {
  const { name, year } = BOOKS[id]
  const turns = drawings.length
  await send('Emulation.setDeviceMetricsOverride', {
    width: WIDTH,
    height: HEIGHT,
    deviceScaleFactor: SCALE,
    mobile: false,
  })
  await send('Page.navigate', { url: 'about:blank' })
  await send('Page.navigate', { url: `${HOST}/art/sketchbooks/${id}` })

  const tick = () => run(`window.__tick?.(${1000 / FPS})`)
  let ready = false
  for (let i = 0; i < 300 && !ready; i++) {
    await sleep(50)
    await tick()
    ready = await run(`!!document.querySelector('[role=group] canvas')`)
  }
  if (!ready) throw new Error("Le carnet ne s'est pas affiché")
  await run(fs.readFileSync(path.join(HERE, 'page.js'), 'utf8') + `;reelPage(${JSON.stringify(name)}, ${JSON.stringify(year)}, '${part}')`)
  // La couverture et les premières pages finissent de charger
  for (let i = 0; i < 60; i++) {
    await sleep(30)
    await tick()
  }

  const click = await run(`(() => {
    const b = document.querySelector('#reel .cadre').getBoundingClientRect()
    return { x: b.left + b.width * 0.65, y: b.top + b.height / 2 }
  })()`)

  const ffmpeg = spawn(
    'ffmpeg',
    // prettier-ignore
    ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-',
     '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '16', '-preset', 'slow',
     '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', output],
    { stdio: ['pipe', 'inherit', 'inherit'] }
  )
  const encoded = new Promise((ok, ko) => {
    ffmpeg.on('error', ko)
    ffmpeg.on('exit', (code) => (code ? ko(new Error(`ffmpeg : code ${code}`)) : ok()))
  })
  encoded.catch(() => {})
  ffmpeg.stdin.on('error', () => {})

  const shoot = async (seconds) => {
    for (let i = 0; i < Math.round(seconds * FPS); i++) {
      await tick()
      const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 95 })
      if (!ffmpeg.stdin.write(Buffer.from(data, 'base64')))
        await Promise.race([new Promise((done) => ffmpeg.stdin.once('drain', done)), encoded])
    }
  }
  const page = () => run('location.hash')

  await shoot(START)
  for (let i = 1; i <= turns; i++) {
    for (const type of ['mousePressed', 'mouseReleased'])
      await send('Input.dispatchMouseEvent', { type, ...click, button: 'left', clickCount: 1 })
    await shoot(TURN + HOLD)
    if ((await page()) !== `#page=${i * 2}`)
      throw new Error(`Double page ${i} : le livre est à « ${await page()} »`)
    console.log(`${i}/${turns}`)
  }
  // Retour à la couverture : touche Début du livre
  await run(`document.querySelector('[role=group]').dispatchEvent(
    new KeyboardEvent('keydown', { key: 'Home', bubbles: true, cancelable: true }))`)
  await shoot(TURN + END)

  ffmpeg.stdin.end()
  await encoded
  console.log(output)
}

for (const id of ids) {
  const { name, reels } = BOOKS[id]
  for (const [i, drawings] of reels.entries()) {
    // Un Chrome neuf par reel : les mêmes adresses de pages y servent d'autres dessins
    const chrome = await openChrome(id, drawings)
    try {
      await film(chrome, id, drawings, reels.length > 1 ? 'I'.repeat(i + 1) : '', path.join(HERE, `${name.replace(/[^a-z0-9]+/g, '-')}-${i + 1}.mp4`))
    } finally {
      await chrome.close()
    }
  }
}
