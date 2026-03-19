import { useState } from 'react'
import { PACKAGES, WHY_REASONS, TESTIMONIALS } from '../../constants/data'
import { SITE } from '../../constants'
import { ICON_MAP, IcCheck, IcStar, IcPhone, IcMail, IcMapPin, IcClock } from '../common/Icons'
import { SectionHeader, Section, CheckRow } from '../common/SectionHeader'

/* ─── Packages ──────────────────────────────────────── */
export function PackagesSection({ setPage }) {
  const nav = (p) => { setPage(p); window.scrollTo(0,0) }
  return (
    <Section bg="#0A1628">
      <SectionHeader
        badge="Sacred Journeys"
        title="Our Travel Packages"
        sub="Carefully crafted packages for every pilgrim — from first-time Umrah to the blessed journey of Hajj."
      />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:28, marginBottom:44 }}>
        {PACKAGES.map((p) => (
          <div key={p.title} className="card-pkg">
            <div style={{ height:220, backgroundImage:`url(${p.img})`, backgroundSize:'cover', backgroundPosition:'center', position:'relative' }}>
              <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(10,22,40,0.92) 0%,transparent 60%)' }}/>
              <div className="ribbon">{p.badge}</div>
              <div style={{ position:'absolute', bottom:16, left:20 }}>
                <span style={{ background:'rgba(201,168,76,0.18)', border:'1px solid rgba(201,168,76,0.4)', padding:'4px 12px', borderRadius:20, color:'#C9A84C', fontSize:12, fontWeight:600 }}>{p.tag}</span>
              </div>
            </div>
            <div style={{ padding:28 }}>
              <h3 className="font-display" style={{ fontSize:24, fontWeight:700, color:'#fff', margin:'0 0 10px' }}>{p.title}</h3>
              <p style={{ color:'#64748B', fontSize:14, lineHeight:1.75, margin:'0 0 20px' }}>{p.desc}</p>
              {p.features.map((f,i) => <CheckRow key={i} text={f} />)}
              <button className="btn btn-gold" style={{ width:'100%', padding:'14px', borderRadius:10, fontSize:15, marginTop:20 }} onClick={() => nav(p.page)}>
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign:'center' }}>
        <button className="btn btn-outline" style={{ padding:'14px 38px', borderRadius:10, fontSize:15 }} onClick={() => nav('contact')}>
          Request a Custom Package
        </button>
      </div>
    </Section>
  )
}

/* ─── Why Choose Us ──────────────────────────────────── */
export function WhyChooseUs() {
  return (
    <Section bg="#050E1D" className="geo-pattern">
      <SectionHeader
        badge="Why Asja Travels"
        title="Trusted by Thousands of Pilgrims"
        sub="Your sacred journey deserves sincerity, experience, and excellence. Here's why hundreds of pilgrims trust us year after year."
      />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(300px,1fr))', gap:24 }}>
        {WHY_REASONS.map((r) => {
          const IconComp = ICON_MAP[r.icon]
          return (
            <div key={r.title} className="card-why" style={{ display:'flex', gap:20, padding:28 }}>
              <div style={{ color:'#C9A84C', background:'rgba(27,58,107,0.5)', border:'1px solid rgba(201,168,76,0.15)', borderRadius:12, width:56, height:56, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                {IconComp && <IconComp />}
              </div>
              <div>
                <h4 style={{ color:'#fff', fontSize:16, fontWeight:600, margin:'0 0 8px' }}>{r.title}</h4>
                <p style={{ color:'#4A5568', fontSize:14, lineHeight:1.75, margin:0 }}>{r.desc}</p>
              </div>
            </div>
          )
        })}
      </div>
    </Section>
  )
}

/* ─── Testimonials ───────────────────────────────────── */
export function Testimonials() {
  return (
    <Section bg="#0A1628">
      <SectionHeader
        badge="Testimonials"
        title="What Our Pilgrims Say"
        sub="Alhamdulillah — hundreds of satisfied Hajjis and Umrah pilgrims recommend us to family and friends."
      />
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:24 }}>
        {TESTIMONIALS.map((t,i) => (
          <div key={i} className="card-testi" style={{ padding:28 }}>
            <div className="font-display" style={{ fontSize:52, color:'#C9A84C', lineHeight:1, marginBottom:4, opacity:0.45 }}>"</div>
            <p style={{ color:'#94A3B8', fontSize:15, lineHeight:1.78, margin:'0 0 20px', fontStyle:'italic' }}>{t.text}</p>
            <div style={{ display:'flex', gap:3, marginBottom:12 }}>
              {Array(t.rating).fill(0).map((_,j) => <IcStar key={j} />)}
            </div>
            <div style={{ color:'#fff', fontWeight:600, fontSize:15 }}>{t.name}</div>
            <div style={{ color:'#C9A84C', fontSize:13 }}>{t.city}</div>
          </div>
        ))}
      </div>
    </Section>
  )
}

