import Comparison from '../components/Comparison.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import LoopSteps from '../components/LoopSteps.tsx'
import ProcessStage from '../components/ProcessStage.tsx'
import ProcessSteps from '../components/ProcessSteps.tsx'
import SectionTitle from '../components/SectionTitle.tsx'
import SkillGroup from '../components/SkillGroup.tsx'
import { processContent } from '../pages/processContent.ts'
import { stageLooks } from '../pages/processImages.ts'
import Preview from './Preview.tsx'

const copy = {
  en: {
    title: 'Sections of the process page',
    stage: 'A stage of the process on a light, blue or peach background',
    steps: 'Five steps, only the names',
    detailed: 'Five steps with descriptions and tools',
    sectionTitle: 'With a description',
    skills: 'A group of skills with the tools',
    loop: 'Steps that repeat, on a painted line',
    comparison: 'How much less there is after a change',
  },
  pl: {
    title: 'Sekcje strony Mój proces',
    stage: 'Etap procesu na jasnym, niebieskim lub brzoskwiniowym tle',
    steps: 'Pięć etapów, same nazwy',
    detailed: 'Pięć etapów z opisami i narzędziami',
    sectionTitle: 'Z opisem',
    skills: 'Grupa umiejętności z narzędziami',
    loop: 'Powtarzające się kroki na malowanej linii',
    comparison: 'O ile mniej jest po zmianie',
  },
  uk: {
    title: 'Секції сторінки «Мій процес»',
    stage: 'Етап процесу на світлому, блакитному або персиковому тлі',
    steps: 'П’ять етапів, лише назви',
    detailed: 'П’ять етапів з описами та інструментами',
    sectionTitle: 'З описом',
    skills: 'Група навичок з інструментами',
    loop: 'Кроки, що повторюються, на мальованій лінії',
    comparison: 'Наскільки менше стало після зміни',
  },
}

export default function ProcessSections({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const page = processContent[lang]

  return (
    <div>
      <h3 className="sg-title">{t.title}</h3>
      <Preview name="ProcessStage" note={t.stage} wide>
        {[0, 1, 3].map((index) => {
          const { title, description, methods, stat } = page.stages[index]
          return (
            <ProcessStage
              key={index}
              number={`0${index + 1}`}
              title={title}
              description={description}
              methods={methods}
              stat={stat}
              {...stageLooks[index]}
            />
          )
        })}
      </Preview>
      <Preview name="ProcessSteps" note={t.steps}>
        <ProcessSteps steps={page.stages.map(({ title }) => ({ title }))} />
      </Preview>
      <Preview name="ProcessSteps" note={t.detailed}>
        <ProcessSteps steps={page.stages.map(({ title, withAi }) => ({ title, ...withAi }))} />
      </Preview>
      <Preview name="SectionTitle" note={t.sectionTitle}>
        <SectionTitle {...page.ai} />
      </Preview>
      <Preview name="SkillGroup" note={t.skills}>
        <div className="sg-cards-medium">
          {page.skills.map((group, index) => (
            <SkillGroup key={index} number={`0${index + 1}`} {...group} />
          ))}
        </div>
      </Preview>
      <Preview name="LoopSteps" note={t.loop} wide>
        <div className="section sg-sky">
          <LoopSteps {...page.loop} />
        </div>
      </Preview>
      <Preview name="Comparison" note={t.comparison} wide>
        <div className="section sg-sky">
          <Comparison {...page.comparison} />
        </div>
      </Preview>
    </div>
  )
}
