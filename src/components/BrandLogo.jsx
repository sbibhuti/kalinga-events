import React from 'react'
import logoImg from '../assets/logo.png'

export function BrandLogo({ forceLightText = false, size = 'md' }) {
  const isCompact = size === 'sm'

  return (
    <span className="inline-flex items-center gap-3 select-none group">
      {/* Golden Heritage Wheel Emblem */}
      <img
        src={logoImg}
        alt="Kalinga Events emblem"
        className={`${
          isCompact ? 'h-9 w-9' : 'h-11 w-11'
        } shrink-0 object-contain drop-shadow-[0_2px_8px_rgba(212,175,55,0.28)] transition-transform duration-500 group-hover:scale-105`}
      />


      {/* Wordmark */}
      <span className="flex flex-col leading-none">
        <span
          className={`font-samarkan tracking-wider ${isCompact ? 'text-xl' : 'text-2xl'
            } bg-gradient-to-r from-[#E6C88A] via-[#D4AF37] to-[#B8860B] bg-clip-text text-transparent`}
        >
          Kalinga
        </span>
        <span
          className={`mt-0.5 text-[9px] font-medium uppercase tracking-[0.28em] transition-colors duration-300 ${forceLightText ? 'text-[#E6C88A]/90' : 'text-muted'
            }`}
        >
          Events & Planning
        </span>
      </span>
    </span>
  )
}
