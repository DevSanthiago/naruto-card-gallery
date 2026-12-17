import { createSpiralPath } from '@/lib/spiral-path'

const center = 100
const radius = 84

export const uzumakiCrest = {
  viewBox: '0 0 200 200',
  center,
  radius,
  strokeWidth: 12,
  spiralPath: createSpiralPath({
    center,
    innerRadius: 4,
    outerRadius: radius,
    turns: 2.75,
    steps: 220,
  }),
} as const
