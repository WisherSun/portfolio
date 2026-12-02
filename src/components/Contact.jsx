import { site, socials } from '../data/site.js'
import Eyebrow from './Eyebrow.jsx'
import Icon from './Icon.jsx'

function SocialCard({ label, name, note, url }) {
  const content = (
    <>
      <span className="social__label label-sm">{label}</span>
      <span className="social__name headline-sm">
        {name} <Icon name="external" size={16} />
      </span>
      <span className="social__note">{note}</span>
    </>
  )
  return url ? (
    <a className="social" href={url} target="_blank" rel="noreferrer">{content}</a>
  ) : (
    <div className="social">{content}</div>
  )
}

export default function Contact() {
  return (
    <section className="section container contact" id="contact">
      <div className="contact__panel">
        <div className="contact__content">
          <Eyebrow>Initiate Collaboration</Eyebrow>
          <h2 className="display">Let’s work together</h2>
          <p className="contact__text">
            Open for freelance brand identities, typography commissions, and front-end development
            collaborations.
          </p>
          <a className="button button--accent contact__cta label-md" href={`mailto:${site.email}`}>
            <Icon name="mail" />
            <span>Get in Touch ({site.email})</span>
          </a>
          <div className="contact__socials">
            {socials.map((social) => (
              <SocialCard key={social.name} {...social} />
            ))}
          </div>
          <p className="contact__location label-sm">
            <Icon name="pin" size={16} className="accent" />
            Based in {site.location} · Working Worldwide
          </p>
        </div>
      </div>
    </section>
  )
}
