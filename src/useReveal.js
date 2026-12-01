import { useEffect, useRef } from 'react'

const STAGGER_MS = 250

// Put the returned ref on a list. Its items get .is-visible (and a staggered --delay)
// when they enter the screen, and reset when they leave it.
export function useReveal() {
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0
        for (const { target, isIntersecting } of entries) {
          const delay = isIntersecting ? order++ * STAGGER_MS : 0
          target.style.setProperty('--delay', `${delay}ms`)
          target.classList.toggle('is-visible', isIntersecting)
        }
      },
      { threshold: 0.2 },
    )
    for (const item of ref.current.children) observer.observe(item)
    return () => observer.disconnect()
  }, [])

  return ref
}
