import Stats from './Stats.tsx'
import type { Stat } from './Stats.tsx'
import Tag from './Tag.tsx'
import './Section.css'
import './ProcessStage.css'

export type ProcessStageProps = {
  number: string
  title: string
  description: string
  methods: string[]
  stat: Stat
  image: string
  background?: 'default' | 'sky' | 'peach'
}

/** One stage of the process: a large number, the methods, a result and a picture. */
export default function ProcessStage(props: ProcessStageProps) {
  return (
    <section className={`section stage stage-${props.background ?? 'default'}`}>
      <div className="stage-content">
        <p className="stage-number">{props.number}</p>
        <h3>{props.title}</h3>
        <p className="stage-description">{props.description}</p>
        <ul className="stage-methods">
          {props.methods.map((method) => (
            <li key={method}>
              <Tag variant="glass">{method}</Tag>
            </li>
          ))}
        </ul>
        <Stats items={[props.stat]} />
      </div>
      <img src={props.image} alt="" loading="lazy" />
    </section>
  )
}
