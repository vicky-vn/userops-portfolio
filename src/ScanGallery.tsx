import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { PortfolioEntry } from './data/portfolio'
import './scan-gallery.css'

type GalleryProps = {
  entries: PortfolioEntry[]
  itemName: string
  faceClass: string
  renderEntry: (entry: PortfolioEntry) => ReactNode
}

export function ScanGallery({ entries, itemName, faceClass, renderEntry }: GalleryProps) {
  const [selection, setSelection] = useState({ index: 0, changed: false })
  const count = entries.length
  if (!count) return null
  const activeIndex = selection.index % count
  const active = entries[activeIndex]

  function move(direction: number) {
    setSelection(({ index }) => ({ index: (index + count + direction) % count, changed: true }))
  }

  return (
    <div className="scan-gallery">
      <div className="gallery-scene">
        <div className="gallery-sizer" inert aria-hidden="true">
          {entries.map((entry) => (
            <article className={faceClass} key={entry.id}>{renderEntry(entry)}</article>
          ))}
        </div>
        <article className={faceClass} key={active.id} data-scan={selection.changed}>
          {renderEntry(active)}
        </article>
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
            {entries.map((entry, index) => (
              <button
                className="gallery-page"
                key={entry.id}
                type="button"
                aria-label={`Show ${entry.title}`}
                aria-current={index === activeIndex ? 'true' : undefined}
                title={entry.title}
                onClick={() => { if (index !== activeIndex) setSelection({ index, changed: true }) }}
              />
            ))}
          </div>
          <button className="gallery-arrow" type="button" onClick={() => move(1)} aria-label={`Next ${itemName}`}><ChevronRight size={21} aria-hidden="true" /></button>
        </div>
      )}
    </div>
  )
}
