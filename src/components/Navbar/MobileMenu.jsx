import React, { useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import { NAV_LINKS } from "../../data/navigation";
import { BrandLogo } from "../BrandLogo";
import { ThemeToggle } from "../ThemeToggle";
import { AnchorLink } from "../ui/AnchorLink";
import { Button } from "../ui/Button";

export function MobileMenu({
  isOpen,
  onClose,
  activeSection,
  onNavigate,
  theme,
  onToggleTheme,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`fixed inset-0 z-50 lg:hidden transition-all duration-300 ${
        isOpen ? "pointer-events-auto visible" : "pointer-events-none invisible"
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        className={`absolute right-0 top-0 bottom-0 flex w-full max-w-xs flex-col justify-between surface-main border-l border-gold-subtle p-6 shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between pb-5 border-b border-gold-subtle">
            <BrandLogo size="sm" />
            <Button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold-subtle text-[var(--text-primary)] hover:border-gold-strong hover:text-accent transition-colors cursor-pointer"
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          <nav aria-label="Mobile links" className="mt-7 flex flex-col gap-1.5">
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeSection === link.id;
              return (
                <AnchorLink
                  key={link.id}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(link.id);
                    onClose();
                  }}
                  style={{ transitionDelay: isOpen ? `${idx * 35}ms` : "0ms" }}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-gold-primary/12 text-accent border border-gold-subtle"
                      : "text-primary hover:bg-bg-secondary hover:text-accent"
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-gold-primary" />
                  )}
                </AnchorLink>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-gold-subtle space-y-4">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs uppercase tracking-[0.2em] text-muted">
              Appearance
            </span>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          </div>

          <AnchorLink
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              onNavigate("contact");
              onClose();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-gold-primary via-gold-champagne to-gold-deep px-5 py-3 text-sm font-semibold text-obsidian shadow-[var(--shadow-gold)] transition-transform duration-300 hover:scale-[1.02]"
          >
            <span>Book an Event</span>
            <ArrowRight className="h-4 w-4" />
          </AnchorLink>
        </div>
      </aside>
    </div>
  );
}
