import React from "react";
import {
  Bookmark,
  Clock,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { BRAND_INFO } from "../data/navigation";
import { FALLBACK_GALLERY_IMAGE } from "../data/galleryImages";
import { useInView } from "../hooks/useInView";
import { SectionHeading } from "../components/SectionHeading";
import { ContactForm } from "../components/contact/ContactForm";
import { AnchorLink } from "../components/ui/AnchorLink";

export function Contact({ preselectedEventType }) {
  const { ref, isVisible } = useInView({ threshold: 0.08 });

  return (
    <section
      id="contact"
      ref={ref}
      className="surface-main py-20 sm:py-28 border-b border-gold-subtle"
    >
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? "is-visible" : ""
        }`}
      >
        <SectionHeading
          label="GET IN TOUCH"
          samarkanAccent="Sampark & Niyojan"
          title="Let's Create Something Unforgettable."
          subtitle="Have an upcoming celebration in mind? Share your vision with us, and let's make it extraordinary."
        />

        <div className="mt-12 sm:mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Concierge Info + Complementary Photography */}
          <div className="lg:col-span-5 space-y-6">
            <div className="surface-card overflow-hidden rounded-2xl">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-secondary)]">
                <img
                  src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1000&q=80"
                  alt="Luxury celebration table curated with florals and ambient candlelight"
                  loading="lazy"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_GALLERY_IMAGE;
                  }}
                  className="h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
                />
                <div className="absolute bottom-4 left-5 right-5">
                  <p className="font-samarkan text-lg text-gold-champagne">
                    Private Concierge
                  </p>
                  <p className="font-editorial text-xl text-ivory">
                    By Appointment · Odisha
                  </p>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-5 divide-y divide-[var(--border-gold)]">
                <div className="flex items-start gap-4">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold-subtle bg-gold-primary/10 text-accent">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      Email Concierge
                    </p>
                    <AnchorLink
                      href={`mailto:${BRAND_INFO.email}`}
                      className="mt-0.5 block text-sm sm:text-base font-medium text-[var(--text-primary)] hover:text-accent transition-colors"
                    >
                      {BRAND_INFO.email}
                    </AnchorLink>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold-subtle bg-gold-primary/10 text-accent">
                    <Phone className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      Direct Line
                    </p>
                    <AnchorLink
                      href={`tel:${BRAND_INFO.phone.replace(/\s+/g, "")}`}
                      className="mt-0.5 block text-sm sm:text-base font-medium text-[var(--text-primary)] hover:text-accent transition-colors"
                    >
                      {BRAND_INFO.phone}
                    </AnchorLink>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold-subtle bg-gold-primary/10 text-accent">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      Atelier Address
                    </p>
                    <p className="mt-0.5 text-sm leading-relaxed text-[var(--text-primary)]">
                      {BRAND_INFO.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 pt-5">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-gold-subtle bg-gold-primary/10 text-accent">
                    <Clock className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">
                      Consultation Hours
                    </p>
                    <p className="mt-0.5 text-sm text-[var(--text-primary)]">
                      {BRAND_INFO.hours}
                    </p>
                  </div>
                </div>

                {/* Social Channels */}
                <div className="pt-5 flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                    Follow Our Journal
                  </span>
                  <div className="flex items-center gap-2.5">
                    <AnchorLink
                      href={BRAND_INFO.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Kalinga Events on Instagram"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-subtle text-[var(--text-primary)] hover:border-gold-strong hover:text-accent transition-colors"
                    >
                      <Instagram className="h-4 w-4" />
                    </AnchorLink>
                    <AnchorLink
                      href={BRAND_INFO.socials.facebook}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Kalinga Events on Facebook"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-subtle text-[var(--text-primary)] hover:border-gold-strong hover:text-accent transition-colors"
                    >
                      <Facebook className="h-4 w-4" />
                    </AnchorLink>
                    {/* <a
                      href={BRAND_INFO.socials.pinterest}
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Kalinga Events on Pinterest"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-subtle text-[var(--text-primary)] hover:border-gold-strong hover:text-accent transition-colors"
                    >
                      <Bookmark className="h-4 w-4" />
                    </a> */}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <ContactForm preselectedEventType={preselectedEventType} />
          </div>
        </div>
      </div>
    </section>
  );
}
