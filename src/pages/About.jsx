import { ArrowRight, BookOpenCheck, Clock3, HeartHandshake, IndianRupee, MessageCircleMore } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta.jsx'
import SectionHeading from '../components/SectionHeading.jsx'

const values = [
  { icon: BookOpenCheck, title: 'Work with care', description: 'Thoughtful project support and quality documentation, shaped around your brief.' },
  { icon: IndianRupee, title: 'Prices that make sense', description: 'Straightforward, student-friendly starting prices with clear custom quotes.' },
  { icon: Clock3, title: 'Your timeline matters', description: 'We take your deadlines seriously and talk through a realistic plan together.' },
  { icon: MessageCircleMore, title: 'A real person to talk to', description: 'Personal WhatsApp support from the first question to the final delivery.' },
]

export default function About() {
  return (
    <main className="page-main">
      <PageMeta title="About" description="Learn about Student Project Hub and our personal, student-first approach to academic project assistance." />
      <section className="page-hero about-hero"><div className="container"><span className="eyebrow">A STUDENT-FIRST KIND OF SUPPORT</span><h1>Helping students<br />complete their <span className="text-accent">academic goals.</span></h1><p>Good support doesn't take the place of your ideas. It helps you shape them, build on them and bring them across the finish line.</p></div></section>
      <section className="section-pad about-story"><div className="container about-story-grid"><div className="story-art"><div className="story-art-circle">s.</div><div className="story-sticker"><HeartHandshake size={20} /><span>Here to help<br /><b>you move forward</b></span></div><span className="story-art-label">A LITTLE MORE CONFIDENCE, ONE PROJECT AT A TIME.</span></div><div><SectionHeading eyebrow="WHY STUDENT PROJECT HUB" title={<>Academic support,<br /><span className="text-accent">without the stress.</span></>} description="Whether you're putting together your first presentation or finishing a final-year project, it helps to have someone in your corner. That's what we're here for." /><p className="about-body-copy">We offer practical academic and student services with a personal touch: no complicated process, no one-size-fits-all answers. Just a real conversation about what you need, an honest quote and thoughtful support tailored to your goals.</p><Link to="/contact" className="text-link">Tell us what you're working on <ArrowRight size={16} /></Link></div></div></section>
      <section className="about-values"><div className="container"><SectionHeading eyebrow="WHAT YOU CAN EXPECT" title="Good work. Good people. A clear plan." centered /><div className="values-grid">{values.map(({ icon: Icon, title, description }) => <article className="value-card" key={title}><span className="value-icon"><Icon size={21} /></span><h3>{title}</h3><p>{description}</p></article>)}</div></div></section>
      <section className="container"><div className="cta-banner"><div><span className="eyebrow">READY WHEN YOU ARE</span><h2>Let's talk about your goals.</h2><p>Drop us a message. We're happy to help you find a starting point.</p></div><Link to="/contact" className="button button-white">Get in touch <ArrowRight size={16} /></Link></div></section>
    </main>
  )
}
