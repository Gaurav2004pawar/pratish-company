import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs } from '../data/faq.js'

export default function FAQ({ limit = faqs.length }) {
  const [openQuestion, setOpenQuestion] = useState(0)
  return (
    <div className="faq-list">
      {faqs.slice(0, limit).map((faq, index) => (
        <article className={`faq-item ${openQuestion === index ? 'faq-open' : ''}`} key={faq.question}>
          <button className="faq-question" aria-expanded={openQuestion === index} onClick={() => setOpenQuestion(openQuestion === index ? -1 : index)}>
            <span>{faq.question}</span><ChevronDown size={18} />
          </button>
          {openQuestion === index && <p className="faq-answer">{faq.answer}</p>}
        </article>
      ))}
    </div>
  )
}
