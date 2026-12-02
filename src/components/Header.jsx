import { useEffect, useState } from 'react'
import { navItems, site } from '../data/site.js'
import { useActiveSection } from '../useActiveSection.js'
import Icon from './Icon.jsx'

const cvLink = site.cvUrl
  ? { href: site.cvUrl, download: true }
  : { href: `mailto:${site.email}?subject=${encodeURIComponent('CV request')}` }

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(navItems)
  const closeMenu = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (event) => event.key === 'Escape' && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [menuOpen])

  return (
    <header className="header">
      <div className="container header__inner">
        <a className="header__brand" href="#top" onClick={closeMenu}>
          {site.name}
          <span className="header__dot" />
        </a>

        <div className="header__right">
          <button
            type="button"
            className="header__menu"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="main-nav"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} size={24} />
          </button>
          <nav id="main-nav" className={`nav ${menuOpen ? 'nav--open' : ''}`} aria-label="Main">
            {navItems.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                className="nav__link label-md"
                aria-current={active === id ? 'true' : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
            <a className="button button--accent nav__cv label-md" {...cvLink}>Download CV</a>
          </nav>
          <a className="button button--accent header__cv label-md" {...cvLink}>Download CV</a>
          <img className="header__avatar" src="/images/avatar.webp" alt="" width="32" height="32" />
        </div>
      </div>
    </header>
  )
}
