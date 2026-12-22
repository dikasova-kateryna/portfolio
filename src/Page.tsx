import { lazy } from 'react'

// Loaded separately, so that the starter styles of App do not reach the styleguide.
const Page = lazy(() =>
  /^\/styleguide\/?$/.test(window.location.pathname)
    ? import('./styleguide/Styleguide.tsx')
    : import('./App.tsx'),
)

export default Page
