import { useCallback, useMemo, useRef, useState, type KeyboardEvent, type RefCallback } from 'react'
import { resolveRovingIndex } from '@/lib/roving-focus'

interface GalleryItem {
  readonly id: string
}

export const useGallery = <TItem extends GalleryItem>(items: readonly TItem[]) => {
  const [activeId, setActiveId] = useState(items[0]?.id)
  const triggers = useRef(new Map<string, HTMLButtonElement>())

  const activeIndex = useMemo(
    () =>
      Math.max(
        0,
        items.findIndex((item) => item.id === activeId),
      ),
    [items, activeId],
  )

  const activeItem = items[activeIndex]

  const triggerRefCallbacks = useRef(new Map<string, RefCallback<HTMLButtonElement>>())

  const registerTrigger = useCallback((id: string): RefCallback<HTMLButtonElement> => {
    const cached = triggerRefCallbacks.current.get(id)
    if (cached) return cached
    const refCallback: RefCallback<HTMLButtonElement> = (element) => {
      if (!element) return undefined
      triggers.current.set(id, element)
      return () => {
        triggers.current.delete(id)
      }
    }
    triggerRefCallbacks.current.set(id, refCallback)
    return refCallback
  }, [])

  const handleTriggerKeyDown = useCallback(
    (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
      const targetIndex = resolveRovingIndex(event.key, index, items.length)
      if (targetIndex === null) return
      const target = items[targetIndex]
      if (!target) return
      event.preventDefault()
      triggers.current.get(target.id)?.focus()
    },
    [items],
  )

  return {
    activeId: activeItem?.id,
    activeIndex,
    activeItem,
    activate: setActiveId,
    registerTrigger,
    handleTriggerKeyDown,
  }
}
