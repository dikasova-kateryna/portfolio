import { Fragment } from 'react'
import './LifePath.css'

export type LifePathPoint = {
  date: string
  place: string
  description: string
  image: string
  /** Words of the description that are links. */
  links?: { name: string; href: string }[]
}

/** Places and dates joined with a dotted line: in a row, or from side to side on a phone. */
export default function LifePath(props: {
  points: LifePathPoint[]
  /** Read out after the name of a link. */
  newTab: string
}) {
  return (
    <ol className="life-path">
      {props.points.map(({ date, place, description, image, links = [] }) => (
        <li key={place}>
          <Line />
          <img src={image} alt="" loading="lazy" />
          <div>
            <p className="life-path-date">{date}</p>
            <h3>{place}</h3>
            <p>
              {split(
                description,
                links.map(({ name }) => name),
              ).map((part, index) => {
                const link = links.find(({ name }) => name === part)
                return link === undefined ? (
                  <Fragment key={index}>{part}</Fragment>
                ) : (
                  <a
                    key={index}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`${part}, ${props.newTab}`}
                  >
                    {part}
                  </a>
                )
              })}
            </p>
          </div>
        </li>
      ))}
    </ol>
  )
}

/** "First: A, B" with the names A and B becomes "First: ", "A", ", ", "B". */
function split(text: string, names: string[]) {
  return names.reduce(
    (parts, name) =>
      parts.flatMap((part) => {
        const start = part.indexOf(name)
        return start < 0 || names.includes(part)
          ? [part]
          : [part.slice(0, start), name, part.slice(start + name.length)]
      }),
    [text],
  )
}

/** The way to the next point; the shape depends on the width of the window. */
function Line() {
  return (
    <>
      <svg className="life-path-wave" viewBox="0 0 182 60" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 30C64 -10 118 -10 182 30" />
      </svg>
      <svg className="life-path-turn" viewBox="0 0 226 72" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0C0 36 226 36 226 72" />
      </svg>
    </>
  )
}
