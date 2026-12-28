import type { CSSProperties } from 'react'
import { strokes } from './strokes.ts'
import { useLoopPulse } from './useLoopPulse.ts'
import './LoopSteps.css'

/**
 * Steps that repeat, in circles on a painted line. The section around it cuts the line off.
 * useReveal.ts starts the animation: the circles appear in turn while the line is painted.
 * Then they float and light up in turn. The keyboard can reach them, like the mouse.
 */
export default function LoopSteps(props: { title: string; steps: string[]; note: string }) {
  const list = useLoopPulse()

  return (
    <div className="loop">
      <h3>{props.title}</h3>
      <div className="loop-line">
        <img {...strokes} sizes="134vw" alt="" loading="lazy" />
        <ol ref={list}>
          {props.steps.map((step, index) => (
            <li key={index} tabIndex={0} style={{ '--order': index } as CSSProperties}>
              <i className="loop-disc" aria-hidden="true">
                <i className="loop-shine" />
              </i>
              <div>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <strong>{step}</strong>
              </div>
            </li>
          ))}
        </ol>
      </div>
      <p>{props.note}</p>
    </div>
  )
}
