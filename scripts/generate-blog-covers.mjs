// Generates 50 topic-tailored, retina-sharp 1200x630 editorial SVG cover images
// in public/images/blog/<slug>.svg matching BIGCREATER65's dark SaaS aesthetic.
import { mkdirSync, writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { blogPosts } from '../src/data/blog.ts'

const outDir = fileURLToPath(new URL('../public/images/blog', import.meta.url))
mkdirSync(outDir, { recursive: true })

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
  if (s.includes('api') || s.includes('connect') || s.includes('webhook')) return 'api'
  if (s.includes('crm') || s.includes('spreadsheet') || s.includes('pipeline')) return 'crm'
  if (s.includes('speed') || s.includes('vitals') || s.includes('performance')) return 'speed'
  if (s.includes('mobile')) return 'mobile'
  if (s.includes('healthcare') || s.includes('clinic')) return 'healthcare'
  if (s.includes('real-estate') || s.includes('property')) return 'realestate'
  if (s.includes('restaurant') || s.includes('hospitality')) return 'restaurant'
  if (s.includes('lms') || s.includes('edtech') || s.includes('learning') || s.includes('coaching')) return 'edtech'
  if (s.includes('ecommerce') || s.includes('shopify') || s.includes('inventory') || s.includes('order')) return 'ecommerce'
  if (s.includes('database') || s.includes('multi-tenant') || s.includes('saas')) return 'database'
  if (s.includes('security') || s.includes('ssl')) return 'security'
  if (s.includes('instagram') || s.includes('facebook') || s.includes('social-media')) return 'social'
  if (s.includes('jaipur') || s.includes('local-seo') || s.includes('google-business')) return 'localseo'
  if (s.includes('schema') || s.includes('aeo') || s.includes('technical-seo') || s.includes('seo')) return 'seo'
  if (s.includes('dashboard') || s.includes('ui-ux') || s.includes('landing-page')) return 'dashboard'
  if (s.includes('cost') || s.includes('ads') || s.includes('funnel') || s.includes('lead')) return 'funnel'
  return 'checklist'
}

