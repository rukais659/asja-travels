import { PASSPORT_DOCS } from '../constants/data'
import { PageBanner, SectionHeader, Section } from '../components/common/SectionHeader'
import { IcCheck } from '../components/common/Icons'

export default function PassportPage({ setPage }) {
  const services = [
    'New passport applications',
    'Passport renewals',
    'Child passport applications',
    'Emergency / fast-track processing',
    'Correction of passport details',
    'Lost passport replacement guidance',
    'One-day service arrangements',
  ]

  return (
    <main className="page-enter" style={{ paddingTop: 72 }}>
      <PageBanner
        title="Passport Guide"
        sub="Complete support for new passports, renewals & child passport applications"
        img="https://images.unsplash.com/photo-1436491865332-7a61a109cc05?w=1600&q=80"
      />

      <Section bg="#0A1628">
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 56, alignItems: 'start' }}
          className="grid-2-1"
        >
          {/* ── Left: document lists ── */}
          <div>
            <SectionHeader badge="Sri Lanka Passport" title="Document Requirements" center={false} />

            {Object.entries(PASSPORT_DOCS).map(([cat, docs]) => (
              <div key={cat} style={{ marginBottom: 36 }}>
                <h4
                  className="font-display"
                  style={{ fontSize: 22, color: '#C9A84C', margin: '0 0 16px' }}
                >
                  {cat}
                </h4>
                <div
                  style={{
                    background: 'rgba(22,43,80,0.45)',
                    border: '1px solid rgba(201,168,76,0.13)',
                    borderRadius: 14,
                    padding: '24px 28px',
                  }}
                >
                  {docs.map((d, i) => (
                    <div
                      key={i}
                      style={{
                        display: 'flex',
                        gap: 14,
                        marginBottom: i < docs.length - 1 ? 14 : 0,
                        alignItems: 'flex-start',
                        paddingBottom: i < docs.length - 1 ? 14 : 0,
                        borderBottom: i < docs.length - 1 ? '1px solid rgba(201,168,76,0.07)' : 'none',
                      }}
                    >
                      <span
                        style={{
                          color: '#C9A84C',
                          fontWeight: 800,
                          fontSize: 14,
                          flexShrink: 0,
                          background: 'rgba(201,168,76,0.12)',
                          width: 26, height: 26,
                          borderRadius: '50%',
                          display: 'flex', alignItems: 'center', justifyContent: 'center',
                        }}
                      >
                        {i + 1}
                      </span>
                      <span style={{ color: '#CBD5E1', fontSize: 14, lineHeight: 1.65, paddingTop: 3 }}>
                        {d}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* ── Right: services + fees ── */}
          <div>
            {/* Our Services */}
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
                Our Passport Services
              </h4>
              {services.map((s, i) => (
                <div key={i} style={{ display: 'flex', gap: 10, marginBottom: 12 }}>
                  <IcCheck />
                  <span style={{ color: '#CBD5E1', fontSize: 14 }}>{s}</span>
                </div>
              ))}
            </div>

            {/* Fee table */}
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
                Application Fees (Sri Lanka)
              </h4>
              {[
                ['Normal Processing',   'Rs. 3,500', false],
                ['One-Day Service',     'Rs. 5,000', true],
              ].map(([label, fee, highlight]) => (
                <div
                  key={label}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '14px 0',
                    borderBottom: '1px solid rgba(201,168,76,0.08)',
                  }}
                >
                  <span style={{ color: '#CBD5E1', fontSize: 15 }}>{label}</span>
                  <span
                    style={{
                      color: highlight ? '#E8C97A' : '#C9A84C',
                      fontWeight: 700,
                      fontSize: 15,
                    }}
                  >
                    {fee}
                  </span>
                </div>
              ))}
              <p style={{ color: '#1E2D3D', fontSize: 12, marginTop: 14 }}>
                Government fees are subject to change. Contact us for current rates.
              </p>
            </div>

            {/* Pro Tip */}
            <div
              style={{
                background: 'rgba(201,168,76,0.07)',
                border: '1px solid rgba(201,168,76,0.22)',
                borderRadius: 16,
                padding: '22px 26px',
                marginBottom: 24,
              }}
            >
              <h4 style={{ color: '#C9A84C', fontSize: 15, fontWeight: 700, margin: '0 0 10px' }}>
                💡 Pro Tip from Our Team
              </h4>
              <p style={{ color: '#94A3B8', fontSize: 14, lineHeight: 1.75, margin: 0 }}>
                Apply for your passport at least <strong style={{ color: '#E8C97A' }}>3–6 months</strong> before your intended travel date to allow sufficient time for processing, especially during peak Hajj and Umrah seasons when immigration offices are busiest.
              </p>
            </div>

            <button
              className="btn btn-gold"
              style={{ width: '100%', padding: '16px', borderRadius: 12, fontSize: 16 }}
              onClick={() => { setPage('contact'); window.scrollTo(0, 0) }}
            >
              Get Passport Assistance
            </button>
          </div>
        </div>
      </Section>
    </main>
  )
}
