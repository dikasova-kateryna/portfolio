import './Section.css'
import './TimelineItem.css'

export type TimelineItemProps = {
  date: string
  title: string
  role: string
  description?: string
  projects?: { image: string; name: string; href?: string }[]
  /** Read out after the name of a project with an address. */
  newTab?: string
}

/** One job or school on the timeline, with small pictures of its projects. */
export default function TimelineItem(props: TimelineItemProps) {
  return (
    <article className="timeline-item">
      <p className="eyebrow">{props.date}</p>
      <h3>{props.title}</h3>
      <p className="timeline-role">{props.role}</p>
      {props.description && <p className="timeline-description">{props.description}</p>}
      {props.projects && (
        <ul>
          {props.projects.map(({ image, name, href }) => {
            const content = (
              <>
                <img src={image} alt="" loading="lazy" />
                <span>{name}</span>
              </>
            )
            return (
              <li key={name}>
                {href === undefined ? (
                  content
                ) : (
                  <a
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${name}, ${props.newTab}`}
                  >
                    {content}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      )}
    </article>
  )
}
