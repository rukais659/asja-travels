/* ─── ServicesPage ───────────────────────────────────── */
import { PageBanner, SectionHeader, Section } from '../components/common/SectionHeader'
import { ICON_MAP } from '../components/common/Icons'
import { HOME_SERVICES } from '../constants/data'

export function ServicesPage({ setPage }) {
  return (
    <main className="page-enter" style={{ paddingTop:72 }}>
      <PageBanner title="Our Services" sub="End-to-end Islamic travel services with sincerity and excellence" img="https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=1600&q=80" />
      <Section bg="#0A1628">
        <SectionHeader badge="What We Offer" title="Comprehensive Travel Services" sub="From the moment you decide to travel until you return safely home — we handle everything." />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(340px,1fr))', gap:28 }}>
          {HOME_SERVICES.map((s) => {
            const IconComp = ICON_MAP[s.icon]
            return (
              <div key={s.title} className="card-pkg" style={{ display:'flex', flexDirection:'column' }}>
                <div style={{ height:180, backgroundImage:`url(https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=600&q=80)`, backgroundSize:'cover', backgroundPosition:'center', position:'relative' }}>
                  <div style={{ position:'absolute', inset:0, background:'rgba(5,14,29,0.55)' }}/>
                  <div style={{ position:'absolute', bottom:16, left:20, color:'#C9A84C' }}>{IconComp && <IconComp />}</div>
                </div>
                <div style={{ padding:28, flex:1, display:'flex', flexDirection:'column' }}>
                  <h3 className="font-display" style={{ fontSize:24, color:'#fff', margin:'0 0 12px' }}>{s.title}</h3>
                  <p style={{ color:'#64748B', fontSize:14, lineHeight:1.75, margin:'0 0 20px', flex:1 }}>{s.desc}</p>
                  <button className="btn btn-outline" style={{ padding:'10px 22px', borderRadius:8, fontSize:14, alignSelf:'flex-start' }} onClick={() => { setPage(s.page); window.scrollTo(0,0) }}>
                    Learn More
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </Section>
    </main>
  )
}

/* ─── HajjPage ───────────────────────────────────────── */
export function HajjPage({ setPage }) {
  const features = [
    'Group Hajj with religious guidance from an experienced Moulavi',
    'Return air tickets (Economy or Business class options)',
    '4-star or 5-star accommodations near Masjid Al-Haram',
    'Arafat, Mina, and Muzdalifah full arrangements',
    'Local transportation via air-conditioned buses',
    'Pre-Hajj training & spiritual sessions in Sri Lanka',
    'Meals included throughout the journey',
    'Medical support and emergency assistance',
    'Ziyarat tours in Makkah and Madinah',
    'Tamil-language guidance throughout',
  ]
  const guarantees = [
    'Visa processing handled entirely by us',
    'No hidden fees or surprise costs',
    'Pre-departure briefing sessions',
    'Dedicated Tamil-speaking group leader',
    '24/7 on-ground support in Saudi Arabia',
    'Post-Hajj follow-up and support',
  ]
  return (
    <main className="page-enter" style={{ paddingTop:72 }}>
      <PageBanner title="Hajj Package" sub="Perform the Fifth Pillar of Islam with complete peace of mind" img="https://images.unsplash.com/photo-1566018914723-26da88d31de7?w=1600&q=80" />
      <Section bg="#0A1628">
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:64 }} className="grid-2-1">
          <div>
            <SectionHeader badge="2025 Hajj" title="Complete Hajj Package" center={false} />
            <p style={{ color:'#64748B', fontSize:15, lineHeight:1.88, marginBottom:28 }}>
              Our Hajj package is designed to give you the most spiritually enriching experience, led by Alhajj TR Nowfar Ameen — our resident Moulavi and experienced Hajj guide with over 15 years of Hajj guidance.
            </p>
            {features.map((f,i) => (
              <div key={i} style={{ display:'flex', gap:12, marginBottom:12 }}>
                <svg width={16} height={16} fill="none" stroke="#C9A84C" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24" style={{ flexShrink:0, marginTop:2 }}><polyline points="20 6 9 17 4 12"/></svg>
                <span style={{ color:'#CBD5E1', fontSize:15 }}>{f}</span>
              </div>
            ))}
            <div style={{ marginTop:32, padding:'20px 24px', background:'rgba(27,58,107,0.3)', border:'1px solid rgba(201,168,76,0.22)', borderRadius:12 }}>
              <div style={{ color:'#C9A84C', fontWeight:600, marginBottom:4 }}>⏱ Duration: Approx. 20–25 Days</div>
              <p style={{ color:'#4A5568', fontSize:14, margin:0 }}>Contact us for current year's Hajj registration and pricing.</p>
            </div>
          </div>
          <div>
            <div style={{ borderRadius:18, overflow:'hidden', marginBottom:24, boxShadow:'0 0 60px rgba(0,0,0,0.4)' }}>
              <img src="https://images.unsplash.com/photo-1564769625905-50e93615e769?w=800&q=80" alt="Hajj" style={{ width:'100%', height:300, objectFit:'cover', display:'block' }}/>
            </div>
            <div style={{ background:'rgba(22,43,80,0.6)', border:'1px solid rgba(201,168,76,0.18)', borderRadius:16, padding:32 }}>
              <h4 className="font-display" style={{ fontSize:22, color:'#fff', margin:'0 0 20px' }}>Our Hajj Guarantee</h4>
              {guarantees.map((g,i) => (
                <div key={i} style={{ display:'flex', gap:10, marginBottom:12 }}>
                  <span style={{ color:'#C9A84C', fontWeight:800 }}>✦</span>
                  <span style={{ color:'#64748B', fontSize:14 }}>{g}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div style={{ textAlign:'center', marginTop:56, padding:48, background:'linear-gradient(135deg,rgba(22,43,80,0.7),rgba(27,58,107,0.35))', borderRadius:20, border:'1px solid rgba(201,168,76,0.18)' }}>
          <h3 className="font-display" style={{ fontSize:32, color:'#fff', margin:'0 0 14px' }}>Register for Hajj 2025</h3>
          <p style={{ color:'#4A5568', fontSize:16, margin:'0 0 28px' }}>Limited seats available. Contact us now to secure your place.</p>
          <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
            <button className="btn btn-gold" style={{ padding:'16px 40px', borderRadius:10, fontSize:16 }} onClick={() => { setPage('contact'); window.scrollTo(0,0) }}>Register Now</button>
            <a href={`https://wa.me/94777729354?text=I'm%20interested%20in%20the%20Hajj%20Package`} target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding:'16px 32px', borderRadius:10, fontSize:16, textDecoration:'none', display:'inline-block' }}>WhatsApp Us</a>
          </div>
        </div>
      </Section>
    </main>
  )
}

/* ─── UmrahPage ──────────────────────────────────────── */
import { UMRAH_TIERS } from '../constants/data'

export function UmrahPage({ setPage }) {
  return (
    <main className="page-enter" style={{ paddingTop:72 }}>
      <PageBanner title="Umrah Package" sub="Available all year · Flexible options for families, individuals & groups" img="https://images.unsplash.com/photo-1538805060514-97d9cc172c91?w=1600&q=80" />
      <Section bg="#0A1628">
        <SectionHeader badge="Available All Year" title="Choose Your Umrah Package" sub="Perfect for families, individuals, and groups seeking a spiritually fulfilling journey with flexible options." />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:28, marginBottom:56 }}>
          {UMRAH_TIERS.map((t) => (
            <div key={t.title} className="card-pkg" style={{ padding:36, border:`1px solid ${t.popular ? 'rgba(201,168,76,0.45)' : 'rgba(255,255,255,0.06)'}`, position:'relative', overflow:'hidden' }}>
              {t.popular && <div className="ribbon">Most Popular</div>}
              <div style={{ fontSize:11, color:'#C9A84C', letterSpacing:'2px', textTransform:'uppercase', fontWeight:600, marginBottom:8 }}>Umrah Package</div>
              <h3 className="font-display" style={{ fontSize:32, color:'#fff', margin:'0 0 24px' }}>{t.title}</h3>
              {t.features.map((f,i) => (
                <div key={i} style={{ display:'flex', gap:10, marginBottom:12 }}>
                  <span style={{ color:'#C9A84C' }}>✦</span>
                  <span style={{ color:'#94A3B8', fontSize:14 }}>{f}</span>
                </div>
              ))}
              <button className={`btn ${t.popular ? 'btn-gold' : 'btn-outline'}`} style={{ width:'100%', padding:'14px', borderRadius:10, fontSize:15, marginTop:24 }} onClick={() => { setPage('contact'); window.scrollTo(0,0) }}>
                Enquire Now
              </button>
            </div>
          ))}
        </div>
        <div style={{ background:'rgba(22,43,80,0.5)', border:'1px solid rgba(201,168,76,0.12)', borderRadius:16, padding:36 }}>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(160px,1fr))', gap:24 }}>
            {[['Duration','10 to 14 Days'],['Availability','All Year Round'],['Group Size','Flexible'],['Language','Tamil & Sinhala']].map(([k,v]) => (
              <div key={k} style={{ textAlign:'center' }}>
                <div style={{ color:'#4A5568', fontSize:12, letterSpacing:'1px', marginBottom:8 }}>{k}</div>
                <div className="font-display" style={{ fontSize:22, color:'#C9A84C', fontWeight:600 }}>{v}</div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </main>
  )
}

/* ─── HolidayPage ────────────────────────────────────── */
import { DESTINATIONS } from '../constants/data'

export function HolidayPage({ setPage }) {
  return (
    <main className="page-enter" style={{ paddingTop:72 }}>
      <PageBanner title="Holiday Packages" sub="Islamic-friendly travel experiences to destinations worldwide" img="https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=1600&q=80" />
      <Section bg="#0A1628">
        <SectionHeader badge="Explore the World" title="Islamic Holiday Destinations" sub="Experience the beauty of the world while staying true to your values. All packages are tailored for Muslim travelers." />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:28, marginBottom:56 }}>
          {DESTINATIONS.map((d) => (
            <div key={d.name} className="card-pkg">
              <div style={{ height:220, backgroundImage:`url(${d.img})`, backgroundSize:'cover', backgroundPosition:'center', position:'relative' }}>
                <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(10,22,40,0.9) 0%,transparent 60%)' }}/>
                <h3 className="font-display" style={{ position:'absolute', bottom:16, left:20, fontSize:28, color:'#fff', margin:0 }}>{d.name}</h3>
              </div>
              <div style={{ padding:28 }}>
                {d.highlights.map((h,i) => (
                  <div key={i} style={{ display:'flex', gap:10, marginBottom:10 }}>
                    <span style={{ color:'#C9A84C' }}>✦</span>
                    <span style={{ color:'#94A3B8', fontSize:14 }}>{h}</span>
                  </div>
                ))}
                <button className="btn btn-gold" style={{ width:'100%', padding:'12px', borderRadius:10, fontSize:14, marginTop:16 }} onClick={() => { setPage('contact'); window.scrollTo(0,0) }}>
                  Enquire Now
                </button>
              </div>
            </div>
          ))}
        </div>
        <div style={{ background:'linear-gradient(135deg,rgba(22,43,80,0.7),rgba(27,58,107,0.35))', border:'1px solid rgba(201,168,76,0.18)', borderRadius:20, padding:48, textAlign:'center' }}>
          <h3 className="font-display" style={{ fontSize:32, color:'#fff', margin:'0 0 16px' }}>Custom Holiday Package</h3>
          <p style={{ color:'#4A5568', fontSize:16, maxWidth:600, margin:'0 auto 28px' }}>
            Don't see your dream destination? We create fully custom halal-friendly holiday packages tailored to your preferences, budget and travel dates.
          </p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:12, justifyContent:'center', marginBottom:32 }}>
            {['7 to 14 Days','4★/5★ Hotels','Halal-Friendly','Custom Dates'].map(f => (
              <div key={f} style={{ background:'rgba(201,168,76,0.09)', border:'1px solid rgba(201,168,76,0.2)', borderRadius:10, padding:'10px 20px', color:'#C9A84C', fontSize:13, fontWeight:600 }}>{f}</div>
            ))}
          </div>
          <button className="btn btn-gold" style={{ padding:'16px 40px', borderRadius:10, fontSize:16 }} onClick={() => { setPage('contact'); window.scrollTo(0,0) }}>
            Request Custom Package
          </button>
        </div>
      </Section>
    </main>
  )
}
