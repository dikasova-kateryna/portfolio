import { strokes } from './strokes.ts'
import './Section.css'
import './SloganBanner.css'

/** The slogan on blue, with a list of what I do. */
export default function SloganBanner(props: { slogan: string[]; skills: string[] }) {
  return (
    <section className="section slogan">
      <img {...strokes} sizes="134vw" alt="" loading="lazy" />
      <p>
        {props.slogan.map((word) => (
          <span key={word}>{word} </span>
        ))}
      </p>
      <ul>
        {props.skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}
