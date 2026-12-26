import type { ComponentPropsWithRef } from 'react'
import './Button.css'

/**
 * primary: the main action; dark: the CV download in the menu; outline: a secondary action;
 * accent: a single highlight; light: on colored sections (blue, orange).
 */
export type ButtonVariant = 'primary' | 'dark' | 'outline' | 'accent' | 'light'

type OwnProps = {
  variant?: ButtonVariant
  /** arrow-down is meant for downloads. */
  icon?: 'arrow-right' | 'arrow-down' | 'none'
}

/** Renders a link when it gets an href, otherwise a button. */
export type ButtonProps = OwnProps &
  (
    | (ComponentPropsWithRef<'a'> & { href: string })
    | (ComponentPropsWithRef<'button'> & { href?: undefined })
  )

export default function Button({
  variant = 'primary',
  icon = 'arrow-right',
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = ['btn', `btn-${variant}`, className].filter(Boolean).join(' ')
  const content = (
    <>
      {children}
      {icon !== 'none' && (
        <span className={`btn-icon btn-icon-${icon}`} aria-hidden="true" />
      )}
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
