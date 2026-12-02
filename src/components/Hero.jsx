import { Fragment } from 'react'
import { disciplines } from '../data/site.js'
import Eyebrow from './Eyebrow.jsx'
import Icon from './Icon.jsx'

export default function Hero({ onExplore }) {
  return (
    <section className="hero container" id="top">
      <div className="hero__content">
        <Eyebrow>Creative Direction &amp; Engineering</Eyebrow>
        <h1 className="display">
          Graphic designer who thinks in{' '}
          <span className="hero__accent">
            type
            <svg viewBox="0 0 160 16" fill="none" preserveAspectRatio="none" aria-hidden="true">
              <path
                d="M2 11C35 4 85 2 158 8C110 5 45 7 12 14"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>{' '}
          and identity
        </h1>
        <p className="hero__disciplines">
          {disciplines.map((item, i) => (
            <Fragment key={item}>
              {i > 0 && <span className="accent" aria-hidden="true">/</span>}
              <span>{item}</span>
            </Fragment>
          ))}
        </p>
        <div className="hero__actions">
          <a className="button button--dark label-md" href="#works">
            View Selected Works <Icon name="down" size={18} />
          </a>
          <button type="button" className="button button--light label-md" onClick={onExplore}>
            Explore Case Studies <Icon name="right" size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}
