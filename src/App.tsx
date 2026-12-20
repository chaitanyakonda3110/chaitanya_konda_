import { useEffect } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { Background } from './components/layout/Background'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { ScrollCue } from './components/layout/ScrollCue'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Experience } from './components/sections/Experience'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { Education } from './components/sections/Education'
import { Leadership } from './components/sections/Leadership'
import { Credentials } from './components/sections/Credentials'
import { Contact } from './components/sections/Contact'
import { ProjectDetail } from './components/project/ProjectDetail'
import { useProjectRoute } from './hooks/useHashRoute'
import { getProject } from './data/projects'
import { profile } from './data/profile'

const baseTitle = `${profile.fullName} · Operations & Business Analytics`

export default function App() {
  const { slug, open, close } = useProjectRoute()
  const project = slug ? getProject(slug) : undefined

  useEffect(() => {
    document.title = project ? `${project.name} · ${profile.shortName}` : baseTitle
  }, [project])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only z-[100] rounded-md bg-white px-3 py-2 text-ink-950 focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Background />
      <Navbar />
      <ScrollCue />
      <main id="main">
        <Hero />
        <About />
        <Experience />
        <Projects openProject={open} />
        <Skills />
        <Education />
        <Leadership />
        <Credentials />
        <Contact />
      </main>
      <Footer />
      <AnimatePresence>{project && <ProjectDetail key="project-modal" project={project} onClose={close} onNavigate={open} />}</AnimatePresence>
    </MotionConfig>
  )
}
