import { m } from 'motion/react'
import type { KeyboardEvent, RefCallback } from 'react'
import { introItemVariants } from '@/animations/intro-animations'
import { usePointerTilt } from '@/hooks/use-pointer-tilt'
import { formatPosition } from '@/lib/format-position'
import type { ChakraMode } from '@/types/chakra-mode'
import type { CssCustomProperties } from '@/types/css-custom-properties'
import { CardEffect } from '@/components/effects/card-effect'
import { CardImage } from './card-image'
import { CardPanel } from './card-panel'

interface GalleryCardProps {
  readonly mode: ChakraMode
  readonly index: number
  readonly isExpanded: boolean
  readonly triggerRef: RefCallback<HTMLButtonElement>
  readonly onActivate: (id: string) => void
  readonly onTriggerKeyDown: (event: KeyboardEvent<HTMLButtonElement>, index: number) => void
}

export const GalleryCard = ({
  mode,
  index,
  isExpanded,
  triggerRef,
  onActivate,
  onTriggerKeyDown,
}: GalleryCardProps) => {
  const { tiltStyle, handlePointerMove, handlePointerLeave } = usePointerTilt(isExpanded)
  const state = isExpanded ? 'expanded' : 'collapsed'
  const triggerId = `${mode.id}-trigger`
  const panelId = `${mode.id}-panel`
  const accentStyle: CssCustomProperties = { '--accent': mode.accent }

  return (
    <li
      data-state={state}
      style={accentStyle}
      className="relative flex-[0_0_4.25rem] transition-[flex-grow,flex-basis] duration-700 ease-out-expo data-[state=expanded]:z-10 data-[state=expanded]:flex-[1_1_0%] motion-reduce:transition-none md:flex-[0_0_5.5rem] md:data-[state=expanded]:flex-[1_1_0%]"
    >
      <CardEffect effect={mode.effect} />
      <m.article
        data-state={state}
        variants={introItemVariants}
        style={tiltStyle}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="group/card relative isolate flex h-full overflow-hidden rounded-3xl bg-ink-800 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] ring-1 ring-white/10 transition-shadow duration-700 has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-(--accent) data-[state=expanded]:shadow-[0_40px_120px_-30px_color-mix(in_oklab,var(--accent)_55%,transparent)]"
      >
        <CardImage
          picture={mode.image}
          alt={mode.imageAlt}
          focus={mode.imageFocus}
          isPriority={index === 0}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-black/55 transition-opacity duration-700 group-data-[state=expanded]/card:opacity-0"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-linear-to-t from-black/95 via-black/45 to-black/5 opacity-0 transition-opacity duration-700 group-data-[state=expanded]/card:opacity-100"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-2/3 bg-[radial-gradient(90%_70%_at_15%_100%,color-mix(in_oklab,var(--accent)_40%,transparent),transparent_70%)] opacity-0 mix-blend-screen transition-opacity duration-1000 group-data-[state=expanded]/card:opacity-100"
        />
        <span
          aria-hidden="true"
          className="absolute top-3 left-3 z-10 grid size-11 place-items-center rounded-full bg-(--accent) font-display text-xl text-ink-950 shadow-[0_0_28px_color-mix(in_oklab,var(--accent)_70%,transparent)] md:top-5 md:left-[1.375rem]"
        >
          {formatPosition(index)}
        </span>
        <div className="relative z-10 flex w-full min-w-0 flex-col justify-center pr-4 pl-18 group-data-[state=expanded]/card:justify-end group-data-[state=expanded]/card:p-6 md:items-center md:justify-end md:px-0 md:pb-7 md:group-data-[state=expanded]/card:items-start md:group-data-[state=expanded]/card:p-10">
          <h2 className="font-display leading-[0.9] tracking-wide uppercase">
            <button
              ref={triggerRef}
              id={triggerId}
              type="button"
              aria-expanded={isExpanded}
              aria-controls={panelId}
              aria-disabled={isExpanded}
              onClick={() => {
                onActivate(mode.id)
              }}
              onKeyDown={(event) => {
                onTriggerKeyDown(event, index)
              }}
              className="block max-w-full min-w-0 cursor-pointer text-left text-2xl leading-[0.95] text-white outline-none group-data-[state=expanded]/card:text-[clamp(2rem,1.4vw+1.35rem,3.25rem)] after:absolute after:inset-0 after:z-20 after:content-[''] aria-disabled:cursor-default md:group-data-[state=collapsed]/card:text-[1.4rem]"
            >
              <span className="block max-md:group-data-[state=collapsed]/card:truncate max-md:group-data-[state=collapsed]/card:py-[0.12em] md:group-data-[state=collapsed]/card:rotate-180 md:group-data-[state=collapsed]/card:whitespace-nowrap md:group-data-[state=collapsed]/card:[writing-mode:vertical-rl]">
                {mode.title}
              </span>
            </button>
          </h2>
          <CardPanel
            id={panelId}
            labelledBy={triggerId}
            isExpanded={isExpanded}
            description={mode.description}
            era={mode.era}
          />
        </div>
      </m.article>
    </li>
  )
}
