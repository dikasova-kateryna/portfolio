import Tag from './Tag.tsx'
import { toolLogos } from './toolLogos.ts'
import './SkillGroup.css'

export type SkillGroupProps = {
  number: string
  title: string
  description: string
  /** Those in toolLogos.ts get a logo. */
  tools: string[]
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
        {props.tools.map((tool) => (
          <li key={tool}>
            <Tag variant="glass" icon={toolLogos[tool]}>
              {tool}
            </Tag>
          </li>
        ))}
      </ul>
    </article>
  )
}
