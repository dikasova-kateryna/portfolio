import type { FolderLook } from '../components/CollectionFolder.tsx'
import coffeeVideo from '../assets/graphics/coffee-video.mp4'
import lipstickVideo from '../assets/graphics/lipstick-video.mp4'
import { behance } from './homeContent.ts'

const files = import.meta.glob<string>('../assets/graphics/*.webp', {
  eager: true,
  import: 'default',
})
const picture = (name: string) => files[`../assets/graphics/${name}.webp`]

/** The height of the photos in the strip; the widths are in the list below. */
const height = 440

/**
 * The strip: jewelry-1, jewelry-2… and the same with "-small" for the closed folder, with their
 * widths and the three photos that look out of the folder, from Figma.
 */
const look = (name: string, widths: number[], peek: number[]): FolderLook => ({
  photos: widths.map((width, index) => ({
    src: picture(`${name}-${index + 1}`),
    small: picture(`${name}-${index + 1}-small`),
    width,
    height,
  })),
  peek,
})

export type CollectionKind = 'ai' | 'posters' | 'illustration' | 'photography'

/** The collections, in the same order as their texts in graphicsContent.ts. */
export const collections: (FolderLook & {
  kind: CollectionKind
  id?: string
  href?: string
})[] = [
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('jewelry', [440, 330, 440, 330, 440], [2, 3, 4]),
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('lipstick', [440, 330, 351, 330, 351], [2, 3, 4]),
    video: {
      src: lipstickVideo,
      poster: picture('lipstick-video'),
      picture: [0.6, 25],
      width: 351,
      height,
    },
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('coffee', [440, 330, 440], [0, 1, 2]),
    video: {
      src: coffeeVideo,
      poster: picture('coffee-video'),
      picture: [1, 15],
      width: 330,
      height,
    },
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('lora', [440, 330, 586, 587], [2, 1, 3]),
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('marionettes', [440, 330, 440, 330, 440, 330], [3, 4, 5]),
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('light', Array.from({ length: 7 }, () => 247.5), [4, 5, 6]),
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('retouching', [585, 587, 587], [2, 1, 0]),
  },
  {
    kind: 'posters',
    id: 'posters', // the home page links here
    ...look('posters', [660, 293, 293], [0, 1, 2]),
  },
  {
    kind: 'illustration',
    ...look('characters', [280, 440, 440, 440, 440, 440], [3, 4, 5]),
  },
  {
    kind: 'photography',
    href: behance.stillLife,
    ...look('still-life', Array.from({ length: 6 }, () => 330), [1, 4, 5]),
  },
]
