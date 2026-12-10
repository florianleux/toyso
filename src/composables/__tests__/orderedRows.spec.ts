import { describe, expect, it } from 'vitest'
import { orderedRows } from '../useImageLayout'
import type { Artwork } from '@/types/artwork'

const art = (fileName: string, ratio: Artwork['ratio']): Artwork => ({
  fileName,
  title: fileName,
  ratio,
})

describe('orderedRows', () => {
  it('fills 4-column rows in the given order, a landscape taking 2 columns', () => {
    const rows = orderedRows([
      art('p1', 'portrait'),
      art('p2', 'portrait'),
      art('l1', 'landscape'),
      art('p3', 'portrait'),
      art('l2', 'landscape'),
      art('l3', 'landscape'),
    ])
    const names = rows.map((row) =>
      row.type === 'landscape'
        ? row.items.map((item) => item.image?.fileName ?? item.images![0]!.fileName)
        : []
    )
    expect(names).toEqual([['p1', 'p2', 'l1'], ['p3', 'l2'], ['l3']])
  })
})
