import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type RefCallback,
} from 'react'
import { resolveRovingIndex } from '@/lib/roving-focus'

interface GalleryItem {
  readonly id: string
}

const interactiveSelector = 'a, button, input, select, textarea, [contenteditable="true"]'

const isInsideInteractiveElement = (target: EventTarget | null) =>
  target instanceof Element && target.closest(interactiveSelector) !== null

const hasModifier = (event: globalThis.KeyboardEvent) =>
  event.altKey || event.ctrlKey || event.metaKey || event.shiftKey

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
      setActiveId(target.id)
      triggers.current.get(target.id)?.focus()
    },
    [items],
  )

  useEffect(() => {
    const handleDocumentKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.defaultPrevented || hasModifier(event)) return
      if (isInsideInteractiveElement(event.target)) return
      const targetIndex = resolveRovingIndex(event.key, activeIndex, items.length)
      if (targetIndex === null) return
      const target = items[targetIndex]
      if (!target) return
      event.preventDefault()
      setActiveId(target.id)
    }
    document.addEventListener('keydown', handleDocumentKeyDown)
    return () => {
      document.removeEventListener('keydown', handleDocumentKeyDown)
    }
  }, [items, activeIndex])

  return {
    activeId: activeItem?.id,
    activeIndex,
    activeItem,
    activate: setActiveId,
    registerTrigger,
    handleTriggerKeyDown,
  }
}
