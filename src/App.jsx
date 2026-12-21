import { useState } from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SculpturesSection from './components/SculpturesSection'
import CraftsmanshipSection from './components/CraftsmanshipSection'
import GallerySection from './components/GallerySection'
import ContactSection from './components/ContactSection'
import Footer from './components/Footer'

export default function App() {
  const [inquiry, setInquiry] = useState({ deity: '', seq: 0 })

  const handleInquire = (deity) => {
    setInquiry((prev) => ({ deity, seq: prev.seq + 1 }))
  }

  return (
    <div className="pc-app">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <SculpturesSection onInquire={handleInquire} />
        <CraftsmanshipSection />
        <GallerySection />
        <ContactSection key={inquiry.seq} prefilledDeity={inquiry.deity} />
      </main>
      <Footer />
    </div>
  )
}
