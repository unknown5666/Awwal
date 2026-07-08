import { useState } from 'react'
import Reveal from './Reveal.jsx'

export default function FAQSection({ strings }) {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section className="faq-section">
      <div className="container">
        <Reveal as="div" className="section-heading">
          <div className="section-eyebrow">{strings.faqEyebrow}</div>
          <h2>{strings.faqTitle}</h2>
        </Reveal>
        <div className="faq-list">
          {strings.faqs.map((item, i) => (
            <Reveal key={item.q} as="div" className="faq-item" delay={i * 60}>
              <button
                className={`faq-question ${openIndex === i ? 'open' : ''}`}
                onClick={() => setOpenIndex((cur) => (cur === i ? -1 : i))}
                aria-expanded={openIndex === i}
              >
                <span>{item.q}</span>
                <span className="faq-chevron">⌄</span>
              </button>
              <div className="faq-answer" style={{ maxHeight: openIndex === i ? '240px' : '0px' }}>
                <p>{item.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
