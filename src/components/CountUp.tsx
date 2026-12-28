import { useLayoutEffect, useRef, useState } from 'react'
import './CountUp.css'

/** How long the numbers run, in milliseconds. */
const duration = 1000

/** The distance from the bottom of the screen where a number starts, as in useReveal.ts. */
const margin = 0.05

/**
 * A number in <strong> that runs up to its value when it reaches the screen. The text is always
 * the real value, so its place does not change; CountUp.css paints the running number over it.
 * The look comes from the styles of the block around it. Visitors who ask for less motion
 * always see the value.
 */
export default function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLElement>(null)
  const [progress, setProgress] = useState(1)

  useLayoutEffect(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let frame = 0
    const run = () => {
      setProgress(0)
      let start: number | undefined
      const step = (now: number) => {
        if (start === undefined) {
          // A block that waits for its neighbours (reveal.css) counts when it appears.
          const block = element.closest('[data-reveal="shown"]')
          start = now + (block ? parseFloat(getComputedStyle(block).animationDelay) * 1000 : 0)
        }
        const time = Math.min(Math.max((now - start) / duration, 0), 1)
        setProgress(1 - (1 - time) ** 3)
        if (time < 1) frame = requestAnimationFrame(step)
      }
      frame = requestAnimationFrame(step)
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        run()
      },
      { rootMargin: `0px 0px -${margin * 100}%` },
    )
    // What is on the screen at the start runs at once, so that the value does not flash.
    const { top, bottom } = element.getBoundingClientRect()
    if (bottom > 0 && top < window.innerHeight * (1 - margin)) run()
    else observer.observe(element)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      setProgress(1)
    }
  }, [])

  return (
    <strong ref={ref} data-count={progress === 1 ? undefined : textAt(value, progress)}>
      {value}
    </strong>
  )
}

/**
 * "20+" goes from "10+" to "20+": the same number of digits all the time, so that "+", "×", "%"
 * and "h" stay in place. "2D" is a name, not a number, so it does not change.
 */
function textAt(value: string, progress: number) {
  return value.replace(/\d+(?![\dA-Z])/g, (digits) => {
    const from = digits.length === 1 ? 0 : 10 ** (digits.length - 1)
    return String(Math.round(from + (Number(digits) - from) * progress))
  })
}
