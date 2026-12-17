import type { ChakraAuraLayer, ChakraParticle } from '@/types/chakra-effect'

export const nineTailsAuraLayers = [
  {
    color: '#e8361a',
    opacity: 0.62,
    baseFrequency: '0.016 0.022',
    displacement: 64,
    blur: 9,
    seed: 3,
    spread: '1.25rem',
    flickerDuration: '2.6s',
    flickerDelay: '0s',
  },
  {
    color: '#ff7a2e',
    opacity: 0.5,
    baseFrequency: '0.03 0.035',
    displacement: 40,
    blur: 5,
    seed: 11,
    spread: '0.5rem',
    flickerDuration: '1.9s',
    flickerDelay: '-0.8s',
  },
] as const satisfies readonly ChakraAuraLayer[]

export const nineTailsBubbles = [
  { x: '-1.5%', y: '16%', size: '2.2rem', delay: '0s', duration: '2.6s' },
  { x: '0.5%', y: '33%', size: '1.3rem', delay: '-1.1s', duration: '2.1s' },
  { x: '-2%', y: '50%', size: '2.8rem', delay: '-0.4s', duration: '3s' },
  { x: '0%', y: '68%', size: '1.6rem', delay: '-1.7s', duration: '2.3s' },
  { x: '-1%', y: '86%', size: '2.3rem', delay: '-0.9s', duration: '2.8s' },
  { x: '101.5%', y: '13%', size: '1.7rem', delay: '-0.6s', duration: '2.4s' },
  { x: '100%', y: '30%', size: '2.6rem', delay: '-1.4s', duration: '3s' },
  { x: '102%', y: '48%', size: '1.4rem', delay: '-0.2s', duration: '2.1s' },
  { x: '100.5%', y: '65%', size: '2.4rem', delay: '-2s', duration: '2.8s' },
  { x: '101%', y: '83%', size: '1.5rem', delay: '-1s', duration: '2.2s' },
  { x: '20%', y: '-1%', size: '1.9rem', delay: '-0.7s', duration: '2.6s' },
  { x: '47%', y: '0%', size: '1.4rem', delay: '-1.6s', duration: '2.3s' },
  { x: '75%', y: '-1.5%', size: '2.2rem', delay: '-0.3s', duration: '2.8s' },
] as const satisfies readonly ChakraParticle[]

export const sageAuraLayers = [
  {
    color: '#ff8a1f',
    opacity: 0.85,
    baseFrequency: '0.012 0.02',
    displacement: 56,
    blur: 9,
    seed: 5,
    spread: '1.5rem',
    flickerDuration: '3.4s',
    flickerDelay: '0s',
  },
  {
    color: '#38bdf8',
    opacity: 0.75,
    baseFrequency: '0.02 0.016',
    displacement: 44,
    blur: 7,
    seed: 17,
    spread: '0.6rem',
    flickerDuration: '2.8s',
    flickerDelay: '-1.4s',
  },
] as const satisfies readonly ChakraAuraLayer[]

export const sixPathsAuraLayers = [
  {
    color: '#7c3aed',
    opacity: 0.6,
    baseFrequency: '0.01 0.012',
    displacement: 40,
    blur: 14,
    seed: 23,
    spread: '1.5rem',
    flickerDuration: '4s',
    flickerDelay: '0s',
  },
  {
    color: '#facc15',
    opacity: 0.55,
    baseFrequency: '0.02 0.02',
    displacement: 30,
    blur: 6,
    seed: 29,
    spread: '0.5rem',
    flickerDuration: '3.2s',
    flickerDelay: '-1.2s',
  },
] as const satisfies readonly ChakraAuraLayer[]

export const truthSeekingOrbs = [
  { x: '12%', y: '1%', size: '2.2rem', delay: '0s', duration: '4.2s' },
  { x: '31%', y: '-0.5%', size: '2.6rem', delay: '-1.3s', duration: '4.8s' },
  { x: '50%', y: '-1%', size: '2.9rem', delay: '-2.1s', duration: '5.2s' },
  { x: '69%', y: '-0.5%', size: '2.6rem', delay: '-0.7s', duration: '4.6s' },
  { x: '88%', y: '1%', size: '2.2rem', delay: '-1.8s', duration: '4.4s' },
  { x: '-1.5%', y: '24%', size: '2.6rem', delay: '-2.6s', duration: '5s' },
  { x: '101.5%', y: '24%', size: '2.6rem', delay: '-0.4s', duration: '4.9s' },
  { x: '-1%', y: '50%', size: '2.1rem', delay: '-1.1s', duration: '4.3s' },
  { x: '101%', y: '50%', size: '2.1rem', delay: '-3s', duration: '4.7s' },
] as const satisfies readonly ChakraParticle[]

export const baryonAuraLayers = [
  {
    color: '#8a0010',
    opacity: 0.95,
    baseFrequency: '0.07 0.008',
    displacement: 90,
    blur: 9,
    seed: 7,
    spread: '2rem',
    flickerDuration: '1.4s',
    flickerDelay: '0s',
  },
  {
    color: '#e3122d',
    opacity: 0.85,
    baseFrequency: '0.09 0.012',
    displacement: 56,
    blur: 4,
    seed: 13,
    spread: '0.75rem',
    flickerDuration: '1.1s',
    flickerDelay: '-0.5s',
  },
] as const satisfies readonly ChakraAuraLayer[]

export const baryonEmbers = [
  { x: '-1%', y: '92%', size: '0.5rem', delay: '0s', duration: '2.2s' },
  { x: '1%', y: '70%', size: '0.4rem', delay: '-0.9s', duration: '1.8s' },
  { x: '-2%', y: '45%', size: '0.5rem', delay: '-1.5s', duration: '2.4s' },
  { x: '0.5%', y: '22%', size: '0.4rem', delay: '-0.4s', duration: '1.9s' },
  { x: '101%', y: '88%', size: '0.55rem', delay: '-1.2s', duration: '2.3s' },
  { x: '99.5%', y: '64%', size: '0.4rem', delay: '-0.2s', duration: '1.7s' },
  { x: '102%', y: '40%', size: '0.5rem', delay: '-1.8s', duration: '2.5s' },
  { x: '100%', y: '18%', size: '0.55rem', delay: '-0.7s', duration: '2s' },
  { x: '18%', y: '1%', size: '0.55rem', delay: '-1s', duration: '1.9s' },
  { x: '44%', y: '-0.5%', size: '0.55rem', delay: '-0.3s', duration: '2.1s' },
  { x: '68%', y: '0.5%', size: '0.4rem', delay: '-1.6s', duration: '1.8s' },
  { x: '86%', y: '-1%', size: '0.5rem', delay: '-0.6s', duration: '2.2s' },
] as const satisfies readonly ChakraParticle[]
