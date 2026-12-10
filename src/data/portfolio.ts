export type PortfolioLink = {
  label: string
  href: string
}

export type PortfolioEntry = {
  id: string
  title: string
  organization?: string
  period?: string
  description?: string
  highlights?: string[]
  tags?: string[]
  links?: PortfolioLink[]
}

type SkillGroup = {
  id: string
  title: string
  description: string
  tools: string[]
}

type Portfolio = {
  name: { first: string; last: string }
  role: string
  headline: string
  about: string[]
  skills: SkillGroup[]
  experience: PortfolioEntry[]
  education: PortfolioEntry[]
  projects: PortfolioEntry[]
  certifications: PortfolioEntry[]
  hackathons: PortfolioEntry[]
  resume: { file: string }
  contact: { email: string; links: PortfolioLink[] }
}

export const portfolio: Portfolio = {
  name: { first: 'Vignesh', last: 'Natarajan' },
  role: 'AI UserOps',
  headline: 'Enterprise AI support and issue resolution.',
  about: [
    'My focus is helping enterprise customers work through issues with AI products. That includes understanding the impact, documenting reproducible findings, and keeping customers informed as a case moves toward resolution.',
    'I’m interested in the work between customer support and engineering, from preparing actionable handoffs to verifying that a fix addresses the original issue.',
  ],
  skills: [
    {
      id: 'ai-troubleshooting',
      title: 'AI troubleshooting',
      description: 'Investigate unexpected model behavior, reproduce reported issues, and verify fixes against the original scenario.',
      tools: [],
    },
    {
      id: 'enterprise-support',
      title: 'Enterprise support',
      description: 'Clarify customer impact, communicate next steps, and follow through with updates that answer what customers need to know.',
      tools: [],
    },
    {
      id: 'escalation-coordination',
      title: 'Escalation coordination',
      description: 'Gather the right evidence for engineering, document what changed, and help close the loop with the customer.',
      tools: [],
    },
  ],

  // Add entries with a unique id and a title. The other fields are optional.
  experience: [],
  education: [],
  projects: [],
  certifications: [],
  hackathons: [],
  resume: { file: '' }, // Add a PDF to public/ and enter its relative path here.
  contact: { email: '', links: [] },
}

export const fullName = [portfolio.name.first, portfolio.name.last].filter(Boolean).join(' ')
export const resumeUrl = portfolio.resume.file ? import.meta.env.BASE_URL + portfolio.resume.file.replace(/^\/+/, '') : ''
