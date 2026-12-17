import type { CSSProperties } from 'react'
import type { ChakraParticle } from '@/types/chakra-effect'

export const toParticleStyle = ({
  x,
  y,
  size,
  delay,
  duration,
}: ChakraParticle): CSSProperties => ({
  left: x,
  top: y,
  width: size,
  height: size,
  animationDelay: delay,
  animationDuration: duration,
})
