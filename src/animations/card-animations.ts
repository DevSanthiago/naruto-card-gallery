import { stagger, type SpringOptions, type Variants } from 'motion/react'
import { easeOutExpo } from './easings'

export const cardContentVariants: Variants = {
  collapsed: {},
  expanded: { transition: { delayChildren: stagger(0.08, { startDelay: 0.28 }) } },
}

export const cardContentItemVariants: Variants = {
  collapsed: { opacity: 0, y: 24, filter: 'blur(8px)' },
  expanded: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: easeOutExpo },
  },
}

export const tiltSpring: SpringOptions = { stiffness: 160, damping: 20, mass: 0.5 }

export const maxTiltDegrees = 5
