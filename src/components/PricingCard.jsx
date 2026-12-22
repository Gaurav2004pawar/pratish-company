import { ArrowUpRight, Check } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function PricingCard({ plan }) {
  return (
    <article className={`pricing-card ${plan.featured ? 'pricing-featured' : ''}`}>
      {plan.featured && <span className="popular-tag">STUDENT FAVORITE</span>}
      <div className="pricing-card-heading"><h3>{plan.name}</h3><p>{plan.description}</p></div>
      <div className="price">{plan.price}<span> / starting at</span></div>
      <Link to="/contact" state={{ service: plan.name }} className={`button ${plan.featured ? 'button-white' : 'button-outline'} pricing-cta`}>Get started <ArrowUpRight size={16} /></Link>
      <div className="pricing-divider" />
      <span className="includes-label">WHAT'S INCLUDED</span>
      <ul>{plan.features.map((feature) => <li key={feature}><Check size={15} />{feature}</li>)}</ul>
    </article>
  )
}
