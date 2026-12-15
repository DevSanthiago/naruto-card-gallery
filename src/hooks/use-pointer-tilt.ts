import { useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import { useCallback, type PointerEvent } from 'react'
import { maxTiltDegrees, tiltSpring } from '@/animations/card-animations'

export const usePointerTilt = (enabled: boolean) => {
  const prefersReducedMotion = useReducedMotion()
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const smoothX = useSpring(pointerX, tiltSpring)
  const smoothY = useSpring(pointerY, tiltSpring)
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTiltDegrees, maxTiltDegrees])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTiltDegrees, -maxTiltDegrees])
  const isActive = enabled && prefersReducedMotion !== true

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!isActive || event.pointerType !== 'mouse') return
      const bounds = event.currentTarget.getBoundingClientRect()
      pointerX.set((event.clientX - bounds.left) / bounds.width - 0.5)
      pointerY.set((event.clientY - bounds.top) / bounds.height - 0.5)
    },
    [isActive, pointerX, pointerY],
  )

  const handlePointerLeave = useCallback(() => {
    pointerX.set(0)
    pointerY.set(0)
  }, [pointerX, pointerY])

  return {
    tiltStyle: { rotateX, rotateY, transformPerspective: 1400 },
    handlePointerMove,
    handlePointerLeave,
  }
}
