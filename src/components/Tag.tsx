import type { ComponentPropsWithRef } from 'react'
import './Tag.css'

/** default: tools on cards; active: the selected filter; primary: a category; accent: a highlight, such as "New"; glass: on colored sections (Etykieta in Figma). */
export type TagVariant = 'default' | 'active' | 'primary' | 'accent' | 'glass'

type LabelProps = ComponentPropsWithRef<'span'> & {
  variant?: TagVariant
  /** One letter in a colored circle before the text, for glass tags. */
  icon?: string
  selected?: undefined
}
type FilterProps = ComponentPropsWithRef<'button'> & {
  variant?: undefined
  icon?: undefined
  /** Makes the tag a filter: a button that is on or off. */
  selected: boolean
}

export type TagProps = LabelProps | FilterProps

export default function Tag(props: TagProps) {
  if (props.selected === undefined) {
    const { variant = 'default', icon, selected: _, className, children, ...rest } = props
    return (
      <span {...rest} className={classes(variant, className)}>
        {icon && (
          <span className="tag-icon" aria-hidden="true">
            {icon}
          </span>
        )}
        {children}
      </span>
    )
  }

  const { variant: _, icon: __, selected, className, ...rest } = props
  return (
    <button
      type="button"
      {...rest}
      aria-pressed={selected}
      className={classes(selected ? 'active' : 'default', 'tag-filter', className)}
    />
  )
}

function classes(variant: TagVariant, ...others: (string | undefined)[]) {
  return ['tag', `tag-${variant}`, ...others].filter(Boolean).join(' ')
}
