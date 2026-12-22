import { Link } from 'react-router-dom'
import { ArrowUpRight, Instagram, Mail } from 'lucide-react'
import { WHATSAPP_COORDINATORS } from '../utils/whatsapp.js'

const footerServices = ['Final year projects', 'PPT presentations', 'Project reports', 'College assignments']

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="brand"><span className="brand-mark">s<span>.</span></span><span className="brand-name">student<span>hub</span></span></Link>
            <p>Making your academic to-do list a little less daunting.</p>
            <a className="footer-social" href={`https://wa.me/${WHATSAPP_COORDINATORS.male.number}`} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={14} /></a>
          </div>
          <div className="footer-col"><h3>Explore</h3><Link to="/services">All services</Link><Link to="/pricing">Pricing</Link><Link to="/portfolio">Our work</Link><Link to="/about">About us</Link></div>
          <div className="footer-col"><h3>Popular services</h3>{footerServices.map((service) => <Link key={service} to="/services">{service}</Link>)}</div>
          <div className="footer-col"><h3>WhatsApp coordinators</h3><a href={`https://wa.me/${WHATSAPP_COORDINATORS.female.number}`} target="_blank" rel="noreferrer">Female · +91 70282 32975</a><a href={`https://wa.me/${WHATSAPP_COORDINATORS.male.number}`} target="_blank" rel="noreferrer">Male · +91 93706 68268</a><a href="mailto:your.email@example.com"><Mail size={14} /> your.email@example.com</a><a href="https://instagram.com/yourhandle" target="_blank" rel="noreferrer"><Instagram size={14} /> @yourhandle <ArrowUpRight size={12} /></a></div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Student Project Hub. Made for students.</span><span>Thoughtful work. Delivered with care.</span></div>
      </div>
    </footer>
  )
}
