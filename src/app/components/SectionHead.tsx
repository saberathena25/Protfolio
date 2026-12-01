interface SectionHeadProps {
  eyebrow: string
  title: string
  note?: string
}

export function SectionHead({ eyebrow, title, note }: SectionHeadProps) {
  return (
    <div className="section-head reveal">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {note ? <p>{note}</p> : null}
    </div>
  )
}
