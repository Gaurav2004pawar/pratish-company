import { useEffect, useState } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { motion, useScroll } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppButton from './components/WhatsAppButton.jsx'
import { getServiceMessage, WHATSAPP_COORDINATORS } from './utils/whatsapp.js'
import Home from './pages/Home.jsx'
import Services from './pages/Services.jsx'
import Pricing from './pages/Pricing.jsx'
import Portfolio from './pages/Portfolio.jsx'
import About from './pages/About.jsx'
import Contact from './pages/Contact.jsx'
import './App.css'

export default function App() {
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('sph-theme') === 'dark')
  const location = useLocation()
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'
    localStorage.setItem('sph-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [location.pathname])

  return (
    <div className="app-shell">
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
      <Navbar darkMode={darkMode} onToggleTheme={() => setDarkMode((current) => !current)} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="*" element={<Home />} />
      </Routes>
      <Footer />
      <WhatsAppButton message={getServiceMessage('Student Project Hub')} number={WHATSAPP_COORDINATORS.male.number} />
    </div>
  )
}
