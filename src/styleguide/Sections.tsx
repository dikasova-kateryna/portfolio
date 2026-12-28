import type { MouseEvent, ReactNode } from 'react'
import woodies from '../assets/experience/woodies.webp'
import birdies from '../assets/home/birdies.webp'
import chasingWaves from '../assets/home/chasing-waves.webp'
import AboutSection from '../components/AboutSection.tsx'
import ContactSection from '../components/ContactSection.tsx'
import Footer from '../components/Footer.tsx'
import Hero from '../components/Hero.tsx'
import ImageBanner from '../components/ImageBanner.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import PaintedWord from '../components/PaintedWord.tsx'
import SectionHeading from '../components/SectionHeading.tsx'
import SloganBanner from '../components/SloganBanner.tsx'
import WorkTile from '../components/WorkTile.tsx'
import { homeContent } from '../pages/homeContent.ts'
import { EduOsemka, Rowelo } from '../pages/homeSections.tsx'
import Works from '../pages/homeWorks.tsx'
import Preview from './Preview.tsx'

const copy = {
  en: {
    title: 'Sections of the home page',
    use: 'Below 768px every section changes to the phone version',
    word: 'The last word of the slogan, painted by hand',
    heading: 'Title above a group of works',
    tile: 'A single work. With an address the whole tile is a link',
    banner: 'A project shown as one wide picture. With an address the whole banner is a link',
    half: 'Two banners next to each other, on a phone one under another',
    works: 'Three works in a folder. Click it to unzip them, and the text under the works to pack them again',
    hero: 'The first screen',
    side: 'A large project with the picture next to the text',
    below: 'A large project with the picture under the text. Without an address the link is only a label',
    slogan: 'The slogan and a list of skills',
    about: 'A short introduction',
    contact: 'At the bottom of every page',
    footer: 'The end of every page',
  },
  pl: {
    title: 'Sekcje strony głównej',
    use: 'Poniżej 768px każda sekcja zmienia się w wersję na telefon',
    word: 'Ostatnie słowo hasła, namalowane ręcznie',
    heading: 'Tytuł nad grupą prac',
    tile: 'Pojedyncza praca. Z adresem cały kafel jest linkiem',
    banner: 'Projekt pokazany jako jeden szeroki obraz. Z adresem cały baner jest linkiem',
    half: 'Dwa banery obok siebie, na telefonie jeden pod drugim',
    works: 'Trzy prace w folderze. Kliknij go, żeby je rozpakować, a tekst pod pracami, żeby je spakować',
    hero: 'Pierwszy ekran',
    side: 'Duży projekt z obrazem obok tekstu',
    below: 'Duży projekt z obrazem pod tekstem. Bez adresu link jest tylko podpisem',
    slogan: 'Hasło i lista umiejętności',
    about: 'Krótkie przedstawienie',
    contact: 'Na dole każdej strony',
    footer: 'Koniec każdej strony',
  },
  uk: {
    title: 'Секції головної сторінки',
    use: 'До 768px кожна секція змінюється на версію для телефону',
    word: 'Останнє слово гасла, намальоване від руки',
    heading: 'Заголовок над групою робіт',
    tile: 'Окрема робота. З адресою вся плитка є посиланням',
    banner: 'Проєкт, показаний одним широким зображенням. З адресою весь банер є посиланням',
    half: 'Два банери поруч, на телефоні один під одним',
    works: 'Три роботи в папці. Натисни на неї, щоб розпакувати їх, а на текст під роботами, щоб запакувати назад',
    hero: 'Перший екран',
    side: 'Великий проєкт із зображенням поруч із текстом',
    below: 'Великий проєкт із зображенням під текстом. Без адреси посилання є лише підписом',
    slogan: 'Гасло та список навичок',
    about: 'Коротке знайомство',
    contact: 'Унизу кожної сторінки',
    footer: 'Кінець кожної сторінки',
  },
}

const states = ['default', 'hover', 'focus'] as const

// Links inside the site would leave the styleguide.
function stayHere(event: MouseEvent) {
  const link = (event.target as Element).closest('a')
  if (link?.href && link.target !== '_blank' && !link.download && link.protocol !== 'mailto:')
    event.preventDefault()
}

export default function Sections({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const home = homeContent[lang]

  const preview = (name: string, note: string, content: ReactNode, wide = true) => (
    <Preview name={name} note={note} wide={wide}>
      {content}
    </Preview>
  )

  return (
    <div onClickCapture={stayHere}>
      <h3 className="sg-title">{t.title}</h3>
      <p>
        <small>{t.use}</small>
      </p>
      {preview(
        'PaintedWord',
        t.word,
        <div className="sg-painted">
          <PaintedWord lang={lang} alt={home.hero.paintedWord} />
        </div>,
        false,
      )}
      {preview(
        'SectionHeading',
        t.heading,
        <SectionHeading>{home.selectedWork}</SectionHeading>,
        false,
      )}
      {preview(
        'WorkTile',
        t.tile,
        <div className="sg-cards-medium">
          {states.map((state) => (
            <div key={state}>
              <small>{state}</small>
              <WorkTile
                image={chasingWaves}
                href="/styleguide"
                data-state={state}
                {...home.chasingWaves}
              />
            </div>
          ))}
        </div>,
        false,
      )}
      {preview(
        'ImageBanner',
        t.banner,
        <ImageBanner
          image={birdies}
          title="Birdies"
          href="/styleguide"
          {...home.birdies}
        />,
        false,
      )}
      {preview(
        'ImageBanner half',
        t.half,
        <div className="image-banners">
          <ImageBanner
            half
            image={birdies}
            title="Birdies"
            href="/styleguide"
            {...home.birdies}
          />
          <ImageBanner
            half
            image={woodies}
            title="Woodies"
            href="/styleguide"
            {...home.woodies}
          />
        </div>,
        false,
      )}
      {preview('WorksFolder', t.works, <Works lang={lang} />, false)}
      {preview(
        'Hero',
        t.hero,
        <Hero
          lang={lang}
          name="Kateryna Dikasova"
          role="UI/UX & 2D Designer"
          projectsHref="#projekty"
          {...home.hero}
        />,
      )}
      {preview('ProjectBlock side', t.side, <Rowelo lang={lang} />)}
      {preview('ProjectBlock below', t.below, <EduOsemka lang={lang} />)}
      {preview(
        'SloganBanner',
        t.slogan,
        <SloganBanner slogan={home.slogan} skills={home.skills} />,
      )}
      {preview(
        'AboutSection',
        t.about,
        <AboutSection lang={lang} href="/o-mnie" {...home.about} />,
      )}
      {preview('ContactSection', t.contact, <ContactSection lang={lang} {...home.contact} />)}
      {preview('Footer', t.footer, <Footer lang={lang} />)}
    </div>
  )
}
