import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, ReactNode } from 'react'
import VideoTile from './VideoTile.tsx'
import type { VideoTileProps } from './VideoTile.tsx'
import './Section.css'
import './Collection.css'

export type CollectionLook = {
  /** Behind the glass. wide: for computers and tablets; tall: for phones. */
  image: { wide: string; tall: string }
  /** Small pictures, with the size on a computer; on a phone all have the same height. */
  thumbnails: { src: string; width: number; height: number }[]
  /** Shown as the last small picture. */
  video?: Omit<VideoTileProps, 'title' | 'label'> & { width: number; height: number }
}

export type CollectionProps = CollectionLook & {
  /** For links to this collection from other pages. */
  id?: string
  eyebrow: string
  title: string
  description: string
  /** The word on the video. */
  videoLabel: string
  /** With an address the whole collection is a link that opens in a new tab. */
  href?: string
  /** Read out after the name of the link. */
  newTab: string
}

/** A series of works on dark glass, in front of a picture as wide as the window. */
export default function Collection(props: CollectionProps) {
  const { image, thumbnails, video, href } = props
  const row = useRef<HTMLDivElement>(null)
  const [scrolls, setScrolls] = useState(false)

  // Not every browser lets the keyboard scroll a row, so it gets focus when it does not fit.
  useEffect(() => {
    const element = row.current!
    const observer = new ResizeObserver(() =>
      setScrolls(element.scrollWidth > element.clientWidth),
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <article className="collection" id={props.id}>
      <picture>
        <source srcSet={image.tall} media="(width < 560px)" />
        <img src={image.wide} alt="" loading="lazy" />
      </picture>
      <div className="section collection-content">
        <p className="eyebrow">{props.eyebrow}</p>
        <h2>
          {href === undefined ? (
            props.title
          ) : (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${props.title}, ${props.newTab}`}
            >
              {props.title}
            </a>
          )}
        </h2>
        <p className="collection-description">{props.description}</p>
        <div
          ref={row}
          className="collection-thumbnails"
          {...(scrolls && { tabIndex: 0, role: 'group', 'aria-label': props.title })}
        >
          {thumbnails.map(({ src, width, height }, index) => (
            <Thumbnail key={index} href={href} {...size(width, height)}>
              <img src={src} alt="" loading="lazy" />
            </Thumbnail>
          ))}
          {video && (
            <div {...size(video.width, video.height)}>
              <VideoTile
                label={props.videoLabel}
                src={video.src}
                poster={video.poster}
                picture={video.picture}
              />
            </div>
          )}
        </div>
      </div>
    </article>
  )
}

/** Square pictures stay square on a phone. */
function size(width: number, height: number) {
  return {
    className:
      width === height ? 'collection-thumbnail' : 'collection-thumbnail collection-thumbnail-tall',
    style: { '--width': `${width}px`, '--height': `${height}px` } as CSSProperties,
  }
}

type ThumbnailProps = ReturnType<typeof size> & { href?: string; children: ReactNode }

/** Opens the same page as the title, so it is skipped by the keyboard and screen readers. */
function Thumbnail({ href, children, ...look }: ThumbnailProps) {
  return href === undefined ? (
    <div {...look}>{children}</div>
  ) : (
    <a {...look} href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
      {children}
    </a>
  )
}
