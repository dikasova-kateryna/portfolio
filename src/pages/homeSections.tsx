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

// The two projects with their pictures, used by the home page and the styleguide.

export function Rowelo({ lang }: { lang: Lang }) {
  return (
    <ProjectBlock
      layout="side"
      title="ROWELO"
      href={behance.rowelo}
      newTab={navigationLabels[lang].newTab}
      {...homeContent[lang].rowelo}
    >
      <PhonesMockup left={roweloMap} right={roweloScan} main={roweloFilters} />
    </ProjectBlock>
  )
}

export function EduOsemka({ lang }: { lang: Lang }) {
  return (
    <ProjectBlock
      layout="below"
      title="EduOsemka"
      newTab={navigationLabels[lang].newTab}
      {...homeContent[lang].eduOsemka}
    >
      <LaptopMockup screen={eduTasks} left={eduAnswer} right={eduAnswer} />
    </ProjectBlock>
  )
}
