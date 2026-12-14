import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { CheckCircle2, Sparkles, ListChecks } from 'lucide-react'
import { Seo, organizationJsonLd, breadcrumbJsonLd, articleJsonLd, faqJsonLd } from '../seo/Seo'
import { Container, Badge, Button } from '../components/ui'
import { Breadcrumbs } from '../components/Breadcrumbs'
import type { BlogPost as BlogPostType } from '../data/blog'
import { assetUrl } from '../utils/assetUrl'
import { FinalCta } from '../sections/FinalCta'
import NotFound from './NotFound'

type FullBlogPost = BlogPostType & {
  keyTakeaways?: string[]
  checklist?: string[]
  relatedPosts?: { slug: string; title: string; excerpt: string }[]
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BlogPost() {
  const { slug } = useParams()
  const [post, setPost] = useState<FullBlogPost | null>(null)
  const [status, setStatus] = useState<'loading' | 'ok' | 'notfound'>('loading')

  useEffect(() => {
    if (!slug) {
      setStatus('notfound')
      return
    }
    let active = true
    setStatus('loading')
    fetch(assetUrl(`data/posts/${slug}.json`))
      .then((res) => {
        if (!res.ok) throw new Error('Not found')
        return res.json()
      })
      .then((data: FullBlogPost) => {
        if (active) {
          setPost(data)
          setStatus('ok')
        }
      })
      .catch(() => {
        if (active) setStatus('notfound')
      })
    return () => {
      active = false
    }
  }, [slug])

  if (status === 'notfound') return <NotFound />

  if (status === 'loading' || !post) {
    return (
      <section className="bg-[var(--color-bg)] py-28">
        <Container className="max-w-3xl">
          <div className="h-8 w-32 animate-pulse rounded-full bg-white/10" />
          <div className="mt-6 h-12 w-3/4 animate-pulse rounded-xl bg-white/10" />
          <div className="mt-8 aspect-[16/9] w-full animate-pulse rounded-2xl bg-white/10" />
        </Container>
      </section>
    )
  }

  const related = post.relatedPosts ?? []
  const tocItems = post.sections
    .map((s, idx) => (s.heading ? { id: `section-${idx}`, heading: s.heading } : null))
    .filter((x): x is { id: string; heading: string } => Boolean(x))

  return (
    <>
      <Seo
        title={post.title}
        description={post.metaDescription}
        path={`/blog/${post.slug}/`}
        image={`images/blog/${post.slug}.svg`}
        jsonLd={[
          organizationJsonLd(),
          articleJsonLd(post),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog/' },
            { name: post.title, path: `/blog/${post.slug}/` },
          ]),
          ...(post.faqs && post.faqs.length > 0 ? [faqJsonLd(post.faqs)] : []),
        ]}
      />

      <article className="bg-[var(--color-bg)] py-20 sm:pt-28 sm:pb-20">
        <Container className="max-w-3xl">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Blog', path: '/blog/' }, { name: post.title, path: `/blog/${post.slug}/` }]} />
          <Badge>{post.category}</Badge>
          <h1 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">{post.title}</h1>

          <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[var(--color-muted)]">
            <span>{post.author}</span>
            <span aria-hidden="true">&middot;</span>
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span aria-hidden="true">&middot;</span>
            <span>{post.readTime}</span>
          </div>

          <div className="mt-7 overflow-hidden rounded-2xl border border-white/10 bg-[#070D1B]">
            <img
              src={assetUrl(`images/blog/${post.slug}.svg`)}
              alt={post.title}
              width={1200}
              height={630}
              className="aspect-[16/9] w-full object-cover"
            />
          </div>

          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <aside className="mt-8 rounded-2xl border border-cyan-400/25 bg-cyan-400/5 p-6">
              <div className="flex items-center gap-2 text-sm font-semibold text-cyan-300">
                <Sparkles className="h-4 w-4" />
                <span>Key Takeaways</span>
              </div>
              <ul className="mt-3 space-y-2.5">
                {post.keyTakeaways.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--color-muted)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}

          {tocItems.length >= 3 && (
            <nav aria-label="Table of contents" className="mt-6 rounded-2xl border border-white/10 bg-[var(--color-card)] p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">In This Guide</p>
              <ol className="mt-3 space-y-1.5 text-sm text-[var(--color-muted)]">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="transition-colors hover:text-cyan-300">
                      {item.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          )}

          <div className="mt-8 space-y-7">
            {post.sections.map((section, i) => (
              <div key={i} id={section.heading ? `section-${i}` : undefined} className="scroll-mt-24">
                {section.heading && <h2 className="mb-3 text-xl font-semibold text-white">{section.heading}</h2>}
                {section.paragraphs.map((p, j) => (
                  <p key={j} className="mb-3.5 text-base leading-relaxed text-[var(--color-muted)]">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>

          {post.checklist && post.checklist.length > 0 && (
            <section className="mt-10 rounded-2xl border border-blue-400/25 bg-[var(--color-card)] p-6">
              <div className="flex items-center gap-2 text-base font-semibold text-white">
                <ListChecks className="h-5 w-5 text-cyan-400" />
                <h2>Actionable Implementation Checklist</h2>
              </div>
              <ul className="mt-4 space-y-3">
                {post.checklist.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm leading-relaxed text-[var(--color-muted)]">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/15 text-xs font-semibold text-cyan-300">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {post.faqs && post.faqs.length > 0 && (
            <section className="mt-10 rounded-2xl border border-white/10 bg-[var(--color-card)] p-6">
              <h2 className="text-lg font-semibold text-white">Frequently Asked Questions</h2>
              <div className="mt-4 space-y-4">
                {post.faqs.map((item, idx) => (
                  <div key={idx}>
                    <h3 className="text-sm font-semibold text-cyan-300">{item.q}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--color-muted)]">{item.a}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <div className="mt-6 flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span key={tag} className="glass-border rounded-full bg-white/5 px-3 py-1 text-xs text-[var(--color-muted)]">
                #{tag.replace(/\s+/g, '')}
              </span>
            ))}
          </div>

          <div className="mt-10">
            <Button to="/contact/" variant="primary">
              Discuss Your Project
            </Button>
          </div>
        </Container>
      </article>

      {related.length > 0 && (
        <section className="bg-[var(--color-bg-secondary)] py-16 sm:py-20">
          <Container className="max-w-3xl">
            <h2 className="mb-6 text-xl font-bold text-white">Related Articles</h2>
            <div className="grid gap-5 sm:grid-cols-2">
              {related.map((p) => (
                <Link key={p.slug} to={`/blog/${p.slug}/`} className="glass-border rounded-xl bg-[var(--color-card)] p-5 hover:border-cyan-400/40">
                  <p className="text-sm font-semibold text-white">{p.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--color-muted)]">{p.excerpt}</p>
                </Link>
              ))}
            </div>
            <p className="mt-6 text-sm text-[var(--color-muted)]">
              Or see <Link to="/blog/" className="text-cyan-300 hover:underline">all 1,000 articles</Link>.
            </p>
          </Container>
        </section>
      )}

      <FinalCta />
    </>
  )
}
