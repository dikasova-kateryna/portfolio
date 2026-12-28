import Tag from './Tag.tsx'
import { toolLogos } from './toolLogos.ts'
import './SkillArea.css'

export type SkillAreaProps = {
  title: string
  description: string
  /** Those in toolLogos.ts get a logo. */
  tools: string[]
}

/** An area of skills with its tools, on a glass card for colored sections. */
export default function SkillArea({ title, description, tools }: SkillAreaProps) {
  return (
    <article className="skill-area">
      <h3>{title}</h3>
      <p>{description}</p>
      <ul>
        {tools.map((tool) => (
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
