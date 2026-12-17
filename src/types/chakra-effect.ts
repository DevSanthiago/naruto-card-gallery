export type ChakraEffect = 'nine-tails-cloak' | 'sage-aura' | 'truth-seeking-orbs' | 'baryon-aura'

export interface ChakraAuraLayer {
  readonly color: `#${string}`
  readonly opacity: number
  readonly baseFrequency: string
  readonly displacement: number
  readonly blur: number
  readonly seed: number
  readonly spread: string
  readonly flickerDuration: string
  readonly flickerDelay: string
}

export interface ChakraParticle {
  readonly x: string
  readonly y: string
  readonly size: string
  readonly delay: string
  readonly duration: string
}
