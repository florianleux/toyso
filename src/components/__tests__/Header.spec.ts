import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'
import { controlNames } from './accessibleNames'

// La langue est lue une seule fois, à l'import d'i18n.ts : modules rechargés pour chaque langue
async function renderHeader(lang: string) {
  vi.resetModules()
  vi.stubEnv('SSR', false)
  vi.stubGlobal('document', { documentElement: { lang, classList: { contains: () => false } } })
  const { default: Header } = await import('../Header.vue')
  const { createAppRouter } = await import('@/router')
  return renderToString(createSSRApp(Header).use(createAppRouter(createMemoryHistory())))
}

describe('Header', () => {
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
  })

  it.each([
    {
      lang: 'fr',
      expected: [
        'Logo toyso',
        'Art',
        'Dev',
        'LinkedIn',
        'GitHub',
        'Contactez-moi',
        'English version',
        'Activer le mode sombre',
      ],
    },
    {
      lang: 'en',
      expected: [
        'Toyso logo',
        'Art',
        'Dev',
        'LinkedIn',
        'GitHub',
        'Contact me',
        'Version française',
        'Switch to dark mode',
      ],
    },
  ])('$lang : chaque lien et bouton a un nom, sans le texte masqué', async ({ lang, expected }) => {
    expect(controlNames(await renderHeader(lang))).toEqual(expected)
  })

  it.each([
    '<span class="hidden md:inline">art</span>',
    '<span class="flex max-md:hidden"><span>a</span>rt</span>',
    '<img class="hidden md:block" alt="art">',
  ])('un contenu masqué ne donne pas de nom : %s', (content) => {
    expect(controlNames(`<a>${content}</a><a class="hidden">art</a>`)).toEqual(['', 'art'])
  })
})
