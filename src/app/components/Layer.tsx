import { useRef, type PointerEvent, type ReactNode } from 'react'

interface LayerProps {
  children: ReactNode
  className?: string
  /** Maximum tilt in degrees. */
  intensity?: number
}

// One shared panel treatment: a stacked, tilting surface. Pointer position is
// written straight to CSS custom properties so React never re-renders and only
// transform / box-shadow move.
export function Layer({ children, className = '', intensity = 5 }: LayerProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el || event.pointerType === 'touch') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = el.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width
    const py = (event.clientY - rect.top) / rect.height

    el.style.setProperty('--rx', `${(0.5 - py) * intensity}deg`)
    el.style.setProperty('--ry', `${(px - 0.5) * intensity}deg`)
    el.style.setProperty('--mx', `${px * 100}%`)
    el.style.setProperty('--my', `${py * 100}%`)
  }

  const reset = () => {
    const el = ref.current
    if (!el) return
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
  }

  return (
    <div
      ref={ref}
      className={className ? `layer ${className}` : 'layer'}
      onPointerMove={handleMove}
      onPointerLeave={reset}
    >
      {children}
    </div>
  )
}
