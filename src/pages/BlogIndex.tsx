import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Seo, organizationJsonLd, breadcrumbJsonLd } from '../seo/Seo'
import { Container, SectionHeading, Badge } from '../components/ui'
import { blogPosts } from '../data/blog'
import { assetUrl } from '../utils/assetUrl'
import { FinalCta } from '../sections/FinalCta'

const PAGE_SIZE = 12

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BlogIndex() {
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [page, setPage] = useState(1)

  const sorted = useMemo(() => [...blogPosts].sort((a, b) => b.date.localeCompare(a.date)), [])

  const categories = useMemo(() => {
    const counts = new Map<string, number>()
    for (const p of sorted) {
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1)
    }
    return ['All', ...Array.from(counts.keys()).sort()]
  }, [sorted])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return sorted.filter((post) => {
      if (activeCategory !== 'All' && post.category !== activeCategory) return false
      if (!q) return true
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [sorted, activeCategory, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  const handleCategoryChange = (cat: string) => {
    setActiveCategory(cat)
    setPage(1)
  }

  const handleQueryChange = (val: string) => {
    setQuery(val)
    setPage(1)
  }

  return (
    <>
      <Seo
        title="Blog & Resources"
        description={`${blogPosts.length} practical, original articles on web development, custom software, SaaS, CRM automation, local SEO, and digital marketing for businesses in Jaipur, across India, and internationally.`}
        path="/blog/"
        jsonLd={[organizationJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }])]}
      />

      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow={`Blog & Resources · ${blogPosts.length} Guides`}
            title="Practical reading for growing businesses."
            description="Original, research-backed guides on web development, custom software, automation, and digital marketing — written to be genuinely useful."
          />

          {/* Search & Category Filter Bar */}
          <div className="mb-10 flex flex-col gap-4">
            <div className="relative max-w-md">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
              <input
                type="search"
                value={query}
                onChange={(e) => handleQueryChange(e.target.value)}
                placeholder="Search articles, topics, or keywords..."
                aria-label="Search blog articles"
                className="w-full rounded-xl border border-white/10 bg-[var(--color-card)] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[var(--color-muted)] focus:border-cyan-400/50 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const count = cat === 'All' ? sorted.length : sorted.filter((p) => p.category === cat).length
                const isActive = activeCategory === cat
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleCategoryChange(cat)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200'
                        : 'border-white/10 bg-[var(--color-card)] text-[var(--color-muted)] hover:border-white/25 hover:text-white'
                    }`}
                  >
                    {cat} <span className="ml-1 opacity-70">({count})</span>
                  </button>
                )
              })}
            </div>
          </div>

          {paginated.length === 0 ? (
            <div className="glass-border rounded-2xl bg-[var(--color-card)] p-10 text-center">
              <p className="text-base font-medium text-white">No articles matched "{query}".</p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setActiveCategory('All')
                  setPage(1)
                }}
                className="mt-4 text-sm text-cyan-300 hover:underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {paginated.map((post) => (
                <Link
                  key={post.slug}
                  to={`/blog/${post.slug}/`}
                  className="group glass-border flex flex-col overflow-hidden rounded-2xl bg-[var(--color-card)] transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/10 bg-[#070D1B]">
                    <img
                      src={assetUrl(`images/blog/${post.slug}.svg`)}
                      alt={post.title}
                      width={1200}
                      height={630}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div>
                      <Badge>{post.category}</Badge>
                    </div>
                    <h2 className="mt-3 text-base font-semibold leading-snug text-white group-hover:text-cyan-200 transition-colors">
                      {post.title}
                    </h2>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">{post.excerpt}</p>
                    <div className="mt-5 flex items-center justify-between text-xs text-[var(--color-muted)]">
                      <span>{formatDate(post.date)}</span>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {totalPages > 1 && (
            <nav aria-label="Blog pagination" className="mt-12 flex items-center justify-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                className="rounded-lg border border-white/10 bg-[var(--color-card)] px-3.5 py-2 text-xs font-medium text-white disabled:opacity-40"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                    n === currentPage
                      ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200'
                      : 'border-white/10 bg-[var(--color-card)] text-[var(--color-muted)] hover:text-white'
                  }`}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                className="rounded-lg border border-white/10 bg-[var(--color-card)] px-3.5 py-2 text-xs font-medium text-white disabled:opacity-40"
              >
                Next
              </button>
            </nav>
          )}
        </Container>
      </section>

      <FinalCta />
    </>
  )
}
