import { useState } from 'react'
import { projects } from './data/projects.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Works from './components/Works.jsx'
import Metrics from './components/Metrics.jsx'
import About from './components/About.jsx'
import Experience from './components/Experience.jsx'
import Education from './components/Education.jsx'
import Recommendations from './components/Recommendations.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import ProjectDialog from './components/ProjectDialog.jsx'
import { ui } from './data/ui.js'
import { useLang } from './i18n.jsx'

export default function App() {
  // The open case study. Keeping its list makes prev/next stay inside the active filter.
  const { t } = useLang()
  const [open, setOpen] = useState(null)
  const openProject = (list, index) => setOpen({ list, index })

  return (
    <>
      <a className="skip-link" href="#about">{t(ui.skip)}</a>
      <Header />
      <main>
        <Hero onExplore={() => openProject(projects, 0)} />
        <Metrics />
        <About />
        <Experience />
        <Education />
        <Works onOpen={openProject} />
        <Recommendations />
        <Contact />
      </main>
      <Footer />
      {open && (
        <ProjectDialog
          project={open.list[open.index]}
          position={open.index + 1}
          total={open.list.length}
          onStep={(step) =>
            setOpen(({ list, index }) => ({
              list,
              index: (index + step + list.length) % list.length,
            }))
          }
          onClose={() => setOpen(null)}
        />
      )}
    </>
  )
}
