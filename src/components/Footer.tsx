import type { Lang } from './LanguageSwitch.tsx'
import Link from './Link.tsx'
import Logo from './Logo.tsx'
import { navigationItems, navigationLabels, socialLinks } from './navigationItems.ts'
import './Section.css'
import './Footer.css'

/** The end of every page. */
export default function Footer({ lang }: { lang: Lang }) {
  const t = navigationLabels[lang]

  return (
    <footer className="section footer" lang={lang}>
      <Logo />
      <ul>
        {navigationItems
          .filter(({ id }) => id !== 'contact')
          .map(({ id, href }) => (
            <li key={id}>
              <Link variant="small" href={href}>
                {t[id]}
              </Link>
            </li>
          ))}
        {socialLinks.map(({ name, href }) => (
          <li key={name}>
            <Link
              variant="small"
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${name}, ${t.newTab}`}
            >
              {name}
            </Link>
          </li>
        ))}
      </ul>
      <p>© 2026 Kateryna Dikasova</p>
    </footer>
  )
}
