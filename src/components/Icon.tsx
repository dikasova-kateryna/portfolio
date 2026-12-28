import './Icon.css'

export type IconName =
  | 'arrow-right'
  | 'arrow-down'
  | 'arrow-up'
  | 'arrow-left'
  | 'arrow-up-right'
  | 'menu'
  | 'sun'
  | 'moon'

/** A decorative icon in the color of the text around it: 16px, menu 24px. */
export default function Icon({ name }: { name: IconName }) {
  return <span className={`icon icon-${name}`} aria-hidden="true" />
}
