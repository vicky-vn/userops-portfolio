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
  name: { first: string; last: string; nickname: string }
  profilePicture: { file: string; alt: string }
  roles: string[]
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
  name: { first: 'Vignesh', last: 'Natarajan', nickname: 'Vin' },
  profilePicture: { file: '', alt: '' },
  roles: ['Software Developer', 'AI UserOps SME', 'Agentic AI'],
  headline: 'Enterprise AI support and issue resolution.',
  about: [
    'My focus is helping enterprise customers work through issues with AI products. That includes understanding the impact, documenting reproducible findings, and keeping customers informed as a case moves toward resolution.',
    'I’m interested in the work between customer support and engineering, from preparing actionable handoffs to verifying that a fix addresses the original issue.',
  ],
  skills: [
    {
      id: 'languages-frameworks',
      title: 'Languages & Frameworks',
      description: 'Build backend services, diagnostic tools, and full-stack applications.',
      tools: ['Python', 'C#/.NET', 'SQL', 'Flask', 'FastAPI', 'React', 'spaCy'],
    },
    {
      id: 'apis-integrations',
      title: 'APIs & Integrations',
      description: 'Reproduce API requests and investigate integration, authentication, and SSO issues.',
      tools: ['REST APIs', 'Authentication', 'SSO', '2FA', 'Postman', 'cURL', 'OpenAI APIs'],
    },
    {
      id: 'databases-data-engineering',
      title: 'Databases & Data Engineering',
      description: 'Design data models and investigate failures in ingestion, transformation, and validation.',
      tools: ['SQL Server', 'PostgreSQL', 'MongoDB', 'ETL', 'Data Modeling', 'Apache Airflow', 'Microsoft Fabric'],
    },
    {
      id: 'cloud-devops',
      title: 'Cloud & DevOps',
      description: 'Work with AWS-hosted pipelines, container tooling, version control, and CI/CD.',
      tools: ['Amazon S3', 'AWS Glue', 'AWS IAM', 'Amazon Athena', 'AWS Lambda', 'Docker', 'Git', 'GitHub', 'CI/CD', 'Azure DevOps', 'Linux'],
    },
    {
      id: 'diagnostics-support',
      title: 'Diagnostics & Support Tools',
      description: 'Debug source code and SDK integrations, analyze logs and latency, and document evidence for engineering escalations.',
      tools: ['Grafana', 'Datadog', 'ServiceNow', 'Jira', 'Salesforce (SFDC)', 'Root Cause Analysis'],
    },
  ],

  experience: [
    {
      id: 'accenture-ai-userops',
      title: 'Enterprise AI UserOps (Technical Support SME)',
      organization: 'Accenture',
      period: 'Jan 2026 – Present',
      description: 'Built data pipelines and reporting for user activity on an AI product.',
      highlights: [
        'Investigate REST API, integration, authentication, SSO, and performance issues in enterprise AI applications.',
        'Analyze product and customer source code, SDK implementations, and application logs to isolate root causes and distinguish software defects from configuration issues.',
        'Built a diagnostic app with Python and FastAPI to automate API request reproduction, response analysis, and error detection.',
        'Validate defects through controlled tests and prepare engineering escalations with reproduction steps and diagnostic evidence. Earned an individual escalation effectiveness score of 100.',
        'Improved API latency investigations with Grafana monitoring, troubleshooting documentation, and dashboard updates, reducing unnecessary escalations and guiding frontline support teams.',
      ],
      tags: ['Microsoft Fabric', 'PySpark', 'SQL', 'Delta Lake'],
    },
    {
      id: 'cognizant-software-engineer',
      title: 'Associate (Software Development & Data Engineering)',
      organization: 'Cognizant',
      period: 'Jul 2020 – Apr 2023',
      description: 'Maintained data pipelines and backend services for healthcare and digital learning clients.',
      highlights: [
        'Developed enterprise applications in C#/.NET, implementing REST APIs, backend business logic, and integrations with external systems.',
        'Designed database schemas and optimized SQL Server stored procedures, functions, and views using CTEs and complex queries across 15+ tables.',
        'Investigated ETL failures and data inconsistencies in AWS-hosted environments. Automated validation with Python, contributing to a 25% reduction in resolution time.',
        'Debugged application code, tested API integrations, and fixed defects in development, SIT, and UAT environments.',
      ],
      tags: ['SQL', 'Python', 'REST APIs', 'ETL'],
    },
    {
      id: 'cognizant-intern',
      title: 'Data Engineering Intern',
      organization: 'Cognizant',
      period: 'Feb 2020 – Jun 2020',
      description: 'Helped build and deploy an internal training application for new hires.',
      highlights: [
        'Supported data migration and integration with source-to-target mapping, SQL transformations, and validation across 1,000+ records.',
        'Investigated ETL and batch-processing failures, identified schema mismatches and data inconsistencies, and verified data integrity across 500+ files.',
      ],
      tags: ['Angular', 'Backend scripting'],
    },
  ],
  education: [
    {
      id: 'university-of-windsor-applied-computing',
      title: 'Master of Applied Computing',
      organization: 'University of Windsor · Windsor, ON',
      period: 'May 2024 – Aug 2025',
    },
  ],
  projects: [
    {
      id: 'filterit',
      title: 'FilterIt',
      description: 'Built a full-stack app that detects and redacts personally identifiable information (PII).',
      highlights: [
        'Integrated spaCy and OpenAI APIs to automate PII detection and redaction.',
        'Added two-factor authentication and documented the app architecture, API integrations, database interactions, and data flows.',
      ],
      tags: ['Python', 'Flask', 'React', 'MongoDB', 'spaCy', 'OpenAI APIs'],
    },
  ],
  certifications: [
    {
      id: 'microsoft-fabric-data-engineer',
      title: 'Microsoft Certified: Fabric Data Engineer Associate',
    },
    {
      id: 'aws-data-engineer-associate',
      title: 'AWS Certified Data Engineer – Associate',
    },
  ],
  hackathons: [],
  resume: { file: '' }, // Add a PDF to public/ and enter its relative path here.
  contact: { email: '', links: [] },
}

export const fullName = [portfolio.name.first, portfolio.name.last].filter(Boolean).join(' ')
export const initials = [portfolio.name.first, portfolio.name.last].map((part) => part[0] ?? '').join('')
export const profilePictureUrl = publicFileUrl(portfolio.profilePicture.file)
export const resumeUrl = publicFileUrl(portfolio.resume.file)

function publicFileUrl(file: string) {
  const path = file.trim().replace(/^\/+/, '')
  return path ? import.meta.env.BASE_URL + path : ''
}
