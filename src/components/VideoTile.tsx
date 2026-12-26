import { useEffect, useId, useRef, useState } from 'react'
import './VideoTile.css'

export type VideoTileProps = {
  /** Without a title, for small videos, the badge is the name. */
  title?: string
  /** The word on the badge, such as "Video". */
  label: string
  src: string
  /** Shown until the video starts, and over its black frames. */
  poster: string
  /** The seconds at which the picture appears and goes black again. */
  picture?: [from: number, to: number]
}

/**
 * A silent video that plays by itself, again and again. It loads only when it is close to
 * the screen. Visitors who ask for less motion get the poster and the controls instead.
 */
export default function VideoTile({
  title,
  label,
  src,
  poster,
  picture: [from, to] = [0, Infinity],
}: VideoTileProps) {
  const titleId = useId()
  const video = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false)
  const [black, setBlack] = useState(true)
  const [still] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      { rootMargin: '300px' },
    )
    observer.observe(video.current!)
    return () => observer.disconnect()
  }, [])

  return (
    <figure className={still ? 'video-tile video-tile-still' : 'video-tile'}>
      <video
        ref={video}
        src={near ? src : undefined}
        poster={near ? poster : undefined}
        aria-labelledby={titleId}
        autoPlay={!still}
        controls={still}
        preload={still ? 'none' : 'auto'}
        muted
        loop
        playsInline
        onTimeUpdate={({ currentTarget: { currentTime } }) =>
          setBlack(currentTime < from || currentTime > to)
        }
      />
      {near && !still && <img src={poster} alt="" hidden={!black} />}
      <span className="video-tile-label" id={title === undefined ? titleId : undefined}>
        {label}
      </span>
      {title !== undefined && <figcaption id={titleId}>{title}</figcaption>}
    </figure>
  )
}
