import { useState } from 'react'
import { filters, projects } from '../data/projects.js'
import { ui } from '../data/ui.js'
import { useLang } from '../i18n.jsx'
import ProjectCard from './ProjectCard.jsx'
import SectionTitle from './SectionTitle.jsx'

const total = String(projects.length).padStart(2, '0')

export default function Works({ onOpen }) {
  const { t } = useLang()
  // The filter is kept as the tag's English text, so it survives a language switch.
  const [filter, setFilter] = useState('All')
  const visible = projects.filter((p) => filter === 'All' || p.badge.en === filter)
  const buttons = [
    { key: 'All', label: `${t(ui.all)} (${total})` },
    ...filters.map((badge) => ({ key: badge.en, label: t(badge) })),
  ]

  return (
    <section className="section container" id="works">
      <div className="works__head">
        <SectionTitle>{t(ui.worksTitle)}</SectionTitle>
        <div className="works__filters" role="group" aria-label={t(ui.filterLabel)}>
          {buttons.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              className="filter label-sm"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
            >
              {label}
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
