import React from 'react'
import { Moon, Sun } from 'lucide-react'

export function ThemeToggle({ theme, onToggle, forceLightOnHero = false }) {
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] cursor-pointer ${
        forceLightOnHero
          ? 'border-[#D4AF37]/40 bg-black/30 text-[#F5F1E8] hover:border-[#E6C88A] hover:bg-black/50'
          : 'border-gold-subtle text-[var(--text-primary)] hover:border-gold-strong hover:text-accent bg-[var(--bg-card)]/70'
      }`}
    >
      <span className="sr-only">
        {isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      </span>
      {isDark ? (
        <Sun className="h-[18px] w-[18px] text-[#E6C88A] transition-transform duration-300 rotate-0" />
      ) : (
        <Moon className="h-[18px] w-[18px] transition-transform duration-300 rotate-0" />
      )}
    </button>
  )
}
