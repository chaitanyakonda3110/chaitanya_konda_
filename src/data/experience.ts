export interface Experience {
  id: string
  org: string
  role: string
  type: 'Full-time' | 'Internship'
  period: string
  location: string
  summary: string
  responsibilities: string[]
  contributions: string[]
  metrics?: { value: string; label: string }[]
  tools: string[]
  certificate?: string
}

export const experience: Experience[] = [
  {
    id: 'trinetrax',
    org: 'TrinetraX Solutions Pvt. Ltd.',
    role: 'Operations & Product Analytics Intern',
    type: 'Internship',
    period: '11 May 2026 – 10 Jul 2026',
    location: 'Amaravati, Andhra Pradesh · Summer Internship Programme',
    summary:
      'Worked on IND Classifieds, the company’s digital marketplace platform, across marketplace operations, product testing, operational reporting and business analytics.',
    responsibilities: [
      'Learned the end-to-end marketplace workflow: user registration, listing creation, approval mechanism, category management and buyer–seller interaction.',
      'Coordinated between management, developers and testers during the rollout of the platform’s Smart Assist feature, and reviewed workflow changes before production deployment.',
      'Monitored registrations, listing approvals, reports filed, chat volume and engagement through the admin panel to support operational decisions.',
      'Reviewed support-mailbox queries, complaints and reported issues to surface operational problems.',
    ],
    contributions: [
      'Prepared and reviewed Standard Operating Procedures and standardised internal workflow documentation.',
      'Conducted end-to-end feature testing and post-launch monitoring.',
      'Supported business documentation and the investor pitch presentation, and drafted sections of the HR Handbook.',
    ],
    tools: ['Admin dashboards', 'SOP documentation', 'Feature testing', 'Canva', 'Stakeholder coordination'],
    certificate: 'assets/certificates/trinetrax-internship.webp',
  },
  {
    id: 'agile',
    org: 'Agile Capital Services',
    role: 'Marketing & Human Resources Intern',
    type: 'Internship',
    period: '6 Jan 2026 – 1 Mar 2026',
    location: 'Online · MSRIM Industry Learning Programme (ILP)',
    summary:
      'Winter internship in marketing and HR for a financial-services firm, delivered through MSRIM’s Industry Learning Programme.',
    responsibilities: [
      'Identified and engaged prospective customers for financial products through personal and professional networks.',
      'Used AI-assisted market research (Perplexity, Claude) to profile customer segments.',
      'Ran one-on-one product consultations and maintained outreach and lead-tracking records for campaign monitoring.',
    ],
    contributions: ['Supported business-development and campaign monitoring with structured lead records.'],
    tools: ['Lead tracking', 'Market research', 'Perplexity', 'Claude'],
    certificate: 'assets/certificates/agile-internship.webp',
  },
  {
    id: 'tcs',
    org: 'Tata Consultancy Services',
    role: 'Assistant System Engineer · L2 Operations, Production Support & SRE',
    type: 'Full-time',
    period: 'Nov 2023 – May 2025',
    location: 'Indore, Madhya Pradesh',
    summary:
      'Provided L2 production support on Unisys mainframe applications (booking, guest and operational systems) for an enterprise travel & hospitality client in the Americas. Moved from production support into Site Reliability Engineering responsibilities within nine months.',
    responsibilities: [
      'Managed 10–30 production incidents a day (up to 150 during outages) end to end through ServiceNow.',
      'Acted as a primary point of contact for the client’s US and Australia stakeholders, resolving critical system and application issues within SLA.',
      'Prepared daily, weekly and monthly Excel / Google Sheets reports for SLA and KPI tracking.',
      'Collaborated with cross-functional engineering teams on critical incidents.',
    ],
    contributions: [
      'Led 20+ root-cause analyses on high-priority failures and implemented permanent fixes that reduced recurrence and removed recurring SLA-breach patterns.',
      'Solo-authored 35–40 SOPs covering incident response, runbooks and onboarding, which the team formally adopted as standards.',
      'Onboarded 5–6 junior team members.',
      'Transitioned to SRE responsibilities within 9 months.',
    ],
    metrics: [
      { value: '10–30', label: 'incidents / day' },
      { value: '20+', label: 'RCAs led' },
      { value: '35–40', label: 'SOPs authored' },
      { value: '9 mo', label: 'to SRE scope' },
    ],
    tools: ['Unisys Mainframe', 'COBOL', 'ServiceNow', 'Incident & Problem Mgmt', 'SLA / KPI reporting', 'Excel', 'Google Sheets'],
  },
  {
    id: 'mechathon',
    org: 'Mechathon Engineering Pvt. Ltd.',
    role: 'Design Intern',
    type: 'Internship',
    period: 'May 2021 – Jul 2021',
    location: 'During B.Tech',
    summary: 'Engineering design internship during undergraduate studies.',
    responsibilities: [
      'Worked on the design optimisation of a multi-plunger pump and supported engineering development and testing.',
    ],
    contributions: [],
    tools: ['Mechanical design', 'Testing'],
  },
]
