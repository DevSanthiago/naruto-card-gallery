import { m } from 'motion/react'
import {
  crestRingVariants,
  crestSpiralVariants,
  crestVariants,
} from '@/animations/splash-animations'
import { createSpiralPath } from '@/lib/spiral-path'

const crestCenter = 100
const crestRadius = 84

const spiralPath = createSpiralPath({
  center: crestCenter,
  innerRadius: 4,
  outerRadius: crestRadius,
  turns: 2.75,
  steps: 220,
})

export const UzumakiCrest = () => (
  <m.svg
    viewBox="0 0 200 200"
    fill="none"
    stroke="currentColor"
    strokeWidth="12"
    strokeLinecap="round"
    strokeLinejoin="round"
    variants={crestVariants}
    className="size-40 text-(--accent) md:size-52"
  >
    <m.circle cx={crestCenter} cy={crestCenter} r={crestRadius} variants={crestRingVariants} />
    <m.path d={spiralPath} variants={crestSpiralVariants} />
  </m.svg>
)
