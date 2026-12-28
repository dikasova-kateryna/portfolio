import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import { flushSync } from 'react-dom'
import Icon from './Icon.tsx'
import type { IconName } from './Icon.tsx'
import Link from './Link.tsx'
import VideoTile from './VideoTile.tsx'
import type { VideoTileProps } from './VideoTile.tsx'
import { useMedia } from './useMedia.ts'
import './Section.css'
import './CollectionFolder.css'

export type FolderLook = {
  /** In the order of the strip, with the size there; small is for the closed folder. */
  photos: { src: string; small: string; width: number; height: number }[]
  /** The last one in the strip. */
  video?: Omit<VideoTileProps, 'title' | 'label'> & { width: number; height: number }
  /** Which photos look out of the closed folder: on the left, in the middle, on the right.
      In narrow windows always the last three. */
  peek: number[]
}

export type FolderTexts = {
  /** On the folder, over the action: when it is closed and when it is open. */
  packed: (count: number) => string
  unpacked: string
  zip: string
  /** In the empty place for the photos. */
  slotTitle: (count: number) => string
  /** For a mouse, from 1024px. */
  click: FolderHints
  /** For a finger, in narrower windows. */
  tap: FolderHints
}

type FolderHints = {
  /** The action on the closed folder. */
  unzip: string
  /** Under the title of the empty place. */
  slot: string
  /** Under the strip. */
  scroll: string
}

export type CollectionFolderProps = FolderLook & {
  /** For links to this collection from other pages. */
  id?: string
  eyebrow: string
  title: string
  description: string
  /** The name of the video, only read out. */
  videoLabel: string
  href?: string
  linkLabel: string
  /** Read out after the name of the link. */
  newTab: string
  texts: FolderTexts
}

const reducedMotion = '(prefers-reduced-motion: reduce)'

/**
 * A series of works packed in a folder. A click on the folder, or on the empty
 * place under it, sends the photos to a strip as wide as the window; another click packs them
 * again. Visitors who ask for less motion get the strip open from the start.
 */
