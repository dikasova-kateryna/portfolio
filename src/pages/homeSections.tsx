import eduAnswer from '../assets/home/eduosemka-answer.webp'
import eduTasks from '../assets/home/eduosemka-tasks.webp'
import roweloFilters from '../assets/home/rowelo-filters.webp'
import roweloMap from '../assets/home/rowelo-map.webp'
import roweloScan from '../assets/home/rowelo-scan.webp'
import type { Lang } from '../components/LanguageSwitch.tsx'
import { LaptopMockup, PhonesMockup } from '../components/Mockups.tsx'
import { navigationLabels } from '../components/navigationItems.ts'
import ProjectBlock from '../components/ProjectBlock.tsx'
import { behance, homeContent } from './homeContent.ts'

// The two projects, used by the home page, the experience page and the styleguide.
// Each page can show other screens.

type RoweloPictures = { left: string; right: string; main: string }
type EduPictures = { screen: string; left: string; right: string }

const roweloHome = { left: roweloMap, right: roweloScan, main: roweloFilters }
const eduHome = { screen: eduTasks, left: eduAnswer, right: eduAnswer }

export function Rowelo({
  lang,
  pictures = roweloHome,
}: {
  lang: Lang
  pictures?: RoweloPictures
}) {
  return (
    <ProjectBlock
      layout="side"
      title="ROWELO"
      href={behance.rowelo}
      newTab={navigationLabels[lang].newTab}
      {...homeContent[lang].rowelo}
    >
      <PhonesMockup {...pictures} />
    </ProjectBlock>
  )
}

export function EduOsemka({
  lang,
  pictures = eduHome,
}: {
  lang: Lang
  pictures?: EduPictures
}) {
  return (
    <ProjectBlock
      layout="below"
      title="EduOsemka"
      href={behance.eduOsemka}
      newTab={navigationLabels[lang].newTab}
      {...homeContent[lang].eduOsemka}
    >
      <LaptopMockup {...pictures} />
    </ProjectBlock>
  )
}
