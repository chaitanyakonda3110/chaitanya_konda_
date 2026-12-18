export interface Education {
  id: string
  degree: string
  field: string
  institution: string
  place: string
  period: string
  score: string
  scoreNote?: string
  coursework?: string[]
  projects?: { title: string; detail: string }[]
}

export const education: Education[] = [
  {
    id: 'pgdm',
    degree: 'PGDM',
    field: 'Operations (Major) · Business Analytics (Minor)',
    institution: 'MS Ramaiah Institute of Management',
    place: 'Bengaluru, Karnataka',
    period: 'Jul 2025 – May 2027 (expected)',
    score: '9.31 / 10',
    scoreNote: 'CGPA to date',
    coursework: [
      'Operations Management',
      'Supply Chain Management',
      'Service Operations Management',
      'Total Quality Management',
      'Optimization Techniques',
      'Project Management',
      'Predictive Analytics with R',
      'Machine Learning using Python',
      'BI & Data Visualization (Tableau)',
      'Management Information Systems',
      'AI in Business & Management',
      'Strategic Management',
    ],
  },
  {
    id: 'btech',
    degree: 'B.Tech',
    field: 'Mechanical Engineering',
    institution: 'V R Siddhartha Engineering College (Autonomous, JNTUK)',
    place: 'Vijayawada, Andhra Pradesh',
    period: '2019 – 2023',
    score: '8.32 / 10',
    scoreNote: 'CGPA · First Class with Distinction',
    projects: [
      {
        title: 'Mini refrigerator using Peltier elements (minor project, 2022–23)',
        detail:
          'Thermoelectric cooling unit with an insulated inner frame, heat sink and fan, powered by a DC supply. Built as a compact alternative to compressor-based cooling.',
      },
      {
        title: 'Mini solar water heater (EPICS project, 2021–22)',
        detail:
          'Flat-plate, thermosiphon domestic solar water heater, with design calculations, an efficiency analysis and a payback-period economic analysis.',
      },
    ],
  },
]
