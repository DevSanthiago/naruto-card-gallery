import { useReducedMotion } from 'motion/react'
import { useCallback, useEffect, useState } from 'react'

const splashHoldMilliseconds = 1600
const reducedSplashHoldMilliseconds = 1200
const functionKeyPattern = /^F\d{1,2}$/

const shouldBlockKey = (event: KeyboardEvent) =>
  !event.ctrlKey && !event.metaKey && !event.altKey && !functionKeyPattern.test(event.key)

export const useIntroSplash = () => {
  const shouldReduceMotion = useReducedMotion()
  const [isIntroVisible, setIsIntroVisible] = useState(true)
  const [isRevealed, setIsRevealed] = useState(false)

  const dismissIntro = useCallback(() => {
    setIsIntroVisible(false)
  }, [])

  const handleIntroExitComplete = useCallback(() => {
    setIsRevealed(true)
  }, [])

  useEffect(() => {
    if (!isIntroVisible) return undefined
    const timeout = window.setTimeout(
      dismissIntro,
      shouldReduceMotion ? reducedSplashHoldMilliseconds : splashHoldMilliseconds,
    )
    const handleKeyDown = (event: KeyboardEvent) => {
      if (shouldBlockKey(event)) event.preventDefault()
      dismissIntro()
    }
    window.addEventListener('keydown', handleKeyDown, { capture: true })
    window.addEventListener('pointerdown', dismissIntro, { capture: true })
    window.addEventListener('wheel', dismissIntro, { passive: true })
    return () => {
      window.clearTimeout(timeout)
      window.removeEventListener('keydown', handleKeyDown, { capture: true })
      window.removeEventListener('pointerdown', dismissIntro, { capture: true })
      window.removeEventListener('wheel', dismissIntro)
    }
  }, [isIntroVisible, dismissIntro, shouldReduceMotion])

  return { isIntroVisible, isRevealed, handleIntroExitComplete }
}
