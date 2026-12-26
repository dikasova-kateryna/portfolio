import large from '../assets/home/strokes.webp'
import small from '../assets/home/strokes-1000.webp'

/** The painted strokes. The browser takes the smaller file when it is enough. */
export const strokes = { src: large, srcSet: `${small} 1000w, ${large} 2000w` }
