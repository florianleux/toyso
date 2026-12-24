/**
 * Mesure les flashs d'une vidéo (WCAG 2.3.1 : pas plus de 3 par seconde sur un quart de la zone
 * regardée). Demande ffmpeg. C'est une approximation, l'outil PEAT fait foi : la part est calculée
 * sur l'image entière, une zone plus petite peut clignoter davantage.
 */
import { execFileSync } from 'node:child_process'

export interface Frame {
  /** Instant d'affichage, en secondes */
  time: number
  /** Luminance relative de chaque pixel, de 0 à 1 */
  luminance: ArrayLike<number>
}

const SIZE = 64
const MIN_CHANGE = 0.1
const MAX_DARK = 0.8
// Un flash est une paire de changements opposés : le 8e changement en une seconde est le 4e flash
const TOO_MANY_CHANGES = 8

/** Luminance relative d'un canal sRGB, de 0 à 255 (définition des WCAG) */
const LINEAR = Array.from({ length: 256 }, (_, value) => {
  const channel = value / 255
  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
})

/** Toutes les images de la vidéo, réduites à 64×64 */
export function readFrames(file: string): { frames: Frame[]; duration: number } {
  const entries = 'packet=pts_time:format=duration'
  const probeArgs = ['-v', 'error', '-select_streams', 'v:0', '-show_entries', entries]
  const probe = JSON.parse(
    execFileSync('ffprobe', [...probeArgs, '-of', 'json', file], { encoding: 'utf8' })
  ) as { packets: { pts_time: string }[]; format: { duration: string } }
  // Les paquets arrivent dans l'ordre de décodage, ffmpeg rend les images dans l'ordre d'affichage
  const times = probe.packets.map(({ pts_time }) => Number(pts_time)).sort((a, b) => a - b)

  const scale = `scale=${SIZE}:${SIZE}:flags=area`
  // passthrough : sans lui, ffmpeg duplique les images affichées plus longtemps que les autres
  const rgbArgs = ['-fps_mode', 'passthrough', '-pix_fmt', 'rgb24', '-f', 'rawvideo', '-']
  const rgb = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-vf', scale, ...rgbArgs], {
    maxBuffer: Infinity,
  })
  // Une image manquante passerait pour une image sans flash
  const decoded = rgb.length / (SIZE * SIZE * 3)
  if (decoded !== times.length)
    throw new Error(`${file} : ${decoded} images décodées sur ${times.length}`)

  const frames = times.map((time, image) => ({
    time,
    luminance: Float64Array.from({ length: SIZE * SIZE }, (_, pixel) => {
      const i = (image * SIZE * SIZE + pixel) * 3
      return (
        0.2126 * LINEAR[rgb[i]!]! + 0.7152 * LINEAR[rgb[i + 1]!]! + 0.0722 * LINEAR[rgb[i + 2]!]!
      )
    }),
  }))
  return { frames, duration: Number(probe.format.duration) }
}

/**
 * Plus grande part des pixels (0 à 1) qui dépassent 3 flashs par seconde au même moment, et ce
 * moment. La vidéo est lue deux fois de suite : le site les passe en boucle.
 */
export function worstFlashShare(frames: Frame[], duration: number) {
  const pixels = frames[0]!.luminance.length
  const images = [0, duration].flatMap((start) =>
    frames.map(({ time, luminance }) => ({ time: start + time, luminance }))
  )
  const flashing = images.map(() => 0)

  for (let pixel = 0; pixel < pixels; pixel++) {
    const changes: number[] = []
    let rising: boolean | undefined
    let dark = Infinity
    let light = -Infinity
    images.forEach(({ time, luminance }, image) => {
      const value = luminance[pixel]!
      dark = Math.min(dark, value)
      light = Math.max(light, value)
      const up = rising !== true && dark < MAX_DARK && value - dark >= MIN_CHANGE
      const down = rising !== false && value < MAX_DARK && light - value >= MIN_CHANGE
      if (up || down) {
        rising = up
        dark = light = value
        changes.push(time)
      }
      if (time - (changes.at(-TOO_MANY_CHANGES) ?? -Infinity) <= 1) flashing[image]!++
    })
  }

  const worst = Math.max(...flashing)
  return { share: worst / pixels, time: images[flashing.indexOf(worst)]!.time % duration }
}
