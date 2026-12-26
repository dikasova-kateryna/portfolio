import type { CSSProperties, KeyboardEvent } from 'react'
import './LanguageSwitch.css'

export type Lang = 'en' | 'pl' | 'uk'

const options: { lang: Lang; text: string; name: string }[] = [
  { lang: 'en', text: 'EN', name: 'English' },
  { lang: 'pl', text: 'PL', name: 'Polski' },
  { lang: 'uk', text: 'UA', name: 'Українська' },
]

const steps: Record<string, number> = {
  ArrowRight: 1,
  ArrowDown: 1,
  ArrowLeft: -1,
  ArrowUp: -1,
}

export type LanguageSwitchProps = {
  /** The name for screen readers. */
  label: string
  lang: Lang
  onChange: (lang: Lang) => void
}

export default function LanguageSwitch({ label, lang, onChange }: LanguageSwitchProps) {
  const active = options.findIndex((option) => option.lang === lang)

  // As in every radio group: Tab reaches only the active option, arrows move between them.
  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const step = steps[event.key]
    if (!step) return
    event.preventDefault()
    const next = (active + step + options.length) % options.length
    onChange(options[next].lang)
    event.currentTarget.querySelectorAll('button')[next].focus()
  }

  return (
    <div
      className="language-switch"
      role="radiogroup"
      aria-label={label}
      style={{ '--active': active } as CSSProperties}
      onKeyDown={onKeyDown}
    >
      {options.map((option) => (
        <button
          key={option.lang}
          type="button"
          role="radio"
          aria-checked={option.lang === lang}
          aria-label={`${option.text}, ${option.name}`}
          tabIndex={option.lang === lang ? 0 : -1}
          onClick={() => onChange(option.lang)}
        >
          {option.text}
        </button>
      ))}
    </div>
  )
}
