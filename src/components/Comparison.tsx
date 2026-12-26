import type { CSSProperties } from 'react'
import './Comparison.css'

export type ComparisonItem = {
  /** The height of the second bar: 0.5 is half of the first one. */
  share: number
  value: string
  label: string
}

/** Pairs of bars that show how much less there is after a change. */
export default function Comparison(props: {
  before: string
  after: string
  items: ComparisonItem[]
}) {
  return (
    <ul className="comparison">
      {props.items.map(({ share, value, label }) => (
        <li key={label}>
          {/* The number below says the same. */}
          <div
            className="comparison-chart"
            style={{ '--share': share } as CSSProperties}
            aria-hidden="true"
          >
            <span>{props.before}</span>
            <span>{props.after}</span>
          </div>
          <strong>{value}</strong>
          <p>{label}</p>
        </li>
      ))}
    </ul>
  )
}
