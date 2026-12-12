import React, { useState } from "react";
import { ArrowRight, Sparkles } from "lucide-react";
import { CATERING_CATEGORIES } from "../data/cateringMenu";
import { FALLBACK_GALLERY_IMAGE } from "../data/galleryImages";
import { useInView } from "../hooks/useInView";
import { SectionHeading } from "../components/SectionHeading";
import { Button } from "../components/ui/Button";
import { Chip } from "../components/ui/Chip";

function DietaryBadge({ isVeg }) {
  return (
    <span
      title={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      aria-label={isVeg ? "Vegetarian" : "Non-Vegetarian"}
      className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border ${
        isVeg ? "border-emerald-500/80" : "border-rose-500/80"
      }`}
    >
      <span
        className={`h-2 w-2 rounded-full ${
          isVeg ? "bg-emerald-500" : "bg-rose-500"
        }`}
      />
    </span>
  );
}

export function CateringMenu({ onRequestCustomMenu }) {
  const [activeId, setActiveId] = useState(CATERING_CATEGORIES[0].id);
  const { ref, isVisible } = useInView({ threshold: 0.08 });

  const activeCategory =
    CATERING_CATEGORIES.find((cat) => cat.id === activeId) ||
    CATERING_CATEGORIES[0];

  return (
    <section
      id="catering"
      ref={ref}
      className="surface-main py-20 sm:py-28 border-b border-gold-subtle"
    >
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? "is-visible" : ""
        }`}
      >
        <SectionHeading
          label="CULINARY ATELIER"
          samarkanAccent="Rasoi & Mehmaan"
          title="An Experience Beyond the Ordinary."
          subtitle="Thoughtfully curated menus, exquisite flavours, and beautiful presentation make every gathering memorable."
        />

        {/* Segmented Category Tabs */}
        <div
          role="tablist"
          aria-label="Catering menu categories"
          className="mt-10 sm:mt-12 flex items-center justify-start sm:justify-center gap-2.5 overflow-x-auto no-scrollbar pb-2"
        >
          {CATERING_CATEGORIES.map((category) => {
            const isActive = category.id === activeId;
            return (
              <Chip
                as="button"
                key={category.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(category.id)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-xs sm:text-sm font-medium tracking-wide transition-all duration-300 cursor-pointer ${
                  isActive
                    ? "bg-linear-to-r from-gold-primary via-gold-champagne to-gold-deep text-obsidian font-semibold shadow-(--shadow-gold)"
                    : "surface-card text-primary hover:border-gold-strong hover:text-accent"
                }`}
              >
                {category.label}
              </Chip>
            );
          })}
        </div>

        {/* Active Menu Showcase */}
        <div
          key={activeCategory.id}
          role="tabpanel"
          aria-label={activeCategory.label}
          className="animate-fade-scale mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
        >
          {/* Left Editorial Feature Image */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="relative flex-1 min-h-70 sm:min-h-85 overflow-hidden rounded-2xl border border-gold-subtle bg-bg-secondary shadow-(--shadow-card)">
              <img
                src={activeCategory.featuredImage}
                alt={activeCategory.featuredAlt}
                loading="lazy"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_GALLERY_IMAGE;
                }}
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-black/80 via-black/25 to-transparent"
              />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-champagne">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>{activeCategory.label}</span>
                </span>
                <p className="mt-1.5 font-editorial text-2xl text-ivory">
                  {activeCategory.subtitle}
                </p>
              </div>
            </div>
          </div>

          {/* Right Curated Dish List */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 gap-4">
              {activeCategory.items.map((item) => (
                <article
                  key={item.id}
                  className="surface-card rounded-2xl p-4 sm:p-5 flex items-start gap-4 hover:border-gold-strong"
                >
                  {item.image && (
                    <div className="hidden sm:block h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-gold-subtle bg-bg-secondary">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_GALLERY_IMAGE;
                        }}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        <DietaryBadge isVeg={item.isVeg} />
                        <h3 className="font-editorial text-xl sm:text-2xl font-semibold text-primary">
                          {item.name}
                        </h3>
                      </div>

                      {item.tag && (
                        <Chip className="rounded-full border border-gold-subtle bg-gold-primary/10 px-3 py-0.5 text-[11px] font-medium uppercase tracking-[0.14em] text-accent">
                          {item.tag}
                        </Chip>
                      )}
                    </div>

                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Footer Note + CTA */}
          </div>
        </div>
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-gold-subtle bg-(--bg-secondary)/65 px-5 py-4 sm:py-6">
          <div className="flex items-center gap-4 text-xs sm:text-sm text-muted">
            <span className="inline-flex items-center gap-1.5">
              <DietaryBadge isVeg={true} /> Vegetarian
            </span>
            <span className="inline-flex items-center gap-1.5">
              <DietaryBadge isVeg={false} /> Non-Vegetarian
            </span>
            <span className="hidden md:inline">
              · Bespoke Jain &amp; allergen menus available
            </span>
          </div>

          <Button
            type="button"
            onClick={onRequestCustomMenu}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-gold-primary via-gold-champagne to-gold-deep px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-obsidian shadow-[var(--shadow-gold)] transition-all duration-300 hover:brightness-105 hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Request a Custom Menu</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}
