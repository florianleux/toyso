import { execFileSync, spawnSync } from 'node:child_process'
import { statSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { readFrames, worstFlashShare } from '../video-flashes.ts'

// Pixels qui passent d'une luminance à l'autre, le même nombre de fois par seconde pendant 4 s
function blinking(changesPerSecond: number, pixels: [number, number][]) {
  return Array.from({ length: changesPerSecond * 4 }, (_, i) => ({
    time: i / changesPerSecond,
    luminance: pixels.map((pair) => pair[i % 2]!),
  }))
}

describe('worstFlashShare', () => {
  it.each([
    { cas: '4 flashs par seconde', changes: 8, pixels: [[1, 0]], share: 1 },
    { cas: '3 flashs par seconde', changes: 6, pixels: [[1, 0]], share: 0 },
    {
      cas: 'un pixel sur quatre',
      changes: 8,
      pixels: [
        [1, 0],
        [1, 1],
        [0, 0],
        [0.5, 0.5],
      ],
      share: 0.25,
    },
    { cas: 'changement de 10 %', changes: 8, pixels: [[0.5, 0.625]], share: 1 },
    { cas: 'changement sous 10 %', changes: 8, pixels: [[0.5, 0.5625]], share: 0 },
    { cas: 'valeur sombre à 0,80 ou plus', changes: 8, pixels: [[1, 0.8]], share: 0 },
  ] as { cas: string; changes: number; pixels: [number, number][]; share: number }[])(
    '$cas : $share',
    ({ changes, pixels, share }) => {
      expect(worstFlashShare(blinking(changes, pixels), 4).share).toBe(share)
    }
  )

  it('compte les flashs à cheval sur la fin et le début : la vidéo passe en boucle', () => {
    // 5 changements par lecture, un 6e quand elle recommence
    const frames = blinking(10, [[1, 0]]).slice(0, 6)
    expect(worstFlashShare(frames, 0.6).share).toBe(1)
    expect(worstFlashShare(frames, 60).share).toBe(0)
  })
})

const VIDEO = resolve(import.meta.dirname, '../../public/epopee-temporelle/epopee-temporelle.mp4')

// ffmpeg n'est pas une dépendance du projet : sans lui, seul le poids est vérifié
const hasFfmpeg = ['ffmpeg', 'ffprobe'].every((tool) => spawnSync(tool, ['-version']).status === 0)

describe('vidéo de L’épopée temporelle', () => {
  it('fait 14 Mo au plus', () => {
    expect(statSync(VIDEO).size).toBeLessThanOrEqual(14_000_000)
  })

  it.skipIf(!hasFfmpeg)('garde ses dimensions et les 1312 images du dessin', () => {
    const entries = 'stream=width,height,nb_frames'
    const args = ['-v', 'error', '-show_entries', entries, '-of', 'csv=p=0', VIDEO]
    expect(execFileSync('ffprobe', args, { encoding: 'utf8' }).trim()).toBe('840,472,1312')
  })

  it.skipIf(!hasFfmpeg)(
    'ne dépasse jamais 3 flashs par seconde sur plus d’un quart de l’image',
    () => {
      const { frames, duration } = readFrames(VIDEO)
      const { share, time } = worstFlashShare(frames, duration)
      expect(share, `à ${time.toFixed(1)} s`).toBeLessThanOrEqual(0.25)
    },
    30_000
  )
})
