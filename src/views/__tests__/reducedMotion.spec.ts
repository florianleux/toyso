// @vitest-environment client-sans-dom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createRenderer, nextTick } from 'vue'
import { createMemoryHistory, RouterView } from 'vue-router'
import { createHead } from '@unhead/vue/server'

// Les tests n'ont pas de DOM : Vue affiche la page avec ces éléments. Une vidéo se charge comme
// dans un navigateur : ses métadonnées avec preload="metadata", le reste une fois lancée
class FakeElement {
  parent: FakeElement | null = null
  children: FakeElement[] = []
  attributes: Record<string, unknown> = {}
  style = { display: '' }
  isPlaying = false

  constructor(readonly tag: string) {}

  get src() {
    return this.attributes.src as string
  }
  set src(value) {
    this.attributes.src = value
  }
  set preload(value: string) {
    if (value === 'metadata') this.emit('onLoadedmetadata')
  }

  // Hors du flux et invisible (LOADING_STYLE), ou display: none (v-show)
  get isShown() {
    const style = this.attributes.style as { visibility?: string } | undefined
    return style?.visibility !== 'hidden' && this.style.display !== 'none'
  }

  emit(handler: string) {
    ;(this.attributes[handler] as (() => void) | undefined)?.()
  }

  async play() {
    this.isPlaying = true
    this.emit('onLoadedmetadata')
    this.emit('onCanplay')
  }
  pause() {
    this.isPlaying = false
  }
  load() {}

  all(): FakeElement[] {
    return [this, ...this.children.flatMap((child) => child.all())]
  }
}

const { createApp } = createRenderer<FakeElement, FakeElement>({
  createElement: (tag) => new FakeElement(tag),
  createText: () => new FakeElement('#text'),
  createComment: () => new FakeElement('#comment'),
  setText: () => {},
  setElementText: () => {},
  parentNode: (node) => node.parent,
  nextSibling: (node) => {
    const siblings = node.parent?.children ?? []
    return siblings[siblings.indexOf(node) + 1] ?? null
  },
  insert: (node, parent, anchor) => {
    node.parent = parent
    parent.children.splice(anchor ? parent.children.indexOf(anchor) : Infinity, 0, node)
  },
  remove: (node) => {
    node.parent?.children.splice(node.parent.children.indexOf(node), 1)
    node.parent = null
  },
  patchProp: (element, name, _, value) => (element.attributes[name] = value),
})

// Vidéos de la page, toutes à l'écran, une fois chargées
async function videos(path: string, { reducedMotion }: { reducedMotion: boolean }) {
  vi.stubGlobal('document', { documentElement: { lang: 'fr' } })
  vi.stubGlobal('sessionStorage', { getItem: () => null, setItem: () => {} })
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reducedMotion && query === '(prefers-reduced-motion: reduce)',
  }))
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(private callback: (entries: unknown[], observer: unknown) => void) {}
      observe() {
        this.callback([{ isIntersecting: true }], this)
      }
      disconnect() {}
    }
  )

  // Importé ici : i18n.ts lit la langue dans document
  const { createAppRouter } = await import('@/router')
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  const body = new FakeElement('body')
  createApp(RouterView).use(router).use(createHead()).mount(body)
  await nextTick()

  return body
    .all()
    .filter(({ tag }) => tag === 'video')
    .map((video) => {
      const siblings = video.parent!.children
      const placeholder = siblings[siblings.indexOf(video) + 1]!
      return {
        isPlaying: video.isPlaying,
        isShown: video.isShown && !placeholder.isShown,
        hasControls: 'controls' in video.attributes,
        startsAt: Number(/#t=([\d.]+)$/.exec(video.src)?.[1] ?? 0),
      }
    })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

const PAGES = [
  { path: '/art/animations', count: 7 },
  { path: '/art/all', count: 7 },
  { path: '/art/illustrations/abyss', count: 1 },
  { path: '/dev/refurbished', count: 1 },
  { path: '/dev/keynotes/lets-build-a-lighthouse', count: 2 },
  { path: '/dev/ahoy', count: 1 },
  { path: '/dev/iso-potager', count: 4 },
]

describe('avec « réduire les animations »', () => {
  it.each([...PAGES, { path: '/art/epopee-temporelle', count: 1 }])(
    '$path : aucune vidéo ne démarre, chacune montre une image et ses contrôles',
    async ({ path, count }) => {
      // À 1 s, aucune vidéo n'est sur une image blanche
      expect(await videos(path, { reducedMotion: true })).toEqual(
        Array(count).fill({ isPlaying: false, isShown: true, hasControls: true, startsAt: 1 })
      )
    }
  )
})

describe('sans la préférence', () => {
  it.each(PAGES)('$path : chaque vidéo démarre seule', async ({ path, count }) => {
    expect(await videos(path, { reducedMotion: false })).toEqual(
      Array(count).fill({ isPlaying: true, isShown: true, hasControls: true, startsAt: 0 })
    )
  })
})
