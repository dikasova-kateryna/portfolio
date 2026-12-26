import './Section.css'
import './ImageBanner.css'

/** A project shown as one wide picture, with white text over a dark gradient. */
export default function ImageBanner(props: {
  image: string
  eyebrow: string
  title: string
  description: string
  /** With an address the whole banner is a link. */
  href?: string
}) {
  return (
    <article className="image-banner">
      <img src={props.image} alt="" loading="lazy" />
      <div>
        <p className="eyebrow">{props.eyebrow}</p>
        <h3>
          {props.href === undefined ? props.title : <a href={props.href}>{props.title}</a>}
        </h3>
        <p>{props.description}</p>
      </div>
    </article>
  )
}
