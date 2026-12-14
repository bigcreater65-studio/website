// Generates real static HTTP 200 HTML files for every public route in dist/
// so Googlebot, Bingbot, social link previews, and AI answer engines receive
// full SEO metadata, JSON-LD schema, and crawlable semantic HTML immediately.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { services } from '../src/data/services.ts'
import { projects } from '../src/data/projects.ts'
import { site } from '../src/data/site.ts'

const SITE_URL = site.url
const BASE_PATH = '/website'
const distDir = fileURLToPath(new URL('../dist', import.meta.url))
const postsDir = fileURLToPath(new URL('../public/data/posts', import.meta.url))
const blogIndexPath = fileURLToPath(new URL('../public/data/blog-index.json', import.meta.url))
const blogIndex = JSON.parse(readFileSync(blogIndexPath, 'utf-8'))
const blogPosts = blogIndex.map((item) => JSON.parse(readFileSync(`${postsDir}/${item.slug}.json`, 'utf-8')))
const template = readFileSync(`${distDir}/index.html`, 'utf-8')

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function orgSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: site.name,
    url: SITE_URL,
    logo: `${SITE_URL}/logo-512.png`,
    description: site.description,
    areaServed: ['Jaipur', 'Rajasthan', 'India'],
    address: {
      '@type': 'PostalAddress',
      addressLocality: site.location.city,
      addressRegion: site.location.state,
      addressCountry: site.location.country,
    },
    telephone: site.phone,
    email: site.email,
    sameAs: [site.social.instagram],
  }
}

function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

function renderHtml({ title, description, path, ogType = 'website', image = '', jsonLd = [], bodyHtml = '' }) {
  const fullTitle = title.includes(site.name) ? title : `${title} | ${site.name}`
  const canonical = `${SITE_URL}${path}`
  const ogImage = image ? `${SITE_URL}/${image.replace(/^\//, '')}` : ''
  const ldTags = jsonLd
    .map((obj) => `<script type="application/ld+json">${JSON.stringify(obj)}</script>`)
    .join('\n    ')

  const headInject = [
    `<link rel="canonical" href="${esc(canonical)}" />`,
    `<meta property="og:type" content="${esc(ogType)}" />`,
    `<meta property="og:title" content="${esc(fullTitle)}" />`,
    `<meta property="og:description" content="${esc(description)}" />`,
    `<meta property="og:url" content="${esc(canonical)}" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    ogImage ? `<meta property="og:image" content="${esc(ogImage)}" />` : '',
    `<meta name="twitter:card" content="${ogImage ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${esc(fullTitle)}" />`,
    `<meta name="twitter:description" content="${esc(description)}" />`,
    ogImage ? `<meta name="twitter:image" content="${esc(ogImage)}" />` : '',
    ldTags,
  ]
    .filter(Boolean)
    .join('\n    ')

  let html = template
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${esc(fullTitle)}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?\/>/,
      `<meta name="description" content="${esc(description)}" />`,
    )
    .replace('</head>', `    ${headInject}\n  </head>`)

  if (bodyHtml) {
    html = html.replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`)
  }
  return html
}

function writeRoute(routePath, html) {
  const clean = routePath.replace(/^\/+|\/+$/g, '')
  const outPath = clean ? `${distDir}/${clean}/index.html` : `${distDir}/index.html`
  mkdirSync(dirname(outPath), { recursive: true })
  writeFileSync(outPath, html, 'utf-8')
}

let count = 0

// 1. Static core pages
const staticPages = [
  {
    path: '/about/',
    title: 'About BIGCREATER65',
    description: 'Learn about BIGCREATER65 — a Jaipur-based software engineering and digital marketing studio serving businesses across India and globally.',
    h1: 'About BIGCREATER65',
  },
  {
    path: '/services/',
    title: 'Software Development & Digital Marketing Services',
    description: 'Custom software development, modern websites, web & mobile applications, CRM/ERP automation, SEO, and social media marketing.',
    h1: 'Software Development & Digital Marketing Services',
  },
  {
    path: '/portfolio/',
    title: 'Interactive Portfolio & Live Demos',
    description: 'Explore live interactive demos across CRM SaaS, e-commerce, healthcare, real estate, hospitality, and e-learning built by BIGCREATER65.',
    h1: 'Interactive Portfolio & Live Demos',
  },
  {
    path: '/contact/',
    title: 'Contact BIGCREATER65',
    description: 'Start a conversation with BIGCREATER65 about your custom software, website development, or digital marketing project.',
    h1: 'Contact BIGCREATER65',
  },
  {
    path: '/website-development-company-jaipur/',
    title: 'Website Development Company in Jaipur',
    description: 'Modern, fast, SEO-ready websites and custom web applications built in Jaipur, Rajasthan for local, national, and global businesses.',
    h1: 'Website Development Company in Jaipur',
  },
  {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    description: 'Privacy policy for BIGCREATER65.',
    h1: 'Privacy Policy',
  },
  {
    path: '/terms-and-conditions/',
    title: 'Terms & Conditions',
    description: 'Terms and conditions for BIGCREATER65.',
    h1: 'Terms & Conditions',
  },
]

