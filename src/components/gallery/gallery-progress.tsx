import type { ChakraMode } from '@/types/chakra-mode'
import type { CssCustomProperties } from '@/types/css-custom-properties'

interface GalleryProgressProps {
  readonly modes: readonly ChakraMode[]
  readonly activeId: string | undefined
}

export const GalleryProgress = ({ modes, activeId }: GalleryProgressProps) => (
  <div className="mt-6 flex items-center justify-between gap-6">
    <ol aria-hidden="true" className="flex flex-1 gap-2">
      {modes.map((mode) => {
        const accentStyle: CssCustomProperties = { '--accent': mode.accent }
        return (
          <li
            key={mode.id}
            style={accentStyle}
            data-active={mode.id === activeId}
            className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
          >
            <span className="block h-full origin-left scale-x-0 rounded-full bg-(--accent) transition-transform duration-700 ease-out-expo in-data-[active=true]:scale-x-100 motion-reduce:transition-none" />
          </li>
        )
      })}
    </ol>
    <p className="hidden items-center gap-2 text-xs text-white/50 md:flex">
      <kbd className="rounded border border-white/15 px-1.5 py-0.5 font-sans text-white/70">←</kbd>
      <kbd className="rounded border border-white/15 px-1.5 py-0.5 font-sans text-white/70">→</kbd>
      navegam entre os cards
    </p>
  </div>
)
