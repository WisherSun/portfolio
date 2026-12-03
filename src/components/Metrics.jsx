import { useEffect, useRef, useState } from 'react'
import { metrics } from '../data/site.js'
import Eyebrow from './Eyebrow.jsx'

const DURATION_MS = 1600
const format = (n) => n.toLocaleString('en-US')

// Counts from 0 up to `to` each time the number scrolls into view.
function CountUp({ to }) {
  const ref = useRef(null)
  const [value, setValue] = useState(to)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame
    const observer = new IntersectionObserver(
      ([entry]) => {
        cancelAnimationFrame(frame)
        if (!entry.isIntersecting) {
          setValue(0)
          return
        }
        const start = performance.now()
        const tick = (now) => {
          const t = Math.min((now - start) / DURATION_MS, 1)
          setValue(Math.round(to * (1 - (1 - t) ** 3)))
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.5 },
    )
    observer.observe(ref.current)
    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
    }
  }, [to])

  return (
    <span ref={ref}>
      <span aria-hidden="true">{format(value)}</span>
      <span className="visually-hidden">{format(to)}</span>
    </span>
  )
}

export default function Metrics() {
  return (
    <section className="metrics" aria-label="Highlights">
      <div className="container metrics__grid">
        {metrics.map(({ label, value, text }) => (
          <div key={label} className="metrics__item">
            <Eyebrow>{label}</Eyebrow>
            <p className="metrics__value">
              {value.map((part, i) =>
                typeof part === 'number' ? (
                  <CountUp key={i} to={part} />
                ) : part.accent ? (
                  <span key={i} className="accent">{part.accent}</span>
                ) : (
                  <span key={i}>{part}</span>
                ),
              )}
            </p>
            <p className="metrics__text">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
