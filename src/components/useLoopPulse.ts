import { useEffect, useRef } from 'react'

/**
 * Lights up the circles of LoopSteps.tsx one after another, again and again: data-pulse starts
 * one pulse of LoopSteps.css. The circles move only when the list is on the screen (data-moving).
 * The circle under the mouse, or with the keyboard focus, comes to the front (data-front) and
 * the pulse waits. A finger does not do that.
 */
export function useLoopPulse() {
  const list = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const ol = list.current!
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const circles = [...ol.children] as HTMLElement[]
    const tokens = getComputedStyle(ol)
    // The build may write 800ms as .8s.
    const token = (name: string) => {
      const value = tokens.getPropertyValue(name).trim()
      return parseFloat(value) * (/[\d.]s$/.test(value) ? 1000 : 1)
    }
    const step = token('--motion-loop-step')
    const pause = token('--motion-loop-pause')
    const start = token('--motion-loop-line')
    let next = 0
    let timer = 0
    let hovered: Element | null = null

    const showFront = () => {
      const front = hovered ?? ol.querySelector('li:focus-visible')
      circles.forEach((circle) => circle.toggleAttribute('data-front', circle === front))
    }
    const onPointer = ({ type, pointerType, target }: PointerEvent) => {
      if (pointerType === 'touch') return
      hovered = type === 'pointerover' ? (target as Element).closest('li') : null
      showFront()
    }

    const tick = () => {
      if (ol.querySelector('[data-front]')) {
        timer = window.setTimeout(tick, step)
        return
      }
      circles[next].dataset.pulse = ''
      next = (next + 1) % circles.length
      timer = window.setTimeout(tick, next === 0 ? step + pause : step)
    }

    const observer = new IntersectionObserver(([{ isIntersecting }]) => {
      window.clearTimeout(timer)
      ol.toggleAttribute('data-moving', isIntersecting)
      // The first pulse waits until the circles have appeared.
      if (isIntersecting) timer = window.setTimeout(tick, start)
    })
    observer.observe(ol)

    const onEnd = ({ animationName, target }: AnimationEvent) => {
      if (animationName === 'loop-pulse') delete (target as HTMLElement).closest('li')!.dataset.pulse
    }
    ol.addEventListener('animationend', onEnd)
    ol.addEventListener('pointerover', onPointer)
    ol.addEventListener('pointerleave', onPointer)
    ol.addEventListener('focusin', showFront)
    ol.addEventListener('focusout', showFront)

    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
      ol.removeEventListener('animationend', onEnd)
      ol.removeEventListener('pointerover', onPointer)
      ol.removeEventListener('pointerleave', onPointer)
      ol.removeEventListener('focusin', showFront)
      ol.removeEventListener('focusout', showFront)
      ol.removeAttribute('data-moving')
      circles.forEach((circle) => {
        delete circle.dataset.pulse
        delete circle.dataset.front
      })
    }
  }, [])

  return list
}
