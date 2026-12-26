import Button from './Button.tsx'
import type { Lang } from './LanguageSwitch.tsx'
import Link from './Link.tsx'
import {
  cvFiles,
  navigationLabels,
  portfolioHref,
  portfolioOnBehance,
  socialLinks,
} from './navigationItems.ts'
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
  /** The texts of the portfolio button when it leads to the PDF. */
  portfolioNote: string
  portfolioLabel: string
}

/** At the bottom of every page; the menu leads here with #kontakt. */
export default function ContactSection(props: ContactSectionProps) {
  const t = navigationLabels[props.lang]
  const isPdf = portfolioHref.endsWith('.pdf')
  const portfolio = isPdf
    ? { note: props.portfolioNote, label: props.portfolioLabel }
    : portfolioOnBehance[props.lang]

  return (
    <section className="section contact" id="kontakt" lang={props.lang}>
      <p className="eyebrow">{props.eyebrow}</p>
      <h2>{props.title}</h2>
      <a className="contact-email" href={`mailto:${email}`}>
        {email}
      </a>
      <div className="contact-files">
        <a
          className="contact-portfolio"
          href={portfolioHref}
          {...(isPdf
            ? { download: true }
            : {
                target: '_blank',
                rel: 'noreferrer',
                'aria-label': `${portfolio.note} ${portfolio.label}, ${t.newTab}`,
              })}
        >
          <span>{portfolio.note}</span>{' '}
          <strong>{portfolio.label}</strong>
        </a>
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
