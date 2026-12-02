import { experience } from '../data/site.js'
import { useReveal } from '../useReveal.js'
import SectionTitle from './SectionTitle.jsx'

export default function Experience() {
  const listRef = useReveal()

  return (
    <section className="section container" id="experience">
      <SectionTitle>Experience</SectionTitle>
      <ol className="journey" ref={listRef}>
        {experience.map(({ period, title, place, note }) => (
          <li key={title} className="journey__item">
            <div className="journey__content">
              <span className="journey__dot" />
              <h3 className="headline-sm accent">{title}</h3>
              <p className="journey__place">{place}</p>
              <p className="journey__period label-sm">{period}</p>
              <p className="journey__note">{note}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
