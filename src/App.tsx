import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import Stats from './components/Stats'
import HowItWorks from './components/HowItWorks'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen">
      {/* Ambient background effects */}
      <div className="ambient-bg" />
      <div className="noise-overlay" />

      {/* Content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        {/* <LogoCloud /> */}
        <Features />
        <Stats />
        <HowItWorks />
        <Testimonials />
        <CTA />
        <Footer />
      </div>
    </div>
  )
}
