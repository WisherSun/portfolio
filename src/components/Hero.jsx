import { Fragment } from 'react'
import { disciplines } from '../data/site.js'
import { ui } from '../data/ui.js'
import { useLang } from '../i18n.jsx'
import Eyebrow from './Eyebrow.jsx'
import Icon from './Icon.jsx'

export default function Hero({ onExplore }) {
  const { t } = useLang()
  const [before, accent, after] = t(ui.heroTitle)
  return (
    <section className="hero container" id="top">
      <div className="hero__content">
        <Eyebrow>{t(ui.heroEyebrow)}</Eyebrow>
        <h1 className="display">
          {before}{' '}
          <span className="hero__accent">
            {accent}
            <svg viewBox="0 0 160 16" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M2 11C35 4 85 2 158 8C110 5 45 7 12 14"
                pathLength="1"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          {/^[,.!?]/.test(after) ? '' : ' '}
          {after}
        </h1>
        <p className="hero__disciplines">
          {disciplines.map((item, i) => (
            <Fragment key={item.en}>
              {i > 0 && <span className="accent" aria-hidden="true">/</span>}
              <span>{t(item)}</span>
            </Fragment>
          ))}
        </p>
        <div className="hero__actions">
          <a className="button button--dark label-md" href="#works">
            {t(ui.viewWorks)} <Icon name="down" size={18} />
          </a>
          <button type="button" className="button button--light label-md" onClick={onExplore}>
            {t(ui.exploreCases)} <Icon name="right" size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
