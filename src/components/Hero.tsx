import Button from './Button.tsx'
import type { Lang } from './LanguageSwitch.tsx'
import { cvFiles, fileName, navigationLabels } from './navigationItems.ts'
import PaintedWord from './PaintedWord.tsx'
import './Section.css'
import './Hero.css'

export type HeroProps = {
  lang: Lang
  /** The slogan without its last word, which is painted. */
  slogan: string
  paintedWord: string
  name: string
  role: string
  projects: string
  projectsHref: string
}

/** The first screen of the home page. */
export default function Hero(props: HeroProps) {
  const { lang } = props

  return (
    <section className={`section hero hero-${lang}`} lang={lang}>
      <h1>
        {props.slogan} <PaintedWord lang={lang} alt={props.paintedWord} />
      </h1>
      <div className="hero-who">
        <p className="hero-name">{props.name}</p>
        <p className="eyebrow">{props.role}</p>
      </div>
      <div className="hero-buttons">
        <Button href={props.projectsHref}>{props.projects}</Button>
        <Button
          variant="outline"
          icon="arrow-down"
          href={cvFiles[lang]}
          download={fileName(cvFiles[lang])}
        >
          {navigationLabels[lang].cv}
        </Button>
      </div>
    </section>
  )
}
