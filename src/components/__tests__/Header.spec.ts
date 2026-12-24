import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp } from 'vue'
import { parse } from 'vue/compiler-sfc'
import { renderToString } from 'vue/server-renderer'
import { createMemoryHistory } from 'vue-router'

// La langue est lue une seule fois, à l'import d'i18n.ts : modules rechargés pour chaque langue
async function renderHeader(lang: string) {
  vi.resetModules()
  vi.stubEnv('SSR', false)
  vi.stubGlobal('document', { documentElement: { lang, classList: { contains: () => false } } })
  const { default: Header } = await import('../Header.vue')
  const { createAppRouter } = await import('@/router')
  return renderToString(createSSRApp(Header).use(createAppRouter(createMemoryHistory())))
}

type Node = {
  tag?: string
  content?: unknown
  props?: { name: string; value?: { content: string } }[]
  children?: Node[]
}

const attribute = (node: Node, name: string) =>
  node.props?.find((prop) => prop.name === name)?.value?.content

// Un texte masqué à une largeur au moins (hidden, md:hidden...) ne compte pas : les lecteurs
// d'écran ne le lisent pas à cette largeur
const isHidden = (node: Node) => /(^|[\s:])hidden(\s|$)/.test(attribute(node, 'class') ?? '')

const accessibleName = (node: Node): string =>
  attribute(node, 'aria-label') ??
  attribute(node, 'alt') ??
  (node.children ?? [])
    .filter((child) => !isHidden(child))
    .map((child) => (child.children ? accessibleName(child) : String(child.content ?? '')))
    .join('')
    .trim()

// Liens et boutons, dans l'ordre de la page
const controls = (node: Node): Node[] =>
  node.tag === 'a' || node.tag === 'button' ? [node] : (node.children ?? []).flatMap(controls)

function names(html: string) {
  const { descriptor } = parse(`<template>${html}</template>`, {
    templateParseOptions: { comments: false },
  })
  return controls(descriptor.template!.ast as Node).map(accessibleName)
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
    expect(names(await renderHeader(lang))).toEqual(expected)
  })

  it.each([
    '<span class="hidden md:inline">art</span>',
    '<span class="flex max-md:hidden"><span>a</span>rt</span>',
    '<img class="hidden md:block" alt="art">',
  ])('un contenu masqué ne donne pas de nom : %s', (content) => {
    expect(names(`<a>${content}</a><a class="hidden">art</a>`)).toEqual(['', 'art'])
  })
})
