import type { CollectionLook } from '../components/Collection.tsx'
import coffeeVideo from '../assets/graphics/coffee-video.mp4'
import lipstickVideo from '../assets/graphics/lipstick-video.mp4'
import { behance } from './homeContent.ts'

const files = import.meta.glob<string>('../assets/graphics/*.webp', {
  eager: true,
  import: 'default',
})
const picture = (name: string) => files[`../assets/graphics/${name}.webp`]

/** The big picture in every width that there is: characters-1280, characters-1920… */
const widePictures = (name: string) =>
  Object.entries(files)
    .flatMap(([path, src]) => {
      const width = path.match(new RegExp(`/${name}-(\\d{3,4})\\.webp$`))?.[1]
      return width === undefined ? [] : [{ src, width: Number(width) }]
    })
    .sort((a, b) => a.width - b.width)

/** The big picture and the small ones: jewelry-1280, jewelry-tall, jewelry-1, jewelry-2… */
const look = (name: string, sizes: [width: number, height: number][]): CollectionLook => ({
  image: { wide: widePictures(name), tall: picture(`${name}-tall`) },
  thumbnails: sizes.map(([width, height], index) => ({
    src: picture(`${name}-${index + 1}`),
    width,
    height,
  })),
})

const square: [number, number] = [160, 160]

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
    ...look('jewelry', [square, square, square, square]),
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('lipstick', [
      [176, 220],
      [176, 220],
      [176, 220],
    ]),
    video: {
      src: lipstickVideo,
      poster: picture('lipstick-video'),
      picture: [0.6, 25],
      width: 160,
      height: 220,
    },
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('coffee', [square, square]),
    video: {
      src: coffeeVideo,
      poster: picture('coffee-video'),
      picture: [1, 15],
      width: 160,
      height: 160,
    },
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('lora', [
      [293, 220],
      [165, 220],
    ]),
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('marionettes', [square, square, square, square]),
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('light', [
      [124, 220],
      [124, 220],
      [124, 220],
      [124, 220],
    ]),
  },
  {
    kind: 'ai',
    href: behance.aiContent,
    ...look('retouching', [square, square]),
  },
  {
    kind: 'posters',
    id: 'posters', // the home page links here
    ...look('posters', [
      [147, 220],
      [147, 220],
      [330, 220],
    ]),
  },
  {
    kind: 'illustration',
    ...look('characters', [square, square, square, square]),
  },
  {
    kind: 'photography',
    href: behance.stillLife,
    ...look('still-life', [
      [147, 220],
      [165, 220],
      [147, 220],
    ]),
  },
]
