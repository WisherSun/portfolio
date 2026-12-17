import { useEffect, useRef, useState } from 'react'
import { metrics } from '../data/site.js'
import { ui } from '../data/ui.js'
import { useLang } from '../i18n.jsx'
import Eyebrow from './Eyebrow.jsx'

const DURATION_MS = 1600

// Counts from 0 up to `to` each time the number scrolls into view.
function CountUp({ to }) {
  const { lang } = useLang()
  const format = (n) => n.toLocaleString(lang === 'uk' ? 'uk-UA' : 'en-US')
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
  const { t } = useLang()
  return (
    <section className="metrics" aria-label={t(ui.highlights)}>
      <div className="container metrics__grid">
        {metrics.map(({ label, value, text }) => (
          <div key={label.en} className="metrics__item">
            <Eyebrow>{t(label)}</Eyebrow>
            <p className="metrics__value">
              {value.map((part, i) =>
                typeof part === 'number' ? (
                  <CountUp key={i} to={part} />
                ) : part.accent ? (
                  <span key={i} className="accent">{t(part.accent)}</span>
                ) : (
                  <span key={i}>{t(part)}</span>
                ),
              )}
            </p>
            <p className="metrics__text">{t(text)}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
