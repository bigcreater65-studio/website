// Generates the complete 1,000-article deep B2B blog library:
// - 168 hand-authored core & cluster articles (enriched with deep takeaways, checklists, pitfalls & FAQs)
// - 832 industry-tailored deep B2B solution guides (26 industries x 32 angles, 7 sections + 4 FAQs each)
// Outputs:
// - public/data/blog-index.json (lightweight index metadata for fast search/filtering/pagination)
// - public/data/posts/<slug>.json (per-article deep JSON loaded on-demand)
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

const CATEGORY_PLAYBOOK = {
  'Web Development': {
    deliverables: 'clean semantic HTML pre-rendered for instant HTTP 200 crawling, compressed WebP/SVG visuals, mobile-first typography and thumb-friendly tap targets, clear above-the-fold positioning, and frictionless inquiry forms connected directly to email and WhatsApp',
    pitfalls: [
      'Launching a visually busy homepage that hides what the business actually offers behind slow animations or vague slogans.',
      'Forgetting mobile data speeds and shipping multi-megabyte uncompressed images that push LCP past 4 seconds.',
      'Skipping canonical tags, XML sitemaps, and static HTML pre-rendering so subpages silently fail to index on Google.',
      'Hiding contact buttons on a single buried page instead of placing calm, contextual CTAs right where buyer questions are answered.',
    ],
    kpis: 'mobile Core Web Vitals (LCP under 2.5s, CLS near 0), organic impressions and clicks in Google Search Console, bounce rate on key service pages, and completed form or WhatsApp inquiries per 100 visitors',
    checklist: [
      'Audit mobile load speed on 4G data and compress every photo to WebP or SVG.',
      'Verify above-the-fold headline clearly states your service, audience, and primary CTA.',
      'Confirm every service and blog URL returns HTTP 200 with unique title, meta description, and canonical tag.',
      'Test inquiry forms, WhatsApp links, and phone buttons end-to-end on both Android and iOS.',
      'Submit your live XML sitemap in Google Search Console and review indexing monthly.',
    ],
  },
  'Software Development': {
    deliverables: 'a normalized relational database (such as PostgreSQL) as a single source of truth, clean role-based access control (RBAC), responsive desktop and mobile screens, filterable search tables, automated PDF/CSV exports, and automated daily encrypted backups',
    pitfalls: [
      'Trying to build every Phase 2 and Phase 3 wishlist feature in Version 1, which stretches timelines and delays real team feedback.',
      'Skipping discovery around how staff actually handle edge cases, resulting in software that looks neat but forces awkward workarounds.',
      'Sharing one admin login across the entire team instead of enforcing clean role-based permissions and activity audit logs.',
      'Deploying without a staging environment or automated backups, turning routine updates into stressful downtime.',
    ],
    kpis: 'weekly staff hours saved on manual data entry, reduction in order or billing errors, average lead or ticket response time, daily active staff adoption rate, and zero unplanned downtime',
    checklist: [
      'Document your current manual workflow step by step and circle the top 2 bottlenecks.',
      'Separate Day-1 must-have modules from Phase-2 enhancements before coding begins.',
      'Define exact user roles (Admin, Manager, Staff, Client) and export permissions upfront.',
      'Review real working progress every week on a live staging link before final rollout.',
      'Confirm automated daily cloud backups, Git repository ownership, and post-launch support terms.',
    ],
  },
  'AI & Automation': {
    deliverables: 'secure HTTPS webhook endpoints with signature verification, structured API bridges between website forms, WhatsApp Business API, CRM, and billing, automated follow-up reminders, and human-in-the-loop review screens for financial or customer-facing outputs',
    pitfalls: [
      'Automating a messy, undefined manual process without simplifying the stages first—which only creates faster confusion.',
      'Using unofficial bulk-messaging scripts instead of the official WhatsApp Business API, risking sudden account bans.',
      'Letting AI assistants guess answers on pricing or policies instead of grounding them strictly in verified business documentation.',
      'Failing to log failed webhook deliveries or add clean fallback notifications when a third-party service hiccups.',
    ],
    kpis: 'median lead response time (aiming for under 5 minutes), percentage of follow-ups completed on schedule, hours recovered from repetitive copy-pasting, and error-free sync rate across connected tools',
    checklist: [
      'List every workflow where staff currently copy-paste or export/import CSVs between two tools.',
      'Connect website inquiry forms directly to your CRM and instant team alerts via webhooks.',
      'Configure approved, opt-in WhatsApp Business API templates for acknowledgments and reminders.',
      'Add human approval checkpoints on invoices, quotes, or high-value customer communications.',
      'Monitor automation logs weekly during the first month to refine edge cases smoothly.',
    ],
  },
  'Digital Marketing': {
    deliverables: 'a clear content-pillar calendar balancing education, proof, and lead invitations, searchable captions and SEO topic clusters, consistent visual identity across website and social graphics, frictionless DM keyword workflows, and monthly conversion tracking',
    pitfalls: [
      'Posting inconsistently for two weeks and then disappearing for two months whenever client delivery gets busy.',
      'Chasing vanity likes or irrelevant viral trends instead of speaking directly to real buyer bottlenecks and decision-stage questions.',
      'Treating Instagram, SEO, and the website as disconnected islands with broken bio links or mismatched messaging.',
      'Measuring only impressions while ignoring saves, shares, profile visits, website clicks, and qualified DMs.',
    ],
    kpis: 'saves and shares per post, non-follower organic reach, profile-to-website click rate, qualified DM keyword conversations, organic Google Search Console clicks, and booked discovery calls',
    checklist: [
      'Lock 4–6 repeatable content pillars aligned directly with your highest-margin services.',
      'Align your Instagram bio, Story Highlights, and website hero messaging around one clear offer.',
      'Repurpose every in-depth SEO blog guide into an educational carousel, single graphic, and Story poll.',
      'Set up clear one-word DM keyword replies and respond to warm inquiries within 2–4 business hours.',
      'Run a 30-minute month-end review of saves, Search Console queries, and actual leads generated.',
    ],
  },
  'Local Business': {
    deliverables: 'a fully verified and active Google Business Profile, consistent Name/Address/Phone (NAP) details across the web, dedicated fast-loading local service pages, clear Google Maps and click-to-call buttons, and an ethical system for earning and replying to genuine customer reviews',
    pitfalls: [
      'Leaving Google Business Profile hours, categories, or photos outdated while competitors stay active every month.',
      'Uploading heavy PDF menus, brochures, or unoptimized photos that stall on local mobile networks.',
      'Relying 100% on third-party aggregator apps without building an owned website for direct, commission-free inquiries.',
      'Ignoring customer reviews instead of replying politely and specifically to build public buyer trust.',
    ],
    kpis: 'Google Business Profile calls, direction taps, and website clicks, local pack rankings for city + service keywords, direct WhatsApp inquiries, and steady growth in authentic customer reviews',
    checklist: [
      'Audit your Google Business Profile primary category, services list, hours, and recent photos.',
      'Ensure Name, Address, and Phone match identically across your website footer, Google, and socials.',
      'Add dedicated local service pages written naturally for your city and surrounding region.',
      'Make tap-to-call, Google Maps directions, and WhatsApp inquiry buttons visible immediately on mobile.',
      'Send a polite direct Google review link after every successful client delivery and reply to all reviews.',
    ],
  },
  'Business Tips': {
    deliverables: 'a clear 1-page business requirements brief, phased quarterly milestones, unambiguous ownership of domains, Git repositories, and analytics accounts, weekly live staging reviews, and objective ROI metrics tied to hours saved or leads won',
    pitfalls: [
      'Choosing a software or marketing partner purely on the lowest upfront quote without checking code ownership or post-launch support.',
      'Attempting to overhaul website, CRM, ERP, SEO, and social media simultaneously instead of sequencing by quarter.',
      'Letting a vendor register your domain, hosting, or Search Console under a personal email you do not control.',
      'Skipping quarterly digital checkups until a broken form or expired SSL silently costs weeks of leads.',
    ],
    kpis: 'on-time milestone delivery, clear code and asset ownership, measurable payback in recovered team hours or inbound inquiries, and predictable quarterly digital maintenance',
    checklist: [
      'Write a crisp 1-page brief covering business goal, user roles, must-haves, and target launch window.',
      'Confirm your company directly owns its domain registrar, GitHub organization, and Google accounts.',
      'Structure projects into short 1- to 2-week reviewable milestones deployed on live staging links.',
      'Define one primary success metric (hours saved or qualified inquiries) before kickoff.',
      'Schedule a 30-minute quarterly digital audit to test forms, speed, backups, and SEO health.',
    ],
  },
}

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

