import { education } from '../data/site.js'
import { ui } from '../data/ui.js'
import { useLang } from '../i18n.jsx'
import { useReveal } from '../useReveal.js'
import SectionTitle from './SectionTitle.jsx'

export default function Education() {
  const { t } = useLang()
  const listRef = useReveal()

  return (
    <section className="section container" id="education">
      <SectionTitle>{t(ui.educationTitle)}</SectionTitle>
      <ol className="degrees" ref={listRef}>
        {education.map(({ year, period, title, place }) => (
          <li key={t(title)} className="degrees__item">
            <div className="degree">
              <span className="degree__year" aria-hidden="true">{year}</span>
              <p className="degree__period label-sm">{t(period)}</p>
              <h3 className="headline-sm">{t(title)}</h3>
              <p className="degree__place">{t(place)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
