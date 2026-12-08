import { useEffect } from 'react'
import SiteBackground from './components/SiteBackground.jsx'
import Home from './pages/Home.jsx'
import YearPage from './pages/YearPage.jsx'
import Contact from './pages/Contact.jsx'
import { years } from './data/years.js'
import { ojtStories } from './data/ojt.js'
import { reflection } from './data/reflection.js'

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  const chapter =
    years.find(item => `/${item.slug}` === pathname) ??
    ojtStories.find(item => `/ojt/${item.slug}` === pathname) ??
    (pathname === '/reflection' ? reflection : undefined)
  const isContact = pathname === '/contact'

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <SiteBackground />
      {isContact ? (
        <Contact />
      ) : chapter ? (
        <YearPage key={chapter.slug} chapter={chapter} />
      ) : (
        <Home />
      )}
    </>
  )
}

export default App
