export const siteName = 'Kateryna Dikasova'
export const role = 'UI/UX & 2D Designer'

/** The title in the tab of every page except the home page. */
export const pageTitle = (page: string) => `${page} · ${siteName}`

/** A page for the build: see pageMeta.ts. */
export type PageMeta = {
  /** The file in dist. */
  file: string
  /** The component of the page, loaded early. */
  source: string
  title: string
  description: string
  /** Not for search engines. */
  hidden?: boolean
}
