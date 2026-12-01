// The layer motif, site-wide: translucent planes floating behind every
// section, drifting with scroll and leaning toward the cursor. Two soft lights
// trail the pointer at different speeds so the surface feels fluid. Purely
// decorative, transform-only, and switched off under reduced motion.
export function SiteBackdrop() {
  return (
    <div className="backdrop" aria-hidden="true">
      <span className="backdrop-grid" />
      <span className="backdrop-plate backdrop-plate--1" />
      <span className="backdrop-plate backdrop-plate--2" />
      <span className="backdrop-plate backdrop-plate--3" />
      <span className="backdrop-glow" />
      <span className="backdrop-haze" />
      <span className="backdrop-spot" />
    </div>
  )
}
