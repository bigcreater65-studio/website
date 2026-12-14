import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search } from 'lucide-react'
import { Seo, organizationJsonLd, breadcrumbJsonLd } from '../seo/Seo'
import { Container, SectionHeading, Badge } from '../components/ui'
import { assetUrl } from '../utils/assetUrl'
import { FinalCta } from '../sections/FinalCta'

const PAGE_SIZE = 12

type BlogIndexItem = {
  slug: string
  title: string
  excerpt: string
  date: string
  category: string
  tags: string[]
  readTime: string
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
}

function getPageWindow(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const pages: (number | 'ellipsis')[] = [1]
  if (current > 3) pages.push('ellipsis')
  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)
  for (let i = start; i <= end; i++) pages.push(i)
  if (current < total - 2) pages.push('ellipsis')
  pages.push(total)
  return pages
}

export default function BlogIndex() {
  const [posts, setPosts] = useState<BlogIndexItem[]>([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('All')
  const [page, setPage] = useState(1)

  useEffect(() => {
    let active = true
    fetch(assetUrl('data/blog-index.json'))
      .then((res) => res.json())
      .then((data: BlogIndexItem[]) => {
        if (active) {
          setPosts(data)
          setLoading(false)
        }
      })
      .catch(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [])

  const categoryCounts = useMemo(() => {
    const counts = new Map<string, number>()
    for (const p of posts) {
      counts.set(p.category, (counts.get(p.category) ?? 0) + 1)
    }
    return counts
  }, [posts])

  const categories = useMemo(() => ['All', ...Array.from(categoryCounts.keys()).sort()], [categoryCounts])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return posts.filter((post) => {
      if (activeCategory !== 'All' && post.category !== activeCategory) return false
      if (!q) return true
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      )
    })
  }, [posts, activeCategory, query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const currentPage = Math.min(page, totalPages)
  const startIdx = (currentPage - 1) * PAGE_SIZE
  const paginated = filtered.slice(startIdx, startIdx + PAGE_SIZE)
  const pageWindow = getPageWindow(currentPage, totalPages)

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
        description="1,000 practical articles on web development, custom software, SaaS, CRM automation, local SEO, and digital marketing for businesses in Jaipur, across India, and internationally."
        path="/blog/"
        jsonLd={[organizationJsonLd(), breadcrumbJsonLd([{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }])]}
      />

      <section className="bg-[var(--color-bg)] py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow={`Blog & Resources · ${(posts.length || 1000).toLocaleString('en-IN')} Guides`}
            title="Practical reading for growing businesses."
            description="Original, industry-tailored guides on web development, custom software, automation, and digital marketing — organized for fast search and discovery."
          />

          {/* Search & Category Filter Bar */}
          <div className="mb-8 flex flex-col gap-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative w-full max-w-md">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-muted)]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  placeholder="Search 1,000+ guides by industry, topic, or keyword..."
                  aria-label="Search blog articles"
                  className="w-full rounded-xl border border-white/10 bg-[var(--color-card)] py-2.5 pl-10 pr-4 text-sm text-white placeholder:text-[var(--color-muted)] focus:border-cyan-400/50 focus:outline-none"
                />
              </div>
              {!loading && filtered.length > 0 && (
                <p className="text-xs text-[var(--color-muted)]">
                  Showing {startIdx + 1}–{Math.min(startIdx + PAGE_SIZE, filtered.length)} of{' '}
                  {filtered.length.toLocaleString('en-IN')} guides
                </p>
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const count = cat === 'All' ? posts.length : (categoryCounts.get(cat) ?? 0)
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

          {loading ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="glass-border h-80 animate-pulse rounded-2xl bg-[var(--color-card)]" />
              ))}
            </div>
          ) : paginated.length === 0 ? (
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
                    <h2 className="mt-3 text-base font-semibold leading-snug text-white transition-colors group-hover:text-cyan-200">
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
            <nav aria-label="Blog pagination" className="mt-12 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1))
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="rounded-lg border border-white/10 bg-[var(--color-card)] px-3.5 py-2 text-xs font-medium text-white disabled:opacity-40"
              >
                Previous
              </button>
              {pageWindow.map((item, idx) =>
                item === 'ellipsis' ? (
                  <span key={`e-${idx}`} className="px-2 text-xs text-[var(--color-muted)]">
                    …
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    onClick={() => {
                      setPage(item)
                      window.scrollTo({ top: 0, behavior: 'smooth' })
                    }}
                    className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                      item === currentPage
                        ? 'border-cyan-400/60 bg-cyan-400/15 text-cyan-200'
                        : 'border-white/10 bg-[var(--color-card)] text-[var(--color-muted)] hover:text-white'
                    }`}
                  >
                    {item}
                  </button>
                ),
              )}
              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1))
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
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
