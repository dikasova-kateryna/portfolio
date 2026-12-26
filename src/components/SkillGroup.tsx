import Tag from './Tag.tsx'
import './SkillGroup.css'

export type SkillGroupProps = {
  number: string
  title: string
  description: string
  tools: { label: string; icon?: string }[]
}

/** A group of skills with the tools they need. */
export default function SkillGroup(props: SkillGroupProps) {
  return (
    <article className="skill-group">
      <header>
        <h3>{props.title}</h3>
        <span>{props.number}</span>
      </header>
      <p>{props.description}</p>
      <ul>
        {props.tools.map(({ label, icon }) => (
          <li key={label}>
            <Tag variant="glass" icon={icon}>
              {label}
            </Tag>
          </li>
        ))}
      </ul>
    </article>
  )
}
