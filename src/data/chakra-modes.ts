import baryonMode from '@/assets/images/baryon-mode.jpg?w=480;800;1200;1600&format=avif;webp;jpg&as=picture'
import nineTailsChakraFlow from '@/assets/images/nine-tails-chakra-flow.jpg?w=480;800;1200;1600&format=avif;webp;jpg&as=picture'
import sageMode from '@/assets/images/sage-mode.jpg?w=480;800;1200;1600&format=avif;webp;jpg&as=picture'
import sixPathsSageMode from '@/assets/images/six-paths-sage-mode.jpg?w=480;800;1200;1600&format=avif;webp;jpg&as=picture'
import type { ChakraMode } from '@/types/chakra-mode'

export const chakraModes = [
  {
    id: 'nine-tails-chakra-flow',
    title: 'Vazão de Chakra',
    era: 'Naruto Clássico',
    description:
      'Sem nenhum controle, a vazão e a intensidade do chakra da Nove Caudas surgem pelas emoções de Naruto ou quando ele corre risco de vida.',
    accent: '#ff5a1f',
    image: nineTailsChakraFlow,
    imageAlt: 'Naruto criança envolto pelo chakra vermelho da Nove Caudas.',
    imageFocus: '50% 30%',
    effect: 'nine-tails-cloak',
  },
  {
    id: 'sage-mode',
    title: 'Modo Sábio',
    era: 'Shippuden',
    description:
      'Naruto sincroniza o próprio chakra com a energia da natureza, absorvendo-a no corpo e ampliando a percepção e todas as capacidades físicas.',
    accent: '#f59e0b',
    image: sageMode,
    imageAlt: 'Naruto no Modo Sábio, com as pálpebras pigmentadas de laranja.',
    imageFocus: '50% 35%',
    effect: 'sage-aura',
  },
  {
    id: 'six-paths-sage-mode',
    title: 'Modo Sábio dos Seis Caminhos',
    era: 'Quarta Grande Guerra Ninja',
    description:
      'Naruto alcança o poder dos Seis Caminhos: controla vários elementos, usa o chakra sábio em sincronia com o de todas as bestas com cauda e tem uma reserva imensa de chakra.',
    accent: '#facc15',
    image: sixPathsSageMode,
    imageAlt: 'Naruto no Modo Sábio dos Seis Caminhos, envolto em chakra dourado.',
    imageFocus: '55% 35%',
    effect: 'truth-seeking-orbs',
  },
  {
    id: 'baryon-mode',
    title: 'Modo Bárion',
    era: 'Boruto',
    description:
      'Uma fusão em nível atômico do chakra de Kurama que libera um poder colossal, capaz de roubar a vida do adversário a cada golpe.',
    accent: '#f43f5e',
    image: baryonMode,
    imageAlt: 'Naruto no Modo Bárion, cercado por chamas de chakra vermelhas.',
    imageFocus: '50% 30%',
    effect: 'baryon-aura',
  },
] as const satisfies readonly ChakraMode[]
