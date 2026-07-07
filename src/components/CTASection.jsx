import Reveal from './Reveal.jsx'

export default function CTASection({ strings, onGetStarted }) {
  return (
    <section className="cta-section">
      <div className="cta-glow" />
      <Reveal as="div" className="cta-content">
        <h2>{strings.ctaTitle}</h2>
        <p>{strings.ctaSubtitle}</p>
        <button className="btn btn-primary btn-cta" onClick={onGetStarted}>
          {strings.ctaButton}
        </button>
      </Reveal>
    </section>
  )
}
