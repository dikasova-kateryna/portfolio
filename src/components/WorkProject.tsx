import Link from './Link.tsx'
import PhoneMockup from './PhoneMockup.tsx'
import Tag from './Tag.tsx'
import './Section.css'
import './WorkProject.css'

export type WorkProjectProps = {
  image: string
  number: string
  title: string
  description: string
  roleLabel: string
  role: string
  /** The icon is one letter in a colored circle. */
  tags: { label: string; icon?: string }[]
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
          {props.tags.map(({ label, icon }) => (
            <li key={label}>
              <Tag variant="glass" icon={icon}>
                {label}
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
