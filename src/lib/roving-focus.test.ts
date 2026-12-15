import { describe, expect, it } from 'vitest'
import { resolveRovingIndex } from './roving-focus'

describe('resolveRovingIndex', () => {
  it.each([
    ['ArrowRight', 0, 1],
    ['ArrowDown', 2, 3],
    ['ArrowRight', 3, 0],
    ['ArrowLeft', 1, 0],
    ['ArrowUp', 0, 3],
    ['Home', 2, 0],
    ['End', 1, 3],
  ])('com a tecla %s no índice %i vai para o índice %i', (key, currentIndex, expected) => {
    expect(resolveRovingIndex(key, currentIndex, 4)).toBe(expected)
  })

  it('ignora teclas que não navegam', () => {
    expect(resolveRovingIndex('Enter', 1, 4)).toBeNull()
  })

  it('não navega numa lista vazia', () => {
    expect(resolveRovingIndex('ArrowRight', 0, 0)).toBeNull()
  })
})
