import { useLayoutEffect, useState } from 'react'
import { flushSync } from 'react-dom'
import type { Lang } from '../components/LanguageSwitch.tsx'
import type { Theme } from '../components/ThemeSwitch.tsx'

/** Private windows can block the storage; the choice then lasts until the page is closed. */
function read(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Nothing to do: see read.
  }
}

function firstLang(): Lang {
  const saved = read('lang')
  return saved === 'pl' || saved === 'uk' ? saved : 'en'
}

function firstTheme(): Theme {
  const saved = read('theme')
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

/** The language and theme of the site. A choice is remembered for the next visit. */
export function usePreferences() {
  const [lang, setLang] = useState(firstLang)
  const [theme, setTheme] = useState(firstTheme)

  useLayoutEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dataset.theme = theme
  }, [lang, theme])

  return {
    lang,
    theme,
    onLangChange(next: Lang) {
      write('lang', next)
      setLang(next)
    },
    onThemeChange(next: Theme) {
      write('theme', next)
      // The old look fades into the new one, where the browser can do it.
      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (still || !('startViewTransition' in document)) setTheme(next)
      else document.startViewTransition(() => flushSync(() => setTheme(next)))
    },
  }
}
