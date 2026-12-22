import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getServiceMessage, getWhatsAppUrl, WHATSAPP_COORDINATORS } from '../utils/whatsapp.js'

export default function ServiceCard({ service }) {
  const Icon = service.icon
  return (
    <article className="service-card">
      <div className="service-card-top">
        <span className="service-icon"><Icon size={21} strokeWidth={1.8} /></span>
        <span className="service-category">{service.category}</span>
      </div>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <div className="service-card-bottom">
        <span className="service-price">{service.price}</span>
        <div className="service-links">
          <Link to="/contact" state={{ service: service.title }} className="service-detail">Details <ArrowUpRight size={14} /></Link>
          <div className="coordinator-service-buttons">
            <a className="service-order service-order-female" href={getWhatsAppUrl(getServiceMessage(service.title), WHATSAPP_COORDINATORS.female.number)} target="_blank" rel="noreferrer" aria-label={`Order ${service.title} with Female Coordinator`} title="Female Coordinator"><MessageCircle size={15} /></a>
            <a className="service-order service-order-male" href={getWhatsAppUrl(getServiceMessage(service.title), WHATSAPP_COORDINATORS.male.number)} target="_blank" rel="noreferrer" aria-label={`Order ${service.title} with Male Coordinator`} title="Male Coordinator"><MessageCircle size={15} /></a>
          </div>
        </div>
      </div>
    </article>
  )
}