function renderScene(scene, pal) {
  switch (scene) {
    case 'whatsapp':
      return `
        <!-- Left Chat Bubble Card -->
        <rect x="650" y="130" width="210" height="145" rx="22" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.45" stroke-width="2"/>
        <circle cx="695" cy="175" r="20" fill="#10B981" fill-opacity="0.2" stroke="#34D399" stroke-width="2"/>
        <path d="M687 175 l5 5 l11 -11" stroke="#34D399" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="730" y="162" width="102" height="10" rx="5" fill="#E2E8F0" fill-opacity="0.85"/>
        <rect x="730" y="182" width="74" height="8" rx="4" fill="#94A3B8" fill-opacity="0.5"/>
        <rect x="675" y="218" width="160" height="32" rx="10" fill="${pal.a}" fill-opacity="0.25" stroke="${pal.a}" stroke-opacity="0.6"/>
        <!-- Connector Pulse -->
        <path d="M860 202 C905 202, 905 290, 945 290" stroke="${pal.b}" stroke-width="3" stroke-dasharray="7 6" fill="none"/>
        <circle cx="902" cy="246" r="10" fill="${pal.b}"/>
        <!-- Right CRM Card -->
        <rect x="945" y="210" width="195" height="250" rx="22" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.5" stroke-width="2"/>
        <rect x="970" y="240" width="100" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.9"/>
        <rect x="970" y="272" width="145" height="44" rx="12" fill="#16294A" stroke="${pal.b}" stroke-opacity="0.35"/>
        <rect x="970" y="330" width="145" height="44" rx="12" fill="#16294A" stroke="${pal.a}" stroke-opacity="0.35"/>
        <rect x="970" y="388" width="145" height="44" rx="12" fill="#16294A" stroke="#34D399" stroke-opacity="0.45"/>
        <circle cx="1095" cy="294" r="7" fill="${pal.b}"/>
        <circle cx="1095" cy="352" r="7" fill="${pal.a}"/>
        <circle cx="1095" cy="410" r="7" fill="#34D399"/>
      `
    case 'api':
      return `
        <!-- Central API Hub -->
        <polygon points="890,220 965,263 965,350 890,393 815,350 815,263" fill="#0F1D36" stroke="${pal.b}" stroke-width="3"/>
        <polygon points="890,248 940,277 940,335 890,364 840,335 840,277" fill="${pal.a}" fill-opacity="0.22" stroke="${pal.a}" stroke-width="2"/>
        <text x="890" y="314" text-anchor="middle" fill="#FFFFFF" font-family="system-ui, sans-serif" font-size="24" font-weight="700">API</text>
        <!-- Connected Nodes -->
        <line x1="815" y1="270" x2="720" y2="210" stroke="${pal.b}" stroke-width="2.5" stroke-dasharray="6 5"/>
        <line x1="815" y1="345" x2="720" y2="415" stroke="${pal.a}" stroke-width="2.5" stroke-dasharray="6 5"/>
        <line x1="965" y1="270" x2="1060" y2="210" stroke="${pal.b}" stroke-width="2.5" stroke-dasharray="6 5"/>
        <line x1="965" y1="345" x2="1060" y2="415" stroke="${pal.a}" stroke-width="2.5" stroke-dasharray="6 5"/>
        <rect x="645" y="165" width="95" height="75" rx="16" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.6" stroke-width="2"/>
        <rect x="645" y="380" width="95" height="75" rx="16" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.6" stroke-width="2"/>
        <rect x="1040" y="165" width="95" height="75" rx="16" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.6" stroke-width="2"/>
        <rect x="1040" y="380" width="95" height="75" rx="16" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.6" stroke-width="2"/>
        <circle cx="692" cy="202" r="14" fill="${pal.b}" fill-opacity="0.35"/>
        <circle cx="692" cy="417" r="14" fill="${pal.a}" fill-opacity="0.35"/>
        <circle cx="1087" cy="202" r="14" fill="${pal.b}" fill-opacity="0.35"/>
        <circle cx="1087" cy="417" r="14" fill="${pal.a}" fill-opacity="0.35"/>
      `
    case 'crm':
      return `
        <!-- 3-Column Kanban Pipeline -->
        <rect x="640" y="135" width="500" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.35" stroke-width="2"/>
        <rect x="665" y="165" width="140" height="305" rx="14" fill="#132544"/>
        <rect x="820" y="165" width="140" height="305" rx="14" fill="#132544"/>
        <rect x="975" y="165" width="140" height="305" rx="14" fill="#132544"/>
        <rect x="680" y="182" width="70" height="9" rx="4.5" fill="${pal.b}"/>
        <rect x="835" y="182" width="75" height="9" rx="4.5" fill="${pal.a}"/>
        <rect x="990" y="182" width="65" height="9" rx="4.5" fill="#34D399"/>
        <rect x="678" y="210" width="114" height="62" rx="10" fill="#1B3259" stroke="${pal.b}" stroke-opacity="0.35"/>
        <rect x="678" y="286" width="114" height="62" rx="10" fill="#1B3259"/>
        <rect x="833" y="210" width="114" height="62" rx="10" fill="#1B3259" stroke="${pal.a}" stroke-opacity="0.45"/>
        <rect x="833" y="286" width="114" height="62" rx="10" fill="#1B3259"/>
        <rect x="833" y="362" width="114" height="62" rx="10" fill="#1B3259"/>
        <rect x="988" y="210" width="114" height="62" rx="10" fill="#1B3259" stroke="#34D399" stroke-opacity="0.5"/>
        <rect x="988" y="286" width="114" height="62" rx="10" fill="#1B3259" stroke="#34D399" stroke-opacity="0.35"/>
      `
    case 'speed':
      return `
        <!-- Core Web Vitals Speedometer -->
        <circle cx="890" cy="325" r="155" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.25" stroke-width="2"/>
        <path d="M770 350 A122 122 0 1 1 1010 350" fill="none" stroke="#1E3357" stroke-width="22" stroke-linecap="round"/>
        <path d="M770 350 A122 122 0 1 1 998 270" fill="none" stroke="url(#gradAccent)" stroke-width="22" stroke-linecap="round"/>
        <line x1="890" y1="325" x2="972" y2="255" stroke="#FFFFFF" stroke-width="6" stroke-linecap="round"/>
        <circle cx="890" cy="325" r="14" fill="${pal.b}"/>
        <rect x="820" y="388" width="140" height="36" rx="18" fill="#10B981" fill-opacity="0.2" stroke="#34D399"/>
        <text x="890" y="412" text-anchor="middle" fill="#6EE7B7" font-family="system-ui, sans-serif" font-size="18" font-weight="700">99 / 100</text>
      `
    case 'mobile':
      return `
        <!-- Desktop + Mobile Responsive Pair -->
        <rect x="650" y="150" width="340" height="240" rx="18" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.45" stroke-width="2"/>
        <circle cx="676" cy="174" r="5" fill="#EF4444" fill-opacity="0.7"/>
        <circle cx="694" cy="174" r="5" fill="#F59E0B" fill-opacity="0.7"/>
        <circle cx="712" cy="174" r="5" fill="#10B981" fill-opacity="0.7"/>
        <rect x="676" y="205" width="140" height="16" rx="8" fill="#FFFFFF" fill-opacity="0.85"/>
        <rect x="676" y="235" width="190" height="10" rx="5" fill="#94A3B8" fill-opacity="0.45"/>
        <rect x="676" y="268" width="95" height="34" rx="10" fill="${pal.a}"/>
        <!-- Overlapping Smartphone -->
        <rect x="945" y="195" width="175" height="315" rx="28" fill="#0B1528" stroke="${pal.b}" stroke-width="3"/>
        <rect x="1008" y="210" width="48" height="6" rx="3" fill="#334155"/>
        <rect x="968" y="240" width="128" height="82" rx="14" fill="url(#gradAccent)" fill-opacity="0.28" stroke="${pal.b}" stroke-opacity="0.5"/>
        <rect x="968" y="340" width="128" height="46" rx="10" fill="#16294A"/>
        <rect x="968" y="400" width="128" height="46" rx="10" fill="#16294A"/>
        <rect x="968" y="460" width="128" height="28" rx="10" fill="${pal.b}"/>
      `
    case 'healthcare':
      return `
        <!-- Clinic Appointment UI -->
        <rect x="665" y="135" width="450" height="360" rx="26" fill="#0F1D36" stroke="#34D399" stroke-opacity="0.45" stroke-width="2"/>
        <circle cx="745" cy="215" r="38" fill="#10B981" fill-opacity="0.2" stroke="#34D399" stroke-width="2.5"/>
        <rect x="739" y="197" width="12" height="36" rx="4" fill="#34D399"/>
        <rect x="727" y="209" width="36" height="12" rx="4" fill="#34D399"/>
        <rect x="810" y="192" width="180" height="14" rx="7" fill="#FFFFFF" fill-opacity="0.9"/>
        <rect x="810" y="220" width="120" height="10" rx="5" fill="#94A3B8" fill-opacity="0.5"/>
        <rect x="705" y="285" width="175" height="72" rx="14" fill="#152A4A" stroke="${pal.b}" stroke-opacity="0.4"/>
        <rect x="900" y="285" width="175" height="72" rx="14" fill="#152A4A" stroke="#34D399" stroke-opacity="0.5"/>
        <rect x="705" y="382" width="370" height="70" rx="16" fill="#10B981" fill-opacity="0.18" stroke="#34D399"/>
      `
    case 'realestate':
      return `
        <!-- Property Portal Filter Card -->
        <rect x="655" y="135" width="470" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.4" stroke-width="2"/>
        <rect x="685" y="165" width="410" height="44" rx="12" fill="#162A4C" stroke="${pal.a}" stroke-opacity="0.4"/>
        <rect x="685" y="232" width="195" height="230" rx="16" fill="#162A4C"/>
        <rect x="900" y="232" width="195" height="230" rx="16" fill="#162A4C"/>
        <!-- Minimal House Silhouettes -->
        <polygon points="782,265 725,310 839,310" fill="${pal.b}" fill-opacity="0.45"/>
        <rect x="742" y="310" width="80" height="58" rx="4" fill="${pal.a}" fill-opacity="0.45"/>
        <polygon points="997,265 940,310 1054,310" fill="${pal.a}" fill-opacity="0.45"/>
        <rect x="957" y="310" width="80" height="58" rx="4" fill="${pal.b}" fill-opacity="0.45"/>
        <rect x="710" y="392" width="130" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.8"/>
        <rect x="925" y="392" width="130" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.8"/>
        <rect x="710" y="420" width="90" height="22" rx="8" fill="${pal.b}"/>
        <rect x="925" y="420" width="90" height="22" rx="8" fill="${pal.a}"/>
      `
    case 'restaurant':
      return `
        <!-- Menu & Table Reservation Card -->
        <rect x="665" y="135" width="450" height="360" rx="26" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.45" stroke-width="2"/>
        <circle cx="890" cy="245" r="68" fill="#162A4C" stroke="${pal.b}" stroke-width="3"/>
        <circle cx="890" cy="245" r="46" fill="none" stroke="${pal.a}" stroke-opacity="0.7" stroke-width="2" stroke-dasharray="6 4"/>
        <rect x="720" y="348" width="155" height="44" rx="12" fill="#162A4C" stroke="${pal.b}" stroke-opacity="0.4"/>
        <rect x="905" y="348" width="155" height="44" rx="12" fill="#162A4C" stroke="${pal.a}" stroke-opacity="0.4"/>
        <rect x="720" y="414" width="340" height="48" rx="14" fill="url(#gradAccent)"/>
      `
    case 'edtech':
      return `
        <!-- LMS Student Course Portal -->
        <rect x="655" y="135" width="470" height="360" rx="24" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.45" stroke-width="2"/>
        <polygon points="890,175 980,212 890,248 800,212" fill="${pal.b}" fill-opacity="0.3" stroke="${pal.b}" stroke-width="2.5"/>
        <rect x="700" y="280" width="380" height="46" rx="12" fill="#162A4C"/>
        <rect x="700" y="280" width="265" height="46" rx="12" fill="url(#gradAccent)" fill-opacity="0.6"/>
        <rect x="700" y="348" width="178" height="110" rx="14" fill="#162A4C" stroke="${pal.b}" stroke-opacity="0.35"/>
        <rect x="902" y="348" width="178" height="110" rx="14" fill="#162A4C" stroke="${pal.a}" stroke-opacity="0.35"/>
      `
    case 'ecommerce':
      return `
        <!-- Storefront & Inventory Cards -->
        <rect x="650" y="135" width="480" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.4" stroke-width="2"/>
        <rect x="680" y="168" width="132" height="150" rx="16" fill="#162A4C" stroke="${pal.b}" stroke-opacity="0.4"/>
        <rect x="826" y="168" width="132" height="150" rx="16" fill="#162A4C" stroke="${pal.a}" stroke-opacity="0.45"/>
        <rect x="972" y="168" width="132" height="150" rx="16" fill="#162A4C" stroke="#34D399" stroke-opacity="0.45"/>
        <circle cx="746" cy="222" r="28" fill="${pal.b}" fill-opacity="0.28"/>
        <circle cx="892" cy="222" r="28" fill="${pal.a}" fill-opacity="0.28"/>
        <circle cx="1038" cy="222" r="28" fill="#34D399" fill-opacity="0.28"/>
        <rect x="680" y="344" width="424" height="118" rx="16" fill="#132544"/>
        <rect x="705" y="372" width="170" height="14" rx="7" fill="#FFFFFF" fill-opacity="0.85"/>
        <rect x="705" y="404" width="110" height="10" rx="5" fill="#94A3B8" fill-opacity="0.5"/>
        <rect x="935" y="380" width="140" height="44" rx="12" fill="url(#gradAccent)"/>
      `
    case 'database':
      return `
        <!-- Layered Database & Multi-Tenant Architecture -->
        <ellipse cx="890" cy="195" rx="145" ry="42" fill="#162A4C" stroke="${pal.b}" stroke-width="2.5"/>
        <path d="M745 195 v95 c0 23 65 42 145 42 s145 -19 145 -42 v-95" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.65" stroke-width="2.5"/>
        <path d="M745 290 v95 c0 23 65 42 145 42 s145 -19 145 -42 v-95" fill="#0D1930" stroke="${pal.a}" stroke-opacity="0.7" stroke-width="2.5"/>
        <ellipse cx="890" cy="290" rx="145" ry="42" fill="none" stroke="${pal.b}" stroke-opacity="0.5" stroke-width="2"/>
        <circle cx="795" cy="252" r="8" fill="#34D399"/>
        <circle cx="795" cy="348" r="8" fill="${pal.b}"/>
        <rect x="820" y="246" width="130" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.8"/>
        <rect x="820" y="342" width="150" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.7"/>
      `
    case 'security':
      return `
        <!-- SSL Shield & Lock -->
        <path d="M890 130 L1035 188 V315 C1035 408 970 468 890 500 C810 468 745 408 745 315 V188 Z" fill="#0F1D36" stroke="${pal.b}" stroke-width="3"/>
        <path d="M890 165 L1002 210 V310 C1002 382 952 430 890 456 C828 430 778 382 778 310 V210 Z" fill="${pal.a}" fill-opacity="0.2"/>
        <path d="M848 315 l28 28 l58 -62" stroke="#34D399" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      `
    case 'social':
      return `
        <!-- Carousel & Story Cards -->
        <rect x="650" y="175" width="215" height="275" rx="22" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.55" stroke-width="2"/>
        <rect x="745" y="135" width="235" height="300" rx="24" fill="#132544" stroke="${pal.b}" stroke-width="2.5"/>
        <rect x="935" y="190" width="185" height="270" rx="22" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.5" stroke-width="2"/>
        <rect x="775" y="172" width="175" height="115" rx="14" fill="url(#gradAccent)" fill-opacity="0.35"/>
        <rect x="775" y="310" width="140" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.9"/>
        <rect x="775" y="336" width="110" height="10" rx="5" fill="#94A3B8" fill-opacity="0.5"/>
        <circle cx="805" cy="392" r="14" fill="${pal.b}" fill-opacity="0.3"/>
        <circle cx="848" cy="392" r="14" fill="${pal.a}" fill-opacity="0.3"/>
        <circle cx="891" cy="392" r="14" fill="#34D399" fill-opacity="0.3"/>
      `
    case 'localseo':
      return `
        <!-- Local Map Pin + Google Search Card -->
        <rect x="655" y="145" width="470" height="62" rx="31" fill="#0F1D36" stroke="${pal.b}" stroke-width="2.5"/>
        <circle cx="700" cy="176" r="13" fill="none" stroke="${pal.b}" stroke-width="3"/>
        <line x1="710" y1="186" x2="722" y2="198" stroke="${pal.b}" stroke-width="3" stroke-linecap="round"/>
        <rect x="742" y="170" width="210" height="12" rx="6" fill="#E2E8F0" fill-opacity="0.8"/>
        <rect x="655" y="232" width="470" height="250" rx="24" fill="#0F1D36" stroke="${pal.a}" stroke-opacity="0.4" stroke-width="2"/>
        <!-- Map Pin -->
        <path d="M890 272 C855 272 828 299 828 334 C828 380 890 438 890 438 C890 438 952 380 952 334 C952 299 925 272 890 272 Z" fill="url(#gradAccent)" fill-opacity="0.35" stroke="${pal.b}" stroke-width="3"/>
        <circle cx="890" cy="332" r="22" fill="#34D399"/>
      `
    case 'seo':
      return `
        <!-- Search Rankings & Schema Graph -->
        <rect x="655" y="135" width="470" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.4" stroke-width="2"/>
        <rect x="690" y="172" width="400" height="52" rx="14" fill="#162A4C" stroke="${pal.b}" stroke-opacity="0.5"/>
        <rect x="715" y="192" width="180" height="12" rx="6" fill="#FFFFFF" fill-opacity="0.9"/>
        <rect x="690" y="248" width="400" height="64" rx="14" fill="#162A4C" stroke="#34D399" stroke-opacity="0.5"/>
        <rect x="690" y="328" width="400" height="64" rx="14" fill="#162A4C"/>
        <rect x="690" y="408" width="280" height="52" rx="14" fill="#162A4C"/>
        <path d="M1020 435 L1055 395 L1085 415" stroke="${pal.b}" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      `
    case 'dashboard':
      return `
        <!-- SaaS Admin Dashboard Mockup -->
        <rect x="645" y="135" width="490" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.45" stroke-width="2"/>
        <rect x="645" y="135" width="115" height="360" rx="24" fill="#0B1528"/>
        <rect x="672" y="180" width="60" height="10" rx="5" fill="${pal.b}"/>
        <rect x="672" y="212" width="52" height="8" rx="4" fill="#64748B"/>
        <rect x="672" y="238" width="66" height="8" rx="4" fill="#64748B"/>
        <rect x="672" y="264" width="48" height="8" rx="4" fill="#64748B"/>
        <rect x="782" y="168" width="155" height="88" rx="14" fill="#162A4C" stroke="${pal.b}" stroke-opacity="0.4"/>
        <rect x="955" y="168" width="155" height="88" rx="14" fill="#162A4C" stroke="${pal.a}" stroke-opacity="0.4"/>
        <rect x="782" y="278" width="328" height="186" rx="16" fill="#132544"/>
        <path d="M808 426 Q865 360 925 385 T1084 312" stroke="url(#gradAccent)" stroke-width="5" fill="none" stroke-linecap="round"/>
      `
    case 'funnel':
      return `
        <!-- Ascending Growth & Conversion Funnel -->
        <rect x="655" y="135" width="470" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.4" stroke-width="2"/>
        <rect x="705" y="340" width="62" height="115" rx="12" fill="#162A4C"/>
        <rect x="795" y="290" width="62" height="165" rx="12" fill="${pal.a}" fill-opacity="0.55"/>
        <rect x="885" y="235" width="62" height="220" rx="12" fill="${pal.a}"/>
        <rect x="975" y="180" width="62" height="275" rx="12" fill="url(#gradAccent)"/>
        <path d="M720 310 L820 260 L915 210 L1005 158" stroke="#FFFFFF" stroke-width="3.5" fill="none" stroke-linecap="round"/>
        <circle cx="1005" cy="158" r="9" fill="#34D399"/>
      `
    default:
      return `
        <!-- Structured Checklist Card -->
        <rect x="665" y="135" width="450" height="360" rx="24" fill="#0F1D36" stroke="${pal.b}" stroke-opacity="0.4" stroke-width="2"/>
        <circle cx="725" cy="215" r="18" fill="#10B981" fill-opacity="0.2" stroke="#34D399" stroke-width="2.5"/>
        <path d="M717 215 l5 5 l11 -11" stroke="#34D399" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="765" y="207" width="290" height="16" rx="8" fill="#E2E8F0" fill-opacity="0.88"/>
        <circle cx="725" cy="295" r="18" fill="${pal.b}" fill-opacity="0.2" stroke="${pal.b}" stroke-width="2.5"/>
        <path d="M717 295 l5 5 l11 -11" stroke="${pal.b}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="765" y="287" width="250" height="16" rx="8" fill="#E2E8F0" fill-opacity="0.78"/>
        <circle cx="725" cy="375" r="18" fill="${pal.a}" fill-opacity="0.2" stroke="${pal.a}" stroke-width="2.5"/>
        <path d="M717 375 l5 5 l11 -11" stroke="${pal.a}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="765" y="367" width="270" height="16" rx="8" fill="#E2E8F0" fill-opacity="0.68"/>
        <rect x="705" y="430" width="370" height="28" rx="10" fill="url(#gradAccent)" fill-opacity="0.3"/>
      `
  }
}

