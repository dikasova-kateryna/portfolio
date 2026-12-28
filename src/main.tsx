import { StrictMode } from 'react'
import { flushSync } from 'react-dom'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/motion.css'
import './focusRing.ts'
import { loadPage } from './Page.tsx'

declare global {
  interface Window {
    /** The code of the page, when the html file has already loaded it: vite.pages.ts. */
    loadedPage?: Awaited<ReturnType<typeof loadPage>>
  }
}

const { default: Page } = window.loadedPage ?? (await loadPage())

// At once, so that the change of pages (motion.css) shows the new page and not an empty one.
flushSync(() =>
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <Page />
    </StrictMode>,
  ),
)
