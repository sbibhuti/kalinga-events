import React, { useEffect, useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import { SiWhatsapp } from '@icons-pack/react-simple-icons'

const EVENT_TYPE_OPTIONS = [
  'Wedding Planning',
  'Corporate Events',
  'Private Celebrations',
  'Event Design & Decoration',
  'Catering & Hospitality',
  'Destination Events',
]

const INITIAL_FORM = {
  fullName: '',
  email: '',
  phone: '',
  eventType: 'Wedding Planning',
  eventDate: '',
  guestCount: '',
  message: '',
}

function validateForm(values) {
  const errors = {}

  if (!values.fullName.trim() || values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.'
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
  if (!values.email.trim()) {
    errors.email = 'Email address is required.'
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  const digits = values.phone.replace(/\D/g, '')
  if (!values.phone.trim()) {
    errors.phone = 'Phone number is required.'
  } else if (digits.length < 10 || digits.length > 15) {
    errors.phone = 'Please enter a valid 10–15 digit phone number.'
  }

  if (!values.eventType) {
    errors.eventType = 'Please select an event type.'
  }

  if (!values.eventDate) {
    errors.eventDate = 'Please select your preferred event date.'
  }

  const guests = Number(values.guestCount)
  if (!values.guestCount || Number.isNaN(guests) || guests < 10) {
    errors.guestCount = 'Please enter expected guests (minimum 10).'
  }

  if (!values.message.trim() || values.message.trim().length < 12) {
    errors.message = 'Please share a few details about your celebration (at least 12 characters).'
  }

  return errors
}

export function ContactForm({ preselectedEventType = '' }) {
  const [formData, setFormData] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('')

  useEffect(() => {
    if (preselectedEventType && EVENT_TYPE_OPTIONS.includes(preselectedEventType)) {
      setFormData((prev) => ({ ...prev, eventType: preselectedEventType }))
    }
  }, [preselectedEventType])

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev }
        delete next[name]
        return next
      })
    }
    if (status !== 'idle') {
      setStatus('idle')
      setStatusMessage('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validateForm(formData)

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      setStatus('error')
      setStatusMessage('Please review the highlighted fields before submitting.')
      return
    }

    setStatus('submitting')
    setStatusMessage('')

    try {
      // Backend-integration-ready async dispatch placeholder
      await new Promise((resolve) => window.setTimeout(resolve, 1100))

      setStatus('success')
      setStatusMessage(
        `Thank you, ${formData.fullName.trim()}. Our senior event concierge has received your inquiry for ${formData.eventType} and will reach out within 24 hours.`
      )
      setFormData((prev) => ({
        ...INITIAL_FORM,
        eventType: prev.eventType,
      }))
      setErrors({})
    } catch {
      setStatus('error')
      setStatusMessage(
        'We encountered a temporary issue submitting your inquiry. Please email concierge@kalingaevents.in directly.'
      )
    }
  }

  const inputBaseClass =
    'w-full rounded-xl border bg-bg-main px-4 py-3 text-sm text-primary placeholder:text-muted/70 transition-colors duration-200 focus:outline-none focus:border-gold-primary focus:ring-1 focus:ring-gold-primary'

  const todayIso = new Date().toISOString().split('T')[0]

  return (
    <div className="surface-card rounded-2xl p-6 sm:p-8 lg:p-10 space-y-5">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5"
      >
        <div className="border-b border-gold-subtle pb-4">
          <h3 className="font-editorial text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
            Begin Your Consultation
          </h3>
          <p className="mt-1 text-sm text-muted">
            Tell us about your occasion and our creative directors will craft a bespoke proposal.
          </p>
        </div>

        {/* Status Feedback Banner */}
        {status === 'success' && (
          <div
            role="status"
            className="flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
          >
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
            <p>{statusMessage}</p>
          </div>
        )}

        {status === 'error' && statusMessage && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
          >
            <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
            <p>{statusMessage}</p>
          </div>
        )}

        {/* Full Name & Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="fullName"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]"
            >
              Full Name <span className="text-accent">*</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Ananya Patnaik"
              aria-invalid={Boolean(errors.fullName)}
              className={`${inputBaseClass} ${errors.fullName ? 'border-rose-500/80' : 'border-gold-subtle'
                }`}
            />
            {errors.fullName && (
              <p className="mt-1 text-xs text-rose-500">{errors.fullName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]"
            >
              Email Address <span className="text-accent">*</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="ananya@example.com"
              aria-invalid={Boolean(errors.email)}
              className={`${inputBaseClass} ${errors.email ? 'border-rose-500/80' : 'border-gold-subtle'
                }`}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-rose-500">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Phone & Event Type */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="phone"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]"
          >
            Phone Number <span className="text-accent">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={formData.phone}
            onChange={handleChange}
            placeholder="+91 98204 71680"
            aria-invalid={Boolean(errors.phone)}
            className={`${inputBaseClass} ${
              errors.phone ? 'border-rose-500/80' : 'border-gold-subtle'
            }`}
          />
          {errors.phone && (
            <p className="mt-1 text-xs text-rose-500">{errors.phone}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="eventType"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]"
          >
            Event Type <span className="text-accent">*</span>
          </label>
          <select
            id="eventType"
            name="eventType"
            required
            value={formData.eventType}
            onChange={handleChange}
            aria-invalid={Boolean(errors.eventType)}
            className={`${inputBaseClass} ${
              errors.eventType ? 'border-rose-500/80' : 'border-gold-subtle'
            }`}
          >
            {EVENT_TYPE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.eventType && (
            <p className="mt-1 text-xs text-rose-500">{errors.eventType}</p>
          )}
        </div>
      </div> */}

        {/* Event Date & Expected Number of Guests */}
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="eventDate"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]"
          >
            Event Date <span className="text-accent">*</span>
          </label>
          <input
            id="eventDate"
            name="eventDate"
            type="date"
            min={todayIso}
            required
            value={formData.eventDate}
            onChange={handleChange}
            aria-invalid={Boolean(errors.eventDate)}
            className={`${inputBaseClass} ${
              errors.eventDate ? 'border-rose-500/80' : 'border-gold-subtle'
            }`}
          />
          {errors.eventDate && (
            <p className="mt-1 text-xs text-rose-500">{errors.eventDate}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="guestCount"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]"
          >
            Expected Guests <span className="text-accent">*</span>
          </label>
          <input
            id="guestCount"
            name="guestCount"
            type="number"
            min="10"
            max="10000"
            required
            value={formData.guestCount}
            onChange={handleChange}
            placeholder="e.g. 250"
            aria-invalid={Boolean(errors.guestCount)}
            className={`${inputBaseClass} ${
              errors.guestCount ? 'border-rose-500/80' : 'border-gold-subtle'
            }`}
          />
          {errors.guestCount && (
            <p className="mt-1 text-xs text-rose-500">{errors.guestCount}</p>
          )}
        </div>
      </div> */}

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-[0.14em] text-[var(--text-primary)]"
          >
            Your Vision &amp; Details <span className="text-accent">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your preferred destination, aesthetic vision, rituals, or catering preferences..."
            aria-invalid={Boolean(errors.message)}
            className={`${inputBaseClass} resize-y ${errors.message ? 'border-rose-500/80' : 'border-gold-subtle'
              }`}
          />
          {errors.message && (
            <p className="mt-1 text-xs text-rose-500">{errors.message}</p>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-primary via-gold-champagne to-gold-deep px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-obsidian shadow-[var(--shadow-gold)] transition-all duration-300 hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <span>Send Inquiry</span>
              <Send className="h-4 w-4" />
            </>
          )}
        </button>
      </form>
      <div
        className='my-10 flex items-center gap-2 justify-center'
        aria-hidden="true"
      >
        <span className="h-[1px] w-10 bg-gradient-to-r from-transparent to-gold-primary" />
        <span className="h-1.5 w-1.5 rotate-45 bg-gold-primary" />
        <span className="h-[1px] w-10 bg-gradient-to-l from-transparent to-gold-primary" />
      </div>
      <a
        href="https://wa.me/917008863529"
        className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-primary via-gold-champagne to-gold-deep px-7 py-3.5 text-sm font-semibold uppercase tracking-[0.16em] text-obsidian shadow-[var(--shadow-gold)] transition-all duration-300 hover:brightness-105 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
        target="_blank"
        rel="noopener noreferrer"
      >
        <span>Connect on Whatsapp</span>
        <SiWhatsapp size={16} />
      </a>
    </div>
  )
}
