import { useId, useRef } from 'react'
import type { CSSProperties } from 'react'
import Folder, { FolderSlot, WithArrow } from './Folder.tsx'
import type { FolderPlace } from './Folder.tsx'
import WorkTile from './WorkTile.tsx'
import type { WorkTileProps } from './WorkTile.tsx'
import { useMedia } from './useMedia.ts'
import { useUnzip } from './useUnzip.ts'
import './Section.css'
import './WorksFolder.css'

export type WorksFolderTexts = {
  /** On the folder. */
  packed: string
  /** The action on the folder: for a mouse, from 1024px, and for a finger. */
  click: string
  tap: string
  /** Under the folder. */
  inside: string
  /** Under the works. */
  zip: string
}

const places: FolderPlace[] = ['left', 'middle', 'right']

/**
 * Three works packed in a folder. A click on the folder, or on the empty place around it,
 * sends them to their places on the page, and the folder is gone until the button under the
 * works packs them again. Visitors who ask for less motion get only the works.
 */
export default function WorksFolder({
  works,
  texts,
}: {
  works: WorkTileProps[]
  texts: WorksFolderTexts
}) {
  const id = useId()
  const folder = useRef<HTMLButtonElement>(null)
  const tiles = useRef<HTMLDivElement>(null)
  const byFolder = useRef(false)
  const wide = useMedia('(width >= 1024px)')
  const still = useMedia('(prefers-reduced-motion: reduce)')

  const { open, flying, toggle } = useUnzip(
    () => ({
      folder: folder.current!,
      items: [...tiles.current!.children] as HTMLElement[],
    }),
    // The folder is gone, so the keyboard goes on from the works.
    (isOpen) => {
      if (isOpen && byFolder.current)
        tiles.current!.querySelector('a')?.focus({ preventScroll: true })
    },
  )
  const unpacked = still || open || flying

  const unzip = () => {
    byFolder.current = document.activeElement === folder.current
    toggle()
  }
  const pack = () => {
    toggle()
    folder.current!.focus({ preventScroll: true })
    // On a phone the folder is far above the button.
    const { top, bottom } = folder.current!.getBoundingClientRect()
    if (top < 0 || bottom > window.innerHeight)
      folder.current!.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }

  const grid = (
    <div ref={tiles} id={id} className="works-tiles">
      {works.map((work) => (
        <WorkTile
          key={work.title}
          {...work}
          // Seen until the large picture is loaded.
          style={
            { '--tile-preview': `url(${work.imageSmall ?? work.image})` } as CSSProperties
          }
        />
      ))}
    </div>
  )
  if (still) return <div className="works-folder">{grid}</div>

  return (
    <div className="works-folder" data-open={open} data-unpacked={unpacked} data-flying={flying}>
      <div className="works-place">
        {/* The folder does the same for the keyboard. */}
        <FolderSlot hidden={open && !flying} leaving={open} onClick={unzip} />
        <div className="works-packed">
          <Folder
            ref={folder}
            aria-expanded={open}
            aria-controls={id}
            onClick={unzip}
            label={texts.packed}
            action={<WithArrow text={wide ? texts.click : texts.tap} arrow="arrow-down" />}
          >
            {works.map((work, index) => (
              <span
                key={work.title}
                className="folder-photo works-photo"
                data-place={places[index]}
                hidden={unpacked}
                aria-hidden="true"
              >
                <img src={work.imageSmall ?? work.image} alt="" loading="lazy" />
                <span>
                  <b>{work.title}</b>
                  <i>{work.category}</i>
                </span>
              </span>
            ))}
          </Folder>
          <p>{texts.inside}</p>
        </div>
        {grid}
      </div>
      <button
        type="button"
        className="works-zip"
        aria-expanded={open}
        aria-controls={id}
        onClick={pack}
      >
        <WithArrow text={texts.zip} arrow="arrow-up" />
      </button>
    </div>
  )
}
