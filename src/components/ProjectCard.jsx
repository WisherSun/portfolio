import Icon from './Icon.jsx'

export default function ProjectCard({ project, onOpen }) {
  return (
    <article className="card">
      <div className="card__media">
        <img src={project.image} alt={project.alt} width="1408" height="768" loading="lazy" />
        <span className="card__badge label-sm">{project.badge}</span>
      </div>
      <div className="card__body">
        <div className="card__head">
          <h3 className="headline-sm">
            <button type="button" className="card__button" onClick={onOpen}>
              {project.title}
            </button>
          </h3>
          {project.year && <span className="card__year label-sm">{project.year}</span>}
        </div>
        <p className="card__text">{project.text}</p>
        <div className="card__foot">
          <span className="label-sm">{project.meta}</span>
          <Icon name="right" size={18} />
        </div>
      </div>
    </article>
  )
}
