import { strokes } from './strokes.ts'
import './LoopSteps.css'

/** Steps that repeat, in circles on a painted line. The section around it cuts the line off. */
export default function LoopSteps(props: { title: string; steps: string[]; note: string }) {
  return (
    <div className="loop">
      <h3>{props.title}</h3>
      <div className="loop-line">
        <img {...strokes} sizes="134vw" alt="" loading="lazy" />
        <ol>
          {props.steps.map((step, index) => (
            <li key={step}>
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
