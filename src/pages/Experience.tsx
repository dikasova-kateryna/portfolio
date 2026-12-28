import art from '../assets/experience/art.webp'
import best30 from '../assets/experience/30best.webp'
import eduAnswer from '../assets/experience/eduosemka-answer.webp'
import eduHome from '../assets/experience/eduosemka-home.webp'
import eduMaths from '../assets/experience/eduosemka-maths.webp'
import eduTasks from '../assets/experience/eduosemka-tasks.webp'
import lala from '../assets/experience/lala.webp'
import roweloDark from '../assets/experience/rowelo-dark.webp'
import roweloDesignSystem from '../assets/experience/rowelo-design-system.webp'
import roweloLight from '../assets/experience/rowelo-light.webp'
import roweloResearch from '../assets/experience/rowelo-research.webp'
import sixty from '../assets/experience/sixty.webp'
import skyfall from '../assets/experience/skyfall.webp'
import thumb30best from '../assets/experience/thumb-30best.webp'
import thumbArt from '../assets/experience/thumb-art.webp'
import thumbLala from '../assets/experience/thumb-lala.webp'
import thumbScarab from '../assets/experience/thumb-scarab.webp'
import thumbSixty from '../assets/experience/thumb-sixty.webp'
import thumbSkyDeliveries from '../assets/experience/thumb-sky-deliveries.webp'
import thumbSkyfall from '../assets/experience/thumb-skyfall.webp'
import woodies from '../assets/experience/woodies.webp'
import birdies from '../assets/home/birdies.webp'
import ContactSection from '../components/ContactSection.tsx'
import Footer from '../components/Footer.tsx'
import Gallery from '../components/Gallery.tsx'
import ImageBanner from '../components/ImageBanner.tsx'
import Navigation from '../components/Navigation.tsx'
import { navigationLabels } from '../components/navigationItems.ts'
import PageHero from '../components/PageHero.tsx'
import PhoneMockup, { ThemesMockup } from '../components/PhoneMockup.tsx'
import ProblemSolution from '../components/ProblemSolution.tsx'
import ProcessSteps from '../components/ProcessSteps.tsx'
import SectionHeading from '../components/SectionHeading.tsx'
import SectionTitle from '../components/SectionTitle.tsx'
import Stats from '../components/Stats.tsx'
import TimelineItem from '../components/TimelineItem.tsx'
import VideoTile from '../components/VideoTile.tsx'
import WorkProject from '../components/WorkProject.tsx'
import { experienceContent, experienceLinks } from './experienceContent.ts'
import {
  artGallery,
  birdiesGallery,
  birdiesVideos,
  eduPictures,
  roweloPictures,
  woodiesGallery,
} from './experienceImages.ts'
import { homeContent } from './homeContent.ts'
import { EduOsemka, Rowelo } from './homeSections.tsx'
import { pageTitle } from './siteMeta.ts'
import { usePageStart } from './usePageStart.ts'
import { usePreferences } from './usePreferences.ts'
import './page.css'
import './Experience.css'

