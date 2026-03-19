import { useState } from 'react'
import { SITE } from '../constants'
import { PageBanner, SectionHeader, Section } from '../components/common/SectionHeader'
import { IcPhone, IcMail, IcMapPin, IcClock, IcWA } from '../components/common/Icons'

const SERVICES = [
  'Hajj Package',
  'Umrah Package (Economy)',
  'Umrah Package (Standard)',
  'Umrah Package (VIP)',
  'Holiday Package',
  'Visa Assistance',
  'Passport Service',
  'Hotel Booking',
  'General Enquiry',
]

const CONTACT_ITEMS = [
  { icon: IcPhone,  label: 'Call / WhatsApp', value: SITE.phone, href: `tel:${SITE.phone}` },
  { icon: IcMail,   label: 'Email Us',        value: SITE.email, href: `mailto:${SITE.email}` },
  { icon: IcMapPin, label: 'Location',        value: 'Sri Lanka · Nationwide Service', href: null },
  { icon: IcClock,  label: 'Office Hours',    value: 'Monday – Saturday, 8 am – 8 pm', href: null },
]

export default function ContactPage() {
  const [form, setForm] = useState({
    firstName: '', lastName: '',
    phone: '', email: '',
    service: '', message: '',
  })
  const [sent, setSent] = useState(false)

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setForm({ firstName: '', lastName: '', phone: '', email: '', service: '', message: '' })
    setTimeout(() => setSent(false), 6000)
  }

  return (
    <main className="page-enter" style={{ paddingTop: 72 }}>
      <PageBanner
        title="Contact Us"
        sub="We're here to guide you on your sacred journey"
        img="https://images.unsplash.com/photo-1519058082700-08a0b56da9b4?w=1600&q=80"
      />

      <Section bg="#0A1628">
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64 }}
          className="grid-2-1"
        >
          {/* ── Left ── */}
          <div>
            <SectionHeader
              badge="Get In Touch"
              title="We'd Love to Hear from You"
              center={false}
            />

            {/* Contact info */}
            <div style={{ marginBottom: 36 }}>
              {CONTACT_ITEMS.map(({ icon: Icon, label, value, href }) => (
                <div
                  key={label}
                  style={{ display: 'flex', gap: 18, marginBottom: 26, alignItems: 'flex-start' }}
                >
                  <div
                    style={{
                      color: '#C9A84C',
                      background: 'rgba(27,58,107,0.55)',
                      border: '1px solid rgba(201,168,76,0.15)',
                      borderRadius: 12,
                      width: 52, height: 52,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={20} />
                  </div>
                  <div>
                    <div
                      style={{
                        color: '#C9A84C',
                        fontSize: 11,
                        letterSpacing: '1.5px',
                        textTransform: 'uppercase',
                        fontWeight: 600,
                        marginBottom: 5,
                      }}
                    >
                      {label}
                    </div>
                    {href ? (
                      <a
                        href={href}
                        style={{ color: '#CBD5E1', fontSize: 16, textDecoration: 'none', transition: 'color 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.color = '#C9A84C'}
                        onMouseLeave={e => e.currentTarget.style.color = '#CBD5E1'}
                      >
                        {value}
                      </a>
                    ) : (
                      <div style={{ color: '#CBD5E1', fontSize: 16 }}>{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WA button */}
            <a
              href={`https://wa.me/${SITE.wa}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-gold"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '14px 28px',
                borderRadius: 10,
                fontSize: 16,
                textDecoration: 'none',
                marginBottom: 36,
              }}
            >
              <IcWA size={20} />
              Chat on WhatsApp
            </a>

            {/* Map */}
            <div
              style={{
                borderRadius: 14,
                overflow: 'hidden',
                border: '1px solid rgba(201,168,76,0.18)',
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d253848.8168906849!2d79.77749309999999!3d7.8731096!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2593cf65a1e9d%3A0xe13da4b400e2d38c!2sSri%20Lanka!5e0!3m2!1sen!2sus!4v1680000000000!5m2!1sen!2sus"
                width="100%"
                height="260"
                style={{ border: 0, display: 'block', filter: 'invert(.85) hue-rotate(180deg)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Asja Travels Location"
              />
            </div>
          </div>

          {/* ── Right: form ── */}
          <div
            style={{
              background: 'rgba(10,22,40,0.75)',
              borderRadius: 22,
              padding: '44px 40px',
              border: '1px solid rgba(201,168,76,0.13)',
            }}
          >
            <h3 className="font-display" style={{ fontSize: 30, color: '#fff', margin: '0 0 6px' }}>
              Send Us a Message
            </h3>
            <p style={{ color: '#4A5568', fontSize: 14, margin: '0 0 30px' }}>
              We'll respond within 24 hours, InshaAllah.
            </p>

            {/* Success message */}
            {sent && (
              <div
                style={{
                  background: 'rgba(201,168,76,0.1)',
                  border: '1px solid rgba(201,168,76,0.45)',
                  borderRadius: 10,
                  padding: '16px 20px',
                  marginBottom: 24,
                  color: '#C9A84C',
                  fontWeight: 600,
                  fontSize: 15,
                }}
              >
                ✦ JazakAllahu Khairan! Your message has been received. We'll be in touch soon, InshaAllah.
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Name row */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ color: '#94A3B8', fontSize: 13, display: 'block', marginBottom: 6 }}>
                    First Name
                  </label>
                  <input
                    type="text"
                    className="form-field"
                    value={form.firstName}
                    onChange={set('firstName')}
                    placeholder="Ahmad"
                    required
                  />
                </div>
                <div>
                  <label style={{ color: '#94A3B8', fontSize: 13, display: 'block', marginBottom: 6 }}>
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="form-field"
                    value={form.lastName}
                    onChange={set('lastName')}
                    placeholder="Mohamed"
                    required
                  />
                </div>
              </div>

              {/* Phone + Email */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16, marginBottom: 16 }}>
                <div>
                  <label style={{ color: '#94A3B8', fontSize: 13, display: 'block', marginBottom: 6 }}>
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    className="form-field"
                    value={form.phone}
                    onChange={set('phone')}
                    placeholder="+94 77 ..."
                    required
                  />
                </div>
                <div>
                  <label style={{ color: '#94A3B8', fontSize: 13, display: 'block', marginBottom: 6 }}>
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="form-field"
                    value={form.email}
                    onChange={set('email')}
                    placeholder="you@example.com"
                    required
                  />
                </div>
              </div>

              {/* Service */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ color: '#94A3B8', fontSize: 13, display: 'block', marginBottom: 6 }}>
                  Service Required
                </label>
                <select
                  className="form-field"
                  value={form.service}
                  onChange={set('service')}
                >
                  <option value="">Select a Service</option>
                  {SERVICES.map(s => <option key={s}>{s}</option>)}
                </select>
              </div>

              {/* Message */}
              <div style={{ marginBottom: 28 }}>
                <label style={{ color: '#94A3B8', fontSize: 13, display: 'block', marginBottom: 6 }}>
                  Your Message
                </label>
                <textarea
                  className="form-field"
                  rows={5}
                  value={form.message}
                  onChange={set('message')}
                  placeholder="Tell us about your travel plans, group size, preferred dates…"
                  style={{ resize: 'vertical' }}
                />
              </div>

              <button
                type="submit"
                className="btn btn-gold"
                style={{ width: '100%', padding: '17px', borderRadius: 12, fontSize: 16 }}
              >
                Send Message ✦
              </button>

              <p style={{ color: '#1E2D3D', fontSize: 12, textAlign: 'center', marginTop: 14 }}>
                Or reach us directly at{' '}
                <a href={`tel:${SITE.phone}`} style={{ color: '#C9A84C', textDecoration: 'none' }}>
                  {SITE.phone}
                </a>
              </p>
            </form>
          </div>
        </div>
      </Section>
    </main>
  )
}