/* ─── Contact Section (home) ─────────────────────────── */
export function ContactSection({ setPage }) {
  const [form, setForm] = useState({ name:'', phone:'', email:'', subject:'', message:'' })
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))
  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 4000)
  }

  return (
    <Section bg="#050E1D" className="geo-pattern">
      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'start' }} className="grid-2-1">

        {/* Left info */}
        <div>
          <SectionHeader badge="Get In Touch" title="Plan Your Sacred Journey" sub="We're here to guide you every step of the way. Contact us for a free consultation." center={false} />
          {[
            [<IcPhone size={18}/>, 'Call Us',    SITE.phone, `tel:${SITE.phone}`],
            [<IcMail  size={18}/>, 'Email Us',   SITE.email, `mailto:${SITE.email}`],
            [<IcMapPin size={18}/>, 'Find Us',   'Sri Lanka · Available Nationwide', null],
          ].map(([icon, label, val, href], i) => (
            <div key={i} style={{ display:'flex', gap:16, marginBottom:24 }}>
              <div style={{ color:'#C9A84C', background:'rgba(27,58,107,0.5)', borderRadius:10, width:48, height:48, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>{icon}</div>
              <div>
                <div style={{ color:'#C9A84C', fontSize:11, letterSpacing:'1.5px', textTransform:'uppercase', fontWeight:600, marginBottom:4 }}>{label}</div>
                {href ? <a href={href} style={{ color:'#CBD5E1', fontSize:15, textDecoration:'none' }}>{val}</a> : <div style={{ color:'#CBD5E1', fontSize:15 }}>{val}</div>}
              </div>
            </div>
          ))}
          {/* Map */}
          <div style={{ borderRadius:14, overflow:'hidden', border:'1px solid rgba(201,168,76,0.18)' }}>
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253848.8168906849!2d79.77749309999999!3d7.8731096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593cf65a1e9d%3A0xe13da4b400e2d38c!2sSri%20Lanka!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
              width="100%" height="220" style={{ border:0, display:'block', filter:'invert(.85) hue-rotate(180deg)' }}
              allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Location" />
          </div>
        </div>

        {/* Right form */}
        <div style={{ background:'rgba(10,22,40,0.7)', borderRadius:20, padding:40, border:'1px solid rgba(201,168,76,0.14)' }}>
          <h3 className="font-display" style={{ fontSize:28, color:'#fff', margin:'0 0 6px' }}>Send Us a Message</h3>
          <p style={{ color:'#4A5568', fontSize:14, margin:'0 0 28px' }}>We'll respond within 24 hours, InshaAllah.</p>
          {sent && (
            <div style={{ background:'rgba(201,168,76,0.12)', border:'1px solid rgba(201,168,76,0.4)', borderRadius:10, padding:'14px 20px', marginBottom:20, color:'#C9A84C', fontWeight:600 }}>
              JazakAllahu Khairan! We'll be in touch soon.
            </div>
          )}
          <form onSubmit={handleSubmit}>
            {[['Full Name','name','text'],['Phone Number','phone','tel'],['Email Address','email','email']].map(([label,key,type]) => (
              <div key={key} style={{ marginBottom:16 }}>
                <label style={{ color:'#94A3B8', fontSize:13, display:'block', marginBottom:6 }}>{label}</label>
                <input type={type} className="form-field" value={form[key]} onChange={set(key)} required />
              </div>
            ))}
            <div style={{ marginBottom:16 }}>
              <label style={{ color:'#94A3B8', fontSize:13, display:'block', marginBottom:6 }}>Subject</label>
              <select className="form-field" value={form.subject} onChange={set('subject')}>
                <option value="">Select Package Type</option>
                {['Hajj Package','Umrah Package','Holiday Package','Visa Assistance','Other'].map(o => <option key={o}>{o}</option>)}
              </select>
            </div>
            <div style={{ marginBottom:24 }}>
              <label style={{ color:'#94A3B8', fontSize:13, display:'block', marginBottom:6 }}>Message</label>
              <textarea className="form-field" rows={4} value={form.message} onChange={set('message')} placeholder="Tell us about your travel plans..." style={{ resize:'vertical' }} />
            </div>
            <button type="submit" className="btn btn-gold" style={{ width:'100%', padding:'16px', borderRadius:10, fontSize:16 }}>
              Send Message ✦
            </button>
          </form>
        </div>
      </div>
    </Section>
  )
}

/* ─── CTA Banner ─────────────────────────────────────── */
export function CTABanner({ setPage }) {
  return (
    <section style={{ background:'linear-gradient(135deg,#0A1628,#112240)', padding:'72px 0', borderTop:'1px solid rgba(201,168,76,0.15)' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 24px', textAlign:'center' }}>
        <h2 className="font-display" style={{ fontSize:'clamp(28px,4vw,50px)', color:'#fff', margin:'0 0 16px' }}>
          Plan an Unforgettable Experience with Us!
        </h2>
        <p style={{ color:'rgba(255,255,255,0.65)', fontSize:17, margin:'0 0 36px' }}>
          We can help you fit your stay and experience within your allotted budget.
        </p>
        <div style={{ display:'flex', gap:16, justifyContent:'center', flexWrap:'wrap' }}>
          <button className="btn btn-gold" style={{ padding:'16px 40px', borderRadius:10, fontSize:16 }} onClick={() => { setPage('contact'); window.scrollTo(0,0) }}>
            Book Your Journey Now
          </button>
          <a href={`tel:${SITE.phone}`} className="btn btn-ghost" style={{ padding:'16px 32px', borderRadius:10, fontSize:16, textDecoration:'none', display:'inline-flex', alignItems:'center', gap:8 }}>
            <IcPhone size={18} /> {SITE.phone}
          </a>
        </div>
      </div>
    </section>
  )
}
