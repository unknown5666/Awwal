import Reveal from './Reveal.jsx'

export default function FeatureSection({ strings }) {
  return (
    <section className="features-section">
      <div className="container">
        <Reveal as="div" className="section-heading">
          <div className="section-eyebrow">{strings.featuresEyebrow}</div>
          <h2>{strings.featuresTitle}</h2>
        </Reveal>
        <div className="features-grid">
          {strings.features.map((f, i) => (
            <Reveal key={f.title} as="div" className="feature-card" delay={i * 80}>
              <div className="feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
