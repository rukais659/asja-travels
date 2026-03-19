import { SITE } from '../../constants'
import { IcPhone, IcMail, IcMapPin, IcChevR } from './Icons'

const QUICK_LINKS  = [['home','Home'],['about','About Us'],['services','Services'],['contact','Contact Us'],['hotels','Hotels']]
const PKG_LINKS    = [['hajj','Hajj Package'],['umrah','Umrah Package'],['holiday','Holiday Package']]
const GUIDE_LINKS  = [['visa','Visa Guide'],['passport','Passport Guide']]

export default function Footer({ setPage }) {
  const nav = (p) => { setPage(p); window.scrollTo(0, 0) }

  const LinkItem = ({ page, label }) => (
    <div
      onClick={() => nav(page)}
      style={{
        color: '#64748B', fontSize: 14, marginBottom: 10,
        cursor: 'pointer', transition: 'color 0.2s',
        display: 'flex', alignItems: 'center', gap: 6,
      }}
      onMouseEnter={e => e.currentTarget.style.color = '#C9A84C'}
      onMouseLeave={e => e.currentTarget.style.color = '#64748B'}
    >
      <IcChevR size={14} /> {label}
    </div>
  )

  return (
    <footer style={{ background: '#030A14', borderTop: '1px solid rgba(201,168,76,0.12)', padding: '64px 0 0' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 48, marginBottom: 48 }}>

          {/* Brand col */}
          <div>
            <div className="font-display" style={{ fontSize: 22, fontWeight: 700, color: '#fff', marginBottom: 6 }}>
              Asja Travels &amp; Tours
            </div>
            <div style={{ fontSize: 10, color: '#C9A84C', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: 20 }}>
              (Pvt) Ltd · Est. {SITE.founded}
            </div>
            <p style={{ color: '#4A5568', fontSize: 14, lineHeight: 1.8, margin: '0 0 24px' }}>
              Serving the Ummah with sincerity, care, and excellence. Your trusted partner for Hajj, Umrah &amp; Islamic travel since 2007.
            </p>
            {/* Social icons */}
            <div style={{ display: 'flex', gap: 10 }}>
              <a
                href={`https://wa.me/${SITE.wa}`}
                target="_blank" rel="noreferrer"
                style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'rgba(37,211,102,0.1)',
                  border: '1px solid rgba(37,211,102,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#25D366', fontSize: 13, fontWeight: 800,
                  textDecoration: 'none', transition: 'all 0.2s',
                }}
              >
                W
              </a>
              <a
                href="#"
                style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: 'rgba(24,119,242,0.1)',
                  border: '1px solid rgba(24,119,242,0.3)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: '#1877F2', fontSize: 13, fontWeight: 800,
                  textDecoration: 'none',
                }}
              >
                f
              </a>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display" style={{ color: '#C9A84C', fontSize: 18, fontWeight: 600, marginBottom: 20 }}>
              Quick Links
            </h4>
            {QUICK_LINKS.map(([p, l]) => <LinkItem key={p} page={p} label={l} />)}
          </div>

          {/* Packages & Guide */}
          <div>
            <h4 className="font-display" style={{ color: '#C9A84C', fontSize: 18, fontWeight: 600, marginBottom: 20 }}>
              Packages
            </h4>
            {PKG_LINKS.map(([p, l]) => <LinkItem key={p} page={p} label={l} />)}
            <h4 className="font-display" style={{ color: '#C9A84C', fontSize: 18, fontWeight: 600, margin: '20px 0 16px' }}>
              Guide
            </h4>
            {GUIDE_LINKS.map(([p, l]) => <LinkItem key={p} page={p} label={l} />)}
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display" style={{ color: '#C9A84C', fontSize: 18, fontWeight: 600, marginBottom: 20 }}>
              Contact Us
            </h4>
            {[
              [<IcPhone size={16}/>, SITE.phone,  `tel:${SITE.phone}`],
              [<IcMail  size={16}/>, SITE.email,  `mailto:${SITE.email}`],
              [<IcMapPin size={16}/>, 'Sri Lanka', null],
            ].map(([icon, text, href], i) => (
              <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 14 }}>
                <span style={{ color: '#C9A84C', marginTop: 2 }}>{icon}</span>
                {href
                  ? <a href={href} style={{ color: '#4A5568', fontSize: 14, textDecoration: 'none' }}
                      onMouseEnter={e => e.currentTarget.style.color = '#C9A84C'}
                      onMouseLeave={e => e.currentTarget.style.color = '#4A5568'}>{text}</a>
                  : <span style={{ color: '#4A5568', fontSize: 14 }}>{text}</span>
                }
              </div>
            ))}
            <a
              href={`https://wa.me/${SITE.wa}`}
              target="_blank" rel="noreferrer"
              className="btn btn-gold"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 20px', borderRadius: 8, fontSize: 14, textDecoration: 'none', marginTop: 8 }}
            >
              WhatsApp Us
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(201,168,76,0.08)', padding: '24px 0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ color: '#1E2D3D', fontSize: 13, margin: 0 }}>
            © 2024 Asja Travels &amp; Tours (Pvt) Ltd. All rights reserved.
          </p>
          <p style={{ color: '#1E2D3D', fontSize: 13, margin: 0 }}>
            Founded {SITE.founded} · Sri Lanka · Islamic Travel Specialists
          </p>
        </div>
      </div>
    </footer>
  )
}
