import { useEffect, useRef, useState } from 'react'
import type { CSSProperties, PointerEvent } from 'react'
import Folder, { FolderSlot, WithArrow } from './Folder.tsx'
import Icon from './Icon.tsx'
import Link from './Link.tsx'
import VideoTile from './VideoTile.tsx'
import type { VideoTileProps } from './VideoTile.tsx'
import { useMedia } from './useMedia.ts'
import { useUnzip } from './useUnzip.ts'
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

/**
 * A series of works packed in a folder. A click on the folder, or on the empty
 * place under it, sends the photos to a strip as wide as the window; another click packs them
 * again. Visitors who ask for less motion get the strip open from the start.
 */
export default function CollectionFolder(props: CollectionFolderProps) {
  const { photos, video, peek, href, title, texts } = props
  const [scrolls, setScrolls] = useState(false)
  const folder = useRef<HTMLButtonElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const scrolled = useRef(0)
  const wide = useMedia('(width >= 1024px)')
  const hints = wide ? texts.click : texts.tap

  const { open, flying, toggle } = useUnzip(
    () => {
      // Flying photos can leave the strip, so it cannot be scrolled then.
      const track = strip.current!.firstElementChild as HTMLElement
      track.style.translate = `${-scrolled.current}px`
      return { folder: folder.current!, items: [...track.children] as HTMLElement[] }
    },
    (isOpen) => {
      if (!isOpen) return
      const element = strip.current!
      ;(element.firstElementChild as HTMLElement).style.translate = ''
      element.scrollLeft = scrolled.current
    },
  )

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

  const onClick = () => {
    if (!flying) scrolled.current = strip.current?.scrollLeft ?? 0
    toggle()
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
        <Folder
          ref={folder}
          aria-expanded={open}
          aria-controls={unpacked ? stripId(title) : undefined}
          onClick={onClick}
          label={open ? texts.unpacked : texts.packed(items.length)}
          action={
            open ? (
              <WithArrow text={texts.zip} arrow="arrow-up" />
            ) : (
              <WithArrow text={hints.unzip} arrow="arrow-down" />
            )
          }
        >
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
        </Folder>
      </div>

      <div className="folder-place">
        <FolderSlot hidden={open && !flying} leaving={open} onClick={onClick}>
          <p className="folder-slot-title">
            <WithArrow text={texts.slotTitle(items.length)} arrow="arrow-up-right" />
          </p>
          <p>{hints.slot}</p>
        </FolderSlot>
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
