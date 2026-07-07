import { useEffect, useRef, useState } from 'react'
import { posterUrl } from '../utils/poster.js'

function parseDurationToSeconds(duration) {
  if (!duration) return 90 * 60
  const hMatch = duration.match(/(\d+)h/)
  const mMatch = duration.match(/(\d+)m/)
  const hours = hMatch ? Number(hMatch[1]) : 0
  const mins = mMatch ? Number(mMatch[1]) : 0
  return hours * 3600 + mins * 60 || 90 * 60
}

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds))
  const h = Math.floor(s / 3600)
  const m = Math.floor((s % 3600) / 60)
  const sec = s % 60
  if (h > 0) return `${h}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  return `${m}:${String(sec).padStart(2, '0')}`
}

export default function Player({ title, episode, season, onBack }) {
  const totalSeconds = parseDurationToSeconds(episode ? episode.duration : title.duration)
  const [isPlaying, setIsPlaying] = useState(true)
  const [current, setCurrent] = useState(0)
  const [volume, setVolume] = useState(80)
  const [showUI, setShowUI] = useState(true)
  const playerRef = useRef(null)
  const scrubRef = useRef(null)
  const volumeRef = useRef(null)
  const hideTimeout = useRef(null)

  useEffect(() => {
    if (!isPlaying) return
    const id = setInterval(() => {
      setCurrent((c) => (c + 1 >= totalSeconds ? totalSeconds : c + 1))
    }, 1000)
    return () => clearInterval(id)
  }, [isPlaying, totalSeconds])

  const bumpUI = () => {
    setShowUI(true)
    if (hideTimeout.current) clearTimeout(hideTimeout.current)
    hideTimeout.current = setTimeout(() => setShowUI(false), 3000)
  }

  useEffect(() => {
    bumpUI()
    return () => clearTimeout(hideTimeout.current)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const seekTo = (clientX) => {
    const el = scrubRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    setCurrent(pct * totalSeconds)
  }

  const setVolumeAt = (clientX) => {
    const el = volumeRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    setVolume(Math.round(pct * 100))
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      playerRef.current?.requestFullscreen?.().catch(() => {})
    } else {
      document.exitFullscreen?.().catch(() => {})
    }
  }

  const progressPct = (current / totalSeconds) * 100

  return (
    <div
      className={`player ${showUI ? 'show-ui' : ''}`}
      ref={playerRef}
      onMouseMove={bumpUI}
    >
      <div className="player-bg" style={{ backgroundImage: title.gradient }} />
      <img
        className="player-bg-img"
        src={posterUrl(episode ? `${title.id}-ep-${episode.epIndex ?? 0}` : title.id, 1600, 900)}
        alt=""
        onError={(e) => { e.currentTarget.style.display = 'none' }}
      />
      <div className="player-dim" />

      <button className="player-back" onClick={onBack} aria-label="Back">←</button>

      <div className="player-title-overlay">
        {title.name}
        {episode && ` • S${String(season).padStart(2, '0')}E${String((episode.epIndex ?? 0) + 1).padStart(2, '0')} — ${episode.title}`}
      </div>

      {!isPlaying && (
        <button className="player-center-play" onClick={() => setIsPlaying(true)} aria-label="Play">▶</button>
      )}

      <div className="player-controls">
        <div className="scrub-row">
          <span>{formatTime(current)}</span>
          <div
            className="scrub-bar"
            ref={scrubRef}
            onClick={(e) => seekTo(e.clientX)}
          >
            <div className="scrub-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <span>{formatTime(totalSeconds)}</span>
        </div>
        <div className="controls-bottom">
          <div className="controls-left">
            <button className="player-btn" onClick={() => setIsPlaying((p) => !p)} aria-label="Play/Pause">
              {isPlaying ? '❚❚' : '▶'}
            </button>
            <div className="volume-row">
              <button className="player-btn" style={{ fontSize: 16 }} onClick={() => setVolume((v) => (v > 0 ? 0 : 80))}>
                {volume === 0 ? '🔇' : '🔊'}
              </button>
              <div className="volume-bar" ref={volumeRef} onClick={(e) => setVolumeAt(e.clientX)}>
                <div className="volume-fill" style={{ width: `${volume}%` }} />
              </div>
            </div>
          </div>
          <div className="controls-right">
            <span className="cast-icon">▢ <span className="label">Cast</span></span>
            <button className="player-btn" onClick={toggleFullscreen} aria-label="Fullscreen">⛶</button>
          </div>
        </div>
      </div>
    </div>
  )
}
