import { VISA_STEPS, VISA_COUNTRIES } from '../constants/data'
import { PageBanner, SectionHeader, Section } from '../components/common/SectionHeader'

export default function VisaPage({ setPage }) {
  return (
    <main className="page-enter" style={{ paddingTop: 72 }}>
      <PageBanner
        title="Visa Guide"
        sub="Fast, reliable visa assistance for your international travel"
        img="https://images.unsplash.com/photo-1488085061387-422e29b40080?w=1600&q=80"
      />

      <Section bg="#0A1628">
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}
          className="grid-2-1"
        >
          {/* ── Left: step process ── */}
          <div>
            <SectionHeader badge="Visa Assistance" title="Step-by-Step Visa Process" center={false} />

            <div>
              {VISA_STEPS.map((s, i) => (
                <div key={s.n} style={{ display: 'flex', gap: 22, marginBottom: 36 }}>
                  {/* timeline track */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div className="step-num">{s.n}</div>
                    {i < VISA_STEPS.length - 1 && (
                      <div
                        style={{
                          width: 2, flex: 1, marginTop: 8,
                          background: 'linear-gradient(to bottom,rgba(201,168,76,0.55),rgba(201,168,76,0.06))',
                        }}
                      />
                    )}
                  </div>
                  {/* content */}
                  <div style={{ paddingTop: 6, paddingBottom: i < VISA_STEPS.length - 1 ? 12 : 0 }}>
                    <h4 style={{ color: '#fff', fontSize: 17, fontWeight: 600, margin: '0 0 8px' }}>
                      {s.title}
                    </h4>
                    <p style={{ color: '#4A5568', fontSize: 14, lineHeight: 1.78, margin: 0 }}>
                      {s.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: cards ── */}
          <div>
            {/* Countries */}
            <div
              style={{
                background: 'rgba(22,43,80,0.5)',
                border: '1px solid rgba(201,168,76,0.18)',
                borderRadius: 18,
                padding: 32,
                marginBottom: 24,
              }}
            >
              <h4 className="font-display" style={{ fontSize: 22, color: '#fff', margin: '0 0 20px' }}>
                Countries We Assist
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {VISA_COUNTRIES.map((c) => (
                  <span
                    key={c}
                    style={{
                      background: 'rgba(201,168,76,0.08)',
                      border: '1px solid rgba(201,168,76,0.22)',
                      borderRadius: 20,
                      padding: '6px 14px',
                      color: '#C9A84C',
                      fontSize: 13,
                      fontWeight: 500,
                    }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>

            {/* Processing times */}
            <div
              style={{
                background: 'rgba(22,43,80,0.5)',
                border: '1px solid rgba(201,168,76,0.18)',
                borderRadius: 18,
                padding: 32,
                marginBottom: 24,
              }}
            >
              <h4 className="font-display" style={{ fontSize: 22, color: '#fff', margin: '0 0 20px' }}>
                Processing Times
              </h4>
              {[
                ['Standard',  '3–15 working days',   false],
                ['Express',   '1–3 working days *',  true],
                ['Emergency', '24–48 hours *',       true],
              ].map(([type, time, starred]) => (
                <div
                  key={type}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '14px 0',
                    borderBottom: '1px solid rgba(201,168,76,0.08)',
                  }}
                >
                  <span style={{ color: '#CBD5E1', fontSize: 15 }}>{type}</span>
                  <span style={{ color: '#C9A84C', fontWeight: 600, fontSize: 14 }}>{time}</span>
                </div>
              ))}
              <p style={{ color: '#1E2D3D', fontSize: 12, marginTop: 14, lineHeight: 1.6 }}>
                * Available for selected countries only. Contact us for availability.
              </p>
            </div>

            {/* Required docs quick list */}
            <div
              style={{
                background: 'rgba(201,168,76,0.06)',
                border: '1px solid rgba(201,168,76,0.2)',
                borderRadius: 16,
                padding: '24px 28px',
                marginBottom: 24,
              }}
            >
              <h4 style={{ color: '#C9A84C', fontSize: 15, fontWeight: 700, margin: '0 0 14px' }}>
                Typical Documents Required
              </h4>
              {[
                'Valid passport (6 months minimum validity)',
                'National ID copy (NIC)',
                'Passport-size photographs',
                'Bank statements (for some countries)',
                'Travel itinerary or invitation letter',
                'Proof of accommodation',
                'Vaccine certificates (certain destinations)',
              ].map((d, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 10 }}>
                  <span style={{ color: '#C9A84C', fontSize: 16, flexShrink: 0 }}>·</span>
                  <span style={{ color: '#94A3B8', fontSize: 14 }}>{d}</span>
                </div>
              ))}
            </div>

            <button
              className="btn btn-gold"
              style={{ width: '100%', padding: '16px', borderRadius: 12, fontSize: 16 }}
              onClick={() => { setPage('contact'); window.scrollTo(0, 0) }}
            >
              Apply for Visa Assistance
            </button>
          </div>
        </div>
      </Section>
    </main>
  )
}
