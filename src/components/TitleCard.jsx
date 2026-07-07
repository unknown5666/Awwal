import { posterUrl } from '../utils/poster.js'

export default function TitleCard({ title, badge, progress, resumeText, onSelect }) {
  return (
    <div className="title-card" onClick={() => onSelect(title)}>
      <div className="title-card-art" style={{ background: title.gradient }}>
        <img
          className="title-card-img"
          src={posterUrl(title.id, 300, 450)}
          alt=""
          loading="lazy"
          onError={(e) => { e.currentTarget.style.display = 'none' }}
        />
        <div className="title-card-pattern" />
      </div>
      {badge && <span className="title-card-badge">{badge}</span>}
      <div className="title-card-overlay">
        <div className="title-card-play">▶</div>
        <p className="title-card-name">{title.name}</p>
        <p className="title-card-meta">{resumeText || `${title.year} · ${title.genre}`}</p>
      </div>
      {typeof progress === 'number' && (
        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      )}
    </div>
  )
}
