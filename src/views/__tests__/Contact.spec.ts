import { readFileSync } from 'node:fs'
import { createRequire } from 'node:module'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { compile } from 'tailwindcss'
import { createRenderer, nextTick } from 'vue'
import { createMemoryHistory } from 'vue-router'
import { createHead } from '@vueuse/head'

type Listener = (event: unknown) => unknown

// Les tests n'ont pas de DOM : Vue affiche la page avec ces éléments, qui prennent et perdent le
// focus comme dans un navigateur
class FakeElement {
  parent: FakeElement | null = null
  children: FakeElement[] = []
  attributes: Record<string, unknown> = {}
  listeners: Record<string, Listener> = {}
  selected = false
  private ownValue = ''

  constructor(
    readonly tag: string,
    public text = ''
  ) {}

  get textContent(): string {
    return this.text + this.children.map((child) => child.textContent).join('')
  }

  get options() {
    return this.all().filter(({ tag }) => tag === 'option')
  }
  get selectedIndex() {
    return this.options.findIndex(({ selected }) => selected)
  }
  set selectedIndex(index) {
    this.options.forEach((option, i) => (option.selected = i === index))
  }

  get value(): string {
    return this.tag === 'select' ? (this.options[this.selectedIndex]?.value ?? '') : this.ownValue
  }
  set value(value) {
    if (this.tag === 'select')
      this.selectedIndex = this.options.findIndex((option) => option.value === value)
    else this.ownValue = value
  }

  addEventListener(name: string, listener: Listener) {
    this.listeners[name] = listener
  }

  all(): FakeElement[] {
    return [this, ...this.children.flatMap((child) => child.all())]
  }

  // Un titre ne prend le focus que s'il a un tabindex
  focus() {
    const isControl = ['input', 'select', 'textarea', 'button'].includes(this.tag)
    if (isControl || 'tabindex' in this.attributes) page.activeElement = this
  }

  remove() {
    if (this.all().includes(page.activeElement)) page.activeElement = page.body
    this.parent?.children.splice(this.parent.children.indexOf(this), 1)
    this.parent = null
  }
}

let page: { body: FakeElement; activeElement: FakeElement; documentElement: { lang: string } }

const { createApp } = createRenderer<FakeElement, FakeElement>({
  createElement: (tag) => new FakeElement(tag),
  createText: (text) => new FakeElement('#text', text),
  createComment: () => new FakeElement('#comment'),
  setText: (node, text) => (node.text = text),
  setElementText: (element, text) => (element.text = text),
  parentNode: (node) => node.parent,
  nextSibling: (node) => {
    const siblings = node.parent?.children ?? []
    return siblings[siblings.indexOf(node) + 1] ?? null
  },
  insert: (node, parent, anchor) => {
    node.parent = parent
    parent.children.splice(anchor ? parent.children.indexOf(anchor) : Infinity, 0, node)
  },
  remove: (node) => node.remove(),
  patchProp: (element, name, _, value) => {
    if (name === 'onSubmit') element.addEventListener('submit', value)
    else if (name === 'value') element.value = value
    else element.attributes[name] = value
  },
})

const MESSAGE = {
  name: 'Ana',
  email: 'ana@example.com',
  subject: 'dev',
  message: 'Bonjour, un site pour mon studio ?',
}

// Contenu de sessionStorage, gardé d'une ouverture de la page à l'autre dans un même test
const storage = new Map<string, string>()

// Aucun vrai message ne part : answer remplace la réponse du serveur
async function openContact(
  answer: () => Promise<Response> = async () => new Response(),
  lang: 'fr' | 'en' = 'fr'
) {
  vi.resetModules()
  const body = new FakeElement('body')
  page = { body, activeElement: body, documentElement: { lang } }
  const alert = vi.fn()
  vi.stubGlobal('document', page)
  vi.stubGlobal('sessionStorage', {
    getItem: (key: string) => storage.get(key) ?? null,
    setItem: (key: string, value: string) => storage.set(key, value),
  })
  vi.stubGlobal('alert', alert)
  vi.stubGlobal('fetch', answer)
  // Le vrai FormData refuse un faux formulaire. Son contenu ne compte pas ici
  vi.stubGlobal('FormData', Map)

  // Importés ici, et rechargés à chaque test : i18n.ts lit la langue dans document une seule fois
  const { createAppRouter } = await import('@/router')
  const { default: Contact } = await import('../Contact.vue')
  createApp(Contact).use(createAppRouter(createMemoryHistory())).use(createHead()).mount(body)

  const find = (matches: (element: FakeElement) => boolean) => body.all().find(matches)!
  const fields = () =>
    Object.keys(MESSAGE).map((name) => find(({ attributes }) => attributes.name === name))
  const fill = () =>
    fields().forEach((field, i) => {
      field.value = Object.values(MESSAGE)[i]!
      field.listeners[field.tag === 'select' ? 'change' : 'input']!({ target: field })
    })

  return {
    alert,
    fill,
    texts: () => fields().map((field) => field?.value),
    send: async () => {
      fill()
      find(({ tag }) => tag === 'button').focus()
      const form = find(({ tag }) => tag === 'form')
      await form.listeners.submit!({ target: [], preventDefault: () => {} })
    },
  }
}

// CSS du site, avec celui que Tailwind génère pour les classes de ces éléments
async function cssOf(elements: FakeElement[]) {
  const { resolve } = createRequire(import.meta.url)
  const read = (path: string) => readFileSync(path, 'utf8')
  const { build } = await compile(read(resolve('../../style.css')), {
    loadStylesheet: async (id) => {
      const path = resolve(`${id}/index.css`)
      return { path, base: '', content: read(path) }
    },
  })
  return build(elements.flatMap(({ attributes }) => String(attributes.class ?? '').split(' ')))
}

