import { AnimatePresence, m } from 'motion/react'
import { backdropTransition } from '@/animations/backdrop-animations'
import type { CssCustomProperties } from '@/types/css-custom-properties'

interface AmbientBackdropProps {
  readonly accent: string
}

export const AmbientBackdrop = ({ accent }: AmbientBackdropProps) => {
  const accentStyle: CssCustomProperties = { '--glow': accent }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <AnimatePresence initial={false}>
        <m.div
          key={accent}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={backdropTransition}
          className="absolute inset-0"
        >
          <div
            style={accentStyle}
            className="absolute inset-0 bg-[radial-gradient(70%_55%_at_80%_-10%,color-mix(in_oklab,var(--glow)_32%,transparent),transparent_70%),radial-gradient(60%_50%_at_0%_110%,color-mix(in_oklab,var(--glow)_18%,transparent),transparent_70%)]"
          />
        </m.div>
      </AnimatePresence>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgb(255_255_255/0.07)_1px,transparent_0)] mask-[radial-gradient(ellipse_at_center,black_20%,transparent_75%)] bg-size-[26px_26px]" />
    </div>
  )
}
