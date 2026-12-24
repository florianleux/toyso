import { describe, expect, it, vi } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { controlNames } from './accessibleNames'
import Image from '../Image.vue'
import Video from '../Video.vue'
import { useMediaLoading } from '@/composables/useMediaLoading'

vi.mock('@/composables/useMediaLoading', { spy: true })

const props = { src: '/test/molitor', alt: 'Molitor', ratio: 'landscape' } as const

describe.each([
  ['Image', Image],
  ['Video', Video],
])('%s', (_, component) => {
  it.each([
    { state: 'pendant le chargement', loaded: false },
    { state: 'une fois chargé', loaded: true },
  ])('$state, son texte est lu une seule fois', async ({ loaded }) => {
    // Le rendu SSR n'émet pas d'événement load : le test appelle handleLoad à sa place
    const media = useMediaLoading()
    if (loaded) media.handleLoad()
    vi.mocked(useMediaLoading).mockReturnValueOnce(media)

    const html = await renderToString(createSSRApp(() => h('a', h(component, props))))
    expect(controlNames(html)).toEqual(['Molitor'])
  })
})
