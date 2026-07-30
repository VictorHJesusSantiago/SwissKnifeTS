import { describe, expect, it } from 'vitest'
import { toggleInSet } from './collections'

describe('toggleInSet', () => {
  it('adiciona o item quando ausente', () => {
    expect([...toggleInSet(new Set(['a']), 'b')].sort()).toEqual(['a', 'b'])
  })

  it('remove o item quando presente', () => {
    expect([...toggleInSet(new Set(['a', 'b']), 'b')]).toEqual(['a'])
  })

  it('nunca muta o Set de origem (seguro em updaters do useState)', () => {
    const original = new Set(['a'])
    toggleInSet(original, 'b')
    expect([...original]).toEqual(['a'])
  })
})
