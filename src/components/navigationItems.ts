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
  en: '/cv/cv-en.pdf',
  pl: '/cv/cv-pl.pdf',
  uk: '/cv/cv-ua.pdf',
}

type Labels = Record<
  PageId | 'cv' | 'menu' | 'open' | 'close' | 'language' | 'lightTheme' | 'newTab',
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
    lightTheme: 'Light theme',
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
    lightTheme: 'Jasny motyw',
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
    lightTheme: 'Світла тема',
    newTab: 'відкриється в новій вкладці',
  },
}
