import { useState, useEffect } from 'react'
import { SITE } from '../../constants'
import { IcWA } from './Icons'

export function WAButton() {
  return (
    <a
      href={`https://wa.me/${SITE.wa}`}
      target="_blank"
      rel="noreferrer"
      className="wa-fab"
      title="Chat on WhatsApp"
    >
      <IcWA size={26} />
    </a>
  )
}

export function ScrollTop() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const fn = () => setVisible(window.scrollY > 400)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  if (!visible) return null

  return (
    <button
      className="scroll-top"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Scroll to top"
    >
      <svg width={18} height={18} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <polyline points="18 15 12 9 6 15" />
      </svg>
    </button>
  )
}
