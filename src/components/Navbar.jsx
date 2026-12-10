import React, { useState } from 'react'
import { Menu } from 'lucide-react'
import { NAV_LINKS } from '../data/navigation'
import { BrandLogo } from './BrandLogo'
import { ThemeToggle } from './ThemeToggle'
import { MobileMenu } from './MobileMenu'

export function Navbar({ isScrolled, activeSection, onNavigate, theme, onToggleTheme }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const overHero = !isScrolled

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[var(--bg-nav-scrolled)] backdrop-blur-md border-b border-gold-subtle shadow-sm py-3'
            : 'bg-gradient-to-b from-black/70 via-black/35 to-transparent py-4 sm:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Golden Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('home')
            }}
            aria-label="Kalinga Events Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-lg"
          >
            <BrandLogo forceLightText={overHero} />
          </a>

          {/* Center: Desktop Navigation */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7 xl:gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={link.href}
                  data-active={isActive}
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate(link.id)
                  }}
                  className={`nav-link-underline text-[13px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                    isActive
                      ? 'text-[#D4AF37]'
                      : overHero
                      ? 'text-[#F5F1E8]/90 hover:text-[#E6C88A]'
                      : 'text-[var(--text-primary)] hover:text-accent'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>

          {/* Right: Theme Toggle + CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <ThemeToggle
              theme={theme}
              onToggle={onToggleTheme}
              forceLightOnHero={overHero}
            />

            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('contact')
              }}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#D4AF37] via-[#E6C88A] to-[#B8860B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#101010] shadow-[var(--shadow-gold)] transition-all duration-300 hover:brightness-105 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              Book an Event
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                overHero
                  ? 'border-[#D4AF37]/40 bg-black/30 text-[#F5F1E8] hover:border-[#E6C88A]'
                  : 'border-gold-subtle bg-[var(--bg-card)] text-[var(--text-primary)] hover:border-gold-strong'
              }`}
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
        onNavigate={onNavigate}
        theme={theme}
        onToggleTheme={onToggleTheme}
      />
    </>
  )
}
