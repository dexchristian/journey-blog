import { useEffect, useRef, useState } from 'react'
import DriftWall from '../components/DriftWall.jsx'
import { SiteFooter, SiteHeader } from '../components/SiteChrome.jsx'
import { years } from '../data/years.js'
import './Home.css'
import './YearPage.css'

function useElementSize() {
  const elementRef = useRef(null)
  const [size, setSize] = useState({ width: 0, height: 0 })

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      setSize(current =>
        current.width === width && current.height === height ? current : { width, height },
      )
    })

    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return [elementRef, size]
}

function YearPage({ slug }) {
  const [galleryRef, { width }] = useElementSize()
  const yearIndex = years.findIndex(year => year.slug === slug)
  const year = years[yearIndex]

  if (!year) return null

  const columns = width > 0 && width < 420 ? 2 : 3
  const tileWidth =
    width > 0
      ? Math.round(Math.min(210, Math.max(110, width / (columns + 0.25))))
      : 170
  const tileHeight = Math.round(tileWidth * 0.7)
  const gap = Math.round(tileWidth * 0.08)

  return (
    <div className="journey-home year-page" id="top">
      <SiteHeader activePath={`/${slug}`} />

      <main className="year-main">
        <div className="year-layout">
          <article className="year-copy">
            <p className="year-chapter">Chapter {yearIndex + 1} of 10</p>
            <h1 className="year-title">{year.title}</h1>
            <p className="year-tagline">{year.tagline}</p>

            <div className="year-sections">
              {year.sections.map(section => (
                <section className="year-section" key={section.label}>
                  <p className="year-section-label">{section.label}</p>
                  <p className="year-section-text">{section.text}</p>
                </section>
              ))}
            </div>

            <nav className="year-navigation" aria-label="Year navigation">
              <a className="secondary-button year-navigation-button" href={year.prev}>
                Previous
              </a>
              <a className="start-button year-navigation-button" href={year.next}>
                Next
              </a>
            </nav>
          </article>

          <div className="year-right">
            <div className="year-sticky">
              <div
                ref={galleryRef}
                className="year-gallery"
                role="complementary"
                aria-label={`${year.title} photo gallery`}
              >
                <DriftWall
                  items={year.gallery}
                  columns={columns}
                  tileWidth={tileWidth}
                  tileHeight={tileHeight}
                  gap={gap}
                  radius={16}
                  tilt={12}
                  turn={-14}
                  perspective={1200}
                  depth={120}
                  speed={36}
                  direction="up"
                  variance={0.45}
                  parallax={0.6}
                  lift={56}
                  fade={0}
                  dim={0.85}
                  overlayColor="#0a0a0a"
                  grayscale
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}

export default YearPage
