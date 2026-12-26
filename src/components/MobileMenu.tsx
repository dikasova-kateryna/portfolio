import type { Ref } from 'react'
import Button from './Button.tsx'
import LanguageSwitch from './LanguageSwitch.tsx'
import type { Lang } from './LanguageSwitch.tsx'
import Link from './Link.tsx'
import Logo from './Logo.tsx'
import { cvFiles, navigationItems, navigationLabels } from './navigationItems.ts'
import type { PageId } from './navigationItems.ts'
import './MobileMenu.css'

const social = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/kateryna-dikasova/' },
  { name: 'Behance', href: 'https://www.behance.net/DIKASOVA_Kateryna' },
]

export type MobileMenuProps = {
  lang: Lang
  onLangChange: (lang: Lang) => void
  current?: PageId
  onClose?: () => void
  closeRef?: Ref<HTMLButtonElement>
}

/** What the open mobile menu shows. Navigation puts it in a dialog. */
export default function MobileMenu({
  lang,
  onLangChange,
  current,
  onClose,
  closeRef,
}: MobileMenuProps) {
  const t = navigationLabels[lang]

  return (
    <div className="mobile-menu" lang={lang}>
      <div className="mobile-menu-top">
        <a className="nav-logo" href="/" aria-label={`KD, ${t.home}`} onClick={onClose}>
          <Logo />
        </a>
        <div>
          <LanguageSwitch label={t.language} lang={lang} onChange={onLangChange} />
          <button
            ref={closeRef}
            type="button"
            className="mobile-menu-close"
            aria-label={t.close}
            onClick={onClose}
          />
        </div>
      </div>

      <nav aria-label={t.menu}>
        <ol>
          {navigationItems.map(({ id, href }, index) => (
            <li key={id}>
              <a
                href={href}
                aria-current={id === current ? 'page' : undefined}
                onClick={onClose}
              >
                <span aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                {t[id]}
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="mobile-menu-bottom">
        <Button variant="cta" icon="arrow-down" href={cvFiles[lang]} download>
          {t.cv}
        </Button>
        <div>
          {social.map(({ name, href }) => (
            <Link
              key={name}
              variant="text"
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${name}, ${t.newTab}`}
            >
              {name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
