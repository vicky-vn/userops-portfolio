import { GraduationCap } from 'lucide-react'
import type { CSSProperties } from 'react'
import { publicFileUrl } from './data/portfolio'
import type { PortfolioEntry } from './data/portfolio'
import { EntryDetails } from './EntryDetails'
import { useRevealOnScroll } from './useRevealOnScroll'
import './timeline.css'
import './education.css'

export function Education({ entries }: { entries: PortfolioEntry[] }) {
  const { ref, revealed } = useRevealOnScroll<HTMLOListElement>()

  if (!entries.length) return <p className="empty-state">Education details coming soon.</p>

  return (
    <div className="timeline-board">
      <ol className="timeline-list education-diplomas" aria-label="Education timeline" ref={ref} data-revealed={revealed}>
        {entries.map((entry, index) => (
          <li className="timeline-step" key={entry.id} style={{ '--step-delay': `${index * 110}ms` } as CSSProperties}>
            <span className="timeline-node" aria-hidden="true"><GraduationCap size={16} /></span>
            {entry.period && <span className="timeline-date timeline-period">{entry.period}</span>}
            <article className="timeline-card education-diploma">
              <div className="diploma-header">
                {entry.icon ? (
                  <img className="diploma-logo" src={publicFileUrl(entry.icon)} alt="" width={160} height={55} loading="lazy" />
                ) : <span className="diploma-seal" aria-hidden="true"><GraduationCap size={28} /></span>}
              </div>
              <div className="diploma-title">
                <h3>{entry.title}</h3>
                {entry.organization && <p>{entry.organization}</p>}
              </div>
              <EntryDetails entry={entry} />
            </article>
          </li>
        ))}
      </ol>
    </div>
  )
}
