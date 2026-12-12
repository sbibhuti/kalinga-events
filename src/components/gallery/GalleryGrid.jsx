import React from "react";
import { Expand, MapPin } from "lucide-react";
import { FALLBACK_GALLERY_IMAGE } from "../../data/galleryImages";
import { Button } from "../ui/Button";
import { Chip } from "../ui/Chip";

export function GalleryGrid({ images, onImageClick, variant = "preview" }) {
  if (variant === "preview") {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[230px] sm:auto-rows-[250px] gap-4 sm:gap-5 grid-flow-dense">
        {images.map((item, idx) => (
          <Button
            key={item.id}
            type="button"
            onClick={() => onImageClick(item, idx)}
            aria-label={`View ${item.title} (${item.category})`}
            className={`group relative overflow-hidden rounded-2xl border border-gold-subtle bg-bg-secondary text-left shadow-[var(--shadow-card)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary cursor-pointer ${
              item.featuredSpan || ""
            }`}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_GALLERY_IMAGE;
              }}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />

            {/* Subtle persistent bottom gradient + stronger gold-accented hover overlay */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-95"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 border-2 border-transparent rounded-2xl transition-colors duration-300 group-hover:border-gold-primary/50"
            />

            {/* Top-right Expand Hint */}
            <span className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-primary/40 bg-black/50 text-gold-champagne opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
              <Expand className="h-4 w-4" />
            </span>

            {/* Bottom Caption Overlay */}
            <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
              <Chip className="inline-block rounded-full border border-gold-primary/45 bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-champagne backdrop-blur-sm">
                {item.category}
              </Chip>
              <h3 className="mt-2 font-editorial text-lg sm:text-xl font-semibold text-ivory leading-snug">
                {item.title}
              </h3>
              {item.location && (
                <p className="mt-1 flex items-center gap-1 text-xs text-ivory/75 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <MapPin className="h-3 w-3 text-gold-primary" />
                  <span>{item.location}</span>
                </p>
              )}
            </div>
          </Button>
        ))}
      </div>
    );
  }

  // Masonry / Editorial columns layout for the Full-Screen Gallery Dialog
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 space-y-5">
      {images.map((item, idx) => (
        <Button
          key={item.id}
          type="button"
          onClick={() => onImageClick(item, idx)}
          aria-label={`Open ${item.title} in lightbox`}
          className="group relative block w-full break-inside-avoid overflow-hidden rounded-2xl border border-gold-subtle bg-bg-secondary text-left shadow-[var(--shadow-card)] focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary cursor-pointer"
        >
          <div
            className={`w-full overflow-hidden ${item.aspect || "aspect-[4/3]"}`}
          >
            <img
              src={item.src}
              alt={item.alt}
              loading="lazy"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_GALLERY_IMAGE;
              }}
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-65 transition-opacity duration-300 group-hover:opacity-95"
          />

          <span className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold-primary/40 bg-black/50 text-gold-champagne opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
            <Expand className="h-4 w-4" />
          </span>

          <div className="absolute inset-x-0 bottom-0 p-4">
            <Chip className="inline-block rounded-full border border-gold-primary/45 bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-champagne backdrop-blur-sm">
              {item.category}
            </Chip>
            <h3 className="mt-1.5 font-editorial text-lg font-semibold text-ivory leading-snug">
              {item.title}
            </h3>
            {item.location && (
              <p className="mt-0.5 flex items-center gap-1 text-xs text-ivory/75">
                <MapPin className="h-3 w-3 text-gold-primary" />
                <span>{item.location}</span>
              </p>
            )}
          </div>
        </Button>
      ))}
    </div>
  );
}
