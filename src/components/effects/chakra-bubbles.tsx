import { toParticleStyle } from '@/lib/particle-style'
import type { ChakraParticle } from '@/types/chakra-effect'

interface ChakraBubblesProps {
  readonly bubbles: readonly ChakraParticle[]
}

export const ChakraBubbles = ({ bubbles }: ChakraBubblesProps) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
    {bubbles.map((bubble) => (
      <span
        key={`${bubble.x}-${bubble.y}`}
        style={toParticleStyle(bubble)}
        className="absolute animate-chakra-bubble rounded-full border border-[rgb(255_196_150/0.55)] bg-[radial-gradient(circle_at_34%_30%,rgb(255_248_236/0.95)_0_8%,rgb(255_170_110/0.55)_16%,rgb(240_70_30/0.35)_45%,rgb(200_30_10/0.55)_78%,rgb(255_120_60/0.75)_100%)] opacity-0 shadow-[0_0_16px_3px_rgb(255_80_20/0.5),inset_0_0_10px_rgb(255_90_40/0.6)] in-data-[state=collapsed]:[animation-play-state:paused] motion-reduce:animate-none"
      />
    ))}
  </div>
)
