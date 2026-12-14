import { Link } from 'react-router-dom'
import { ExternalLink } from 'lucide-react'
import type { Project } from '../data/projects'
import { Badge } from './ui'
import { assetUrl } from '../utils/assetUrl'

export function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="glass-border overflow-hidden rounded-2xl bg-[var(--color-card)] transition-transform duration-300 hover:-translate-y-1">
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
          <Badge>{project.category}</Badge>
          {project.verified && <Badge>Live Demo</Badge>}
        </div>
        <Link to={`/portfolio/${project.slug}/`}>
          <h3 className="text-base font-semibold text-slate-900 hover:text-blue-600">{project.name}</h3>
        </Link>
        <p className="mt-1 text-xs text-[var(--color-muted)]">{project.industry}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-muted)]">{project.shortDescription}</p>
        <p className="mt-3 text-xs text-[var(--color-muted)]">{project.technology.join(' · ')}</p>

        <div className="mt-5 flex flex-wrap gap-3">
          {project.verified ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-4 py-2 text-xs font-semibold text-white"
            >
              View Live Demo <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="rounded-full border border-slate-200 bg-slate-100 px-4 py-2 text-xs font-medium text-slate-600">
              In Development
            </span>
          )}
          <Link to={`/portfolio/${project.slug}/`} className="rounded-full border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-900 hover:border-blue-400 hover:bg-slate-50">
            View Details
          </Link>
        </div>
      </div>
    </div>
  )
}
