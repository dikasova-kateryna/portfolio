import birdies from '../assets/home/birdies.webp'
import woodies from '../assets/experience/woodies.webp'
import AboutSection from '../components/AboutSection.tsx'
import ContactSection from '../components/ContactSection.tsx'
import Footer from '../components/Footer.tsx'
import Hero from '../components/Hero.tsx'
import ImageBanner from '../components/ImageBanner.tsx'
import Navigation from '../components/Navigation.tsx'
import SectionHeading from '../components/SectionHeading.tsx'
import SloganBanner from '../components/SloganBanner.tsx'
import { homeContent, workPages } from './homeContent.ts'
import { EduOsemka, Rowelo } from './homeSections.tsx'
import Works from './homeWorks.tsx'
import { role, siteName } from './siteMeta.ts'
import { usePageStart } from './usePageStart.ts'
import { usePreferences } from './usePreferences.ts'
import './page.css'
import './Home.css'

export default function Home() {
  const preferences = usePreferences()
  const { lang } = preferences
  const t = homeContent[lang]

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
          <div className="image-banners">
            <ImageBanner
              half
              image={birdies}
              title="Birdies"
              href={workPages.birdies}
              {...t.birdies}
            />
            <ImageBanner
              half
              image={woodies}
              title="Woodies"
              href={workPages.woodies}
              {...t.woodies}
            />
          </div>
          <Works lang={lang} />
        </section>
        <AboutSection lang={lang} href="/o-mnie" {...t.about} />
        <ContactSection lang={lang} {...t.contact} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
