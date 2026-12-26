import type { ComponentPropsWithRef } from 'react'
import Icon from './Icon.tsx'
import './Link.css'

export type LinkProps = ComponentPropsWithRef<'a'> & {
  href: string
  /**
   * arrow: leads further, such as "View case study";
   * nav: in the menu, marked with aria-current="page" when active; text: underlined, no arrow.
   */
  variant?: 'arrow' | 'nav' | 'text'
}

/** A text link. */
export default function Link({
  variant = 'arrow',
  className,
  children,
  ...props
}: LinkProps) {
  const classes = ['link', `link-${variant}`, className].filter(Boolean).join(' ')

  return (
    <a {...props} className={classes}>
      {children}
      {variant === 'arrow' && <Icon name="arrow-up-right" />}
    </a>
  )
}
