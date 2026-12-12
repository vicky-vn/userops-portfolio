import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useRef, useState, type ReactNode } from 'react'
import type { PortfolioEntry } from './data/portfolio'
import './cube-gallery.css'

type GalleryProps = {
  entries: PortfolioEntry[]
  itemName: string
  faceClass: string
  renderEntry: (entry: PortfolioEntry) => ReactNode
}

export function CubeGallery({ entries, itemName, faceClass, renderEntry }: GalleryProps) {
  const [selection, setSelection] = useState({ index: 0, previous: -1, direction: 1 })
  const swipe = useRef<{ id: number; x: number; y: number } | null>(null)
  const count = entries.length
  if (!count) return null
  const activeIndex = selection.index % count
  const active = entries[activeIndex]
  const outgoing = entries[selection.previous]

  function move(direction: number) {
    setSelection(({ index }) => ({
      index: (index + count + direction) % count,
      previous: index,
      direction,
    }))
  }

  return (
    <div className="cube-gallery">
      <div
        className="gallery-scene"
        data-direction={selection.direction}
        onPointerDown={(event) => {
          swipe.current = event.isPrimary && event.pointerType !== 'mouse' && count > 1
            ? { id: event.pointerId, x: event.clientX, y: event.clientY }
            : null
        }}
        onPointerCancel={() => { swipe.current = null }}
        onPointerUp={(event) => {
          const start = swipe.current
          swipe.current = null
          if (!start || start.id !== event.pointerId) return
          const dx = event.clientX - start.x
          const dy = event.clientY - start.y
          if (Math.abs(dx) >= 44 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1)
        }}
      >
        <div className="gallery-sizer" inert aria-hidden="true">
          {entries.map((entry) => (
            <article className={faceClass} key={entry.id}>{renderEntry(entry)}</article>
          ))}
        </div>
        <div
          className="gallery-cube"
          key={active.id}
          data-turning={Boolean(outgoing)}
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget && event.animationName === 'gallery-quarter-turn') {
              setSelection((current) => ({ ...current, previous: -1 }))
            }
          }}
        >
          {outgoing && (
            <article className={`gallery-outgoing ${faceClass}`} inert aria-hidden="true">
              {renderEntry(outgoing)}
            </article>
          )}
          <article className={`gallery-current ${faceClass}`}>{renderEntry(active)}</article>
        </div>
      </div>
      <span className="visually-hidden" role="status">{activeIndex + 1} of {count}. {active.title}</span>
      {count > 1 && (
        <div
          className="gallery-controls"
          role="group"
          aria-label={`Browse ${itemName}s`}
          onKeyDown={(event) => {
            if (event.altKey || event.metaKey || event.ctrlKey) return
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault()
              move(event.key === 'ArrowLeft' ? -1 : 1)
            }
          }}
        >
          <button className="gallery-arrow" type="button" onClick={() => move(-1)} aria-label={`Previous ${itemName}`}><ChevronLeft size={21} aria-hidden="true" /></button>
          <div className="gallery-pages">
            <span className="gallery-count" aria-hidden="true">{activeIndex + 1} of {count}</span>
            {entries.map((entry, index) => (
              <button
                className="gallery-page"
                key={entry.id}
                type="button"
                aria-label={`Show ${entry.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                title={entry.title}
                onClick={() => {
                  if (index !== activeIndex) setSelection({ index, previous: activeIndex, direction: index > activeIndex ? 1 : -1 })
                }}
              />
            ))}
          </div>
          <button className="gallery-arrow" type="button" onClick={() => move(1)} aria-label={`Next ${itemName}`}><ChevronRight size={21} aria-hidden="true" /></button>
        </div>
      )}
    </div>
  )
}
