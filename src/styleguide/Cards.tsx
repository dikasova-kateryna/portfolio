import Card from '../components/Card.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'

const copy = {
  en: {
    title: 'Card',
    uses: {
      large: 'Case study on the home page',
      medium: 'Project or work in the gallery',
      small: 'Step of a process, method, short information',
    },
    large: {
      description: 'City bike rental in Kraków',
      roleLabel: 'My role',
      role: 'UX/UI Designer',
      tags: ['Research', 'Design system', 'Prototype'],
      linkLabel: 'View case study',
    },
    medium: {
      category: 'Poster',
      description: 'A poster series inspired by the rhythm of Kraków',
    },
    small: {
      title: 'Wireframes',
      description: 'Sketches of the page layout, before the UI is made',
    },
  },
  pl: {
    title: 'Karta',
    uses: {
      large: 'Case study na stronie głównej',
      medium: 'Projekt lub praca w galerii',
      small: 'Etap procesu, metoda, krótka informacja',
    },
    large: {
      description: 'Wypożyczalnia rowerów miejskich w Krakowie',
      roleLabel: 'Moja rola',
      role: 'UX/UI Designer',
      tags: ['Badania', 'Design system', 'Prototyp'],
      linkLabel: 'Zobacz case study',
    },
    medium: {
      category: 'Plakat',
      description: 'Seria plakatów inspirowana rytmem Krakowa',
    },
    small: {
      title: 'Wireframes',
      description: 'Szkice układu stron, zanim powstanie UI',
    },
  },
  uk: {
    title: 'Картка',
    uses: {
      large: 'Case study на головній сторінці',
      medium: 'Проєкт або робота в галереї',
      small: 'Етап процесу, метод, коротка інформація',
    },
    large: {
      description: 'Оренда міських велосипедів у Кракові',
      roleLabel: 'Моя роль',
      role: 'UX/UI Designer',
      tags: ['Дослідження', 'Дизайн-система', 'Прототип'],
      linkLabel: 'Дивитися кейс',
    },
    medium: {
      category: 'Постер',
      description: 'Серія постерів, натхненна ритмом Кракова',
    },
    small: {
      title: 'Вайрфрейми',
      description: 'Ескізи макета сторінок до створення UI',
    },
  },
}

const states = ['default', 'hover', 'focus'] as const

export default function Cards({ lang }: { lang: Lang }) {
  const t = copy[lang]

  const heading = (size: keyof typeof t.uses) => (
    <p>
      <code>{size}</code> <small>{t.uses[size]}</small>
    </p>
  )

  return (
    <>
      <h3>{t.title}</h3>
      <div className="sg-component">
        {heading('large')}
        <div className="sg-cards">
          <Card
            size="large"
            number="01"
            title="ROWELO"
            href="/styleguide"
            {...t.large}
          />
        </div>
      </div>
      <div className="sg-component">
        {heading('medium')}
        <div className="sg-cards sg-cards-medium">
          {states.map((state) => (
            <div key={state}>
              <small>{state}</small>
              <Card
                size="medium"
                title="City Echo"
                href="/styleguide"
                data-state={state}
                {...t.medium}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="sg-component">
        {heading('small')}
        <div className="sg-cards sg-cards-small">
          <Card size="small" number="01" {...t.small} />
        </div>
      </div>
    </>
  )
}
