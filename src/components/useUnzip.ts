import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'

const reducedMotion = '(prefers-reduced-motion: reduce)'

/** The folder and the items that fly out of it, in the same order as its .folder-photo. */
type Flight = { folder: HTMLElement; items: HTMLElement[] }

/**
 * Opens and closes a folder: Folder.tsx. The items fly between the folder and their places on
 * the page. Visitors who ask for less motion get them unpacked from the start.
 * @param prepare called when everything is on the page, just before the flight
 * @param onLanded called after the flight, with the state of the folder
 */
export function useUnzip(prepare: () => Flight, onLanded?: (open: boolean) => void) {
  const [open, setOpen] = useState(() => window.matchMedia(reducedMotion).matches)
  const [flying, setFlying] = useState(false)
  const flight = useRef<Animation[]>([])
  const target = useRef(open)

  useEffect(() => () => flight.current.forEach((animation) => animation.cancel()), [])

  const toggle = () => {
    const next = !target.current
    target.current = next

    if (window.matchMedia(reducedMotion).matches) {
      setOpen(next)
      return
    }
    // A click during the flight sends the items back from where they are.
    if (flight.current.length > 0) {
      setOpen(next)
      flight.current.forEach((animation) => animation.reverse())
      return
    }

    flushSync(() => {
      setOpen(next)
      setFlying(true)
    })
    const { folder, items } = prepare()
    flight.current = fly(folder, items)
    if (!next) flight.current.forEach((animation) => animation.reverse())

    Promise.all(flight.current.map(({ finished }) => finished)).then(
      () => {
        flushSync(() => setFlying(false))
        flight.current.forEach((animation) => animation.cancel())
        flight.current = []
        onLanded?.(target.current)
      },
      () => {}, // the page was left during the flight
    )
  }

  return { open, flying, toggle }
}

/**
 * Every item starts where it is in the folder, rises over it and falls to its place on the
 * page, one after another. All the flights end together, so they can also be played back.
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
  const area = folder.getBoundingClientRect()
  const packed = folder.querySelectorAll<HTMLElement>('.folder-photo')

  return items.map((item, index) => {
    const place = item.getBoundingClientRect()
    // offsetLeft and offsetTop are the middle of the item, see Folder.css.
    const { offsetLeft, offsetTop } = packed[index]
    const { rotate, width, borderTopLeftRadius } = getComputedStyle(packed[index])
    const scale = parseFloat(width) / place.width
    const x = area.left + offsetLeft - (place.left + place.width / 2)
    const y = area.top + offsetTop - (place.top + place.height / 2)
    const above = y - offsetTop + area.height * 0.15
    const small = {
      rotate,
      scale,
      borderRadius: `${parseFloat(borderTopLeftRadius) / scale}px`,
    }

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