export default function Experience() {
  const preferences = usePreferences()
  const { lang } = preferences
  const t = experienceContent[lang]
  const { newTab } = navigationLabels[lang]

  usePageStart(pageTitle(t.hero.title), t.hero.lead)

  return (
    <>
      <Navigation {...preferences} current="experience" />
      <main>
        <PageHero {...t.hero} />

        <div className="section experience-heading">
          <SectionHeading>{t.caseStudies}</SectionHeading>
        </div>

        <Rowelo lang={lang} pictures={roweloPictures} />
        <div className="section experience-details">
          <Stats items={t.rowelo.stats} />
          <ProblemSolution {...t.rowelo.story} />
          <div className="experience-part">
            <h4 className="eyebrow eyebrow-wide">{t.rowelo.processLabel}</h4>
            <ProcessSteps steps={t.rowelo.process} />
          </div>
          <div className="experience-part experience-screens">
            <h4 className="eyebrow eyebrow-wide">{t.rowelo.screensLabel}</h4>
            <img
              className="experience-design-system"
              src={roweloDesignSystem}
              alt=""
              loading="lazy"
            />
            <div className="experience-themes">
              <ThemesMockup
                light={roweloLight}
                lightLabel={t.rowelo.lightTheme}
                dark={roweloDark}
                darkLabel={t.rowelo.darkTheme}
              />
              <img src={roweloResearch} alt="" loading="lazy" />
            </div>
          </div>
        </div>

        <EduOsemka lang={lang} pictures={eduPictures} />
        <div className="section experience-details">
          <Stats items={t.eduOsemka.stats} />
          <ProblemSolution {...t.eduOsemka.story} />
          <div className="experience-part">
            <h4 className="eyebrow eyebrow-wide">{t.eduOsemka.processLabel}</h4>
            <ProcessSteps steps={t.eduOsemka.process} />
          </div>
          <div className="experience-part experience-screens">
            <h4 className="eyebrow eyebrow-wide">{t.eduOsemka.screensLabel}</h4>
            <div className="experience-edu">
              <img src={eduHome} alt="" loading="lazy" />
              <img src={eduTasks} alt="" loading="lazy" />
              <img src={eduMaths} alt="" loading="lazy" />
              <img src={eduAnswer} alt="" loading="lazy" />
            </div>
          </div>
        </div>

        <section className="section experience-commercial">
          <SectionHeading>{t.commercial}</SectionHeading>
          <Stats items={t.commercialStats} />
          <TimelineItem
            {...t.killaFactory}
            newTab={newTab}
            projects={[
              { image: thumbSkyfall, name: 'Skyfall Escape', href: experienceLinks.skyfall },
              { image: thumbSkyDeliveries, name: `Sky Deliveries · ${t.soon}` },
              { image: thumbScarab, name: `Scarab of the Sands · ${t.soon}` },
            ]}
          />
          <WorkProject
            image={skyfall}
            number="01"
            title="Skyfall Escape"
            href={experienceLinks.skyfall}
            newTab={newTab}
            {...t.skyfall}
          />
          <TimelineItem
            {...t.unity}
            newTab={newTab}
            projects={[
              { image: thumbSixty, name: 'Sixty', href: experienceLinks.sixty },
              { image: thumb30best, name: '30Best', href: experienceLinks.best30 },
              { image: thumbLala, name: 'LALA app', href: experienceLinks.lala },
            ]}
          />
          <div className="experience-phones">
            <PhoneMockup
              image={sixty}
              caption="Sixty"
              href={experienceLinks.sixty}
              newTab={newTab}
            />
            <PhoneMockup
              image={best30}
              caption="30Best"
              href={experienceLinks.best30}
              newTab={newTab}
            />
            <PhoneMockup
              image={lala}
              caption="LALA app"
              href={experienceLinks.lala}
              newTab={newTab}
            />
          </div>
        </section>

        <section className="section experience-earlier">
          <TimelineItem
            {...t.earlier}
            newTab={newTab}
            projects={[
              { image: birdies, name: t.birdies.title },
              { image: woodies, name: t.woodies.title },
              { image: thumbArt, name: t.art.title },
            ]}
          />
          <SectionTitle {...t.ownProjects} />
          <div className="experience-own" id="birdies">
            <ImageBanner image={birdies} {...t.birdies} />
            <Gallery images={birdiesGallery} name={t.birdies.title} />
            <div className="experience-videos">
              {birdiesVideos.map((video, index) => (
                <VideoTile
                  key={index}
                  label={t.video}
                  title={`${t.birdies.title} · ${t.animation} ${index + 1}`}
                  {...video}
                />
              ))}
            </div>
          </div>
          <div className="experience-own" id="woodies">
            <ImageBanner image={woodies} {...t.woodies} />
            <Gallery images={woodiesGallery} name={t.woodies.title} />
          </div>
          <div className="experience-own">
            <ImageBanner image={art} {...t.art} />
            <Gallery images={artGallery} name={t.art.title} />
          </div>
        </section>

        <ContactSection lang={lang} {...homeContent[lang].contact} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
