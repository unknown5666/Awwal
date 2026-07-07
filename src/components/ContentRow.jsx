import { useRef } from 'react'
import TitleCard from './TitleCard.jsx'

export default function ContentRow({ heading, items, onSelect }) {
  const scrollRef = useRef(null)

  const scrollBy = (dir) => {
    const el = scrollRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  if (!items.length) return null

  return (
    <div className="content-row">
      <div className="row-header">
        <h3 className="row-title">{heading}</h3>
      </div>
      <div className="row-wrapper">
        <button className="row-arrow left" onClick={() => scrollBy(-1)} aria-label="Scroll left">‹</button>
        <div className="row-scroll" ref={scrollRef}>
          {items.map((item) => (
            <TitleCard
              key={item.title.id}
              title={item.title}
              badge={item.badge}
              progress={item.progress}
              resumeText={item.resumeText}
              onSelect={onSelect}
            />
          ))}
        </div>
        <button className="row-arrow right" onClick={() => scrollBy(1)} aria-label="Scroll right">›</button>
      </div>
    </div>
  )
}
