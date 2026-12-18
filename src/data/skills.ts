export type SkillLevel = 'applied' | 'academic' | 'exploring'

export interface Skill {
  name: string
  level: SkillLevel
  /** Where this skill is evidenced: a role, project, course or certificate. */
  evidence: string
}

export interface SkillGroup {
  id: string
  title: string
  blurb: string
  hue: string
  skills: Skill[]
}

export const levelLabel: Record<SkillLevel, string> = {
  applied: 'Used at work or in a shipped project',
  academic: 'Coursework / certification',
  exploring: 'Self-directed exploration',
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'ops',
    title: 'Business & Operations',
    blurb: 'How work flows, where it breaks, and how to make the fix stick.',
    hue: '#f5c27a',
    skills: [
      { name: 'Incident & SLA Management', level: 'applied', evidence: 'TCS: 10–30 incidents/day via ServiceNow' },
      { name: 'Root Cause Analysis', level: 'applied', evidence: 'TCS: 20+ RCAs on high-priority failures' },
      { name: 'SOP & Process Documentation', level: 'applied', evidence: 'TCS (35–40 SOPs) · TrinetraX' },
      { name: 'Process Improvement', level: 'applied', evidence: 'TCS workflow standardisation' },
      { name: 'KPI Monitoring & Reporting', level: 'applied', evidence: 'TCS SLA/KPI reports · TrinetraX admin metrics' },
      { name: 'Marketplace / Product Operations', level: 'applied', evidence: 'TrinetraX: IND Classifieds' },
      { name: 'Inventory Optimisation (EOQ, ROP, Safety Stock)', level: 'applied', evidence: 'Smart Inventory project' },
      { name: 'Operations Management', level: 'academic', evidence: 'PGDM major' },
      { name: 'Supply Chain Management', level: 'academic', evidence: 'PGDM coursework' },
      { name: 'Total Quality Management', level: 'academic', evidence: 'PGDM coursework' },
      { name: 'Project Management', level: 'academic', evidence: 'PGDM coursework' },
      { name: 'Business Analysis & Process Mgmt', level: 'academic', evidence: 'Coursera project certificate' },
    ],
  },
  {
    id: 'data',
    title: 'Data & Analytics',
    blurb: 'Turning operational data into decisions.',
    hue: '#6ee7d2',
    skills: [
      { name: 'Python (pandas, NumPy)', level: 'applied', evidence: 'Smart Inventory · Stratify AI · IGRIS' },
      { name: 'SQL', level: 'applied', evidence: 'HackerRank Basic + Intermediate · MySQL projects' },
      { name: 'Excel (Pivots, Dashboards)', level: 'applied', evidence: 'TCS SLA/KPI reporting' },
      { name: 'Demand Forecasting (MA, SES)', level: 'applied', evidence: 'Smart Inventory project' },
      { name: 'R', level: 'academic', evidence: 'Predictive Analytics with R · RDA coursework' },
      { name: 'Statistical Analysis', level: 'academic', evidence: 'Research design: chi-square, regression, interactions' },
      { name: 'Predictive Analytics', level: 'academic', evidence: 'PGDM coursework' },
      { name: 'Machine Learning Fundamentals', level: 'academic', evidence: 'ML using Python · Simplilearn certificates' },
      { name: 'Tableau', level: 'academic', evidence: 'BI & Data Visualization course (Trimester 5)' },
      { name: 'Google BigQuery · Dataplex', level: 'academic', evidence: 'Google Cloud skill badges' },
    ],
  },
  {
    id: 'tech',
    title: 'Technology',
    blurb: 'Enough engineering depth to build the tools I need.',
    hue: '#8b9cff',
    skills: [
      { name: 'Unisys Mainframe', level: 'applied', evidence: 'TCS production support' },
      { name: 'COBOL', level: 'applied', evidence: 'TCS production support' },
      { name: 'ServiceNow', level: 'applied', evidence: 'TCS incident management' },
      { name: 'React · TypeScript · Vite', level: 'applied', evidence: 'Event platforms · IGRIS frontend' },
      { name: 'HTML · CSS · JavaScript', level: 'applied', evidence: 'Event platforms · Flask apps' },
      { name: 'Flask', level: 'applied', evidence: 'Smart Inventory · Chay Bank' },
      { name: 'FastAPI', level: 'applied', evidence: 'IGRIS backend · Stratify AI' },
      { name: 'Flutter / Dart', level: 'applied', evidence: 'AI Vault (Windows + Android)' },
      { name: 'Firebase (Firestore, Auth)', level: 'applied', evidence: 'Data Escape Room · CrackTheOps' },
      { name: 'MySQL · PostgreSQL · SQLite', level: 'applied', evidence: 'Smart Inventory · Chay Bank · AI Vault / IGRIS' },
      { name: 'Electron', level: 'applied', evidence: 'IGRIS desktop shell' },
      { name: 'Git · GitHub Actions', level: 'applied', evidence: 'CI/CD to GitHub Pages for event platforms' },
    ],
  },
  {
    id: 'enterprise',
    title: 'Enterprise Applications',
    blurb: 'ERP context for planning and production.',
    hue: '#f0abfc',
    skills: [
      {
        name: 'SAP S/4HANA Basics & Production Planning (PP)',
        level: 'academic',
        evidence: 'Udemy certificate · 46.5 hours · Jul 2026',
      },
    ],
  },
  {
    id: 'ai',
    title: 'Emerging Technology',
    blurb: 'Applied, self-built and privacy-conscious. Not a specialism claim.',
    hue: '#fda4af',
    skills: [
      { name: 'LLM Integration (Gemini, OpenAI-compatible, Ollama)', level: 'exploring', evidence: 'IGRIS multi-provider routing' },
      { name: 'Agent Workflows (LangGraph)', level: 'exploring', evidence: 'IGRIS planner loop & sub-agents' },
      { name: 'Semantic Search (ChromaDB, embeddings)', level: 'exploring', evidence: 'IGRIS memory & document search' },
      { name: 'Workflow Automation', level: 'exploring', evidence: 'IGRIS desktop / Google Workspace tools' },
      { name: 'Prompt Engineering', level: 'academic', evidence: 'AWS Foundations + Essentials' },
      { name: 'Generative AI Literacy', level: 'academic', evidence: 'Anthropic courses · SimuLab Applied Agentic AI workshop' },
    ],
  },
]
