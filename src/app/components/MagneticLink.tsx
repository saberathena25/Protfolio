import { useRef, type MouseEvent, type PointerEvent, type ReactNode } from 'react'

interface MagneticLinkProps {
  href: string
  children: ReactNode
  className?: string
  external?: boolean
  /** Skip the button chrome (used for the large contact email link). */
  plain?: boolean
  onClick?: (event: MouseEvent<HTMLAnchorElement>) => void
}

// A CTA that leans toward the pointer. Only transform is written, so the
// movement stays on the compositor; touch and reduced-motion users get a
// perfectly still button.
export function MagneticLink({
  href,
  children,
  className = '',
  external = false,
  plain = false,
  onClick,
}: MagneticLinkProps) {
  const ref = useRef<HTMLAnchorElement>(null)

  const handleMove = (event: PointerEvent<HTMLAnchorElement>) => {
    const el = ref.current
    if (!el || event.pointerType === 'touch') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const rect = el.getBoundingClientRect()
    const x = (event.clientX - rect.left - rect.width / 2) / (rect.width / 2)
    const y = (event.clientY - rect.top - rect.height / 2) / (rect.height / 2)
    el.style.transform = `translate3d(${x * 9}px, ${y * 7}px, 0)`
  }

  const handleLeave = () => {
    const el = ref.current
    if (el) el.style.transform = ''
  }

  return (
    <a
      ref={ref}
      href={href}
      className={[plain ? '' : 'btn', className].filter(Boolean).join(' ')}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      onClick={onClick}
      {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
    >
      {children}
    </a>
  )
}
