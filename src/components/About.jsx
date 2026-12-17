import { site, skillGroups } from '../data/site.js'
import { ui } from '../data/ui.js'
import { useLang } from '../i18n.jsx'
import { useReveal } from '../useReveal.js'
import SectionTitle from './SectionTitle.jsx'

export default function About() {
  const { t } = useLang()
  const skillsRef = useReveal()

  return (
    <section className="section container" id="about">
      <SectionTitle>{t(ui.aboutTitle)}</SectionTitle>
      <div className="about__intro">
        <div className="about__photo">
          <img
            src="/images/portrait.webp"
            alt={t(ui.portraitAlt)}
            width="740"
            height="873"
            loading="lazy"
          />
        </div>
        <div>
          <h3 className="about__name">{t(site.name)}</h3>
          <p className="about__role">{t(site.role)}</p>
          <div className="about__text">
            {t(ui.aboutText).map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
      <div className="skills" ref={skillsRef}>
        {skillGroups.map(({ title, items }) => (
          <div key={title.en} className="skills__row">
            <h4 className="skills__title">{t(title)}</h4>
            <ul className="skills__list">
              {items.map(({ name, level }, i) => (
                <li key={i} style={{ '--i': i }}>
                  <span>
                    {t(name)}
                    {level && <span className="skills__level"> — {t(level)}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
