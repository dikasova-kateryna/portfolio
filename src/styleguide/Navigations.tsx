import { useState } from 'react'
import type { MouseEvent } from 'react'
import LanguageSwitch from '../components/LanguageSwitch.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import Logo from '../components/Logo.tsx'
import MobileMenu from '../components/MobileMenu.tsx'
import Navigation from '../components/Navigation.tsx'
import { navigationItems, navigationLabels } from '../components/navigationItems.ts'
import type { PageId } from '../components/navigationItems.ts'
import ThemeSwitch from '../components/ThemeSwitch.tsx'
import type { Theme } from '../components/ThemeSwitch.tsx'

const copy = {
  en: {
    title: 'Navigation',
    use: 'Sticks to the top of the page. The language changes only the menu here; the theme changes the whole styleguide',
    parts: 'Logo and switches',
    logo: 'logo',
    language: 'language',
    theme: 'theme',
    desktop: 'From 1200px',
    mobile: 'Below 1200px. The burger opens the menu on the whole screen',
    open: 'The open menu',
  },
  pl: {
    title: 'Nawigacja',
    use: 'Przyklejona u góry strony. Język zmienia tu tylko menu, a motyw cały styleguide',
    parts: 'Logo i przełączniki',
    logo: 'logo',
    language: 'język',
    theme: 'motyw',
    desktop: 'Od 1200px',
    mobile: 'Poniżej 1200px. Hamburger otwiera menu na cały ekran',
    open: 'Otwarte menu',
  },
  uk: {
    title: 'Навігація',
    use: 'Прилипає до верху сторінки. Мова тут змінює лише меню, а тема змінює весь styleguide',
    parts: 'Логотип і перемикачі',
    logo: 'логотип',
    language: 'мова',
    theme: 'тема',
    desktop: 'Від 1200px',
    mobile: 'До 1200px. Бургер відкриває меню на весь екран',
    open: 'Відкрите меню',
  },
}

export default function Navigations(props: {
  lang: Lang
  theme: Theme
  onThemeChange: (theme: Theme) => void
}) {
  const t = copy[props.lang]
  const [lang, setLang] = useState<Lang>(props.lang)
  const [current, setCurrent] = useState<PageId>('home')
  const labels = navigationLabels[lang]
  const shared = { lang, onLangChange: setLang, current }
  const theme = { theme: props.theme, onThemeChange: props.onThemeChange }

  // The pages do not exist yet: a link only becomes active instead of leaving the styleguide.
  function onClick(event: MouseEvent) {
    const link = (event.target as Element).closest('a')
    if (!link || link.target === '_blank' || link.download) return
    event.preventDefault()
    const item = navigationItems.find(({ href }) => href === link.getAttribute('href'))
    if (item) setCurrent(item.id)
  }

  return (
    <div onClickCapture={onClick}>
      <h3 className="sg-title">{t.title}</h3>
      <p>
        <small>{t.use}</small>
      </p>
      <div className="sg-component">
        <p>
          <code>desktop</code> <small>{t.desktop}</small>
        </p>
        <div className="sg-nav sg-nav-desktop">
          <div>
            <Navigation {...shared} {...theme} />
          </div>
        </div>
      </div>
      <div className="sg-component">
        <p>
          <code>mobile</code> <small>{t.mobile}</small>
        </p>
        <div className="sg-nav sg-nav-mobile">
          <Navigation {...shared} {...theme} />
        </div>
      </div>
      <div className="sg-component">
        <p>
          <code>mobile, open</code> <small>{t.open}</small>
        </p>
        <div className="sg-nav sg-nav-mobile sg-nav-open">
          <MobileMenu {...shared} />
        </div>
      </div>
      <div className="sg-component">
        <p>{t.parts}</p>
        <ul className="sg-states">
          <li>
            <span>{t.logo}</span>
            <Logo />
          </li>
          <li>
            <span>{t.language}</span>
            <LanguageSwitch label={labels.language} lang={lang} onChange={setLang} />
          </li>
          <li>
            <span>{t.theme}</span>
            <ThemeSwitch
              label={labels.lightTheme}
              theme={props.theme}
              onChange={props.onThemeChange}
            />
          </li>
        </ul>
      </div>
    </div>
  )
}
