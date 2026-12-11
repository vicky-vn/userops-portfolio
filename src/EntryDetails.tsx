import { ArrowUpRight, ChevronDown } from 'lucide-react'
import type { PortfolioEntry } from './data/portfolio'
import { SiteLink } from './SiteLink'

export function EntryDetails({ entry, collapseHighlights = false }: { entry: PortfolioEntry; collapseHighlights?: boolean }) {
  const highlights = entry.highlights?.length ? (
    <ul className="entry-highlights">
      {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
    </ul>
  ) : null

  return (
    <>
      {entry.description && <p className="entry-description">{entry.description}</p>}
      {!collapseHighlights && highlights}
      {!!entry.tags?.length && <ul className="tags">{entry.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
      {!!entry.links?.length && (
        <ul className="entry-links">
          {entry.links.map((link) => (
            <li key={link.href}>
              <SiteLink href={link.href} aria-label={`${link.label} – ${entry.title}`}>
                {link.label}<ArrowUpRight size={15} aria-hidden="true" />
              </SiteLink>
            </li>
          ))}
        </ul>
      )}
      {collapseHighlights && highlights && (
        <details className="entry-disclosure">
          <summary>Details <ChevronDown size={16} aria-hidden="true" /></summary>
          {highlights}
        </details>
      )}
    </>
  )
}
