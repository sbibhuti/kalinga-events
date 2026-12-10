import React from 'react'

export function GalleryFilters({ filters, activeFilter, onChange, counts = {} }) {
  return (
    <div
      role="tablist"
      aria-label="Gallery category filters"
      className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5"
    >
      {filters.map((filter) => {
        const isActive = activeFilter === filter
        const count = counts[filter]
        return (
          <button
            key={filter}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(filter)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-250 cursor-pointer ${
              isActive
                ? 'bg-gradient-to-r from-[#D4AF37] via-[#E6C88A] to-[#B8860B] text-[#101010] font-semibold shadow-[var(--shadow-gold)]'
                : 'surface-card text-[var(--text-primary)] hover:border-gold-strong hover:text-accent'
            }`}
          >
            <span>{filter}</span>
            {typeof count === 'number' && (
              <span
                className={`text-[11px] ${
                  isActive ? 'text-[#101010]/75' : 'text-muted'
                }`}
              >
                {count}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}
