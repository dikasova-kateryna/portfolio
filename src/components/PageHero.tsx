import type { ReactNode } from 'react'
import './Section.css'
import './PageHero.css'

/** The top of every page except the home page. */
export default function PageHero(props: {
  /** The name and number of the page, such as "Experience / 02". */
  eyebrow: string
  title: string
  lead: string
  /** Such as a button below the text. */
  children?: ReactNode
}) {
  return (
    <section className="section page-hero">
      <p className="eyebrow">{props.eyebrow}</p>
      <h1>{props.title}</h1>
      <p className="page-hero-lead">{props.lead}</p>
      {props.children}
    </section>
  )
}
