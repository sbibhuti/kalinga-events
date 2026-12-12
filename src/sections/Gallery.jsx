import React, { useMemo, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { GALLERY_IMAGES, GALLERY_PREVIEW_COUNT } from "../data/galleryImages";
import { useInView } from "../hooks/useInView";
import { SectionHeading } from "../components/SectionHeading";
import { GalleryGrid } from "../components/gallery/GalleryGrid";
import { GalleryDialog } from "../components/gallery/GalleryDialog";
import { GalleryLightbox } from "../components/gallery/GalleryLightbox";
import { Button } from "../components/ui/Button";

export function Gallery() {
  const { ref, isVisible } = useInView({ threshold: 0.08 });
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [lightboxState, setLightboxState] = useState({
    images: [],
    index: null,
  });
  const viewAllButtonRef = useRef(null);

  // Strictly 15 images in the initial gallery preview
  const previewImages = useMemo(
    () => GALLERY_IMAGES.slice(0, GALLERY_PREVIEW_COUNT),
    [],
  );

  const openLightbox = (imagesList, index) => {
    setLightboxState({ images: imagesList, index });
  };

  const closeLightbox = () => {
    setLightboxState({ images: [], index: null });
  };

  return (
    <section
      id="gallery"
      ref={ref}
      className="surface-secondary py-20 sm:py-28 border-b border-gold-subtle"
    >
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? "is-visible" : ""
        }`}
      >
        <SectionHeading
          label="CURATED PORTFOLIO"
          samarkanAccent="Utsav Darshan"
          title="Our Moments, Our Stories."
          subtitle="A glimpse into the weddings, galas, and bespoke environments crafted by our studio."
        />

        {/* 15-Image Initial Gallery Preview Grid */}
        <div className="mt-12 sm:mt-14">
          <GalleryGrid
            images={previewImages}
            variant="preview"
            onImageClick={(_item, idx) => openLightbox(previewImages, idx)}
          />
        </div>

        {/* Centered CTA to Open Full-Screen Gallery */}
        <div className="mt-12 text-center">
          <Button
            ref={viewAllButtonRef}
            type="button"
            onClick={() => setIsDialogOpen(true)}
            className="inline-flex items-center gap-2.5 rounded-full border border-gold-primary/60 bg-gradient-to-r from-gold-primary via-gold-champagne to-gold-deep px-8 py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-obsidian shadow-[var(--shadow-gold)] transition-all duration-300 hover:brightness-105 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary cursor-pointer"
          >
            <span>View All Gallery</span>
            <Plus className="h-4 w-4" />
          </Button>
          <p className="mt-3 text-xs text-muted">
            Showing {previewImages.length} featured highlights ·{" "}
            {GALLERY_IMAGES.length} total stories inside
          </p>
        </div>
      </div>

      {/* Full-Screen Gallery Dialog */}
      <GalleryDialog
        isOpen={isDialogOpen}
        onClose={() => setIsDialogOpen(false)}
        onOpenLightbox={openLightbox}
        isLightboxOpen={lightboxState.index !== null}
        triggerRef={viewAllButtonRef}
      />

      {/* Lightbox Overlay */}
      <GalleryLightbox
        images={lightboxState.images}
        currentIndex={lightboxState.index}
        onClose={closeLightbox}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => ({ ...prev, index: nextIndex }))
        }
        restoreFocus={!isDialogOpen}
      />
    </section>
  );
}
