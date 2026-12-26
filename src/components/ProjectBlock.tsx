import { useId } from 'react'
import type { ReactNode } from 'react'
import Link from './Link.tsx'
import Tag from './Tag.tsx'
import './Section.css'
import './ProjectBlock.css'

export type ProjectBlockProps = {
  /** side: the picture next to the text, on blue; below: under the text, on peach. */
  layout: 'side' | 'below'
  /** Such as "01 · MOBILE APP". */
  eyebrow: string
  title: string
  description: string
  facts: { label: string; value: string }[]
  tags: string[]
  linkLabel: string
  /** Without an address the case study is not ready yet. */
  href?: string
  /** Read out after the name of the link. */
  newTab: string
  /** The mockup. */
  children: ReactNode
}

/** A large UI project on the home page. */
export default function ProjectBlock(props: ProjectBlockProps) {
  const titleId = useId()

  return (
    <article className={`section project project-${props.layout}`} aria-labelledby={titleId}>
      <div className="project-inner">
        <span className="project-watermark" aria-hidden="true">
          {props.title}
        </span>
        <div className="project-content">
          <p className="eyebrow eyebrow-wide">{props.eyebrow}</p>
          <h3 id={titleId}>{props.title}</h3>
          <p className="project-description">{props.description}</p>
          <dl>
            {props.facts.map(({ label, value }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <ul>
            {props.tags.map((tag) => (
              <li key={tag}>
                <Tag variant="glass">{tag}</Tag>
              </li>
            ))}
          </ul>
          {props.href === undefined ? (
            <Link>{props.linkLabel}</Link>
          ) : (
            <Link
              href={props.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${props.linkLabel}: ${props.title}, ${props.newTab}`}
            >
              {props.linkLabel}
            </Link>
          )}
        </div>
        <div className="project-mockup">{props.children}</div>
      </div>
    </article>
  )
}
