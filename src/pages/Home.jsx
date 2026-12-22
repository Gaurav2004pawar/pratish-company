import { motion } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, Clock3, IndianRupee, Layers3, MessageCircle, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import ServiceCard from '../components/ServiceCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import FAQ from '../components/FAQ.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'
import PageMeta from '../components/PageMeta.jsx'
import { services } from '../data/services.js'

const highlights = [
  { icon: Layers3, value: '20+', label: 'Total services' },
  { icon: IndianRupee, value: 'Affordable', label: 'Student-friendly pricing' },
  { icon: Clock3, value: 'Fast', label: 'Deadline-aware delivery' },
  { icon: MessageCircle, value: '1:1', label: 'Student support' },
]

const reveal = { hidden: { opacity: 0, y: 22 }, visible: { opacity: 1, y: 0 } }

export default function Home() {
  return (
    <>
      <PageMeta title="Home" description="Get thoughtful student projects, presentations, assignments and academic documents at student-friendly prices." />
      <section className="hero-section">
        <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
        <div className="container hero-grid">
          <motion.div className="hero-copy" initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
            <motion.div className="hero-badge" variants={reveal}><Sparkles size={14} /> Work &amp; a little help go a long way</motion.div>
            <motion.h1 variants={reveal}>Your Academic Work,<br /><span>Made Simple!</span></motion.h1>
            <motion.p className="hero-description" variants={reveal}>Get professional student projects, PPT presentations, black books, assignments and academic documents at affordable prices.</motion.p>
            <motion.div className="hero-actions" variants={reveal}>
              <Link to="/services" className="button button-primary">Explore services <ArrowRight size={17} /></Link>
              <WhatsAppButton label="Chat with us" className="button button-outline" />
            </motion.div>
            <motion.div className="hero-social-proof" variants={reveal}><div className="avatar-stack"><span>A</span><span>R</span><span>S</span><span>+</span></div><p><strong>Here for your next big idea.</strong><br />Personal support, from start to finish.</p></motion.div>
          </motion.div>
          <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.94, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="hero-art">
              <div className="art-glow" />
              <div className="art-paper"><div className="paper-top"><span className="paper-logo">s.</span><span>YOUR NEXT BIG THING</span></div><div className="paper-title">A project<br />worth sharing.</div><div className="paper-chart"><span /><span /><span /><span /><span /><span /><span /><span /></div><div className="paper-caption"><span>01 — RESEARCH</span><span>02 — CREATE</span><span>03 — PRESENT</span></div></div>
              <div className="floating-note note-top"><span className="note-icon"><Sparkles size={16} /></span><span><b>Ideas into impact</b><small>Your work, your way</small></span></div>
              <div className="floating-note note-bottom"><span className="note-check">✓</span><span><b>Deadline friendly</b><small>Let's plan it together</small></span></div>
              <div className="art-dots">✳</div>
            </div>
          </motion.div>
        </div>
        <div className="container hero-bottom"><span>MADE FOR YOUR ACADEMIC JOURNEY</span><a href="#why-us">SCROLL TO EXPLORE <ArrowDown size={13} /></a></div>
      </section>

      <section className="highlights-section" id="why-us"><div className="container highlights-grid">{highlights.map(({ icon: Icon, value, label }) => <div className="highlight-item" key={label}><span className="highlight-icon"><Icon size={18} /></span><div><strong>{value}</strong><span>{label}</span></div></div>)}</div></section>

      <section className="section-pad home-services"><div className="container"><div className="section-heading-row"><SectionHeading eyebrow="WHAT WE CAN HELP WITH" title={<>Your ideas deserve<br />a <span className="text-accent">great starting point.</span></>} description="From a single slide to a full-stack project, find the support that makes your next step easier." /><Link to="/services" className="text-link">Explore all services <ArrowUpRight size={16} /></Link></div><div className="services-grid home-service-grid">{services.slice(0, 6).map((service) => <ServiceCard key={service.title} service={service} />)}</div></div></section>

      <section className="process-section"><div className="container process-layout"><div><SectionHeading eyebrow="SIMPLE BY DESIGN" title={<>Good work starts<br />with a <span className="text-accent">conversation.</span></>} description="No complicated steps. Just tell us what you're working on and we'll take it from there." /><Link to="/contact" className="button button-primary">Tell us about your project <ArrowRight size={16} /></Link></div><div className="process-steps"><div className="process-step"><span>01</span><div><h3>Share your brief</h3><p>Tell us the topic, requirements and when you need it.</p></div></div><div className="process-step"><span>02</span><div><h3>Get a clear quote</h3><p>We'll discuss the scope, pricing and timeline together.</p></div></div><div className="process-step"><span>03</span><div><h3>Make it yours</h3><p>Review your work and let us know if you'd like any changes.</p></div></div></div></div></section>

      <section className="section-pad"><div className="container split-section"><div><SectionHeading eyebrow="A FEW QUICK ANSWERS" title="Good questions. Clear answers." description="Not sure where to start? Here are a few things students often ask us." /><Link to="/about" className="text-link">More about us <ArrowRight size={15} /></Link></div><FAQ limit={4} /></div></section>

      <section className="container"><div className="cta-banner"><div className="cta-decoration">✳</div><div><span className="eyebrow">YOUR NEXT STEP STARTS HERE</span><h2>Have a project in mind?</h2><p>Tell us what you need. We'll help you figure out the rest.</p></div><div className="cta-actions"><Link to="/contact" className="button button-white">Get a free quote <ArrowUpRight size={16} /></Link><span>Usually reply within a few hours</span></div></div></section>
    </>
  )
}
