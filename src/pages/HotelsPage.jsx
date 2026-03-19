import { HOTELS } from '../constants/data'
import { PageBanner, SectionHeader, Section } from '../components/common/SectionHeader'
import { IcMapPin, IcStar, IcCheck } from '../components/common/Icons'

export default function HotelsPage({ setPage }) {
  return (
    <main className="page-enter" style={{ paddingTop: 72 }}>
      <PageBanner
        title="Hotel Partners"
        sub="Premium accommodations near the Holy Mosques in Makkah & Madinah"
        img="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&q=80"
      />

      <Section bg="#0A1628">
        <SectionHeader
          badge="Our Hotel Partners"
          title="Stay Close to the Haram"
          sub="We partner exclusively with top-rated hotels in prime locations near Masjid Al-Haram and Masjid An-Nabawi for your maximum comfort and spiritual focus."
        />

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
            gap: 28,
            marginBottom: 64,
          }}
        >
          {HOTELS.map((h) => (
            <div key={h.name} className="card-hotel">
              {/* Image */}
              <div
                style={{
                  height: 200,
                  backgroundImage: `url(${h.img})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  position: 'relative',
                }}
              >
                {/* Stars */}
                <div style={{ position: 'absolute', bottom: 12, left: 16, display: 'flex', gap: 3 }}>
                  {Array(h.stars).fill(0).map((_, j) => <IcStar key={j} />)}
                </div>
                {/* City badge */}
                <div
                  style={{
                    position: 'absolute', top: 12, right: 12,
                    background: 'rgba(201,168,76,0.88)',
                    color: '#050E1D',
                    padding: '4px 12px',
                    borderRadius: 6,
                    fontSize: 11,
                    fontWeight: 800,
                    letterSpacing: '0.5px',
                  }}
                >
                  {h.city}
                </div>
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top,rgba(10,22,40,0.7) 0%,transparent 55%)' }} />
              </div>

              {/* Body */}
              <div style={{ padding: '24px 24px 28px' }}>
                <h3
                  className="font-display"
                  style={{ fontSize: 20, color: '#fff', margin: '0 0 8px', lineHeight: 1.3 }}
                >
                  {h.name}
                </h3>

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: '#C9A84C', fontSize: 13, marginBottom: 18 }}>
                  <IcMapPin size={14} />
                  {h.dist}
                </div>

                {h.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 8 }}>
                    <IcCheck />
                    <span style={{ color: '#64748B', fontSize: 13 }}>{f}</span>
                  </div>
                ))}

                <button
                  className="btn btn-outline"
                  style={{ width: '100%', padding: '12px', borderRadius: 10, fontSize: 14, marginTop: 18 }}
                  onClick={() => { setPage('contact'); window.scrollTo(0, 0) }}
                >
                  Book via Us
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Why book via us */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
            gap: 20,
            marginBottom: 56,
          }}
        >
          {[
            ['🏅', 'Best Rate Guarantee',   'We negotiate competitive rates on your behalf so you never overpay.'],
            ['📍', 'Prime Locations',        'All partner hotels are within walking distance of the Holy Mosques.'],
            ['🛎', 'Group Management',       'We handle check-in, room allocation, and any special requests for groups.'],
            ['🔄', 'Flexible Changes',       'We assist with date changes and amendments throughout your journey.'],
          ].map(([emoji, title, desc]) => (
            <div
              key={title}
              style={{
                background: 'rgba(22,43,80,0.4)',
                border: '1px solid rgba(201,168,76,0.1)',
                borderRadius: 14,
                padding: '24px 20px',
                textAlign: 'center',
                transition: 'border-color 0.3s',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.35)'}
              onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(201,168,76,0.1)'}
            >
              <div style={{ fontSize: 28, marginBottom: 12 }}>{emoji}</div>
              <h4 style={{ color: '#fff', fontSize: 15, fontWeight: 600, margin: '0 0 8px' }}>{title}</h4>
              <p style={{ color: '#4A5568', fontSize: 13, lineHeight: 1.7, margin: 0 }}>{desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div
          style={{
            textAlign: 'center',
            padding: '48px 32px',
            background: 'rgba(22,43,80,0.45)',
            borderRadius: 20,
            border: '1px solid rgba(201,168,76,0.14)',
          }}
        >
          <h3 className="font-display" style={{ fontSize: 30, color: '#fff', margin: '0 0 12px' }}>
            Need Help Choosing a Hotel?
          </h3>
          <p style={{ color: '#4A5568', fontSize: 16, margin: '0 0 28px' }}>
            Our team will recommend the best hotel based on your budget, group size and travel dates.
          </p>
          <button
            className="btn btn-gold"
            style={{ padding: '16px 42px', borderRadius: 10, fontSize: 16 }}
            onClick={() => { setPage('contact'); window.scrollTo(0, 0) }}
          >
            Get Hotel Recommendations
          </button>
        </div>
      </Section>
    </main>
  )
}
