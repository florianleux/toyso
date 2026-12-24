import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import Video from '../Video.vue'

const props = { src: '/test/molitor.mp4', alt: 'Molitor', ratio: 'portrait' } as const

describe('Video', () => {
  it.each([{ autoplay: true }, { autoplay: false }])(
    'autoplay=$autoplay : bouton pause (controls), en boucle, sans son',
    async ({ autoplay }) => {
      const html = await renderToString(createSSRApp(() => h(Video, { ...props, autoplay })))
      const attributes = html.match(/<video([^>]*)>/)![1]!.split(' ')
      expect(attributes).toEqual(expect.arrayContaining(['controls', 'loop', 'muted']))
    }
  )
})
