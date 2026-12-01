type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => { finished: Promise<void> }
}

/**
 * Runs a DOM update inside the native View Transitions API when it exists,
 * and falls back to a plain update everywhere else (Firefox, older Safari).
 */
export function withViewTransition(update: () => void) {
  const doc = document as ViewTransitionDocument

  if (typeof doc.startViewTransition !== 'function') {
    update()
    return
  }

  try {
    doc.startViewTransition(update)
  } catch {
    update()
  }
}
