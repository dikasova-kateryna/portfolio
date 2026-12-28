import Button from '../components/Button.tsx'
import type { ButtonVariant } from '../components/Button.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import { cvFiles, fileName } from '../components/navigationItems.ts'

const copy = {
  en: {
    title: 'Button',
    label: 'View projects',
    noIcon: 'No icon',
    icons: 'Icons and links',
    uses: {
      primary: 'Main action',
      dark: 'Dark main action',
      outline: 'Secondary action',
      accent: 'A single highlight only, such as the portfolio PDF',
      light: 'On colored sections (blue, orange)',
      cta: 'CV download: small in the menu bar, default in the open mobile menu',
    },
  },
  pl: {
    title: 'Przycisk',
    label: 'Zobacz projekty',
    noIcon: 'Bez ikony',
    icons: 'Ikony i linki',
    uses: {
      primary: 'Główna akcja',
      dark: 'Ciemna główna akcja',
      outline: 'Akcja drugorzędna',
      accent: 'Tylko pojedyncze wyróżnienie, np. portfolio PDF',
      light: 'Na kolorowych sekcjach (niebieska, pomarańczowa)',
      cta: 'Pobieranie CV: mały na pasku menu, zwykły w otwartym menu mobilnym',
    },
  },
  uk: {
    title: 'Кнопка',
    label: 'Переглянути проєкти',
    noIcon: 'Без іконки',
    icons: 'Іконки та посилання',
    uses: {
      primary: 'Головна дія',
      dark: 'Темна головна дія',
      outline: 'Другорядна дія',
      accent: 'Лише одиничний акцент, наприклад PDF портфоліо',
      light: 'На кольорових секціях (синя, помаранчева)',
      cta: 'Завантаження CV: мала на панелі меню, звичайна у відкритому мобільному меню',
    },
  },
}

const variants: ButtonVariant[] = [
  'primary',
  'dark',
  'outline',
  'accent',
  'light',
  'cta',
]
const cvs = [
  ['CV (EN)', cvFiles.en],
  ['CV (PL)', cvFiles.pl],
  ['CV (UA)', cvFiles.uk],
]
const states = ['default', 'hover', 'focus', 'disabled'] as const

export default function Buttons({ lang }: { lang: Lang }) {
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
                  size={variant === 'cta' ? 'small' : 'default'}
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
          {cvs.map(([name, href]) => (
            <li key={name}>
              <span>arrow-down, href</span>
              <Button
                variant="outline"
                icon="arrow-down"
                href={href}
                download={fileName(href)}
              >
                {name}
              </Button>
            </li>
          ))}
          <li>
            <span>none</span>
            <Button icon="none">{t.noIcon}</Button>
          </li>
        </ul>
      </div>
    </>
  )
}
