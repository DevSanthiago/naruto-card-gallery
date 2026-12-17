import { useId } from 'react'
import type { ChakraAuraLayer } from '@/types/chakra-effect'
import type { CssCustomProperties } from '@/types/css-custom-properties'

interface ChakraAuraProps {
  readonly layers: readonly ChakraAuraLayer[]
}

export const ChakraAura = ({ layers }: ChakraAuraProps) => {
  const filterPrefix = useId()

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
      {layers.map((layer, index) => {
        const filterId = `${filterPrefix}-aura-${String(index)}`
        const layerStyle: CssCustomProperties = {
          '--spread': layer.spread,
          '--aura-opacity': String(layer.opacity),
          animationDuration: layer.flickerDuration,
          animationDelay: layer.flickerDelay,
        }
        return (
          <svg
            key={filterId}
            style={layerStyle}
            className="absolute -top-(--spread) -left-(--spread) h-[calc(100%+var(--spread)*2)] w-[calc(100%+var(--spread)*2)] animate-chakra-flicker overflow-visible opacity-(--aura-opacity) will-change-transform in-data-[state=collapsed]:[animation-play-state:paused] motion-reduce:animate-none"
          >
            <defs>
              <filter id={filterId} x="-25%" y="-25%" width="150%" height="150%">
                <feTurbulence
                  type="fractalNoise"
                  baseFrequency={layer.baseFrequency}
                  numOctaves={2}
                  seed={layer.seed}
                  result="noise"
                />
                <feDisplacementMap
                  in="SourceGraphic"
                  in2="noise"
                  scale={layer.displacement}
                  xChannelSelector="R"
                  yChannelSelector="G"
                  result="displaced"
                />
                <feGaussianBlur in="displaced" stdDeviation={layer.blur} />
              </filter>
            </defs>
            <rect
              width="100%"
              height="100%"
              rx="40"
              fill={layer.color}
              filter={`url(#${filterId})`}
            />
          </svg>
        )
      })}
    </div>
  )
}
