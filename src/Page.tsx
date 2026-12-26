import { lazy } from 'react'

// Loaded separately, so that the styles of the site do not reach the styleguide.
const Page = lazy(() => {
  switch (window.location.pathname.replace(/\/(index\.html)?$/, '')) {
    case '/styleguide':
      return import('./styleguide/Styleguide.tsx')
    case '/doswiadczenie':
      return import('./pages/Experience.tsx')
    case '/moj-proces':
      return import('./pages/Process.tsx')
    case '/grafika-i-ai':
      return import('./pages/Graphics.tsx')
    case '/o-mnie':
      return import('./pages/About.tsx')
    case '':
      return import('./pages/Home.tsx')
    default:
      return import('./pages/NotFound.tsx')
  }
})

export default Page
