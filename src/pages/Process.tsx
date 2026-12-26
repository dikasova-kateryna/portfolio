import Comparison from '../components/Comparison.tsx'
import ContactSection from '../components/ContactSection.tsx'
import Footer from '../components/Footer.tsx'
import LoopSteps from '../components/LoopSteps.tsx'
import Navigation from '../components/Navigation.tsx'
import PageHero from '../components/PageHero.tsx'
import ProcessStage from '../components/ProcessStage.tsx'
import ProcessSteps from '../components/ProcessSteps.tsx'
import SectionHeading from '../components/SectionHeading.tsx'
import SectionTitle from '../components/SectionTitle.tsx'
import SkillGroup from '../components/SkillGroup.tsx'
import Stats from '../components/Stats.tsx'
import { homeContent } from './homeContent.ts'
import { processContent } from './processContent.ts'
import { stageLooks } from './processImages.ts'
import { pageTitle } from './siteMeta.ts'
import { usePageStart } from './usePageStart.ts'
import { usePreferences } from './usePreferences.ts'
import './page.css'
import './Process.css'

const twoDigits = (index: number) => String(index + 1).padStart(2, '0')

export default function Process() {
  const preferences = usePreferences()
  const { lang } = preferences
  const t = processContent[lang]

  usePageStart(pageTitle(t.hero.title), t.hero.lead)

  return (
    <>
      <Navigation {...preferences} current="process" />
      <main>
        <PageHero {...t.hero} />

        <section className="section process-overview">
          <SectionHeading>{t.heading}</SectionHeading>
          <Stats items={t.stats} />
          <ProcessSteps steps={t.stages.map(({ title }) => ({ title }))} />
        </section>

        {t.stages.map(({ title, description, methods, stat }, index) => (
          <ProcessStage
            key={index}
            number={twoDigits(index)}
            title={title}
            description={description}
            methods={methods}
            stat={stat}
            {...stageLooks[index]}
          />
        ))}

        <section className="section process-ai">
          <SectionTitle {...t.ai} />
          <div className="process-skills">
            {t.skills.map((group, index) => (
              <SkillGroup key={index} number={twoDigits(index)} {...group} />
            ))}
          </div>
          <div className="process-part">
            <h3>{t.stagesWithAi}</h3>
            <ProcessSteps steps={t.stages.map(({ title, withAi }) => ({ title, ...withAi }))} />
          </div>
          <LoopSteps {...t.loop} />
          <div className="process-part">
            <h3>{t.faster}</h3>
            <Comparison {...t.comparison} />
          </div>
        </section>

        <ContactSection lang={lang} {...homeContent[lang].contact} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
