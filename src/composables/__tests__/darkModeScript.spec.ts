import { describe, expect, it } from 'vitest'
import html from '../../../index.html?raw'

// La règle vit dans le script en ligne d'index.html, exécuté avant le premier affichage :
// on lit et on exécute ce script lui-même, pas une copie
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
  .map(([, code]) => code!)
  .find((code) => code.includes('darkMode'))!

function classesAt(hour: number, saved: string | null): string[] {
  const classes: string[] = []
  const run = new Function('localStorage', 'document', 'Date', script)
  run(
    { getItem: (key: string) => (key === 'darkMode' ? saved : null) },
    { documentElement: { classList: { add: (name: string) => classes.push(name) } } },
    class {
      getHours = () => hour
    }
  )
  return classes
}

describe("script du mode sombre d'index.html", () => {
  it.each([23, 0, 4])('première visite à %i h : sombre', (hour) => {
    expect(classesAt(hour, null)).toEqual(['dark-mode'])
  })

  it.each([5, 14, 22])('première visite à %i h : clair', (hour) => {
    expect(classesAt(hour, null)).toEqual([])
  })

  it("un choix enregistré l'emporte sur l'heure", () => {
    expect(classesAt(14, 'true')).toEqual(['dark-mode'])
    expect(classesAt(2, 'false')).toEqual([])
  })
})
