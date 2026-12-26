import define from '../assets/process/define.webp'
import design from '../assets/process/design.webp'
import prototype from '../assets/process/prototype.webp'
import research from '../assets/process/research.webp'
import test from '../assets/process/test.webp'
import type { ProcessStageProps } from '../components/ProcessStage.tsx'

/** The picture and the background of each stage, in the same order as the texts. */
export const stageLooks: Required<Pick<ProcessStageProps, 'image' | 'background'>>[] = [
  { image: research, background: 'default' },
  { image: define, background: 'sky' },
  { image: design, background: 'default' },
  { image: prototype, background: 'peach' },
  { image: test, background: 'default' },
]
