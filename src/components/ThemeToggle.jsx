import React from 'react'
import { Moon, Sun } from 'lucide-react'
import { Button } from './ui/Button'

export function ThemeToggle({ theme, onToggle, forceLightOnHero = false }) {
  const isDark = theme === 'dark'

  return (
    <Button
      type="button"
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className={`relative inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-primary cursor-pointer ${
        forceLightOnHero
          ? 'border-gold-primary/40 bg-black/30 text-ivory hover:border-gold-champagne hover:bg-black/50'
          : 'border-gold-subtle text-primary hover:border-gold-strong hover:text-accent bg-bg-card/70'
      }`}
    >
      <span className="sr-only">
        {isDark ? 'Switch to light theme' : 'Switch to dark theme'}
      </span>
      {isDark ? (
        <Sun className="h-[18px] w-[18px] text-gold-champagne transition-transform duration-300 rotate-0" />
      ) : (
        <Moon className="h-[18px] w-[18px] transition-transform duration-300 rotate-0" />
      )}
    </Button>
  )
}
