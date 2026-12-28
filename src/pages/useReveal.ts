import { useLayoutEffect } from 'react'
import '../styles/reveal.css'

/** The parts of the pages that appear one by one. A block inside another one is left out. */
const blocks = [
  '.section-heading',
  '.section-title',
  '.stats > li',
  '.gallery > li',
  '.video-tile',
  '.image-banner',
  '.work-tile',
  '.timeline-item',
  '.process-steps > li',
  '.contact > *',
  // Home and the projects
  '.project-content',
  '.project-mockup',
  '.slogan > p',
  '.slogan li',
  '.about-collage',
  '.about-content > *',
  // Experience
  '.problem-solution > *',
  '.experience-part > h4',
  '.experience-design-system',
  '.experience-themes > *',
  '.experience-edu > img',
  '.experience-phones > *',
  '.work-project > *',
  // Process
  '.stage-content',
  '.stage > img',
  '.skill-group',
  '.process-part > h3',
  '.loop > :is(h3, p)',
  '.loop-line',
  '.comparison > li',
  // Graphics
  '.graphics-filters',
  '.collection-content > :not(.collection-thumbnails)',
  '.collection-thumbnails > *',
  // About
  '.life-path > li',
  '.about-timeline .eyebrow',
  '.art-story > header',
  '.art-story h3',
  '.art-story li > div > *',
  '.about-skills header',
  '.language-list > li',
  '.skill-area',
].join(',')

/** Blocks that appear together wait for each other, but never longer than this many times. */
const maxOrder = 6

/**
 * Hides the blocks below the screen and shows each one when it gets there. What is visible at
 * the start does not move, so the page is not slower. The look is in reveal.css.
 */
export function useReveal() {
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    /** What has to reach the screen, and the blocks that then appear. */
    const waiting = new Map<Element, HTMLElement[]>()
    for (const block of document.querySelectorAll<HTMLElement>(`main :is(${blocks})`)) {
      if (block.parentElement!.closest(blocks)) continue
      const { top, height } = block.getBoundingClientRect()
      if (height > 0 && top < window.innerHeight) continue
      block.dataset.reveal = 'waiting'
      // A row that scrolls sideways appears whole, with the pictures outside of the screen.
      const trigger = block.closest('.collection-thumbnails') ?? block
      waiting.set(trigger, [...(waiting.get(trigger) ?? []), block])
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter(({ isIntersecting }) => isIntersecting)
          .flatMap(({ target }) => {
            observer.unobserve(target)
            return waiting.get(target) ?? []
          })
          .forEach((block, index) => {
            block.style.setProperty('--reveal-order', String(Math.min(index, maxOrder)))
            block.dataset.reveal = 'shown'
          })
      },
      { rootMargin: '0px 0px -5%' },
    )
    waiting.forEach((_, trigger) => observer.observe(trigger))

    const clean = (block: HTMLElement) => {
      delete block.dataset.reveal
      block.style.removeProperty('--reveal-order')
    }
    const onEnd = ({ animationName, target }: AnimationEvent) => {
      if (animationName === 'reveal') clean(target as HTMLElement)
    }
    document.addEventListener('animationend', onEnd)

    return () => {
      observer.disconnect()
      document.removeEventListener('animationend', onEnd)
      waiting.forEach((group) => group.forEach(clean))
    }
  }, [])
}
