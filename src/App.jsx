import { useState, useEffect } from 'react'

import Header    from './components/common/Header'
import Footer    from './components/common/Footer'
import { WAButton, ScrollTop } from './components/common/WAButton'

import HomePage    from './pages/HomePage'
import AboutPage   from './pages/AboutPage'
import HotelsPage  from './pages/HotelsPage'
import VisaPage    from './pages/VisaPage'
import PassportPage from './pages/PassportPage'
import ContactPage from './pages/ContactPage'

import {
  ServicesPage,
  HajjPage,
  UmrahPage,
  HolidayPage,
} from './pages/PackagesPages'

/* ─── Route map ──────────────────────────────────────── */
const ROUTES = {
  home:     HomePage,
  about:    AboutPage,
  services: ServicesPage,
  hajj:     HajjPage,
  umrah:    UmrahPage,
  holiday:  HolidayPage,
  hotels:   HotelsPage,
  visa:     VisaPage,
  passport: PassportPage,
  contact:  ContactPage,
}

export default function App() {
  const [page, setPage] = useState('home')

  /* update <title> on page change */
  useEffect(() => {
    const titles = {
      home:     'Asja Travels & Tours — Sacred Journeys Since 2007',
      about:    'About Us — Asja Travels & Tours',
      services: 'Our Services — Asja Travels & Tours',
      hajj:     'Hajj Package — Asja Travels & Tours',
      umrah:    'Umrah Package — Asja Travels & Tours',
      holiday:  'Holiday Packages — Asja Travels & Tours',
      hotels:   'Hotel Partners — Asja Travels & Tours',
      visa:     'Visa Guide — Asja Travels & Tours',
      passport: 'Passport Guide — Asja Travels & Tours',
      contact:  'Contact Us — Asja Travels & Tours',
    }
    document.title = titles[page] || titles.home
  }, [page])

  const PageComponent = ROUTES[page] || HomePage

  return (
    <div style={{ background: '#050E1D', minHeight: '100vh' }}>
      <Header page={page} setPage={setPage} />

      {/* key forces remount → re-triggers page-enter animation */}
      <PageComponent key={page} setPage={setPage} />

      <Footer setPage={setPage} />
      <WAButton />
      <ScrollTop />
    </div>
  )
}
