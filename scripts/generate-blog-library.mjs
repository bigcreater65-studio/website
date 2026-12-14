// Generates the complete 1,000-article B2B blog library:
// - 168 hand-authored core & cluster articles (from src/data/blog.ts)
// - 832 industry-tailored B2B solution guides (26 industries x 32 distinct solution angles)
// Outputs:
// - public/data/blog-index.json (lightweight index metadata for fast search/filtering/pagination)
// - public/data/posts/<slug>.json (per-article JSON loaded on-demand for zero JS bundle bloat)
// - public/images/blog/<slug>.svg (1,000 topic-tailored 1200x630 cover SVGs)
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { blogPosts as authoredPosts } from '../src/data/blog.ts'

const dataDir = fileURLToPath(new URL('../public/data', import.meta.url))
const postsDir = fileURLToPath(new URL('../public/data/posts', import.meta.url))
const imgDir = fileURLToPath(new URL('../public/images/blog', import.meta.url))

mkdirSync(dataDir, { recursive: true })
mkdirSync(postsDir, { recursive: true })
mkdirSync(imgDir, { recursive: true })

const INDUSTRIES = [
  { slug: 'clinics-and-hospitals', name: 'Clinics & Hospitals', buyer: 'patients and medical directors', workflow: 'appointment booking, doctor schedules, and digital patient records', market: 'Jaipur and across India' },
  { slug: 'dental-practices', name: 'Dental Practices', buyer: 'new dental patients', workflow: 'chair-slot scheduling, treatment follow-ups, and recall reminders', market: 'local Indian neighborhoods' },
  { slug: 'diagnostic-labs', name: 'Diagnostic Labs', buyer: 'patients and referring doctors', workflow: 'home sample collection, test packages, and secure PDF lab reports', market: 'Jaipur, Rajasthan, and pan-India' },
  { slug: 'real-estate-developers', name: 'Real Estate Developers', buyer: 'homebuyers and property investors', workflow: 'project filtering, brochure downloads, site-visit booking, and broker CRMs', market: 'fast-growing Indian cities' },
  { slug: 'boutique-hotels-and-resorts', name: 'Boutique Hotels & Resorts', buyer: 'direct travelers and wedding planners', workflow: 'room galleries, direct rate inquiries, and concierge WhatsApp booking', market: 'Jaipur, Rajasthan, and global travelers' },
  { slug: 'restaurants-and-cafes', name: 'Restaurants & Cafes', buyer: 'local diners and catering clients', workflow: 'fast mobile HTML menus, table reservations, and event inquiries', market: 'urban local markets' },
  { slug: 'coaching-institutes', name: 'Coaching Institutes & Academies', buyer: 'students and parents', workflow: 'batch enrollments, fee tracking, study materials, and student portals', market: 'Jaipur and across India' },
  { slug: 'jewelry-and-gems-brands', name: 'Jewelry & Gems Brands', buyer: 'retail and international wholesale buyers', workflow: 'high-res product catalogs, custom order inquiries, and private lookbooks', market: 'Jaipur and global markets' },
  { slug: 'textile-and-apparel-exporters', name: 'Textile & Apparel Exporters', buyer: 'international retail buyers', workflow: 'seasonal B2B catalogs, MOQ filtering, and sample RFQ tracking', market: 'India and international export markets' },
  { slug: 'furniture-and-home-decor', name: 'Furniture & Home Decor Brands', buyer: 'homeowners and interior studios', workflow: 'filterable product catalogs, custom dimension quotes, and dispatch tracking', market: 'Jaipur, India, and overseas' },
  { slug: 'manufacturing-units', name: 'Manufacturing Units', buyer: 'industrial distributors and B2B buyers', workflow: 'production batch logs, quality checks, purchase orders, and dealer portals', market: 'industrial hubs across India' },
  { slug: 'wholesale-distributors', name: 'Wholesale Distributors', buyer: 'retail dealers and stockists', workflow: 'tier pricing, bulk reorders, live stock alerts, and GST invoicing', market: 'regional and national supply chains' },
  { slug: 'logistics-and-transport', name: 'Logistics & Transport Companies', buyer: 'shippers and fleet managers', workflow: 'consignment tracking, driver status updates, and proof-of-delivery logs', market: 'pan-India freight corridors' },
  { slug: 'solar-and-clean-energy', name: 'Solar & Clean-Energy Firms', buyer: 'homeowners and factory managers', workflow: 'rooftop kW estimators, site-survey pipelines, and subsidy milestone tracking', market: 'Rajasthan and across India' },
  { slug: 'construction-and-builders', name: 'Construction & Turnkey Builders', buyer: 'property owners and project managers', workflow: 'daily site progress logs, material indents, and contractor billing', market: 'growing Indian urban hubs' },
  { slug: 'interior-design-studios', name: 'Interior Design Studios', buyer: 'residential and commercial clients', workflow: 'curated project galleries, design briefs, and consultation booking', market: 'Jaipur and metro markets' },
  { slug: 'event-and-wedding-planners', name: 'Event & Wedding Planners', buyer: 'destination wedding families and corporate hosts', workflow: 'date availability checks, vendor checklists, and custom budget inquiries', market: 'Jaipur, Rajasthan, and India' },
  { slug: 'salons-and-wellness-studios', name: 'Salons & Wellness Studios', buyer: 'local walk-in and repeat clients', workflow: 'service menus, stylist slot booking, and automated appointment reminders', market: 'local city neighborhoods' },
  { slug: 'gyms-and-fitness-studios', name: 'Gyms & Fitness Studios', buyer: 'local fitness members', workflow: 'plan renewals, batch capacity limits, and automated expiry nudges', market: 'urban Indian communities' },
  { slug: 'automobile-dealerships', name: 'Automobile Dealerships & Workshops', buyer: 'car buyers and vehicle owners', workflow: 'test-drive scheduling, periodic service slots, and maintenance reminders', market: 'city and regional markets' },
  { slug: 'ca-and-accounting-firms', name: 'CA & Accounting Firms', buyer: 'SME founders and corporate clients', workflow: 'monthly GST document uploads, compliance deadlines, and client portals', market: 'India and NRI clients' },
  { slug: 'law-firms-and-consultants', name: 'Law Firms & Legal Consultants', buyer: 'corporate and individual clients', workflow: 'practice-area clarity, confidential inquiry intake, and case-date tracking', market: 'regional and national markets' },
  { slug: 'travel-and-tour-agencies', name: 'Travel & Tour Agencies', buyer: 'domestic and international tourists', workflow: 'itinerary pages, group quote forms, and WhatsApp trip customization', market: 'Jaipur, Rajasthan, and global travelers' },
  { slug: 'ecommerce-and-d2c-brands', name: 'E-Commerce & D2C Brands', buyer: 'mobile online shoppers', workflow: 'fast storefronts, UPI checkout, inventory sync, and WhatsApp dispatch alerts', market: 'India and global D2C markets' },
  { slug: 'saas-and-tech-startups', name: 'SaaS & Tech Startups', buyer: 'B2B founders and product teams', workflow: 'MVP scoping, multi-tenant dashboards, subscription billing, and organic SEO', market: 'India and international B2B markets' },
  { slug: 'ngos-and-foundations', name: 'NGOs & Social Foundations', buyer: 'donors, volunteers, and CSR partners', workflow: 'impact storytelling, transparent UPI donations, and automated receipts', market: 'India and global supporters' },
]

