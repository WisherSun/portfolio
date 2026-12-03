import { site } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} {site.name}. Designed &amp; built with care.</p>
        <p className="footer__contacts">
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <a href={`tel:${site.phone}`}>{site.phoneLabel}</a>
        </p>
        <p className="footer__place label-sm">{site.location}</p>
      </div>
    </footer>
  )
}
