import { readFileSync } from 'node:fs'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import postcss from 'postcss'
import { useDarkMode } from '../useDarkMode'

// Vitest vide les imports de .css, ?raw compris
const styles = readFileSync(new URL('../../style.css', import.meta.url), 'utf8')

// Les tests n'ont pas de DOM : un bouton, un calque et <html> réduits à ce que lit useDarkMode
function openSite({ reducedMotion }: { reducedMotion: boolean }) {
  const classes = new Set<string>()
  vi.stubGlobal('document', {
    querySelector: () => ({
      offsetWidth: 1000,
      offsetHeight: 800,
      style: { transition: '', setProperty: () => {} },
    }),
    documentElement: {
      classList: {
        contains: (name: string) => classes.has(name),
        toggle: (name: string, on: boolean) => (on ? classes.add(name) : classes.delete(name)),
      },
    },
  })
  vi.stubGlobal('localStorage', { setItem: () => {} })
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reducedMotion && query === '(prefers-reduced-motion: reduce)',
  }))
  const { isDark, toggleWithAnimation } = useDarkMode()
  const button = {
    getBoundingClientRect: () => ({ left: 900, top: 10, width: 36, height: 36 }),
  } as HTMLElement
  return {
    click: () => toggleWithAnimation(button),
    mode: () => ({ page: classes.has('dark-mode'), icon: isDark.value }),
  }
}

const DARK = { page: true, icon: true }
const LIGHT = { page: false, icon: false }

beforeEach(() => {
  vi.useFakeTimers()
})

afterEach(() => {
  // Le module garde l'animation en cours d'un test à l'autre
  vi.runAllTimers()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('bouton du mode sombre', () => {
  it('un second clic attend la fin du cercle (800 ms)', () => {
    const { click, mode } = openSite({ reducedMotion: false })
    click()
    expect(mode()).toEqual(DARK)
    click()
    expect(mode()).toEqual(DARK)
    vi.advanceTimersByTime(800)
    click()
    expect(mode()).toEqual(LIGHT)
  })

  it('avec « réduire les animations », sans cercle à attendre, chaque clic change le mode', () => {
    const { click, mode } = openSite({ reducedMotion: true })
    click()
    expect(mode()).toEqual(DARK)
    click()
    expect(mode()).toEqual(LIGHT)
  })
})

describe('style.css avec « réduire les animations »', () => {
  it('coupe transitions et animations partout, sans les mettre à 0', () => {
    const rules: Record<string, Record<string, string>> = {}
    postcss.parse(styles).walkAtRules('media', (media) => {
      if (media.params !== '(prefers-reduced-motion: reduce)') return
      media.walkDecls(({ parent, prop, value, important }) => {
        for (const selector of (parent as postcss.Rule).selectors)
          (rules[selector] ??= {})[prop] = `${value}${important ? ' !important' : ''}`
      })
    })
    // Pas 0 : l'icône attend la fin de sa transition. Une seule fois : à cette vitesse, la roue de
    // chargement de zinejs clignoterait en boucle
    const instant = {
      'animation-duration': '0.01ms !important',
      'animation-iteration-count': '1 !important',
      'transition-duration': '0.01ms !important',
    }
    expect(rules).toEqual({ '*': instant, '::before': instant, '::after': instant })
  })
})
