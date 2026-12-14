import { useParams, Link } from 'react-router-dom'
import { Seo, organizationJsonLd, breadcrumbJsonLd, articleJsonLd, faqJsonLd } from '../seo/Seo'
import { Container, Badge, Button } from '../components/ui'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { getBlogPostBySlug, blogPosts } from '../data/blog'
import { assetUrl } from '../utils/assetUrl'
import { FinalCta } from '../sections/FinalCta'
import NotFound from './NotFound'

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })
}

export default function BlogPost() {
  const { slug } = useParams()
  const post = slug ? getBlogPostBySlug(slug) : undefined

  if (!post) return <NotFound />

  const related = blogPosts.filter((p) => post.related.includes(p.slug))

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

          <div className="mt-8 space-y-6">
            {post.sections.map((section, i) => (
              <div key={i}>
                {section.heading && <h2 className="mb-3 text-xl font-semibold text-white">{section.heading}</h2>}
                {section.paragraphs.map((p, j) => (
                  <p key={j} className="mb-3 text-base leading-relaxed text-[var(--color-muted)]">
                    {p}
                  </p>
                ))}
              </div>
            ))}
          </div>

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
              Or see <Link to="/blog/" className="text-cyan-300 hover:underline">all articles</Link>.
            </p>
          </Container>
        </section>
      )}

      <FinalCta />
    </>
  )
}
