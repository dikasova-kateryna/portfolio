import photo1 from '../assets/home/kateryna-1.webp'
import photo2 from '../assets/home/kateryna-2.webp'
import signature from '../assets/home/signature.webp'
import Button from './Button.tsx'
import CountUp from './CountUp.tsx'
import type { Lang } from './LanguageSwitch.tsx'
import PaintedWord from './PaintedWord.tsx'
import './Section.css'
import './AboutSection.css'

export type AboutSectionProps = {
  lang: Lang
  eyebrow: string
  /** Each item is a separate line. */
  title: string[]
  description: string
  stats: { value: string; label: string }[]
  steps: string[]
  /** The orange badge; each item is a separate line. */
  badge: string[]
  linkLabel: string
  href: string
}

/** A short introduction with a collage of photos. */
export default function AboutSection(props: AboutSectionProps) {
  return (
    <section className="section about" lang={props.lang}>
      <div className="about-collage">
        <div>
          <div className="about-shape" />
          <img className="about-photo-1" src={photo1} alt="Kateryna Dikasova" loading="lazy" />
          <img className="about-photo-2" src={photo2} alt="" loading="lazy" />
          <p className="about-badge">
            <span>
              {props.badge.map((line) => (
                <span key={line}>{line} </span>
              ))}
            </span>
          </p>
          <div className="about-painted">
            <PaintedWord lang={props.lang} alt="" />
          </div>
        </div>
      </div>

      <div className="about-content">
        <p className="eyebrow eyebrow-wide">{props.eyebrow}</p>
        <h2>
          {props.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
        <p className="about-description">{props.description}</p>
        <ul className="about-stats">
          {props.stats.map(({ value, label }, index) => (
            <li key={index}>
              <CountUp value={value} /> <span>{label}</span>
            </li>
          ))}
        </ul>
        <ul className="about-steps">
          {props.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ul>
        <div className="about-bottom">
          <span className="about-signature">
            <img src={signature} alt="K. Dikasova" loading="lazy" />
          </span>
          <Button href={props.href}>{props.linkLabel}</Button>
        </div>
      </div>
    </section>
  )
}
