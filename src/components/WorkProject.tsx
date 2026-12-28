import Link from './Link.tsx'
import PhoneMockup from './PhoneMockup.tsx'
import Tag from './Tag.tsx'
import { toolLogos } from './toolLogos.ts'
import './Section.css'
import './WorkProject.css'

export type WorkProjectProps = {
  image: string
  number: string
  title: string
  description: string
  roleLabel: string
  role: string
  /** Those in toolLogos.ts get a logo. */
  tags: string[]
  linkLabel: string
  href: string
  /** Read out after the name of the link. */
  newTab: string
}

/** A project from a job: a phone next to its description. */
export default function WorkProject(props: WorkProjectProps) {
  return (
    <article className="work-project">
      <PhoneMockup image={props.image} />
      <div>
        <p className="eyebrow">{props.number}</p>
        <h3>{props.title}</h3>
        <p className="work-project-description">{props.description}</p>
        <div className="work-project-role">
          <p className="eyebrow">{props.roleLabel}</p>
          <p>{props.role}</p>
        </div>
        <ul>
          {props.tags.map((tag) => (
            <li key={tag}>
              <Tag variant="glass" icon={toolLogos[tag]}>
                {tag}
              </Tag>
            </li>
          ))}
        </ul>
        <Link
          href={props.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${props.linkLabel}: ${props.title}, ${props.newTab}`}
        >
          {props.linkLabel}
        </Link>
      </div>
    </article>
  )
}
