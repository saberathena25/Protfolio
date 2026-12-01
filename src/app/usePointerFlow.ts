import { useEffect } from 'react'

// Cursor field: pointer position is normalised to -1…1 and written straight to
// two CSS custom properties on <html>. Nothing re-renders and nothing but
// `translate` moves — each surface eases toward the value with its own CSS
// transition duration, which is what gives the page its layered, fluid trail.
// pointermove is already frame-coalesced, so no rAF loop is needed.
export function usePointerFlow() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const root = document.documentElement

    const set = (x: number, y: number) => {
      root.style.setProperty('--px', x.toFixed(4))
      root.style.setProperty('--py', y.toFixed(4))
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      set(
        (event.clientX / window.innerWidth) * 2 - 1,
        (event.clientY / window.innerHeight) * 2 - 1,
      )
    }

    // Back to the middle when the cursor leaves the window, so the page settles
    // instead of staying frozen mid-lean.
    const centre = () => set(0, 0)

    const onLeave = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.relatedTarget) return
      centre()
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerout', onLeave, { passive: true })
    window.addEventListener('blur', centre)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerout', onLeave)
      window.removeEventListener('blur', centre)
      root.style.removeProperty('--px')
      root.style.removeProperty('--py')
    }
  }, [])
}
