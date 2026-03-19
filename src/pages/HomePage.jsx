/* src/pages/HomePage.jsx */
import HeroSlider from '../components/home/HeroSlider'
import ServicesSection from '../components/home/ServicesSection'
import { PackagesSection, WhyChooseUs, Testimonials, ContactSection, CTABanner } from '../components/home/HomeSections'

export default function HomePage({ setPage }) {
  return (
    <main>
      <HeroSlider setPage={setPage} />
      <ServicesSection setPage={setPage} />
      <PackagesSection setPage={setPage} />
      <WhyChooseUs />
      <Testimonials />
      <ContactSection setPage={setPage} />
      <CTABanner setPage={setPage} />
    </main>
  )
}
