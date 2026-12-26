import { expect, it } from 'vitest'
import { build, type Rollup } from 'vite'

// Le catalogue porte la description de chaque œuvre, dans les deux langues : seules les pages qui
// affichent des œuvres le téléchargent
it('le catalogue d’œuvres n’entre pas dans le JS chargé par toutes les pages', async () => {
  const { output } = (await build({
    logLevel: 'silent',
    build: { write: false, minify: false },
  })) as Rollup.RollupOutput
  const chunks = new Map(
    output.flatMap((file) => (file.type === 'chunk' ? [[file.fileName, file] as const] : []))
  )
  const isCatalogue = (id: string) => id.endsWith('/src/constants/images.ts')
  const holders = [...chunks.values()].filter(({ moduleIds }) => moduleIds.some(isCatalogue))
  expect(holders).toHaveLength(1)

  // L'entrée et les chunks qu'elle importe d'office
  const initial = new Set([...chunks.values()].filter(({ isEntry }) => isEntry))
  for (const chunk of initial) for (const file of chunk.imports) initial.add(chunks.get(file)!)
  expect(initial.size).toBeGreaterThan(0)
  expect([...initial].flatMap(({ moduleIds }) => moduleIds).filter(isCatalogue)).toEqual([])
}, 60_000)
