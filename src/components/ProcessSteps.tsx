import Tag from './Tag.tsx'
import './ProcessSteps.css'

export type ProcessStep = { title: string; tags: string[] }

/** The steps of a project, numbered, each with the methods that were used. */
export default function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="process-steps">
      {steps.map(({ title, tags }, index) => (
        <li key={title}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <strong>{title}</strong>
          <ul>
            {tags.map((tag) => (
              <li key={tag}>
                <Tag variant="glass">{tag}</Tag>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  )
}
