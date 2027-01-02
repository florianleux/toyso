/**
 * Fiches des carnets (src/constants/carnets.json), pour les scripts de pages, de reels et de
 * carrousels. Le site lit le même fichier dans src/constants/images.ts.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const FILE = resolve(import.meta.dirname, '../src/constants/carnets.json')

export interface Carnet {
  id: string
  title?: string
  // Seulement s'il diffère du titre français
  titleEn?: string
  year?: number
  // Pages intérieures. 0 : couverture seule, carnet grisé sur le site
  pages: number
  // Dessins sur deux pages face à face : [gauche, droite]
  spreads?: [number, number][]
}

export function readCarnets(): Carnet[] {
  return JSON.parse(readFileSync(FILE, 'utf8'))
}

// Page à gauche d'un dessin quand les feuilles sont déplacées : l'autre moitié d'une double page,
// sinon le verso du dessin précédent (page 1 avant le premier dessin)
export function leftPage({ spreads }: Carnet, drawing: number | undefined, previous = 0): number {
  return spreads?.find(([, right]) => right === drawing)?.[0] ?? previous + 1
}

// Remplacé dans le texte : le fichier garde un carnet par ligne
export function withPages(json: string, id: string, pages: number): string {
  const line = new RegExp(`("id": "${id}",.*"pages": )\\d+`)
  if (!line.test(json)) throw new Error(`Carnet ${id} absent de src/constants/carnets.json`)
  return json.replace(line, (_, start: string) => `${start}${pages}`)
}

export function savePages(id: string, pages: number) {
  writeFileSync(FILE, withPages(readFileSync(FILE, 'utf8'), id, pages))
  console.log(`\n${pages} pages, écrit dans src/constants/carnets.json (carnet ${id})`)
}