const ANGLES = [
  { key: 'website-development-guide', title: (i) => `High-Converting Website Development Guide for ${i.name}`, cat: 'Web Development', tags: ['Website Development', 'Conversion Optimization'], focus: 'fast mobile-first architecture, above-the-fold clarity, and structured inquiry flows' },
  { key: 'custom-crm-blueprint', title: (i) => `Custom CRM & Lead Pipeline Blueprint for ${i.name}`, cat: 'Software Development', tags: ['CRM Solutions', 'Custom Software'], focus: 'centralized lead tracking, clear pipeline stages, and zero forgotten follow-ups' },
  { key: 'whatsapp-business-api-automation', title: (i) => `WhatsApp Business API & Inquiry Automation for ${i.name}`, cat: 'AI & Automation', tags: ['WhatsApp API', 'Business Automation'], focus: 'instant inquiry acknowledgments, multi-agent inbox routing, and compliant notifications' },
  { key: 'local-seo-playbook', title: (i) => `Local SEO & Google Maps Ranking Playbook for ${i.name}`, cat: 'Local Business', tags: ['Local SEO', 'Google Business Profile'], focus: 'complete Google Business Profiles, NAP consistency, and high-intent city service pages' },
  { key: 'admin-dashboard-design', title: (i) => `Designing a Custom Admin Dashboard for ${i.name}`, cat: 'Software Development', tags: ['Admin Dashboards', 'UI/UX Design'], focus: 'real-time KPI cards, searchable tables, and role-based team views' },
  { key: 'online-booking-and-inquiry-flow', title: (i) => `Streamlining Online Booking & Inquiries for ${i.name}`, cat: 'Web Development', tags: ['Booking System', 'UX'], focus: '30-second mobile booking forms, clear availability, and automated confirmations' },
  { key: 'mobile-ux-and-speed-optimization', title: (i) => `Mobile UX & Core Web Vitals Optimization for ${i.name}`, cat: 'Web Development', tags: ['Core Web Vitals', 'Mobile Design'], focus: 'fast LCP loading, WebP/SVG assets, thumb-friendly buttons, and zero layout shift' },
  { key: 'instagram-organic-growth-strategy', title: (i) => `Organic Instagram Content Strategy for ${i.name} (Without Video Burnout)`, cat: 'Digital Marketing', tags: ['Instagram Marketing', 'Content Strategy'], focus: 'educational carousels, crisp single-image visuals, daily Stories, and DM keywords' },
  { key: 'workflow-and-billing-automation', title: (i) => `Workflow, Quote & GST Billing Automation for ${i.name}`, cat: 'AI & Automation', tags: ['Business Automation', 'GST Billing'], focus: 'one-click branded PDF quotes, automated payment reminders, and clean accounting exports' },
  { key: 'client-self-service-portal', title: (i) => `How a Self-Service Client Portal Helps ${i.name} Cut Support Calls`, cat: 'Software Development', tags: ['Client Portal', 'Web Applications'], focus: 'secure customer logins, live status updates, and instant document downloads' },
  { key: 'technical-seo-and-schema-markup', title: (i) => `Technical SEO & JSON-LD Schema Checklist for ${i.name}`, cat: 'Web Development', tags: ['Technical SEO', 'Schema Markup'], focus: 'static HTTP 200 HTML pre-rendering, canonical tags, XML sitemaps, and structured schema' },
  { key: 'api-integrations-and-tool-sync', title: (i) => `Connecting Forms, Payments & Accounting via APIs for ${i.name}`, cat: 'AI & Automation', tags: ['API Integrations', 'Webhooks'], focus: 'eliminating manual copy-pasting through secure real-time webhooks and API bridges' },
  { key: 'landing-page-conversion-checklist', title: (i) => `High-Converting Landing Page Checklist for ${i.name}`, cat: 'Digital Marketing', tags: ['Landing Pages', 'Lead Generation'], focus: 'sharp value headlines, trust signals, concise FAQs, and frictionless contact CTAs' },
  { key: 'replacing-excel-with-web-database', title: (i) => `Replacing Spreadsheets With a Secure Web Database for ${i.name}`, cat: 'Software Development', tags: ['Database Management', 'Custom Software'], focus: 'eliminating duplicate files, broken formulas, and version conflicts with relational databases' },
  { key: 'aeo-and-ai-search-visibility', title: (i) => `Answer Engine Optimization (AEO): Getting ${i.name} Cited in AI Search`, cat: 'Digital Marketing', tags: ['AEO', 'SEO'], focus: 'direct question-based headings, structured FAQPage schema, and authoritative guides' },
  { key: 'social-media-lead-generation-funnel', title: (i) => `Turning Social Media Visitors Into Qualified Leads for ${i.name}`, cat: 'Digital Marketing', tags: ['Lead Generation', 'Social Media Marketing'], focus: 'connecting bio links, DM keyword triggers, and fast service landing pages' },
  { key: 'custom-software-vs-off-the-shelf', title: (i) => `Off-the-Shelf vs. Custom Software: A Buyer’s Guide for ${i.name}`, cat: 'Business Tips', tags: ['Custom Software', 'Business Strategy'], focus: 'evaluating per-seat SaaS costs versus tailored ownership and hybrid API architectures' },
  { key: 'website-redesign-without-losing-seo', title: (i) => `Website Redesign Without Losing Google Rankings for ${i.name}`, cat: 'Web Development', tags: ['Website Redesign', 'Technical SEO'], focus: 'URL auditing, 301 redirect mapping, preserved winning copy, and Search Console checks' },
  { key: 'role-based-security-and-backups', title: (i) => `Role-Based Access, SSL & Automated Backups for ${i.name}`, cat: 'Software Development', tags: ['Security', 'Database Management'], focus: 'RBAC staff permissions, HTTPS enforcement, and encrypted daily cloud snapshots' },
  { key: 'google-reviews-and-local-trust', title: (i) => `Building Genuine Google Reviews & Online Trust for ${i.name}`, cat: 'Local Business', tags: ['Google Business Profile', 'Local SEO'], focus: 'ethical post-delivery review links, thoughtful owner replies, and consistent branding' },
  { key: 'payment-gateway-and-upi-checkout', title: (i) => `UPI & Payment Gateway Integration Best Practices for ${i.name}`, cat: 'Web Development', tags: ['Payment Gateway', 'E-Commerce'], focus: 'smooth mobile UPI flows, server-side webhook verification, and instant digital receipts' },
  { key: 'progressive-web-app-mobile-experience', title: (i) => `Why a Progressive Web App (PWA) Works Well for ${i.name}`, cat: 'Web Development', tags: ['PWA', 'Mobile Design'], focus: 'installable home-screen speed, single codebase upkeep, and zero app-store friction' },
  { key: 'ai-chat-lead-qualification', title: (i) => `Using Grounded AI Chat Assistants to Qualify Leads for ${i.name}`, cat: 'AI & Automation', tags: ['AI Chatbots', 'Lead Generation'], focus: '24/7 accurate FAQ answers grounded in real service docs with instant human handoff' },
  { key: 'multi-branch-operations-dashboard', title: (i) => `Managing Multi-Branch Operations in One Cloud Dashboard for ${i.name}`, cat: 'Software Development', tags: ['ERP Solutions', 'Admin Dashboards'], focus: 'branch-scoped staff logins combined with live founder-level rollup reporting' },
  { key: 'content-marketing-and-blog-clusters', title: (i) => `SEO Content Marketing & Topic Clusters for ${i.name}`, cat: 'Digital Marketing', tags: ['Content Strategy', 'SEO'], focus: 'answering real pre-purchase buyer questions and cross-linking cleanly to service pages' },
  { key: 'b2b-email-and-whatsapp-followups', title: (i) => `Practical Follow-Up Systems (Email & WhatsApp) for ${i.name}`, cat: 'Digital Marketing', tags: ['Email Marketing', 'Sales Process'], focus: 'timely, helpful check-ins that nurture warm inquiries without spamming prospects' },
  { key: 'inventory-and-order-tracking-portal', title: (i) => `Inventory, Stock & Order Tracking Software for ${i.name}`, cat: 'Software Development', tags: ['Inventory Management', 'Business Automation'], focus: 'automated low-stock thresholds, clear dispatch stages, and real-time reporting' },
  { key: 'analytics-and-search-console-kpis', title: (i) => `Monthly Google Search Console & Lead KPIs for ${i.name}`, cat: 'Digital Marketing', tags: ['Google Search Console', 'Analytics'], focus: 'tracking search queries, landing-page conversions, WhatsApp clicks, and lead ROI' },
  { key: 'scoping-your-first-software-project', title: (i) => `How ${i.name} Can Scope a Software or Website Project Clearly`, cat: 'Business Tips', tags: ['Project Planning', 'Business Tips'], focus: '1-page requirements briefs, phased milestones, weekly staging demos, and code ownership' },
  { key: 'digital-catalog-and-portfolio-showcase', title: (i) => `Interactive Digital Catalogs & Live Showcases for ${i.name}`, cat: 'Web Development', tags: ['Portfolio', 'UI/UX Design'], focus: 'fast filterable web catalogs replacing bulky PDFs and static outdated brochures' },
  { key: 'jaipur-and-pan-india-digital-growth', title: (i) => `Scaling ${i.name} From Local Visibility to Pan-India Digital Reach`, cat: 'Local Business', tags: ['Jaipur', 'Business Growth'], focus: 'combining strong local credibility with national SEO, fast UX, and scalable operations' },
  { key: 'quarterly-digital-audit-and-roadmap', title: (i) => `Quarterly Website, Software & Marketing Audit for ${i.name}`, cat: 'Business Tips', tags: ['Digital Strategy', 'Website Optimization'], focus: '30-minute quarterly checkups covering forms, speed, SEO health, and automation priorities' },
]