export default function CollectionFolder(props: CollectionFolderProps) {
  const { photos, video, peek, href, title, texts } = props
  const [open, setOpen] = useState(() => window.matchMedia(reducedMotion).matches)
  const [flying, setFlying] = useState(false)
  const [scrolls, setScrolls] = useState(false)
  const folder = useRef<HTMLButtonElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const flight = useRef<Animation[]>([])
  const target = useRef(open)
  const wide = useMedia('(width >= 1024px)')
  const hints = wide ? texts.click : texts.tap

  const items = video ? [...photos, { ...video, small: video.poster }] : photos
  const looksOut = wide ? peek : [3, 2, 1].map((fromEnd) => items.length - fromEnd)
  const width = items.reduce((sum, item) => sum + item.width, 0)
  const height = items[0].height
  const unpacked = open || flying

  // The hint and the focus are only for a strip that does not fit in the window.
  useEffect(() => {
    if (!unpacked) return
    const element = strip.current!
    const observer = new ResizeObserver(() =>
      setScrolls(element.scrollWidth > element.clientWidth + 1),
    )
    observer.observe(element)
    return () => observer.disconnect()
  }, [unpacked, flying])

  useEffect(() => () => flight.current.forEach((animation) => animation.cancel()), [])

  const toggle = () => {
    const next = !target.current
    target.current = next

    if (window.matchMedia(reducedMotion).matches) {
      setOpen(next)
      return
    }
    // A click during the flight sends the photos back from where they are.
    if (flight.current.length > 0) {
      setOpen(next)
      flight.current.forEach((animation) => animation.reverse())
      return
    }

    const scrolled = strip.current?.scrollLeft ?? 0
    flushSync(() => {
      setOpen(next)
      setFlying(true)
    })
    const track = strip.current!.firstElementChild as HTMLElement
    track.style.translate = `${-scrolled}px`
    flight.current = fly(folder.current!, [...track.children] as HTMLElement[])
    if (!next) flight.current.forEach((animation) => animation.reverse())

    Promise.all(flight.current.map(({ finished }) => finished)).then(
      () => {
        flushSync(() => setFlying(false))
        flight.current.forEach((animation) => animation.cancel())
        flight.current = []
        track.style.translate = ''
        if (target.current && strip.current) strip.current.scrollLeft = scrolled
      },
      () => {}, // the page was left during the flight
    )
  }

  const style = { '--strip-ratio': width / height } as CSSProperties
  // The narrowest strip, of the posters, always fits in the window.
  const fits = width <= 1280

  return (
    <article
      className={fits ? 'collection-folder collection-folder-fits' : 'collection-folder'}
      id={props.id}
      style={style}
      // The large photos are ready before the click; a finger may only be scrolling the page.
      onPointerEnter={({ pointerType }) => {
        if (pointerType === 'mouse') photos.forEach(({ src }) => (new Image().src = src))
      }}
    >
      <div className="section folder-head">
        <div className="folder-text">
          <p className="eyebrow">{props.eyebrow}</p>
          <h2>{title}</h2>
          <p className="folder-description">{props.description}</p>
          {href !== undefined && (
            <Link
              variant="nav"
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`${props.linkLabel}: ${title}, ${props.newTab}`}
            >
              {props.linkLabel}
              <Icon name="arrow-right" />
            </Link>
          )}
        </div>
        <button
          ref={folder}
          type="button"
          className="folder"
          aria-expanded={open}
          aria-controls={unpacked ? stripId(title) : undefined}
          onClick={toggle}
        >
          <span className="folder-back" />
          {/* All of them, also behind the front: the flight starts from their places. */}
          {items.map((item, index) => (
            <img
              key={index}
              className="folder-photo"
              data-place={['left', 'middle', 'right'][looksOut.indexOf(index)]}
              src={item.small}
              alt=""
              loading="lazy"
              hidden={unpacked}
              style={{ aspectRatio: `${item.width} / ${item.height}` }}
            />
          ))}
          <span className="folder-front">
            <span className="folder-label">
              {open ? texts.unpacked : texts.packed(items.length)}
            </span>
            <span className="folder-action">
              {open
                ? withArrow(texts.zip, 'arrow-up')
                : withArrow(hints.unzip, 'arrow-down')}
            </span>
          </span>
        </button>
      </div>

      <div className="folder-place">
        {/* The folder does the same for the keyboard. */}
        <div className="folder-slot" hidden={open && !flying} data-leaving={open} onClick={toggle}>
          <svg aria-hidden="true">
            <rect />
          </svg>
          <p className="folder-slot-title">
            {withArrow(texts.slotTitle(items.length), 'arrow-up-right')}
          </p>
          <p>{hints.slot}</p>
        </div>
        {unpacked && (
          <div
            ref={strip}
            id={stripId(title)}
            className={flying ? 'folder-strip folder-strip-flying' : 'folder-strip'}
            role="group"
            aria-label={title}
            tabIndex={scrolls && !flying ? 0 : undefined}
            data-scrolls={scrolls}
            onPointerDown={flying ? undefined : drag}
          >
            <div className="folder-track">
              {photos.map((photo, index) => (
                <img
                  key={index}
                  src={photo.src}
                  alt=""
                  draggable={false}
                  style={{
                    aspectRatio: `${photo.width} / ${photo.height}`,
                    backgroundImage: `url(${photo.small})`,
                  }}
                />
              ))}
              {video && (
                <div style={{ aspectRatio: `${video.width} / ${video.height}` }}>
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
        )}
      </div>

      <p className="section folder-hint" data-shown={open && !flying && scrolls && !fits}>
        <Icon name="arrow-left" />
        {hints.scroll}
        <Icon name="arrow-right" />
      </p>
    </article>
  )
}

const stripId = (title: string) => `strip-${title.replace(/[^\p{L}\d]+/gu, '-').toLowerCase()}`

/** The arrow never goes to a new line without the last word. */
function withArrow(text: string, arrow: IconName) {
  const lastWord = text.lastIndexOf(' ') + 1
  return (
    <>
      {text.slice(0, lastWord)}
      <span>
        {text.slice(lastWord)}
        <Icon name={arrow} />
      </span>
    </>
  )
}

/**
 * Every photo starts where it is in the folder, rises over it and falls to its place in the
 * strip, one after another. All the flights end together, so they can also be played back.
 */
function fly(folder: HTMLElement, items: HTMLElement[]) {
  const tokens = getComputedStyle(folder)
  // The build may write 600ms as .6s.
  const token = (name: string) => {
    const value = tokens.getPropertyValue(name).trim()
    return parseFloat(value) * (/[\d.]s$/.test(value) ? 1000 : 1)
  }
  const duration = token('--motion-folder-duration')
  const step = token('--motion-folder-delay')
  const radius = token('--radius-md')
  const area = folder.getBoundingClientRect()
  const packed = folder.querySelectorAll<HTMLElement>('.folder-photo')

  return items.map((item, index) => {
    const place = item.getBoundingClientRect()
    // offsetLeft and offsetTop are the middle of the photo, see CollectionFolder.css.
    const { offsetLeft, offsetTop, offsetHeight } = packed[index]
    const { rotate } = getComputedStyle(packed[index])
    const scale = offsetHeight / place.height
    const x = area.left + offsetLeft - (place.left + place.width / 2)
    const y = area.top + offsetTop - (place.top + place.height / 2)
    const above = y - offsetTop + area.height * 0.15
    const small = { rotate, scale, borderRadius: `${radius / scale}px` }

    return item.animate(
      [
        { ...small, translate: `${x}px ${y}px`, easing: 'ease-out' },
        {
          ...small,
          offset: 0.35,
          translate: `${x}px ${above}px`,
          easing: 'cubic-bezier(0.45, 0, 0.2, 1)',
        },
        { rotate: '0deg', scale: 1, borderRadius: '0px', translate: '0px 0px' },
      ],
      {
        duration,
        delay: index * step,
        endDelay: (items.length - 1 - index) * step,
        fill: 'both',
      },
    )
  })
}

/** Moves the strip with a mouse; fingers and pens scroll it by themselves. */
function drag(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== 'mouse' || event.button !== 0) return
  const strip = event.currentTarget
  const start = event.clientX + strip.scrollLeft

  const move = ({ clientX }: globalThis.PointerEvent) => {
    strip.dataset.dragging = ''
    strip.scrollLeft = start - clientX
  }
  const stop = () => {
    delete strip.dataset.dragging
    window.removeEventListener('pointermove', move)
    window.removeEventListener('pointerup', stop)
    window.removeEventListener('pointercancel', stop)
  }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', stop)
  window.addEventListener('pointercancel', stop)
}
