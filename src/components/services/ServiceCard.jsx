import React from 'react'
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Compass,
  HeartHandshake,
  Palette,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react'
import { FALLBACK_GALLERY_IMAGE } from '../../data/galleryImages'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'

const ICON_MAP = {
  HeartHandshake,
  BriefcaseBusiness,
  Sparkles,
  Palette,
  UtensilsCrossed,
  Compass,
}

export function ServiceCard({ service, onExplore }) {
  const Icon = ICON_MAP[service.icon] || Sparkles

  return (
    <article className="group surface-card flex flex-col overflow-hidden rounded-2xl hover:-translate-y-1 hover:border-gold-strong">
      {/* Image Container */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-secondary)]">
        <img
          src={service.image}
          alt={service.imageAlt}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = FALLBACK_GALLERY_IMAGE
          }}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent"
        />

        {/* Floating Gold Icon Badge */}
        <div className="absolute bottom-4 left-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-gold-primary/45 bg-black/65 text-gold-champagne backdrop-blur-md transition-transform duration-300 group-hover:scale-105">
          <Icon className="h-5 w-5" />
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between p-6">
        <div>
          <h3 className="font-editorial text-2xl font-semibold text-[var(--text-primary)] group-hover:text-accent transition-colors">
            {service.title}
          </h3>
          <p className="mt-2.5 text-sm leading-relaxed text-muted">
            {service.description}
          </p>

          {service.highlights && (
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {service.highlights.map((tag) => (
                <li key={tag}>
                  <Chip
                    className="rounded-full border border-gold-subtle bg-[var(--bg-secondary)]/70 px-2.5 py-0.5 text-[11px] font-medium text-muted"
                  >
                    {tag}
                  </Chip>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="mt-6 pt-4 border-t border-gold-subtle">
          <Button
            type="button"
            onClick={() => onExplore(service.title)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-accent transition-all duration-300 hover:gap-2.5 cursor-pointer"
          >
            <span>Explore More</span>
            <ArrowUpRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  )
}
