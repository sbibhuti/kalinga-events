import React, { useState } from "react";
import { Menu } from "lucide-react";
import { NAV_LINKS } from "../data/navigation";
import { BrandLogo } from "../components/BrandLogo";
import { ThemeToggle } from "../components/ThemeToggle";
import { MobileMenu } from "../components/Navbar/MobileMenu";
import { AnchorLink } from "../components/ui/AnchorLink";
import { Button } from "../components/ui/Button";

export function Navbar({
  isScrolled,
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const overHero = !isScrolled;

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[var(--bg-nav-scrolled)] backdrop-blur-md border-b border-gold-subtle shadow-sm py-3"
            : "bg-gradient-to-b from-black/70 via-black/35 to-transparent py-4 sm:py-5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Golden Brand Logo */}
          <AnchorLink
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("home");
            }}
            aria-label="Kalinga Events Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary rounded-lg"
          >
            <BrandLogo forceLightText={overHero} />
          </AnchorLink>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-8"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <AnchorLink
                  key={link.id}
                  href={link.href}
                  data-active={isActive}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id);
                  }}
                  className={`nav-link-underline text-[13px] font-medium uppercase tracking-[0.14em] transition-colors duration-300 ${
                    isActive
                      ? "text-gold-primary"
                      : overHero
                        ? "text-ivory/90 hover:text-gold-champagne"
                        : "text-primary hover:text-accent"
                  }`}
                >
                  {link.label}
                </AnchorLink>
              );
            })}
          </nav>

          {/* Right: Theme Toggle + CTA + Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <ThemeToggle
              theme={theme}
              onToggle={onToggleTheme}
              forceLightOnHero={overHero}
            />

            <AnchorLink
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("contact");
              }}
              className="hidden sm:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-gold-primary via-gold-champagne to-gold-deep px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian shadow-[var(--shadow-gold)] transition-all duration-300 hover:brightness-105 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary"
            >
              Book an Event
            </AnchorLink>

            <Button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className={`inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                overHero
                  ? "border-gold-primary/40 bg-black/30 text-ivory hover:border-gold-champagne"
                  : "border-gold-subtle bg-bg-card text-primary hover:border-gold-strong"
              }`}
            >
              <Menu className="h-5 w-5" />
            </Button>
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
  );
}
