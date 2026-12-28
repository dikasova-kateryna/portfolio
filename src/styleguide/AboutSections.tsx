import ArtStory from '../components/ArtStory.tsx'
import Gallery from '../components/Gallery.tsx'
import LanguageList from '../components/LanguageList.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import LifePath from '../components/LifePath.tsx'
import { navigationLabels } from '../components/navigationItems.ts'
import ProfileHero from '../components/ProfileHero.tsx'
import SkillArea from '../components/SkillArea.tsx'
import TimelineItem from '../components/TimelineItem.tsx'
import { aboutContent } from '../pages/aboutContent.ts'
import { outsidePhotos, pathLooks, portrait, storyMedia } from '../pages/aboutImages.ts'
import { behance } from '../pages/homeContent.ts'
import Preview from './Preview.tsx'

const copy = {
  en: {
    title: 'Sections of the about page',
    hero: 'A greeting next to a photo; on a phone the title is on the photo',
    path: 'Places and dates joined with a dotted line, for the sky background',
    timeline: 'Without a description and projects',
    story: 'Three steps with photos and videos; a step can have a glass note held by a pin',
    languages: 'Languages with levels, for the sky background',
    area: 'Skills on a glass card, for the sky background',
    gallery: 'Three large pictures, the whole row is a link',
  },
  pl: {
    title: 'Sekcje strony O mnie',
    hero: 'Powitanie obok zdjęcia; na telefonie tytuł jest na zdjęciu',
    path: 'Miejsca i daty połączone kropkowaną linią, na tło sky',
    timeline: 'Bez opisu i projektów',
    story: 'Trzy etapy ze zdjęciami i wideo; etap może mieć szklaną notatkę z pinezką',
    languages: 'Języki z poziomami, na tło sky',
    area: 'Umiejętności na szklanej karcie, na tło sky',
    gallery: 'Trzy duże zdjęcia, cały rząd jest linkiem',
  },
  uk: {
    title: 'Секції сторінки «Про мене»',
    hero: 'Привітання поруч із фото; на телефоні заголовок лежить на фото',
    path: 'Місця й дати, з’єднані пунктиром, для тла sky',
    timeline: 'Без опису та проєктів',
    story: 'Три етапи з фото та відео; етап може мати скляну плашку з кнопкою',
    languages: 'Мови з рівнями, для тла sky',
    area: 'Навички на скляній картці, для тла sky',
    gallery: 'Три великі фото, увесь ряд є посиланням',
  },
}

export default function AboutSections({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const page = aboutContent[lang]
  const { newTab } = navigationLabels[lang]
  const { languages, areas } = page.skills

  return (
    <div>
      <h3 className="sg-title">{t.title}</h3>
      <Preview name="ProfileHero" note={t.hero} wide>
        <ProfileHero {...page.hero} photo={portrait} />
      </Preview>
      <Preview name="LifePath" note={t.path} wide>
        <div className="section sg-sky">
          <LifePath
            points={page.path.points.map((point, index) => ({
              ...point,
              ...pathLooks[index],
            }))}
            newTab={newTab}
          />
        </div>
      </Preview>
      <Preview name="TimelineItem" note={t.timeline}>
        <TimelineItem {...page.timeline.schools[0]} />
      </Preview>
      <Preview name="ArtStory" note={t.story} wide>
        <ArtStory {...page.story} media={storyMedia} />
      </Preview>
      <Preview name="LanguageList" note={t.languages} wide>
        <div className="section sg-sky">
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
            ]}
          />
        </div>
      </Preview>
      <Preview name="SkillArea" note={t.area} wide>
        <div className="section sg-sky">
          <SkillArea {...areas.items[1]} />
        </div>
      </Preview>
      <Preview name="Gallery" note={t.gallery}>
        <Gallery
          images={outsidePhotos}
          name={page.outside}
          link={{ href: behance.stillLife, label: `${page.outside}, Behance, ${newTab}` }}
          large
        />
      </Preview>
    </div>
  )
}
