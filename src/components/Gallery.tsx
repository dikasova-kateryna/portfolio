import './Gallery.css'

export type GalleryProps = {
  images: string[]
  name: string
  /** Three larger pictures in a row, one below another on a phone. */
  large?: boolean
  /** Makes the whole row a link. */
  link?: { href: string; label: string }
}

/** A row of square pictures. */
export default function Gallery({ images, name, large, link }: GalleryProps) {
  const row = (
    <ul className={large ? 'gallery gallery-large' : 'gallery'}>
      {images.map((image, index) => (
        <li key={image}>
          <img src={image} alt={`${name} ${index + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )
  return link === undefined ? (
    row
  ) : (
    <a
      className="gallery-link"
      href={link.href}
      target="_blank"
      rel="noreferrer"
      aria-label={link.label}
    >
      {row}
    </a>
  )
}
