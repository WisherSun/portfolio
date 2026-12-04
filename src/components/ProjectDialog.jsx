import { useLayoutEffect, useRef } from 'react'
import Icon from './Icon.jsx'

const pad = (n) => String(n).padStart(2, '0')

export default function ProjectDialog({ project, position, total, onStep, onClose }) {
  const ref = useRef(null)

  // Layout effect: the dialog must close before it leaves the DOM so focus returns to the card.
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    document.documentElement.classList.add('no-scroll')
    return () => {
      document.documentElement.classList.remove('no-scroll')
      dialog.close()
    }
  }, [])

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') onStep(1)
    if (event.key === 'ArrowLeft') onStep(-1)
  }

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onKeyDown={onKeyDown}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      <div className="dialog__inner">
        {project.full ? (
          <img
            className="dialog__image dialog__image--full"
            src={project.full}
            alt={project.fullAlt}
            style={{ background: project.fullBg }}
          />
        ) : (
          <img className="dialog__image" src={project.image} alt={project.alt} width="1408" height="768" />
        )}
        <button type="button" className="dialog__close" aria-label="Close" onClick={onClose}>
          <Icon name="close" />
        </button>
        <div className="dialog__body">
          <p className="label-sm accent">
            {project.badge}
            {project.year && ` · ${project.year}`}
          </p>
          <h2 className="dialog__title" id="dialog-title">{project.title}</h2>
          <p>{project.text}</p>
          {project.credits && <p className="dialog__credits">{project.credits}</p>}
          <p className="dialog__meta label-sm">{project.meta}</p>
          {project.url && (
            <a
              className="button button--accent dialog__link label-md"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              {project.linkLabel ?? 'Visit the site'} <Icon name="external" size={16} />
            </a>
          )}
          <div className="dialog__nav">
            <span className="label-sm">{pad(position)} / {pad(total)}</span>
            <span className="dialog__buttons">
              <button type="button" aria-label="Previous project" onClick={() => onStep(-1)}>
                <Icon name="left" />
              </button>
              <button type="button" aria-label="Next project" onClick={() => onStep(1)}>
                <Icon name="right" />
              </button>
            </span>
          </div>
        </div>
      </div>
    </dialog>
  )
}
