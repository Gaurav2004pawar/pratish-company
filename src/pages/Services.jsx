import { useMemo, useState } from 'react'
import { Search, X } from 'lucide-react'
import PageMeta from '../components/PageMeta.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import ServiceCard from '../components/ServiceCard.jsx'
import { categories, services } from '../data/services.js'

export default function Services() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All services')
  const filteredServices = useMemo(() => services.filter((service) => {
    const matchesCategory = category === 'All services' || service.category === category
    const matchesQuery = `${service.title} ${service.description}`.toLowerCase().includes(query.trim().toLowerCase())
    return matchesCategory && matchesQuery
  }), [category, query])

  return (
    <main className="page-main">
      <PageMeta title="Services" description="Explore student services, including academic projects, assignments, presentations, reports and career documents." />
      <section className="page-hero"><div className="container"><span className="eyebrow">MADE FOR YOUR NEXT MILESTONE</span><h1>A little help with<br /><span className="text-accent">a lot of potential.</span></h1><p>Explore academic support, project development and practical services designed around what students really need.</p></div></section>
      <section className="section-pad services-page-section"><div className="container">
        <div className="service-toolbar"><div className="filter-pills">{categories.map((item) => <button key={item} className={`filter-pill ${category === item ? 'selected' : ''}`} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="search-field"><Search size={17} /><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Find a service..." aria-label="Search services" />{query && <button aria-label="Clear search" onClick={() => setQuery('')}><X size={15} /></button>}</label></div>
        <p className="results-count">Showing <strong>{filteredServices.length}</strong> {filteredServices.length === 1 ? 'service' : 'services'}</p>
        {filteredServices.length ? <div className="services-grid">{filteredServices.map((service) => <ServiceCard key={service.title} service={service} />)}</div> : <div className="empty-state"><Search size={25} /><h3>No services found</h3><p>Try a different search or category.</p><button className="text-link" onClick={() => { setQuery(''); setCategory('All services') }}>Clear filters</button></div>}
      </div></section>
    </main>
  )
}