// Couleur d'une variable de style.css, en [rouge, vert, bleu]
const colorOf = (css: string, variable: string) =>
  new RegExp(`${variable}: #(..)(..)(..);`)
    .exec(css)!
    .slice(1)
    .map((hex) => parseInt(hex, 16))

// Formule de contraste des WCAG
const luminance = (color: number[]) => {
  const [r, g, b] = color.map((value) =>
    value / 255 <= 0.04045 ? value / 255 / 12.92 : ((value / 255 + 0.055) / 1.055) ** 2.4
  )
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!
}
const contrast = (a: number[], b: number[]) => {
  const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y)
  return (light! + 0.05) / (dark! + 0.05)
}

// Plus petit contraste d'un texte sur le fond du site et les lignes de sa grille, en clair et en
// sombre : le mode sombre inverse les couleurs de l'écran
const lowestContrast = (css: string, color: number[], opacity = 1) =>
  Math.min(
    ...['--color-background', '--color-grid-line', '--color-grid-line-alt'].flatMap((variable) => {
      const background = colorOf(css, variable)
      const text = color.map((value, i) => value * opacity + background[i]! * (1 - opacity))
      const invert = (rgb: number[]) => rgb.map((value) => 255 - value)
      return [contrast(text, background), contrast(invert(text), invert(background))]
    })
  )

afterEach(() => {
  storage.clear()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe('formulaire de contact', () => {
  it('message envoyé : le focus passe sur le titre « Message envoyé ! »', async () => {
    const { send } = await openContact()
    await send()
    expect(page.activeElement.textContent).toBe('Message envoyé !')
  })

  it('message envoyé : ce titre est un <h2>, sous le <h1> de la page', async () => {
    const { send } = await openContact()
    await send()
    const headings = page.body.all().filter(({ tag }) => /^h[1-6]$/.test(tag))
    expect(headings.map(({ tag, textContent }) => [tag, textContent])).toEqual([
      ['h1', 'contactez-moi'],
      ['h2', 'Message envoyé !'],
    ])
  })

  it.each([
    { failure: 'le serveur répond 500', answer: async () => new Response(null, { status: 500 }) },
    { failure: 'le réseau est coupé', answer: () => Promise.reject(new TypeError('coupé')) },
  ])(
    '$failure : une alerte apparaît, le formulaire garde les textes saisis',
    async ({ answer }) => {
      vi.spyOn(console, 'error').mockImplementation(() => {})
      const { send, alert, texts } = await openContact(answer)
      await send()
      expect(alert.mock.calls).toEqual([['Une erreur est survenue. Veuillez réessayer.']])
      expect(texts()).toEqual(Object.values(MESSAGE))
    }
  )

  it("le navigateur propose le nom et l'email enregistrés, dans ces deux champs seulement", async () => {
    await openContact()
    const fields = page.body.all().filter(({ attributes }) => 'autocomplete' in attributes)
    expect(fields.map(({ attributes }) => [attributes.id, attributes.autocomplete])).toEqual([
      ['name', 'name'],
      ['email', 'email'],
    ])
  })

  it('changer de langue recharge la page : le formulaire garde les textes saisis', async () => {
    const { fill } = await openContact()
    fill()
    await nextTick()
    const { texts } = await openContact(undefined, 'en')
    await nextTick()
    expect(page.body.textContent).toContain('required field')
    expect(texts()).toEqual(Object.values(MESSAGE))
  })

  it('chaque placeholder a un contraste de 4,5 au moins, en clair et en sombre', async () => {
    await openContact()
    const fields = page.body.all().filter(({ attributes }) => attributes.placeholder)
    expect(fields).toHaveLength(3)
    for (const field of fields) {
      const css = await cssOf([field])
      // La dernière règle l'emporte : celle d'une classe, sinon les 50 % par défaut de Tailwind
      const rules = [...css.matchAll(/::placeholder \{[^}]*currentcolor (\d+)%/g)]
      const opacity = Number(rules.at(-1)![1]) / 100
      const name = String(field.attributes.name)
      expect(
        lowestContrast(css, colorOf(css, '--color-text'), opacity),
        name
      ).toBeGreaterThanOrEqual(4.5)
    }
  })

  it('chaque astérisque a un contraste de 4,5 au moins, en clair et en sombre', async () => {
    await openContact()
    const asterisks = page.body.all().filter(({ text }) => text === '*')
    // Un par champ et celui de la légende
    expect(asterisks).toHaveLength(5)
    const css = await cssOf(asterisks)
    for (const { attributes } of asterisks) {
      const rule = new RegExp(`\\.${attributes.class} \\{\\s*color: var\\((.+)\\)`).exec(css)!
      expect(lowestContrast(css, colorOf(css, rule[1]!))).toBeGreaterThanOrEqual(4.5)
    }
  })

  it.each([
    { lang: 'fr', legend: '* champ obligatoire' },
    { lang: 'en', legend: '* required field' },
  ] as const)('$lang : $legend est écrit avant le premier champ', async ({ lang, legend }) => {
    await openContact(undefined, lang)
    const elements = page.body.all()
    const legendIndex = elements.findIndex(
      ({ textContent, tag }) => tag === 'p' && textContent === legend
    )
    const firstField = elements.findIndex(({ attributes }) => 'required' in attributes)
    expect(legendIndex).toBeGreaterThan(-1)
    expect(legendIndex).toBeLessThan(firstField)
  })
})
