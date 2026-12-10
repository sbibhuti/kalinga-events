import { useEffect, useState } from 'react'

export function useScrollPosition(sectionIds = []) {
  const [scrollY, setScrollY] = useState(0)
  const [activeSection, setActiveSection] = useState(sectionIds[0] || 'home')

  useEffect(() => {
    let ticking = false

    const update = () => {
      const currentY = window.scrollY || window.pageYOffset
      setScrollY(currentY)

      if (sectionIds.length > 0) {
        const offset = 130
        let current = sectionIds[0]

        for (const id of sectionIds) {
          const el = document.getElementById(id)
          if (!el) continue
          const top = el.getBoundingClientRect().top + currentY
          if (currentY + offset >= top) {
            current = id
          }
        }
        setActiveSection(current)
      }

      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [sectionIds])

  return { scrollY, isScrolled: scrollY > 36, activeSection }
}
