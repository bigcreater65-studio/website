import { useParams } from 'react-router-dom'
import { ExternalLink, CheckCircle2 } from 'lucide-react'
import { Seo, organizationJsonLd, breadcrumbJsonLd } from '../seo/Seo'
import { Container, SectionHeading, Button, Badge } from '../components/ui'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { getProjectBySlug } from '../data/projects'
import { FinalCta } from '../sections/FinalCta'
import { assetUrl } from '../utils/assetUrl'
import NotFound from './NotFound'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = slug ? getProjectBySlug(slug) : undefined

  if (!project) return <NotFound />

  return (
    <>
      <Seo
        title={`${project.name} — ${project.category} Concept Demo`}
        description={project.shortDescription}
        path={`/portfolio/${project.slug}/`}
        image={project.image}
        jsonLd={[
          organizationJsonLd(),
          breadcrumbJsonLd([
            { name: 'Home', path: '/' },
            { name: 'Portfolio', path: '/portfolio/' },
            { name: project.name, path: `/portfolio/${project.slug}/` },
          ]),
        ]}
      />

      <section className="bg-[var(--color-bg)] py-20 sm:pt-28 sm:pb-16">
        <Container className="max-w-3xl">
          <Breadcrumbs items={[{ name: 'Home', path: '/' }, { name: 'Portfolio', path: '/portfolio/' }, { name: project.name, path: `/portfolio/${project.slug}/` }]} />
          <div className="mb-4 flex flex-wrap gap-2">
            <Badge>{project.category}</Badge>
            <Badge>{project.industry}</Badge>
            {project.verified && <Badge>Live Demo — Verified</Badge>}
          </div>
          <h1 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl">{project.name}</h1>
          <p className="mt-4 text-base leading-relaxed text-[var(--color-muted)]">{project.description}</p>

          <div className="mt-7 flex flex-wrap gap-4">
            {project.verified ? (
              <Button href={project.liveUrl} variant="primary">
                View Live Demo <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </Button>
            ) : (
              <span className="rounded-full border border-slate-200 bg-slate-100 px-6 py-3 text-sm font-medium text-slate-600">In Development</span>
            )}
            <Button to="/contact/" variant="secondary">
              Discuss a Similar Project
            </Button>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-bg)] pb-16">
        <Container className="max-w-3xl space-y-6">
          <img
            src={assetUrl(project.image)}
            alt={`${project.name} — desktop preview`}
            width={960}
            height={600}
            loading="lazy"
            className="w-full rounded-2xl border border-slate-200 shadow-sm"
          />
          <div className="flex justify-center">
            <img
              src={assetUrl(project.mobileImage)}
              alt={`${project.name} — mobile preview`}
              width={240}
              loading="lazy"
              className="max-w-[240px] rounded-xl border border-slate-200 shadow-sm"
            />
          </div>
        </Container>
      </section>

      <section className="section-light py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-xl font-bold text-[#0b1324]">The Business Problem</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.problem}</p>
          </div>
          <div>
            <h2 className="text-xl font-bold text-[#0b1324]">The Proposed Solution</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{project.solution}</p>
          </div>
        </Container>
      </section>

      <section className="bg-[var(--color-bg)] py-16 sm:py-20">
        <Container>
          <SectionHeading eyebrow="Features" title="What this demo actually does." />
          <ul className="grid gap-4 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex gap-3 rounded-xl border border-slate-200 bg-[var(--color-card)] p-4 text-sm text-[var(--color-muted)] shadow-xs">
                <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-blue-600" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-2">
            {project.technology.map((t) => (
              <Badge key={t}>{t}</Badge>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta />
    </>
  )
}
