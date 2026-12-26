import './Icon.css'

export type IconName = 'arrow-right' | 'arrow-down' | 'arrow-up-right'

/** A decorative 16px icon in the color of the text around it. */
export default function Icon({ name }: { name: IconName }) {
  return <span className={`icon icon-${name}`} aria-hidden="true" />
}
