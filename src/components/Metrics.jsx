import { metrics } from '../data/site.js'
import Eyebrow from './Eyebrow.jsx'

export default function Metrics() {
  return (
    <section className="metrics" aria-label="Highlights">
      <div className="container metrics__grid">
        {metrics.map(({ label, value, text, compact }) => (
          <div key={label}>
            <Eyebrow>{label}</Eyebrow>
            <p className={`metrics__value ${compact ? 'metrics__value--compact' : ''}`}>{value}</p>
            <p className="metrics__text">{text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
