export type Status = 'built' | 'in-progress' | 'planned'

export interface GalleryImage {
  src: string
  alt: string
  caption?: string
  /** 'desktop' renders in a browser/app frame, 'poster' and 'photo' render plain. */
  kind?: 'desktop' | 'poster' | 'photo' | 'certificate'
}

export interface FlowStep {
  label: string
  note?: string
}

export interface Diagram {
  title: string
  caption?: string
  /** Rows of nodes; each row renders left→right, rows stack top→bottom. */
  lanes: { name: string; steps: FlowStep[]; /** true = sequential steps joined by arrows */ flow?: boolean }[]
  loopNote?: string
}

export interface FeatureItem {
  title: string
  detail: string
  status?: Status
}

export interface ProjectLink {
  label: string
  href: string
  kind: 'github' | 'live' | 'doc'
}

export interface Project {
  slug: string
  name: string
  tagline: string
  category: string
  period: string
  status: { label: string; tone: 'green' | 'amber' | 'blue' | 'zinc' }
  tech: string[]
  cover?: string
  /** How the card shows the cover: framed screenshot (default), poster, or full-bleed photo */
  coverKind?: 'screenshot' | 'poster' | 'photo'
  icon?: string
  accent: string
  featured?: boolean
  overview: string
  problem: string
  objective: string
  role: string[]
  architecture?: Diagram
  gallery: GalleryImage[]
  features: FeatureItem[]
  challenges: { challenge: string; solution: string }[]
  outcomes: string[]
  links: ProjectLink[]
  note?: string
}
