import { strokes } from './strokes.ts'
import VideoTile from './VideoTile.tsx'
import './Section.css'
import './ArtStory.css'

export type ArtStoryProps = {
  eyebrow: string
  /** Each item is a separate line. */
  title: string[]
  lead: string
  /** The word on the videos, such as "Video". */
  videoLabel: string
  /** Three steps, in the order of time. */
  steps: { title: string; videoTitle: string; note?: string }[]
  /** The pictures and the video of each step. */
  media: { video: { src: string; poster: string }; images: string[] }[]
}

/** How it all started: three numbered steps with photos and videos on a painted line. */
export default function ArtStory(props: ArtStoryProps) {
  return (
    <section className="section art-story">
      <img
        className="art-story-strokes"
        {...strokes}
        sizes="(width < 768px) 231vw, 134vw"
        alt=""
        loading="lazy"
      />
      <header>
        <p className="eyebrow">{props.eyebrow}</p>
        <h2>
          {props.title.map((line) => (
            <span key={line}>{line} </span>
          ))}
        </h2>
        <p>{props.lead}</p>
      </header>
      <ol>
        {props.steps.map(({ title, videoTitle, note }, index) => {
          const { video, images } = props.media[index]
          return (
            <li key={title}>
              <h3>
                <span>{`0${index + 1}`}</span> {title}
              </h3>
              <div>
                <VideoTile title={videoTitle} label={props.videoLabel} {...video} />
                {images.map((image, imageIndex) => (
                  <img
                    key={image}
                    src={image}
                    alt={`${title} ${imageIndex + 1}`}
                    loading="lazy"
                  />
                ))}
              </div>
              {note !== undefined && <p className="art-note">{note}</p>}
            </li>
          )
        })}
      </ol>
    </section>
  )
}
