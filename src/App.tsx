import { TagList } from './TagList'
import {
  Activity,
  ArrowUp,
  ChartNoAxesCombined,
  ChevronDown,
  Cloud,
  CodeXml,
  Database,
  ExternalLink,
  Layers3,
  MapPin,
  Menu,
  Moon,
  Plug2,
  ScanSearch,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { ReactNode } from 'react'
import { AboutContent } from './AboutContent'
import { CubeGallery } from './CubeGallery'
import { Certifications } from './Certifications'
import { fullName, portfolio, publicFileUrl } from './data/portfolio'
import type { PortfolioEntry } from './data/portfolio'
import { Education } from './Education'
import { EntryDetails } from './EntryDetails'
import { Hero } from './Hero'
import { PointerTrail } from './PointerTrail'
import { ProfessionalExperience } from './ProfessionalExperience'
import { SiteLink } from './SiteLink'

const { email, links: contactLinks } = portfolio.contact
const hasContact = Boolean(email || contactLinks.length)

const navigation = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'technical-skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'education', label: 'Education' },
  ...(hasContact ? [{ id: 'contact', label: 'Contact' }] : []),
]

const skillIcons: Record<string, LucideIcon> = {
  'languages-frameworks': CodeXml,
  'apis-integrations': Plug2,
  databases: Database,
  'monitoring-userops': Activity,
  'cloud-devops': Cloud,
  'diagnostics-support': ScanSearch,
}

const projectIcons: Record<string, LucideIcon> = {
  filterit: ShieldCheck,
  cryptoxtract: ChartNoAxesCombined,
}

function subscribeToLocation(listener: () => void) {
  window.addEventListener('hashchange', listener)
  return () => window.removeEventListener('hashchange', listener)
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem('portfolio-theme') === 'dark'
    } catch {
      return false
    }
  })

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#1c1e1c' : '#f7f4ee')
  }, [dark])

  const label = dark ? 'Switch to light mode' : 'Switch to dark mode'
  const Icon = dark ? Sun : Moon

  return (
    <button
      type="button"
      className="theme-toggle button-secondary"
      aria-label={label}
      title={label}
      onClick={() => {
        setDark(!dark)
        try {
          localStorage.setItem('portfolio-theme', dark ? 'light' : 'dark')
        } catch {
          // The toggle still works when browser storage is unavailable.
        }
      }}
    >
      <Icon size={19} aria-hidden="true" />
    </button>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const header = useRef<HTMLElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)
  const sectionId = useSyncExternalStore(subscribeToLocation, () => window.location.hash.slice(1), () => '')

  useEffect(() => {
    if (!menuOpen) return

    function closeOutsideHeader(event: Event) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setMenuOpen(false)
    }

    function closeOnDesktop(event: MediaQueryListEvent) {
      if (!event.matches) setMenuOpen(false)
    }

    const mobileLayout = window.matchMedia('(max-width: 68rem)')
    document.addEventListener('pointerdown', closeOutsideHeader)
    document.addEventListener('focusin', closeOutsideHeader)
    mobileLayout.addEventListener('change', closeOnDesktop)
    return () => {
      document.removeEventListener('pointerdown', closeOutsideHeader)
      document.removeEventListener('focusin', closeOutsideHeader)
      mobileLayout.removeEventListener('change', closeOnDesktop)
    }
  }, [menuOpen])

  return (
    <header
      className="site-header"
      ref={header}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && menuOpen) {
          setMenuOpen(false)
          menuButton.current?.focus()
        }
      }}
    >
      <div className="shell header-inner">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)}>
          <img className="brand-mark" src={publicFileUrl('favicon.svg?v=3')} width={36} height={36} alt="" />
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
          <span>{menuOpen ? 'Close' : 'Menu'}</span>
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
        <ThemeToggle />
      </div>
    </header>
  )
}

function Section({ id, title, action, children }: { id: string; title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="portfolio-section" id={id} aria-labelledby={`${id}-title`} tabIndex={-1}>
      <div className="section-heading">
        <h2 id={`${id}-title`}>{title}</h2>
        {action}
      </div>
      {children}
    </section>
  )
}

