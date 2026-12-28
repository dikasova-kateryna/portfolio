import { useState } from 'react'
import CollectionFolder from '../components/CollectionFolder.tsx'
import ContactSection from '../components/ContactSection.tsx'
import Footer from '../components/Footer.tsx'
import Navigation from '../components/Navigation.tsx'
import { navigationLabels } from '../components/navigationItems.ts'
import PageHero from '../components/PageHero.tsx'
import Stats from '../components/Stats.tsx'
import Tag from '../components/Tag.tsx'
import { graphicsContent } from './graphicsContent.ts'
import { collections } from './graphicsImages.ts'
import type { CollectionKind } from './graphicsImages.ts'
import { homeContent } from './homeContent.ts'
import { pageTitle } from './siteMeta.ts'
import { usePageStart } from './usePageStart.ts'
import { usePreferences } from './usePreferences.ts'
import './page.css'
import './Graphics.css'

const filters = ['all', 'ai', 'posters', 'illustration', 'photography'] as const

export default function Graphics() {
  const preferences = usePreferences()
  const { lang } = preferences
  const t = graphicsContent[lang]
  const [filter, setFilter] = useState<'all' | CollectionKind>('all')

  usePageStart(pageTitle(t.hero.title), t.hero.lead)

  return (
    <>
      <Navigation {...preferences} current="graphics" />
      <main>
        <PageHero {...t.hero} />

        <section className="section graphics-overview">
          <Stats items={t.stats} />
          <div className="graphics-filters">
            {filters.map((kind) => (
              <Tag key={kind} selected={kind === filter} onClick={() => setFilter(kind)}>
                {t.filters[kind]}
              </Tag>
            ))}
          </div>
        </section>

        {collections.map(({ kind, ...look }, index) => (
          <div key={index} hidden={filter !== 'all' && filter !== kind}>
            <CollectionFolder
              // Only the AI series have numbers, and they are the first ones.
              eyebrow={
                kind === 'ai' ? `${t.filters.ai} · 0${index + 1}` : t.filters[kind]
              }
              videoLabel={t.video}
              linkLabel={t.link}
              newTab={navigationLabels[lang].newTab}
              texts={t.folder}
              {...t.collections[index]}
              {...look}
            />
          </div>
        ))}

        <ContactSection lang={lang} {...homeContent[lang].contact} />
      </main>
      <Footer lang={lang} />
    </>
  )
}
