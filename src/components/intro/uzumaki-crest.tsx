import { m } from 'motion/react'
import {
  crestRingVariants,
  crestSpiralVariants,
  crestVariants,
} from '@/animations/splash-animations'
import { uzumakiCrest } from '@/data/uzumaki-crest'

export const UzumakiCrest = () => (
  <m.svg
    viewBox={uzumakiCrest.viewBox}
    fill="none"
    stroke="currentColor"
    strokeWidth={uzumakiCrest.strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    variants={crestVariants}
    className="size-40 text-(--accent) md:size-52"
  >
    <m.circle
      cx={uzumakiCrest.center}
      cy={uzumakiCrest.center}
      r={uzumakiCrest.radius}
      variants={crestRingVariants}
    />
    <m.path d={uzumakiCrest.spiralPath} variants={crestSpiralVariants} />
  </m.svg>
)
