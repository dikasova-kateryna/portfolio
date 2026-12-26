import { lazy } from 'react'

// Loaded separately, so that the styles of the site do not reach the styleguide.
const Page = lazy(() =>
  /^\/styleguide\/?$/.test(window.location.pathname)
    ? import('./styleguide/Styleguide.tsx')
    : import('./pages/Home.tsx'),
)

export default Page
