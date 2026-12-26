import aiContent from '../assets/home/ai-visual-content.webp'
import birdies from '../assets/home/birdies.webp'
import chasingWavesSmall from '../assets/home/chasing-waves-720.webp'
import chasingWaves from '../assets/home/chasing-waves.webp'
import stillLifeSmall from '../assets/home/still-life-720.webp'
import stillLife from '../assets/home/still-life.webp'
import AboutSection from '../components/AboutSection.tsx'
import ContactSection from '../components/ContactSection.tsx'
import Footer from '../components/Footer.tsx'
import Hero from '../components/Hero.tsx'
import ImageBanner from '../components/ImageBanner.tsx'
import Navigation from '../components/Navigation.tsx'
import { navigationLabels } from '../components/navigationItems.ts'
import SectionHeading from '../components/SectionHeading.tsx'
import SloganBanner from '../components/SloganBanner.tsx'
import WorkTile from '../components/WorkTile.tsx'
import { behance, homeContent, workPages } from './homeContent.ts'
import { EduOsemka, Rowelo } from './homeSections.tsx'
import { role, siteName } from './siteMeta.ts'
import { usePageStart } from './usePageStart.ts'
import { usePreferences } from './usePreferences.ts'
import './page.css'
import './Home.css'

export default function Home() {
  const preferences = usePreferences()
  const { lang } = preferences
  const t = homeContent[lang]
  const { newTab } = navigationLabels[lang]

  usePageStart(`${siteName} · ${role}`, t.about.description)

  return (
    <>
      <Navigation {...preferences} current="home" />
      <main>
        <Hero
          lang={lang}
          name={siteName}
          role={role}
          projectsHref="#projekty"
          {...t.hero}
        />
        <section id="projekty">
          <div className="section home-heading">
            <SectionHeading>{t.selectedWork}</SectionHeading>
          </div>
          <Rowelo lang={lang} />
          <EduOsemka lang={lang} />
        </section>
        <SloganBanner slogan={t.slogan} skills={t.skills} />
        <section className="section home-beyond">
          <SectionHeading>{t.beyondUi}</SectionHeading>
          <ImageBanner
            image={birdies}
            title="Birdies"
            href={workPages.birdies}
            {...t.birdies}
          />
          <div className="home-works">
            <WorkTile
              image={chasingWaves}
              imageSmall={chasingWavesSmall}
              href={workPages.chasingWaves}
              {...t.chasingWaves}
            />
            <WorkTile
              image={aiContent}
              href={behance.aiContent}
              newTab={newTab}
              {...t.aiContent}
            />
            <WorkTile
              image={stillLife}
              imageSmall={stillLifeSmall}
              href={behance.stillLife}
              newTab={newTab}
              {...t.stillLife}
            />
          </div>
        </section>
        <AboutSection lang={lang} href="/o-mnie" {...t.about} />
        <ContactSection lang={lang} {...t.contact} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
