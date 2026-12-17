import { m } from 'motion/react'
import type { KeyboardEvent, RefCallback } from 'react'
import { introContainerVariants } from '@/animations/intro-animations'
import type { ChakraMode } from '@/types/chakra-mode'
import { GalleryCard } from './gallery-card'

interface GalleryProps {
  readonly modes: readonly ChakraMode[]
  readonly activeId: string | undefined
  readonly onActivate: (id: string) => void
  readonly registerTrigger: (id: string) => RefCallback<HTMLButtonElement>
  readonly onTriggerKeyDown: (event: KeyboardEvent<HTMLButtonElement>, index: number) => void
  readonly isRevealed: boolean
}

export const Gallery = ({
  modes,
  activeId,
  onActivate,
  registerTrigger,
  onTriggerKeyDown,
  isRevealed,
}: GalleryProps) => (
  <m.ul
    aria-label="Modos de Naruto Uzumaki"
    variants={introContainerVariants}
    initial="hidden"
    animate={isRevealed ? 'visible' : 'hidden'}
    className="flex h-[max(36rem,78svh)] flex-col gap-3 md:h-[clamp(26rem,calc(100svh-19rem),44rem)] md:flex-row md:gap-4"
  >
    {modes.map((mode, index) => (
      <GalleryCard
        key={mode.id}
        mode={mode}
        index={index}
        isExpanded={mode.id === activeId}
        triggerRef={registerTrigger(mode.id)}
        onActivate={onActivate}
        onTriggerKeyDown={onTriggerKeyDown}
      />
    ))}
  </m.ul>
)
