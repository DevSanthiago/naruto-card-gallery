import type { Picture } from 'vite-imagetools'

export interface ChakraMode {
  readonly id: string
  readonly title: string
  readonly era: string
  readonly description: string
  readonly accent: `#${string}`
  readonly image: Picture
  readonly imageAlt: string
  readonly imageFocus: string
}
