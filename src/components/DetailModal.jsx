import { useState } from 'react'
import { posterUrl } from '../utils/poster.js'

export default function DetailModal({ title, onClose, onPlay, isInWatchlist, onToggleWatchlist }) {
  const isSeries = title.type === 'series'
  const [seasonIndex, setSeasonIndex] = useState(0)
  const season = isSeries ? title.seasons[seasonIndex] : null

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: title.name, text: title.tagline }).catch(() => {})
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(`${title.name} — on AWWAL`).catch(() => {})
    }
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-banner" style={{ background: title.gradient }}>
          <img
            className="modal-banner-img"
            src={posterUrl(title.id, 960, 540)}
            alt=""
            onError={(e) => { e.currentTarget.style.display = 'none' }}
          />
          <div className="modal-banner-scrim" />
          <button className="modal-close" onClick={onClose} aria-label="Close">✕</button>
          <div className="modal-banner-title">
            <h2>{title.name}</h2>
          </div>
        </div>

        <div className="modal-body">
          <div className="modal-meta-row">
            <span className="star">★ {title.rating}</span>
            <span>{title.year}</span>
            <span>{isSeries ? `${title.seasons.length} Season${title.seasons.length > 1 ? 's' : ''}` : title.duration}</span>
            <span className="badge-outline badge" style={{ padding: '3px 8px' }}>{title.genre}</span>
          </div>

          <p className="modal-tagline">{title.tagline}</p>
          <p className="modal-desc">{title.description}</p>

          <div className="modal-tags">
            <div><b>Genre:</b> {title.genre} &nbsp;|&nbsp; <b>Language:</b> {title.language}</div>
            <div><b>Cast:</b> {title.cast.join(', ')}</div>
          </div>

          <div className="modal-actions">
            <button
              className="btn btn-primary"
              onClick={() => onPlay(title, isSeries ? season.episodes[0] : null, isSeries ? 1 : null, isSeries ? 0 : null)}
            >
              ▶ Play
            </button>
            <button
              className={`icon-toggle ${isInWatchlist ? 'active' : ''}`}
              onClick={() => onToggleWatchlist(title.id)}
              aria-label="Add to list"
              title="Add to list"
            >
              {isInWatchlist ? '♥' : '♡'}
            </button>
            <button className="icon-toggle" onClick={handleShare} aria-label="Share" title="Share">
              ⤴
            </button>
          </div>

          {isSeries && (
            <>
              <div className="season-select">
                <label htmlFor="season-picker" style={{ fontSize: 13, color: 'var(--text-secondary)' }}>Season</label>
                <select
                  id="season-picker"
                  value={seasonIndex}
                  onChange={(e) => setSeasonIndex(Number(e.target.value))}
                >
                  {title.seasons.map((s, i) => (
                    <option key={s.season} value={i}>Season {s.season}</option>
                  ))}
                </select>
              </div>
              <div className="episode-list">
                {season.episodes.map((ep, i) => (
                  <div
                    key={ep.title}
                    className="episode-row"
                    onClick={() => onPlay(title, ep, season.season, i)}
                  >
                    <div className="episode-thumb" style={{ background: title.gradient }}>
                      <img
                        className="episode-thumb-img"
                        src={posterUrl(`${title.id}-ep-${i}`, 200, 120)}
                        alt=""
                        loading="lazy"
                        onError={(e) => { e.currentTarget.style.display = 'none' }}
                      />
                      <span className="episode-num">{i + 1}</span>
                      <span style={{ position: 'relative', zIndex: 1 }}>▶</span>
                    </div>
                    <div className="episode-info">
                      <h4>{ep.title}</h4>
                      <span>{ep.duration} · {ep.airDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
