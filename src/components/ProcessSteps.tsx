import Tag from './Tag.tsx'
import './ProcessSteps.css'

export type ProcessStep = { title: string; description?: string; tags?: string[] }

/** Numbered steps, each with an optional description and the methods that were used. */
export default function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  const detailed = steps.some(({ description }) => description)
  const className = [
    'process-steps',
    steps.length === 5 && 'process-steps-5',
    detailed && 'process-steps-detailed',
  ]

  return (
    <ol className={className.filter(Boolean).join(' ')}>
      {steps.map(({ title, description, tags }, index) => (
        <li key={title}>
          <span>{String(index + 1).padStart(2, '0')}</span>
          <strong>{title}</strong>
          {description && <p>{description}</p>}
          {tags && (
            <ul>
              {tags.map((tag) => (
                <li key={tag}>
                  <Tag variant="glass">{tag}</Tag>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
}
