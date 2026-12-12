import { ArrowUpRight, FileText, GraduationCap, Mail, MapPin, X, Zap } from 'lucide-react'
import { useRef } from 'react'
import { fullName, portfolio, profilePictureUrl, publicFileUrl, resumeUrl } from './data/portfolio'
import type { PortfolioEntry } from './data/portfolio'
import { SiteLink } from './SiteLink'
import { TagList } from './TagList'
import './overview.css'

const { overview, contact, experience, certifications, education } = portfolio
const linkedIn = contact.links.find(link => link.label === 'LinkedIn')
const degree = education[0]
const employers = new Map<string, PortfolioEntry[]>()
for (const role of experience) {
  if (!role.organization) continue
  const roles = employers.get(role.organization)
  if (roles) roles.push(role)
  else employers.set(role.organization, [role])
}
const stats = [
  { value: overview.years, suffix: '+', label: 'Years of experience' },
  { value: overview.fortune500Companies, label: 'Fortune 500 companies' },
  { value: certifications.length, label: 'Certifications' },
]

export function CareerOverview() {
  const dialog = useRef<HTMLDialogElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  function openOverview() {
    const panel = dialog.current
    const button = trigger.current
    if (!panel || !button || panel.open) return
    const bounds = button.getBoundingClientRect()
    panel.style.setProperty('--origin-x', `${bounds.left + bounds.width / 2 - window.innerWidth / 2}px`)
    panel.style.setProperty('--origin-y', `${bounds.top + bounds.height / 2 - window.innerHeight / 2}px`)
    panel.showModal()
    panel.scrollTop = 0
  }

  return (
    <>
      <button
        type="button"
        className="button button-primary overview-trigger"
        ref={trigger}
        aria-haspopup="dialog"
        aria-controls="career-overview"
        onClick={openOverview}
      >
        <Zap size={17} fill="currentColor" aria-hidden="true" />
        30-Second Overview
      </button>
      <dialog
        className="overview"
        id="career-overview"
        aria-labelledby="overview-title"
        ref={dialog}
        onClose={() => trigger.current?.focus({ preventScroll: true })}
        onClick={event => {
          if (event.target === event.currentTarget) event.currentTarget.close()
        }}
      >
        <div className="overview-sheet">
          <header className="overview-header">
            {profilePictureUrl && <img className="overview-photo" src={profilePictureUrl} alt="" />}
            <div>
              <h2 id="overview-title">{fullName}<span className="visually-hidden"> — 30-Second Overview</span></h2>
              <p className="overview-role">{portfolio.roles.map(role => role.split(' - ')[0]).join(' · ')}</p>
              <p className="overview-location"><MapPin size={14} aria-hidden="true" />{portfolio.location}</p>
            </div>
            <button type="button" className="overview-close" aria-label="Close overview" onClick={() => dialog.current?.close()}>
              <X size={21} aria-hidden="true" />
            </button>
          </header>

          <dl className="overview-stats">
            {stats.map(({ value, label, suffix }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>
                  <span className="visually-hidden">{value}{suffix}</span>
                  <span className="overview-counter" aria-hidden="true">
                    <span>{Array.from({ length: value + 1 }, (_, n) => <span key={n}>{n}</span>)}</span>
                    {suffix}
                  </span>
                </dd>
              </div>
            ))}
          </dl>

          <div className="overview-body">
            <div className="overview-experience">
              <h3>Experience</h3>
              <ul className="overview-employers">
                {Array.from(employers, ([organization, roles]) => {
                  const icon = roles.find(role => role.icon)?.icon
                  return (
                    <li key={organization}>
                      <span className="experience-role-logo">
                        {icon ? <img src={publicFileUrl(icon)} alt={organization} /> : organization}
                      </span>
                      <ul className="overview-role-titles" aria-label={`Roles at ${organization}`}>
                        {roles.map(role => <li key={role.id}>{role.title}</li>)}
                      </ul>
                    </li>
                  )
                })}
              </ul>
            </div>
            <div>
              <h3>Core expertise</h3>
              <TagList tags={overview.expertise} label="Core expertise" />
            </div>
            {degree && (
              <div className="overview-degree">
                <h3><GraduationCap size={19} aria-hidden="true" />Education</h3>
                <strong>{degree.title}</strong>
                <p>{degree.organization}</p>
              </div>
            )}
          </div>

          <footer className="overview-actions">
            {resumeUrl && <a className="button button-primary" href={resumeUrl} target="_blank" rel="noopener noreferrer">
              <FileText size={17} aria-hidden="true" />View résumé
            </a>}
            {linkedIn && <SiteLink href={linkedIn.href} className="button button-secondary">
              {linkedIn.icon && <img src={publicFileUrl(linkedIn.icon)} alt="" width={16} height={16} />}
              {linkedIn.label}<ArrowUpRight size={15} aria-hidden="true" />
            </SiteLink>}
            {contact.email && <a className="button button-secondary" href={`mailto:${contact.email}`}>
              <Mail size={17} aria-hidden="true" />Contact
            </a>}
          </footer>
        </div>
      </dialog>
    </>
  )
}
