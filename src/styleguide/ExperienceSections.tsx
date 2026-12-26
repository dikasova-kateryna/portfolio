import best30 from '../assets/experience/30best.webp'
import roweloDark from '../assets/experience/rowelo-dark.webp'
import roweloLight from '../assets/experience/rowelo-light.webp'
import skyfall from '../assets/experience/skyfall.webp'
import thumbSkyDeliveries from '../assets/experience/thumb-sky-deliveries.webp'
import thumbSkyfall from '../assets/experience/thumb-skyfall.webp'
import Button from '../components/Button.tsx'
import Gallery from '../components/Gallery.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import { navigationLabels } from '../components/navigationItems.ts'
import PageHero from '../components/PageHero.tsx'
import PhoneMockup, { ThemesMockup } from '../components/PhoneMockup.tsx'
import ProblemSolution from '../components/ProblemSolution.tsx'
import ProcessSteps from '../components/ProcessSteps.tsx'
import SectionTitle from '../components/SectionTitle.tsx'
import Stats from '../components/Stats.tsx'
import TimelineItem from '../components/TimelineItem.tsx'
import VideoTile from '../components/VideoTile.tsx'
import WorkProject from '../components/WorkProject.tsx'
import { experienceContent, experienceLinks } from '../pages/experienceContent.ts'
import { birdiesGallery, birdiesVideos } from '../pages/experienceImages.ts'
import { notFoundContent } from '../pages/notFoundContent.ts'
import Preview from './Preview.tsx'

const copy = {
  en: {
    title: 'Sections of the experience page',
    hero: 'The top of every page except the home page',
    heroButton: 'With a button, on the 404 page',
    stats: 'Large numbers, three or four in a row',
    story: 'What a project had to solve and what came out of it',
    steps: 'The steps of a project with the methods used',
    phone: 'One phone. With an address it is a link',
    themes: 'The same screen in the light and the dark theme',
    timeline: 'A job with its projects. A project without an address is only a label',
    project: 'A project from a job',
    sectionTitle: 'A smaller title inside a section',
    gallery: 'Square pictures, two in a row on a phone',
    video: 'Plays by itself, without sound, again and again',
  },
  pl: {
    title: 'Sekcje strony Doświadczenie',
    hero: 'Góra każdej strony oprócz głównej',
    heroButton: 'Z przyciskiem, na stronie 404',
    stats: 'Duże liczby, trzy lub cztery w rzędzie',
    story: 'Co projekt miał rozwiązać i co z tego wyszło',
    steps: 'Etapy projektu z użytymi metodami',
    phone: 'Jeden telefon. Z adresem jest linkiem',
    themes: 'Ten sam ekran w jasnym i ciemnym motywie',
    timeline: 'Praca i jej projekty. Projekt bez adresu jest tylko podpisem',
    project: 'Projekt z pracy',
    sectionTitle: 'Mniejszy tytuł wewnątrz sekcji',
    gallery: 'Kwadratowe obrazy, na telefonie dwa w rzędzie',
    video: 'Odtwarza się samo, bez dźwięku, w pętli',
  },
  uk: {
    title: 'Секції сторінки «Досвід»',
    hero: 'Верх кожної сторінки, крім головної',
    heroButton: 'З кнопкою, на сторінці 404',
    stats: 'Великі числа, три або чотири в ряд',
    story: 'Що проєкт мав вирішити і що з цього вийшло',
    steps: 'Етапи проєкту з використаними методами',
    phone: 'Один телефон. З адресою є посиланням',
    themes: 'Той самий екран у світлій і темній темі',
    timeline: 'Робота та її проєкти. Проєкт без адреси є лише підписом',
    project: 'Проєкт із роботи',
    sectionTitle: 'Менший заголовок усередині секції',
    gallery: 'Квадратні зображення, на телефоні два в ряд',
    video: 'Грає саме, без звуку, по колу',
  },
}

export default function ExperienceSections({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const page = experienceContent[lang]
  const { newTab } = navigationLabels[lang]

  return (
    <div>
      <h3 className="sg-title">{t.title}</h3>
      <Preview name="PageHero" note={t.hero} wide>
        <PageHero {...page.hero} />
      </Preview>
      <Preview name="PageHero" note={t.heroButton} wide>
        <PageHero {...notFoundContent[lang].hero}>
          <Button href="/">{notFoundContent[lang].button}</Button>
        </PageHero>
      </Preview>
      <Preview name="Stats" note={t.stats}>
        <Stats items={page.rowelo.stats} />
      </Preview>
      <Preview name="ProblemSolution" note={t.story}>
        <ProblemSolution {...page.rowelo.story} />
      </Preview>
      <Preview name="ProcessSteps" note={t.steps}>
        <ProcessSteps steps={page.rowelo.process} />
      </Preview>
      <Preview name="PhoneMockup" note={t.phone}>
        <PhoneMockup
          image={best30}
          caption="30Best"
          href={experienceLinks.best30}
          newTab={newTab}
        />
      </Preview>
      <Preview name="ThemesMockup" note={t.themes}>
        <ThemesMockup
          light={roweloLight}
          lightLabel={page.rowelo.lightTheme}
          dark={roweloDark}
          darkLabel={page.rowelo.darkTheme}
        />
      </Preview>
      <Preview name="TimelineItem" note={t.timeline} wide>
        <div className="section">
          <TimelineItem
            {...page.killaFactory}
            newTab={newTab}
            projects={[
              { image: thumbSkyfall, name: 'Skyfall Escape', href: experienceLinks.skyfall },
              { image: thumbSkyDeliveries, name: `Sky Deliveries · ${page.soon}` },
            ]}
          />
        </div>
      </Preview>
      <Preview name="WorkProject" note={t.project} wide>
        <div className="section">
          <WorkProject
            image={skyfall}
            number="01"
            title="Skyfall Escape"
            href={experienceLinks.skyfall}
            newTab={newTab}
            {...page.skyfall}
          />
        </div>
      </Preview>
      <Preview name="SectionTitle" note={t.sectionTitle}>
        <SectionTitle {...page.ownProjects} />
      </Preview>
      <Preview name="Gallery" note={t.gallery}>
        <Gallery images={birdiesGallery} name={page.birdies.title} />
      </Preview>
      <Preview name="VideoTile" note={t.video}>
        <div className="sg-cards-medium">
          {birdiesVideos.slice(0, 2).map((video, index) => (
            <VideoTile
              key={index}
              label={page.video}
              title={`${page.birdies.title} · ${page.animation} ${index + 1}`}
              {...video}
            />
          ))}
        </div>
      </Preview>
    </div>
  )
}
