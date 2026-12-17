import { m } from 'motion/react'
import { introContainerVariants, introItemVariants } from '@/animations/intro-animations'
import { UzumakiMark } from '@/components/brand/uzumaki-mark'
import { formatPosition } from '@/lib/format-position'

interface SiteHeaderProps {
  readonly activeIndex: number
  readonly total: number
  readonly isRevealed: boolean
}

export const SiteHeader = ({ activeIndex, total, isRevealed }: SiteHeaderProps) => (
  <m.header
    variants={introContainerVariants}
    initial="hidden"
    animate={isRevealed ? 'visible' : 'hidden'}
    className="flex flex-col gap-6 pt-10 pb-8 md:flex-row md:items-end md:justify-between md:pt-10 md:pb-8"
  >
    <div>
      <m.p
        variants={introItemVariants}
        className="flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-white/60 uppercase"
      >
        <span
          aria-hidden="true"
          className="h-px w-10 bg-(--accent) transition-colors duration-700"
        />
        Galeria de transformações
      </m.p>
      <m.h1
        variants={introItemVariants}
        className="mt-4 font-display text-[clamp(3.5rem,7vw,7rem)] leading-[0.85] tracking-wide uppercase"
      >
        Naruto{' '}
        <span className="whitespace-nowrap">
          <span className="text-(--accent) transition-colors duration-700">Uzumaki</span>
          <UzumakiMark className="ml-[0.22em] inline-block size-[0.78em] align-[-0.06em] text-(--accent) drop-shadow-[0_0_18px_color-mix(in_oklab,var(--accent)_45%,transparent)] transition-colors duration-700" />
        </span>
      </m.h1>
      <m.p
        variants={introItemVariants}
        className="mt-5 max-w-[46ch] text-base text-pretty text-white/70 md:text-lg"
      >
        Quatro estágios do chakra do sétimo Hokage, da Nove Caudas ao Modo Bárion. Escolha um card
        para explorar.
      </m.p>
    </div>
    <m.p
      variants={introItemVariants}
      aria-hidden="true"
      className="font-display text-5xl leading-none tracking-wide text-white/90 tabular-nums md:text-7xl"
    >
      {formatPosition(activeIndex)}
      <span className="text-white/50"> / {formatPosition(total - 1)}</span>
    </m.p>
  </m.header>
)
