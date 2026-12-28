import Collection from '../components/Collection.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import { navigationLabels } from '../components/navigationItems.ts'
import { graphicsContent } from '../pages/graphicsContent.ts'
import { collections } from '../pages/graphicsImages.ts'
import Preview from './Preview.tsx'

const copy = {
  en: {
    title: 'Sections of the graphics page',
    video: 'A series of works with a video on dark glass, the whole section is a link',
    plain: 'Without a link',
  },
  pl: {
    title: 'Sekcje strony Grafika i AI',
    video: 'Seria prac z wideo na ciemnym szkle, cała sekcja jest linkiem',
    plain: 'Bez linku',
  },
  uk: {
    title: 'Секції сторінки «Графіка та AI»',
    video: 'Серія робіт з відео на темному склі, уся секція є посиланням',
    plain: 'Без посилання',
  },
}

export default function GraphicsSections({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const page = graphicsContent[lang]
  const collection = (index: number, eyebrow: string) => {
    const { image, thumbnails, video, href } = collections[index]
    return (
      <Collection
        eyebrow={eyebrow}
        videoLabel={page.video}
        newTab={navigationLabels[lang].newTab}
        {...page.collections[index]}
        {...{ image, thumbnails, video, href }}
      />
    )
  }

  return (
    <div>
      <h3 className="sg-title">{t.title}</h3>
      <Preview name="Collection" note={t.video} wide>
        {collection(1, `${page.filters.ai} · 02`)}
      </Preview>
      <Preview name="Collection" note={t.plain} wide>
        {collection(8, page.filters.illustration)}
      </Preview>
    </div>
  )
}
