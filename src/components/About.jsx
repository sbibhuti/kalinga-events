import React, { useEffect, useState } from 'react'
import { ArrowRight, Award, Gem, Sparkles } from 'lucide-react'
import { ABOUT_CONTENT } from '../data/navigation'
import { FALLBACK_GALLERY_IMAGE } from '../data/galleryImages'
import { useInView } from '../hooks/useInView'
import { SectionHeading } from './SectionHeading'

function AnimatedCounter({ target, suffix = '', start }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!start) return

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReducedMotion) {
      setCount(target)
      return
    }

    let frameId
    const duration = 1400
    const startTime = performance.now()

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.round(eased * target))
      if (progress < 1) {
        frameId = requestAnimationFrame(step)
      }
    }

    frameId = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frameId)
  }, [start, target])

  return (
    <span>
      {count}
      {suffix}
    </span>
  )
}

const VALUE_ICONS = [Sparkles, Award, Gem]

export function About({ onNavigate }) {
  const { ref: sectionRef, isVisible } = useInView({ threshold: 0.12 })
  const { ref: statsRef, isVisible: statsVisible } = useInView({ threshold: 0.2 })

  return (
    <section
      id="about"
      ref={sectionRef}
      className="surface-main py-20 sm:py-28 border-b border-gold-subtle"
    >
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left: Editorial Photography Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative overflow-hidden rounded-2xl border border-gold-subtle bg-[var(--bg-secondary)] aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] shadow-[var(--shadow-card)]">
              <img
                src={ABOUT_CONTENT.image}
                alt={ABOUT_CONTENT.imageAlt}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_GALLERY_IMAGE
                }}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-black/60 px-4 py-3 backdrop-blur-md">
                <div>
                  <p className="font-samarkan text-lg text-[#E6C88A]">
                    Kalinga Atelier
                  </p>
                  <p className="text-xs text-[#F5F1E8]/80">
                    Bespoke Luxury Weddings &amp; Cultural Productions
                  </p>
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
                  Est. 2012
                </span>
              </div>
            </div>

            {/* Subtle architectural gold offset border */}
            <div
              aria-hidden="true"
              className="hidden sm:block pointer-events-none absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl border border-[#D4AF37]/25"
            />
          </div>

          {/* Right: Editorial Story & Core Values */}
          <div className="lg:col-span-6">
            <SectionHeading
              align="left"
              label={ABOUT_CONTENT.sectionLabel}
              samarkanAccent={ABOUT_CONTENT.samarkanBadge}
              title={ABOUT_CONTENT.headline}
            />

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-muted">
              {ABOUT_CONTENT.story}
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              {ABOUT_CONTENT.mission}
            </p>

            {/* Three Core Values */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ABOUT_CONTENT.values.map((val, idx) => {
                const IconComponent = VALUE_ICONS[idx % VALUE_ICONS.length]
                return (
                  <div
                    key={val.title}
                    className="surface-card rounded-xl p-4 hover:border-gold-strong"
                  >
                    <div className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-lg border border-gold-subtle bg-[#D4AF37]/10 text-accent">
                      <IconComponent className="h-4 w-4" />
                    </div>
                    <h3 className="font-editorial text-lg font-semibold text-[var(--text-primary)]">
                      {val.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-muted">
                      {val.description}
                    </p>
                  </div>
                )
              })}
            </div>

            <div className="mt-9">
              <a
                href="#services"
                onClick={(e) => {
                  e.preventDefault()
                  onNavigate('services')
                }}
                className="inline-flex items-center gap-2.5 rounded-full border border-[#D4AF37]/55 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-accent transition-all duration-300 hover:bg-[#D4AF37] hover:text-[#101010] hover:border-[#D4AF37]"
              >
                <span>Discover Our Story</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Animated Statistics Band */}
        <div
          ref={statsRef}
          className="mt-16 sm:mt-20 rounded-2xl surface-card px-6 py-8 sm:px-10 sm:py-10"
        >
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-[var(--border-gold)]">
            {ABOUT_CONTENT.stats.map((stat) => (
              <div key={stat.label} className="text-center lg:px-6">
                <p className="font-editorial text-4xl sm:text-5xl font-semibold text-accent">
                  <AnimatedCounter
                    target={stat.value}
                    suffix={stat.suffix}
                    start={statsVisible}
                  />
                </p>
                <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.14em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
