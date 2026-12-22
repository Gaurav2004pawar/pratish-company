export const WHATSAPP_COORDINATORS = {
  female: {
    name: 'Pratish Shirsath',
    number: '917028232975',
  },
  male: {
    name: 'Gaurav Pawar',
    number: '919370668268',
  },
}

export const WHATSAPP_NUMBER = WHATSAPP_COORDINATORS.female.number

export function getWhatsAppUrl(message, number = WHATSAPP_NUMBER) {
  number = number.includes('X') ? number : number.replace(/\D/g, '')
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`
}

export function getServiceMessage(serviceName) {
  return `Hello, I want to order ${serviceName}.

Service: ${serviceName}
Student Name:
College Name:
Course:
Project Topic:
Deadline:
Additional Requirements:

Please share the price and details.`
}

export function openWhatsApp(message, number = WHATSAPP_NUMBER) {
  window.open(getWhatsAppUrl(message, number), '_blank', 'noopener,noreferrer')
}
