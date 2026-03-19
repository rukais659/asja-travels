/* ─── SectionHeader ──────────────────────────────────── */
export function SectionHeader({ badge, title, sub, center = true }) {
  return (
    <div
      style={{ textAlign: center ? 'center' : 'left', marginBottom: 56 }}
    >
      {badge && (
        <div className="badge" style={{ marginBottom: 16 }}>
          {badge}
        </div>
      )}
      <h2
        className="font-display"
        style={{
          fontSize: 'clamp(30px,4vw,50px)',
          fontWeight: 700,
          color: '#fff',
          margin: '0 0 8px',
          lineHeight: 1.2,
        }}
      >
        {title}
      </h2>
      <div
        className={center ? 'gold-divider' : 'gold-divider-left'}
        style={{ margin: center ? '12px auto 20px' : '12px 0 20px' }}
      />
      {sub && (
        <p
          style={{
            color: '#94A3B8',
            fontSize: 'clamp(14px,1.8vw,17px)',
            maxWidth: 620,
            margin: center ? '0 auto' : 0,
            lineHeight: 1.75,
          }}
        >
          {sub}
        </p>
      )}
    </div>
  )
}

/* ─── PageBanner ─────────────────────────────────────── */
export function PageBanner({ title, sub, img }) {
  return (
    <div
      style={{
        position: 'relative',
        height: 340,
        backgroundImage: `url(${img})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(135deg,rgba(3,10,20,0.94),rgba(5,14,29,0.80))',
        }}
      />
      <div style={{ position: 'relative', zIndex: 1, padding: '0 24px' }}>
        <div className="badge" style={{ marginBottom: 16 }}>
          Asja Travels
        </div>
        <h1
          className="font-display"
          style={{
            fontSize: 'clamp(34px,5vw,60px)',
            color: '#fff',
            fontWeight: 700,
            margin: '0 0 12px',
          }}
        >
          {title}
        </h1>
        <div className="gold-divider" style={{ margin: '0 auto 16px' }} />
        {sub && (
          <p style={{ color: 'rgba(255,255,255,0.72)', fontSize: 17, margin: 0 }}>
            {sub}
          </p>
        )}
      </div>
    </div>
  )
}

/* ─── Section wrapper ────────────────────────────────── */
export function Section({ children, bg, className = '', style = {} }) {
  return (
    <section
      className={className}
      style={{ background: bg || 'transparent', padding: '80px 0', ...style }}
    >
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        {children}
      </div>
    </section>
  )
}

/* ─── Check row ──────────────────────────────────────── */
export function CheckRow({ text, color = '#C9A84C' }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
      <svg
        width={16} height={16}
        fill="none" stroke={color}
        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        viewBox="0 0 24 24"
        style={{ flexShrink: 0, marginTop: 2 }}
      >
        <polyline points="20 6 9 17 4 12" />
      </svg>
      <span style={{ color: '#CBD5E1', fontSize: 15, lineHeight: 1.6 }}>{text}</span>
    </div>
  )
}
