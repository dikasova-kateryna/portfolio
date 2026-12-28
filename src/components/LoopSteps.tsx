import type { CSSProperties } from 'react'
import { strokes } from './strokes.ts'
import './LoopSteps.css'

/**
 * Steps that repeat, in circles on a painted line. The section around it cuts the line off.
 * useReveal.ts starts the animation: the circles appear in turn while the line is painted.
 */
export default function LoopSteps(props: { title: string; steps: string[]; note: string }) {
  return (
    <div className="loop">
      <h3>{props.title}</h3>
      <div className="loop-line">
        <img {...strokes} sizes="134vw" alt="" loading="lazy" />
        <ol>
          {props.steps.map((step, index) => (
            <li key={index} style={{ '--order': index } as CSSProperties}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{step}</strong>
            </li>
          ))}
        </ol>
      </div>
      <p>{props.note}</p>
    </div>
  )
}
