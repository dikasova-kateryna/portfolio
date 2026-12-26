import Button from '../components/Button.tsx'
import Footer from '../components/Footer.tsx'
import Navigation from '../components/Navigation.tsx'
import PageHero from '../components/PageHero.tsx'
import { notFoundContent } from './notFoundContent.ts'
import { pageTitle } from './siteMeta.ts'
import { usePageStart } from './usePageStart.ts'
import { usePreferences } from './usePreferences.ts'
import './page.css'

/** For every address that does not exist. */
export default function NotFound() {
  const preferences = usePreferences()
  const { lang } = preferences
  const t = notFoundContent[lang]

  usePageStart(pageTitle(t.hero.title), t.hero.lead)

  return (
    <>
      <Navigation {...preferences} />
      <main>
        <PageHero {...t.hero}>
          <Button href="/">{t.button}</Button>
        </PageHero>
      </main>
      <Footer lang={lang} />
    </>
  )
}
