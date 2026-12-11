import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { PortfolioEntry } from './data/portfolio'
import './cube-gallery.css'

type GalleryProps = {
  entries: PortfolioEntry[]
  itemName: string
  faceClass: string
  reserveTallestFace?: boolean
  renderEntry: (entry: PortfolioEntry) => ReactNode
}

export function CubeGallery({ entries, itemName, faceClass, reserveTallestFace, renderEntry }: GalleryProps) {
  const [selection, setSelection] = useState({ index: 0, previous: -1, direction: 1 })
  const count = entries.length
  if (!count) return null
  const activeIndex = selection.index % count
  const active = entries[activeIndex]
  const previous = entries[selection.previous]

  function move(direction: number) {
    setSelection(({ index }) => ({ previous: index, index: (index + count + direction) % count, direction }))
  }

  return (
    <div className="cube-gallery">
      <div className="cube-scene" data-direction={selection.direction}>
        {/* Keep the grid row sized while React replaces the animated rotor. */}
        {reserveTallestFace && (
          <div className="cube-sizer" inert aria-hidden="true">
            {entries.map((entry) => (
              <article className={`cube-face ${faceClass}`} key={entry.id}>{renderEntry(entry)}</article>
            ))}
          </div>
        )}
        <div className="cube-rotor" key={active.id} data-turn={Boolean(previous)}>
          {previous && (
            <article className={`cube-face outgoing ${faceClass}`} inert aria-hidden="true">{renderEntry(previous)}</article>
          )}
          <article className={`cube-face current ${faceClass}`}>{renderEntry(active)}</article>
        </div>
      </div>
      <span className="visually-hidden" role="status">{activeIndex + 1} of {count}. {active.title}</span>
      {count > 1 && (
        <div
          className="cube-controls"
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
          <button className="cube-arrow" type="button" onClick={() => move(-1)} aria-label={`Previous ${itemName}`}><ChevronLeft size={21} aria-hidden="true" /></button>
          <div className="cube-pages">
            {entries.map((entry, index) => (
              <button
                className="cube-page"
                key={entry.id}
                type="button"
                aria-label={`Show ${entry.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                title={entry.title}
                onClick={() => { if (index !== activeIndex) setSelection({ index, previous: activeIndex, direction: index < activeIndex ? -1 : 1 }) }}
              />
            ))}
          </div>
          <button className="cube-arrow" type="button" onClick={() => move(1)} aria-label={`Next ${itemName}`}><ChevronRight size={21} aria-hidden="true" /></button>
        </div>
      )}
    </div>
  )
}
