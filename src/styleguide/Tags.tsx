import { useState } from 'react'
import type { Lang } from '../components/LanguageSwitch.tsx'
import Tag from '../components/Tag.tsx'
import { toolLogos } from '../components/toolLogos.ts'
import type { TagVariant } from '../components/Tag.tsx'

const copy = {
  en: {
    title: 'Tag',
    filters: 'Filters (click to select)',
    states: 'Filter states',
    examples: {
      default: ['Figma', 'Tools on cards'],
      active: ['Figma', 'The selected filter'],
      primary: ['UX/UI', 'Category'],
      accent: ['New', 'Highlight'],
      glass: ['Research', 'On colored sections'],
    },
    options: ['All', 'AI visuals', 'Posters', '2D illustration', 'Photography'],
  },
  pl: {
    title: 'Tag',
    filters: 'Filtry (kliknij, aby wybrać)',
    states: 'Stany filtra',
    examples: {
      default: ['Figma', 'Narzędzia w kartach'],
      active: ['Figma', 'Wybrany filtr'],
      primary: ['UX/UI', 'Kategoria'],
      accent: ['Nowe', 'Wyróżnienie'],
      glass: ['Badania', 'Na kolorowych sekcjach'],
    },
    options: ['Wszystko', 'Wizualizacje AI', 'Plakaty', 'Ilustracja 2D', 'Fotografia'],
  },
  uk: {
    title: 'Тег',
    filters: 'Фільтри (натисни, щоб вибрати)',
    states: 'Стани фільтра',
    examples: {
      default: ['Figma', 'Інструменти в картках'],
      active: ['Figma', 'Вибраний фільтр'],
      primary: ['UX/UI', 'Категорія'],
      accent: ['Нове', 'Акцент'],
      glass: ['Дослідження', 'На кольорових секціях'],
    },
    options: ['Усе', 'AI-візуали', 'Постери', '2D-ілюстрація', 'Фотографія'],
  },
}

const variants: TagVariant[] = ['default', 'active', 'primary', 'accent', 'glass']
const states = ['default', 'hover', 'focus'] as const

export default function Tags({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const [filter, setFilter] = useState(0)

  return (
    <>
      <h3>{t.title}</h3>
      <div className="sg-component">
        <ul className="sg-states">
          {variants.map((variant) => (
            <li key={variant} className={variant === 'glass' ? 'sg-on-color' : undefined}>
              <span>{variant}</span>
              <Tag variant={variant}>{t.examples[variant][0]}</Tag>
              <p>
                <small>{t.examples[variant][1]}</small>
              </p>
            </li>
          ))}
        </ul>
      </div>
      <div className="sg-component sg-on-color">
        <p>glass + icon</p>
        <div className="sg-filters">
          {Object.entries(toolLogos).map(([tool, logo]) => (
            <Tag key={tool} variant="glass" icon={logo}>
              {tool}
            </Tag>
          ))}
        </div>
      </div>
      <div className="sg-component">
        <p>{t.states}</p>
        <ul className="sg-states">
          {states.map((state) => (
            <li key={state}>
              <span>{state}</span>
              <Tag selected={false} data-state={state}>
                Figma
              </Tag>
            </li>
          ))}
        </ul>
      </div>
      <div className="sg-component">
        <p>{t.filters}</p>
        <div className="sg-filters" role="group" aria-label={t.title}>
          {t.options.map((option, index) => (
            <Tag
              key={option}
              selected={index === filter}
              onClick={() => setFilter(index)}
            >
              {option}
            </Tag>
          ))}
        </div>
      </div>
    </>
  )
}
