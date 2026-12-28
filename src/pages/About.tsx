import { strokes } from '../components/strokes.ts'
import ArtStory from '../components/ArtStory.tsx'
import ContactSection from '../components/ContactSection.tsx'
import Footer from '../components/Footer.tsx'
import Gallery from '../components/Gallery.tsx'
import LanguageList from '../components/LanguageList.tsx'
import LifePath from '../components/LifePath.tsx'
import Navigation from '../components/Navigation.tsx'
import { navigationLabels } from '../components/navigationItems.ts'
import ProfileHero from '../components/ProfileHero.tsx'
import SectionHeading from '../components/SectionHeading.tsx'
import SkillArea from '../components/SkillArea.tsx'
import Stats from '../components/Stats.tsx'
import TimelineItem from '../components/TimelineItem.tsx'
import { aboutContent } from './aboutContent.ts'
import { outsidePhotos, pathLooks, portrait, storyMedia } from './aboutImages.ts'
import { behance, homeContent } from './homeContent.ts'
import { pageTitle } from './siteMeta.ts'
import { usePageStart } from './usePageStart.ts'
import { usePreferences } from './usePreferences.ts'
import './page.css'
import './About.css'

export default function About() {
  const preferences = usePreferences()
  const { lang } = preferences
  const t = aboutContent[lang]
  const { newTab } = navigationLabels[lang]
  const { languages, areas } = t.skills

  usePageStart(pageTitle(t.hero.eyebrow), t.hero.lead)

  return (
    <>
      <Navigation {...preferences} current="about" />
      <main>
        <ProfileHero {...t.hero} photo={portrait} />

        <section className="section about-path">
          <SectionHeading>{t.path.title}</SectionHeading>
          <LifePath
            points={t.path.points.map((point, index) => ({
              ...point,
              ...pathLooks[index],
            }))}
            newTab={newTab}
          />
        </section>

        <section className="section about-timeline">
          <SectionHeading>{t.timeline.title}</SectionHeading>
          <div>
            <p className="eyebrow">{t.timeline.education}</p>
            {t.timeline.schools.map((item) => (
              <TimelineItem key={item.date} {...item} />
            ))}
          </div>
          <div>
            <p className="eyebrow">{t.timeline.work}</p>
            {t.timeline.jobs.map((item) => (
              <TimelineItem key={item.date} {...item} />
            ))}
          </div>
        </section>

        <ArtStory {...t.story} media={storyMedia} />

        <section className="section about-skills">
          <SectionHeading>{t.skills.title}</SectionHeading>
          <Stats items={t.skills.stats} />

          <div className="about-part">
            <Intro {...languages} />
            <LanguageList
              items={[
                {
                  name: languages.ukrainian,
                  level: languages.native,
                  quote: 'Дуже приємно!',
                  lang: 'uk',
                },
                {
                  name: languages.polish,
                  level: 'B2',
                  quote: 'Miło Cię poznać!',
                  lang: 'pl',
                },
                {
                  name: languages.english,
                  level: 'B2',
                  quote: 'Nice to meet you!',
                  lang: 'en',
                },
              ]}
            />
          </div>

          <div className="about-part about-areas">
            <img {...strokes} sizes="134vw" alt="" loading="lazy" />
            <Intro {...areas} />
            <div>
              {/* Two columns of cards that do not wait for each other. */}
              {[0, 1].map((column) => (
                <div key={column}>
                  {areas.items
                    .filter((_, index) => index % 2 === column)
                    .map((area) => (
                      <SkillArea key={area.title} {...area} />
                    ))}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section about-outside">
          <SectionHeading>{t.outside}</SectionHeading>
          <Gallery
            images={outsidePhotos}
            name={t.outside}
            link={{ href: behance.stillLife, label: `${t.outside}, Behance, ${newTab}` }}
            large
          />
        </section>

        <ContactSection lang={lang} {...homeContent[lang].contact} />
      </main>
      <Footer lang={lang} />
    </>
  )
}

function Intro(props: { eyebrow: string; title: string; description: string }) {
  return (
    <header>
      <p className="eyebrow">{props.eyebrow}</p>
      <h2>{props.title}</h2>
      <p>{props.description}</p>
    </header>
  )
}
