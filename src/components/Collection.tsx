import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import VideoTile from './VideoTile.tsx'
import type { VideoTileProps } from './VideoTile.tsx'
import './Section.css'
import './Collection.css'

export type CollectionLook = {
  /** wide: for computers and tablets, in one or more widths; tall: for phones. */
  image: { wide: { src: string; width: number }[]; tall: string }
  /** Small pictures, with the size at which they are shown. */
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

/** A series of works: one picture as wide as the window, with smaller ones on top of it. */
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
        {/* The picture is 16:9 and at least 720px high, so never narrower than 1280px. */}
        <img
          srcSet={image.wide.map(({ src, width }) => `${src} ${width}w`).join(', ')}
          sizes="max(100vw, 1280px)"
          src={image.wide[0].src}
          alt=""
          loading="lazy"
        />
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
        <div
          ref={row}
          className="collection-thumbnails"
          {...(scrolls && { tabIndex: 0, role: 'group', 'aria-label': props.title })}
        >
          {thumbnails.map((thumbnail) => (
            <Thumbnail key={thumbnail.src} href={href}>
              <img {...thumbnail} alt="" loading="lazy" />
            </Thumbnail>
          ))}
          {video && (
            <div style={{ width: video.width, height: video.height }}>
              <VideoTile
                label={props.videoLabel}
                src={video.src}
                poster={video.poster}
                picture={video.picture}
              />
            </div>
          )}
        </div>
        <p className="collection-description">{props.description}</p>
      </div>
    </article>
  )
}

/** Opens the same page as the title, so it is skipped by the keyboard and screen readers. */
function Thumbnail({ href, children }: { href?: string; children: ReactNode }) {
  return href === undefined ? (
    children
  ) : (
    <a href={href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
      {children}
    </a>
  )
}
