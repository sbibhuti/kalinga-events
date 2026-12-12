import React from 'react'
import { ArrowRight, ChevronDown, Sparkles } from 'lucide-react'
import { HERO_CONTENT } from '../data/navigation'
import { FALLBACK_GALLERY_IMAGE } from '../data/galleryImages'
import { AnchorLink } from '../components/ui/AnchorLink'
import { Chip } from '../components/ui/Chip'

export function Hero({ onNavigate }) {
  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex min-h-[90vh] lg:min-h-[92vh] w-full items-center justify-center overflow-hidden bg-obsidian"
    >
      {/* Immersive Background CDN Photograph */}
      <img
        src={HERO_CONTENT.backgroundImage}
        alt={HERO_CONTENT.backgroundAlt}
        fetchPriority="high"
        onError={(e) => {
          e.currentTarget.src = FALLBACK_GALLERY_IMAGE
        }}
        className="absolute inset-0 h-full w-full object-cover object-center scale-[1.03] transition-transform duration-[1800ms] ease-out"
      />

      {/* Layered dark editorial gradient overlay for guaranteed legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-obsidian/90"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.12)_0%,transparent_65%)]"
      />

      {/* Centered Editorial Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-24 pb-20 text-center">
        {/* Samarkan Cultural Accent */}
        <Chip
          as="div"
          className="animate-fade-up inline-flex items-center gap-2.5 rounded-full border border-gold-primary/35 bg-black/45 px-4 py-1.5 backdrop-blur-md"
          style={{ animationDelay: '60ms' }}
        >
          <Sparkles className="h-3.5 w-3.5 text-gold-champagne" />
          <span className="font-samarkan text-base sm:text-lg text-gold-champagne tracking-wider">
            {HERO_CONTENT.samarkanTag}
          </span>
        </Chip>

        {/* Uppercase Tagline */}
        <p
          className="animate-fade-up mt-5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.34em] text-gold-champagne"
          style={{ animationDelay: '140ms' }}
        >
          {HERO_CONTENT.tagline}
        </p>

        {/* Main Display Headline */}
        <h1
          className="animate-fade-up mt-4 font-editorial text-4xl sm:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.08] text-ivory"
          style={{ animationDelay: '220ms' }}
        >
          Creating{' '}
          <span className="italic font-normal bg-gradient-to-r from-gold-champagne via-gold-primary to-gold-champagne bg-clip-text text-transparent">
            Moments.
          </span>
          <br />
          Crafting{' '}
          <span className="italic font-normal bg-gradient-to-r from-gold-champagne via-gold-primary to-gold-champagne bg-clip-text text-transparent">
            Memories.
          </span>
        </h1>

        {/* Supporting Description */}
        <p
          className="animate-fade-up mx-auto mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-ivory/85"
          style={{ animationDelay: '300ms' }}
        >
          {HERO_CONTENT.description}
        </p>

        {/* Dual Action CTAs */}
        <div
          className="animate-fade-up mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
          style={{ animationDelay: '380ms' }}
        >
          <AnchorLink
            href="#services"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('services')
            }}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-primary via-gold-champagne to-gold-deep px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-obsidian shadow-[0_12px_32px_-8px_rgba(212,175,55,0.45)] transition-all duration-300 hover:brightness-105 hover:-translate-y-0.5"
          >
            <span>{HERO_CONTENT.primaryCta}</span>
            <ArrowRight className="h-4 w-4" />
          </AnchorLink>

          <AnchorLink
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('contact')
            }}
            className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-gold-primary/65 bg-black/35 px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] text-ivory backdrop-blur-sm transition-all duration-300 hover:border-gold-champagne hover:bg-gold-primary/15 hover:-translate-y-0.5"
          >
            <span>{HERO_CONTENT.secondaryCta}</span>
          </AnchorLink>
        </div>
      </div>

      {/* Scroll-Down Indicator */}
      <AnchorLink
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          onNavigate('about')
        }}
        aria-label="Scroll to About Us section"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-gold-champagne/85 hover:text-gold-champagne transition-colors"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Discover</span>
        <ChevronDown className="h-5 w-5 animate-float-slow" />
      </AnchorLink>
    </section>
  )
}
