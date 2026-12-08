import { useState } from 'react'
import { years } from '../data/years.js'

const ojtLinks = [
  ['Story 1', '/ojt/ojt-story-01'],
  ['Story 2', '/ojt/ojt-story-02'],
  ['Story 3', '/ojt/ojt-story-03'],
]

function SiteLink({ href, children, onClick, ...props }) {
  return (
    <a href={href} onClick={onClick} {...props}>
      {children}
    </a>
  )
}

export function SiteHeader({ activePath = '/' }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      {menuOpen && (
        <button
          className="menu-backdrop"
          type="button"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}
      <header className="site-header">
        <div className="site-header-inner">
          <SiteLink className="site-brand" href="/" onClick={closeMenu}>
            Dex&apos;s Journey
          </SiteLink>

          <button
            className="menu-toggle secondary-button"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen(open => !open)}
          >
            <span className={`menu-icon${menuOpen ? ' is-open' : ''}`} aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
          </button>

          <nav
            className={`site-nav${menuOpen ? ' is-open' : ''}`}
            id="primary-navigation"
            aria-label="Main navigation"
          >
            <SiteLink
              href="/"
              onClick={closeMenu}
              aria-current={activePath === '/' ? 'page' : undefined}
            >
              Home
            </SiteLink>
            <details className="nav-dropdown">
              <summary>College</summary>
              <div className="dropdown-menu">
                {years.map(({ slug, title }) => {
                  const href = `/${slug}`

                  return (
                    <SiteLink
                      href={href}
                      key={href}
                      onClick={closeMenu}
                      aria-current={activePath === href ? 'page' : undefined}
                    >
                      {title}
                    </SiteLink>
                  )
                })}
              </div>
            </details>
            <details className="nav-dropdown">
              <summary>OJT</summary>
              <div className="dropdown-menu">
                {ojtLinks.map(([label, href]) => (
                  <SiteLink href={href} key={href} onClick={closeMenu}>
                    {label}
                  </SiteLink>
                ))}
              </div>
            </details>
            <SiteLink href="/reflection" onClick={closeMenu}>
              Reflection
            </SiteLink>
            <SiteLink
              href="/contact"
              onClick={closeMenu}
              aria-current={activePath === '/contact' ? 'page' : undefined}
            >
              Contact
            </SiteLink>
          </nav>
        </div>
      </header>
    </>
  )
}

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <p>© 2026 Dex Christian Alcantara</p>
      <nav aria-label="Footer navigation">
        <SiteLink href="/">Home</SiteLink>
        <SiteLink href="/contact">Contact</SiteLink>
        <SiteLink href="#top">Back to top</SiteLink>
      </nav>
    </footer>
  )
}
