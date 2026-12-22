import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { ArrowUpRight, Check, Clock3, MessageCircle, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'
import PageMeta from '../components/PageMeta.jsx'
import { openWhatsApp, WHATSAPP_COORDINATORS, getWhatsAppUrl } from '../utils/whatsapp.js'
import { services } from '../data/services.js'

const initialForm = { studentName: '', phone: '', gender: '', college: '', course: '', service: '', topic: '', deadline: '', budget: '', requirements: '' }

export default function Contact() {
  const location = useLocation()
  const [form, setForm] = useState(initialForm)

  useEffect(() => {
    if (location.state?.service) setForm((current) => ({ ...current, service: location.state.service }))
  }, [location.state])

  function updateField(event) {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }))
  }

  function submitInquiry(event) {
    event.preventDefault()
    if (!form.studentName.trim() || !form.phone.trim() || !form.gender || !form.service || !form.topic.trim()) {
      toast.error('Please fill in your name, WhatsApp number, gender, service and project topic.')
      return
    }
    const phone = form.phone.replace(/[\s()+-]/g, '')
    if (!/^\d{8,15}$/.test(phone)) {
      toast.error('Please enter a valid WhatsApp number.')
      return
    }
    const message = `Hello, I want to inquire about your student services.

Student Name: ${form.studentName.trim()}
Gender: ${form.gender}
College Name: ${form.college.trim() || 'Not provided'}
Course: ${form.course.trim() || 'Not provided'}
Required Service: ${form.service}
Project Topic: ${form.topic.trim()}
Deadline: ${form.deadline || 'Not provided'}
Budget: ${form.budget.trim() || 'Not provided'}
Additional Requirements: ${form.requirements.trim() || 'Not provided'}

Please share the price and further details.`
    openWhatsApp(message, WHATSAPP_COORDINATORS[form.gender.toLowerCase()].number)
    toast.success('Your inquiry is ready to send in WhatsApp.')
  }

  return (
    <main className="page-main">
      <PageMeta title="Get a quote" description="Tell us what you need using our inquiry form. Your details open directly in WhatsApp—nothing is stored on this website." />
      <section className="contact-page section-pad"><div className="container contact-layout">
        <div className="contact-intro"><span className="eyebrow">LET'S MAKE A PLAN</span><h1>Tell us what<br />you're <span className="text-accent">working on.</span></h1><p>A few details help us understand what you need. Your message opens directly in WhatsApp, so we can chat about it together.</p><div className="coordinator-cards"><article className="coordinator-card"><span className="coordinator-avatar coordinator-female">P</span><div><b>Female Coordinator</b><small>{WHATSAPP_COORDINATORS.female.name}</small><small>For female students</small></div><a href={getWhatsAppUrl('Hello, I would like to inquire about your student services.', WHATSAPP_COORDINATORS.female.number)} target="_blank" rel="noreferrer" aria-label="Contact Female Coordinator">Contact <ArrowUpRight size={14} /></a></article><article className="coordinator-card"><span className="coordinator-avatar coordinator-male">G</span><div><b>Male Coordinator</b><small>{WHATSAPP_COORDINATORS.male.name}</small><small>For male students</small></div><a href={getWhatsAppUrl('Hello, I would like to inquire about your student services.', WHATSAPP_COORDINATORS.male.number)} target="_blank" rel="noreferrer" aria-label="Contact Male Coordinator">Contact <ArrowUpRight size={14} /></a></article></div><div className="reply-note"><span className="reply-dot" /> Typically replies within a few hours</div></div>
        <form className="contact-form" onSubmit={submitInquiry} noValidate>
          <div className="form-heading"><div><h2>Project inquiry</h2><p>Fields marked <span>*</span> are required.</p></div><span className="form-number">01 / 01</span></div>
          <div className="form-grid">
            <label className="form-field">Student name <span>*</span><input name="studentName" value={form.studentName} onChange={updateField} placeholder="Your full name" autoComplete="name" required /></label>
            <label className="form-field">Your WhatsApp number <span>*</span><input name="phone" type="tel" value={form.phone} onChange={updateField} placeholder="+91 98765 43210" autoComplete="tel" required /></label>
            <fieldset className="form-field gender-field"><legend>Select your gender <span>*</span></legend><div><label><input type="radio" name="gender" value="Female" checked={form.gender === 'Female'} onChange={updateField} required /> Female</label><label><input type="radio" name="gender" value="Male" checked={form.gender === 'Male'} onChange={updateField} required /> Male</label></div></fieldset>
            <label className="form-field">College name<input name="college" value={form.college} onChange={updateField} placeholder="Your college or university" /></label>
            <label className="form-field">Course / department<input name="course" value={form.course} onChange={updateField} placeholder="e.g. BCA, Computer Science" /></label>
            <label className="form-field">Required service <span>*</span><select name="service" value={form.service} onChange={updateField} required><option value="">Choose a service</option>{services.map((service) => <option key={service.title} value={service.title}>{service.title}</option>)}{form.service && !services.some((service) => service.title === form.service) && <option value={form.service}>{form.service}</option>}</select></label>
            <label className="form-field">Project topic <span>*</span><input name="topic" value={form.topic} onChange={updateField} placeholder="A few words about your project" required /></label>
            <label className="form-field">Deadline<input name="deadline" type="date" value={form.deadline} onChange={updateField} /></label>
            <label className="form-field">Approximate budget<input name="budget" value={form.budget} onChange={updateField} placeholder="e.g. ₹1,000 – ₹2,000" /></label>
            <label className="form-field form-full">Anything else we should know?<textarea name="requirements" value={form.requirements} onChange={updateField} placeholder="Requirements, technologies, college guidelines..." rows="3" /></label>
          </div>
          <button className="button button-primary form-submit" type="submit">Send inquiry on WhatsApp <ArrowUpRight size={17} /></button>
          <p className="form-privacy"><Check size={13} /> No account needed. Your details are shared only when WhatsApp opens.</p>
        </form>
      </div></section>
    </main>
  )
}
