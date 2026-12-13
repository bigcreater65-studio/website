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
]

export const projectCategories: ('All Projects' | ProjectCategory)[] = [
  'All Projects',
  'Websites',
  'Web Applications',
  'SaaS & Software',
  'Industry Solutions',
]

export const getProjectBySlug = (slug: string) => projects.find((p) => p.slug === slug)
