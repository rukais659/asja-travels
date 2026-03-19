import { useState, useEffect } from 'react'
import { SITE } from '../../constants'
import { IcMenu, IcX, IcChevDown, IcChevUp } from './Icons'

const NAV_MAIN = [
  { label: 'Home',     page: 'home' },
  { label: 'About',    page: 'about' },
  { label: 'Services', page: 'services' },
]
const PKG_LINKS   = [['hajj','✦ Hajj Package'],['umrah','✦ Umrah Package'],['holiday','✦ Holiday Package']]
const GUIDE_LINKS = [['visa','✦ Visa Guide'],['passport','✦ Passport Guide']]

export default function Header({ page, setPage }) {
  const [scrolled,   setScrolled]   = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [pkgOpen,    setPkgOpen]    = useState(false)
  const [guideOpen,  setGuideOpen]  = useState(false)
  const [mobPkg,     setMobPkg]     = useState(false)
  const [mobGuide,   setMobGuide]   = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const nav = (p) => {
    setPage(p)
    setMobileOpen(false)
    window.scrollTo(0, 0)
  }

  const isHomepage   = page === 'home'
  const hasScrolled  = scrolled || !isHomepage
  const bgStyle      = hasScrolled ? 'rgba(3,10,20,0.97)' : 'transparent'
  const borderStyle  = hasScrolled ? '1px solid rgba(201,168,76,0.14)' : 'none'
  const pkgActive    = ['hajj','umrah','holiday'].includes(page)
  const guideActive  = ['visa','passport'].includes(page)

  return (
    <header
      style={{
        position:      'fixed',
        top: 0, left: 0, right: 0,
        zIndex:        300,
        background:    bgStyle,
        borderBottom:  borderStyle,
        backdropFilter: hasScrolled ? 'blur(18px)' : 'none',
        transition:    'background 0.4s, border 0.4s',
      }}
    >
      {/* ── Top Bar ── */}
      <div
        style={{
          maxWidth: 1280,
          margin:   '0 auto',
          padding:  '0 24px',
          display:  'flex',
          alignItems:     'center',
          justifyContent: 'space-between',
          height:   72,
        }}
      >
        {/* Logo */}
        <div
          onClick={() => nav('home')}
          style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12 }}
        >
          <div
            style={{
              width: 44, height: 44, borderRadius: '50%',
              background:   'linear-gradient(135deg,#1B3A6B,#234D8A)',
              border:       '2px solid rgba(201,168,76,0.55)',
              display:      'flex',
              alignItems:   'center',
              justifyContent: 'center',
              fontSize:     17,
              fontWeight:   800,
              color:        '#C9A84C',
              fontFamily:   "'Cormorant Garamond',serif",
              boxShadow:    '0 4px 16px rgba(27,58,107,0.5)',
            }}
          >
            AT
          </div>
          <div>
            <div
              className="font-display"
              style={{ fontSize: 19, fontWeight: 700, color: '#fff', lineHeight: 1.1, letterSpacing: '0.3px' }}
            >
              {SITE.short}
            </div>
            <div
              style={{ fontSize: 10, color: '#C9A84C', letterSpacing: '2px', textTransform: 'uppercase', fontWeight: 600 }}
            >
              &amp; Tours (Pvt) Ltd
            </div>
          </div>
        </div>

        {/* ── Desktop Nav ── */}
        <nav
          className="desktop-nav"
          style={{ display: 'flex', alignItems: 'center', gap: 32 }}
        >
          {NAV_MAIN.map(l => (
            <button
              key={l.page}
              className={`nav-link ${page === l.page ? 'active' : ''}`}
              onClick={() => nav(l.page)}
              style={{
                background: 'none', border: 'none',
                color:  page === l.page ? '#C9A84C' : '#CBD5E1',
                cursor: 'pointer',
                fontFamily: "'Jost',sans-serif",
                fontSize: 14, fontWeight: 500, padding: 0,
              }}
            >
              {l.label}
            </button>
          ))}

          {/* Packages dropdown */}
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setPkgOpen(true)}
            onMouseLeave={() => setPkgOpen(false)}
          >
            <button
              className={`nav-link ${pkgActive ? 'active' : ''}`}
              style={{
                background: 'none', border: 'none',
                color:  pkgActive ? '#C9A84C' : '#CBD5E1',
                cursor: 'pointer',
                fontFamily: "'Jost',sans-serif",
                fontSize: 14, fontWeight: 500, padding: 0,
                display: 'flex', alignItems: 'center', gap: 4,
              }}
            >
              Packages <IcChevDown />
            </button>
            {pkgOpen && (
              <div className="dropdown-menu">
                {PKG_LINKS.map(([p, l]) => (
                  <button key={p} className="dropdown-item" onClick={() => nav(p)}>{l}</button>
                ))}
              </div>
            )}
          </div>

          {/* Guide dropdown */}
          <div
            style={{ position: 'relative' }}
            onMouseEnter={() => setGuideOpen(true)}
            onMouseLeave={() => setGuideOpen(false)}
          >
            <button
              className={`nav-link ${guideActive ? 'active' : ''}`}
              style={{
                background: 'none', border: 'none',
                color:  guideActive ? '#C9A84C' : '#CBD5E1',
                cursor: 'pointer',
                fontFamily: "'Jost',sans-serif",
                fontSize: 14, fontWeight: 500, padding: 0,
                display: 'flex', alignItems: 'center', gap: 4,
              }}
            >
              Guide <IcChevDown />
            </button>
            {guideOpen && (
              <div className="dropdown-menu">
                {GUIDE_LINKS.map(([p, l]) => (
                  <button key={p} className="dropdown-item" onClick={() => nav(p)}>{l}</button>
                ))}
              </div>
            )}
          </div>

          <button
            className={`nav-link ${page === 'hotels' ? 'active' : ''}`}
            onClick={() => nav('hotels')}
            style={{
              background: 'none', border: 'none',
              color:  page === 'hotels' ? '#C9A84C' : '#CBD5E1',
              cursor: 'pointer',
              fontFamily: "'Jost',sans-serif",
              fontSize: 14, fontWeight: 500, padding: 0,
            }}
          >
            Hotels
          </button>

          <button
            className="btn btn-gold"
            onClick={() => nav('contact')}
            style={{ padding: '10px 22px', borderRadius: 8, fontSize: 14 }}
          >
            Contact Us
          </button>
        </nav>

        {/* ── Hamburger ── */}
        <button
          className="mobile-btn"
          onClick={() => setMobileOpen(o => !o)}
          style={{
            display: 'none',
            background: 'none', border: 'none',
            color: '#fff', cursor: 'pointer', padding: 4,
          }}
        >
          {mobileOpen ? <IcX /> : <IcMenu />}
        </button>
      </div>

      {/* ── Mobile Menu ── */}
      {mobileOpen && (
        <div className="mobile-menu">
          {NAV_MAIN.map(l => (
            <div key={l.page} className="mobile-link" onClick={() => nav(l.page)}>
              {l.label}
            </div>
          ))}

          {/* Packages accordion */}
          <div
            className="mobile-link"
            onClick={() => setMobPkg(o => !o)}
            style={{ display: 'flex', justifyContent: 'space-between' }}
          >
            <span>Packages</span>
            {mobPkg ? <IcChevUp /> : <IcChevDown />}
          </div>
          {mobPkg && (
            <div style={{ background: 'rgba(0,0,0,0.2)' }}>
              {PKG_LINKS.map(([p, l]) => (
                <div key={p} className="mobile-sub" onClick={() => nav(p)}>{l}</div>
              ))}
            </div>
          )}

          {/* Guide accordion */}
          <div
            className="mobile-link"
            onClick={() => setMobGuide(o => !o)}
            style={{ display: 'flex', justifyContent: 'space-between' }}
          >
            <span>Guide</span>
            {mobGuide ? <IcChevUp /> : <IcChevDown />}
          </div>
          {mobGuide && (
            <div style={{ background: 'rgba(0,0,0,0.2)' }}>
              {GUIDE_LINKS.map(([p, l]) => (
                <div key={p} className="mobile-sub" onClick={() => nav(p)}>{l}</div>
              ))}
            </div>
          )}

          <div className="mobile-link" onClick={() => nav('hotels')}>Hotels</div>

          <div style={{ padding: '16px 24px' }}>
            <button
              className="btn btn-gold"
              style={{ width: '100%', padding: '14px', borderRadius: 10, fontSize: 15 }}
              onClick={() => nav('contact')}
            >
              Contact Us
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
