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
        const mainScript = /<script type="module"[^>]*><\/script>/
        const mainTag = html.match(mainScript)![0].replace(' ', ' blocking="render" ')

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

        // The code of a page and its styles come before main.tsx, and the browser waits for all of
        // them with the first picture. So the change of pages (motion.css) shows the new page and
        // not an empty one.
        const early = (source: string) => {
          const chunk = chunkOf(source)
          if (!chunk) throw new Error(`${source} is missing`)
          // Every part after the parts it needs, so that the styles of the page are the last ones.
          const scripts = new Set<string>()
          const styles = new Set<string>()
          const add = (name: string) => {
            const file = bundle[name]
            if (file?.type !== 'chunk' || scripts.has(name)) return
            scripts.add(name)
            file.imports.forEach(add)
            file.viteMetadata?.importedCss.forEach((style) => styles.add(style))
          }
          add(chunk.fileName)
          return [
            ...[...scripts]
              .filter((name) => name !== chunk.fileName && !html.includes(name))
              .map((name) => `<link rel="modulepreload" crossorigin href="/${name}" />`),
            ...[...styles]
              .filter((name) => !html.includes(name))
              .map((name) => `<link rel="stylesheet" crossorigin href="/${name}" />`),
            // main.tsx takes it from here, without waiting.
            `<script type="module" blocking="render">import * as page from '/${chunk.fileName}'; window.loadedPage = page</script>`,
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
          // At the end of the head: the styles of a page are after the shared ones.
          const source = html
            .replace(/ *<title>.*<\/title>\r?\n/, '')
            .replace(mainScript, '')
            .replace('</head>', () => `  ${tags}\n    ${mainTag}\n  </head>`)

          if (page.file === 'index.html') template.source = source
          else this.emitFile({ type: 'asset', fileName: page.file, source })
        }
      },
    },
  }
}
