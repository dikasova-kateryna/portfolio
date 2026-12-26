import paintedEnSmall from '../assets/home/painted-en-560.webp'
import paintedEn from '../assets/home/painted-en.webp'
import paintedPlSmall from '../assets/home/painted-pl-560.webp'
import paintedPl from '../assets/home/painted-pl.webp'
import paintedUkSmall from '../assets/home/painted-uk-560.webp'
import paintedUk from '../assets/home/painted-uk.webp'
import type { Lang } from './LanguageSwitch.tsx'
import './PaintedWord.css'

const images: Record<Lang, { src: string; small: string }> = {
  en: { src: paintedEn, small: paintedEnSmall },
  pl: { src: paintedPl, small: paintedPlSmall },
  uk: { src: paintedUk, small: paintedUkSmall },
}

/** The hand-painted last word of the slogan. The place where it is used sets its width. */
export default function PaintedWord({ lang, alt }: { lang: Lang; alt: string }) {
  const { src, small } = images[lang]

  return (
    <span className={`painted-word painted-word-${lang}`}>
      {/* The sizes are the same in the preload link in vite.pages.ts. */}
      <img
        src={src}
        srcSet={`${small} 560w, ${src} 1100w`}
        sizes="(width < 768px) 270px, 540px"
        alt={alt}
        fetchPriority={alt === '' ? undefined : 'high'}
      />
    </span>
  )
}
