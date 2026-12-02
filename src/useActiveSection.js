import { useEffect, useState } from 'react'

// Returns the id of the last section whose top has passed the upper part of the viewport,
// or null while none has (on the hero). Sections must be listed in page order.
export function useActiveSection(sections) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const update = () => {
      const atBottom =
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
      const passed = sections.filter(({ id }) => {
        const element = document.getElementById(id)
        return element && element.getBoundingClientRect().top <= window.innerHeight * 0.4
      })
      const current = atBottom ? sections.at(-1) : passed.at(-1)
      setActive(current?.id ?? null)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sections])

  return active
}
