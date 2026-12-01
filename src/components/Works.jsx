import { useState } from 'react'
import { filters, projects } from '../data/projects.js'
import ProjectCard from './ProjectCard.jsx'
import SectionTitle from './SectionTitle.jsx'

const total = String(projects.length).padStart(2, '0')

export default function Works({ onOpen }) {
  const [filter, setFilter] = useState('all')
  const visible = projects.filter((p) => filter === 'all' || p.category === filter)

  return (
    <section className="section container" id="works">
      <div className="works__head">
        <SectionTitle>Selected Works</SectionTitle>
        <div className="works__filters" role="group" aria-label="Filter projects">
          {filters.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              className="filter label-sm"
              aria-pressed={filter === id}
              onClick={() => setFilter(id)}
            >
              {id === 'all' ? `${label} (${total})` : label}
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
