import { site, socials } from '../data/site.js'
import { ui } from '../data/ui.js'
import { useLang } from '../i18n.jsx'
import Eyebrow from './Eyebrow.jsx'
import Icon from './Icon.jsx'

function SocialCard({ label, name, note, url }) {
  const { t } = useLang()
  const content = (
    <>
      <span className="social__label label-sm">{t(label)}</span>
      <span className="social__name headline-sm">
        {name} <Icon name="external" size={16} />
      </span>
      <span className="social__note">{t(note)}</span>
    </>
  )
  return url ? (
    <a className="social" href={url} target="_blank" rel="noreferrer">{content}</a>
  ) : (
    <div className="social">{content}</div>
  )
}

export default function Contact() {
  const { t } = useLang()
  return (
    <section className="section container contact" id="contact">
      <div className="contact__panel">
        <div className="contact__content">
          <Eyebrow>{t(ui.contactEyebrow)}</Eyebrow>
          <h2 className="display">{t(ui.contactTitle)}</h2>
          <p className="contact__text">
            {t(ui.contactText)}
          </p>
          <a className="button button--accent contact__cta label-md" href={`mailto:${site.email}`}>
            <Icon name="mail" />
            <span>{t(ui.getInTouch)} ({site.email})</span>
          </a>
          <div className="contact__socials">
            {socials.map((social) => (
              <SocialCard key={social.name} {...social} />
            ))}
          </div>
          <p className="contact__location label-sm">
            <Icon name="pin" size={16} className="accent" />
            {t(ui.basedIn)}
          </p>
        </div>
      </div>
    </section>
  )
}
