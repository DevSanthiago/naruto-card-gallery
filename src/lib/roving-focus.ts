const previousKeys = new Set(['ArrowLeft', 'ArrowUp'])
const nextKeys = new Set(['ArrowRight', 'ArrowDown'])

export const resolveRovingIndex = (
  key: string,
  currentIndex: number,
  total: number,
): number | null => {
  if (total <= 0) return null
  if (previousKeys.has(key)) return (currentIndex - 1 + total) % total
  if (nextKeys.has(key)) return (currentIndex + 1) % total
  if (key === 'Home') return 0
  if (key === 'End') return total - 1
  return null
}
