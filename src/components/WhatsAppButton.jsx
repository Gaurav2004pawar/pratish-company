import { MessageCircle } from 'lucide-react'
import { getWhatsAppUrl } from '../utils/whatsapp.js'

export default function WhatsAppButton({ message = 'Hello, I would like to know more about your student services.', number, label, className = '' }) {
  return (
    <a
      href={getWhatsAppUrl(message, number)}
      target="_blank"
      rel="noreferrer"
      className={`whatsapp-button ${className}`}
      aria-label={label || 'Contact us on WhatsApp'}
    >
      <MessageCircle size={19} fill="currentColor" />
      {label && <span>{label}</span>}
    </a>
  )
}
