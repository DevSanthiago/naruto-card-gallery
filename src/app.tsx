import { AnimatePresence, domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { Gallery } from '@/components/gallery/gallery'
import { GalleryProgress } from '@/components/gallery/gallery-progress'
import { IntroSplash } from '@/components/intro/intro-splash'
import { AmbientBackdrop } from '@/components/layout/ambient-backdrop'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { chakraModes } from '@/data/chakra-modes'
import { useGallery } from '@/hooks/use-gallery'
import { useIntroSplash } from '@/hooks/use-intro-splash'
import type { CssCustomProperties } from '@/types/css-custom-properties'

export const App = () => {
  const { activeId, activeIndex, activeItem, activate, registerTrigger, handleTriggerKeyDown } =
    useGallery(chakraModes)
  const { isIntroVisible, isRevealed, handleIntroExitComplete } = useIntroSplash()
  const accent = activeItem?.accent ?? chakraModes[0].accent
  const accentStyle: CssCustomProperties = { '--accent': accent }

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AnimatePresence onExitComplete={handleIntroExitComplete}>
          {isIntroVisible && <IntroSplash key="intro-splash" />}
        </AnimatePresence>
        <AmbientBackdrop accent={accent} />
        <div
          style={accentStyle}
          className="mx-auto flex min-h-svh max-w-7xl flex-col overflow-x-clip px-5 md:px-10"
        >
          <SiteHeader
            activeIndex={activeIndex}
            total={chakraModes.length}
            isRevealed={isRevealed}
          />
          <main className="flex-1">
            <Gallery
              modes={chakraModes}
              activeId={activeId}
              onActivate={activate}
              registerTrigger={registerTrigger}
              onTriggerKeyDown={handleTriggerKeyDown}
              isRevealed={isRevealed}
            />
            <GalleryProgress modes={chakraModes} activeId={activeId} />
          </main>
          <SiteFooter />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