for (const page of staticPages) {
  const html = renderHtml({
    title: page.title,
    description: page.description,
    path: page.path,
    jsonLd: [orgSchema(), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: page.h1, path: page.path }])],
    bodyHtml: `<main><h1>${esc(page.h1)}</h1><p>${esc(page.description)}</p></main>`,
  })
  writeRoute(page.path, html)
  count++
}

// 2. Blog index page with crawlable links to all articles
const sortedPosts = [...blogPosts].sort((a, b) => b.date.localeCompare(a.date))
const blogListItems = sortedPosts
  .map(
    (p) =>
      `<li><a href="${BASE_PATH}/blog/${esc(p.slug)}/">${esc(p.title)}</a> — ${esc(p.excerpt)}</li>`,
  )
  .join('')

writeRoute(
  '/blog/',
  renderHtml({
    title: 'Blog & Resources',
    description: `${blogPosts.length} practical, original articles on web development, custom software, SaaS, CRM automation, local SEO, and digital marketing.`,
    path: '/blog/',
    jsonLd: [orgSchema(), breadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }])],
    bodyHtml: `<main><h1>Blog &amp; Resources</h1><ul>${blogListItems}</ul></main>`,
  }),
)
count++

// 3. Individual blog posts with full semantic article HTML + Article + FAQPage schema
for (const post of blogPosts) {
  const path = `/blog/${post.slug}/`
  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDescription,
    datePublished: post.date,
    author: { '@type': 'Organization', name: post.author },
    publisher: { '@type': 'Organization', name: site.name, url: SITE_URL },
    mainEntityOfPage: `${SITE_URL}${path}`,
  }
  const schemas = [
    orgSchema(),
    articleLd,
    breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/blog/' },
      { name: post.title, path },
    ]),
  ]
  if (post.faqs && post.faqs.length > 0) {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: post.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    })
  }

  const sectionsHtml = post.sections
    .map((s) => {
      const h = s.heading ? `<h2>${esc(s.heading)}</h2>` : ''
      const ps = s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')
      return `<section>${h}${ps}</section>`
    })
    .join('')

  const takeawaysHtml =
    post.keyTakeaways && post.keyTakeaways.length > 0
      ? `<aside><h2>Key Takeaways</h2><ul>${post.keyTakeaways.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></aside>`
      : ''

  const checklistHtml =
    post.checklist && post.checklist.length > 0
      ? `<section><h2>Actionable Implementation Checklist</h2><ol>${post.checklist.map((c) => `<li>${esc(c)}</li>`).join('')}</ol></section>`
      : ''

  const faqHtml =
    post.faqs && post.faqs.length > 0
      ? `<section><h2>Frequently Asked Questions</h2>${post.faqs
          .map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`)
          .join('')}</section>`
      : ''

  const relatedLinks = post.related
    .map((slug) => {
      const target = blogPosts.find((p) => p.slug === slug)
      return target ? `<li><a href="${BASE_PATH}/blog/${esc(target.slug)}/">${esc(target.title)}</a></li>` : ''
    })
    .filter(Boolean)
    .join('')

  const bodyHtml = `<main><article><h1>${esc(post.title)}</h1><p>${esc(post.excerpt)}</p>${takeawaysHtml}${sectionsHtml}${checklistHtml}${faqHtml}${
    relatedLinks ? `<aside><h2>Related Articles</h2><ul>${relatedLinks}</ul></aside>` : ''
  }</article></main>`

  writeRoute(
    path,
    renderHtml({
      title: post.title,
      description: post.metaDescription,
      path,
      ogType: 'article',
      image: `images/blog/${post.slug}.svg`,
      jsonLd: schemas,
      bodyHtml,
    }),
  )
  count++
}

// 4. Service pages
for (const service of services) {
  const path = `/${service.slug}/`
  const serviceLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: service.title,
    description: service.metaDescription,
    provider: { '@type': 'ProfessionalService', name: site.name, url: SITE_URL },
    areaServed: ['Jaipur', 'Rajasthan', 'India'],
    url: `${SITE_URL}${path}`,
  }
  writeRoute(
    path,
    renderHtml({
      title: service.title,
      description: service.metaDescription,
      path,
      jsonLd: [
        orgSchema(),
        serviceLd,
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Services', path: '/services/' },
          { name: service.title, path },
        ]),
      ],
      bodyHtml: `<main><h1>${esc(service.title)}</h1><p>${esc(service.metaDescription)}</p></main>`,
    }),
  )
  count++
}

// 5. Portfolio project pages
for (const project of projects) {
  const path = `/portfolio/${project.slug}/`
  const title = `${project.name} — ${project.category}`
  const desc = project.shortDescription || project.description || project.name
  writeRoute(
    path,
    renderHtml({
      title,
      description: desc,
      path,
      jsonLd: [
        orgSchema(),
        breadcrumbSchema([
          { name: 'Home', path: '/' },
          { name: 'Portfolio', path: '/portfolio/' },
          { name: project.name, path },
        ]),
      ],
      bodyHtml: `<main><h1>${esc(project.name)}</h1><p>${esc(desc)}</p><p>${esc(project.description || '')}</p></main>`,
    }),
  )
  count++
}

console.log(`Pre-rendered ${count} static HTTP 200 HTML routes into dist/`)
