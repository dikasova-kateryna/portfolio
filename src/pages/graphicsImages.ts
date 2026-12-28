import type { CollectionLook } from '../components/Collection.tsx'
import coffeeVideo from '../assets/graphics/coffee-video.mp4'
import lipstickVideo from '../assets/graphics/lipstick-video.mp4'
import { behance } from './homeContent.ts'

const files = import.meta.glob<string>('../assets/graphics/*.webp', {
  eager: true,
  import: 'default',
})
const picture = (name: string) => files[`../assets/graphics/${name}.webp`]

type Size = [width: number, height: number]

/** The background and the small pictures: jewelry-wide, jewelry-tall, jewelry-1, jewelry-2… */
const look = (name: string, sizes: Size[]): CollectionLook => ({
  image: { wide: picture(`${name}-wide`), tall: picture(`${name}-tall`) },
  thumbnails: sizes.map(([width, height], index) => ({
    src: picture(`${name}-${index + 1}`),
    width,
    height,
  })),
})

// The formats of the small pictures in Figma.
const square: Size = [160, 160] // 1:1
const photo: Size = [165, 220] // 3:4
const product: Size = [176, 220] // 4:5
const poster: Size = [147, 220] // 2:3
const story: Size = [124, 220] // 9:16
const wide: Size = [293, 220] // 4:3
const cover: Size = [330, 220] // 3:2

const repeat = (size: Size, count: number) => Array.from({ length: count }, () => size)

export type CollectionKind = 'ai' | 'posters' | 'illustration' | 'photography'

/** The collections, in the same order as their texts in graphicsContent.ts. */
export const collections: (CollectionLook & {
  kind: CollectionKind
  id?: string
  href?: string
})[] = [
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('jewelry', repeat(photo, 5)),
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('lipstick', [product, product, product, photo, photo]),
    video: {
      src: lipstickVideo,
      poster: picture('lipstick-video'),
      picture: [0.6, 25],
      width: 165,
      height: 220,
    },
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('coffee', repeat(photo, 3)),
    video: {
      src: coffeeVideo,
      poster: picture('coffee-video'),
      picture: [1, 15],
      width: 165,
      height: 220,
    },
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('lora', [wide, photo, wide, photo]),
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('marionettes', repeat(photo, 6)),
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('light', repeat(story, 7)),
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('retouching', repeat(wide, 3)),
  },
  {
    kind: 'posters',
    id: 'posters', // the home page links here
    ...look('posters', [poster, poster, cover]),
  },
  {
    kind: 'illustration',
    ...look('characters', repeat(square, 6)),
  },
  {
    kind: 'photography',
    href: behance.stillLife,
    ...look('still-life', [poster, photo, poster, photo, photo, photo]),
  },
]