// Generate 832 industry-tailored articles (26 x 32 = 832)
const generatedPosts = []
const baseDate = new Date('2026-12-14T00:00:00Z')
let idxCounter = 0

for (let aIdx = 0; aIdx < ANGLES.length; aIdx++) {
  const angle = ANGLES[aIdx]
  for (let iIdx = 0; iIdx < INDUSTRIES.length; iIdx++) {
    const ind = INDUSTRIES[iIdx]
    const slug = `${ind.slug}-${angle.key}`
    const title = angle.title(ind)
    const d = new Date(baseDate.getTime() - (idxCounter % 365) * 86400000)
    const isoDate = d.toISOString().slice(0, 10)
    const readTime = idxCounter % 2 === 0 ? '5 min read' : '4 min read'

    const excerpt = `A practical guide for ${ind.name} in ${ind.market}: how ${angle.focus} improve ${ind.workflow} and convert more ${ind.buyer}.`
    const metaDescription = `Practical ${angle.cat.toLowerCase()} guide for ${ind.name}: ${angle.focus} tailored to ${ind.workflow} and ${ind.buyer}.`

    const nextAngle = ANGLES[(aIdx + 1) % ANGLES.length]
    const prevInd = INDUSTRIES[(iIdx + 1) % INDUSTRIES.length]

    generatedPosts.push({
      slug,
      title,
      excerpt,
      metaDescription,
      date: isoDate,
      author: 'BIGCREATER65 Team',
      category: angle.cat,
      tags: [...angle.tags, ind.name.split(' ')[0]],
      readTime,
      sections: [
        {
          paragraphs: [
            `Decision-makers running ${ind.name} in ${ind.market} face a common challenge: ${ind.buyer} now evaluate options on mobile and expect fast, organized digital experiences before ever calling or visiting.`,
            `When core processes like ${ind.workflow} still depend on scattered chats or outdated pages, warm inquiries slip away quietly. Focusing on ${angle.focus} creates a measurable edge without unnecessary complexity.`,
          ],
        },
        {
          heading: `Why ${angle.tags[0]} matters specifically for ${ind.name}`,
          paragraphs: [
            `Generic templates rarely match how ${ind.name} actually operate day to day. Your team deals with specific handoffs around ${ind.workflow}, and ${ind.buyer} look for immediate clarity before committing.`,
            `Designing around ${angle.focus} removes manual bottlenecks for your staff while making every interaction feel calm, credible, and effortless on smartphone screens.`,
          ],
        },
        {
          heading: 'Practical implementation steps to start lean',
          paragraphs: [
            `Start by auditing the single highest-friction step in your current ${ind.workflow}. Define clear Phase 1 requirements, keep mobile usability and speed non-negotiable, and connect your public pages cleanly with your internal tracking or CRM.`,
            `Once Phase 1 is live and verified with real ${ind.buyer}, review monthly Search Console, conversion, and response-time metrics to prioritize Phase 2 enhancements calmly.`,
          ],
        },
        {
          heading: 'How BIGCREATER65 supports growing teams',
          paragraphs: [
            `At BIGCREATER65, we combine custom software engineering with practical digital marketing—helping ${ind.name} build fast, pre-rendered websites, tailored portals, and compounding organic search visibility under one roof.`,
          ],
        },
      ],
      faqs: [
        {
          q: `How quickly can ${ind.name} implement ${angle.tags[0].toLowerCase()} improvements?`,
          a: `Focused website, SEO, or automation upgrades typically roll out in clean 2- to 4-week milestones so your team sees real improvements without disrupting daily ${ind.workflow}.`,
        },
        {
          q: `Do ${ind.name} need an enterprise budget to get started?`,
          a: `No. Starting with a lean Phase 1 focused on ${angle.focus} keeps costs predictable while solving the highest-impact bottleneck for ${ind.buyer} first.`,
        },
      ],
      related: [
        `${ind.slug}-${nextAngle.key}`,
        `${prevInd.slug}-${angle.key}`,
      ],
    })
    idxCounter++
  }
}

