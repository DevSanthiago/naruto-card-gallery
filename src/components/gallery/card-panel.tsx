import { m } from 'motion/react'
import { cardContentItemVariants, cardContentVariants } from '@/animations/card-animations'

interface CardPanelProps {
  readonly id: string
  readonly labelledBy: string
  readonly isExpanded: boolean
  readonly description: string
  readonly era: string
}

export const CardPanel = ({ id, labelledBy, isExpanded, description, era }: CardPanelProps) => (
  <m.section
    id={id}
    aria-labelledby={labelledBy}
    hidden={!isExpanded}
    variants={cardContentVariants}
    initial="collapsed"
    animate={isExpanded ? 'expanded' : 'collapsed'}
    className="relative mt-4 max-w-[54ch]"
  >
    <m.p
      variants={cardContentItemVariants}
      className="text-base leading-relaxed text-pretty text-white/85 md:text-lg"
    >
      {description}
    </m.p>
    <m.p
      variants={cardContentItemVariants}
      className="mt-5 inline-flex items-center gap-3 text-xs font-semibold tracking-[0.25em] text-white/70 uppercase"
    >
      <span aria-hidden="true" className="h-px w-8 bg-(--accent)" />
      {era}
    </m.p>
  </m.section>
)
