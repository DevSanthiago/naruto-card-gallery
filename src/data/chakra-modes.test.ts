import { describe, expect, it } from 'vitest'
import { chakraModes } from './chakra-modes'

describe('chakraModes', () => {
  it('tem identificadores únicos', () => {
    const ids = chakraModes.map((mode) => mode.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('usa cores de destaque hexadecimais válidas', () => {
    for (const mode of chakraModes) {
      expect(mode.accent).toMatch(/^#[0-9a-f]{6}$/i)
    }
  })

  it('associa um efeito de chakra diferente a cada modo', () => {
    const effects = chakraModes.map((mode) => mode.effect)
    expect(new Set(effects).size).toBe(effects.length)
  })

  it('descreve todas as imagens para leitores de tela', () => {
    for (const mode of chakraModes) {
      expect(mode.imageAlt.trim().length).toBeGreaterThan(10)
    }
  })
})