function wrapTitle(title, maxChars = 24) {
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

for (const post of blogPosts) {
  const pal = PALETTES[post.category] || PALETTES['Web Development']
  const scene = pickScene(post)
  const titleLines = wrapTitle(post.title, 22)
  const tagText = post.tags.slice(0, 2).map((t) => `#${t.replace(/\s+/g, '')}`).join('   ')

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630" role="img" aria-label="${esc(post.title)}">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#070D1B"/>
      <stop offset="55%" stop-color="#0C1930"/>
      <stop offset="100%" stop-color="#091326"/>
    </linearGradient>
    <radialGradient id="glow1" cx="78%" cy="35%" r="48%">
      <stop offset="0%" stop-color="${pal.glow}" stop-opacity="0.34"/>
      <stop offset="100%" stop-color="${pal.glow}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="glow2" cx="15%" cy="85%" r="40%">
      <stop offset="0%" stop-color="${pal.b}" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="${pal.b}" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="gradAccent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${pal.a}"/>
      <stop offset="100%" stop-color="${pal.b}"/>
    </linearGradient>
    <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#FFFFFF" stroke-opacity="0.04" stroke-width="1"/>
    </pattern>
  </defs>

  <rect width="1200" height="630" fill="url(#bg)"/>
  <rect width="1200" height="630" fill="url(#grid)"/>
  <rect width="1200" height="630" fill="url(#glow1)"/>
  <rect width="1200" height="630" fill="url(#glow2)"/>

  <!-- Top Accent Stripe -->
  <rect x="0" y="0" width="1200" height="6" fill="url(#gradAccent)"/>

  <!-- Left Editorial Block -->
  <rect x="72" y="88" width="${Math.max(175, post.category.length * 11 + 48)}" height="40" rx="20" fill="${pal.a}" fill-opacity="0.18" stroke="${pal.pill}" stroke-opacity="0.55" stroke-width="1.5"/>
  <text x="96" y="114" fill="${pal.pill}" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="17" font-weight="700" letter-spacing="0.8">${esc(post.category.toUpperCase())}</text>

  ${titleLines
    .map(
      (line, idx) =>
        `<text x="72" y="${214 + idx * 60}" fill="#FFFFFF" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="46" font-weight="800">${esc(line)}</text>`,
    )
    .join('\n  ')}

  <rect x="72" y="420" width="84" height="5" rx="2.5" fill="url(#gradAccent)"/>
  <text x="72" y="466" fill="#94A3B8" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="20" font-weight="500">${esc(tagText)}</text>

  <!-- Brand Footer -->
  <text x="72" y="556" fill="#E2E8F0" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="20" font-weight="700" letter-spacing="1.2">BIGCREATER65</text>
  <text x="256" y="556" fill="#64748B" font-family="system-ui, -apple-system, Segoe UI, sans-serif" font-size="18" font-weight="500">·  ${esc(post.readTime)}</text>

  <!-- Right Topic Illustration -->
  ${renderScene(scene, pal)}
</svg>
`
  writeFileSync(`${outDir}/${post.slug}.svg`, svg, 'utf-8')
}

console.log(`Generated ${blogPosts.length} topic-tailored blog cover SVGs in public/images/blog/`)
