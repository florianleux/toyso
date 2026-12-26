import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'

// La langue est lue une seule fois, à l'import d'i18n.ts : modules rechargés pour chaque langue
async function renderBreadcrumb(lang: string, path: string) {
  vi.resetModules()
  vi.stubEnv('SSR', false)
  vi.stubGlobal('document', { documentElement: { lang, classList: { contains: () => false } } })
  const { default: Breadcrumb } = await import('../Breadcrumb.vue')
  const { createAppRouter } = await import('@/router')
  const router = createAppRouter(createMemoryHistory())
  await router.push(path)
  return renderToString(createSSRApp(Breadcrumb).use(router))
}

const text = (html: string) => html.replace(/<!--.*?-->|<[^>]*>/g, '')

describe("fil d'Ariane d'une page à trois niveaux", () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it.each([
    { lang: 'fr', name: 'Fil d&#39;Ariane', labels: ['Art', 'Carnets', 'Carnet'] },
    { lang: 'en', name: 'Breadcrumb', labels: ['Art', 'Sketchbooks', 'Sketchbook'] },
  ])('$lang : navigation nommée, page en cours signalée', async ({ lang, name, labels }) => {
    const html = await renderBreadcrumb(lang, '/art/sketchbooks/1')

    expect(/^<nav[^>]* aria-label="([^"]*)"/.exec(html)?.[1]).toBe(name)

    const current = html.match(/<(\w+)[^>]* aria-current="page"[^>]*>.*?<\/\1>/g) ?? []
    expect(current.map(text)).toEqual([labels[2]])

    // L'espace final sécable du séparateur laisse le fil passer à la ligne
    const separators = html.match(/<span[^>]* aria-hidden="true"[^>]*>.*?<\/span>/g) ?? []
    expect(separators.map(text)).toEqual(['\u00a0• ', '\u00a0• '])
    expect(text(html).split('\u00a0• ')).toEqual(labels)
  })
})
