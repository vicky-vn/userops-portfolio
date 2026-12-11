export type PortfolioLink = {
  label: string
  href: string
}

export type PortfolioEntry = {
  id: string
  title: string
  organization?: string
  period?: string
  icon?: string
  description?: string
  highlights?: string[]
  tags?: string[]
  links?: PortfolioLink[]
}

type SkillGroup = {
  id: string
  title: string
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
  resume: { file: string }
  contact: { email: string; links: (PortfolioLink & { icon?: string })[] }
}

export const portfolio: Portfolio = {
  name: { first: 'Vignesh', last: 'Natarajan', nickname: 'Vin' },
  profilePicture: { file: 'vignesh-natarajan.jpg', alt: 'Portrait of Vignesh Natarajan' },
  roles: ['AI UserOps SME', 'Software Developer - AI & Data Solutions'],
  headline: '5x Microsoft Certified | 1x AWS Certified',
  about: [
    'I’ve worked with Fortune 500 companies including Accenture and Cognizant across software development, data engineering, and enterprise AI. I’m currently an AI UserOps subject matter expert at Accenture.',
    'I’m comfortable moving between customer conversations, hands-on development, and technical investigations. I work with teams to understand what people need and turn that into better tools, workflows, and product experiences.',
  ],
  skills: [
    {
      id: 'languages-frameworks',
      title: 'Languages & Frameworks',
      tools: ['Python', 'C#/.NET', 'SQL', 'Java', 'Flask', 'FastAPI', 'React', 'spaCy', 'Angular'],
    },
    {
      id: 'apis-integrations',
      title: 'APIs & Integrations',
      tools: ['REST APIs', 'Authentication', 'SSO', '2FA', 'Postman', 'cURL', 'OpenAI APIs'],
    },
    {
      id: 'databases-data-engineering',
      title: 'Databases & Data Engineering',
      tools: ['SQL Server', 'PostgreSQL', 'MongoDB', 'ETL', 'Data Modeling', 'Apache Airflow', 'Microsoft Fabric', 'PySpark', 'pandas', 'NumPy', 'dbt', 'Delta Lake', 'Streamlit'],
    },
    {
      id: 'cloud-devops',
      title: 'Cloud & DevOps',
      tools: ['AWS', 'Microsoft Azure', 'Amazon S3', 'AWS Glue', 'AWS IAM', 'Amazon Athena', 'AWS Lambda', 'Docker', 'Git', 'GitHub', 'CI/CD', 'Azure DevOps', 'Linux'],
    },
    {
      id: 'diagnostics-support',
      title: 'Diagnostics & Support Tools',
      tools: ['Grafana', 'Datadog', 'ServiceNow', 'Jira', 'Salesforce (SFDC)', 'Root Cause Analysis'],
    },
  ],

  experience: [
    {
      id: 'accenture-ai-userops',
      title: 'Enterprise AI UserOps (Technical Support SME)',
      organization: 'Accenture',
      icon: 'organizations/accenture.png',
      period: 'Jan 2026 – Present',
      description: 'Support enterprise customers of an AI product and build pipelines and reporting for user activity data.',
      highlights: [
        'Investigate REST API, integration, authentication, SSO, and performance issues in enterprise AI applications.',
        'Analyze product and customer source code, SDK implementations, and application logs to isolate root causes and distinguish software defects from configuration issues.',
        'Built a diagnostic app with Python and FastAPI to automate API request reproduction, response analysis, and error detection.',
        'Validate defects through controlled tests and prepare engineering escalations with reproduction steps and diagnostic evidence. Earned an individual escalation effectiveness score of 100.',
        'Improved API latency investigations with Grafana monitoring, troubleshooting documentation, and dashboard updates, reducing unnecessary escalations and guiding frontline support teams.',
        'Automated ingestion of 10+ JSON activity logs per run with Microsoft Fabric Data Factory, reducing manual effort by 20%. Used PySpark to clean and deduplicate 20,000+ records.',
        'Implemented a Bronze–Silver–Gold Lakehouse with 8+ Delta tables. Built five SQL reporting views and validation queries that achieved 98%+ data consistency.',
      ],
      tags: ['REST APIs', 'FastAPI', 'Grafana', 'Microsoft Fabric', 'PySpark', 'SQL', 'Delta Lake'],
    },
    {
      id: 'windsor-data-engineering-intern',
      title: 'Data Engineer Intern',
      organization: 'University of Windsor',
      icon: 'organizations/university-of-windsor.svg',
      period: 'May 2025 – Aug 2025',
      description: 'Built a data pipeline and dashboard for Greatlakes Greenhouses Inc. in Ontario.',
      highlights: [
        'Automated extraction from public APIs with Python and pandas, then cleaned, structured, and loaded the data into internal systems.',
        'Built interactive Streamlit dashboards for operational metrics and trends.',
        'Optimized data transformations and modularized the pipeline code to improve performance and maintainability.',
      ],
      tags: ['Python', 'pandas', 'ETL', 'REST APIs', 'Streamlit'],
    },
    {
      id: 'cognizant-software-engineer',
      title: 'Associate (Software Development & Data Engineering)',
      organization: 'Cognizant',
      icon: 'organizations/cognizant.png',
      period: 'Jul 2020 – Apr 2023',
      description: 'Maintained data pipelines and backend services for healthcare and digital learning clients.',
      highlights: [
        'Developed enterprise applications in C#/.NET, implementing REST APIs, backend business logic, and integrations with external systems.',
        'Designed database schemas and optimized SQL Server stored procedures, functions, and views using CTEs and complex queries across 15+ tables.',
        'Investigated ETL failures and data inconsistencies in AWS-hosted environments. Automated validation with Python, contributing to a 25% reduction in resolution time.',
        'Debugged application code, tested API integrations, and fixed defects in development, SIT, and UAT environments.',
        'Built reusable REST API helpers for a learning platform and tuned and indexed stored procedures serving 200,000+ users.',
        'Wrote Python scripts to parse and split XML exports larger than 100 MB for ingestion.',
      ],
      tags: ['SQL', 'Python', 'REST APIs', 'ETL'],
    },
    {
      id: 'cognizant-intern',
      title: 'Data Analyst Intern',
      organization: 'Cognizant',
      icon: 'organizations/cognizant.png',
      period: 'Feb 2020 – Jun 2020',
      description: 'Helped build and deploy an internal training application for new hires.',
      highlights: [
        'Supported data migration and integration with source-to-target mapping, SQL transformations, and validation across 1,000+ records.',
        'Investigated ETL and batch-processing failures, identified schema mismatches and data inconsistencies, and verified data integrity across 500+ files.',
        'Helped deploy the SaaS training application, improving onboarding process efficiency by 10%. Wrote backend scripts to analyze large datasets.',
        'Implemented dynamic data binding in Angular and debugged UI issues to improve responsiveness and stability.',
      ],
      tags: ['Angular', 'Backend scripting'],
    },
  ],
  education: [
    {
      id: 'university-of-windsor-applied-computing',
      title: 'Master of Applied Computing',
      organization: 'University of Windsor · Windsor, ON',
      icon: 'organizations/university-of-windsor.svg',
      period: 'May 2024 – Aug 2025',
    },
    {
      id: 'srm-computer-science-engineering',
      title: 'Bachelor of Technology in Computer Science & Engineering',
      organization: 'SRM Institute of Science & Technology',
      icon: 'organizations/srm-institute.png',
      period: 'Jul 2016 – Jun 2020',
    },
  ],
  projects: [
    {
      id: 'filterit',
      title: 'FilterIt',
      description: 'A privacy firewall that redacts sensitive information before it reaches a language model.',
      highlights: [
        'Integrated spaCy and OpenAI APIs to automate PII detection and redaction.',
        'Added two-factor authentication and documented the app architecture, API integrations, database interactions, and data flows.',
      ],
      tags: ['Python', 'Flask', 'React', 'MongoDB', 'spaCy', 'OpenAI APIs'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/vicky-vn/filterIt' },
      ],
    },
    {
      id: 'cryptoxtract',
      title: 'CryptoXtract',
      description: 'A containerized ETL pipeline that turns CoinGecko market data into an analytics-ready PostgreSQL dataset.',
      tags: ['Python', 'dbt', 'Apache Airflow', 'PostgreSQL', 'Docker'],
      links: [
        { label: 'View on GitHub', href: 'https://github.com/vicky-vn/CryptoXtract' },
      ],
    },
  ],
  certifications: [
    {
      id: 'microsoft-fabric-data-engineer',
      title: 'Microsoft Certified: Fabric Data Engineer Associate',
      organization: 'Microsoft Fabric',
      period: '2025',
      icon: 'badges/microsoft-fabric.svg',
      links: [{ label: 'View credential', href: 'https://learn.microsoft.com/api/credentials/share/en-gb/VigneshNatarajan-9519/F8CABD9BBE75DA01?sharingId=E19FBC24B7352431' }],
    },
    {
      id: 'aws-data-engineer-associate',
      title: 'AWS Certified Data Engineer – Associate',
      organization: 'Amazon Web Services',
      period: '2025',
      icon: 'badges/aws-data-engineer.png',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/ec5113dd-c63f-4240-b2e9-87be97fcf259/public_url' }],
    },
    {
      id: 'microsoft-azure-data-fundamentals',
      title: 'Microsoft Certified: Azure Data Fundamentals',
      organization: 'Microsoft Azure',
      period: '2023',
      icon: 'badges/microsoft-fundamentals.svg',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/b96a886b-77e9-494e-a216-720215cb18ba/public_url' }],
    },
    {
      id: 'microsoft-azure-ai-fundamentals',
      title: 'Microsoft Certified: Azure AI Fundamentals',
      organization: 'Microsoft Azure',
      period: '2023',
      icon: 'badges/microsoft-fundamentals.svg',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/77da1e90-07a5-4bec-b983-f3839839bd5e/public_url' }],
    },
    {
      id: 'microsoft-power-platform-fundamentals',
      title: 'Microsoft Certified: Power Platform Fundamentals',
      organization: 'Microsoft Power Platform',
      period: '2023',
      icon: 'badges/microsoft-fundamentals.svg',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/ae1bb6f3-da67-4ac1-a8f9-c322292d3fc7/public_url' }],
    },
    {
      id: 'microsoft-azure-fundamentals',
      title: 'Microsoft Certified: Azure Fundamentals',
      organization: 'Microsoft Azure',
      period: '2023',
      icon: 'badges/microsoft-fundamentals.svg',
      links: [{ label: 'View credential', href: 'https://www.credly.com/badges/f2c921ea-a486-4f74-bec6-4f8e6d08ed0c/public_url' }],
    },
  ],
  resume: { file: 'Vignesh_Natarajan_Resume.pdf' },
  contact: {
    email: 'vikky33.nv@gmail.com',
    links: [
      { label: 'LinkedIn', href: 'https://linkedin.com/in/vicky-vn', icon: 'contact/linkedin.svg' },
      { label: 'GitHub', href: 'https://github.com/vicky-vn', icon: 'contact/github.svg' },
    ],
  },
}

export const fullName = [portfolio.name.first, portfolio.name.last].filter(Boolean).join(' ')
export const initials = [portfolio.name.first, portfolio.name.last].map((part) => part[0] ?? '').join('')
export const profilePictureUrl = publicFileUrl(portfolio.profilePicture.file)
export const resumeUrl = publicFileUrl(portfolio.resume.file)

export function publicFileUrl(file: string) {
  const path = file.trim().replace(/^\/+/, '')
  return path ? import.meta.env.BASE_URL + path : ''
}
