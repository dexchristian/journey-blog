import { useEffect, useRef, useState } from 'react'
import dexProfile from '../assets/dex-profile.png'
import { SiteFooter, SiteHeader } from '../components/SiteChrome.jsx'
import './Contact.css'

const email = 'dexchristianalcantara1@gmail.com'

function Contact() {
  const [copyLabel, setCopyLabel] = useState('Copy email')
  const copyResetTimeout = useRef(null)

  useEffect(() => {
    document.title = "Contact | Dex's Journey"
    return () => {
      document.title = "Dex's Journey"
      window.clearTimeout(copyResetTimeout.current)
    }
  }, [])

  const copyEmail = async () => {
    if (!navigator.clipboard?.writeText) return

    try {
      await navigator.clipboard.writeText(email)
      setCopyLabel('Copied')
      window.clearTimeout(copyResetTimeout.current)
      copyResetTimeout.current = window.setTimeout(() => setCopyLabel('Copy email'), 2000)
    } catch {
      // Clipboard access may be unavailable in the current browser context.
    }
  }

  return (
    <div className="journey-home contact-page" id="top">
      <SiteHeader activePath="/contact" />

      <main className="contact-main">
        <div className="contact-layout">
          <section className="contact-copy" aria-labelledby="contact-title">
            <h1 id="contact-title">Let&apos;s connect</h1>
            <p className="contact-intro">
              Questions, feedback or opportunities are welcome. I read every message.
            </p>

            <nav className="contact-actions" aria-label="Contact links">
              <a className="start-button contact-action" href={`mailto:${email}`}>
                Email me
              </a>
              <a
                className="secondary-button contact-action"
                href="https://github.com/dexchristian"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                className="secondary-button contact-action"
                href="https://www.facebook.com/vibew.dex"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
            </nav>

            <dl className="contact-details">
              <div className="contact-detail-row">
                <dt>email</dt>
                <dd className="contact-detail-value">
                  <a href={`mailto:${email}`}>{email}</a>
                  <button
                    className="copy-email-button"
                    type="button"
                    onClick={copyEmail}
                    aria-live="polite"
                  >
                    {copyLabel}
                  </button>
                </dd>
              </div>
              <div className="contact-detail-row">
                <dt>github</dt>
                <dd>
                  <a href="https://github.com/dexchristian">github.com/dexchristian</a>
                </dd>
              </div>
              <div className="contact-detail-row">
                <dt>facebook</dt>
                <dd>
                  <a href="https://www.facebook.com/vibew.dex">facebook.com/vibew.dex</a>
                </dd>
              </div>
            </dl>
          </section>

          <div className="contact-photo-wrap">
            <img
              className="contact-photo"
              src={dexProfile}
              alt="Dex Christian Alcantara"
              loading="eager"
            />
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}

export default Contact
