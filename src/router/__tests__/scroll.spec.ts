import { afterEach, describe, expect, it, vi } from 'vitest'
import { createMemoryHistory } from 'vue-router'
import { createAppRouter } from '..'

// Sans DOM, vue-router ne fait pas défiler la page : on lit la position qu'il demanderait
async function scrollTo(
  path: string,
  { reducedMotion = false, saved = null as null | { left: number; top: number } } = {}
) {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: reducedMotion && query === '(prefers-reduced-motion: reduce)',
  }))
  const { options, resolve, currentRoute } = createAppRouter(createMemoryHistory())
  const to = resolve(path) as typeof currentRoute.value
  return options.scrollBehavior!(to, currentRoute.value, saved)
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('défilement au changement de page', () => {
  it('remonte en haut avec un défilement animé', async () => {
    expect(await scrollTo('/dev')).toEqual({ top: 0, behavior: 'smooth' })
  })

  it('avec « réduire les animations », remonte en haut sans défilement animé', async () => {
    expect(await scrollTo('/dev', { reducedMotion: true })).toEqual({ top: 0, behavior: 'auto' })
  })

  it.each([{ reducedMotion: true }, { reducedMotion: false }])(
    'retour arrière, reducedMotion=$reducedMotion : reprend la position quittée',
    async ({ reducedMotion }) => {
      const saved = { left: 0, top: 420 }
      expect(await scrollTo('/dev', { reducedMotion, saved })).toEqual(saved)
    }
  )
})
