import type { ComponentPropsWithRef } from 'react'
import './Section.css'
import './WorkTile.css'

export type WorkTileProps = Pick<ComponentPropsWithRef<'article'>, 'className' | 'ref' | 'style'> & {
  image: string
  /** The same picture 720px wide, for phones; the large one is 1000px. */
  imageSmall?: string
  title: string
  category: string
  /** With an address the whole tile is a link. */
  href?: string
  /** For links outside the site: opens a new tab, and this text is read out. */
  newTab?: string
  'data-state'?: string
}

/** A single work: a tall picture with its name and category. */
export default function WorkTile({
  image,
  imageSmall,
  title,
  category,
  href,
  newTab,
  className,
  ...props
}: WorkTileProps) {
  return (
    <article {...props} className={['work-tile', className].filter(Boolean).join(' ')}>
      <img
        src={image}
        {...(imageSmall !== undefined && {
          srcSet: `${imageSmall} 720w, ${image} 1000w`,
          sizes: '(width < 600px) 90vw, 33vw',
        })}
        alt=""
        loading="lazy"
      />
      <div>
        <h3>
          {href === undefined ? (
            title
          ) : (
            <a
              href={href}
              {...(newTab !== undefined && {
                target: '_blank',
                rel: 'noreferrer',
                'aria-label': `${title}, ${newTab}`,
              })}
            >
              {title}
            </a>
          )}
        </h3>
        <p className="eyebrow">{category}</p>
      </div>
    </article>
  )
}
