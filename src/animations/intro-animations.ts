import { stagger, type Variants } from 'motion/react'
import { easeOutExpo } from './easings'

export const introContainerVariants: Variants = {
  hidden: {},
  visible: { transition: { delayChildren: stagger(0.09, { startDelay: 0.1 }) } },
}

export const introItemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.9, ease: easeOutExpo } },
}
