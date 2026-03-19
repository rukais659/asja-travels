import { PageBanner, SectionHeader, Section } from '../components/common/SectionHeader'
import { STATS, SITE } from '../constants'

export default function AboutPage() {
  return (
    <main className="page-enter" style={{ paddingTop: 72 }}>
      <PageBanner
        title="About Us"
        sub="Founded in 2007 · Serving the Ummah with Sincerity"
        img="https://images.unsplash.com/photo-1564769625905-50e93615e769?w=1920&q=80"
      />

      <Section bg="#0A1628">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'center' }} className="grid-2-1">
          <div>
            <SectionHeader badge="Our Story" title="A Legacy of Sacred Service" center={false} />
            <p style={{ color:'#64748B', fontSize:15, lineHeight:1.88, marginBottom:20 }}>
              Founded in 2007 by <strong style={{ color:'#C9A84C' }}>{SITE.founder}</strong>, a respected Moulavi and one of the most experienced Hajj &amp; Umrah guides in Sri Lanka, Asja Travels &amp; Tours (Pvt) Ltd has grown into a trusted name in spiritual travel.
            </p>
            <p style={{ color:'#64748B', fontSize:15, lineHeight:1.88, marginBottom:20 }}>
              With deep Islamic knowledge and a passion for serving the Ummah, our founder has personally guided countless pilgrims through their sacred journeys to Makkah and Madinah. For over 15 years, we've been dedicated to offering well-organized, spiritually fulfilling, and hassle-free Hajj &amp; Umrah packages — combining modern comfort with traditional values.
            </p>
            <p style={{ color:'#64748B', fontSize:15, lineHeight:1.88, margin:0 }}>
              At Asja Travels &amp; Tours, our mission is clear:{' '}
              <em style={{ color:'#E8C97A' }}>To serve the guests of Allah (SWT) with sincerity, care, and excellence.</em>{' '}
              Whether you're performing your first Umrah or preparing for the journey of a lifetime — Hajj — we ensure every step is smooth, guided, and meaningful.
            </p>
          </div>

          <div>
            <div style={{ borderRadius:20, overflow:'hidden', border:'2px solid rgba(201,168,76,0.22)', boxShadow:'0 0 70px rgba(27,58,107,0.5)', marginBottom:18 }}>
              <img src="https://images.unsplash.com/photo-1538805060514-97d9cc172c91?w=800&q=80" alt="Masjid al-Haram" style={{ width:'100%', display:'block', height:380, objectFit:'cover' }} />
            </div>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:14 }}>
              {STATS.map(s => (
                <div key={s.label} style={{ background:'rgba(22,43,80,0.7)', border:'1px solid rgba(201,168,76,0.18)', borderRadius:12, padding:'20px 12px', textAlign:'center' }}>
                  <div className="font-display" style={{ fontSize:28, fontWeight:700, color:'#C9A84C' }}>{s.value}</div>
                  <div style={{ color:'#4A5568', fontSize:12, marginTop:5 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section bg="#050E1D" style={{ paddingTop:0 }}>
        <SectionHeader badge="Our Founder" title={SITE.founder} sub="Respected Moulavi · Experienced Hajj & Umrah Guide · Passionate Servant of the Ummah" />
        <div style={{ background:'linear-gradient(135deg,rgba(22,43,80,0.4),rgba(10,22,40,0.6))', border:'1px solid rgba(201,168,76,0.18)', borderRadius:20, padding:48, textAlign:'center', maxWidth:800, margin:'0 auto' }}>
          <div style={{ width:100, height:100, borderRadius:'50%', background:'linear-gradient(135deg,#1B3A6B,#234D8A)', border:'3px solid rgba(201,168,76,0.5)', margin:'0 auto 24px', display:'flex', alignItems:'center', justifyContent:'center', fontSize:38, fontWeight:800, color:'#C9A84C', fontFamily:"'Cormorant Garamond',serif" }}>
            N
          </div>
          <h3 className="font-display" style={{ fontSize:32, color:'#fff', margin:'0 0 6px' }}>{SITE.founder}</h3>
          <p style={{ color:'#C9A84C', fontWeight:600, fontSize:15, margin:'0 0 24px' }}>Founder &amp; Director · Moulavi · Senior Hajj &amp; Umrah Guide</p>
          <p style={{ color:'#4A5568', fontSize:15, lineHeight:1.88, margin:0 }}>
            A deeply respected Islamic scholar, Alhajj Nowfar Ameen has dedicated his life to serving the Ummah. His combination of scholarly knowledge and practical Hajj &amp; Umrah experience ensures that every pilgrim in his care receives not just logistical support, but genuine spiritual enrichment throughout their sacred journey.
          </p>
        </div>
      </Section>
    </main>
  )
}
