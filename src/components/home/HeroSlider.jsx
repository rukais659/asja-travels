import { useState, useEffect } from 'react'
import { HERO_SLIDES } from '../../constants/data'
import { STATS } from '../../constants'

export default function HeroSlider({ setPage }) {
  const [cur, setCur] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setCur(c => (c + 1) % HERO_SLIDES.length), 5200)
    return () => clearInterval(t)
  }, [])

  const nav = (p) => { setPage(p); window.scrollTo(0, 0) }

  return (
    <section
      style={{
        position: 'relative',
        height: '100vh',
        minHeight: 600,
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
      }}
    >
      {/* Slides */}
      {HERO_SLIDES.map((s, i) => (
        <div
          key={i}
          className="hero-slide"
          style={{
            backgroundImage: `url(${s.img})`,
            opacity: i === cur ? 1 : 0,
            zIndex:  i === cur ? 2 : 1,
          }}
        />
      ))}

      {/* Overlay */}
      <div className="hero-overlay" style={{ zIndex: 3 }} />

      {/* Content */}
      <div
        style={{
          position: 'relative',
          zIndex:   4,
          maxWidth: 1280,
          margin:   '0 auto',
          padding:  '0 24px',
          width:    '100%',
        }}
      >
        <div style={{ maxWidth: 700 }}>
          <div className="badge" style={{ marginBottom: 24, display: 'inline-block' }}>
     
          </div>

          <h1
            className="font-display"
            style={{
              fontSize: 'clamp(36px,5.5vw,68px)',
              fontWeight: 700,
              color: '#fff',
              lineHeight: 1.12,
              margin: '0 0 20px',
              textShadow: '0 2px 24px rgba(0,0,0,0.45)',
            }}
          >
            {HERO_SLIDES[cur].quote}
          </h1>

          <p
            style={{
              color: 'rgba(255,255,255,0.78)',
              fontSize: 'clamp(15px,2vw,19px)',
              marginBottom: 44,
              fontWeight: 300,
              lineHeight: 1.65,
            }}
          >
            {HERO_SLIDES[cur].sub}
          </p>

          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
            <button
              className="btn btn-gold"
              style={{ padding: '16px 38px', borderRadius: 10, fontSize: 16 }}
              onClick={() => nav('hajj')}
            >
              Explore Packages
            </button>
            <button
              className="btn btn-ghost"
              style={{ padding: '16px 32px', borderRadius: 10, fontSize: 16 }}
              onClick={() => nav('services')}
            >
              Our Services
            </button>
          </div>

          {/* Stats */}
          <div style={{ display: 'flex', gap: 44, marginTop: 60, flexWrap: 'wrap' }}>
            {STATS.map(s => (
              <div key={s.label}>
                <div
                  className="font-display"
                  style={{ fontSize: 'clamp(28px,3.8vw,44px)', fontWeight: 700, color: '#C9A84C', lineHeight: 1 }}
                >
                  {s.value}
                </div>
                <div style={{ color: 'rgba(255,255,255,0.55)', fontSize: 13, marginTop: 5, letterSpacing: '0.5px' }}>
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Slide dots */}
      <div
        style={{
          position: 'absolute', bottom: 36,
          left: '50%', transform: 'translateX(-50%)',
          zIndex: 5, display: 'flex', gap: 8,
        }}
      >
        {HERO_SLIDES.map((_, i) => (
          <div
            key={i}
            className={`hero-dot ${i === cur ? 'active' : ''}`}
            style={{ width: i === cur ? 28 : 8 }}
            onClick={() => setCur(i)}
          />
        ))}
      </div>

      {/* Scroll indicator */}
      <div
        style={{
          position: 'absolute', bottom: 36, right: 44,
          zIndex: 5,
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
        }}
      >
        <div style={{ width: 1, height: 52, background: 'linear-gradient(to bottom,transparent,rgba(201,168,76,0.55))' }} />
        <span style={{ color: 'rgba(255,255,255,0.35)', fontSize: 10, letterSpacing: '2px', writingMode: 'vertical-rl' }}>
          SCROLL
        </span>
      </div>
    </section>
  )
}
