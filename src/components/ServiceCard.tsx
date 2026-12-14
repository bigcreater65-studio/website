import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import type { Service } from '../data/services'
import { iconMap } from './iconMap'
import { assetUrl } from '../utils/assetUrl'

export function ServiceCard({ service }: { service: Service }) {
  const Icon = iconMap[service.icon]

  return (
    <Link
      to={`/${service.slug}/`}
      data-reveal
      className="glass-border group flex flex-col overflow-hidden rounded-2xl bg-[var(--color-card)] transition-all duration-300 hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-lg hover:shadow-blue-500/10"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200/80 bg-slate-50">
        <img
          src={assetUrl(service.image)}
          alt={service.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute top-3 left-3 flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white/95 shadow-sm backdrop-blur-sm">
          {Icon && <Icon className="h-5 w-5 text-blue-600" aria-hidden="true" />}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-base font-semibold text-slate-900">{service.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--color-muted)]">{service.shortDescription}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600">
          Learn More
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </span>
      </div>
    </Link>
  )
}
