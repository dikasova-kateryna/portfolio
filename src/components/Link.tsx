import type { ComponentPropsWithRef } from 'react'
import Icon from './Icon.tsx'
import './Link.css'

export type LinkProps = ComponentPropsWithRef<'a'> & { href: string }

/** A text link with an arrow that leads further, such as "View case study". */
export default function Link({ className, children, ...props }: LinkProps) {
  return (
    <a {...props} className={['link', className].filter(Boolean).join(' ')}>
      {children}
      <Icon name="arrow-up-right" />
    </a>
  )
}
