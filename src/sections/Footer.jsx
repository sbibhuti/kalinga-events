import React from "react";
import {
  ArrowUp,
  Bookmark,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BRAND_INFO, NAV_LINKS } from "../data/navigation";
import { SERVICES } from "../data/services";
import { BrandLogo } from "../components/BrandLogo";
import logoImg from "../assets/logo_dev.png";
import { AnchorLink } from "../components/ui/AnchorLink";
import { Button } from "../components/ui/Button";

export function Footer({ onNavigate, onSelectService }) {
  const year = new Date().getFullYear();

  return (
    <footer className="surface-secondary pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-gold-subtle">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <AnchorLink
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate("home");
              }}
              aria-label="Back to top"
              className="inline-block"
            >
              <BrandLogo />
            </AnchorLink>

            <p className="font-editorial text-lg italic text-accent">
              &ldquo;{BRAND_INFO.tagline}&rdquo;
            </p>

            <p className="text-sm leading-relaxed text-muted max-w-sm">
              A bespoke Indian luxury event planning, architectural decor, and
              culinary curation studio creating timeless celebrations worldwide.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <AnchorLink
                href={BRAND_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-subtle text-[var(--text-primary)] hover:border-gold-strong hover:text-accent transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </AnchorLink>
              <AnchorLink
                href={BRAND_INFO.socials.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-subtle text-[var(--text-primary)] hover:border-gold-strong hover:text-accent transition-colors"
              >
                <Facebook className="h-4 w-4" />
              </AnchorLink>
              {/* <a
                href={BRAND_INFO.socials.pinterest}
                target="_blank"
                rel="noreferrer"
                aria-label="Pinterest"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-subtle text-[var(--text-primary)] hover:border-gold-strong hover:text-accent transition-colors"
              >
                <Bookmark className="h-4 w-4" />
              </a> */}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <AnchorLink
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-sm text-muted hover:text-accent transition-colors"
                  >
                    {link.label}
                  </AnchorLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="text-left text-sm text-muted hover:text-accent transition-colors cursor-pointer"
                  >
                    {service.title}
                  </Button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              Contact Atelier
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <AnchorLink
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:text-accent transition-colors break-all"
                >
                  {BRAND_INFO.email}
                </AnchorLink>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <AnchorLink
                  href={`tel:${BRAND_INFO.phone.replace(/\s+/g, "")}`}
                  className="hover:text-accent transition-colors"
                >
                  {BRAND_INFO.phone}
                </AnchorLink>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                <span>{BRAND_INFO.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Back-to-top */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted">
          <p>
            &copy; {year} Kalinga Events. All rights reserved. Crafted with
            cultural elegance.
          </p>

          <Button
            type="button"
            onClick={() => onNavigate("home")}
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase text-accent hover:opacity-80 transition-opacity cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </Button>

          <div className="flex items-center gap-1.5">
            <span>Designed by</span>
            <span>
              <img
                src={logoImg}
                alt="Kalinga Events emblem"
                className="h-5 w-5 shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(212,175,55,0.28)] transition-transform duration-500 group-hover:scale-105"
              />
            </span>
            <span>Studio</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
