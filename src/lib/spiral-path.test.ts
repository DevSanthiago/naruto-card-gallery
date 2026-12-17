import { describe, expect, it } from 'vitest'
import { createSpiralPath } from './spiral-path'

const parsePoints = (path: string) =>
  path.split(' ').reduce<number[][]>((points, token, index, tokens) => {
    if (index % 2 !== 0) return points
    const y = Number(tokens[index + 1])
    return [...points, [Number(token.slice(1)), y]]
  }, [])

describe('createSpiralPath', () => {
  const options = { center: 100, innerRadius: 4, outerRadius: 84, turns: 2.75, steps: 220 }

  it('começa com um único comando de movimento e segue com linhas', () => {
    const path = createSpiralPath(options)
    expect(path.startsWith('M104 100')).toBe(true)
    expect(path.match(/M/g)).toHaveLength(1)
    expect(path.match(/L/g)).toHaveLength(options.steps)
  })

  it('termina no raio externo, encostando no anel', () => {
    const points = parsePoints(createSpiralPath(options))
    const last = points.at(-1) ?? []
    const [x = 0, y = 0] = last
    expect(Math.hypot(x - options.center, y - options.center)).toBeCloseTo(options.outerRadius, 1)
  })
})
