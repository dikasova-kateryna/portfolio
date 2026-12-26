import Button from '../components/Button.tsx'
import type { ButtonVariant } from '../components/Button.tsx'

const copy = {
  en: {
    title: 'Button',
    label: 'View projects',
    download: 'Download CV',
    noIcon: 'No icon',
    link: 'Link',
    icons: 'Icons and link',
    uses: {
      primary: 'Main action.',
      dark: 'CV download in the menu.',
      outline: 'Secondary action.',
      accent: 'A single highlight only, such as the portfolio PDF.',
      light: 'On colored sections (blue, orange).',
    },
  },
  uk: {
    title: 'Кнопка',
    label: 'Переглянути проєкти',
    download: 'Завантажити CV',
    noIcon: 'Без іконки',
    link: 'Посилання',
    icons: 'Іконки та посилання',
    uses: {
      primary: 'Головна дія.',
      dark: 'Завантаження CV у меню.',
      outline: 'Другорядна дія.',
      accent: 'Лише одиничний акцент, наприклад PDF портфоліо.',
      light: 'На кольорових секціях (синя, помаранчева).',
    },
  },
}

const variants: ButtonVariant[] = [
  'primary',
  'dark',
  'outline',
  'accent',
  'light',
]
const states = ['default', 'hover', 'focus', 'disabled'] as const

export default function Buttons({ lang }: { lang: 'en' | 'uk' }) {
  const t = copy[lang]

  return (
    <>
      <h3>{t.title}</h3>
      {variants.map((variant) => (
        <div className="sg-component" key={variant}>
          <p>
            <code>{variant}</code> <small>{t.uses[variant]}</small>
          </p>
          <ul className={`sg-states sg-states-${variant}`}>
            {states.map((state) => (
              <li key={state}>
                <span>{state}</span>
                <Button
                  variant={variant}
                  disabled={state === 'disabled'}
                  data-state={state}
                >
                  {t.label}
                </Button>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <div className="sg-component">
        <p>{t.icons}</p>
        <ul className="sg-states">
          <li>
            <span>arrow-down</span>
            <Button icon="arrow-down">{t.download}</Button>
          </li>
          <li>
            <span>none</span>
            <Button icon="none">{t.noIcon}</Button>
          </li>
          <li>
            <span>href</span>
            <Button href="/styleguide">{t.link}</Button>
          </li>
        </ul>
      </div>
    </>
  )
}
