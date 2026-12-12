import React from 'react'
import { SERVICES } from '../data/services'
import { useInView } from '../hooks/useInView'
import { SectionHeading } from '../components/SectionHeading'
import { ServiceCard } from '../components/services/ServiceCard'

export function Services({ onSelectService }) {
  const { ref, isVisible } = useInView({ threshold: 0.08 })

  return (
    <section
      id="services"
      ref={ref}
      className="surface-secondary py-20 sm:py-28 border-b border-gold-subtle"
    >
      <div
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-section ${isVisible ? 'is-visible' : ''
          }`}
      >
        <SectionHeading
          label="OUR SERVICES"
          samarkanAccent="Kala & Kalpana"
          title="Exceptional Events. Extraordinary Experiences."
          subtitle="Each celebration is custom-architected—combining cultural heritage, contemporary spatial design, and precision hospitality."
        />

        <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service) => (
            <ServiceCard
              key={service.id}
              service={service}
              onExplore={onSelectService}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
