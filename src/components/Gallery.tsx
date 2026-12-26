import './Gallery.css'

/** A row of square pictures. */
export default function Gallery({ images, name }: { images: string[]; name: string }) {
  return (
    <ul className="gallery">
      {images.map((image, index) => (
        <li key={image}>
          <img src={image} alt={`${name} ${index + 1}`} loading="lazy" />
        </li>
      ))}
    </ul>
  )
}
