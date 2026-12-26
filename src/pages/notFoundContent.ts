import type { Lang } from '../components/LanguageSwitch.tsx'

type NotFoundContent = {
  hero: { eyebrow: string; title: string; lead: string }
  button: string
}

/** Not from Figma: there is no such frame there. */
export const notFoundContent: Record<Lang, NotFoundContent> = {
  en: {
    hero: {
      eyebrow: 'Error / 404',
      title: 'Page not found',
      lead: 'There is nothing at this address. The link may be old or have a typo',
    },
    button: 'Back to home',
  },
  pl: {
    hero: {
      eyebrow: 'Błąd / 404',
      title: 'Nie ma takiej strony',
      lead: 'Pod tym adresem nic nie ma. Link może być stary albo zawierać literówkę',
    },
    button: 'Wróć na start',
  },
  uk: {
    hero: {
      eyebrow: 'Помилка / 404',
      title: 'Сторінку не знайдено',
      lead: 'За цією адресою нічого немає. Можливо, посилання застаріле або містить помилку',
    },
    button: 'На головну',
  },
}
