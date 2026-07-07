import { posterUrl } from '../utils/poster.js'

export default function Hero({ title, onPlay, onMoreInfo, strings }) {
  if (!title) return null

  return (
    <section className="hero">
      <div className="hero-bg" style={{ backgroundImage: title.gradient }} />
      <img
        className="hero-bg-img"
        src={posterUrl(title.id, 1920, 1080)}
        alt=""
        onError={(e) => { e.currentTarget.style.display = 'none' }}
      />
      <div className="hero-scrim" />
      <div className="hero-content">
        <div className="hero-badges">
          <span className="badge badge-new">{strings.newBadge}</span>
          <span className="badge badge-rating">★ {title.rating}</span>
          <span className="badge badge-outline">{title.year}</span>
          <span className="badge badge-outline">{title.type === 'series' ? strings.series : title.duration}</span>
        </div>
        <h1 className="hero-title">{title.name}</h1>
        <p className="hero-subtitle">{title.tagline}</p>
        <div className="hero-actions">
          <button className="btn btn-primary" onClick={() => onPlay(title)}>
            ▶ {strings.play}
          </button>
          <button className="btn btn-secondary" onClick={() => onMoreInfo(title)}>
            ⓘ {strings.moreInfo}
          </button>
        </div>
      </div>
    </section>
  )
}
