import './Section.css'
import './SectionTitle.css'

/** A smaller title with a label above it and a line below, inside a section. */
export default function SectionTitle(props: { eyebrow: string; title: string }) {
  return (
    <div className="section-title">
      <p className="eyebrow">{props.eyebrow}</p>
      <h2>{props.title}</h2>
    </div>
  )
}
