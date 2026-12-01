import { education } from '../data/site.js'
import { useReveal } from '../useReveal.js'
import SectionTitle from './SectionTitle.jsx'

export default function Education() {
  const listRef = useReveal()

  return (
    <section className="section container" id="education">
      <SectionTitle>Education</SectionTitle>
      <ol className="degrees" ref={listRef}>
        {education.map(({ year, period, title, place }) => (
          <li key={title} className="degrees__item">
            <div className="degree">
              <span className="degree__year" aria-hidden="true">{year}</span>
              <p className="degree__period label-sm">{period}</p>
              <h3 className="headline-sm">{title}</h3>
              <p className="degree__place">{place}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
