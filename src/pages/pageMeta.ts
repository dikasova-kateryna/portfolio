import { aboutContent } from './aboutContent.ts'
import { experienceContent } from './experienceContent.ts'
import { graphicsContent } from './graphicsContent.ts'
import { homeContent } from './homeContent.ts'
import { notFoundContent } from './notFoundContent.ts'
import { processContent } from './processContent.ts'
import { pageTitle, role, siteName } from './siteMeta.ts'
import type { PageMeta } from './siteMeta.ts'

/**
 * For search engines and link previews, which do not run the site: only the build uses it.
 * In English, like the first visit; usePageStart changes the texts to the chosen language.
 */
export const pages: PageMeta[] = [
  {
    file: 'index.html',
    source: 'src/pages/Home.tsx',
    title: `${siteName} · ${role}`,
    description: homeContent.en.about.description,
  },
  {
    file: 'doswiadczenie/index.html',
    source: 'src/pages/Experience.tsx',
    title: pageTitle(experienceContent.en.hero.title),
    description: experienceContent.en.hero.lead,
  },
  {
    file: 'moj-proces/index.html',
    source: 'src/pages/Process.tsx',
    title: pageTitle(processContent.en.hero.title),
    description: processContent.en.hero.lead,
  },
  {
    file: 'grafika-i-ai/index.html',
    source: 'src/pages/Graphics.tsx',
    title: pageTitle(graphicsContent.en.hero.title),
    description: graphicsContent.en.hero.lead,
  },
  {
    file: 'o-mnie/index.html',
    source: 'src/pages/About.tsx',
    title: pageTitle(aboutContent.en.hero.eyebrow),
    description: aboutContent.en.hero.lead,
  },
  {
    file: 'styleguide/index.html',
    source: 'src/styleguide/Styleguide.tsx',
    title: pageTitle('Styleguide'),
    description: 'Design tokens and components of the portfolio',
    hidden: true,
  },
  {
    file: '404.html',
    source: 'src/pages/NotFound.tsx',
    title: pageTitle(notFoundContent.en.hero.title),
    description: notFoundContent.en.hero.lead,
    hidden: true,
  },
]
