import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { build, loadEnv } from 'vite'

const root = fileURLToPath(new URL('../', import.meta.url))
const output = new URL('../dist/', import.meta.url)
const serverOutput = new URL('../node_modules/.cache/godmercy-prerender/', import.meta.url)
const { SITE_URL } = loadEnv('production', root, 'SITE_')

let canonical
if (SITE_URL) {
  const url = URL.canParse(SITE_URL) ? new URL(SITE_URL) : null
  if (!url || url.protocol !== 'https:' || url.href !== url.origin + '/') {
    throw new Error('SITE_URL must be the HTTPS origin of the homepage, such as https://example.com.')
  }
  canonical = url.href
}

await build({
  root,
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: fileURLToPath(serverOutput),
    emptyOutDir: true,
    copyPublicDir: false,
  },
})

const { business, renderHomepage } = await import(new URL('entry-server.js', serverOutput).href)
const index = new URL('index.html', output)
const html = await readFile(index, 'utf8')
const rootElement = '<div id="root"></div>'
if (!html.includes(rootElement)) throw new Error('Missing homepage container in dist/index.html.')

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: business.name,
  telephone: business.phone,
  email: business.email,
}
const head = []
let robots = 'User-agent: *\nAllow: /\n'

if (canonical) {
  organization.url = canonical
  organization.logo = new URL(business.logo, canonical).href

  head.push(
    `<link rel="canonical" href="${canonical}" />`,
    `<meta property="og:url" content="${canonical}" />`,
    `<meta property="og:image" content="${new URL(business.heroPhoto, canonical).href}" />`,
    '<meta property="og:image:width" content="960" />',
    '<meta property="og:image:height" content="1280" />',
    `<meta property="og:image:alt" content="${business.heroPhotoAlt}" />`,
  )

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${canonical}</loc></url>
</urlset>
`
  await writeFile(new URL('sitemap.xml', output), sitemap)
  robots += `\nSitemap: ${new URL('sitemap.xml', canonical).href}\n`
}

const jsonLd = JSON.stringify(organization).replaceAll('<', '\\u003c')
head.push(`<script type="application/ld+json">${jsonLd}</script>`)

await writeFile(
  index,
  html
    .replace(rootElement, () => `<div id="root">${renderHomepage()}</div>`)
    .replace('</head>', () => `  ${head.join('\n    ')}\n  </head>`),
)
await writeFile(new URL('robots.txt', output), robots)
