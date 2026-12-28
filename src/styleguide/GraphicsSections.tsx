import CollectionFolder from '../components/CollectionFolder.tsx'
import type { Lang } from '../components/LanguageSwitch.tsx'
import { navigationLabels } from '../components/navigationItems.ts'
import { graphicsContent } from '../pages/graphicsContent.ts'
import { collections } from '../pages/graphicsImages.ts'
import Preview from './Preview.tsx'

const copy = {
  en: {
    title: 'Sections of the graphics page',
    folder: 'Click the folder or the empty place to unzip the photos',
    plain: 'Without a link and without the hint under the strip',
  },
  pl: {
    title: 'Sekcje strony Grafika i AI',
    folder: 'Kliknij folder albo puste miejsce, żeby rozpakować zdjęcia',
    plain: 'Bez linku i bez podpowiedzi pod paskiem',
  },
  uk: {
    title: 'Секції сторінки «Графіка та AI»',
    folder: 'Натисни на папку або порожнє місце, щоб розпакувати фото',
    plain: 'Без посилання й без підказки під стрічкою',
  },
}

export default function GraphicsSections({ lang }: { lang: Lang }) {
  const t = copy[lang]
  const page = graphicsContent[lang]
  const collection = (index: number, eyebrow: string) => ({
    eyebrow,
    videoLabel: page.video,
    newTab: navigationLabels[lang].newTab,
    ...page.collections[index],
    ...collections[index],
    id: undefined,
  })

  return (
    <div>
      <h3 className="sg-title">{t.title}</h3>
      <Preview name="CollectionFolder" note={t.folder} wide>
        <CollectionFolder
          {...collection(1, `${page.filters.ai} · 02`)}
          linkLabel={page.link}
          texts={page.folder}
        />
      </Preview>
      <Preview name="CollectionFolder" note={t.plain} wide>
        <CollectionFolder
          {...collection(7, page.filters.posters)}
          linkLabel={page.link}
          texts={page.folder}
        />
      </Preview>
    </div>
  )
}
