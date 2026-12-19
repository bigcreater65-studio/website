import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import type { Project } from '../data/projects'
import { Badge } from './ui'
import { assetUrl } from '../utils/assetUrl'
import { MouseEffectCard } from './kokonut/MouseEffectCard'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <MouseEffectCard className="border border-[var(--color-border-dark)] bg-[var(--color-card-dark)] transition-transform duration-300 hover:-translate-y-1">
      <Link to={`/portfolio/${project.slug}/`} className="block">
        <img
          src={assetUrl(project.image)}
          alt={`${project.brand} — ${project.shortDescription}`}
          width={960}
          height={600}
          loading="lazy"
          className="aspect-[8/5] w-full object-cover"
        />
      </Link>
      <div className="p-6">
        <div className="mb-2 flex flex-wrap gap-2">
          <Badge dark>{project.category}</Badge>
          {project.verified && <Badge dark>Live Demo</Badge>}
        </div>
        <Link to={`/portfolio/${project.slug}/`}>
          <h3 className="text-base font-semibold text-[var(--color-ink-dark)] hover:text-[var(--color-cyan-dark)]">{project.name}</h3>
        </Link>
        <p className="mt-1 text-xs text-[var(--color-muted-dark)]">{project.industry}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted-dark)]">{project.shortDescription}</p>
        <p className="mt-3 text-xs text-[var(--color-muted-dark)]">{project.technology.join(' · ')}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          {project.verified ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[var(--color-blue-dark)] to-[var(--color-cyan-dark)] px-4 py-2 text-xs font-semibold text-[var(--color-ink-dark)]"
            >
              View Live Demo <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="rounded-full border border-[var(--color-border-dark)] bg-[var(--color-bg-secondary-dark)] px-4 py-2 text-xs font-medium text-[var(--color-muted-dark)]">
              In Development
            </span>
          )}
          <Link
            to={`/portfolio/${project.slug}/`}
            className="rounded-full border border-[var(--color-border-dark)] bg-[var(--color-card-dark)] px-4 py-2 text-xs font-semibold text-[var(--color-ink-dark)] hover:border-[var(--color-blue-dark)] hover:bg-[var(--color-bg-secondary-dark)]"
          >
            View Details
          </Link>
        </div>
      </div>
    </MouseEffectCard>
  )
}
