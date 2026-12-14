// Generates dist/sitemap.xml after the Vite build, listing every real public route
// including all 1,000 blog posts from public/data/blog-index.json.
import { readFileSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { services } from '../src/data/services.ts'
import { projects } from '../src/data/projects.ts'

const SITE_URL = 'https://bigcreater65-studio.github.io/website'
const blogIndexPath = fileURLToPath(new URL('../public/data/blog-index.json', import.meta.url))
const blogIndex = JSON.parse(readFileSync(blogIndexPath, 'utf-8'))

const staticRoutes = [
  { path: '/', priority: '1.0' },
  { path: '/about/', priority: '0.8' },
  { path: '/services/', priority: '0.9' },
  { path: '/portfolio/', priority: '0.7' },
  { path: '/contact/', priority: '0.8' },
  { path: '/website-development-company-jaipur/', priority: '0.9' },
  { path: '/blog/', priority: '0.8' },
  { path: '/privacy-policy/', priority: '0.3' },
  { path: '/terms-and-conditions/', priority: '0.3' },
]

const serviceRoutes = services.map((s) => ({ path: `/${s.slug}/`, priority: '0.85' }))
const blogRoutes = blogIndex.map((p) => ({ path: `/blog/${p.slug}/`, priority: '0.6' }))
const projectRoutes = projects.map((p) => ({ path: `/portfolio/${p.slug}/`, priority: '0.7' }))

const allRoutes = [...staticRoutes, ...serviceRoutes, ...blogRoutes, ...projectRoutes]

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes
  .map(
    (r) => `  <url>
    <loc>${SITE_URL}${r.path}</loc>
    <priority>${r.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`

writeFileSync(new URL('../dist/sitemap.xml', import.meta.url), xml)
console.log(`sitemap.xml written with ${allRoutes.length} routes`)