function estimateReadTime(sections) {
  const words = sections.reduce((sum, s) => sum + s.paragraphs.join(' ').split(/\s+/).length, 0)
  const mins = Math.max(5, Math.round(words / 180))
  return `${mins} min read`
}

// Enrich the 168 hand-authored articles with takeaways, checklists, pitfalls, KPIs, and full FAQs
const enrichedAuthoredPosts = authoredPosts.map((post) => {
  const pb = CATEGORY_PLAYBOOK[post.category] || CATEGORY_PLAYBOOK['Web Development']
  const sections = [...post.sections]

  if (sections.length < 6) {
    sections.push(
      {
        heading: 'Common pitfalls to avoid during execution',
        paragraphs: [
          `When teams put ${post.tags[0] || post.category} into practice, small oversights often cause unnecessary rework. Four recurring mistakes are worth catching early: ${pb.pitfalls[0]} ${pb.pitfalls[1]}`,
          `Equally important: ${pb.pitfalls[2]} ${pb.pitfalls[3]} Addressing these four points during planning keeps timelines realistic and protects long-term ROI.`,
        ],
      },
      {
        heading: 'Measuring real impact after launch',
        paragraphs: [
          `Treat launch day as the starting point of an ongoing feedback loop rather than the finish line. Track concrete operational and commercial signals—specifically ${pb.kpis}.`,
          `Reviewing these indicators once a month makes it easy to spot which pages, workflows, or campaigns deserve deeper investment next quarter without relying on guesswork.`,
        ],
      },
    )
  }

  const baseFaqs = post.faqs && post.faqs.length > 0 ? [...post.faqs] : []
  if (baseFaqs.length < 3) {
    baseFaqs.push(
      {
        q: `How should a growing business start implementing ${post.tags[0] || post.category}?`,
        a: `Begin with a focused 1-page scope targeting your single biggest bottleneck, launch a clean Phase 1 in 2–4 weeks, and refine based on real user and conversion metrics.`,
      },
      {
        q: `Can BIGCREATER65 handle both the technical build and ongoing SEO or marketing?`,
        a: `Yes. BIGCREATER65 unites custom software engineering, website development, and practical digital marketing under one roof for businesses in Jaipur, across India, and internationally.`,
      },
    )
  }

  const keyTakeaways = [
    post.excerpt,
    `Prioritize ${pb.deliverables.split(',')[0]} and mobile usability from Day 1.`,
    `Avoid common execution traps by validating scope on weekly staging reviews before full rollout.`,
    `Track concrete outcomes (${pb.kpis.split(',')[0]} and qualified inquiries) every month.`,
  ]

  return {
    ...post,
    readTime: estimateReadTime(sections),
    sections,
    keyTakeaways,
    checklist: pb.checklist,
    faqs: baseFaqs,
  }
})

