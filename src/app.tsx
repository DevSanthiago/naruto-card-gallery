import { domAnimation, LazyMotion, MotionConfig } from 'motion/react'
import { Gallery } from '@/components/gallery/gallery'
import { GalleryProgress } from '@/components/gallery/gallery-progress'
import { AmbientBackdrop } from '@/components/layout/ambient-backdrop'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import { chakraModes } from '@/data/chakra-modes'
import { useGallery } from '@/hooks/use-gallery'
import type { CssCustomProperties } from '@/types/css-custom-properties'

export const App = () => {
  const { activeId, activeIndex, activeItem, activate, registerTrigger, handleTriggerKeyDown } =
    useGallery(chakraModes)
  const accent = activeItem?.accent ?? chakraModes[0].accent
  const accentStyle: CssCustomProperties = { '--accent': accent }

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AmbientBackdrop accent={accent} />
        <div
          style={accentStyle}
          className="mx-auto flex min-h-svh max-w-7xl flex-col px-5 md:px-10"
        >
          <SiteHeader activeIndex={activeIndex} total={chakraModes.length} />
          <main className="flex-1">
            <Gallery
              modes={chakraModes}
              activeId={activeId}
              onActivate={activate}
              registerTrigger={registerTrigger}
              onTriggerKeyDown={handleTriggerKeyDown}
            />
            <GalleryProgress modes={chakraModes} activeId={activeId} />
          </main>
          <SiteFooter />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
