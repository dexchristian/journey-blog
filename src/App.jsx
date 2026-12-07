import { useEffect } from 'react'
import SiteBackground from './components/SiteBackground.jsx'
import Home from './pages/Home.jsx'
import YearPage from './pages/YearPage.jsx'
import { years } from './data/years.js'

function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  const year = years.find(item => `/${item.slug}` === pathname)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <SiteBackground />
      {year ? <YearPage key={year.slug} slug={year.slug} /> : <Home />}
    </>
  )
}

export default App