// Generate 832 deep, 7-section industry-tailored articles (26 x 32 = 832)
const generatedPosts = []
const baseDate = new Date('2026-12-14T00:00:00Z')
let idxCounter = 0

for (let aIdx = 0; aIdx < ANGLES.length; aIdx++) {
  const angle = ANGLES[aIdx]
  const pb = CATEGORY_PLAYBOOK[angle.cat] || CATEGORY_PLAYBOOK['Web Development']

  for (let iIdx = 0; iIdx < INDUSTRIES.length; iIdx++) {
    const ind = INDUSTRIES[iIdx]
    const slug = `${ind.slug}-${angle.key}`
    const title = angle.title(ind)
    const d = new Date(baseDate.getTime() - (idxCounter % 365) * 86400000)
    const isoDate = d.toISOString().slice(0, 10)

    const excerpt = `A comprehensive guide for ${ind.name} in ${ind.market}: how ${angle.focus} transform ${ind.workflow} and win more ${ind.buyer}.`
    const metaDescription = `Complete ${angle.cat.toLowerCase()} playbook for ${ind.name}: ${angle.focus} tailored to ${ind.workflow}, pitfalls to avoid, KPIs, and FAQs.`

    const nextAngle = ANGLES[(aIdx + 1) % ANGLES.length]
    const prevInd = INDUSTRIES[(iIdx + 1) % INDUSTRIES.length]

    const sections = [
      {
        paragraphs: [
          `Decision-makers running ${ind.name} in ${ind.market} are operating in a far more digital-first environment than even three years ago. Today, ${ind.buyer} compare options silently on their smartphones, check Google search visibility and reviews, and expect fast, structured communication before ever calling or visiting in person.`,
          `When essential workflows like ${ind.workflow} still depend on scattered WhatsApp threads, outdated pages, or manual spreadsheets, warm opportunities slip away quietly. Focusing deliberately on ${angle.focus} gives ${ind.name} a durable competitive advantage without enterprise bloat.`,
        ],
      },
      {
        heading: `1. The Hidden Cost of Manual Friction for ${ind.name}`,
        paragraphs: [
          `Rarely does a single dramatic breakdown hurt growth—it is the daily accumulation of small delays. Prospects wait hours for a reply, staff re-type the same details into multiple tools, and founders cannot see an accurate snapshot of ${ind.workflow} without waiting for a manual end-of-week report.`,
          `Meanwhile, ${ind.buyer} who encounter slow mobile pages or unclear next steps simply tap back and contact the next provider on Google. Tightening ${angle.tags[0]} directly protects both your team’s calendar and your inbound pipeline.`,
        ],
      },
      {
        heading: `2. What a Modern ${angle.tags[0]} Setup Actually Includes`,
        paragraphs: [
          `Generic templates rarely reflect how ${ind.name} actually deliver value. A purpose-built setup combines ${angle.focus} with strong technical fundamentals: ${pb.deliverables}.`,
          `Rather than forcing your team to bend around rigid tools, every screen, form, and notification is organized around ${ind.workflow} so adoption feels natural from Week 1.`,
        ],
      },
      {
        heading: `3. A Practical 4-Week Rollout Roadmap`,
        paragraphs: [
          `Week 1 — Discovery & Scope: Audit your current ${ind.workflow}, list the top two bottlenecks affecting ${ind.buyer}, and lock a lean 1-page Phase 1 scope with clear ownership.`,
          `Week 2 — UI/UX & Architecture: Approve clean mobile-first wireframes, content hierarchy, database or SEO structure, and exact integration touchpoints before production build starts.`,
          `Week 3 — Build & Integrations: Engineer the core pages, dashboards, or automation webhooks cleanly, connecting website forms, WhatsApp notifications, and tracking in a live staging environment.`,
          `Week 4 — QA, Launch & Handover: Test every flow end-to-end on real Android and iOS devices, verify SSL, backups, and XML sitemaps, train your team briefly, and deploy smoothly.`,
        ],
      },
      {
        heading: `4. Common Pitfalls ${ind.name} Should Avoid`,
        paragraphs: [
          `Even well-funded initiatives stumble when teams fall into predictable traps. Watch closely for these four issues: ${pb.pitfalls[0]} ${pb.pitfalls[1]}`,
          `In addition, ${pb.pitfalls[2]} ${pb.pitfalls[3]} Avoiding these mistakes upfront saves months of rework and keeps your investment compounding cleanly.`,
        ],
      },
      {
        heading: `5. Key Metrics to Track After Launch`,
        paragraphs: [
          `Objective measurement keeps digital investments grounded in real business outcomes. Once live, review ${pb.kpis} on a calm monthly cadence.`,
          `Use those real numbers—not guesswork—to decide which pages to expand, which manual step to automate next, and where your highest-value ${ind.buyer} are coming from.`,
        ],
      },
      {
        heading: `6. How BIGCREATER65 Partners With ${ind.name}`,
        paragraphs: [
          `Founded by a Software Engineer in Jaipur, Rajasthan and serving clients across India and internationally, BIGCREATER65 brings custom software development and practical digital marketing together under one roof.`,
          `Whether your ${ind.name.toLowerCase()} team needs a fast pre-rendered website, a custom CRM or admin dashboard, WhatsApp and API automation, or structured Local SEO and Instagram growth, we work in transparent weekly milestones with full code and asset ownership.`,
        ],
      },
    ]

    const keyTakeaways = [
      `${ind.buyer.charAt(0).toUpperCase() + ind.buyer.slice(1)} evaluate ${ind.name} on mobile first—clarity, speed, and fast response win trust immediately.`,
      `Prioritize ${angle.focus} tailored directly around ${ind.workflow}.`,
      `Roll out in a clean 4-week Phase 1 milestone instead of delaying launch for secondary wish-list features.`,
      `Review monthly KPIs (${pb.kpis.split(',')[0]} and qualified inquiries) to guide Phase 2 calmly.`,
    ]

    generatedPosts.push({
      slug,
      title,
      excerpt,
      metaDescription,
      date: isoDate,
      author: 'BIGCREATER65 Team',
      category: angle.cat,
      tags: [...angle.tags, ind.name.split(' ')[0]],
      readTime: estimateReadTime(sections),
      keyTakeaways,
      checklist: pb.checklist,
      sections,
      faqs: [
        {
          q: `How quickly can ${ind.name} implement ${angle.tags[0].toLowerCase()} improvements?`,
          a: `Focused website, SEO, or automation upgrades typically roll out in clean 2- to 4-week milestones so your team sees real improvements without disrupting daily ${ind.workflow}.`,
        },
        {
          q: `Do ${ind.name} need an enterprise budget to get started?`,
          a: `No. Starting with a lean Phase 1 focused on ${angle.focus} keeps costs predictable while solving the highest-impact bottleneck for ${ind.buyer} first.`,
        },
        {
          q: `Will our team own the website, code, domain, and customer data?`,
          a: `Yes. Your business retains 100% ownership of its domain, Git repository, cloud hosting, Google Search Console, and database with zero vendor lock-in.`,
        },
        {
          q: `Can this integrate with WhatsApp and the tools our ${ind.name.toLowerCase()} team already uses?`,
          a: `Yes. Clean API and webhook integrations connect website forms, WhatsApp notifications, payment gateways, and accounting exports smoothly into one unified workflow.`,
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

const allPosts = [...enrichedAuthoredPosts, ...generatedPosts]
const seen = new Set()
for (const p of allPosts) {
  if (seen.has(p.slug)) throw new Error(`Duplicate slug: ${p.slug}`)
  seen.add(p.slug)
}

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

const sampleWords = allPosts[500].sections.reduce((sum, s) => sum + s.paragraphs.join(' ').split(/\s+/).length, 0)
console.log(`Generated ${allPosts.length} enriched blog posts (~${sampleWords} words/article + takeaways + checklist + 4 FAQs) and ${allPosts.length} cover SVGs!`)
