import { Award, Trophy } from 'lucide-react'
import { CubeGallery } from './CubeGallery'
import { publicFileUrl } from './data/portfolio'
import type { PortfolioEntry } from './data/portfolio'
import { EntryDetails } from './EntryDetails'
import './certifications.css'

function CredentialFace({ entry }: { entry: PortfolioEntry }) {
  return (
    <>
      <div className="certification-badge" aria-hidden="true">
        {entry.icon ? <img src={publicFileUrl(entry.icon)} alt="" width={64} height={64} /> : <Award size={48} />}
      </div>
      <div className="certification-copy">
        <div className="certification-meta">
          {entry.organization && <span>{entry.organization}</span>}
          {entry.period && <span className="certification-year">{entry.period}</span>}
        </div>
        <h3>{entry.title}</h3>
        <EntryDetails entry={entry} />
      </div>
    </>
  )
}

export function Certifications({ entries }: { entries: PortfolioEntry[] }) {
  if (!entries.length) return <p className="empty-state">Certification details coming soon.</p>

  return (
    <div className="certification-showcase">
      <div className="certification-emblem" aria-hidden="true"><Trophy /></div>
      <CubeGallery
        entries={entries}
        itemName="certification"
        faceClass="certification-face"
        reserveTallestFace
        renderEntry={(entry) => <CredentialFace entry={entry} />}
      />
    </div>
  )
}
