import { HOME_SERVICES } from '../../constants/data'
import { ICON_MAP } from '../common/Icons'
import { SectionHeader, Section } from '../common/SectionHeader'

export default function ServicesSection({ setPage }) {
  return (
    <Section bg="#050E1D" className="geo-pattern">
      <SectionHeader
        badge="What We Offer"
        title="Our Premium Services"
        sub="Comprehensive Islamic travel services tailored to meet your every spiritual and practical need."
      />

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
          gap: 24,
          marginBottom: 44,
        }}
      >
        {HOME_SERVICES.map((s) => {
          const IconComp = ICON_MAP[s.icon]
          return (
            <div key={s.title} className="card-service" style={{ padding: 32 }}>
              <div
                style={{
                  color: '#C9A84C',
                  background: 'rgba(27,58,107,0.55)',
                  border: '1px solid rgba(201,168,76,0.15)',
                  borderRadius: 12,
                  width: 60, height: 60,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  marginBottom: 22,
                }}
              >
                {IconComp && <IconComp />}
              </div>
              <h3
                className="font-display"
                style={{ fontSize: 22, fontWeight: 600, color: '#fff', margin: '0 0 10px' }}
              >
                {s.title}
              </h3>
              <p style={{ color: '#64748B', fontSize: 14, lineHeight: 1.75, margin: 0 }}>
                {s.desc}
              </p>
            </div>
          )
        })}
      </div>

      <div style={{ textAlign: 'center' }}>
        <button
          className="btn btn-outline"
          style={{ padding: '14px 38px', borderRadius: 10, fontSize: 15 }}
          onClick={() => { setPage('services'); window.scrollTo(0,0) }}
        >
          View All Services
        </button>
      </div>
    </Section>
  )
}
