import Icon from '../components/Icon.tsx'
import type { IconName } from '../components/Icon.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import Link from '../components/Link.tsx'

const copy = {
  en: {
    title: 'Link',
    use: 'Leads further, such as to a case study',
    label: 'View case study',
    icons: 'Icons',
  },
  pl: {
    title: 'Link',
    use: 'Prowadzi dalej, np. do case study',
    label: 'Zobacz case study',
    icons: 'Ikony',
  },
  uk: {
    title: 'Посилання',
    use: 'Перехід далі, наприклад до кейсу',
    label: 'Дивитися кейс',
    icons: 'Іконки',
  },
}

const states = ['default', 'hover', 'focus'] as const
const icons: IconName[] = ['arrow-right', 'arrow-down', 'arrow-up-right', 'menu', 'sun', 'moon']

export default function Links({ lang }: { lang: Lang }) {
  const t = copy[lang]

  return (
    <>
      <h3>{t.title}</h3>
      <div className="sg-component">
        <p>
          <small>{t.use}</small>
        </p>
        <ul className="sg-states">
          {states.map((state) => (
            <li key={state}>
              <span>{state}</span>
              <Link href="/styleguide" data-state={state}>
                {t.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <h3>{t.icons}</h3>
      <div className="sg-component">
        <ul className="sg-states">
          {icons.map((name) => (
            <li key={name}>
              <span>{name}</span>
              <Icon name={name} />
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
