import { useLayoutEffect, useRef } from 'react'
import { ui } from '../data/ui.js'
import { useLang } from '../i18n.jsx'
import Icon from './Icon.jsx'

const pad = (n) => String(n).padStart(2, '0')

export default function ProjectDialog({ project, position, total, onStep, onClose }) {
  const { t } = useLang()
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
            alt={t(project.fullAlt)}
            style={{ background: project.fullBg }}
          />
        ) : (
          <img className="dialog__image" src={project.image} alt={t(project.alt)} width="1408" height="768" />
        )}
        <button type="button" className="dialog__close" aria-label={t(ui.close)} onClick={onClose}>
          <Icon name="close" />
        </button>
        <div className="dialog__body">
          <p className="label-sm accent">
            {t(project.badge)}
            {project.year && ` · ${project.year}`}
          </p>
          <h2 className="dialog__title" id="dialog-title">{t(project.title)}</h2>
          <p>{t(project.text)}</p>
          {project.credits && <p className="dialog__credits">{t(project.credits)}</p>}
          <p className="dialog__meta label-sm">{t(project.meta)}</p>
          {project.url && (
            <a
              className="button button--accent dialog__link label-md"
              href={project.url}
              target="_blank"
              rel="noreferrer"
            >
              {t(project.linkLabel ?? ui.visitSite)} <Icon name="external" size={16} />
            </a>
          )}
          <div className="dialog__nav">
            <span className="label-sm">{pad(position)} / {pad(total)}</span>
            <span className="dialog__buttons">
              <button type="button" aria-label={t(ui.prevProject)} onClick={() => onStep(-1)}>
                <Icon name="left" />
              </button>
              <button type="button" aria-label={t(ui.nextProject)} onClick={() => onStep(1)}>
                <Icon name="right" />
              </button>
            </span>
          </div>
        </div>
      </div>
    </dialog>
  )
}
