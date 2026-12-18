export interface Leadership {
  id: string
  role: string
  org: string
  period: string
  context: string
  points: string[]
  logo?: string
  /** Slug of the related project case study */
  project?: string
}

export const leadership: Leadership[] = [
  {
    id: 'opschain',
    role: 'President',
    org: 'OpsChain Matrix · Operations & Supply Chain Management Club, MSRIM',
    period: '2026 – present',
    context: 'Founding leadership of the department club. Theme: “Think Smart. Move Better. Optimize Ops.”',
    points: [
      'Co-ordinated the club’s inaugural event, CrackTheOps, on 16 Sep 2026 with the Vice President, eight student volunteers and the faculty coordinator.',
      'Designed the six-stage campus treasure hunt around operations and supply-chain problems.',
      'Ran the event for 5 teams and 20 students, with a live leaderboard on the projector; the prize was presented by the Head of IQAC.',
    ],
    logo: 'assets/logos/opschain.webp',
    project: 'cracktheops',
  },
  {
    id: 'analytics-club',
    role: 'Team Lead · Data Escape Room',
    org: 'Analytics Club, MSRIM',
    period: 'Aug 2026',
    context: 'Led the build of the club’s timed, multi-team data-puzzle competition.',
    points: [
      'Wrote an event-day runbook covering rules deployment, projector setup, team registration and CSV export of results.',
    ],
    project: 'data-escape-room',
  },
  {
    id: 'perceptions',
    role: 'Coordinator & Volunteer',
    org: 'Perceptions · Operations Management event, MSRIM',
    period: 'PGDM',
    context: 'Operations Management event hosted at MSRIM.',
    points: ['Coordinated and volunteered in event execution, managing logistics and team collaboration on the day.'],
  },
  {
    id: 'sae',
    role: 'President',
    org: 'SAE Student Chapter · V R Siddhartha Engineering College',
    period: 'B.Tech (2019 – 2023)',
    context: 'Student chapter of SAE (automotive and mobility engineering).',
    points: ['Led technical initiatives and managed student engagement activities for the chapter.'],
  },
]

export interface Achievement {
  title: string
  org: string
  date: string
  description: string
}

export const achievements: Achievement[] = [
  {
    title: '1st Place · Mission RImpossible & Data Treasure Hunt',
    org: 'MS Ramaiah Institute of Management',
    date: 'PGDM',
    description: 'Won the institute’s analytical problem-solving competitions.',
  },
  {
    title: 'Merit-based Scholarship',
    org: 'MS Ramaiah Institute of Management',
    date: 'Feb 2026',
    description: 'Awarded on academic merit for the PGDM 2025–27 batch.',
  },
]

export interface Certification {
  title: string
  issuer: string
  date?: string
  image: string
  group: 'Operations & ERP' | 'Data & Analytics' | 'AI & Automation' | 'Leadership'
}

export const certifications: Certification[] = [
  { title: 'SAP S/4HANA Basics & Production Planning (PP) Module', issuer: 'Udemy · 46.5 hrs', date: 'Jul 2026', image: 'assets/certificates/udemy-sap-s4hana.webp', group: 'Operations & ERP' },
  { title: 'Business Analysis & Process Management', issuer: 'Coursera (Project)', date: 'Jul 2026', image: 'assets/certificates/coursera-bapm.webp', group: 'Operations & ERP' },
  { title: 'Leadership and Team Effectiveness · Elite', issuer: 'NPTEL · IIT Roorkee', date: 'Jan–Apr 2026', image: 'assets/certificates/nptel-leadership.webp', group: 'Leadership' },
  { title: 'SQL (Intermediate)', issuer: 'HackerRank', date: 'Jul 2026', image: 'assets/certificates/hackerrank-sql-intermediate.webp', group: 'Data & Analytics' },
  { title: 'SQL (Basic)', issuer: 'HackerRank', date: 'Jul 2026', image: 'assets/certificates/hackerrank-sql-basic.webp', group: 'Data & Analytics' },
  { title: 'Build a Data Warehouse with BigQuery', issuer: 'Google Cloud Skill Badge · Intermediate', image: 'assets/certificates/google-bigquery.webp', group: 'Data & Analytics' },
  { title: 'Build a Data Mesh with Dataplex', issuer: 'Google Cloud Skill Badge · Introductory', image: 'assets/certificates/google-dataplex.webp', group: 'Data & Analytics' },
  { title: 'Introduction to Supervised & Unsupervised ML', issuer: 'Simplilearn SkillUp', date: 'Sep 2026', image: 'assets/certificates/simplilearn-supervised.webp', group: 'Data & Analytics' },
  { title: 'Getting Started with Machine Learning Algorithms', issuer: 'Simplilearn SkillUp', date: 'Sep 2026', image: 'assets/certificates/simplilearn-ml-algorithms.webp', group: 'Data & Analytics' },
  { title: 'Python Course for Beginners', issuer: 'Scaler Topics', date: 'Feb 2026', image: 'assets/certificates/scaler-python.webp', group: 'Data & Analytics' },
  { title: 'Applied Agentic AI: From Analyst to Architect (2-day workshop)', issuer: 'MSRIM × SimuLab', date: 'Aug 2026', image: 'assets/certificates/simulab-agentic-ai.webp', group: 'AI & Automation' },
  { title: 'Foundations of Prompt Engineering', issuer: 'AWS Training & Certification', date: 'Jul 2026', image: 'assets/certificates/aws-foundations-pe.webp', group: 'AI & Automation' },
  { title: 'Essentials of Prompt Engineering', issuer: 'AWS Training & Certification', date: 'Jul 2026', image: 'assets/certificates/aws-essentials-pe.webp', group: 'AI & Automation' },
  { title: 'Claude 101', issuer: 'Anthropic', image: 'assets/certificates/anthropic-claude-101.webp', group: 'AI & Automation' },
  { title: 'Claude Code 101', issuer: 'Anthropic', image: 'assets/certificates/anthropic-claude-code-101.webp', group: 'AI & Automation' },
  { title: 'AI Fluency: AI Capabilities & Limitations', issuer: 'Anthropic', image: 'assets/certificates/anthropic-ai-fluency.webp', group: 'AI & Automation' },
]
