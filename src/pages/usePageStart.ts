import { useEffect } from 'react'

/** Sets the title of the page and goes to the section from the address, such as #birdies. */
export function usePageStart(title: string) {
  useEffect(() => {
    document.title = title
  }, [title])

  // The browser looks for the section before the page is ready, so it has to be done here.
  // The fonts can change the height of the page, so it is repeated when they are loaded,
  // unless the visitor has already moved.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (!id) return

    const scroll = () =>
      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    let active = true
    const stop = () => {
      active = false
    }
    const events = ['wheel', 'touchstart', 'keydown', 'pointerdown']

    scroll()
    void document.fonts.ready.then(() => active && scroll())
    events.forEach((name) => window.addEventListener(name, stop, { passive: true }))
    return () => {
      stop()
      events.forEach((name) => window.removeEventListener(name, stop))
    }
  }, [])
}
