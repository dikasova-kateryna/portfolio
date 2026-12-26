import { useId } from 'react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import Link from './Link.tsx'
import Tag from './Tag.tsx'
import './Card.css'

type CardImage = { src: string; alt: string }

/** A case study on the home page. */
type LargeProps = {
  size: 'large'
  number: string
  description: string
  roleLabel: string
  role: string
  tags: string[]
  linkLabel: string
  href: string
  image?: CardImage
}

/** A project or a work in the gallery. With an href the whole card is a link. */
type MediumProps = {
  size: 'medium'
  category: string
  description: string
  href?: string
  image?: CardImage
}

/** A step of a process, a method or a short piece of information. */
type SmallProps = {
  size: 'small'
  number: string
  description: string
}

export type CardProps = (LargeProps | MediumProps | SmallProps) & {
  title: string
} & Pick<ComponentPropsWithRef<'article'>, 'className' | 'ref'> & {
    'data-state'?: string
  }

export default function Card(props: CardProps) {
  const titleId = useId()
  const { size, title, description, className, ref } = props

  const article = (content: ReactNode) => (
    <article
      ref={ref}
      className={['card', `card-${size}`, className].filter(Boolean).join(' ')}
      aria-labelledby={titleId}
      data-state={props['data-state']}
    >
      {content}
    </article>
  )

  if (props.size === 'large') {
    return article(
      <>
        <Picture image={props.image} />
        <div className="card-content">
          <p className="card-eyebrow">{props.number}</p>
          <h3 className="card-title" id={titleId}>
            {title}
          </h3>
          <p className="card-description">{description}</p>
          <div className="card-role">
            <p>{props.roleLabel}</p>
            <p>{props.role}</p>
          </div>
          <ul className="card-tags">
            {props.tags.map((tag) => (
              <li key={tag}>
                <Tag>{tag}</Tag>
              </li>
            ))}
          </ul>
          <Link href={props.href} aria-describedby={titleId}>
            {props.linkLabel}
          </Link>
        </div>
      </>,
    )
  }

  if (props.size === 'medium') {
    return article(
      <>
        <Picture image={props.image} />
        <p className="card-eyebrow">{props.category}</p>
        <h3 className="card-title" id={titleId}>
          {props.href === undefined ? (
            title
          ) : (
            <a className="card-link" href={props.href}>
              {title}
            </a>
          )}
        </h3>
        <p className="card-description">{description}</p>
      </>,
    )
  }

  return article(
    <>
      <p className="card-number">{props.number}</p>
      <h3 className="card-title" id={titleId}>
        {title}
      </h3>
      <p className="card-description">{description}</p>
    </>,
  )
}

/** Shows a gray placeholder until there is an image. */
function Picture({ image }: { image?: CardImage }) {
  return image ? (
    <img className="card-image" src={image.src} alt={image.alt} />
  ) : (
    <div className="card-image" aria-hidden="true">
      Image
    </div>
  )
}
