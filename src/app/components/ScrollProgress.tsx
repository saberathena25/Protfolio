// Scroll progress bar. The fill is driven entirely by a CSS scroll timeline
// (animation-timeline: scroll(root block)), so it costs no JavaScript and
// never blocks scrolling. Browsers without scroll timelines hide it.
export function ScrollProgress() {
  return <div className="scroll-progress" aria-hidden="true" />
}
