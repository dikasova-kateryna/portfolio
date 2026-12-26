import type { ComponentPropsWithRef } from 'react'
import Icon from './Icon.tsx'
import type { IconName } from './Icon.tsx'
import './Button.css'

/**
 * primary: the main action; dark: a dark main action; outline: a secondary action;
 * accent: a single highlight; light: on colored sections (blue, orange);
 * cta: the CV download in the menu.
 */
export type ButtonVariant = 'primary' | 'dark' | 'outline' | 'accent' | 'light' | 'cta'

type OwnProps = {
  variant?: ButtonVariant
  /** small is meant for the menu bar. */
  size?: 'default' | 'small'
  /** arrow-down is meant for downloads. */
  icon?: IconName | 'none'
}

/** Renders a link when it gets an href, otherwise a button. */
export type ButtonProps = OwnProps &
  (
    | (ComponentPropsWithRef<'a'> & { href: string })
    | (ComponentPropsWithRef<'button'> & { href?: undefined })
  )

export default function Button({
  variant = 'primary',
  size = 'default',
  icon = 'arrow-right',
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = ['btn', `btn-${variant}`, size === 'small' && 'btn-small', className]
    .filter(Boolean)
    .join(' ')
  const content = (
    <>
      {children}
      {icon !== 'none' && <Icon name={icon} />}
    </>
  )

  return props.href === undefined ? (
    <button type="button" {...props} className={classes}>
      {content}
    </button>
  ) : (
    <a {...props} className={classes}>
      {content}
    </a>
  )
}
