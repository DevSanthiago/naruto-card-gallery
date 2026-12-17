import { toParticleStyle } from '@/lib/particle-style'
import type { ChakraParticle } from '@/types/chakra-effect'

interface ChakraEmbersProps {
  readonly embers: readonly ChakraParticle[]
}

export const ChakraEmbers = ({ embers }: ChakraEmbersProps) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10">
    {embers.map((ember) => (
      <span
        key={`${ember.x}-${ember.y}`}
        style={toParticleStyle(ember)}
        className="absolute animate-chakra-ember rounded-full bg-[#ff3b30] opacity-0 shadow-[0_0_10px_3px_rgb(220_20_40/0.85)] in-data-[state=collapsed]:[animation-play-state:paused] motion-reduce:animate-none"
      />
    ))}
  </div>
)
