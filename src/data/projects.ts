// Central project data configuration. Every live demo link, image path, and
// description lives here — the homepage preview, the full portfolio grid,
// and each project detail page all read from this single source.
export type ProjectCategory = 'Websites' | 'Web Applications' | 'SaaS & Software' | 'Industry Solutions'

export type Project = {
  slug: string
  name: string
  brand: string
  category: ProjectCategory
  industry: string
  shortDescription: string
  description: string
  technology: string[]
  liveUrl: string
  image: string
  mobileImage: string
  problem: string
  solution: string
  features: string[]
  // Tracks whether the live deployment has actually been verified responding —
  // the "View Live Demo" button only renders active when this is true.
  verified: boolean
}

export const projects: Project[] = [
  {
    slug: 'ecommerce-store',
    name: 'NOVA STORE',
    brand: 'NOVA STORE',
    category: 'Websites',
    industry: 'Retail & E-commerce',
    shortDescription: 'A premium e-commerce concept with a fully working cart, wishlist, and checkout flow.',
    description:
      'NOVA STORE is a concept e-commerce storefront built to demonstrate what a modern, conversion-focused online store can feel like — searchable and filterable products, a detailed product view with a working add-to-cart flow, a persistent wishlist, and a demo checkout that ends in an order confirmation screen.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://bigcreater65-studio.github.io/ecommerce-store/',
    image: 'images/projects/ecommerce-store.webp',
    mobileImage: 'images/projects/ecommerce-store-mobile.webp',
    problem: 'Many retail businesses need an online store that feels fast and premium, not a generic template that looks like every other storefront.',
    solution: 'A fully custom storefront with real cart state, wishlist, and category/search filtering — built to show what a bespoke e-commerce build can achieve beyond a stock theme.',
    features: [
      'Search and category filtering across the product catalog',
      'Product detail view with a multi-angle image gallery',
      'Persistent cart with quantity controls and live totals',
      'Wishlist saved across sessions',
      'Demo checkout flow ending in an order confirmation screen',
    ],
    verified: true,
  },
  {
    slug: 'restaurant-website',
    name: 'THE URBAN PLATE',
    brand: 'THE URBAN PLATE',
    category: 'Websites',
    industry: 'Restaurants & Hospitality',
    shortDescription: 'A restaurant website concept with a filterable menu and a validated table reservation demo.',
    description:
      'THE URBAN PLATE is a concept restaurant website built around the things that actually matter for a restaurant online: a menu people can browse by category, a gallery that sets the mood, and a reservation form with real validation — including rejecting past dates.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://bigcreater65-studio.github.io/restaurant-website/',
    image: 'images/projects/restaurant-website.webp',
    mobileImage: 'images/projects/restaurant-website-mobile.webp',
    problem: 'Restaurants often have a website that’s little more than a static menu PDF, with no real way for a visitor to take the next step.',
    solution: 'A warm, editorial-feeling site with a genuinely browsable menu and a reservation flow that validates input properly, so the experience feels trustworthy end to end.',
    features: [
      'Category-filterable menu with dish detail view',
      'Illustrative gallery section',
      'Reservation form with real validation (including future-date checks)',
      'Opening hours and contact information',
    ],
    verified: true,
  },
  {
    slug: 'real-estate-platform',
    name: 'ESTATE PRIME',
    brand: 'ESTATE PRIME',
    category: 'Web Applications',
    industry: 'Real Estate',
    shortDescription: 'A property listings platform with working search, multi-filter search, and an inquiry workflow.',
    description:
      'ESTATE PRIME is a concept real estate platform demonstrating a searchable, filterable property listings experience — by city, property type, and price range — plus a property detail view and a working inquiry form.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://bigcreater65-studio.github.io/real-estate-platform/',
    image: 'images/projects/real-estate-platform.webp',
    mobileImage: 'images/projects/real-estate-platform-mobile.webp',
    problem: 'Real estate businesses need visitors to narrow down listings quickly — a simple list of properties with no search or filtering just frustrates buyers.',
    solution: 'A fast, combinable search and filter system (city, type, price) over a property grid, with a detail view that surfaces the information buyers actually look for.',
    features: [
      'Combinable search, city, type, and price filters',
      'Property detail view with features and listing agent',
      'Agent profile section',
      'Property inquiry form with validation',
    ],
    verified: true,
  },
  {
    slug: 'crm-saas',
    name: 'FLOWCRM',
    brand: 'FLOWCRM',
    category: 'SaaS & Software',
    industry: 'Business Management',
    shortDescription: 'A business management SaaS dashboard with full CRUD on leads, a kanban pipeline, and tasks.',
    description:
      'FLOWCRM is a concept CRM and business management dashboard — the kind of internal tool we build for businesses managing leads, contacts, and day-to-day operations. It includes a full dashboard with KPIs and a chart, add/edit/delete on leads and contacts, a kanban-style sales pipeline, task management, and an activity log, all persisted in the browser.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://bigcreater65-studio.github.io/crm-saas/',
    image: 'images/projects/crm-saas.webp',
    mobileImage: 'images/projects/crm-saas-mobile.webp',
    problem: 'Growing businesses often manage leads and tasks across spreadsheets and chat threads, losing visibility into what’s actually happening in their sales process.',
    solution: 'A single internal dashboard — leads, contacts, pipeline, and tasks together — with an activity log so nothing gets lost, built the way we’d approach a real custom CRM engagement.',
    features: [
      'Dashboard with KPI cards and a leads-by-month chart',
      'Full CRUD on leads and contacts',
      'Kanban-style sales pipeline with stage movement',
      'Task management with due dates',
      'Activity log tracking every change',
    ],
    verified: true,
  },
  {
    slug: 'learning-platform',
    name: 'LEARNHUB',
    brand: 'LEARNHUB',
    category: 'Web Applications',
    industry: 'Education & Coaching',
    shortDescription: 'A course platform with working enrollment and a per-lesson progress tracker.',
    description:
      'LEARNHUB is a concept learning management platform — a browsable course catalog across design, development, business, and marketing, with a working enrollment flow and a lesson-by-lesson progress tracker saved to a personal "My Learning" dashboard.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://bigcreater65-studio.github.io/learning-platform/',
    image: 'images/projects/learning-platform.webp',
    mobileImage: 'images/projects/learning-platform-mobile.webp',
    problem: 'Education and coaching businesses need more than a static course list — students expect to track their own progress and pick up where they left off.',
    solution: 'A catalog with real enrollment state and a lesson checklist per course, so progress is visible and persistent, backed by a dedicated student dashboard view.',
    features: [
      'Course catalog with category filtering and search',
      'Enrollment flow with persistent state',
      'Per-lesson progress tracking with a progress bar',
      '"My Learning" student dashboard',
      'Instructor profile section',
    ],
    verified: true,
  },
  {
    slug: 'healthcare-website',
    name: 'MEDICARE PLUS',
    brand: 'MEDICARE PLUS',
    category: 'Industry Solutions',
    industry: 'Healthcare & Clinics',
    shortDescription: 'A clinic website with doctor profiles and a validated appointment booking demo.',
    description:
      'MEDICARE PLUS is a concept clinic website showing how a healthcare provider can present services and doctors clearly, while giving visitors a straightforward, validated way to request an appointment — without collecting or storing any real medical information.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://bigcreater65-studio.github.io/healthcare-website/',
    image: 'images/projects/healthcare-website.webp',
    mobileImage: 'images/projects/healthcare-website-mobile.webp',
    problem: 'Clinics need a website that builds trust quickly — clear services, real doctor profiles, and an easy way to request an appointment — without the complexity (or liability) of handling real patient data online.',
    solution: 'A clean, reassuring clinic site with a services overview, doctor profiles, and a validated appointment request form that is explicit about being a demo and never collects real medical details.',
    features: [
      'Services overview with clear categorization',
      'Doctor profile section',
      'Validated appointment booking demo (future-date checks)',
      'General patient inquiry form',
      'Opening hours and contact information',
    ],
    verified: true,
  },
  {
    slug: 'inventory-order-portal',
    name: 'STOCKFLOW ERP',
    brand: 'STOCKFLOW ERP',
    category: 'SaaS & Software',
    industry: 'Wholesale, Retail & Logistics',
    shortDescription: 'A live inventory and order management portal with low-stock alerts, order stages, and CSV export.',
    description:
      'STOCKFLOW ERP is an interactive inventory and order management portal built for wholesale, retail, and e-commerce operations. It tracks real-time SKU quantities with automated low-stock warnings, lets teams adjust stock levels or advance orders through New → Packed → Dispatched stages, and exports clean CSV summaries — all persisted locally in the browser.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://bigcreater65-studio.github.io/website/demos/inventory-order-portal/',
    image: 'images/projects/inventory-order-portal.png',
    mobileImage: 'images/projects/inventory-order-portal-mobile.png',
    problem: 'Wholesale and retail teams tracking stock on spreadsheets frequently oversell out-of-stock SKUs or lose track of which orders have been packed and dispatched.',
    solution: 'A centralized custom inventory and order portal with real-time low-stock alerts, one-click stage tracking, and exportable stock reports.',
    features: [
      'Real-time SKU search and category filtering',
      'Automated low-stock threshold alerts',
      'One-click stock adjustments persisted across reloads',
      'Interactive Order Pipeline (New → Packed → Dispatched)',
      'One-click CSV inventory export',
    ],
    verified: true,
  },
  {
    slug: 'salon-booking-platform',
    name: 'VELVET & CO. STUDIO',
    brand: 'VELVET & CO. STUDIO',
    category: 'Industry Solutions',
    industry: 'Salons, Spas & Wellness',
    shortDescription: 'A luxury salon and spa booking platform with service filtering, specialist choice, and live slot booking.',
    description:
      'VELVET & CO. STUDIO is a concept appointment booking website for salons, spas, and wellness studios. Visitors can browse treatments by category (Hair, Skin, Spa, Bridal), select a preferred specialist, pick a valid future date and time slot, and confirm a booking in under 30 seconds.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://bigcreater65-studio.github.io/website/demos/salon-booking-platform/',
    image: 'images/projects/salon-booking-platform.png',
    mobileImage: 'images/projects/salon-booking-platform-mobile.png',
    problem: 'Salons and spas lose bookings when customers have to call during busy hours just to check service prices or open time slots.',
    solution: 'A clean, mobile-friendly booking experience with transparent pricing, specialist selection, and instant slot validation.',
    features: [
      'Category-filtered treatment menu with duration and pricing',
      'Specialist / stylist selector',
      'Date validation rejecting past dates',
      'Interactive time-slot picker',
      'Instant booking confirmation receipt',
    ],
    verified: true,
  },
  {
    slug: 'invoice-billing-saas',
    name: 'BILLCRAFT PRO',
    brand: 'BILLCRAFT PRO',
    category: 'SaaS & Software',
    industry: 'Finance & B2B Billing',
    shortDescription: 'A GST invoice and billing SaaS app with live 18% GST calculation and payment status tracking.',
    description:
      'BILLCRAFT PRO is a concept B2B billing and GST invoicing web application designed for agencies, consultants, and SMEs. Users can generate new itemized invoices with automatic 18% GST calculation, track total collected vs. pending receivables in real time, and toggle Paid/Pending status with a single click.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://bigcreater65-studio.github.io/website/demos/invoice-billing-saas/',
    image: 'images/projects/invoice-billing-saas.png',
    mobileImage: 'images/projects/invoice-billing-saas-mobile.png',
    problem: 'Small businesses and agencies waste hours manually formatting Word/Excel invoices and chasing overdue payments without clear receivables visibility.',
    solution: 'A focused GST invoicing dashboard that calculates taxes automatically and surfaces paid vs. pending totals at a glance.',
    features: [
      'Real-time collected vs. pending receivables KPI cards',
      'Automatic 18% GST and grand total calculator',
      'Instant invoice creation added to live ledger',
      'One-click Paid / Pending status toggle',
    ],
    verified: true,
  },
  {
    slug: 'hotel-resort-website',
    name: 'HAVELI ROYALE JAIPUR',
    brand: 'HAVELI ROYALE JAIPUR',
    category: 'Websites',
    industry: 'Boutique Hotels & Hospitality',
    shortDescription: 'A boutique Jaipur heritage hotel website with suite selection and a live direct-booking stay calculator.',
    description:
      'HAVELI ROYALE JAIPUR is a concept direct-booking website for boutique hotels and heritage resorts in Jaipur and Rajasthan. Guests can compare rooms and suites with amenities, calculate exact multi-night stay totals dynamically, and submit a direct reservation request without OTA commission fees.',
    technology: ['React', 'TypeScript', 'Tailwind CSS', 'Vite'],
    liveUrl: 'https://bigcreater65-studio.github.io/website/demos/hotel-resort-website/',
    image: 'images/projects/hotel-resort-website.png',
    mobileImage: 'images/projects/hotel-resort-website-mobile.png',
    problem: 'Boutique hotels rely heavily on third-party booking portals that charge 15–25% commission because their own website lacks an easy stay calculator and direct inquiry flow.',
    solution: 'An inviting heritage hospitality site with interactive room selection, live nightly rate calculation, and frictionless direct booking requests.',
    features: [
      'Interactive room and suite showcase with amenity badges',
      'Live multi-night stay total calculator',
      'Check-in date, night count, and guest selector',
      'Instant direct reservation confirmation demo',
    ],
    verified: true,
  },
]

export const projectCategories: ('All Projects' | ProjectCategory)[] = [
  'All Projects',
  'Websites',
  'Web Applications',
  'SaaS & Software',
  'Industry Solutions',
]

export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug)
