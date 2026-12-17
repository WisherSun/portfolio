import { experience } from '../data/site.js'
import { ui } from '../data/ui.js'
import { useLang } from '../i18n.jsx'
import { useReveal } from '../useReveal.js'
import SectionTitle from './SectionTitle.jsx'

export default function Experience() {
  const { t } = useLang()
  const listRef = useReveal()

  return (
    <section className="section container" id="experience">
      <SectionTitle>{t(ui.experienceTitle)}</SectionTitle>
      <ol className="journey" ref={listRef}>
        {experience.map(({ period, title, place, note }) => (
          <li key={t(title)} className="journey__item">
            <div className="journey__content">
              <span className="journey__dot" />
              <h3 className="headline-sm accent">{t(title)}</h3>
              <p className="journey__place">{t(place)}</p>
              <p className="journey__period label-sm">{t(period)}</p>
              <p className="journey__note">{t(note)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
