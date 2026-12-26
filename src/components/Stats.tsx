import './Stats.css'

export type Stat = { value: string; label: string }

/** A row of large numbers. */
export default function Stats({ items }: { items: Stat[] }) {
  return (
    <ul className={`stats stats-${items.length}`}>
      {items.map(({ value, label }) => (
        <li key={label}>
          <strong>{value}</strong>
          <span>{label}</span>
        </li>
      ))}
    </ul>
  )
}
