import { stagger, type Variants } from 'motion/react'
import { easeInExpo, easeOutExpo } from './easings'

export const splashVariants: Variants = {
  hidden: { opacity: 1 },
  visible: { opacity: 1 },
  exit: { opacity: 0, transition: { when: 'afterChildren', duration: 0.35, ease: 'easeInOut' } },
}

export const crestVariants: Variants = {
  hidden: { opacity: 0, scale: 0.6, rotate: -140, filter: 'blur(0px)' },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    filter: 'blur(0px)',
    transition: { duration: 1, ease: easeOutExpo },
  },
  exit: {
    opacity: 0,
    scale: 1.3,
    rotate: 100,
    filter: 'blur(8px)',
    transition: { delay: 0.15, duration: 0.45, ease: easeInExpo },
  },
}

export const crestRingVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 0.8, ease: 'easeInOut' },
  },
}

export const crestSpiralVariants: Variants = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { delay: 0.1, duration: 0.9, ease: 'easeInOut' },
  },
}

export const splashNameVariants: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: stagger(0.05, { startDelay: 0.4 }) } },
  exit: { transition: { delayChildren: stagger(0.03, { from: 'last' }) } },
}

export const splashCharacterVariants: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.5, ease: easeOutExpo },
  },
  exit: {
    opacity: 0,
    y: -14,
    filter: 'blur(6px)',
    transition: { duration: 0.3, ease: easeInExpo },
  },
}
