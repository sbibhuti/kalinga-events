import { useEffect, useRef, useState } from 'react'

export function useInView(options = { threshold: 0.14 }) {
  const ref = useRef(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    if (typeof IntersectionObserver === 'undefined') {
      setIsVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(entry.target)
        }
      },
      options
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [options.threshold])

  return { ref, isVisible }
}
