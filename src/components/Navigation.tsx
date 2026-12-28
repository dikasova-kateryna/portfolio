import { useEffect, useRef, useState } from 'react'
import Button from './Button.tsx'
import Icon from './Icon.tsx'
import LanguageSwitch from './LanguageSwitch.tsx'
import type { Lang } from './LanguageSwitch.tsx'
import Link from './Link.tsx'
import Logo from './Logo.tsx'
import MobileMenu from './MobileMenu.tsx'
import { cvFiles, fileName, navigationItems, navigationLabels } from './navigationItems.ts'
import type { PageId } from './navigationItems.ts'
import ThemeSwitch from './ThemeSwitch.tsx'
import type { Theme } from './ThemeSwitch.tsx'
import './Navigation.css'

export type NavigationProps = {
  lang: Lang
  onLangChange: (lang: Lang) => void
  theme: Theme
  onThemeChange: (theme: Theme) => void
  /** The page that is open now. */
  current?: PageId
}

/** The menu at the top of every page. In less than 1200px it folds into a burger menu. */
export default function Navigation({
  lang,
  onLangChange,
  theme,
  onThemeChange,
  current,
}: NavigationProps) {
  const t = navigationLabels[lang]
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)

  // The open menu would cover the desktop version after the window gets wider.
  useEffect(() => {
    const wide = window.matchMedia('(width >= 1200px)')
    const close = () => dialog.current?.close()
    wide.addEventListener('change', close)
    return () => wide.removeEventListener('change', close)
  }, [])

  function openMenu() {
    dialog.current?.showModal()
    closeButton.current?.focus()
    setOpen(true)
  }

  return (
    <header className="nav" lang={lang}>
      <div className="nav-bar">
        <a className="nav-logo" href="/" aria-label={`KD, ${t.home}`}>
          <Logo />
        </a>

        <nav className="nav-links" aria-label={t.menu}>
          <ul>
            {navigationItems.map(({ id, href }) => (
              <li key={id}>
                <Link
                  variant="nav"
                  href={href}
                  aria-current={id === current ? 'page' : undefined}
                >
                  {t[id]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <div className="nav-language">
            <LanguageSwitch label={t.language} lang={lang} onChange={onLangChange} />
          </div>
          <ThemeSwitch label={t.darkTheme} theme={theme} onChange={onThemeChange} />
          <Button
            className="nav-cv"
            variant="cta"
            size="small"
            icon="arrow-down"
            href={cvFiles[lang]}
            download={fileName(cvFiles[lang])}
          >
            {t.cv}
          </Button>
          <button
            type="button"
            className="nav-burger"
            aria-label={t.open}
            aria-haspopup="dialog"
            aria-expanded={open}
            onClick={openMenu}
          >
            <Icon name="menu" />
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        className="nav-dialog"
        aria-label={t.menu}
        onClose={() => setOpen(false)}
      >
        <MobileMenu
          lang={lang}
          onLangChange={onLangChange}
          current={current}
          onClose={() => dialog.current?.close()}
          closeRef={closeButton}
        />
      </dialog>
    </header>
  )
}
