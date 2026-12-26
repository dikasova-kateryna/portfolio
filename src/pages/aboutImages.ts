import type { ArtStoryProps } from '../components/ArtStory.tsx'
import type { LifePathPoint } from '../components/LifePath.tsx'
import digitalVideo from '../assets/about/digital-video.mp4'
import paintingVideo from '../assets/about/painting-video.mp4'
import schoolVideo from '../assets/about/school-video.mp4'

const files = import.meta.glob<string>('../assets/about/*.webp', {
  eager: true,
  import: 'default',
})
const picture = (name: string) => files[`../assets/about/${name}.webp`]
const pictures = (name: string, count: number) =>
  Array.from({ length: count }, (_, index) => picture(`${name}-${index + 1}`))

export const portrait = picture('portrait')

/** The points of the path, in the same order as their texts in aboutContent.ts. */
export const pathLooks: Pick<LifePathPoint, 'image' | 'links'>[] = pictures('path', 6).map(
  (image, index) => (index === 1 ? { image, links: firstProjects() } : { image }),
)

/** The names are the same in every language. */
function firstProjects() {
  return [
    { name: 'CaLose', href: 'https://www.behance.net/gallery/206958537/CaLose' },
    { name: 'MindFull', href: 'https://www.behance.net/gallery/206956795/MindFull' },
    {
      name: 'Cafe Carolina',
      href: 'https://www.behance.net/gallery/204659947/Cafe-Carolina',
    },
  ]
}

/** The steps of the story, in the same order as their texts. */
export const storyMedia: ArtStoryProps['media'] = [
  {
    video: { src: schoolVideo, poster: picture('school-video') },
    images: pictures('school', 3),
  },
  {
    video: { src: paintingVideo, poster: picture('painting-video') },
    images: pictures('painting', 1),
  },
  {
    video: { src: digitalVideo, poster: picture('digital-video') },
    images: pictures('digital', 1),
  },
]

/** Photos from the still life series, which is on Behance. */
export const outsidePhotos = pictures('outside', 3)
