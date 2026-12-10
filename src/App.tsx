import {
  Cloud,
  CodeXml,
  Database,
  Download,
  FileText,
  Layers3,
  Mail,
  Menu,
  Plug2,
  ScanSearch,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { AboutContent } from './AboutContent'
import { fullName, initials, portfolio, resumeUrl } from './data/portfolio'
import type { PortfolioEntry } from './data/portfolio'
import { Hero } from './Hero'
import { ProfessionalExperience } from './ProfessionalExperience'

const navigation = [
  { id: 'about', label: 'About' },
  { id: 'technical-skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'hackathons', label: 'Hackathons' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
]

const skillIcons: Record<string, LucideIcon> = {
  'languages-frameworks': CodeXml,
  'apis-integrations': Plug2,
  'databases-data-engineering': Database,
  'cloud-devops': Cloud,
  'diagnostics-support': ScanSearch,
}

function subscribeToLocation(listener: () => void) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const sectionId = useSyncExternalStore(subscribeToLocation, () => window.location.hash.slice(1), () => '')

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <div className="shell header-inner">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          <span className="brand-mark" aria-hidden="true">{initials}</span>
          <span>{fullName}</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          ref={menuButton}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          {menuOpen ? 'Close' : 'Menu'}
        </button>
        <nav
          id="site-navigation"
          className={`site-nav${menuOpen ? ' is-open' : ''}`}
          aria-label="Main navigation"
        >
          <ul>
            {navigation.map(({ id, label }) => (
              <li key={id}>
                <a
                  className={id === 'resume' ? 'nav-resume' : undefined}
                  href={`#${id}`}
                  aria-current={id === sectionId ? 'location' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section className="portfolio-section" id={id} aria-labelledby={`${id}-title`} tabIndex={-1}>
      <h2 id={`${id}-title`}>{title}</h2>
      {children}
    </section>
  )
}

function Entries({ entries, empty }: { entries: PortfolioEntry[]; empty: string }) {
  if (!entries.length) return <p className="empty-state">{empty}</p>

  return (
    <ul className="entries">
      {entries.map((entry) => (
        <li key={entry.id}>
          <article className="entry">
            <div className="entry-heading">
              <h3>{entry.title}</h3>
              {entry.period && <span className="entry-period">{entry.period}</span>}
            </div>
            {entry.organization && <p className="entry-organization">{entry.organization}</p>}
            {entry.description && <p>{entry.description}</p>}
            {!!entry.highlights?.length && (
              <ul className="entry-highlights">
                {entry.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            )}
            {!!entry.tags?.length && <ul className="tags">{entry.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>}
            {!!entry.links?.length && (
              <ul className="entry-links">
                {entry.links.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}
              </ul>
            )}
          </article>
        </li>
      ))}
    </ul>
  )
}

export function App() {
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />

        <div className="shell content">
          <Section id="about" title="About">
            <AboutContent />
          </Section>

          <Section id="technical-skills" title="Technical Skills">
            {portfolio.skills.length === 0 && <p className="empty-state">Skill details coming soon.</p>}
            <ul className="skill-grid">
              {portfolio.skills.map((group) => {
                const Icon = skillIcons[group.id] ?? Layers3
                return (
                  <li className="skill-card" key={group.id}>
                    <span className="skill-icon"><Icon size={22} aria-hidden="true" /></span>
                    <h3>{group.title}</h3>
                    <p>{group.description}</p>
                    {group.tools.length > 0 && (
                      <ul className="tags" aria-label="Tools">
                        {group.tools.map((tool) => <li key={tool}>{tool}</li>)}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>
          </Section>

          <Section id="experience" title="Professional Experience">
            <ProfessionalExperience entries={portfolio.experience} />
          </Section>

          <Section id="education" title="Education">
            <Entries entries={portfolio.education} empty="Education details coming soon." />
          </Section>

          <Section id="projects" title="Projects">
            <Entries entries={portfolio.projects} empty="Projects coming soon." />
          </Section>

          <div className="section-pair">
            <Section id="certifications" title="Certifications">
              <Entries entries={portfolio.certifications} empty="Certification details coming soon." />
            </Section>
            <Section id="hackathons" title="Hackathons">
              <Entries entries={portfolio.hackathons} empty="Hackathon details coming soon." />
            </Section>
          </div>

          <div className="section-pair closing-sections">
            <Section id="resume" title="Resume">
              {resumeUrl ? (
                <div className="actions">
                  <a className="button button-secondary" href={resumeUrl}><FileText size={17} aria-hidden="true" /> View PDF</a>
                  <a className="button button-primary" href={resumeUrl} download><Download size={17} aria-hidden="true" /> Download PDF</a>
                </div>
              ) : <p className="empty-state">A downloadable resume is coming soon.</p>}
            </Section>
            <Section id="contact" title="Contact">
              {portfolio.contact.email || portfolio.contact.links.length ? (
                <ul className="actions contact-links">
                  {portfolio.contact.email && (
                    <li><a className="button button-primary" href={`mailto:${portfolio.contact.email}`}><Mail size={17} aria-hidden="true" /> Email me</a></li>
                  )}
                  {portfolio.contact.links.map(({ href, label }) => (
                    <li key={href}><a className="button button-secondary" href={href}>{label}</a></li>
                  ))}
                </ul>
              ) : <p className="empty-state">Contact details coming soon.</p>}
            </Section>
          </div>
        </div>
      </main>
      <footer className="site-footer">
        <div className="shell footer-inner">
          <span>{fullName}</span>
          <a href="#top">Back to top</a>
        </div>
      </footer>
    </>
  )
}
