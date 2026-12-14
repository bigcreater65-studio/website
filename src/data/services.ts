export type Service = {
  slug: string
  category: 'Software Development' | 'Digital Marketing'
  icon: string // lucide-react icon name
  image: string // path relative to public/
  title: string
  shortDescription: string
  metaDescription: string
  heroHeadline: string
  intro: string[]
  problems: string[]
  solutions: string[]
  benefits: string[]
  approach: string[]
  faqs: { q: string; a: string }[]
  related: string[]
}

export const services: Service[] = [
  {
    slug: 'custom-software-development',
    category: 'Software Development',
    icon: 'Code2',
    image: 'images/services/custom-software-development.png',
    title: 'Custom Software Development',
    shortDescription: 'Software built around how your business actually works, not the other way around.',
    metaDescription:
      'Freelance custom software developer in Jaipur building business-specific applications, internal tools and automation systems for businesses across India and internationally.',
    heroHeadline: 'Software built around your business, not a template.',
    intro: [
      'Off-the-shelf tools are built for the average business — which means every business using them is working around compromises. Custom software removes those compromises by starting from your actual workflow, not a generic one.',
      'I design and build applications that map to how your team really operates: your approval chains, your data, your edge cases.',
    ],
    problems: [
      'You are stitching together five different tools to make one process work.',
      'Your team spends hours on manual work that software could handle.',
      'Off-the-shelf software charges for features you never use, and is missing the one you need.',
    ],
    solutions: [
      'A discovery phase that maps your actual process before a line of code is written.',
      'A custom-built application designed around your workflow, data, and users.',
      'A system that grows with you, instead of forcing you to change how you work.',
    ],
    benefits: [
      'No paying for unused features — every part of the system earns its place.',
      'Processes that match how your business actually operates.',
      'A system you own, that can evolve as your business does.',
    ],
    approach: [
      'Discovery: understanding your workflow, users, and goals.',
      'Architecture: choosing the right technical approach for your scale and budget.',
      'Build: development in focused, visible sprints.',
      'Testing: validating with real use cases before launch.',
      'Support: ongoing improvements as your needs evolve.',
    ],
    faqs: [
      { q: 'How is custom software different from buying a ready-made tool?', a: 'A ready-made tool is built for thousands of different businesses at once, so it has to generalize. Custom software is built for your business specifically, so it fits your process instead of forcing you to adapt to it.' },
      { q: 'Is custom software only for large businesses?', a: 'No — many of the businesses that benefit most from custom software are small and mid-sized teams that have outgrown spreadsheets and generic tools but don’t need enterprise-scale systems.' },
      { q: 'Can you integrate with the tools we already use?', a: 'Yes, custom software is often built specifically to connect your existing tools together through APIs, removing duplicate data entry between systems.' },
    ],
    related: ['web-application-development', 'business-automation', 'crm-erp-solutions'],
  },
  {
    slug: 'website-development',
    category: 'Software Development',
    icon: 'Globe',
    image: 'images/services/website-development.png',
    title: 'Website Development',
    shortDescription: 'Fast, modern, mobile-first websites designed to convert visitors into customers.',
    metaDescription:
      'Freelance website developer in Jaipur building fast, modern, SEO-friendly business websites for businesses across India and international clients.',
    heroHeadline: 'A website that works as hard as you do.',
    intro: [
      'Your website is often the first real interaction someone has with your business. A slow, outdated, or confusing site quietly turns potential customers away before they ever reach out.',
      'I build modern, fast-loading, mobile-first websites designed around a clear goal: turning visitors into inquiries.',
    ],
    problems: [
      'Your website takes too long to load, especially on mobile.',
      'It looks outdated compared to competitors in your industry.',
      'Visitors land on your site but don’t know what to do next.',
    ],
    solutions: [
      'A clean, modern design aligned to your brand and your audience.',
      'A conversion-focused structure with clear calls to action on every page.',
      'Fast, optimized performance across devices and connection speeds.',
    ],
    benefits: [
      'A stronger first impression with potential customers.',
      'Better visibility in search results through on-page SEO foundations.',
      'A site you can realistically update without calling a developer for every change.',
    ],
    approach: [
      'Discovery: understanding your business, offers, and audience.',
      'UI/UX design: wireframes and visual design built around conversion.',
      'Development: a fast, responsive, SEO-ready build.',
      'Testing & launch: cross-device testing before going live.',
      'Support: monitoring and updates after launch.',
    ],
    faqs: [
      { q: 'Will my website work well on mobile?', a: 'Yes — every website I build is designed mobile-first, since most visitors arrive from a phone, and is tested across common device sizes.' },
      { q: 'Can I update the content myself later?', a: 'Yes, my builds are structured so routine content updates don’t require a developer for every change.' },
      { q: 'Do you also handle SEO for the website?', a: 'I build every site with strong on-page SEO foundations by default, and offer ongoing digital marketing and SEO support as a separate service for businesses that want continued growth.' },
    ],
    related: ['web-application-development', 'ui-ux-design', 'digital-marketing'],
  },
  {
    slug: 'web-application-development',
    category: 'Software Development',
    icon: 'LayoutGrid',
    image: 'images/services/web-application-development.png',
    title: 'Web Application Development',
    shortDescription: 'Interactive web applications and portals that power real business operations.',
    metaDescription:
      'Web application development services building dashboards, portals and interactive business tools for businesses in Jaipur, across India, and internationally.',
    heroHeadline: 'Beyond a website: tools your business runs on.',
    intro: [
      'Some businesses need more than a website — they need an interactive tool: a client portal, an internal dashboard, a booking system, or a data-driven application your team relies on daily.',
      'I build web applications that are reliable, fast, and genuinely usable by the people who touch them every day.',
    ],
    problems: [
      'Your team manages critical processes through spreadsheets and email.',
      'You need a client-facing portal that doesn’t exist yet.',
      'Your internal tools are slow, confusing, or breaking under growth.',
    ],
    solutions: [
      'A web application designed around specific user roles and permissions.',
      'A clean, intuitive interface so your team (and clients) actually want to use it.',
      'A scalable architecture that holds up as usage grows.',
    ],
    benefits: [
      'Centralized, reliable data instead of scattered spreadsheets.',
      'Faster operations through automation of repetitive steps.',
      'A tool built specifically for your team’s workflow.',
    ],
    approach: [
      'Discovery: mapping user roles, data, and core workflows.',
      'UI/UX design: interfaces designed for real daily use, not just demos.',
      'Development: building in modular, testable components.',
      'Testing & launch: validating with real users before rollout.',
      'Support & growth: iterating as your operations evolve.',
    ],
    faqs: [
      { q: 'What’s the difference between a website and a web application?', a: 'A website mainly presents information; a web application lets users log in, interact with data, and perform tasks — like a dashboard, booking system, or client portal.' },
      { q: 'Can multiple user types (admin, staff, client) use the same application?', a: 'Yes, I design role-based access so each type of user sees only what’s relevant to them.' },
      { q: 'Can this replace our spreadsheets?', a: 'In most cases, yes — a well-designed web application removes the manual copy-paste and version-control problems that come with spreadsheet-based processes.' },
    ],
    related: ['custom-software-development', 'saas-development', 'business-automation'],
  },
  {
    slug: 'mobile-application-development',
    category: 'Software Development',
    icon: 'Smartphone',
    image: 'images/services/mobile-application-development.png',
    title: 'Mobile Application Development',
    shortDescription: 'Mobile apps that put your business directly in your customers’ hands.',
    metaDescription:
      'Freelance mobile application developer building Android and iOS-ready apps for businesses in Jaipur, India, and international clients.',
    heroHeadline: 'Put your business in your customers’ pockets.',
    intro: [
      'A mobile app creates a direct, always-available channel to your customers — for ordering, booking, support, or engagement — without depending on a browser.',
      'I design and build mobile applications focused on simplicity: fast to use, easy to navigate, and built around the one or two things your users actually need to do.',
    ],
    problems: [
      'Customers want a faster, app-based way to interact with your business.',
      'Your current mobile experience (if any) feels clunky or outdated.',
      'You want a direct channel for notifications, bookings, or orders.',
    ],
    solutions: [
      'A focused app experience built around your core user journey.',
      'Clean, intuitive navigation designed for one-handed mobile use.',
      'A technical approach chosen to fit your budget and timeline.',
    ],
    benefits: [
      'A direct line to customers that doesn’t rely on a browser.',
      'Push notifications and re-engagement opportunities.',
      'A more modern, credible brand presence.',
    ],
    approach: [
      'Discovery: defining the app’s core purpose and primary user flow.',
      'UI/UX design: wireframes and prototypes tested before development.',
      'Development: building the app with a technology approach suited to your goals.',
      'Testing: real-device testing across common screen sizes.',
      'Launch & support: release preparation and ongoing updates.',
    ],
    faqs: [
      { q: 'Do you build for both Android and iOS?', a: 'Yes, I scope each project to determine the right approach — including cross-platform options — based on your audience and budget.' },
      { q: 'How long does it take to build a mobile app?', a: 'Timelines vary with scope and complexity; I provide a realistic estimate after the discovery phase, once requirements are clear.' },
      { q: 'Can the app connect to our existing website or software?', a: 'Yes, I commonly build apps that integrate with an existing website, custom software, or third-party APIs.' },
    ],
    related: ['web-application-development', 'saas-development', 'ui-ux-design'],
  },
  {
    slug: 'saas-development',
    category: 'Software Development',
    icon: 'Cloud',
    image: 'images/services/saas-development.png',
    title: 'SaaS Development',
    shortDescription: 'From SaaS idea to a scalable, subscription-ready product.',
    metaDescription:
      'Freelance SaaS developer building scalable subscription-based software products for startups and businesses across India and internationally.',
    heroHeadline: 'From SaaS idea to scalable product.',
    intro: [
      'Building a SaaS product is different from building a one-off website or app — it needs to handle multiple customers, subscriptions, and scale from day one.',
      'I help founders and businesses turn a SaaS idea into a structured, scalable product, built with the right foundations from the start.',
    ],
    problems: [
      'You have a SaaS idea but aren’t sure how to structure it technically.',
      'Your current MVP wasn’t built to scale beyond early users.',
      'You need subscription billing, multi-tenant architecture, or role-based access.',
    ],
    solutions: [
      'A product architecture designed for multiple customers (multi-tenancy) from the start.',
      'Subscription and billing logic built around your pricing model.',
      'An MVP scoped to validate your core value proposition quickly.',
    ],
    benefits: [
      'A product built to scale, instead of needing a rebuild at 100 users.',
      'Faster time to a validated MVP.',
      'A technical foundation investors and future hires can build on.',
    ],
    approach: [
      'Discovery: clarifying your core value proposition and MVP scope.',
      'Architecture: designing for multi-tenancy, scale, and security from day one.',
      'Development: building the MVP in focused, demonstrable sprints.',
      'Testing: validating with early users before wider rollout.',
      'Support & growth: iterating based on real usage data.',
    ],
    faqs: [
      { q: 'What is multi-tenant architecture, and do I need it?', a: 'It means one application serves many customers securely, with each customer’s data kept separate. Most SaaS products need this from the start to scale properly.' },
      { q: 'Can you help define my MVP scope?', a: 'Yes — the discovery phase is specifically about narrowing your idea down to the smallest version that proves its value to real users.' },
      { q: 'Do you handle subscription billing integration?', a: 'Yes, I design and integrate subscription and billing logic based on your pricing model and preferred payment provider.' },
    ],
    related: ['web-application-development', 'custom-software-development', 'crm-erp-solutions'],
  },
  {
    slug: 'crm-erp-solutions',
    category: 'Software Development',
    icon: 'Database',
    image: 'images/services/crm-erp-solutions.png',
    title: 'CRM and ERP Solutions',
    shortDescription: 'Custom CRM and ERP systems built around your sales and operations process.',
    metaDescription:
      'CRM and ERP software development for businesses in Jaipur, across India and internationally, built around your specific sales and operations workflow.',
    heroHeadline: 'One system for your customers, operations, and data.',
    intro: [
      'Generic CRM and ERP software often forces your team to adapt to someone else’s idea of a sales pipeline or inventory process. A custom system does the opposite.',
      'I build CRM and ERP solutions mapped directly to your sales stages, inventory logic, and reporting needs.',
    ],
    problems: [
      'Your sales pipeline doesn’t match any CRM template you’ve tried.',
      'Inventory, orders, and customer data live in disconnected spreadsheets.',
      'You lack real-time visibility into sales or operational performance.',
    ],
    solutions: [
      'A CRM structured around your actual sales stages and follow-up process.',
      'An ERP module designed around your inventory, orders, or resource logic.',
      'Centralized reporting so leadership has real-time visibility.',
    ],
    benefits: [
      'Less manual data entry across disconnected tools.',
      'A system your team will actually use because it fits their process.',
      'Clearer visibility into sales and operations in one place.',
    ],
    approach: [
      'Discovery: mapping your current sales and operations workflow.',
      'Design: structuring modules around your actual process.',
      'Development: building the CRM/ERP in testable phases.',
      'Testing: validating with your sales and operations teams.',
      'Support: refining the system as your process evolves.',
    ],
    faqs: [
      { q: 'Why build a custom CRM instead of using an existing one?', a: 'Existing CRMs work well for standard sales processes; a custom CRM is worth it when your process, data, or reporting needs don’t fit a generic template.' },
      { q: 'Can this connect to our existing accounting or inventory tools?', a: 'Yes, I commonly integrate custom CRM/ERP systems with existing accounting, inventory, or communication tools through APIs.' },
      { q: 'Is this suitable for a small business, or only larger businesses?', a: 'It depends on your process complexity more than your size — some small businesses with complex sales or inventory logic benefit significantly.' },
    ],
    related: ['business-automation', 'custom-software-development', 'web-application-development'],
  },
  {
    slug: 'business-automation',
    category: 'Software Development',
    icon: 'Workflow',
    image: 'images/services/business-automation.png',
    title: 'Business Process Automation',
    shortDescription: 'Automating the repetitive work that’s quietly costing your team time.',
    metaDescription:
      'Business process automation services helping businesses in Jaipur, India, and internationally reduce manual work through custom automation and integrations.',
    heroHeadline: 'Automate the busywork. Focus on the business.',
    intro: [
      'Most businesses have at least one process that’s still manual simply because no one has had time to fix it — repetitive data entry, manual notifications, or re-typing the same information across tools.',
      'I identify and automate these processes, freeing up real hours for your team every week.',
    ],
    problems: [
      'Your team manually moves data between two or more systems.',
      'Repetitive notifications or follow-ups are handled by hand.',
      'Simple approval or reporting processes take longer than they should.',
    ],
    solutions: [
      'An audit of your current repetitive, manual workflows.',
      'Custom automations and integrations connecting your existing tools.',
      'Automated reporting and notifications where they add the most value.',
    ],
    benefits: [
      'Hours of manual work returned to your team every week.',
      'Fewer errors from manual data entry.',
      'Faster response times on processes that used to wait on a person.',
    ],
    approach: [
      'Audit: identifying your highest-impact manual processes.',
      'Design: mapping the automated version of each workflow.',
      'Build: developing the automations and integrations.',
      'Testing: confirming accuracy before full rollout.',
      'Support: refining automations as your processes change.',
    ],
    faqs: [
      { q: 'How do I know which processes are worth automating?', a: 'I start with an audit of your current workflows to identify which repetitive tasks consume the most time or cause the most errors, and prioritize those first.' },
      { q: 'Will automation replace our team?', a: 'The goal is to remove repetitive manual work so your team can focus on higher-value tasks, not to replace the people doing the work.' },
      { q: 'Can you automate across tools we already use?', a: 'Yes, in most cases automation is built specifically to connect and act across your existing tools via their APIs.' },
    ],
    related: ['custom-software-development', 'crm-erp-solutions', 'web-application-development'],
  },
  {
    slug: 'ui-ux-design',
    category: 'Software Development',
    icon: 'PenTool',
    image: 'images/services/ui-ux-design.png',
    title: 'UI/UX Design',
    shortDescription: 'Interfaces designed to be clear, usable, and genuinely easy to navigate.',
    metaDescription:
      'UI/UX design services for websites, web applications, and mobile apps — serving businesses in Jaipur, across India, and international clients.',
    heroHeadline: 'Design that makes your product easier to use.',
    intro: [
      'Good design isn’t about decoration — it’s about removing friction between what a user wants to do and how they do it.',
      'I design interfaces for websites, applications, and products with a clear focus on usability, accessibility, and conversion.',
    ],
    problems: [
      'Users get confused or drop off at key steps in your product.',
      'Your interface feels cluttered, outdated, or inconsistent.',
      'Your product isn’t accessible to all of your potential users.',
    ],
    solutions: [
      'User flow mapping to identify friction points before redesigning.',
      'Wireframes and prototypes tested before full development.',
      'A consistent visual design system across your product.',
    ],
    benefits: [
      'Higher conversion and completion rates on key actions.',
      'A more professional, trustworthy brand impression.',
      'A design system that scales cleanly as you add features.',
    ],
    approach: [
      'Research: understanding your users and their goals.',
      'Wireframing: mapping layout and flow before visual design.',
      'Visual design: applying your brand within a clear design system.',
      'Prototyping: testing interactions before development.',
      'Handoff: structured design files ready for development.',
    ],
    faqs: [
      { q: 'Do you design for existing products, or only new ones?', a: 'Both — I regularly redesign specific flows or screens within an existing product, not only full new builds.' },
      { q: 'Will the design work well on both desktop and mobile?', a: 'Yes, every design is built with responsive behavior in mind from the wireframe stage onward.' },
      { q: 'Can you design and also develop the final product?', a: 'Yes, UI/UX design is often paired with my website, web application, or mobile development services for a single, consistent delivery.' },
    ],
    related: ['website-development', 'web-application-development', 'mobile-application-development'],
  },
  {
    slug: 'digital-marketing',
    category: 'Digital Marketing',
    icon: 'TrendingUp',
    image: 'images/services/digital-marketing.png',
    title: 'Digital Marketing',
    shortDescription: 'A clear, strategic approach to growing your visibility online.',
    metaDescription:
      'Freelance digital marketer in Jaipur offering SEO, social media, and online growth strategy for businesses across India and internationally.',
    heroHeadline: 'Strategy-first digital marketing, not just posting.',
    intro: [
      'Digital marketing without a strategy is just noise. I start by understanding your business goals, then build a plan that connects SEO, content, and advertising toward those goals.',
      'Whether you’re starting from zero or need to fix an inconsistent approach, I build a plan designed around measurable outcomes.',
    ],
    problems: [
      'Your online presence feels inconsistent or reactive.',
      'You’re posting content but not seeing real business results.',
      'You’re not sure which channel deserves your budget first.',
    ],
    solutions: [
      'A strategy built around your specific business goals and budget.',
      'A content and channel plan sequenced for sustainable growth.',
      'Clear reporting so you can see what’s actually working.',
    ],
    benefits: [
      'A consistent, recognizable brand presence online.',
      'Marketing effort focused on channels that match your goals.',
      'Clearer visibility into what’s driving results.',
    ],
    approach: [
      'Discovery: understanding your business goals and audience.',
      'Strategy: defining channels, content pillars, and priorities.',
      'Execution: content, campaigns, and optimization.',
      'Reporting: reviewing performance and adjusting the plan.',
    ],
    faqs: [
      { q: 'How is this different from just posting on social media myself?', a: 'A strategic approach ties every post, ad, or page to a specific business goal and measures what’s working, instead of posting without a clear plan.' },
      { q: 'Do you work with businesses outside Jaipur?', a: 'Yes, while I’m based in Jaipur, I work with businesses across India and with international clients.' },
      { q: 'Can you guarantee specific results like rankings or follower counts?', a: 'No one can ethically guarantee specific rankings or follower counts; I focus on strategy, consistency, and measurable progress toward your goals.' },
    ],
    related: ['social-media-marketing', 'instagram-marketing', 'facebook-marketing'],
  },
  {
    slug: 'social-media-marketing',
    category: 'Digital Marketing',
    icon: 'Share2',
    image: 'images/services/social-media-marketing.png',
    title: 'Social Media Marketing',
    shortDescription: 'Consistent, on-brand social media management and content.',
    metaDescription:
      'Social media marketing and management services for businesses in Jaipur, across India, and internationally — content, strategy, and consistency.',
    heroHeadline: 'A social presence that actually represents your business.',
    intro: [
      'Consistent, well-planned social media builds familiarity and trust over time — but it only works if someone is actually planning it, not posting at random.',
      'I manage content planning, creation, and posting so your social presence stays consistent without taking up your own time.',
    ],
    problems: [
      'Your social accounts are inconsistent or inactive for long stretches.',
      'Content feels off-brand or disconnected from your business goals.',
      'You don’t have time to plan and create content regularly.',
    ],
    solutions: [
      'A content calendar built around clear content pillars.',
      'On-brand content creation, including graphics and short video.',
      'Consistent posting and basic community engagement.',
    ],
    benefits: [
      'A consistent brand presence across your social channels.',
      'Content that supports your actual business goals.',
      'Time back, since planning and creation are handled for you.',
    ],
    approach: [
      'Strategy: defining content pillars and posting cadence.',
      'Creation: producing on-brand graphics, carousels, and video content.',
      'Scheduling: consistent posting aligned to your calendar.',
      'Review: monthly check-ins on performance and direction.',
    ],
    faqs: [
      { q: 'Which platforms do you manage?', a: 'Most commonly Instagram and Facebook, with other platforms considered based on where your audience actually is.' },
      { q: 'Do I need to supply photos or video myself?', a: 'Not necessarily — I can work with what you provide, or help plan and create content from scratch depending on your package.' },
      { q: 'How involved do I need to be day-to-day?', a: 'As little or as much as you’d like; most clients review and approve a monthly content plan, and I handle execution.' },
    ],
    related: ['instagram-marketing', 'facebook-marketing', 'digital-marketing'],
  },
  {
    slug: 'instagram-marketing',
    category: 'Digital Marketing',
    icon: 'Instagram',
    image: 'images/services/instagram-marketing.png',
    title: 'Instagram Marketing',
    shortDescription: 'Strategic Instagram content built for visibility and genuine engagement.',
    metaDescription:
      'Instagram marketing services including content strategy, carousels, reels, and growth planning for businesses in Jaipur, India, and internationally.',
    heroHeadline: 'Instagram content with a strategy behind it.',
    intro: [
      'Instagram rewards consistency and genuine value — not just frequency. I build a content strategy around your business pillars, then create carousels, static posts, and reels designed to actually engage your audience.',
      'From content calendars to captions, hashtags, and reel scripts, I handle the planning so you can focus on your business.',
    ],
    problems: [
      'Your Instagram posting is inconsistent or has gone quiet.',
      'You’re posting but engagement and reach feel stagnant.',
      'You don’t have time to plan captions, hashtags, or reel scripts.',
    ],
    solutions: [
      'A content calendar built around rotating content pillars.',
      'Carousel, static post, and reel content with full captions and scripts.',
      'Hashtag and posting strategy aligned to your audience.',
    ],
    benefits: [
      'A more consistent, recognizable Instagram presence.',
      'Content designed to encourage saves, shares, and comments.',
      'A repeatable system instead of last-minute posting.',
    ],
    approach: [
      'Audit: reviewing your current Instagram presence and audience.',
      'Strategy: defining content pillars and a posting calendar.',
      'Creation: writing captions, carousel slides, and reel scripts.',
      'Review: tracking engagement and refining the approach monthly.',
    ],
    faqs: [
      { q: 'Do you create the visuals, or just the captions and strategy?', a: 'I can handle strategy, captions, and scripts, and coordinate visual creation depending on your package and available assets.' },
      { q: 'How often should we be posting?', a: 'It depends on your goals and capacity; I help define a realistic, sustainable cadence rather than an arbitrary daily quota.' },
      { q: 'Can you help with Instagram ads too?', a: 'Yes, Instagram advertising can be planned alongside organic content as part of a broader social media advertising strategy.' },
    ],
    related: ['social-media-marketing', 'facebook-marketing', 'digital-marketing'],
  },
  {
    slug: 'facebook-marketing',
    category: 'Digital Marketing',
    icon: 'ThumbsUp',
    image: 'images/services/facebook-marketing.png',
    title: 'Facebook Marketing',
    shortDescription: 'Facebook content and advertising built around real business goals.',
    metaDescription:
      'Facebook marketing and advertising services for businesses in Jaipur, across India, and internationally — content, community, and targeted campaigns.',
    heroHeadline: 'Facebook, used with a purpose.',
    intro: [
      'Facebook remains a strong channel for local businesses, community building, and targeted advertising, when it’s used with a clear strategy rather than as an afterthought.',
      'I manage content and advertising on Facebook with the same strategic approach I apply across every channel.',
    ],
    problems: [
      'Your Facebook page is outdated or inconsistently managed.',
      'You’re unsure how to reach local customers through Facebook ads.',
      'Your business page doesn’t reflect your current brand.',
    ],
    solutions: [
      'A refreshed, consistent Facebook content strategy.',
      'Targeted advertising campaigns aligned to specific goals.',
      'Community management to keep your page active and responsive.',
    ],
    benefits: [
      'A more active, credible Facebook presence.',
      'Advertising spend directed at clearly defined goals and audiences.',
      'A channel that supports local and broader visibility together.',
    ],
    approach: [
      'Audit: reviewing your current Facebook presence and goals.',
      'Strategy: content plan and advertising objectives.',
      'Execution: content, campaigns, and audience targeting.',
      'Reporting: reviewing performance and adjusting targeting.',
    ],
    faqs: [
      { q: 'Is Facebook still relevant alongside Instagram?', a: 'Yes, particularly for local audiences, community groups, and certain ad targeting options that complement an Instagram strategy.' },
      { q: 'Can you manage Facebook ads specifically?', a: 'Yes, Facebook advertising campaigns can be planned and managed as a standalone service or alongside organic content.' },
      { q: 'Do you handle responding to comments and messages?', a: 'Basic community engagement can be included depending on your package; response policies are agreed with you in advance.' },
    ],
    related: ['social-media-marketing', 'instagram-marketing', 'digital-marketing'],
  },
]

export const getServiceBySlug = (slug: string) => services.find((s) => s.slug === slug)
export const softwareServices = services.filter((s) => s.category === 'Software Development')
export const marketingServices = services.filter((s) => s.category === 'Digital Marketing')
