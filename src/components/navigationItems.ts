import type { Lang } from './LanguageSwitch.tsx'

export type PageId = 'home' | 'experience' | 'process' | 'graphics' | 'about' | 'contact'

/** Addresses from the wireframes. Contact is a section at the bottom of every page. */
export const navigationItems: { id: PageId; href: string }[] = [
  { id: 'home', href: '/' },
  { id: 'experience', href: '/doswiadczenie' },
  { id: 'process', href: '/moj-proces' },
  { id: 'graphics', href: '/grafika-i-ai' },
  { id: 'about', href: '/o-mnie' },
  { id: 'contact', href: '#kontakt' },
]

/** The CV in each language, in public/cv. */
export const cvFiles: Record<Lang, string> = {
  en: '/cv/Kateryna-Dikasova-CV-EN.pdf',
  pl: '/cv/Kateryna-Dikasova-CV-PL.pdf',
  uk: '/cv/Kateryna-Dikasova-CV-UA.pdf',
}

/** The large blue button in the contact section, in public/portfolio. English until the others are ready. */
export const portfolioHref: Record<Lang, string> = {
  en: '/portfolio/Kateryna-Dikasova-Portfolio-EN.pdf',
  pl: '/portfolio/Kateryna-Dikasova-Portfolio-EN.pdf',
  uk: '/portfolio/Kateryna-Dikasova-Portfolio-EN.pdf',
}

/** The name of a downloaded file: the last part of its address. */
export const fileName = (href: string) => href.slice(href.lastIndexOf('/') + 1)

export const socialLinks = [
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/kateryna-dikasova/' },
  { name: 'Behance', href: 'https://www.behance.net/DIKASOVA_Kateryna' },
]

type Labels = Record<
  PageId | 'cv' | 'menu' | 'open' | 'close' | 'language' | 'darkTheme' | 'newTab',
  string
>

export const navigationLabels: Record<Lang, Labels> = {
  en: {
    home: 'Home',
    experience: 'Experience',
    process: 'My process',
    graphics: 'Graphics & AI',
    about: 'About me',
    contact: 'Contact',
    cv: 'Download CV',
    menu: 'Menu',
    open: 'Open menu',
    close: 'Close menu',
    language: 'Language',
    darkTheme: 'Dark theme',
    newTab: 'opens in a new tab',
  },
  pl: {
    home: 'Start',
    experience: 'Doświadczenie',
    process: 'Mój proces',
    graphics: 'Grafika i AI',
    about: 'O mnie',
    contact: 'Kontakt',
    cv: 'Pobierz CV',
    menu: 'Menu',
    open: 'Otwórz menu',
    close: 'Zamknij menu',
    language: 'Język',
    darkTheme: 'Ciemny motyw',
    newTab: 'otwiera się w nowej karcie',
  },
  uk: {
    home: 'Головна',
    experience: 'Досвід',
    process: 'Мій процес',
    graphics: 'Графіка та AI',
    about: 'Про мене',
    contact: 'Контакт',
    cv: 'Завантажити CV',
    menu: 'Меню',
    open: 'Відкрити меню',
    close: 'Закрити меню',
    language: 'Мова',
    darkTheme: 'Темна тема',
    newTab: 'відкриється в новій вкладці',
  },
}
