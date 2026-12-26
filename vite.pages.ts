import { runnerImport } from 'vite'
import type { Plugin, Rolldown } from 'vite'
import type { PageMeta } from './src/pages/siteMeta.ts'

/**
 * The address of the published site, such as https://example.com. Link previews need it for the
 * picture. Vercel and Netlify give it by themselves; elsewhere set SITE_URL before the build.
 */
function siteUrl() {
  const { SITE_URL, VERCEL_PROJECT_PRODUCTION_URL, NETLIFY, URL } = process.env
  const url =
    SITE_URL ??
    (VERCEL_PROJECT_PRODUCTION_URL && `https://${VERCEL_PROJECT_PRODUCTION_URL}`) ??
    (NETLIFY && URL) ??
    ''
  return url.replace(/\/$/, '')
}

const escape = (text: string) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

function metaTags(page: PageMeta, site: string) {
  const title = escape(page.title)
  const description = escape(page.description)
  const address = `${site}/${page.file.replace(/index\.html$/, '')}`

  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    ...(page.hidden
      ? ['<meta name="robots" content="noindex" />']
      : [
          '<meta property="og:type" content="website" />',
          '<meta property="og:site_name" content="Kateryna Dikasova" />',
          `<meta property="og:title" content="${title}" />`,
          `<meta property="og:description" content="${description}" />`,
          `<meta property="og:image" content="${site}/og-image.jpg" />`,
          '<meta property="og:image:width" content="1200" />',
          '<meta property="og:image:height" content="630" />',
          '<meta property="og:image:alt" content="Think. Design. Paint. Kateryna Dikasova" />',
          '<meta property="og:locale" content="en_US" />',
          '<meta name="twitter:card" content="summary_large_image" />',
          ...(site
            ? [
                `<meta property="og:url" content="${address}" />`,
                `<link rel="canonical" href="${address}" />`,
              ]
            : []),
        ]),
  ]
}

/** Makes an html file for each page, with its own title, description and link preview. */
export function staticPages(): Plugin {
  return {
    name: 'static-pages',
    apply: 'build',
    enforce: 'post',

    generateBundle: {
      order: 'post',
      async handler(_, bundle) {
        const { module } = await runnerImport<{ pages: PageMeta[] }>('./src/pages/pageMeta.ts')
        const site = siteUrl()
        if (!site) this.warn('SITE_URL is not set, so link previews will have no picture')

        const files = Object.values(bundle)
        const template = files.find(({ fileName }) => fileName === 'index.html')
        if (template?.type !== 'asset') throw new Error('index.html is missing')
        const html = String(template.source)

        const chunkOf = (source: string) =>
          files.find(
            (file): file is Rolldown.OutputChunk =>
              file.type === 'chunk' &&
              !!file.facadeModuleId?.replaceAll('\\', '/').endsWith(source),
          )
        const imageOf = (source: string) => {
          const file = files.find(
            (item) => item.type === 'asset' && item.originalFileNames.includes(source),
          )
          if (!file) throw new Error(`${source} is missing`)
          return `/${file.fileName}`
        }

        // The browser finds the code of a page and its styles without waiting for main.tsx.
        const early = (source: string) => {
          const chunk = chunkOf(source)
          if (!chunk) throw new Error(`${source} is missing`)
          const scripts = [chunk.fileName, ...chunk.imports]
          const styles = new Set(
            scripts.flatMap((name) => {
              const file = bundle[name]
              return file?.type === 'chunk' ? [...(file.viteMetadata?.importedCss ?? [])] : []
            }),
          )
          return [
            ...scripts
              .filter((name) => !html.includes(name))
              .map((name) => `<link rel="modulepreload" crossorigin href="/${name}" />`),
            ...[...styles]
              .filter((name) => !html.includes(name))
              .map((name) => `<link rel="preload" as="style" crossorigin href="/${name}" />`),
          ]
        }

        // The largest thing on the first screen, in the language of the last visit.
        const paintedWord = () => {
          const sources = Object.fromEntries(
            ['en', 'pl', 'uk'].map((lang) => [
              lang,
              [`-560`, ''].map((size) => imageOf(`src/assets/home/painted-${lang}${size}.webp`)),
            ]),
          )
          return `<script>
      try {
        const files = ${JSON.stringify(sources)}
        const [small, large] = files[localStorage.getItem('lang')] ?? files.en
        document.head.append(
          Object.assign(document.createElement('link'), {
            rel: 'preload',
            as: 'image',
            fetchPriority: 'high',
            imageSrcset: small + ' 560w, ' + large + ' 1100w',
            imageSizes: '(width < 768px) 270px, 540px',
          }),
        )
      } catch {}
    </script>`
        }

        for (const page of module.pages) {
          const tags = [
            ...metaTags(page, site),
            ...early(page.source),
            ...(page.file === 'index.html' ? [paintedWord()] : []),
          ].join('\n    ')
          const source = html.replace(/<title>.*<\/title>/, () => tags)

          if (page.file === 'index.html') template.source = source
          else this.emitFile({ type: 'asset', fileName: page.file, source })
        }
      },
    },
  }
}
