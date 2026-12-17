import { toParticleStyle } from '@/lib/particle-style'
import type { ChakraParticle } from '@/types/chakra-effect'

interface TruthSeekingOrbsProps {
  readonly orbs: readonly ChakraParticle[]
}

export const TruthSeekingOrbs = ({ orbs }: TruthSeekingOrbsProps) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
    {orbs.map((orb) => (
      <span
        key={`${orb.x}-${orb.y}`}
        style={toParticleStyle(orb)}
        className="absolute -translate-1/2 animate-orb-float rounded-full bg-[radial-gradient(circle_at_32%_28%,rgb(255_255_255/0.7)_0_4%,rgb(196_170_255/0.35)_9%,#1d1530_26%,#0a0710_55%,#000_78%)] shadow-[inset_-6px_-9px_14px_rgb(0_0_0/0.9),inset_3px_4px_10px_rgb(168_85_247/0.35),0_0_18px_4px_rgb(168_85_247/0.6),0_0_48px_14px_rgb(124_58_237/0.35),0_14px_22px_-6px_rgb(0_0_0/0.85)] in-data-[state=collapsed]:[animation-play-state:paused] motion-reduce:animate-none"
      />
    ))}
  </div>
)
