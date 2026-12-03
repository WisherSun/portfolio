import { useState } from 'react'
import { filters, projects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import SectionTitle from './SectionTitle.jsx'

const total = String(projects.length).padStart(2, '0')

export default function Works({ onOpen }) {
  const [filter, setFilter] = useState('All')
  const visible = projects.filter((p) => filter === 'All' || p.badge === filter)

  return (
    <section className="section container" id="works">
      <div className="works__head">
        <SectionTitle>Selected Works</SectionTitle>
        <div className="works__filters" role="group" aria-label="Filter projects">
          {filters.map((label) => (
            <button
              key={label}
              type="button"
              className="filter label-sm"
              aria-pressed={filter === label}
              onClick={() => setFilter(label)}
            >
              {label === 'All' ? `${label} (${total})` : label}
            </button>
          ))}
        </div>
      </div>
      <div className="works__grid">
        {visible.map((project, i) => (
          <ProjectCard key={project.id} project={project} onOpen={() => onOpen(visible, i)} />
        ))}
      </div>
    </section>
  )
}
