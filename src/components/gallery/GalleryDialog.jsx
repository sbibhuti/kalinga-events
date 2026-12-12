import React, { useEffect, useMemo, useRef, useState } from "react";
import { X } from "lucide-react";
import { GALLERY_FILTERS, GALLERY_IMAGES } from "../../data/galleryImages";
import { GalleryFilters } from "./GalleryFilters";
import { GalleryGrid } from "./GalleryGrid";
import { Button } from "../ui/Button";

export function GalleryDialog({
  isOpen,
  onClose,
  onOpenLightbox,
  isLightboxOpen,
  triggerRef,
}) {
  const [activeFilter, setActiveFilter] = useState("All");
  const closeButtonRef = useRef(null);
  const savedScrollRef = useRef(0);

  const filterCounts = useMemo(() => {
    const counts = { All: GALLERY_IMAGES.length };
    for (const cat of GALLERY_FILTERS) {
      if (cat !== "All") {
        counts[cat] = GALLERY_IMAGES.filter(
          (img) => img.category === cat,
        ).length;
      }
    }
    return counts;
  }, []);

  const filteredImages = useMemo(() => {
    if (activeFilter === "All") return GALLERY_IMAGES;
    return GALLERY_IMAGES.filter((img) => img.category === activeFilter);
  }, [activeFilter]);

  // Lock background scrolling and manage focus on open/close
  useEffect(() => {
    if (!isOpen) return;

    savedScrollRef.current = window.scrollY || window.pageYOffset;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus the close button for keyboard accessibility
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.scrollTo({ top: savedScrollRef.current, behavior: "instant" });
      triggerRef?.current?.focus({ preventScroll: true });
    };
  }, [isOpen, triggerRef]);

  // Escape closes the dialog only if lightbox is not currently open on top
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && !isLightboxOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isLightboxOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="full-gallery-title"
      className="fixed inset-0 z-50 flex flex-col surface-main animate-fade-scale"
    >
      {/* Top Bar */}
      <div className="sticky top-0 z-20 border-b border-gold-subtle bg-[var(--bg-main)]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-3">
            <span className="font-samarkan text-lg sm:text-xl text-accent">
              Smriti &amp; Saundarya
            </span>
            <span className="hidden sm:inline-block h-1 w-1 rounded-full bg-gold-primary" />
            <span className="hidden sm:inline-block text-xs uppercase tracking-[0.22em] text-muted">
              Complete Portfolio ({filteredImages.length} Moments)
            </span>
          </div>

          <Button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close full-screen gallery"
            className="inline-flex items-center gap-2 rounded-full border border-gold-subtle bg-bg-card px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary hover:border-gold-strong hover:text-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary cursor-pointer"
          >
            <span>Close</span>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Scrollable Body */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="mx-auto max-w-7xl">
          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <p className="font-samarkan text-xl sm:text-2xl text-accent">
              Katha Utsav Ki
            </p>
            <h2
              id="full-gallery-title"
              className="mt-2 font-editorial text-3xl sm:text-5xl font-semibold text-[var(--text-primary)]"
            >
              Our Moments, Our Stories
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted">
              Explore our complete archive across royal weddings, corporate
              summits, bespoke floral installations, and fine culinary
              presentations.
            </p>
          </div>

          {/* Category Filters */}
          <div className="mt-8 sm:mt-10">
            <GalleryFilters
              filters={GALLERY_FILTERS}
              activeFilter={activeFilter}
              onChange={setActiveFilter}
              counts={filterCounts}
            />
          </div>

          {/* Masonry / Editorial Grid */}
          <div className="mt-10">
            <GalleryGrid
              images={filteredImages}
              variant="masonry"
              onImageClick={(item, index) =>
                onOpenLightbox(filteredImages, index)
              }
            />
          </div>
        </div>
      </div>
    </div>
  );
}
