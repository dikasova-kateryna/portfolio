import type { Lang } from './LanguageSwitch.tsx'
import './LanguageList.css'

export type LanguageListProps = {
  items: {
    name: string
    level: string
    /** A few words in that language. */
    quote: string
    lang: Lang
  }[]
}

/** Languages with their levels, in large type. */
export default function LanguageList({ items }: LanguageListProps) {
  return (
    <ul className="language-list">
      {items.map(({ name, level, quote, lang }) => (
        <li key={name}>
          <div>
            <h3>{name}</h3>
            <p lang={lang}>{quote}</p>
          </div>
          <strong>{level}</strong>
        </li>
      ))}
    </ul>
  )
}
