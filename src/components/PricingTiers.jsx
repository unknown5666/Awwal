const TIERS = [
  {
    id: 'essential',
    name: 'Essential',
    price: 4.99,
    desc: 'Great for getting started.',
    features: ['HD (1080p) streaming', '2 devices at once', 'Arabic & English subtitles', 'Mobile & web access'],
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 9.99,
    desc: 'Our most popular plan.',
    featured: true,
    features: [
      '4K Ultra HD streaming',
      '4 devices at once',
      'Offline downloads',
      'Ad-free experience',
      'Arabic & English subtitles',
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 14.99,
    desc: 'The full AWWAL experience.',
    features: [
      '4K + Dolby Atmos',
      'Unlimited devices',
      'Early access to Originals',
      'Priority concierge support',
      'Offline downloads',
      'Ad-free experience',
    ],
  },
]

export default function PricingTiers({ compact = false, onViewAll }) {
  return (
    <div className={compact ? 'pricing-section' : 'pricing-page'}>
      <div className="pricing-eyebrow">Membership</div>
      <h1>{compact ? 'Plans that fit every screen' : 'Plans for every kind of viewer'}</h1>
      <p>
        {compact
          ? 'Start with a 7-day free trial. Cancel anytime.'
          : 'Cancel anytime. No hidden fees. Prices shown in USD for demo purposes.'}
      </p>
      <div className="pricing-grid">
        {TIERS.map((tier) => (
          <div key={tier.id} className={`pricing-card ${tier.featured ? 'featured' : ''}`}>
            {tier.featured && <span className="pricing-badge">Most Popular</span>}
            <div className="pricing-tier-name">{tier.name}</div>
            <div className="pricing-price">
              ${tier.price}
              <span> /mo</span>
            </div>
            <p className="pricing-desc">{tier.desc}</p>
            <ul className="pricing-features">
              {tier.features.map((f) => (
                <li key={f}>
                  <span className="check">✓</span> {f}
                </li>
              ))}
            </ul>
            <button className="pricing-btn">Choose {tier.name}</button>
          </div>
        ))}
      </div>
      {compact ? (
        <button className="pricing-view-all" onClick={onViewAll}>
          Compare all plans →
        </button>
      ) : (
        <p className="pricing-footnote">All plans include Arabic-first curation, regional Originals, and multi-device sync.</p>
      )}
    </div>
  )
}
