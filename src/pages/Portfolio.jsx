import { ArrowUpRight, Play } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta.jsx'
import { galleryItems } from '../data/services.js'

export default function Portfolio() {
  return (
    <main className="page-main">
      <PageMeta title="Portfolio" description="Browse sample student project concepts, presentation design and academic report work." />
      <section className="page-hero"><div className="container"><span className="eyebrow">A LITTLE INSPIRATION</span><h1>Good ideas look<br /><span className="text-accent">good in action.</span></h1><p>A glimpse at the kinds of projects and academic work we can help bring to life.</p></div></section>
      <section className="section-pad portfolio-section"><div className="container"><div className="portfolio-note"><span className="note-icon"><Play size={14} fill="currentColor" /></span><p>These are visual samples for inspiration. Every project is built around the student's own topic and requirements.</p></div><div className="portfolio-grid">{galleryItems.map((item, index) => <article className={`portfolio-card portfolio-${index % 3}`} key={item.title}><div className={`portfolio-image ${item.color}`}><img src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=900&q=82`} alt={`${item.type} sample visual`} loading="lazy" /><span className="portfolio-index">0{index + 1}</span><span className="portfolio-arrow"><ArrowUpRight size={17} /></span></div><div className="portfolio-meta"><div><span>{item.type}</span><h3>{item.title}</h3></div><Link to="/contact" state={{ service: item.type }} aria-label={`Enquire about ${item.title}`}><ArrowUpRight size={19} /></Link></div></article>)}</div></div></section>
      <section className="container"><div className="cta-banner"><div><span className="eyebrow">HAVE AN IDEA OF YOUR OWN?</span><h2>Let's make it happen.</h2><p>Your project starts with a conversation.</p></div><Link to="/contact" className="button button-white">Start a conversation <ArrowUpRight size={16} /></Link></div></section>
    </main>
  )
}
