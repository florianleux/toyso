// Reel 3D du carnet 13 : node reels.local/carnet-3d/rendu.mjs
// Essai sans Chrome : node rendu.mjs essai (écrit essai.html, images intégrées, à ouvrir dans un navigateur)
import fs from 'node:fs'
import os from 'node:os'
import path from 'node:path'
import { spawn } from 'node:child_process'
import { buildSync } from 'esbuild'

const HERE = import.meta.dirname
const PAGES = path.join(HERE, '../../public/sketchbooks/13')
const HOST = 'http://toyso.test'
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const FPS = 30
const js = buildSync({ entryPoints: [path.join(HERE, 'scene.js')], bundle: true, format: 'esm', target: 'es2022', write: false }).outputFiles[0].text
const html = (avant = '') => `<!doctype html><meta charset="utf-8"><body style="margin:0">${avant}<script type="module">${js.replaceAll('</script', '<\\/script')}</script>`
const fichier = (p) => (p.startsWith('tex/') ? path.join(PAGES, p.slice(4)) : path.join(HERE, p))

if (process.argv[2] === 'essai') {
  const uri = (p, type) => [p, `data:image/${type};base64,${fs.readFileSync(fichier(p)).toString('base64')}`]
  const donnees = Object.fromEntries([...fs.readdirSync(PAGES).map((f) => uri(`tex/${f}`, 'webp')), uri('fond/001.jpg', 'jpeg')])
  fs.writeFileSync(path.join(HERE, 'essai.html'), html(`<script>window.FICHIERS=${JSON.stringify(donnees)}</script>`))
  process.exit()
}

const profile = fs.mkdtempSync(path.join(os.tmpdir(), 'carnet-3d-'))
const chrome = spawn(CHROME, ['--headless=new', '--remote-debugging-pipe', `--user-data-dir=${profile}`, '--no-first-run', '--enable-unsafe-swiftshader', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe', 'pipe', 'pipe'] })
let log = '', buffer = '', count = 0, sessionId
const waiting = new Map()
chrome.stderr.on('data', (d) => (log += d))
chrome.stdio[3].on('error', () => {})
const gone = new Promise((done) => chrome.on('exit', (code) => {
  for (const { ko } of waiting.values()) ko(new Error(`Chrome s'est arrêté (${code})\n${log.slice(-1500)}`))
  done()
}))
const raw = (method, params = {}, session) => new Promise((ok, ko) => {
  const n = ++count
  const timer = setTimeout(() => ko(new Error(`${method} : pas de réponse`)), 60000)
  waiting.set(n, { ok: (r) => (clearTimeout(timer), ok(r)), ko: (e) => (clearTimeout(timer), ko(e)) })
  chrome.stdio[3].write(JSON.stringify({ id: n, method, params, sessionId: session }) + '\0')
})
const send = (method, params) => raw(method, params, sessionId)
const TYPES = { '.webp': 'image/webp', '.jpg': 'image/jpeg' }
function serve({ requestId, request }) {
  const url = new URL(request.url)
  if (url.origin !== HOST) return send('Fetch.failRequest', { requestId, errorReason: 'BlockedByClient' })
  const p = url.pathname.slice(1)
  const file = fichier(path.normalize(p))
  if (p && !(TYPES[path.extname(p)] && fs.existsSync(file))) return send('Fetch.fulfillRequest', { requestId, responseCode: 404 })
  return send('Fetch.fulfillRequest', {
    requestId, responseCode: 200,
    responseHeaders: [{ name: 'content-type', value: p ? TYPES[path.extname(p)] : 'text/html' }],
    body: (p ? fs.readFileSync(file) : Buffer.from(html())).toString('base64'),
  })
}
chrome.stdio[4].setEncoding('utf8').on('data', (d) => {
  buffer += d
  let end
  while ((end = buffer.indexOf('\0')) >= 0) {
    const m = JSON.parse(buffer.slice(0, end))
    buffer = buffer.slice(end + 1)
    if (m.id) {
      const call = waiting.get(m.id)
      waiting.delete(m.id)
      if (m.error) call.ko(new Error(m.error.message))
      else call.ok(m.result)
    } else if (m.method === 'Fetch.requestPaused') serve(m.params).catch(() => {})
    else if (m.method === 'Runtime.exceptionThrown') console.error(m.params.exceptionDetails.exception?.description)
  }
})
const run = async (expression) => {
  const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true })
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text)
  return r.result.value
}

try {
  const { targetInfos } = await raw('Target.getTargets')
  sessionId = (await raw('Target.attachToTarget', { targetId: targetInfos.find((t) => t.type === 'page').targetId, flatten: true })).sessionId
  await send('Runtime.enable')
  await send('Fetch.enable', { patterns: [{ urlPattern: '*' }] })
  await send('Page.navigate', { url: `${HOST}/` })
  for (let i = 0; i < 300 && !(await run('!!window.ready')); i++) await new Promise((done) => setTimeout(done, 200))
  const total = Math.round((await run('DUR')) * FPS)
  const output = path.join(HERE, '../sh-t-show-3d.mp4')
  // prettier-ignore
  const ffmpeg = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(FPS), '-i', '-',
    '-vf', 'scale=out_color_matrix=bt709:out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '19', '-preset', 'medium',
    '-color_primaries', 'bt709', '-color_trc', 'bt709', '-colorspace', 'bt709', '-movflags', '+faststart', output], { stdio: ['pipe', 'inherit', 'inherit'] })
  const encoded = new Promise((ok, ko) => {
    ffmpeg.on('error', ko)
    ffmpeg.on('exit', (code) => (code ? ko(new Error(`ffmpeg : code ${code}`)) : ok()))
  })
  encoded.catch(() => {})
  ffmpeg.stdin.on('error', () => {})
  for (let i = 0; i < total; i++) {
    const data = await run(`draw(${i / FPS}).then(() => document.querySelector('canvas').toDataURL('image/jpeg', .95).split(',')[1])`)
    if (!ffmpeg.stdin.write(Buffer.from(data, 'base64'))) await Promise.race([new Promise((done) => ffmpeg.stdin.once('drain', done)), encoded])
    if (i % 100 === 0) console.log(`${i}/${total}`)
  }
  ffmpeg.stdin.end()
  await encoded
  console.log(output)
} finally {
  chrome.kill()
  await gone
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 })
}
