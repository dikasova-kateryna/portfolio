import { useEffect } from 'react'
import { useReveal } from './useReveal.ts'

/**
 * Sets the title and the description in the language of the page, and goes to the section from
 * the address, such as #birdies. The blocks below the screen appear on the way: useReveal.ts. Before that the page has the English ones from vite.pages.ts.
 */
export function usePageStart(title: string, description: string) {
  useReveal()

  useEffect(() => {
    document.title = title
    let meta = document.querySelector<HTMLMetaElement>('meta[name="description"]')
    if (!meta) {
      meta = document.createElement('meta')
      meta.name = 'description'
      document.head.append(meta)
    }
    meta.content = description
  }, [title, description])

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
    const again = () => active && scroll()
    void document.fonts.ready.then(again)
    document.fonts.addEventListener('loadingdone', again)
    events.forEach((name) => window.addEventListener(name, stop, { passive: true }))
    return () => {
      stop()
      document.fonts.removeEventListener('loadingdone', again)
      events.forEach((name) => window.removeEventListener(name, stop))
    }
  }, [])
}
