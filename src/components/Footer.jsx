import { site } from '../data/site.js'
import { ui } from '../data/ui.js'
import { useLang } from '../i18n.jsx'

export default function Footer() {
  const { t } = useLang()
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} {t(site.name)}. {t(ui.footerNote)}</p>
        <p className="footer__contacts">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
        </p>
        <p className="footer__place label-sm">{t(site.location)}</p>
      </div>
    </footer>
  )
}
