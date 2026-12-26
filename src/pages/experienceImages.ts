import art1 from '../assets/experience/art-1.webp'
import art2 from '../assets/experience/art-2.webp'
import art3 from '../assets/experience/art-3.webp'
import art4 from '../assets/experience/art-4.webp'
import birdies1 from '../assets/experience/birdies-1.webp'
import birdies2 from '../assets/experience/birdies-2.webp'
import birdies3 from '../assets/experience/birdies-3.webp'
import birdies4 from '../assets/experience/birdies-4.webp'
import video1 from '../assets/experience/birdies-video-1.mp4'
import poster1 from '../assets/experience/birdies-video-1.webp'
import video2 from '../assets/experience/birdies-video-2.mp4'
import poster2 from '../assets/experience/birdies-video-2.webp'
import video3 from '../assets/experience/birdies-video-3.mp4'
import poster3 from '../assets/experience/birdies-video-3.webp'
import video4 from '../assets/experience/birdies-video-4.mp4'
import poster4 from '../assets/experience/birdies-video-4.webp'
import video5 from '../assets/experience/birdies-video-5.mp4'
import poster5 from '../assets/experience/birdies-video-5.webp'
import eduRanking from '../assets/experience/eduosemka-ranking.webp'
import eduTest from '../assets/experience/eduosemka-test.webp'
import roweloLeft from '../assets/experience/rowelo-left.webp'
import roweloMain from '../assets/experience/rowelo-main.webp'
import roweloRight from '../assets/experience/rowelo-right.webp'
import woodies1 from '../assets/experience/woodies-1.webp'
import woodies2 from '../assets/experience/woodies-2.webp'
import woodies3 from '../assets/experience/woodies-3.webp'
import woodies4 from '../assets/experience/woodies-4.webp'

export const roweloPictures = { left: roweloLeft, right: roweloRight, main: roweloMain }
export const eduPictures = { screen: eduTest, left: eduTest, right: eduRanking }

export const birdiesGallery = [birdies1, birdies2, birdies3, birdies4]
export const woodiesGallery = [woodies1, woodies2, woodies3, woodies4]
export const artGallery = [art1, art2, art3, art4]

type Video = { src: string; poster: string; picture?: [from: number, to: number] }

/** In the same order as in Figma. The poster covers the black frames outside picture. */
export const birdiesVideos: Video[] = [
  { src: video1, poster: poster1 },
  { src: video2, poster: poster2, picture: [2.75, 52.3] },
  { src: video3, poster: poster3, picture: [3, 22.9] },
  { src: video4, poster: poster4, picture: [3.5, 33.6] },
  { src: video5, poster: poster5, picture: [2.25, 49.8] },
]
