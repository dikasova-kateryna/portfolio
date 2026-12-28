import type { ComponentPropsWithRef, ReactNode } from 'react'
import Icon from './Icon.tsx'
import type { IconName } from './Icon.tsx'
import './Folder.css'

/** Where an item looks out of the closed folder; the others are behind the front. */
export type FolderPlace = 'left' | 'middle' | 'right'

type FolderProps = Pick<
  ComponentPropsWithRef<'button'>,
  'ref' | 'onClick' | 'aria-expanded' | 'aria-controls'
> & {
  label: string
  action: ReactNode
  /** The packed items, each with the class folder-photo. */
  children: ReactNode
}

/** The blue folder with works inside, a button. The flight of the works is in useUnzip.ts. */
export default function Folder({ label, action, children, ...props }: FolderProps) {
  return (
    <button {...props} type="button" className="folder">
      <span className="folder-back" />
      {children}
      <span className="folder-front">
        <span className="folder-label">{label}</span>
        <span className="folder-action">{action}</span>
      </span>
    </button>
  )
}

/** The dashed place where the works land. The folder does the same for the keyboard. */
export function FolderSlot({
  leaving,
  children,
  ...props
}: Pick<ComponentPropsWithRef<'div'>, 'hidden' | 'onClick' | 'children'> & {
  /** Fades out. */
  leaving: boolean
}) {
  return (
    <div {...props} className="folder-slot" data-leaving={leaving}>
      <svg aria-hidden="true">
        <rect />
      </svg>
      {children}
    </div>
  )
}

/** The arrow never goes to a new line without the last word. */
export function WithArrow({ text, arrow }: { text: string; arrow: IconName }) {
  const lastWord = text.lastIndexOf(' ') + 1
  return (
    <>
      {text.slice(0, lastWord)}
      <span className="with-arrow">
        {text.slice(lastWord)}
        <Icon name={arrow} />
      </span>
    </>
  )
}
