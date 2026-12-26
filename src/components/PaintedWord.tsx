import paintedEn from '../assets/home/painted-en.webp'
import paintedPl from '../assets/home/painted-pl.webp'
import paintedUk from '../assets/home/painted-uk.webp'
import type { Lang } from './LanguageSwitch.tsx'
import './PaintedWord.css'

const images: Record<Lang, string> = { en: paintedEn, pl: paintedPl, uk: paintedUk }

/** The hand-painted last word of the slogan. The place where it is used sets its width. */
export default function PaintedWord({ lang, alt }: { lang: Lang; alt: string }) {
  return (
    <span className={`painted-word painted-word-${lang}`}>
      <img src={images[lang]} alt={alt} />
    </span>
  )
}
