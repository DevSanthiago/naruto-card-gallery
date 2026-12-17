import type { ReactElement } from 'react'
import {
  baryonAuraLayers,
  baryonEmbers,
  nineTailsAuraLayers,
  nineTailsBubbles,
  sageAuraLayers,
  sixPathsAuraLayers,
  truthSeekingOrbs,
} from '@/data/chakra-effects'
import type { ChakraEffect } from '@/types/chakra-effect'
import { ChakraAura } from './chakra-aura'
import { ChakraBubbles } from './chakra-bubbles'
import { ChakraEmbers } from './chakra-embers'
import { TruthSeekingOrbs } from './truth-seeking-orbs'

const effectElements: Record<ChakraEffect, ReactElement> = {
  'nine-tails-cloak': (
    <>
      <ChakraAura layers={nineTailsAuraLayers} />
      <ChakraBubbles bubbles={nineTailsBubbles} />
    </>
  ),
  'sage-aura': <ChakraAura layers={sageAuraLayers} />,
  'truth-seeking-orbs': (
    <>
      <ChakraAura layers={sixPathsAuraLayers} />
      <TruthSeekingOrbs orbs={truthSeekingOrbs} />
    </>
  ),
  'baryon-aura': (
    <>
      <ChakraAura layers={baryonAuraLayers} />
      <ChakraEmbers embers={baryonEmbers} />
    </>
  ),
}

interface CardEffectProps {
  readonly effect: ChakraEffect
}

export const CardEffect = ({ effect }: CardEffectProps) => (
  <div
    aria-hidden="true"
    className="pointer-events-none absolute inset-0 isolate opacity-0 transition-opacity duration-300 in-data-[state=expanded]:opacity-100 in-data-[state=expanded]:delay-500 in-data-[state=expanded]:duration-700 motion-reduce:transition-none"
  >
    {effectElements[effect]}
  </div>
)
