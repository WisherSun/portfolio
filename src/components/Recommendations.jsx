import { useState } from 'react'
import { recommendations } from '../data/site.js'
import { ui } from '../data/ui.js'
import { useLang } from '../i18n.jsx'
import { useReveal } from '../useReveal.js'
import Icon from './Icon.jsx'
import LetterDialog from './LetterDialog.jsx'
import SectionTitle from './SectionTitle.jsx'

export default function Recommendations() {
  const { t } = useLang()
  const listRef = useReveal()
  const [open, setOpen] = useState(null)

  return (
    <section className="section container" id="recommendations">
      <SectionTitle>{t(ui.recommendationsTitle)}</SectionTitle>
      <ul className="letters" ref={listRef}>
        {recommendations.map((item) => (
          <li key={item.id} className="letters__item">
            <figure className="letter">
              <span className="letter__mark" aria-hidden="true">“</span>
              <blockquote className="letter__quote">
                <p>{t(item.quote)}</p>
              </blockquote>
              <figcaption className="letter__author">
                <span className="letter__name">{t(item.name)}</span>
                <span className="letter__role">{t(item.role)}</span>
                <span className="letter__role">
                  {t(item.company)} · {t(item.date)}
                </span>
              </figcaption>
              <button type="button" className="letter__button label-md" onClick={() => setOpen(item)}>
                {t(ui.readLetter)} <Icon name="right" size={18} />
              </button>
            </figure>
          </li>
        ))}
      </ul>
      {open && <LetterDialog letter={open} onClose={() => setOpen(null)} />}
    </section>
  )
}
