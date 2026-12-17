import { m } from 'motion/react'
import {
  splashCharacterVariants,
  splashNameVariants,
  splashVariants,
} from '@/animations/splash-animations'
import { UzumakiCrest } from './uzumaki-crest'

const japaneseName = 'うずまきナルト'
const japaneseNameCharacters = Array.from(japaneseName)

export const IntroSplash = () => (
  <m.div
    aria-hidden="true"
    variants={splashVariants}
    initial="hidden"
    animate="visible"
    exit="exit"
    className="fixed inset-0 z-50 grid cursor-pointer place-items-center bg-ink-950"
  >
    <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(40%_35%_at_50%_45%,color-mix(in_oklab,var(--accent)_22%,transparent),transparent_70%)]" />
    <div className="relative flex flex-col items-center gap-10">
      <div className="drop-shadow-[0_0_36px_color-mix(in_oklab,var(--accent)_55%,transparent)]">
        <UzumakiCrest />
      </div>
      <m.p
        lang="ja"
        variants={splashNameVariants}
        className="flex font-japanese text-[clamp(2rem,4vw+1rem,3.25rem)] leading-none tracking-[0.2em] text-white"
      >
        {japaneseNameCharacters.map((character, index) => (
          <m.span key={`${character}-${String(index)}`} variants={splashCharacterVariants}>
            {character}
          </m.span>
        ))}
      </m.p>
    </div>
  </m.div>
)
