import React, { useEffect, useRef } from 'react'
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react'
import { FALLBACK_GALLERY_IMAGE } from '../../data/galleryImages'
import { Button } from '../ui/Button'
import { Chip } from '../ui/Chip'

export function GalleryLightbox({
  images,
  currentIndex,
  onClose,
  onNavigate,
  restoreFocus = true,
}) {
  const closeBtnRef = useRef(null)
  const savedScrollRef = useRef(0)
  const isOpen = images && images.length > 0 && currentIndex !== null && currentIndex >= 0

  useEffect(() => {
    if (!isOpen) return

    const prevOverflow = document.body.style.overflow
    savedScrollRef.current = window.scrollY || window.pageYOffset
    document.body.style.overflow = 'hidden'

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus()
    }, 30)

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        onClose()
      } else if (e.key === 'ArrowRight') {
        e.preventDefault()
        onNavigate((currentIndex + 1) % images.length)
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        onNavigate((currentIndex - 1 + images.length) % images.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.clearTimeout(focusTimer)
      window.removeEventListener('keydown', handleKeyDown)
      if (restoreFocus) {
        document.body.style.overflow = prevOverflow
        window.scrollTo({ top: savedScrollRef.current, behavior: 'instant' })
      }
    }
  }, [isOpen, currentIndex, images, onClose, onNavigate, restoreFocus])

  if (!isOpen) return null

  const activeImage = images[currentIndex]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Image lightbox: ${activeImage.title}`}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-8 animate-fade-scale"
      onClick={onClose}
    >
      {/* Close Button */}
      <Button
        ref={closeBtnRef}
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          onClose()
        }}
        aria-label="Close lightbox"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold-primary/45 bg-black/65 text-ivory hover:border-gold-champagne hover:text-gold-champagne transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary cursor-pointer"
      >
        <X className="h-5 w-5" />
      </Button>

      {/* Previous Button */}
      {images.length > 1 && (
        <Button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate((currentIndex - 1 + images.length) % images.length)
          }}
          aria-label="Previous image"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gold-primary/40 bg-black/65 text-ivory hover:border-gold-champagne hover:text-gold-champagne transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-6 w-6" />
        </Button>
      )}

      {/* Main Content Frame */}
      <div
        className="relative z-10 flex max-h-[88vh] max-w-5xl flex-col items-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative overflow-hidden rounded-2xl border border-gold-primary/30 bg-obsidian shadow-2xl">
          <img
            src={activeImage.src}
            alt={activeImage.alt}
            onError={(e) => {
              e.currentTarget.src = FALLBACK_GALLERY_IMAGE
            }}
            className="max-h-[72vh] w-auto max-w-full object-contain"
          />
        </div>

        {/* Caption Bar */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 w-full px-1 text-ivory">
          <div>
            <div className="flex items-center gap-2.5">
              <Chip className="rounded-full border border-gold-primary/45 bg-gold-primary/15 px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-champagne">
                {activeImage.category}
              </Chip>
              {activeImage.location && (
                <span className="inline-flex items-center gap-1 text-xs text-sandstone">
                  <MapPin className="h-3.5 w-3.5 text-gold-primary" />
                  {activeImage.location}
                </span>
              )}
            </div>
            <h3 className="mt-1.5 font-editorial text-xl sm:text-2xl font-semibold">
              {activeImage.title}
            </h3>
          </div>

          <span className="text-xs font-medium tracking-[0.18em] text-sandstone shrink-0">
            {currentIndex + 1} / {images.length}
          </span>
        </div>
      </div>

      {/* Next Button */}
      {images.length > 1 && (
        <Button
          type="button"
          onClick={(e) => {
            e.stopPropagation()
            onNavigate((currentIndex + 1) % images.length)
          }}
          aria-label="Next image"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 inline-flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-gold-primary/40 bg-black/65 text-ivory hover:border-gold-champagne hover:text-gold-champagne transition-colors cursor-pointer"
        >
          <ChevronRight className="h-6 w-6" />
        </Button>
      )}
    </div>
  )
}