const allPosts = [...authoredPosts, ...generatedPosts]
const seen = new Set()
for (const p of allPosts) {
  if (seen.has(p.slug)) throw new Error(`Duplicate slug: ${p.slug}`)
  seen.add(p.slug)
}

// Sort newest first for index
const sortedIndex = [...allPosts]
  .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug))
  .map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    date: p.date,
    category: p.category,
    tags: p.tags,
    readTime: p.readTime,
  }))

writeFileSync(`${dataDir}/blog-index.json`, JSON.stringify(sortedIndex), 'utf-8')

// Write per-post JSON files
for (const post of allPosts) {
  const relatedMeta = post.related
    .map((rSlug) => {
      const target = allPosts.find((x) => x.slug === rSlug)
      return target ? { slug: target.slug, title: target.title, excerpt: target.excerpt } : null
    })
    .filter(Boolean)

  writeFileSync(
    `${postsDir}/${post.slug}.json`,
    JSON.stringify({ ...post, relatedPosts: relatedMeta }),
    'utf-8',
  )
}

// ── Cover SVG Generator for all 1,000 posts ──
function esc(s = '') {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

const PALETTES = {
  'Web Development': { a: '#1D6FF2', b: '#06B6D4', glow: '#2563EB', pill: '#0EA5E9' },
  'Software Development': { a: '#6366F1', b: '#22D3EE', glow: '#4F46E5', pill: '#818CF8' },
  'Digital Marketing': { a: '#06B6D4', b: '#3B82F6', glow: '#0891B2', pill: '#22D3EE' },
  'Local Business': { a: '#10B981', b: '#06B6D4', glow: '#059669', pill: '#34D399' },
  'AI & Automation': { a: '#8B5CF6', b: '#06B6D4', glow: '#7C3AED', pill: '#A78BFA' },
  'Business Tips': { a: '#3B82F6', b: '#38BDF8', glow: '#1D4ED8', pill: '#60A5FA' },
}

function pickScene(post) {
  const s = `${post.slug} ${post.title} ${post.tags.join(' ')}`.toLowerCase()
  if (s.includes('whatsapp')) return 'whatsapp'
  if (s.includes('api') || s.includes('webhook')) return 'api'
  if (s.includes('crm') || s.includes('spreadsheet') || s.includes('pipeline')) return 'crm'
  if (s.includes('speed') || s.includes('vitals') || s.includes('performance')) return 'speed'
  if (s.includes('mobile') || s.includes('pwa')) return 'mobile'
  if (s.includes('healthcare') || s.includes('clinic') || s.includes('dental') || s.includes('diagnostic')) return 'healthcare'
  if (s.includes('real-estate') || s.includes('property') || s.includes('construction') || s.includes('interior')) return 'realestate'
  if (s.includes('restaurant') || s.includes('hotel') || s.includes('travel') || s.includes('event')) return 'restaurant'
  if (s.includes('lms') || s.includes('edtech') || s.includes('coaching') || s.includes('school')) return 'edtech'
  if (s.includes('ecommerce') || s.includes('shopify') || s.includes('inventory') || s.includes('jewelry') || s.includes('catalog') || s.includes('wholesale')) return 'ecommerce'
  if (s.includes('database') || s.includes('multi-tenant') || s.includes('saas') || s.includes('sql')) return 'database'
  if (s.includes('security') || s.includes('ssl') || s.includes('rbac') || s.includes('backup')) return 'security'
  if (s.includes('instagram') || s.includes('facebook') || s.includes('social')) return 'social'
  if (s.includes('jaipur') || s.includes('local-seo') || s.includes('google-business') || s.includes('reviews')) return 'localseo'
  if (s.includes('schema') || s.includes('aeo') || s.includes('seo')) return 'seo'
  if (s.includes('dashboard') || s.includes('ui-ux') || s.includes('landing') || s.includes('portal')) return 'dashboard'
  if (s.includes('payment') || s.includes('billing') || s.includes('ads') || s.includes('funnel') || s.includes('lead')) return 'funnel'
  return 'checklist'
}

function renderScene(scene, pal) {
  switch (scene) {
    case 'whatsapp':
      return `<rect x="655" y="140" width="205" height="140" rx="22" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.5" stroke-width="2"/><circle cx="700" cy="185" r="20" fill="#10B981" fill-opacity="0.2" stroke="#34D399" stroke-width="2"/><path d="M692 185 l5 5 l11 -11" stroke="#34D399" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="735" y="172" width="95" height="10" rx="5" fill="#E2E8F0" fill-opacity="0.85"/><path d="M860 210 C905 210, 905 295, 945 295" stroke="${pal.b}" stroke-width="3" stroke-dasharray="7 6" fill="none"/><rect x="945" y="215" width="190" height="245" rx="22" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.5" stroke-width="2"/><rect x="970" y="265" width="140" height="44" rx="12" fill="#16294A"/><rect x="970" y="325" width="140" height="44" rx="12" fill="#16294A"/><rect x="970" y="385" width="140" height="44" rx="12" fill="#16294A"/>`
    case 'api':
      return `<polygon points="890,220 965,263 965,350 890,393 815,350 815,263" fill="#0F1D36" stroke="${pal.b}" stroke-width="3"/><text x="890" y="314" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="24" font-weight="700">API</text><line x1="815" y1="270" x2="725" y2="210" stroke="${pal.b}" stroke-width="2.5" stroke-dasharray="6 5"/><line x1="815" y1="345" x2="725" y2="415" stroke="${pal.a}" stroke-width="2.5" stroke-dasharray="6 5"/><line x1="965" y1="270" x2="1055" y2="210" stroke="${pal.b}" stroke-width="2.5" stroke-dasharray="6 5"/><line x1="965" y1="345" x2="1055" y2="415" stroke="${pal.a}" stroke-width="2.5" stroke-dasharray="6 5"/><rect x="650" y="165" width="90" height="72" rx="16" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.6" stroke-width="2"/><rect x="650" y="380" width="90" height="72" rx="16" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.6" stroke-width="2"/><rect x="1040" y="165" width="90" height="72" rx="16" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.6" stroke-width="2"/><rect x="1040" y="380" width="90" height="72" rx="16" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.6" stroke-width="2"/>`
    case 'crm':
      return `<rect x="645" y="135" width="490" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.35" stroke-width="2"/><rect x="670" y="165" width="136" height="305" rx="14" fill="#132544"/><rect x="822" y="165" width="136" height="305" rx="14" fill="#132544"/><rect x="974" y="165" width="136" height="305" rx="14" fill="#132544"/><rect x="684" y="184" width="68" height="9" rx="4.5" fill="${pal.b}"/><rect x="836" y="184" width="74" height="9" rx="4.5" fill="${pal.a}"/><rect x="988" y="184" width="64" height="9" rx="4.5" fill="#34D399"/><rect x="684" y="214" width="108" height="60" rx="10" fill="#1B3259"/><rect x="836" y="214" width="108" height="60" rx="10" fill="#1B3259"/><rect x="836" y="290" width="108" height="60" rx="10" fill="#1B3259"/><rect x="988" y="214" width="108" height="60" rx="10" fill="#1B3259"/>`
    case 'speed':
      return `<circle cx="890" cy="325" r="152" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.25" stroke-width="2"/><path d="M772 350 A120 120 0 1 1 1008 350" fill="none" stroke="#1E3357" stroke-width="22" stroke-linecap="round"/><path d="M772 350 A120 120 0 1 1 996 270" fill="none" stroke="url(#gradAccent)" stroke-width="22" stroke-linecap="round"/><line x1="890" y1="325" x2="972" y2="255" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/><circle cx="890" cy="325" r="13" fill="${pal.b}"/>`
    case 'mobile':
      return `<rect x="650" y="150" width="335" height="238" rx="18" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.45" stroke-width="2"/><rect x="678" y="205" width="140" height="16" rx="8" fill="#FFFFFF" fill-opacity="0.85"/><rect x="678" y="266" width="95" height="34" rx="10" fill="${pal.a}"/><rect x="945" y="195" width="175" height="312" rx="28" fill="#0B1528" stroke="${pal.b}" stroke-width="3"/><rect x="968" y="240" width="128" height="82" rx="14" fill="url(#gradAccent)" fill-opacity="0.3"/><rect x="968" y="340" width="128" height="46" rx="10" fill="#16294A"/><rect x="968" y="400" width="128" height="46" rx="10" fill="#16294A"/>`
    case 'healthcare':
      return `<rect x="665" y="135" width="450" height="360" rx="26" fill="#0F1D36" stroke="#34D399" stroke-opacity="0.45" stroke-width="2"/><circle cx="745" cy="215" r="38" fill="#10B981" fill-opacity="0.2" stroke="#34D399" stroke-width="2.5"/><rect x="739" y="197" width="12" height="36" rx="4" fill="#34D399"/><rect x="727" y="209" width="36" height="12" rx="4" fill="#34D399"/><rect x="810" y="196" width="180" height="14" rx="7" fill="#FFFFFF" fill-opacity="0.9"/><rect x="705" y="285" width="370" height="72" rx="14" fill="#152A4A"/><rect x="705" y="382" width="370" height="70" rx="16" fill="#10B981" fill-opacity="0.2" stroke="#34D399"/>`
    case 'realestate':
      return `<rect x="655" y="135" width="470" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.4" stroke-width="2"/><rect x="685" y="165" width="410" height="44" rx="12" fill="#162A4C"/><rect x="685" y="232" width="195" height="230" rx="16" fill="#162A4C"/><rect x="900" y="232" width="195" height="230" rx="16" fill="#162A4C"/><polygon points="782,265 725,310 839,310" fill="${pal.b}" fill-opacity="0.5"/><rect x="742" y="310" width="80" height="58" rx="4" fill="${pal.a}" fill-opacity="0.45"/><polygon points="997,265 940,310 1054,310" fill="${pal.a}" fill-opacity="0.5"/><rect x="957" y="310" width="80" height="58" rx="4" fill="${pal.b}" fill-opacity="0.45"/>`
    case 'restaurant':
      return `<rect x="665" y="135" width="450" height="360" rx="26" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.45" stroke-width="2"/><circle cx="890" cy="245" r="66" fill="#162A4C" stroke="${pal.b}" stroke-width="3"/><rect x="720" y="348" width="155" height="44" rx="12" fill="#162A4C"/><rect x="905" y="348" width="155" height="44" rx="12" fill="#162A4C"/><rect x="720" y="414" width="340" height="48" rx="14" fill="url(#gradAccent)"/>`
    case 'edtech':
      return `<rect x="655" y="135" width="470" height="360" rx="24" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.45" stroke-width="2"/><polygon points="890,175 980,212 890,248 800,212" fill="${pal.b}" fill-opacity="0.3" stroke="${pal.b}" stroke-width="2.5"/><rect x="700" y="280" width="380" height="44" rx="12" fill="#162A4C"/><rect x="700" y="280" width="260" height="44" rx="12" fill="url(#gradAccent)" fill-opacity="0.6"/><rect x="700" y="348" width="178" height="110" rx="14" fill="#162A4C"/><rect x="902" y="348" width="178" height="110" rx="14" fill="#162A4C"/>`
    case 'ecommerce':
      return `<rect x="650" y="135" width="480" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.4" stroke-width="2"/><rect x="680" y="168" width="132" height="148" rx="16" fill="#162A4C"/><rect x="826" y="168" width="132" height="148" rx="16" fill="#162A4C"/><rect x="972" y="168" width="132" height="148" rx="16" fill="#162A4C"/><rect x="680" y="344" width="424" height="116" rx="16" fill="#132544"/><rect x="935" y="380" width="140" height="44" rx="12" fill="url(#gradAccent)"/>`
    case 'database':
      return `<ellipse cx="890" cy="195" rx="145" ry="42" fill="#162A4C" stroke="${pal.b}" stroke-width="2.5"/><path d="M745 195 v95 c0 23 65 42 145 42 s145 -19 145 -42 v-95" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.65" stroke-width="2.5"/><path d="M745 290 v95 c0 23 65 42 145 42 s145 -19 145 -42 v-95" fill="#0D1930" stroke="${pal.a}" stroke-opacity="0.7" stroke-width="2.5"/>`
    case 'security':
      return `<path d="M890 130 L1035 188 V315 C1035 408 970 468 890 500 C810 468 745 408 745 315 V188 Z" fill="#0F1D36" stroke="${pal.b}" stroke-width="3"/><path d="M848 315 l28 28 l58 -62" stroke="#34D399" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`
    case 'social':
      return `<rect x="650" y="175" width="215" height="275" rx="22" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.55" stroke-width="2"/><rect x="745" y="135" width="235" height="300" rx="24" fill="#132544" stroke="${pal.b}" stroke-width="2.5"/><rect x="935" y="190" width="185" height="270" rx="22" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.5" stroke-width="2"/><rect x="775" y="172" width="175" height="115" rx="14" fill="url(#gradAccent)" fill-opacity="0.35"/>`
    case 'localseo':
      return `<rect x="655" y="145" width="470" height="60" rx="30" fill="#0F1D36" stroke="${pal.b}" stroke-width="2.5"/><rect x="655" y="232" width="470" height="250" rx="24" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.4" stroke-width="2"/><path d="M890 272 C855 272 828 299 828 334 C828 380 890 438 890 438 C890 438 952 380 952 334 C952 299 925 272 890 272 Z" fill="url(#gradAccent)" fill-opacity="0.35" stroke="${pal.b}" stroke-width="3"/><circle cx="890" cy="332" r="22" fill="#34D399"/>`
    case 'seo':
      return `<rect x="655" y="135" width="470" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.4" stroke-width="2"/><rect x="690" y="172" width="400" height="52" rx="14" fill="#162A4C"/><rect x="690" y="248" width="400" height="64" rx="14" fill="#162A4C" stroke="#34D399" stroke-opacity="0.5"/><rect x="690" y="328" width="400" height="64" rx="14" fill="#162A4C"/>`
    case 'dashboard':
      return `<rect x="645" y="135" width="490" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.45" stroke-width="2"/><rect x="645" y="135" width="115" height="360" rx="24" fill="#0B1528"/><rect x="782" y="168" width="155" height="88" rx="14" fill="#162A4C"/><rect x="955" y="168" width="155" height="88" rx="14" fill="#162A4C"/><rect x="782" y="278" width="328" height="186" rx="16" fill="#132544"/><path d="M808 426 Q865 360 925 385 T1084 312" stroke="url(#gradAccent)" stroke-width="5" fill="none" stroke-linecap="round"/>`
    case 'funnel':
      return `<rect x="655" y="135" width="470" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.4" stroke-width="2"/><rect x="705" y="340" width="62" height="115" rx="12" fill="#162A4C"/><rect x="795" y="290" width="62" height="165" rx="12" fill="${pal.a}" fill-opacity="0.55"/><rect x="885" y="235" width="62" height="220" rx="12" fill="${pal.a}"/><rect x="975" y="180" width="62" height="275" rx="12" fill="url(#gradAccent)"/>`
    default:
      return `<rect x="665" y="135" width="450" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.4" stroke-width="2"/><circle cx="725" cy="215" r="18" fill="#10B981" fill-opacity="0.2" stroke="#34D399" stroke-width="2.5"/><rect x="765" y="207" width="290" height="16" rx="8" fill="#E2E8F0" fill-opacity="0.88"/><circle cx="725" cy="295" r="18" fill="${pal.b}" fill-opacity="0.2" stroke="${pal.b}" stroke-width="2.5"/><rect x="765" y="287" width="250" height="16" rx="8" fill="#E2E8F0" fill-opacity="0.78"/><circle cx="725" cy="375" r="18" fill="${pal.a}" fill-opacity="0.2" stroke="${pal.a}" stroke-width="2.5"/><rect x="765" y="367" width="270" height="16" rx="8" fill="#E2E8F0" fill-opacity="0.68"/>`
  }
}

function wrapTitle(title, maxChars = 22) {
  const words = title.split(/\s+/)
  const lines = []
  let cur = ''
  for (const w of words) {
    if ((cur + ' ' + w).trim().length <= maxChars) {
      cur = (cur + ' ' + w).trim()
    } else {
      if (cur) lines.push(cur)
      cur = w
    }
    if (lines.length === 3) break
  }
  if (cur && lines.length < 3) lines.push(cur)
  if (lines.length === 3 && words.join(' ').length > lines.join(' ').length) {
    lines[2] = lines[2].replace(/[.,:;!?-]*$/, '') + '…'
  }
  return lines
}

for (const post of allPosts) {
  const pal = PALETTES[post.category] || PALETTES['Web Development']
  const scene = pickScene(post)
  const titleLines = wrapTitle(post.title, 22)
  const tagText = post.tags.slice(0, 2).map((t) => `#${t.replace(/\s+/g, '')}`).join('   ')

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="${esc(post.title)}"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#070D1B"/><stop offset="55%" stop-color="#0C1930"/><stop offset="100%" stop-color="#091326"/></linearGradient><radialGradient id="glow1" cx="78%" cy="35%" r="48%"><stop offset="0%" stop-color="${pal.glow}" stop-opacity="0.34"/><stop offset="100%" stop-color="${pal.glow}" stop-opacity="0"/></radialGradient><linearGradient id="gradAccent" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${pal.a}"/><stop offset="100%" stop-color="${pal.b}"/></linearGradient></defs><rect width="1200" height="630" fill="url(#bg)"/><rect width="1200" height="630" fill="url(#glow1)"/><rect x="0" y="0" width="1200" height="6" fill="url(#gradAccent)"/><rect x="72" y="88" width="${Math.max(175, post.category.length * 11 + 48)}" height="40" rx="20" fill="${pal.a}" fill-opacity="0.18" stroke="${pal.pill}" stroke-opacity="0.55" stroke-width="1.5"/><text x="96" y="114" fill="${pal.pill}" font-family="system-ui,-apple-system,sans-serif" font-size="17" font-weight="700" letter-spacing="0.8">${esc(post.category.toUpperCase())}</text>${titleLines.map((line, idx) => `<text x="72" y="${214 + idx * 60}" fill="#FFFFFF" font-family="system-ui,-apple-system,sans-serif" font-size="46" font-weight="800">${esc(line)}</text>`).join('')}<rect x="72" y="420" width="84" height="5" rx="2.5" fill="url(#gradAccent)"/><text x="72" y="466" fill="#94A3B8" font-family="system-ui,-apple-system,sans-serif" font-size="20" font-weight="500">${esc(tagText)}</text><text x="72" y="556" fill="#E2E8F0" font-family="system-ui,-apple-system,sans-serif" font-size="20" font-weight="700" letter-spacing="1.2">BIGCREATER65</text><text x="256" y="556" fill="#64748B" font-family="system-ui,-apple-system,sans-serif" font-size="18" font-weight="500">·  ${esc(post.readTime)}</text>${renderScene(scene, pal)}</svg>`
  writeFileSync(`${imgDir}/${post.slug}.svg`, svg, 'utf-8')
}

console.log(`Generated ${allPosts.length} total blog posts (${authoredPosts.length} authored + ${generatedPosts.length} industry guides), per-post JSONs, and ${allPosts.length} cover SVGs!`)