function Projects({ entries }: { entries: PortfolioEntry[] }) {
  if (!entries.length) return <p className="empty-state">Projects coming soon.</p>

  return (
    <CubeGallery
      entries={entries}
      itemName="project"
      faceClass="entry"
      renderEntry={(entry) => {
        const Icon = projectIcons[entry.id] ?? CodeXml
        return (
          <>
            <div className="entry-heading">
              <h3 className="entry-title">
                <span className="project-mark" aria-hidden="true">
                  {entry.icon ? <img className="entry-icon" src={publicFileUrl(entry.icon)} alt="" width={28} height={28} loading="lazy" /> : <Icon size={25} />}
                </span>
                {entry.title}
              </h3>
              {entry.period && <span className="entry-period">{entry.period}</span>}
            </div>
            {entry.organization && <p className="entry-organization">{entry.organization}</p>}
            <EntryDetails entry={entry} collapseHighlights />
          </>
        )
      }}
    />
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        {hasContact && (
          <nav className="footer-contact" id="contact" aria-label="Contact links" tabIndex={-1}>
            <ul className="contact-links">
              {email && (
                <li>
                  <a className="contact-icon" href={`mailto:${email}`} aria-label={`Email ${fullName}`} title="Email">
                    <img src={publicFileUrl('contact/email.svg')} width={25} height={25} alt="" />
                  </a>
                </li>
              )}
              {contactLinks.map(({ href, label, icon }) => (
                <li key={href}>
                  <SiteLink className="contact-icon" href={href} aria-label={label} title={label}>
                    {icon ? <img src={publicFileUrl(icon)} width={23} height={23} alt="" /> : <ExternalLink size={19} aria-hidden="true" />}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>
        )}
        {portfolio.location && <span className="footer-location"><MapPin size={16} aria-hidden="true" />{portfolio.location}</span>}
        <a className="contact-icon footer-top" href="#top" aria-label="Back to top" title="Back to top">
          <ArrowUp size={21} aria-hidden="true" />
        </a>
      </div>
    </footer>
  )
}

export function App() {
  const [allSkills, setAllSkills] = useState(false)
  useEffect(() => {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
  }, [])

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <PointerTrail />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Hero />

        <div className="shell content">
          <Section id="about" title="About">
            <AboutContent />
          </Section>

          <Section id="experience" title="Professional Experience">
            <ProfessionalExperience entries={portfolio.experience} />
          </Section>

          <Section id="technical-skills" title="Technical Skills" action={
            portfolio.skills.some(group => group.moreTools?.length) && (
              <button
                type="button"
                className="skills-toggle"
                aria-controls="skill-groups"
                aria-expanded={allSkills}
                onClick={() => setAllSkills(expanded => !expanded)}
              >
                {allSkills ? 'Show core skills' : 'Show all skills'}
                <ChevronDown size={17} aria-hidden="true" />
              </button>
            )
          }>
            {portfolio.skills.length === 0 && <p className="empty-state">Skill details coming soon.</p>}
            <ul className="skill-grid" id="skill-groups" data-expanded={allSkills}>
              {portfolio.skills.map((group) => {
                const Icon = skillIcons[group.id] ?? Layers3
                return (
                  <li
                    className="skill-card"
                    key={group.id}
                    onPointerMove={(event) => {
                      if (event.pointerType !== 'mouse') return
                      const card = event.currentTarget
                      const bounds = card.getBoundingClientRect()
                      card.style.setProperty('--glow-x', `${event.clientX - bounds.left}px`)
                      card.style.setProperty('--glow-y', `${event.clientY - bounds.top}px`)
                    }}
                  >
                    <span className="skill-icon"><Icon size={22} aria-hidden="true" /></span>
                    <h3>{group.title}</h3>
                    <div className="skill-lists">
                      {group.tools.length > 0 && <TagList tags={group.tools} label={group.title} />}
                      {!!group.moreTools?.length && (
                        <div className="skill-extras" inert={!allSkills} aria-hidden={!allSkills}>
                          <div className="skill-extras-clip">
                            <TagList tags={group.moreTools} label={`Additional ${group.title} skills`} />
                          </div>
                        </div>
                      )}
                    </div>
                  </li>
                )
              })}
            </ul>
          </Section>

          <Section id="projects" title="Projects">
            <Projects entries={portfolio.projects} />
          </Section>

          <Section id="certifications" title="Certifications">
            <Certifications entries={portfolio.certifications} />
          </Section>

          <Section id="education" title="Education">
            <Education entries={portfolio.education} />
          </Section>
        </div>
      </main>
      <Footer />
    </>
  )
}
