import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from 'react'

import { MagneticLink } from './MagneticLink'

interface EmailLinkProps {
  email: string
  children: ReactNode
  className?: string
  plain?: boolean
  toast?: string
}

// Mailto links silently do nothing on machines without a mail client. This one
// always reacts: it copies the address, confirms it on screen, and keeps the
// mailto href for anyone who does have one configured.
export function EmailLink({
  email,
  children,
  className = '',
  plain = false,
  toast = 'Email copied — paste it into your mail app',
}: EmailLinkProps) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current)
    },
    [],
  )

  // Works without the async Clipboard API (and without its permission prompt).
  const legacyCopy = () => {
    try {
      const area = document.createElement('textarea')
      area.value = email
      area.setAttribute('readonly', '')
      area.style.position = 'fixed'
      area.style.top = '-100px'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      document.execCommand('copy')
      document.body.removeChild(area)
    } catch {
      /* nothing left to try — the address is still on screen */
    }
  }

  const handleClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault()

      // Confirm straight away so the click always has a visible result, then
      // put the address on the clipboard by whichever route is available.
      setCopied(true)
      if (timer.current) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 3200)

      // Copy synchronously, inside the click gesture, so it works even where
      // the async Clipboard API is blocked; then try the modern path too.
      legacyCopy()
      navigator.clipboard?.writeText(email).catch(() => {})
    },
    [email],
  )

  return (
    <span className="email-wrap">
      <MagneticLink
        href={`mailto:${email}`}
        className={className}
        plain={plain}
        onClick={handleClick}
      >
        {children}
      </MagneticLink>
      <span className="email-toast" role="status" aria-live="polite" data-visible={copied}>
        {copied ? toast : ''}
      </span>
    </span>
  )
}
