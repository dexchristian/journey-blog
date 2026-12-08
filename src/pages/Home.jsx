import Lanyard from '../components/Lanyard.jsx'
import dexProfile from '../assets/dex-profile.png'
import { SiteFooter, SiteHeader } from '../components/SiteChrome.jsx'
import { years } from '../data/years.js'
import './Home.css'

const journeyLinks = [
  ...years.map(year => [year.title, `/${year.slug}`]),
  ['OJT', '/ojt/ojt-story-01'],
  ['Reflection', '/reflection'],
]

function SiteLink({ href, children, onClick, ...props }) {
  return (
    <a href={href} onClick={onClick} {...props}>
      {children}
    </a>
  )
}

function Home() {
  return (
    <div className="journey-home" id="top">
      <SiteHeader activePath="/" />

      <main className="home-main">
        <section className="home-hero" aria-labelledby="home-title">
          <div className="hero-copy">
            <p className="hero-eyebrow">Dex Christian Alcantara</p>
            <h1 id="home-title">From first-year student to future developer</h1>
            <p className="hero-summary">
              My Computer Science years and internship, in order.
            </p>
            <SiteLink className="start-button" href="/first-year">
              Start with First Year
            </SiteLink>
          </div>

          <div className="hero-lanyard">
            <Lanyard
              frontImage={dexProfile}
              backImage="/card-back.svg"
              frontTitle="Dex Christian Alcantara"
              frontSubtitle="Computer Science Student"
              cardColor="#ffffff"
              imageFit="cover"
              orientation="portrait"
              size={0.6}
              anchor="center"
              strapLength={0.5}
              strapColor="#0a0a0a"
              metal="silver"
              finish="matte"
              cornerRadius={0.05}
              interactive={true}
              intro={true}
            />
          </div>
        </section>

        <nav className="journey-timeline" aria-label="Journey timeline">
          <ol>
            {journeyLinks.map(([label, href]) => (
              <li key={href}>
                <SiteLink href={href}>{label}</SiteLink>
              </li>
            ))}
          </ol>
        </nav>
      </main>

      <SiteFooter />
    </div>
  )
}

export default Home
