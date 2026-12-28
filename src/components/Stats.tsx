import CountUp from './CountUp.tsx'
import './Stats.css'

export type Stat = { value: string; label: string }

/** A row of large numbers. The keys are positions, so a new language does not start them again. */
export default function Stats({ items }: { items: Stat[] }) {
  return (
    <ul className={`stats stats-${items.length}`}>
      {items.map(({ value, label }, index) => (
        <li key={index}>
          <CountUp value={value} />
          <span>{label}</span>
        </li>
      ))}
    </ul>
  )
}
