import type { ReactNode } from 'react'
import './Mockups.css'
import './PhoneMockup.css'

type PhoneMockupProps = {
  image: string
  caption?: string
  /** With an address the phone is a link that opens in a new tab. */
  href?: string
  /** Read out after the caption of a link. */
  newTab?: string
}

/** One phone with a screen of an app. */
export default function PhoneMockup({ image, caption, href, newTab }: PhoneMockupProps) {
  const content: ReactNode = (
    <>
      <span className="phone-mockup-device">
        <span className="phone">
          <img src={image} alt="" loading="lazy" />
        </span>
      </span>
      {caption}
    </>
  )

  return href === undefined ? (
    <div className="phone-mockup">{content}</div>
  ) : (
    <a
      className="phone-mockup"
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={`${caption}, ${newTab}`}
    >
      {content}
    </a>
  )
}

/** The same screen in the light and the dark theme. */
export function ThemesMockup(props: {
  light: string
  lightLabel: string
  dark: string
  darkLabel: string
}) {
  return (
    <div className="themes-mockup">
      <div>
        <PhoneMockup image={props.light} caption={props.lightLabel} />
      </div>
      <div>
        <PhoneMockup image={props.dark} caption={props.darkLabel} />
      </div>
    </div>
  )
}
