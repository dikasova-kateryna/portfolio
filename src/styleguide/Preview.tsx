import type { ReactNode } from 'react'

/** A component with its name and a note. A wide one takes the whole width of the window. */
export default function Preview(props: {
  name: string
  note: string
  wide?: boolean
  children: ReactNode
}) {
  return (
    <div className="sg-component">
      <p>
        <code>{props.name}</code> <small>{props.note}</small>
      </p>
      <div className={props.wide ? 'sg-wide' : 'sg-preview'}>{props.children}</div>
    </div>
  )
}
