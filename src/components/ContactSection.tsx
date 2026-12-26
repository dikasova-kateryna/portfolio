import Button from './Button.tsx'
import type { Lang } from './LanguageSwitch.tsx'
import Link from './Link.tsx'
import { cvFiles, navigationLabels, socialLinks } from './navigationItems.ts'
import './Section.css'
import './ContactSection.css'

const email = 'dikasovakaterina@gmail.com'

const cvs: [Lang, string][] = [
  ['en', 'CV (EN)'],
  ['pl', 'CV (PL)'],
  ['uk', 'CV (UA)'],
]

export type ContactSectionProps = {
  lang: Lang
  eyebrow: string
  title: string
  portfolioNote: string
  portfolioLabel: string
  /** The PDF with all projects. Without it the block is hidden. */
  portfolioHref?: string
}

/** At the bottom of every page; the menu leads here with #kontakt. */
export default function ContactSection(props: ContactSectionProps) {
  const t = navigationLabels[props.lang]

  return (
    <section className="section contact" id="kontakt" lang={props.lang}>
      <p className="eyebrow">{props.eyebrow}</p>
      <h2>{props.title}</h2>
      <a className="contact-email" href={`mailto:${email}`}>
        {email}
      </a>
      <div className="contact-files">
        {props.portfolioHref !== undefined && (
          <a className="contact-portfolio" href={props.portfolioHref} download>
            <span>{props.portfolioNote}</span>
            <strong>{props.portfolioLabel}</strong>
          </a>
        )}
        <div className="contact-cvs">
          {cvs.map(([lang, label]) => (
            <Button
              key={lang}
              variant="outline"
              icon="arrow-down"
              href={cvFiles[lang]}
              download
            >
              {label}
            </Button>
          ))}
        </div>
      </div>
      <div className="contact-links">
        {socialLinks.map(({ name, href }) => (
          <Link
            key={name}
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={`${name}, ${t.newTab}`}
          >
            {name}
          </Link>
        ))}
      </div>
    </section>
  )
}
