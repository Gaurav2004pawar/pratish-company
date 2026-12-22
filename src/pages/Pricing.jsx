import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import PageMeta from '../components/PageMeta.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import PricingCard from '../components/PricingCard.jsx'
import WhatsAppButton from '../components/WhatsAppButton.jsx'
import { pricingPlans } from '../data/pricing.js'

export default function Pricing() {
  return (
    <main className="page-main">
      <PageMeta title="Pricing" description="Transparent starting prices for student assignments, project reports, presentations and more." />
      <section className="page-hero pricing-hero"><div className="container"><span className="eyebrow">NO SURPRISES, JUST A STARTING POINT</span><h1>Quality support.<br /><span className="text-accent">Student-friendly prices.</span></h1><p>Choose a starting point. We'll tailor the final quote to your project, requirements and deadline.</p><div className="pricing-reassurance"><BadgeCheck size={16} /> Clear quotes · No hidden fees · Personal support</div></div></section>
      <section className="section-pad"><div className="container"><div className="pricing-grid">{pricingPlans.map((plan) => <PricingCard key={plan.name} plan={plan} />)}</div><p className="pricing-note">Final price depends on project requirements, complexity and deadline. <Link to="/contact">Contact us for the exact quotation.</Link></p></div></section>
      <section className="container"><div className="pricing-custom"><div><span className="eyebrow">SOMETHING SPECIFIC IN MIND?</span><h2>Every project is a little different.</h2><p>Share your brief for a personal quote tailored to your exact requirements.</p></div><WhatsAppButton label="Ask for custom pricing" message="Hello, I'd like a custom quote for an academic service. Here are my requirements:" className="button button-primary" /></div></section>
    </main>
  )
}
