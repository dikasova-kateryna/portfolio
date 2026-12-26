import Tag from './Tag.tsx'
import './SkillArea.css'

export type SkillAreaProps = {
  title: string
  description: string
  tools: { label: string; icon?: string }[]
}

/** An area of skills with its tools, on a glass card for colored sections. */
export default function SkillArea({ title, description, tools }: SkillAreaProps) {
  return (
    <article className="skill-area">
      <h3>{title}</h3>
      <p>{description}</p>
      <ul>
        {tools.map(({ label, icon }) => (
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
