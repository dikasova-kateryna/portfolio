import aiContent from '../assets/home/ai-visual-content.webp'
import chasingWavesSmall from '../assets/home/chasing-waves-720.webp'
import chasingWaves from '../assets/home/chasing-waves.webp'
import stillLifeSmall from '../assets/home/still-life-720.webp'
import stillLife from '../assets/home/still-life.webp'
import type { Lang } from '../components/LanguageSwitch.tsx'
import { navigationLabels } from '../components/navigationItems.ts'
import WorksFolder from '../components/WorksFolder.tsx'
import { behance, homeContent, workPages } from './homeContent.ts'

/** The three works of "Beyond UI", used by the home page and the styleguide. */
export default function Works({ lang }: { lang: Lang }) {
  const t = homeContent[lang]
  const { newTab } = navigationLabels[lang]
  return (
    <WorksFolder
      texts={t.worksFolder}
      works={[
        {
          image: chasingWaves,
          imageSmall: chasingWavesSmall,
          href: workPages.chasingWaves,
          ...t.chasingWaves,
        },
        { image: aiContent, href: behance.aiContent, newTab, ...t.aiContent },
        {
          image: stillLife,
          imageSmall: stillLifeSmall,
          href: behance.stillLife,
          newTab,
          ...t.stillLife,
        },
      ]}
    />
  )
}
