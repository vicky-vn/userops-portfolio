import { TagList } from './TagList'
import { ArrowUpRight, BriefcaseBusiness, Check, X } from 'lucide-react'
import { useId, useLayoutEffect, useRef, useState } from 'react'
import type { CSSProperties } from 'react'
import { publicFileUrl } from './data/portfolio'
import type { PortfolioEntry } from './data/portfolio'
import { SiteLink } from './SiteLink'
import { useRevealOnScroll } from './useRevealOnScroll'
import './timeline.css'
import './experience.css'

export function ProfessionalExperience({ entries }: { entries: PortfolioEntry[] }) {
  const id = useId()
  const dialog = useRef<HTMLDialogElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const [selected, setSelected] = useState<PortfolioEntry | null>(null)
  const timeline = useRevealOnScroll<HTMLOListElement>()

  useLayoutEffect(() => {
    const overlay = dialog.current
    if (!selected || !overlay || overlay.open) return
    overlay.showModal()
    overlay.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    closeButton.current?.focus({ preventScroll: true })
  }, [selected])

  if (!entries.length) return <p className="empty-state">Experience details coming soon.</p>

  function dismiss() {
    dialog.current?.close()
    setSelected(null)
    opener.current?.focus({ preventScroll: true })
  }

  return (
    <div className="timeline-board">
      <ol className="timeline-list" aria-label="Professional roles timeline" ref={timeline.ref} data-revealed={timeline.revealed}>
        {entries.map((entry, index) => (
          <li className="timeline-step" key={entry.id} style={{ '--step-delay': `${index * 110}ms` } as CSSProperties}>
            <span className="timeline-node" aria-hidden="true"><BriefcaseBusiness size={16} /></span>
            {entry.period && <span className="timeline-period timeline-date" id={`${id}-period-${index}`}>{entry.period}</span>}
            <button
              className="timeline-card experience-role"
              type="button"
              aria-haspopup="dialog"
              aria-expanded={selected?.id === entry.id}
              aria-controls={`${id}-details`}
              aria-describedby={entry.period ? `${id}-period-${index}` : undefined}
              onClick={(event) => {
                opener.current = event.currentTarget
                setSelected(entry)
              }}
            >
              <span className="experience-role-copy">
                {entry.icon ? (
                  <span className="experience-role-logo">
                    <img src={publicFileUrl(entry.icon)} alt={entry.organization ?? ''} loading="lazy" />
                  </span>
                ) : entry.organization && <span className="experience-role-company">{entry.organization}</span>}
                <strong>{entry.title}</strong>
                {entry.achievement && <span className="experience-achievement">{entry.achievement}</span>}
                {!!entry.tags?.length && (
                  <span className="experience-role-skills">{entry.tags.slice(0, 2).join(' · ')}</span>
                )}
              </span>
              <ArrowUpRight className="experience-role-open" size={18} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ol>

      <dialog
        className="experience-panel"
        data-role-id={selected?.id}
        id={`${id}-details`}
        aria-labelledby={`${id}-title`}
        aria-describedby={selected?.description ? `${id}-description` : undefined}
        ref={dialog}
        onCancel={(event) => {
          event.preventDefault()
          dismiss()
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dismiss()
        }}
      >
        {selected && (
          <div className="experience-panel-content">
            <header className="experience-panel-header">
              <span className="experience-company-icon"><BriefcaseBusiness size={21} aria-hidden="true" /></span>
              <div className="experience-panel-title">
                {selected.organization && <p className="experience-panel-company">{selected.organization}</p>}
                <h3 id={`${id}-title`}>{selected.title}</h3>
                {selected.period && <span className="timeline-period">{selected.period}</span>}
              </div>
              <button
                className="experience-close"
                type="button"
                aria-label="Close role details"
                onClick={dismiss}
                ref={closeButton}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </header>
            <div className="experience-panel-body">
              {selected.description && <p className="experience-description" id={`${id}-description`}>{selected.description}</p>}
              {!!selected.highlights?.length && (
                <ul className="experience-outcomes" aria-label="Highlights">
                  {selected.highlights.map((highlight) => (
                    <li key={highlight}><Check size={17} aria-hidden="true" /><span>{highlight}</span></li>
                  ))}
                </ul>
              )}
              {!!selected.tags?.length && (
                <div className="experience-tools">
                  <span aria-hidden="true">[</span>
                  <TagList tags={selected.tags} label="Tools" />
                  <span aria-hidden="true">]</span>
                </div>
              )}
              {!!selected.links?.length && (
                <ul className="entry-links">
                  {selected.links.map((link) => <li key={link.href}><SiteLink href={link.href}>{link.label}</SiteLink></li>)}
                </ul>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  )
}
