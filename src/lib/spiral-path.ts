interface SpiralPathOptions {
  readonly center: number
  readonly innerRadius: number
  readonly outerRadius: number
  readonly turns: number
  readonly steps: number
}

const roundCoordinate = (value: number) => Math.round(value * 100) / 100

export const createSpiralPath = ({
  center,
  innerRadius,
  outerRadius,
  turns,
  steps,
}: SpiralPathOptions): string => {
  const totalAngle = turns * 2 * Math.PI
  return Array.from({ length: steps + 1 }, (_, step) => {
    const progress = step / steps
    const angle = progress * totalAngle
    const radius = innerRadius + (outerRadius - innerRadius) * progress
    const x = roundCoordinate(center + radius * Math.cos(angle))
    const y = roundCoordinate(center + radius * Math.sin(angle))
    return `${step === 0 ? 'M' : 'L'}${String(x)} ${String(y)}`
  }).join(' ')
}
