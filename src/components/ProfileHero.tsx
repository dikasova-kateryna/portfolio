import Stats from './Stats.tsx'
import type { Stat } from './Stats.tsx'
import './Section.css'
import './ProfileHero.css'

export type ProfileHeroProps = {
  eyebrow: string
  /** Each item is a separate line. */
  title: string[]
  lead: string
  stats: Stat[]
  photo: string
}

/** The top of the page about the author: a greeting next to a large photo. */
export default function ProfileHero(props: ProfileHeroProps) {
  return (
    <section className="section profile-hero">
      <div className="profile-photo">
        <img src={props.photo} alt="Kateryna Dikasova" />
      </div>
      <div className="profile-title">
        <p className="eyebrow">{props.eyebrow}</p>
        <h1>
          {props.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h1>
      </div>
      <div className="profile-text">
        <p>{props.lead}</p>
        <Stats items={props.stats} />
      </div>
    </section>
  )
}
