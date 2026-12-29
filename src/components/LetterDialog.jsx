import { useLayoutEffect, useRef } from 'react'
import { ui } from '../data/ui.js'
import { useLang } from '../i18n.jsx'
import Icon from './Icon.jsx'

export default function LetterDialog({ letter, onClose }) {
  const { t } = useLang()
  const ref = useRef(null)

  // Same pattern as ProjectDialog: close before leaving the DOM so focus returns to the button.
  useLayoutEffect(() => {
    const dialog = ref.current
    dialog.showModal()
    document.documentElement.classList.add('no-scroll')
    return () => {
      document.documentElement.classList.remove('no-scroll')
      dialog.close()
    }
  }, [])

  const label = `${t(ui.letterAlt)}: ${t(letter.name)}, ${t(letter.company)}`

  return (
    <dialog
      ref={ref}
      className="dialog dialog--letter"
      aria-label={label}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      <button type="button" className="dialog__close" aria-label={t(ui.close)} onClick={onClose}>
        <Icon name="close" />
      </button>
      <img className="dialog__letter" src={`/letters/${letter.id}.webp`} alt={label} width="1400" height="1980" />
    </dialog>
  )
}
